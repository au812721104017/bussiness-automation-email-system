import React, { useState, useEffect } from 'react'
import { useToast } from '../hooks/use-toast'

export const DraftsPage = () => {
  const [drafts, setDrafts] = useState([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        const draftsRes = await fetch('http://127.0.0.1:8000/admin/drafts?limit=20')
        if (draftsRes.ok) {
          const draftsData = await draftsRes.json()
          setDrafts(draftsData.drafts)
        }
      } catch (error: any) {
        console.error('Failed to fetch drafts:', error)
        toast({
          title: 'Error',
          description: 'Failed to load drafts',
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
      <div className="loading-state" aria-label="Loading">
        <div className="spinner" />
        <p>Loading drafts data...</p>
      </div>
    )
  }

  const statuses = ['pending', 'approved', 'rejected']

  return (
    <section className="drafts-page">
      <h1>AI Reply Drafts</h1>

      <div className="drafts-toolbar">
        <select
          className="filter-select"
          aria-label="Filter drafts by status"
        >
          <option value="">All Statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status === 'pending' ? 'Pending Approval' : status === 'approved' ? 'Approved' : 'Rejected'}
            </option>
          ))}
        </select>
        <span className="drafts-count">
          {drafts.length} drafts{' '}
          {drafts.length > 0 && (
            <span className="drafts-pending">
              {drafts.filter((d: any) => d.approval_status === 'pending').length} pending
            </span>
          )}
        </span>
      </div>

      {drafts.length === 0 ? (
        <div className="empty-state">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--border-light)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 3 7 12 17 21" />
            <line x1="7" y1="12" x2="17" y2="12" />
          </svg>
          <p>No drafts found</p>
        </div>
      ) : (
        <div className="drafts-table">
          <table>
            <thead>
              <tr>
                <th>Recipient</th>
                <th>Subject</th>
                <th>Classification</th>
                <th>Confidence</th>
                <th>Risk</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {drafts.map((draft: any) => (
                <tr key={draft.id} className="draft-row">
                  <td className="draft-recipient">
                    <span className="draft-email">{draft.run_id ? `Run: ${draft.run_id.slice(0, 8)}` : 'N/A'}</span>
                  </td>
                  <td className="draft-subject-cell">
                    <a href="#" className="draft-subject-link">
                      {draft.subject || 'No subject'}
                    </a>
                  </td>
                  <td className="draft-classification">
                    <span className="badge">{draft.intent || 'unknown'}</span>
                  </td>
                  <td className="draft-confidence">
                    {draft.confidence !== undefined ? `${draft.confidence.toFixed(2)}` : 'N/A'}
                  </td>
                  <td className="draft-risk">
                    <span className={`badge ${draft.risk_level || 'low'}`}>
                      {draft.risk_level || 'low'}
                    </span>
                  </td>
                  <td className="draft-status">
                    <span className={`badge ${draft.approval_status || 'none'}`}>
                      {draft.approval_status || 'none'}
                    </span>
                  </td>
                  <td className="draft-actions">
                    <button className="btn-view small" onClick={() => viewDraft(draft.id)}>View</button>
                    <button className="btn-edit small" onClick={() => editDraft(draft.id)}>Edit</button>
                    <button className="btn-approve small" onClick={() => approveDraft(draft.id)}>Approve</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="draft-detail-overlay" id="draft-detail-overlay">
        <div className="draft-detail-content">
          <span className="draft-detail-close" onClick={() => closeDetail()}>×</span>
          <h2>Draft Details</h2>
          <div className="draft-detail-body">
            <p>Draft content will appear here</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function viewDraft(draftId: number) {
  window.alert(`Viewing draft #${draftId}`)
}

function editDraft(draftId: number) {
  window.alert(`Editing draft #${draftId}`)
}

function approveDraft(draftId: number) {
  window.alert(`Approving draft #${draftId}`)
}

function closeDetail() {
  const overlay = document.getElementById('draft-detail-overlay')
  if (overlay) overlay.style.display = 'none'
}