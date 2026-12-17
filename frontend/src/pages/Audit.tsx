import React, { useState, useEffect } from 'react'
import { useToast } from '../hooks/use-toast'

export const AuditPage = () => {
  const [audits, setAudits] = useState([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        const auditsRes = await fetch('http://127.0.0.1:8000/admin/audits?limit=50')
        if (auditsRes.ok) {
          const auditsData = await auditsRes.json()
          setAudits(auditsData.audits)
        }
      } catch (error: any) {
        console.error('Failed to fetch audits:', error)
        toast({
          title: 'Error',
          description: 'Failed to load audit logs',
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
        <p>Loading audit logs data...</p>
      </div>
    )
  }

  return (
    <section className="audit-page">
      <h1>Audit Logs</h1>

      <div className="audits-table">
        {audits.length === 0 ? (
          <p className="empty-state">No audit logs found</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Action</th>
                <th>Timestamp</th>
                <th>Run ID</th>
                <th>Draft ID</th>
                <th>Approval Status</th>
                <th>Event Details</th>
              </tr>
            </thead>
            <tbody>
              {audits.map((audit: any) => (
                <tr key={audit.id} className="audit-row">
                  <td className="audit-action">
                    <span className="action-type">{audit.event_type}</span>
                  </td>
                  <td className="audit-timestamp">
                    {audit.created_at ? new Date(audit.created_at).toLocaleString() : 'N/A'}
                  </td>
                  <td className="audit-run-id">
                    {audit.run_id ? audit.run_id.slice(0, 8) : '—'}
                  </td>
                  <td className="audit-draft-id">
                    {audit.draft_id ? String(audit.draft_id) : '—'}
                  </td>
                  <td className="audit-approval">
                    <span className={`badge ${audit.status || 'none'}`}>
                      {audit.status || 'none'}
                    </span>
                  </td>
                  <td className="audit-details">
                    {audit.safe_metadata ? (
                      <pre className="safe-metadata">
                        {JSON.stringify(audit.safe_metadata, null, 2).substring(0, 500)}
                      </pre>
                    ) : (
                      <span className="no-metadata">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="audit-note">
        <p>All audit logs track system events without exposing credentials, OAuth tokens, or private secrets.</p>
        <p>Safe metadata is truncated to prevent PII exposure.</p>
      </div>
    </section>
  )
}