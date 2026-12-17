import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const LogoSVG = ({ className = '', width = 24, height = 24, fill = 'var(--forest-green)', }) => {
    return (_jsxs("svg", { className: className, width: width, height: height, viewBox: "0 0 24 24", fill: fill, "aria-labelledby": "logo-desc", children: [_jsx("path", { d: "M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2Zm-1 9h2v2h-2v-2Zm6-4c0 1.654-1.346 3-3 3s-3-1.346-3-3 1.346-3 3-3 3 1.346 3 3Zm-7.608 5.392l-.707-.707c-.542.862-1.433.862-1.976 0l-.707.707c-.393.77-.017 1.661.588 2.244.588.588 1.333.882 2.244.588s1.656-.308 2.244-.588l.707-.707c.896-.881.908-2.091-.008-2.981Z" }), _jsx("path", { d: "M7 15l-3-3l5-5l5 5l-3-3l3-3l5 5l-5 5l-5-5ZM17 15l-3-3l5-5l5 5l-3-3l3-3l-5 5l-5-5ZM12 9l3 3l-3 3Z" })] }));
};
export const SidebarNav = ({ activePath, onSelect, }) => {
    const navItems = [
        { key: 'dashboard', label: 'Dashboard', href: '/dashboard' },
        { key: 'inbox', label: 'Email Inbox', href: '/inbox' },
        { key: 'categories', label: 'Categories', href: '/categories' },
        { key: 'drafts', label: 'AI Reply Drafts', href: '/drafts' },
        { key: 'approvals', label: 'Approvals', href: '/approvals' },
        { key: 'knowledge', label: 'Knowledge Base', href: '/knowledge' },
        { key: 'audit', label: 'Audit Logs', href: '/audit' },
        { key: 'settings', label: 'Settings', href: '/settings' },
    ];
    return (_jsx("nav", { className: "sidebar", "aria-label": "Main navigation", role: "navigation", children: _jsx("ul", { children: navItems.map((item) => {
                const isActive = item.href === activePath;
                const onClick = () => onSelect(item.key);
                return (_jsxs("li", { className: `sidebar-item ${isActive ? 'active' : ''}`, onClick: onClick, role: "button", tabIndex: isActive ? 0 : -1, "aria-pressed": isActive, style: { cursor: isActive ? 'default' : 'pointer' }, children: [_jsxs("svg", { className: "sidebar-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", width: 20, height: 20, children: [_jsx("path", { d: "M12 2L2 7l10 5 10-5-10-5z" }), _jsx("path", { d: "M2 7l10 5 10-5" }), _jsx("path", { d: "M6 18l8.5-8.5L6 6" })] }), _jsx("span", { className: "sidebar-text", children: item.label })] }, item.key));
            }) }) }));
};
export const TopBar = ({ title, showSearch = true, onSearch, }) => {
    return (_jsxs("header", { className: "top-bar", "aria-label": "Top navigation", children: [_jsxs("div", { className: "top-bar-left", children: [_jsx(LogoSVG, { width: 28, height: 28 }), _jsx("span", { className: "brand-name", children: "AI Email Assistant" })] }), _jsxs("div", { className: "top-bar-right", children: [showSearch && (_jsxs("div", { className: "search-box", children: [_jsxs("svg", { className: "search-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("circle", { cx: "11", cy: "11", r: "8" }), _jsx("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" })] }), _jsx("input", { type: "text", placeholder: "Search emails, drafts, categories...", onChange: (e) => onSearch?.(e.target.value), disabled: true, className: "search-input", "aria-label": "Search" })] })), _jsxs("div", { className: "user-menu", children: [_jsxs("svg", { className: "user-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", children: [_jsx("circle", { cx: "18", cy: "18", r: "4" }), _jsx("path", { d: "M6 18l8.5-8.5L6 6" })] }), _jsxs("div", { className: "user-dropdown", children: [_jsx("span", { className: "user-name", children: "John Doe" }), _jsx("svg", { className: "dropdown-arrow", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", children: _jsx("path", { d: "M5 12h14M12 5l7 7-7 7" }) })] })] })] })] }));
};
