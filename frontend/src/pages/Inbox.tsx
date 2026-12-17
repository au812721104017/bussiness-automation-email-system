import React, { useState, useEffect } from 'react'
import { useToast } from '../hooks/use-toast'

export const InboxPage = () => {
  const [emails, setEmails] = useState([])
  const [filteredEmails, setFilteredEmails] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  const categories = [
    { value: 'all', label: 'All' },
    { value: 'sales', label: 'Sales Enquiry' },
    { value: 'internship', label: 'Internship Enquiry' },
    { value: 'support', label: 'Customer Support' },
    { value: 'billing', label: 'Billing' },
    { value: 'other', label: 'Other' },
  ]

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        const emailsRes = await fetch('http://127.0.0.1:8000/admin/emails?limit=20')
        if (emailsRes.ok) {
          const emailsData = await emailsRes.json()
          setEmails(emailsData.emails)
          setFilteredEmails(emailsData.emails)
        }
      } catch (error: any) {
        console.error('Failed to fetch emails:', error)
        toast({
          title: 'Error',
          description: 'Failed to load emails',
          variant: 'destructive',
        })
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [toast])

  const filtered = filteredEmails.filter((email: any) => {
    const searchLower = searchQuery.toLowerCase()
    const matchesSearch =
      !searchLower ||
      (email.sender && email.sender.toLowerCase().includes(searchLower)) ||
      (email.subject && email.subject.toLowerCase().includes(searchLower))
    const matchesCategory =
      selectedCategory === 'all' || email.category === selectedCategory
    const matchesStatus =
      selectedStatus === 'all' || email.run_status === selectedStatus
    return matchesSearch && matchesCategory && matchesStatus
  })

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    setSelectedCategory(value)
  }

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    setSelectedStatus(value)
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const searchLower = value.toLowerCase()
    setSearchQuery(value)
    setFilteredEmails(
      emails.filter((email: any) => {
        const matchesSearch =
          !searchLower ||
          (email.sender && email.sender.toLowerCase().includes(searchLower)) ||
          (email.subject && email.subject.toLowerCase().includes(searchLower))
        const matchesCategory =
          selectedCategory === 'all' || email.category === selectedCategory
        const matchesStatus =
          selectedStatus === 'all' || email.run_status === selectedStatus
        return matchesSearch && matchesCategory && matchesStatus
      })
    )
  }

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" aria-label="Loading" />
        <p>Loading inbox data...</p>
      </div>
    )
  }

  return (
    <section className="inbox-page">
      <h1>Email Inbox</h1>

      <div className="inbox-filters">
        <select
          className="filter-select"
          value={selectedCategory}
          onChange={handleCategoryChange}
          aria-label="Filter by category"
        >
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>

        <select
          className="filter-select"
          value={selectedStatus}
          onChange={handleStatusChange}
          aria-label="Filter by status"
        >
          <option value="all">All Status</option>
          <option value="new">New</option>
          <option value="read">Read</option>
          <option value="flagged">Flagged</option>
        </select>

        <div className="search-wrapper">
          <svg
            className="search-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search emails..."
            value={searchQuery}
            onChange={handleSearchChange}
            aria-label="Search emails"
          />
        </div>
      </div>

      <div className="emails-table">
        {filtered.length === 0 ? (
          <p className="empty-state">No emails found matching your criteria.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Sender</th>
                <th>Subject</th>
                <th>Received</th>
                <th>Priority</th>
                <th>Run ID</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((email: any) => (
                <tr key={email.id} className="email-row">
                  <td className="email-sender-cell">
                    <span className="email-sender-name">{email.sender || 'Unknown'}</span>
                  </td>
                  <td className="email-subject-cell">
                    <a href="#" className="email-subject-link">
                      {email.subject || 'No subject'}
                    </a>
                  </td>
                  <td className="email-date-cell">
                    {email.received_at ? new Date(email.received_at).toLocaleString() : 'N/A'}
                  </td>
                  <td className="email-priority-cell">
                    <span className={`badge ${email.priority || 'medium'}`}>
                      {email.priority || 'Medium'}
                    </span>
                  </td>
                  <td className="email-run-cell">
                    <span className="run-id">{email.run_id ? email.run_id.slice(0, 8) : '—'}</span>
                  </td>
                  <td className="email-actions-cell">
                    <button className="btn-view" onClick={() => viewEmail(email)}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="email-stats">
        <span>Total: {emails.length}</span>
        <span>Showing: {filtered.length}</span>
      </div>
    </section>
  )
}

function viewEmail(email: any) {
  // Navigate to email details or open details panel
  window.alert(`Email details:\nFrom: ${email.sender}\nSubject: ${email.subject}\nReceived: ${email.received_at}\nRun ID: ${email.run_id}`)
}