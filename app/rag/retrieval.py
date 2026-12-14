from typing import List, Dict, Any
import re
from app.core.logging import get_logger
from app.rag.embeddings import get_embedding_provider, EmbeddingProvider
from app.rag.vector_store import VectorStore, InMemoryVectorStore
from app.rag.ingestion import get_vector_store

log = get_logger(__name__)

_TOKEN_RE = re.compile(r"[a-z0-9]+")
# Weight of plain query-term recall vs. exact query-phrase (bigram) recall when
# blending with the vector score. Phrases like "internship domains" must rank the
# chunk that actually answers them above unrelated chunks that merely share
# common words (and hash-bucket collisions) with the query.
_TERM_WEIGHT = 0.6
_PHRASE_WEIGHT = 2.0

def _tokens(text: str) -> List[str]:
    return _TOKEN_RE.findall((text or "").lower())

def _lexical_score(query: str, text: str) -> float:
    """Query-to-chunk overlap: distinct-term recall + exact bigram recall."""
    q_tokens = _tokens(query)
    if not q_tokens:
        return 0.0
    q_terms = set(q_tokens)
    text_terms = set(_tokens(text))
    term_recall = len(q_terms & text_terms) / len(q_terms)
    q_bigrams = list(zip(q_tokens, q_tokens[1:]))
    phrase_recall = 0.0
    if q_bigrams:
        hits = sum(1 for a, b in q_bigrams if a in text_terms and b in text_terms)
        phrase_recall = hits / len(q_bigrams)
    return _TERM_WEIGHT * term_recall + _PHRASE_WEIGHT * phrase_recall

class RetrievalService:
    def __init__(self, embedding_provider: EmbeddingProvider = None, vector_store: VectorStore = None, top_k: int = None):
        from app.core.config import get_settings
        s = get_settings()
        self.emb = embedding_provider or get_embedding_provider()
        self.store = vector_store or get_vector_store()
        self.top_k = top_k if top_k is not None else s.rag_top_k

    def retrieve(self, query: str, *, top_k: int = None, min_score: float = 0.0) -> List[Dict[str, Any]]:
        if not query or not query.strip():
            return []
        k = top_k if top_k is not None else self.top_k
        q_vec = self.emb.embed(query)
        # Over-fetch a wider vector pool, then re-rank with the lexical blend so a
        # semantically relevant chunk outside the raw top-k can still surface.
        pool = self.store.search(q_vec, top_k=max(k * 5, 15))
        blended = [(r["score"] + _lexical_score(query, r["text"]), r) for r in pool]
        blended.sort(key=lambda x: x[0], reverse=True)
        filtered = [{**r, "score": s} for s, r in blended if s >= min_score][:k]
        # Traceability: log source counts, not full text
        log.info("RAG retrieve", extra={"extra_data": {"query_len": len(query), "top_k": k, "returned": len(filtered), "sources": list({r["metadata"].get("source") for r in filtered})}})
        # Every result retains source metadata for traceability
        return filtered


    def retrieve_as_context(self, query: str, *, top_k: int = None) -> Dict[str, Any]:
        hits = self.retrieve(query, top_k=top_k)
        context = "\n\n".join([f"[Source: {h['metadata'].get('source')} | score {h['score']:.3f}]\n{h['text']}" for h in hits])
        sources = [h["metadata"] for h in hits]
        return {"context": context, "sources": sources, "hits": hits}
