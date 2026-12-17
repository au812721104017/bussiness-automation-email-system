import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useToast } from '../hooks/use-toast';
export const ApprovalsPage = () => {
    const [approvals, setApprovals] = useState([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                const approvalsRes = await fetch('http://127.0.0.1:8000/admin/approvals?limit=20');
                if (approvalsRes.ok) {
                    const approvalsData = await approvalsRes.json();
                    setApprovals(approvalsData.approvals);
                }
            }
            catch (error) {
                console.error('Failed to fetch approvals:', error);
                toast({
                    title: 'Error',
                    description: 'Failed to load approvals',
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
        return (_jsxs("div", { className: "loading-state", children: [_jsx("div", { className: "spinner", "aria-label": "Loading" }), _jsx("p", { children: "Loading approvals data..." })] }));
    }
    const statuses = ['pending', 'approved', 'rejected'];
    return (_jsxs("section", { className: "approvals-page", children: [_jsx("h1", { children: "Approval Management" }), _jsx("div", { className: "approvals-stats", children: statuses.map((status) => {
                    const count = approvals.filter((a) => a.status === status).length;
                    return (_jsxs("div", { className: "approval-stat", children: [_jsx("span", { className: "stat-value", children: count }), _jsx("span", { className: "stat-label", children: status === 'pending' ? 'Pending' : status === 'approved' ? 'Approved' : 'Rejected' })] }, status));
                }) }), _jsx("div", { className: "approvals-table", children: approvals.length === 0 ? (_jsx("p", { className: "empty-state", children: "No approvals found" })) : (_jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Approval ID" }), _jsx("th", { children: "Run ID" }), _jsx("th", { children: "Draft ID" }), _jsx("th", { children: "Status" }), _jsx("th", { children: "Approver" }), _jsx("th", { children: "Created" }), _jsx("th", { children: "Actions" })] }) }), _jsx("tbody", { children: approvals.map((ap) => (_jsxs("tr", { className: "approval-row", children: [_jsx("td", { className: "approval-id", children: ap.id }), _jsx("td", { className: "approval-run-id", children: ap.run_id.slice(0, 8) }), _jsx("td", { className: "approval-draft-id", children: ap.draft_id }), _jsx("td", { className: "approval-status", children: _jsx("span", { className: `badge ${ap.status}`, children: ap.status }) }), _jsx("td", { className: "approval-approver", children: ap.approver || '—' }), _jsx("td", { className: "approval-created", children: ap.created_at ? new Date(ap.created_at).toLocaleString() : 'N/A' }), _jsxs("td", { className: "approval-actions", children: [_jsx("button", { className: "btn-approve small", onClick: () => reviewApproval(ap.id), children: "Review" }), ap.status === 'pending' && (_jsxs(_Fragment, { children: [_jsx("button", { className: "btn-approve small", onClick: () => approveApproval(ap.id, 'approved'), children: "Approve" }), _jsx("button", { className: "btn-reject small", onClick: () => approveApproval(ap.id, 'rejected'), children: "Reject" })] }))] })] }, ap.id))) })] })) }), _jsxs("div", { className: "approval-history", children: [_jsx("h3", { children: "Approval Workflow: Pending \u2192 Approved \u2192 Sent" }), _jsx("p", { children: "The approval gate enforces that only explicitly approved drafts can be sent. Rejected drafts are removed from the send queue." })] })] }));
};
function reviewApproval(approvalId) {
    window.alert(`Reviewing approval #${approvalId}`);
}
function approveApproval(approvalId, status) {
    window.alert(`${status} approval #${approvalId}`);
}
