import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useToast } from '../hooks/use-toast';
export const DraftsPage = () => {
    const [drafts, setDrafts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                const draftsRes = await fetch('http://127.0.0.1:8000/admin/drafts?limit=20');
                if (draftsRes.ok) {
                    const draftsData = await draftsRes.json();
                    setDrafts(draftsData.drafts);
                }
            }
            catch (error) {
                console.error('Failed to fetch drafts:', error);
                toast({
                    title: 'Error',
                    description: 'Failed to load drafts',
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
        return (_jsxs("div", { className: "loading-state", "aria-label": "Loading", children: [_jsx("div", { className: "spinner" }), _jsx("p", { children: "Loading drafts data..." })] }));
    }
    const statuses = ['pending', 'approved', 'rejected'];
    return (_jsxs("section", { className: "drafts-page", children: [_jsx("h1", { children: "AI Reply Drafts" }), _jsxs("div", { className: "drafts-toolbar", children: [_jsxs("select", { className: "filter-select", "aria-label": "Filter drafts by status", children: [_jsx("option", { value: "", children: "All Statuses" }), statuses.map((status) => (_jsx("option", { value: status, children: status === 'pending' ? 'Pending Approval' : status === 'approved' ? 'Approved' : 'Rejected' }, status)))] }), _jsxs("span", { className: "drafts-count", children: [drafts.length, " drafts", ' ', drafts.length > 0 && (_jsxs("span", { className: "drafts-pending", children: [drafts.filter((d) => d.approval_status === 'pending').length, " pending"] }))] })] }), drafts.length === 0 ? (_jsxs("div", { className: "empty-state", children: [_jsxs("svg", { width: "48", height: "48", viewBox: "0 0 24 24", fill: "none", stroke: "var(--border-light)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), _jsx("polyline", { points: "17 3 7 12 17 21" }), _jsx("line", { x1: "7", y1: "12", x2: "17", y2: "12" })] }), _jsx("p", { children: "No drafts found" })] })) : (_jsx("div", { className: "drafts-table", children: _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Recipient" }), _jsx("th", { children: "Subject" }), _jsx("th", { children: "Classification" }), _jsx("th", { children: "Confidence" }), _jsx("th", { children: "Risk" }), _jsx("th", { children: "Status" }), _jsx("th", { children: "Actions" })] }) }), _jsx("tbody", { children: drafts.map((draft) => (_jsxs("tr", { className: "draft-row", children: [_jsx("td", { className: "draft-recipient", children: _jsx("span", { className: "draft-email", children: draft.run_id ? `Run: ${draft.run_id.slice(0, 8)}` : 'N/A' }) }), _jsx("td", { className: "draft-subject-cell", children: _jsx("a", { href: "#", className: "draft-subject-link", children: draft.subject || 'No subject' }) }), _jsx("td", { className: "draft-classification", children: _jsx("span", { className: "badge", children: draft.intent || 'unknown' }) }), _jsx("td", { className: "draft-confidence", children: draft.confidence !== undefined ? `${draft.confidence.toFixed(2)}` : 'N/A' }), _jsx("td", { className: "draft-risk", children: _jsx("span", { className: `badge ${draft.risk_level || 'low'}`, children: draft.risk_level || 'low' }) }), _jsx("td", { className: "draft-status", children: _jsx("span", { className: `badge ${draft.approval_status || 'none'}`, children: draft.approval_status || 'none' }) }), _jsxs("td", { className: "draft-actions", children: [_jsx("button", { className: "btn-view small", onClick: () => viewDraft(draft.id), children: "View" }), _jsx("button", { className: "btn-edit small", onClick: () => editDraft(draft.id), children: "Edit" }), _jsx("button", { className: "btn-approve small", onClick: () => approveDraft(draft.id), children: "Approve" })] })] }, draft.id))) })] }) })), _jsx("div", { className: "draft-detail-overlay", id: "draft-detail-overlay", children: _jsxs("div", { className: "draft-detail-content", children: [_jsx("span", { className: "draft-detail-close", onClick: () => closeDetail(), children: "\u00D7" }), _jsx("h2", { children: "Draft Details" }), _jsx("div", { className: "draft-detail-body", children: _jsx("p", { children: "Draft content will appear here" }) })] }) })] }));
};
function viewDraft(draftId) {
    window.alert(`Viewing draft #${draftId}`);
}
function editDraft(draftId) {
    window.alert(`Editing draft #${draftId}`);
}
function approveDraft(draftId) {
    window.alert(`Approving draft #${draftId}`);
}
function closeDetail() {
    const overlay = document.getElementById('draft-detail-overlay');
    if (overlay)
        overlay.style.display = 'none';
}
