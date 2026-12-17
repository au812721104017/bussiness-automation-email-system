import React, { useState, useEffect } from 'react'
import { useToast } from '../hooks/use-toast'

type SettingsState = {
  gmailAuth: {
    configured: boolean
    authenticated: boolean
  }
  appHealth: {
    status: string
    db: string
    checks: {
      db: string
      config: string
      approval_gate: string
    }
  }
  dbStatus: {
    status: string
    url: string
  }
  aiModel: {
    provider: string
    model: string
  }
  approvalRequirement: boolean
  scheduler: {
    enabled: boolean
    interval: number
  }
}

export const SettingsPage = () => {
  const SettingsStateDefault: SettingsState = {
    gmailAuth: {
      configured: false,
      authenticated: false,
    },
    appHealth: {
      status: 'healthy',
      db: 'ok',
      checks: {
        db: 'ok',
        config: 'ok',
        approval_gate: 'enabled',
      },
    },
    dbStatus: {
      status: 'unknown',
      url: 'sqlite:///./email_automation.db',
    },
    aiModel: {
      provider: 'mock',
      model: 'mock-reply-v1',
    },
    approvalRequirement: true,
    scheduler: {
      enabled: false,
      interval: 60,
    },
  }

  const [settings, setSettings] = useState<SettingsState>(SettingsStateDefault)
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        // Gmail auth status
        const gmailRes = await fetch('http://127.0.0.1:8000/gmail/auth/status')
        if (gmailRes.ok) {
          const gmailData = await gmailRes.json()
          setSettings((prev) => ({
            ...prev,
            gmailAuth: {
              configured: gmailData.configured,
              authenticated: gmailData.authenticated,
            },
          }))
        }

 // Health check for system status
        const healthRes = await fetch('http://127.0.0.1:8000/health')
        if (healthRes.ok) {
          const healthData: any = await healthRes.json()
          setSettings((prev: any) => ({
            ...prev,
            appHealth: {
              status: healthData.status,
              checks: {
                db: healthData.checks?.db || 'ok',
                config: healthData.checks?.config || 'ok',
                approval_gate: healthData.checks?.approval_gate || 'enabled',
              },
            },
          }))
        }

 // DB status
        const readyRes = await fetch('http://127.0.0.1:8000/ready')
        if (readyRes.ok) {
          const readyData: any = await readyRes.json()
          setSettings((prev) => ({
            ...prev,
            dbStatus: {
              status: readyData.ready ? 'ok' : 'failed',
              url: readyData?.dbUrl || settings.dbStatus.url,
            },
          }))
        }
      } catch (error: any) {
        console.error('Failed to fetch settings data:', error)
        toast({
          title: 'Error',
          description: 'Failed to load settings',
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
        <p>Loading settings data...</p>
      </div>
    )
  }

  return (
    <section className="settings-page">
      <h1>Settings</h1>

      <div className="settings-section">
        <h2>Gmail Connection</h2>
        <div className="setting-row">
          <span className="setting-label">Configured</span>
          <span className="setting-value">
            {settings.gmailAuth.configured ? 'Yes' : 'No'}
          </span>
        </div>
        <div className="setting-row">
          <span className="setting-label">Authenticated</span>
          <span className="setting-value">
            {settings.gmailAuth.authenticated ? 'Yes' : 'No'}
          </span>
        </div>
        <p className="setting-description">
          Gmail uses read-only scope (https://www.googleapis.com/auth/gmail.readonly). Tokens stored locally at ./token.json.
        </p>
        <button
          className="btn-secondary"
          onClick={() => window.open('/gmail/auth/url', '_blank')}
        >
          Configure Gmail
        </button>
      </div>

      <div className="settings-section">
        <h2>Application Health</h2>
        <div className="setting-row">
          <span className="setting-label">Status</span>
          <span className="setting-value">
            <span className={`status-dot ${settings.appHealth.status === 'healthy' ? 'healthy' : 'warning'}`} />
            {settings.appHealth.status}
          </span>
        </div>
        <div className="setting-row">
          <span className="setting-label">Database</span>
          <span className="setting-value">{settings.appHealth.checks.db || '—'}</span>
        </div>
        <div className="setting-row">
          <span className="setting-label">Phase</span>
          <span className="setting-value">{settings.appHealth.checks.config || '—'}</span>
        </div>
        <div className="setting-row">
          <span className="setting-label">Approval Gate</span>
          <span className="setting-value">
            {settings.appHealth.checks.approval_gate === 'enabled' ? 'Enabled' : 'Disabled'}
          </span>
        </div>
      </div>

      <div className="settings-section">
        <h2>Database Status</h2>
        <div className="setting-row">
          <span className="setting-label">URL</span>
          <span className="setting-value">{settings.dbStatus.url}</span>
        </div>
        <div className="setting-row">
          <span className="setting-label">Status</span>
          <span className="setting-value">{settings.dbStatus.status}</span>
        </div>
      </div>

      <div className="settings-section">
        <h2>AI Model Information</h2>
        <div className="setting-row">
          <span className="setting-label">Provider</span>
          <span className="setting-value">{settings.aiModel.provider}</span>
        </div>
        <div className="setting-row">
          <span className="setting-label">Model</span>
          <span className="setting-value">{settings.aiModel.model}</span>
        </div>
        <div className="setting-row">
          <span className="setting-label">RAG Top-K</span>
          <span className="setting-value">3</span>
        </div>
      </div>

      <div className="settings-section">
        <h2>Approval & Scheduler</h2>
        <div className="setting-row">
          <span className="setting-label">Approval Required</span>
          <span className="setting-value">{settings.approvalRequirement ? 'Yes' : 'No'}</span>
        </div>
        <div className="setting-row">
          <span className="setting-label">Scheduler</span>
          <span className="setting-value">
            {settings.scheduler.enabled ? 'Enabled' : 'Disabled'}
            <span className="setting-value-muted">({settings.scheduler.interval}s interval)</span>
          </span>
        </div>
        <p className="setting-description">
          Scheduler is kept disabled by default. Enable only if you need automated email polling.
        </p>
      </div>

      <div className="settings-section">
        <h2>System Information</h2>
        <div className="setting-row">
          <span className="setting-label">App Name</span>
          <span className="setting-value">AI Email Auto-Reply Agent</span>
        </div>
        <div className="setting-row">
          <span className="setting-label">Version</span>
          <span className="setting-value">1.0.0</span>
        </div>
        <div className="setting-row">
          <span className="setting-label">Environment</span>
          <span className="setting-value">development</span>
        </div>
        <div className="setting-row">
          <span className="setting-label">Phase</span>
          <span className="setting-value">15_final</span>
        </div>
      </div>
    </section>
  )
}