import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLocation, useNavigate } from 'react-router-dom';
import { SidebarNav, TopBar } from './components/ui';
import { DashboardPage } from './pages/Dashboard';
import { InboxPage } from './pages/Inbox';
import { CategoriesPage } from './pages/Categories';
import { DraftsPage } from './pages/Drafts';
import { ApprovalsPage } from './pages/Approvals';
import { KnowledgePage } from './pages/Knowledge';
import { AuditPage } from './pages/Audit';
import { SettingsPage } from './pages/Settings';
import { useToast } from './hooks/use-toast';
const routes = [
    { path: '/dashboard', component: DashboardPage, key: 'dashboard', title: 'Dashboard', onSearch: undefined, icon: _jsx("svg", { "aria-hidden": "true", focusable: "false", role: "presentation", children: _jsx("path", { d: "M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2Zm-1 9h2v2h-2v-2Zm6-4c0 1.654-1.346 3-3 3s-3-1.346-3-3 1.346-3 3-3 3 1.346 3 3Zm-7.608 5.392l-.707-.707c-.542.862-1.433.862-1.976 0l-.707.707c-.393.77-.017 1.661.588 2.244.588.588 1.333.882 2.244.588s1.656-.308 2.244-.588l.707-.707c.896-.881.908-2.091-.008-2.981Z" }) }), label: 'Dashboard' },
    { path: '/inbox', component: InboxPage, key: 'inbox', title: 'Email Inbox', onSearch: (q) => { }, icon: _jsxs("svg", { "aria-hidden": "true", focusable: "false", role: "presentation", children: [_jsx("circle", { cx: "11", cy: "11", r: "8" }), _jsx("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" })] }), label: 'Inbox' },
    { path: '/categories', component: CategoriesPage, key: 'categories', title: 'Categories', onSearch: undefined, icon: _jsxs("svg", { "aria-hidden": "true", focusable: "false", role: "presentation", children: [_jsx("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }), _jsx("path", { d: "M2 7l10 5 10-5" })] }), label: 'Categories' },
    { path: '/drafts', component: DraftsPage, key: 'drafts', title: 'AI Reply Drafts', onSearch: undefined, icon: _jsxs("svg", { "aria-hidden": "true", focusable: "false", role: "presentation", children: [_jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), _jsx("polyline", { points: "17 3 7 12 17 21" }), _jsx("line", { x1: "7", y1: "12", x2: "17", y2: "12" })] }), label: 'Drafts' },
    { path: '/approvals', component: ApprovalsPage, key: 'approvals', title: 'Approvals', onSearch: undefined, icon: _jsxs("svg", { "aria-hidden": "true", focusable: "false", role: "presentation", children: [_jsx("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }), _jsx("path", { d: "M2 7l10 5 10-5" }), _jsx("circle", { cx: "12", cy: "12", r: "3" })] }), label: 'Approvals' },
    { path: '/knowledge', component: KnowledgePage, key: 'knowledge', title: 'Knowledge Base', onSearch: undefined, icon: _jsxs("svg", { "aria-hidden": "true", focusable: "false", role: "presentation", children: [_jsx("circle", { cx: "12", cy: "12", r: "10" }), _jsx("path", { d: "M12 6v6l4 2" })] }), label: 'Knowledge' },
    { path: '/audit', component: AuditPage, key: 'audit', title: 'Audit Logs', onSearch: undefined, icon: _jsxs("svg", { "aria-hidden": "true", focusable: "false", role: "presentation", children: [_jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), _jsx("polyline", { points: "17 3 7 12 17 21" })] }), label: 'Audit' },
    { path: '/settings', component: SettingsPage, key: 'settings', title: 'Settings', onSearch: undefined, icon: _jsxs("svg", { "aria-hidden": "true", focusable: "false", role: "presentation", children: [_jsx("circle", { cx: "12", cy: "12", r: "4" }), _jsx("path", { d: "M6 18l8.5-8.5L6 6" })] }), label: 'Settings' },
];
export default function AppLayout() {
    const navigate = useNavigate();
    const location = useLocation();
    const activePath = location.pathname === '/' ? '/dashboard' : location.pathname;
    const { toast } = useToast();
    const route = routes.find((r) => r.path === activePath) || routes[0];
    return (_jsxs("div", { className: "app", children: [_jsx(TopBar, { title: route.title, onSearch: route.onSearch }), _jsx(SidebarNav, { activePath: activePath, onSelect: (path) => {
                    const matched = routes.find((r) => r.path === path);
                    if (matched) {
                        navigate(matched.path, { state: { from: activePath } });
                    }
                }, children: routes.map((r) => (_jsx("li", { className: r.path === activePath ? 'sidebar-item active' : 'sidebar-item', children: _jsxs("a", { href: r.path, style: { textDecoration: 'none' }, children: [_jsx("svg", { className: "sidebar-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", width: 20, height: 20, children: r.icon }), _jsx("span", { className: "sidebar-text", children: r.label })] }) }, r.key))) }), _jsx("main", { className: "main-content", children: route.component })] }));
}
