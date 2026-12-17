import React, { useState, useEffect } from 'react'
import { useToast } from '../hooks/use-toast'

export const CategoriesPage = () => {
  const [categories, setCategories] = useState([
    { value: 'sales', label: 'Sales Enquiry', count: 0, confidence: '—' },
    { value: 'internship', label: 'Internship Enquiry', count: 0, confidence: '—' },
    { value: 'support', label: 'Customer Support', count: 0, confidence: '—' },
    { value: 'billing', label: 'Billing', count: 0, confidence: '—' },
    { value: 'other', label: 'Other', count: 0, confidence: '—' },
  ])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch emails to calculate category distribution
        const emailsRes = await fetch('http://127.0.0.1:8000/admin/emails?limit=100')
        if (emailsRes.ok) {
          const emailsData = await emailsRes.json()
          const emails = emailsData.emails
          const countMap: Record<string, number> = {}
          const confidenceMap: Record<string, number> = {}

          emails.forEach((email: any) => {
            const cat = email.category || 'other'
            countMap[cat] = (countMap[cat] || 0) + 1
            if (email.confidence !== undefined) {
              confidenceMap[cat] = (confidenceMap[cat] || 0) + email.confidence
            }
          })

          const total = emails.length
          setCategories([
            { value: 'sales', label: 'Sales Enquiry', count: countMap['sales'] || 0, confidence: total > 0 ? ((confidenceMap['sales'] || 0) / countMap['sales'] / total * 100).toFixed(1) + '%' : '—' },
            { value: 'internship', label: 'Internship Enquiry', count: countMap['internship'] || 0, confidence: total > 0 ? ((confidenceMap['internship'] || 0) / countMap['internship'] / total * 100).toFixed(1) + '%' : '—' },
            { value: 'support', label: 'Customer Support', count: countMap['support'] || 0, confidence: total > 0 ? ((confidenceMap['support'] || 0) / countMap['support'] / total * 100).toFixed(1) + '%' : '—' },
            { value: 'billing', label: 'Billing', count: countMap['billing'] || 0, confidence: total > 0 ? ((confidenceMap['billing'] || 0) / countMap['billing'] / total * 100).toFixed(1) + '%' : '—' },
            { value: 'other', label: 'Other', count: countMap['other'] || 0, confidence: total > 0 ? ((confidenceMap['other'] || 0) / countMap['other'] / total * 100).toFixed(1) + '%' : '—' },
          ])
        }
      } catch (error: any) {
        console.error('Failed to fetch categories:', error)
        toast({
          title: 'Error',
          description: 'Failed to load category data',
          variant: 'destructive',
        })
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [toast])

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" aria-label="Loading" />
        <p>Loading category data...</p>
      </div>
    )
  }

  return (
    <section className="categories-page">
      <h1>Email Categories</h1>

      <div className="categories-grid">
        {categories.map((cat) => (
          <div key={cat.value} className="category-card">
            <div className="category-icon">
              {cat.value === 'sales' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--forest-green)" strokeWidth={2}>
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 7l10 5 10-5" />
                </svg>
              )}
              {cat.value === 'internship' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--sage-green)" strokeWidth={2}>
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 7l10 5 10-5" />
                </svg>
              )}
              {cat.value === 'support' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--sage-green)" strokeWidth={2}>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              )}
              {cat.value === 'billing' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--forest-green)" strokeWidth={2}>
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 7l10 5 10-5" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
              {cat.value === 'other' && (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--sage-green)" strokeWidth={2}>
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 7l10 5 10-5" />
                  <line x1="6" y1="2" x2="6" y2="11" />
                  <line x1="18" y1="2" x2="18" y2="11" />
                </svg>
              )}
            </div>
            <div className="category-info">
              <h3>{cat.label}</h3>
              <p className="category-count">{cat.count} emails</p>
              {cat.confidence !== '—' && (
                <p className="category-confidence">Classification confidence: {cat.confidence}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="note">
        <p>Categories are auto-classified using the AI classifier with confidence scores shown above.</p>
        <p>Emails can be re-classified if needed.</p>
      </div>
    </section>
  )
}