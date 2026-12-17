import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useToast } from '../hooks/use-toast';
export const AuditPage = () => {
    const [audits, setAudits] = useState([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                const auditsRes = await fetch('http://127.0.0.1:8000/admin/audits?limit=50');
                if (auditsRes.ok) {
                    const auditsData = await auditsRes.json();
                    setAudits(auditsData.audits);
                }
            }
            catch (error) {
                console.error('Failed to fetch audits:', error);
                toast({
                    title: 'Error',
                    description: 'Failed to load audit logs',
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
        return (_jsxs("div", { className: "loading-state", children: [_jsx("div", { className: "spinner", "aria-label": "Loading" }), _jsx("p", { children: "Loading audit logs data..." })] }));
    }
    return (_jsxs("section", { className: "audit-page", children: [_jsx("h1", { children: "Audit Logs" }), _jsx("div", { className: "audits-table", children: audits.length === 0 ? (_jsx("p", { className: "empty-state", children: "No audit logs found" })) : (_jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Action" }), _jsx("th", { children: "Timestamp" }), _jsx("th", { children: "Run ID" }), _jsx("th", { children: "Draft ID" }), _jsx("th", { children: "Approval Status" }), _jsx("th", { children: "Event Details" })] }) }), _jsx("tbody", { children: audits.map((audit) => (_jsxs("tr", { className: "audit-row", children: [_jsx("td", { className: "audit-action", children: _jsx("span", { className: "action-type", children: audit.event_type }) }), _jsx("td", { className: "audit-timestamp", children: audit.created_at ? new Date(audit.created_at).toLocaleString() : 'N/A' }), _jsx("td", { className: "audit-run-id", children: audit.run_id ? audit.run_id.slice(0, 8) : '—' }), _jsx("td", { className: "audit-draft-id", children: audit.draft_id ? String(audit.draft_id) : '—' }), _jsx("td", { className: "audit-approval", children: _jsx("span", { className: `badge ${audit.status || 'none'}`, children: audit.status || 'none' }) }), _jsx("td", { className: "audit-details", children: audit.safe_metadata ? (_jsx("pre", { className: "safe-metadata", children: JSON.stringify(audit.safe_metadata, null, 2).substring(0, 500) })) : (_jsx("span", { className: "no-metadata", children: "\u2014" })) })] }, audit.id))) })] })) }), _jsxs("div", { className: "audit-note", children: [_jsx("p", { children: "All audit logs track system events without exposing credentials, OAuth tokens, or private secrets." }), _jsx("p", { children: "Safe metadata is truncated to prevent PII exposure." })] })] }));
};
