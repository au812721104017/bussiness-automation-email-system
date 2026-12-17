import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useToast } from '../hooks/use-toast';
export const InboxPage = () => {
    const [emails, setEmails] = useState([]);
    const [filteredEmails, setFilteredEmails] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    const categories = [
        { value: 'all', label: 'All' },
        { value: 'sales', label: 'Sales Enquiry' },
        { value: 'internship', label: 'Internship Enquiry' },
        { value: 'support', label: 'Customer Support' },
        { value: 'billing', label: 'Billing' },
        { value: 'other', label: 'Other' },
    ];
    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                const emailsRes = await fetch('http://127.0.0.1:8000/admin/emails?limit=20');
                if (emailsRes.ok) {
                    const emailsData = await emailsRes.json();
                    setEmails(emailsData.emails);
                    setFilteredEmails(emailsData.emails);
                }
            }
            catch (error) {
                console.error('Failed to fetch emails:', error);
                toast({
                    title: 'Error',
                    description: 'Failed to load emails',
                    variant: 'destructive',
                });
            }
            finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [toast]);
    const filtered = filteredEmails.filter((email) => {
        const searchLower = searchQuery.toLowerCase();
        const matchesSearch = !searchLower ||
            (email.sender && email.sender.toLowerCase().includes(searchLower)) ||
            (email.subject && email.subject.toLowerCase().includes(searchLower));
        const matchesCategory = selectedCategory === 'all' || email.category === selectedCategory;
        const matchesStatus = selectedStatus === 'all' || email.run_status === selectedStatus;
        return matchesSearch && matchesCategory && matchesStatus;
    });
    const handleCategoryChange = (e) => {
        const value = e.target.value;
        setSelectedCategory(value);
    };
    const handleStatusChange = (e) => {
        const value = e.target.value;
        setSelectedStatus(value);
    };
    const handleSearchChange = (e) => {
        const value = e.target.value;
        const searchLower = value.toLowerCase();
        setSearchQuery(value);
        setFilteredEmails(emails.filter((email) => {
            const matchesSearch = !searchLower ||
                (email.sender && email.sender.toLowerCase().includes(searchLower)) ||
                (email.subject && email.subject.toLowerCase().includes(searchLower));
            const matchesCategory = selectedCategory === 'all' || email.category === selectedCategory;
            const matchesStatus = selectedStatus === 'all' || email.run_status === selectedStatus;
            return matchesSearch && matchesCategory && matchesStatus;
        }));
    };
    if (loading) {
        return (_jsxs("div", { className: "loading-state", children: [_jsx("div", { className: "spinner", "aria-label": "Loading" }), _jsx("p", { children: "Loading inbox data..." })] }));
    }
    return (_jsxs("section", { className: "inbox-page", children: [_jsx("h1", { children: "Email Inbox" }), _jsxs("div", { className: "inbox-filters", children: [_jsx("select", { className: "filter-select", value: selectedCategory, onChange: handleCategoryChange, "aria-label": "Filter by category", children: categories.map((cat) => (_jsx("option", { value: cat.value, children: cat.label }, cat.value))) }), _jsxs("select", { className: "filter-select", value: selectedStatus, onChange: handleStatusChange, "aria-label": "Filter by status", children: [_jsx("option", { value: "all", children: "All Status" }), _jsx("option", { value: "new", children: "New" }), _jsx("option", { value: "read", children: "Read" }), _jsx("option", { value: "flagged", children: "Flagged" })] }), _jsxs("div", { className: "search-wrapper", children: [_jsxs("svg", { className: "search-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("circle", { cx: "11", cy: "11", r: "8" }), _jsx("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" })] }), _jsx("input", { type: "text", className: "search-input", placeholder: "Search emails...", value: searchQuery, onChange: handleSearchChange, "aria-label": "Search emails" })] })] }), _jsx("div", { className: "emails-table", children: filtered.length === 0 ? (_jsx("p", { className: "empty-state", children: "No emails found matching your criteria." })) : (_jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Sender" }), _jsx("th", { children: "Subject" }), _jsx("th", { children: "Received" }), _jsx("th", { children: "Priority" }), _jsx("th", { children: "Run ID" }), _jsx("th", { children: "Actions" })] }) }), _jsx("tbody", { children: filtered.map((email) => (_jsxs("tr", { className: "email-row", children: [_jsx("td", { className: "email-sender-cell", children: _jsx("span", { className: "email-sender-name", children: email.sender || 'Unknown' }) }), _jsx("td", { className: "email-subject-cell", children: _jsx("a", { href: "#", className: "email-subject-link", children: email.subject || 'No subject' }) }), _jsx("td", { className: "email-date-cell", children: email.received_at ? new Date(email.received_at).toLocaleString() : 'N/A' }), _jsx("td", { className: "email-priority-cell", children: _jsx("span", { className: `badge ${email.priority || 'medium'}`, children: email.priority || 'Medium' }) }), _jsx("td", { className: "email-run-cell", children: _jsx("span", { className: "run-id", children: email.run_id ? email.run_id.slice(0, 8) : '—' }) }), _jsx("td", { className: "email-actions-cell", children: _jsx("button", { className: "btn-view", onClick: () => viewEmail(email), children: "View" }) })] }, email.id))) })] })) }), _jsxs("div", { className: "email-stats", children: [_jsxs("span", { children: ["Total: ", emails.length] }), _jsxs("span", { children: ["Showing: ", filtered.length] })] })] }));
};
function viewEmail(email) {
    // Navigate to email details or open details panel
    window.alert(`Email details:\nFrom: ${email.sender}\nSubject: ${email.subject}\nReceived: ${email.received_at}\nRun ID: ${email.run_id}`);
}
