import React, { useState, useEffect } from 'react'
import { useToast } from '../hooks/use-toast'

export const DashboardPage = () => {
  const [stats, setStats] = useState({
    totalEmails: 0,
    totalRuns: 0,
    generatedDrafts: 0,
    pendingApprovals: 0,
    approvedDrafts: 0,
    sentEmails: 0,
    failedEmails: 0,
  })
  const [recentEmails, setRecentEmails] = useState([])
  const [recentDrafts, setRecentDrafts] = useState([])
  const [pendingApprovals, setPendingApprovals] = useState([])
  const [systemHealth, setSystemHealth] = useState({ status: 'healthy', checks: {} })
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        // Fetch overview from admin API
        const ov = await fetch('http://127.0.0.1:8000/admin/overview')
        if (!ov.ok) throw new Error('Failed to fetch overview')
        const overview = await ov.json()
        setStats(overview)

        // Fetch recent emails
        const emailsRes = await fetch('http://127.0.0.1:8000/admin/emails?limit=5')
        if (emailsRes.ok) {
          const emailsData = await emailsRes.json()
          setRecentEmails(emailsData.emails)
        }

        // Fetch recent drafts
        const draftsRes = await fetch('http://127.0.0.1:8000/admin/drafts?limit=5')
        if (draftsRes.ok) {
          const draftsData = await draftsRes.json()
          setRecentDrafts(draftsData.drafts)
        }

        // Fetch pending approvals
        const approvalsRes = await fetch('http://127.0.0.1:8000/admin/approvals?limit=5')
        if (approvalsRes.ok) {
          const approvalsData = await approvalsRes.json()
          setPendingApprovals(approvalsData.approvals.filter((a: any) => a.status === 'pending'))
        }

        // Health check
        const healthRes = await fetch('http://127.0.0.1:8000/health')
        if (healthRes.ok) {
          const healthData = await healthRes.json()
          setSystemHealth(healthData)
        }
      } catch (error: any) {
        console.error('Failed to fetch dashboard data:', error)
        toast({
          title: 'Error',
          description: 'Failed to load dashboard data',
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
        <div className="spinner" aria-label="Loading" />
        <p>Loading dashboard data...</p>
      </div>
    )
  }

  return (
    <section className="dashboard-page">
      <h1>Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.totalEmails}</div>
          <div className="stat-label">Total Emails</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.totalRuns}</div>
          <div className="stat-label">Total Workflow Runs</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.generatedDrafts}</div>
          <div className="stat-label">Generated Drafts</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.pendingApprovals}</div>
          <div className="stat-label">Pending Approvals</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.approvedDrafts}</div>
          <div className="stat-label">Approved Drafts</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.sentEmails}</div>
          <div className="stat-label">Sent Emails</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.failedEmails}</div>
          <div className="stat-label">Failed Emails</div>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-card">
          <h3>Email Activity</h3>
          <div className="activity-chart">
            <div className="placeholder-chart">
              <svg width="100%" height="200" viewBox="0 0 100 50" fill="none">
                <rect width="100" height="50" rx="5" fill="var(--border-light)" />
                <polyline points="20,30 40,10 60,30 80,10 100,30" stroke="var(--forest-green)" strokeWidth={2} fill="none" />
              </svg>
              <p className="chart-label">No data available</p>
            </div>
          </div>
        </div>

        <div className="chart-card">
          <h3>Category Distribution</h3>
          <div className="placeholder-chart">
            <svg width="100%" height="200" viewBox="0 0 100 50" fill="none">
              <rect width="100" height="50" rx="5" fill="var(--border-light)" />
              <text x="50" y="30" textAnchor="middle" fill="var(--text-muted)" fontSize={14}>
                No data available
              </text>
            </svg>
            <p className="chart-label">Category distribution chart</p>
          </div>
        </div>
      </div>

      <div className="recent-section">
        <h3>Recent Emails</h3>
        <div className="recent-emails">
          {recentEmails.map((email: any) => (
            <div key={email.id} className="recent-email-item">
              <span className="email-sender">{email.sender || 'Unknown'}</span>
              <span className="email-subject">{email.subject || 'No subject'}</span>
              <span className="email-date">{email.received_at || 'Just now'}</span>
            </div>
          ))}
          {recentEmails.length === 0 && (
            <p className="empty-state">No emails found</p>
          )}
        </div>
      </div>

      <div className="recent-section">
        <h3>Recent Drafts</h3>
        <div className="recent-drafts">
          {recentDrafts.map((draft: any) => (
            <div key={draft.id} className="recent-draft-item">
              <span className="draft-subject">{draft.subject || 'No subject'}</span>
              <span className="draft-confidence">Confidence: {draft.confidence?.toFixed(2) || 'N/A'}</span>
              <span className="draft-status">
                <span className={`badge ${draft.approval_status || 'none'}`}>
                  {draft.approval_status || 'none'}
                </span>
              </span>
            </div>
          ))}
          {recentDrafts.length === 0 && (
            <p className="empty-state">No drafts found</p>
          )}
        </div>
      </div>

      <div className="approvals-section">
        <h3>Pending Approvals</h3>
        <div className="approval-list">
          {pendingApprovals.map((ap: any) => (
            <div key={ap.id} className="approval-item">
              <span className="approval-draft">Draft #{ap.draft_id}</span>
              <span className="approval-status pending">Pending</span>
              <span className="approval-action">
                <button className="btn-approve small">Approve</button>
                <button className="btn-reject small">Reject</button>
              </span>
            </div>
          ))}
          {pendingApprovals.length === 0 && (
            <p className="empty-state">No pending approvals</p>
          )}
        </div>
      </div>

      <div className="health-section">
        <h3>System Health</h3>
        <div className="health-status">
          <span className={`status-dot ${systemHealth.status === 'healthy' ? 'healthy' : 'warning'}`} />
          <span>{systemHealth.status}</span>
          <div className="health-details">
            {Object.entries(systemHealth.checks).map(([key, value]: [string, any]) => (
              <div key={key} className="health-check">
                <span className="check-label">{key}:</span>
                <span className="check-value">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}