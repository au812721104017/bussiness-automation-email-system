import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useToast } from '../hooks/use-toast';
export const DashboardPage = () => {
    const [stats, setStats] = useState({
        totalEmails: 0,
        totalRuns: 0,
        generatedDrafts: 0,
        pendingApprovals: 0,
        approvedDrafts: 0,
        sentEmails: 0,
        failedEmails: 0,
    });
    const [recentEmails, setRecentEmails] = useState([]);
    const [recentDrafts, setRecentDrafts] = useState([]);
    const [pendingApprovals, setPendingApprovals] = useState([]);
    const [systemHealth, setSystemHealth] = useState({ status: 'healthy', checks: {} });
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                // Fetch overview from admin API
                const ov = await fetch('http://127.0.0.1:8000/admin/overview');
                if (!ov.ok)
                    throw new Error('Failed to fetch overview');
                const overview = await ov.json();
                setStats(overview);
                // Fetch recent emails
                const emailsRes = await fetch('http://127.0.0.1:8000/admin/emails?limit=5');
                if (emailsRes.ok) {
                    const emailsData = await emailsRes.json();
                    setRecentEmails(emailsData.emails);
                }
                // Fetch recent drafts
                const draftsRes = await fetch('http://127.0.0.1:8000/admin/drafts?limit=5');
                if (draftsRes.ok) {
                    const draftsData = await draftsRes.json();
                    setRecentDrafts(draftsData.drafts);
                }
                // Fetch pending approvals
                const approvalsRes = await fetch('http://127.0.0.1:8000/admin/approvals?limit=5');
                if (approvalsRes.ok) {
                    const approvalsData = await approvalsRes.json();
                    setPendingApprovals(approvalsData.approvals.filter((a) => a.status === 'pending'));
                }
                // Health check
                const healthRes = await fetch('http://127.0.0.1:8000/health');
                if (healthRes.ok) {
                    const healthData = await healthRes.json();
                    setSystemHealth(healthData);
                }
            }
            catch (error) {
                console.error('Failed to fetch dashboard data:', error);
                toast({
                    title: 'Error',
                    description: 'Failed to load dashboard data',
                    variant: 'destructive',
                });
            }
            finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [toast]);
    if (loading) {
        return (_jsxs("div", { className: "loading-state", "aria-label": "Loading", children: [_jsx("div", { className: "spinner", "aria-label": "Loading" }), _jsx("p", { children: "Loading dashboard data..." })] }));
    }
    return (_jsxs("section", { className: "dashboard-page", children: [_jsx("h1", { children: "Dashboard" }), _jsxs("div", { className: "stats-grid", children: [_jsxs("div", { className: "stat-card", children: [_jsx("div", { className: "stat-value", children: stats.totalEmails }), _jsx("div", { className: "stat-label", children: "Total Emails" })] }), _jsxs("div", { className: "stat-card", children: [_jsx("div", { className: "stat-value", children: stats.totalRuns }), _jsx("div", { className: "stat-label", children: "Total Workflow Runs" })] }), _jsxs("div", { className: "stat-card", children: [_jsx("div", { className: "stat-value", children: stats.generatedDrafts }), _jsx("div", { className: "stat-label", children: "Generated Drafts" })] }), _jsxs("div", { className: "stat-card", children: [_jsx("div", { className: "stat-value", children: stats.pendingApprovals }), _jsx("div", { className: "stat-label", children: "Pending Approvals" })] }), _jsxs("div", { className: "stat-card", children: [_jsx("div", { className: "stat-value", children: stats.approvedDrafts }), _jsx("div", { className: "stat-label", children: "Approved Drafts" })] }), _jsxs("div", { className: "stat-card", children: [_jsx("div", { className: "stat-value", children: stats.sentEmails }), _jsx("div", { className: "stat-label", children: "Sent Emails" })] }), _jsxs("div", { className: "stat-card", children: [_jsx("div", { className: "stat-value", children: stats.failedEmails }), _jsx("div", { className: "stat-label", children: "Failed Emails" })] })] }), _jsxs("div", { className: "charts-section", children: [_jsxs("div", { className: "chart-card", children: [_jsx("h3", { children: "Email Activity" }), _jsx("div", { className: "activity-chart", children: _jsxs("div", { className: "placeholder-chart", children: [_jsxs("svg", { width: "100%", height: "200", viewBox: "0 0 100 50", fill: "none", children: [_jsx("rect", { width: "100", height: "50", rx: "5", fill: "var(--border-light)" }), _jsx("polyline", { points: "20,30 40,10 60,30 80,10 100,30", stroke: "var(--forest-green)", strokeWidth: 2, fill: "none" })] }), _jsx("p", { className: "chart-label", children: "No data available" })] }) })] }), _jsxs("div", { className: "chart-card", children: [_jsx("h3", { children: "Category Distribution" }), _jsxs("div", { className: "placeholder-chart", children: [_jsxs("svg", { width: "100%", height: "200", viewBox: "0 0 100 50", fill: "none", children: [_jsx("rect", { width: "100", height: "50", rx: "5", fill: "var(--border-light)" }), _jsx("text", { x: "50", y: "30", textAnchor: "middle", fill: "var(--text-muted)", fontSize: 14, children: "No data available" })] }), _jsx("p", { className: "chart-label", children: "Category distribution chart" })] })] })] }), _jsxs("div", { className: "recent-section", children: [_jsx("h3", { children: "Recent Emails" }), _jsxs("div", { className: "recent-emails", children: [recentEmails.map((email) => (_jsxs("div", { className: "recent-email-item", children: [_jsx("span", { className: "email-sender", children: email.sender || 'Unknown' }), _jsx("span", { className: "email-subject", children: email.subject || 'No subject' }), _jsx("span", { className: "email-date", children: email.received_at || 'Just now' })] }, email.id))), recentEmails.length === 0 && (_jsx("p", { className: "empty-state", children: "No emails found" }))] })] }), _jsxs("div", { className: "recent-section", children: [_jsx("h3", { children: "Recent Drafts" }), _jsxs("div", { className: "recent-drafts", children: [recentDrafts.map((draft) => (_jsxs("div", { className: "recent-draft-item", children: [_jsx("span", { className: "draft-subject", children: draft.subject || 'No subject' }), _jsxs("span", { className: "draft-confidence", children: ["Confidence: ", draft.confidence?.toFixed(2) || 'N/A'] }), _jsx("span", { className: "draft-status", children: _jsx("span", { className: `badge ${draft.approval_status || 'none'}`, children: draft.approval_status || 'none' }) })] }, draft.id))), recentDrafts.length === 0 && (_jsx("p", { className: "empty-state", children: "No drafts found" }))] })] }), _jsxs("div", { className: "approvals-section", children: [_jsx("h3", { children: "Pending Approvals" }), _jsxs("div", { className: "approval-list", children: [pendingApprovals.map((ap) => (_jsxs("div", { className: "approval-item", children: [_jsxs("span", { className: "approval-draft", children: ["Draft #", ap.draft_id] }), _jsx("span", { className: "approval-status pending", children: "Pending" }), _jsxs("span", { className: "approval-action", children: [_jsx("button", { className: "btn-approve small", children: "Approve" }), _jsx("button", { className: "btn-reject small", children: "Reject" })] })] }, ap.id))), pendingApprovals.length === 0 && (_jsx("p", { className: "empty-state", children: "No pending approvals" }))] })] }), _jsxs("div", { className: "health-section", children: [_jsx("h3", { children: "System Health" }), _jsxs("div", { className: "health-status", children: [_jsx("span", { className: `status-dot ${systemHealth.status === 'healthy' ? 'healthy' : 'warning'}` }), _jsx("span", { children: systemHealth.status }), _jsx("div", { className: "health-details", children: Object.entries(systemHealth.checks).map(([key, value]) => (_jsxs("div", { className: "health-check", children: [_jsxs("span", { className: "check-label", children: [key, ":"] }), _jsx("span", { className: "check-value", children: value })] }, key))) })] })] })] }));
};
