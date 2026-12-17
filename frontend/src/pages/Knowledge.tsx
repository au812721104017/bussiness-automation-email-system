import React, { useState, useEffect } from 'react'
import { useToast } from '../hooks/use-toast'

export const KnowledgePage = () => {
  const [documents, setDocuments] = useState([])
  const [searchResults, setSearchResults] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        const docsRes = await fetch('http://127.0.0.1:8000/knowledge/documents')
        if (docsRes.ok) {
          const docsData = await docsRes.json()
          setDocuments(docsData)
        }
        const docsSearchRes = await fetch('http://127.0.0.1:8000/knowledge/search?q=test')
        if (docsSearchRes.ok) {
          const searchData = await docsSearchRes.json()
          setSearchResults(searchData.hits)
        }
      } catch (error: any) {
        console.error('Failed to fetch knowledge data:', error)
        toast({
          title: 'Error',
          description: 'Failed to load knowledge base',
          variant: 'destructive',
        })
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [toast])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchQuery(value)
    if (value) {
      fetch(`http://127.0.0.1:8000/knowledge/search?q=${value}`)
        .then((res) => res.json())
        .then((data) => setSearchResults(data.hits))
        .catch(() => setSearchResults([]))
    } else {
      setSearchResults([])
    }
  }

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" aria-label="Loading" />
        <p>Loading knowledge base data...</p>
      </div>
    )
  }

  return (
    <section className="knowledge-page">
      <h1>Knowledge Base</h1>

      <div className="knowledge-toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Search knowledge base..."
          value={searchQuery}
          onChange={handleSearchChange}
          aria-label="Search knowledge base"
        />
      </div>

      <div className="knowledge-categories">
        <div className="category-card">
          <h3>Company Profile</h3>
          <p>Overview of the AI Email Assistant company</p>
        </div>
        <div className="category-card">
          <h3>Services</h3>
          <p>Available services and features</p>
        </div>
        <div className="category-card">
          <h3>Internship FAQ</h3>
          <p>Frequently asked questions about internships</p>
        </div>
        <div className="category-card">
          <h3>Pricing Policy</h3>
          <p>Pricing and billing information</p>
        </div>
        <div className="category-card">
          <h3>Knowledge Documents</h3>
          <p>All approved knowledge documents</p>
        </div>
      </div>

      <div className="knowledge-results">
        {searchResults.length > 0 ? (
          <div className="search-results">
            <p>Found {searchResults.length} results for"{searchQuery}":</p>
            {searchResults.map((hit: any, idx: number) => (
              <div key={idx} className="result-item">
                <div className="result-snippet">
                  {hit.text?.substring(0, 200)}${hit.text.length > 200 ? '...' : ''}
                </div>
                <div className="result-metadata">
                  {hit.metadata ? `Source: ${hit.metadata.source}` : '—'}
                  <span className="result-score">Score: {hit.score?.toFixed(2) || '—'}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state">No results found. Try searching with different keywords.</p>
        )}
      </div>
    </section>
  )
}