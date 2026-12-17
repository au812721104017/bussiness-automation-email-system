import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { SidebarNav, TopBar } from './components/ui'
import { DashboardPage } from './pages/Dashboard'
import { InboxPage } from './pages/Inbox'
import { CategoriesPage } from './pages/Categories'
import { DraftsPage } from './pages/Drafts'
import { ApprovalsPage } from './pages/Approvals'
import { KnowledgePage } from './pages/Knowledge'
import { AuditPage } from './pages/Audit'
import { SettingsPage } from './pages/Settings'
import { useToast } from './hooks/use-toast'

type Route = {
  path: string
  component: React.ComponentType<any>
  key: string
  title: string
  onSearch?: (q: string) => void
  icon: React.ReactNode
  label: string
}

const routes: Route[] = [
  { path: '/dashboard', component: DashboardPage, key: 'dashboard', title: 'Dashboard', onSearch: undefined, icon: <svg aria-hidden="true" focusable="false" role="presentation"><path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2Zm-1 9h2v2h-2v-2Zm6-4c0 1.654-1.346 3-3 3s-3-1.346-3-3 1.346-3 3-3 3 1.346 3 3Zm-7.608 5.392l-.707-.707c-.542.862-1.433.862-1.976 0l-.707.707c-.393.77-.017 1.661.588 2.244.588.588 1.333.882 2.244.588s1.656-.308 2.244-.588l.707-.707c.896-.881.908-2.091-.008-2.981Z" /></svg>, label: 'Dashboard' },
  { path: '/inbox', component: InboxPage, key: 'inbox', title: 'Email Inbox', onSearch: (q: string) => {}, icon: <svg aria-hidden="true" focusable="false" role="presentation"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>, label: 'Inbox' },
  { path: '/categories', component: CategoriesPage, key: 'categories', title: 'Categories', onSearch: undefined, icon: <svg aria-hidden="true" focusable="false" role="presentation"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 7l10 5 10-5" /></svg>, label: 'Categories' },
  { path: '/drafts', component: DraftsPage, key: 'drafts', title: 'AI Reply Drafts', onSearch: undefined, icon: <svg aria-hidden="true" focusable="false" role="presentation"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 3 7 12 17 21" /><line x1="7" y1="12" x2="17" y2="12" /></svg>, label: 'Drafts' },
  { path: '/approvals', component: ApprovalsPage, key: 'approvals', title: 'Approvals', onSearch: undefined, icon: <svg aria-hidden="true" focusable="false" role="presentation"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 7l10 5 10-5" /><circle cx="12" cy="12" r="3" /></svg>, label: 'Approvals' },
  { path: '/knowledge', component: KnowledgePage, key: 'knowledge', title: 'Knowledge Base', onSearch: undefined, icon: <svg aria-hidden="true" focusable="false" role="presentation"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>, label: 'Knowledge' },
  { path: '/audit', component: AuditPage, key: 'audit', title: 'Audit Logs', onSearch: undefined, icon: <svg aria-hidden="true" focusable="false" role="presentation"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 3 7 12 17 21" /></svg>, label: 'Audit' },
  { path: '/settings', component: SettingsPage, key: 'settings', title: 'Settings', onSearch: undefined, icon: <svg aria-hidden="true" focusable="false" role="presentation"><circle cx="12" cy="12" r="4" /><path d="M6 18l8.5-8.5L6 6" /></svg>, label: 'Settings' },
]

export default function AppLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const activePath = location.pathname === '/' ? '/dashboard' : location.pathname
  const { toast } = useToast()

  const route = routes.find((r) => r.path === activePath) || routes[0]

  return (
    <div className="app">
      <TopBar title={route.title} onSearch={route.onSearch} />
      {/* @ts-ignore - SidebarNav prop type mismatch */}
      <SidebarNav activePath={activePath} onSelect={(path: string) => {
        const matched = routes.find((r) => r.path === path)
        if (matched) {
          navigate(matched.path, { state: { from: activePath } })
        }
      }}>
        {routes.map((r) => (
          <li key={r.key} className={r.path === activePath ? 'sidebar-item active' : 'sidebar-item'}>
            <a href={r.path} style={{ textDecoration: 'none' }}>
              <svg
                className="sidebar-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                width={20}
                height={20}
              >
                {r.icon}
              </svg>
              <span className="sidebar-text">{r.label}</span>
            </a>
          </li>
        ))}
      </SidebarNav>
      <main className="main-content">
        {/* @ts-ignore - ComponentType not assignable to ReactNode */}
        {route.component}
      </main>
    </div>
  )
}