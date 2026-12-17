import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useToast } from '../hooks/use-toast';
export const KnowledgePage = () => {
    const [documents, setDocuments] = useState([]);
    const [searchResults, setSearchResults] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                const docsRes = await fetch('http://127.0.0.1:8000/knowledge/documents');
                if (docsRes.ok) {
                    const docsData = await docsRes.json();
                    setDocuments(docsData);
                }
                const docsSearchRes = await fetch('http://127.0.0.1:8000/knowledge/search?q=test');
                if (docsSearchRes.ok) {
                    const searchData = await docsSearchRes.json();
                    setSearchResults(searchData.hits);
                }
            }
            catch (error) {
                console.error('Failed to fetch knowledge data:', error);
                toast({
                    title: 'Error',
                    description: 'Failed to load knowledge base',
                    variant: 'destructive',
                });
            }
            finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [toast]);
    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchQuery(value);
        if (value) {
            fetch(`http://127.0.0.1:8000/knowledge/search?q=${value}`)
                .then((res) => res.json())
                .then((data) => setSearchResults(data.hits))
                .catch(() => setSearchResults([]));
        }
        else {
            setSearchResults([]);
        }
    };
    if (loading) {
        return (_jsxs("div", { className: "loading-state", children: [_jsx("div", { className: "spinner", "aria-label": "Loading" }), _jsx("p", { children: "Loading knowledge base data..." })] }));
    }
    return (_jsxs("section", { className: "knowledge-page", children: [_jsx("h1", { children: "Knowledge Base" }), _jsx("div", { className: "knowledge-toolbar", children: _jsx("input", { type: "text", className: "search-input", placeholder: "Search knowledge base...", value: searchQuery, onChange: handleSearchChange, "aria-label": "Search knowledge base" }) }), _jsxs("div", { className: "knowledge-categories", children: [_jsxs("div", { className: "category-card", children: [_jsx("h3", { children: "Company Profile" }), _jsx("p", { children: "Overview of the AI Email Assistant company" })] }), _jsxs("div", { className: "category-card", children: [_jsx("h3", { children: "Services" }), _jsx("p", { children: "Available services and features" })] }), _jsxs("div", { className: "category-card", children: [_jsx("h3", { children: "Internship FAQ" }), _jsx("p", { children: "Frequently asked questions about internships" })] }), _jsxs("div", { className: "category-card", children: [_jsx("h3", { children: "Pricing Policy" }), _jsx("p", { children: "Pricing and billing information" })] }), _jsxs("div", { className: "category-card", children: [_jsx("h3", { children: "Knowledge Documents" }), _jsx("p", { children: "All approved knowledge documents" })] })] }), _jsx("div", { className: "knowledge-results", children: searchResults.length > 0 ? (_jsxs("div", { className: "search-results", children: [_jsxs("p", { children: ["Found ", searchResults.length, " results for\"", searchQuery, "\":"] }), searchResults.map((hit, idx) => (_jsxs("div", { className: "result-item", children: [_jsxs("div", { className: "result-snippet", children: [hit.text?.substring(0, 200), "$", hit.text.length > 200 ? '...' : ''] }), _jsxs("div", { className: "result-metadata", children: [hit.metadata ? `Source: ${hit.metadata.source}` : '—', _jsxs("span", { className: "result-score", children: ["Score: ", hit.score?.toFixed(2) || '—'] })] })] }, idx)))] })) : (_jsx("p", { className: "empty-state", children: "No results found. Try searching with different keywords." })) })] }));
};
