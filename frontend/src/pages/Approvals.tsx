import React, { useState, useEffect } from 'react'
import { useToast } from '../hooks/use-toast'

export const ApprovalsPage = () => {
  const [approvals, setApprovals] = useState([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        const approvalsRes = await fetch('http://127.0.0.1:8000/admin/approvals?limit=20')
        if (approvalsRes.ok) {
          const approvalsData = await approvalsRes.json()
          setApprovals(approvalsData.approvals)
        }
      } catch (error: any) {
        console.error('Failed to fetch approvals:', error)
        toast({
          title: 'Error',
          description: 'Failed to load approvals',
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
        <p>Loading approvals data...</p>
      </div>
    )
  }

  const statuses = ['pending', 'approved', 'rejected']

  return (
    <section className="approvals-page">
      <h1>Approval Management</h1>

      <div className="approvals-stats">
        {statuses.map((status) => {
          const count = approvals.filter((a: any) => a.status === status).length
          return (
            <div key={status} className="approval-stat">
              <span className="stat-value">{count}</span>
              <span className="stat-label">{status === 'pending' ? 'Pending' : status === 'approved' ? 'Approved' : 'Rejected'}</span>
            </div>
          )
        })}
      </div>

      <div className="approvals-table">
        {approvals.length === 0 ? (
          <p className="empty-state">No approvals found</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Approval ID</th>
                <th>Run ID</th>
                <th>Draft ID</th>
                <th>Status</th>
                <th>Approver</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {approvals.map((ap: any) => (
                <tr key={ap.id} className="approval-row">
                  <td className="approval-id">{ap.id}</td>
                  <td className="approval-run-id">{ap.run_id.slice(0, 8)}</td>
                  <td className="approval-draft-id">{ap.draft_id}</td>
                  <td className="approval-status">
                    <span className={`badge ${ap.status}`}>
                      {ap.status}
                    </span>
                  </td>
                  <td className="approval-approver">{ap.approver || '—'}</td>
                  <td className="approval-created">
                    {ap.created_at ? new Date(ap.created_at).toLocaleString() : 'N/A'}
                  </td>
                  <td className="approval-actions">
                    <button className="btn-approve small" onClick={() => reviewApproval(ap.id)}>
                      Review
                    </button>
                    {ap.status === 'pending' && (
                      <>
                        <button className="btn-approve small" onClick={() => approveApproval(ap.id, 'approved')}>
                          Approve
                        </button>
                        <button className="btn-reject small" onClick={() => approveApproval(ap.id, 'rejected')}>
                          Reject
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="approval-history">
        <h3>Approval Workflow: Pending → Approved → Sent</h3>
        <p>
          The approval gate enforces that only explicitly approved drafts can be sent.
          Rejected drafts are removed from the send queue.
        </p>
      </div>
    </section>
  )
}

function reviewApproval(approvalId: number) {
  window.alert(`Reviewing approval #${approvalId}`)
}

function approveApproval(approvalId: number, status: 'approved' | 'rejected') {
  window.alert(`${status} approval #${approvalId}`)
}