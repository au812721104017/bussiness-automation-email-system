import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useToast } from '../hooks/use-toast';
export const CategoriesPage = () => {
    const [categories, setCategories] = useState([
        { value: 'sales', label: 'Sales Enquiry', count: 0, confidence: '—' },
        { value: 'internship', label: 'Internship Enquiry', count: 0, confidence: '—' },
        { value: 'support', label: 'Customer Support', count: 0, confidence: '—' },
        { value: 'billing', label: 'Billing', count: 0, confidence: '—' },
        { value: 'other', label: 'Other', count: 0, confidence: '—' },
    ]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    useEffect(() => {
        async function fetchData() {
            try {
                // Fetch emails to calculate category distribution
                const emailsRes = await fetch('http://127.0.0.1:8000/admin/emails?limit=100');
                if (emailsRes.ok) {
                    const emailsData = await emailsRes.json();
                    const emails = emailsData.emails;
                    const countMap = {};
                    const confidenceMap = {};
                    emails.forEach((email) => {
                        const cat = email.category || 'other';
                        countMap[cat] = (countMap[cat] || 0) + 1;
                        if (email.confidence !== undefined) {
                            confidenceMap[cat] = (confidenceMap[cat] || 0) + email.confidence;
                        }
                    });
                    const total = emails.length;
                    setCategories([
                        { value: 'sales', label: 'Sales Enquiry', count: countMap['sales'] || 0, confidence: total > 0 ? ((confidenceMap['sales'] || 0) / countMap['sales'] / total * 100).toFixed(1) + '%' : '—' },
                        { value: 'internship', label: 'Internship Enquiry', count: countMap['internship'] || 0, confidence: total > 0 ? ((confidenceMap['internship'] || 0) / countMap['internship'] / total * 100).toFixed(1) + '%' : '—' },
                        { value: 'support', label: 'Customer Support', count: countMap['support'] || 0, confidence: total > 0 ? ((confidenceMap['support'] || 0) / countMap['support'] / total * 100).toFixed(1) + '%' : '—' },
                        { value: 'billing', label: 'Billing', count: countMap['billing'] || 0, confidence: total > 0 ? ((confidenceMap['billing'] || 0) / countMap['billing'] / total * 100).toFixed(1) + '%' : '—' },
                        { value: 'other', label: 'Other', count: countMap['other'] || 0, confidence: total > 0 ? ((confidenceMap['other'] || 0) / countMap['other'] / total * 100).toFixed(1) + '%' : '—' },
                    ]);
                }
            }
            catch (error) {
                console.error('Failed to fetch categories:', error);
                toast({
                    title: 'Error',
                    description: 'Failed to load category data',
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
        return (_jsxs("div", { className: "loading-state", children: [_jsx("div", { className: "spinner", "aria-label": "Loading" }), _jsx("p", { children: "Loading category data..." })] }));
    }
    return (_jsxs("section", { className: "categories-page", children: [_jsx("h1", { children: "Email Categories" }), _jsx("div", { className: "categories-grid", children: categories.map((cat) => (_jsxs("div", { className: "category-card", children: [_jsxs("div", { className: "category-icon", children: [cat.value === 'sales' && (_jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "var(--forest-green)", strokeWidth: 2, children: [_jsx("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }), _jsx("path", { d: "M2 7l10 5 10-5" })] })), cat.value === 'internship' && (_jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "var(--sage-green)", strokeWidth: 2, children: [_jsx("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }), _jsx("path", { d: "M2 7l10 5 10-5" })] })), cat.value === 'support' && (_jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "var(--sage-green)", strokeWidth: 2, children: [_jsx("circle", { cx: "12", cy: "12", r: "10" }), _jsx("path", { d: "M12 6v6l4 2" })] })), cat.value === 'billing' && (_jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "var(--forest-green)", strokeWidth: 2, children: [_jsx("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }), _jsx("path", { d: "M2 7l10 5 10-5" }), _jsx("circle", { cx: "12", cy: "12", r: "3" })] })), cat.value === 'other' && (_jsxs("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "var(--sage-green)", strokeWidth: 2, children: [_jsx("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }), _jsx("path", { d: "M2 7l10 5 10-5" }), _jsx("line", { x1: "6", y1: "2", x2: "6", y2: "11" }), _jsx("line", { x1: "18", y1: "2", x2: "18", y2: "11" })] }))] }), _jsxs("div", { className: "category-info", children: [_jsx("h3", { children: cat.label }), _jsxs("p", { className: "category-count", children: [cat.count, " emails"] }), cat.confidence !== '—' && (_jsxs("p", { className: "category-confidence", children: ["Classification confidence: ", cat.confidence] }))] })] }, cat.value))) }), _jsxs("div", { className: "note", children: [_jsx("p", { children: "Categories are auto-classified using the AI classifier with confidence scores shown above." }), _jsx("p", { children: "Emails can be re-classified if needed." })] })] }));
};
