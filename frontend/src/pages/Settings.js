import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useToast } from '../hooks/use-toast';
export const SettingsPage = () => {
    const SettingsStateDefault = {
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
    };
    const [settings, setSettings] = useState(SettingsStateDefault);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                // Gmail auth status
                const gmailRes = await fetch('http://127.0.0.1:8000/gmail/auth/status');
                if (gmailRes.ok) {
                    const gmailData = await gmailRes.json();
                    setSettings((prev) => ({
                        ...prev,
                        gmailAuth: {
                            configured: gmailData.configured,
                            authenticated: gmailData.authenticated,
                        },
                    }));
                }
                // Health check for system status
                const healthRes = await fetch('http://127.0.0.1:8000/health');
                if (healthRes.ok) {
                    const healthData = await healthRes.json();
                    setSettings((prev) => ({
                        ...prev,
                        appHealth: {
                            status: healthData.status,
                            checks: {
                                db: healthData.checks?.db || 'ok',
                                config: healthData.checks?.config || 'ok',
                                approval_gate: healthData.checks?.approval_gate || 'enabled',
                            },
                        },
                    }));
                }
                // DB status
                const readyRes = await fetch('http://127.0.0.1:8000/ready');
                if (readyRes.ok) {
                    const readyData = await readyRes.json();
                    setSettings((prev) => ({
                        ...prev,
                        dbStatus: {
                            status: readyData.ready ? 'ok' : 'failed',
                            url: readyData?.dbUrl || settings.dbStatus.url,
                        },
                    }));
                }
            }
            catch (error) {
                console.error('Failed to fetch settings data:', error);
                toast({
                    title: 'Error',
                    description: 'Failed to load settings',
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
        return (_jsxs("div", { className: "loading-state", "aria-label": "Loading", children: [_jsx("div", { className: "spinner" }), _jsx("p", { children: "Loading settings data..." })] }));
    }
    return (_jsxs("section", { className: "settings-page", children: [_jsx("h1", { children: "Settings" }), _jsxs("div", { className: "settings-section", children: [_jsx("h2", { children: "Gmail Connection" }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "Configured" }), _jsx("span", { className: "setting-value", children: settings.gmailAuth.configured ? 'Yes' : 'No' })] }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "Authenticated" }), _jsx("span", { className: "setting-value", children: settings.gmailAuth.authenticated ? 'Yes' : 'No' })] }), _jsx("p", { className: "setting-description", children: "Gmail uses read-only scope (https://www.googleapis.com/auth/gmail.readonly). Tokens stored locally at ./token.json." }), _jsx("button", { className: "btn-secondary", onClick: () => window.open('/gmail/auth/url', '_blank'), children: "Configure Gmail" })] }), _jsxs("div", { className: "settings-section", children: [_jsx("h2", { children: "Application Health" }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "Status" }), _jsxs("span", { className: "setting-value", children: [_jsx("span", { className: `status-dot ${settings.appHealth.status === 'healthy' ? 'healthy' : 'warning'}` }), settings.appHealth.status] })] }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "Database" }), _jsx("span", { className: "setting-value", children: settings.appHealth.checks.db || '—' })] }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "Phase" }), _jsx("span", { className: "setting-value", children: settings.appHealth.checks.config || '—' })] }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "Approval Gate" }), _jsx("span", { className: "setting-value", children: settings.appHealth.checks.approval_gate === 'enabled' ? 'Enabled' : 'Disabled' })] })] }), _jsxs("div", { className: "settings-section", children: [_jsx("h2", { children: "Database Status" }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "URL" }), _jsx("span", { className: "setting-value", children: settings.dbStatus.url })] }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "Status" }), _jsx("span", { className: "setting-value", children: settings.dbStatus.status })] })] }), _jsxs("div", { className: "settings-section", children: [_jsx("h2", { children: "AI Model Information" }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "Provider" }), _jsx("span", { className: "setting-value", children: settings.aiModel.provider })] }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "Model" }), _jsx("span", { className: "setting-value", children: settings.aiModel.model })] }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "RAG Top-K" }), _jsx("span", { className: "setting-value", children: "3" })] })] }), _jsxs("div", { className: "settings-section", children: [_jsx("h2", { children: "Approval & Scheduler" }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "Approval Required" }), _jsx("span", { className: "setting-value", children: settings.approvalRequirement ? 'Yes' : 'No' })] }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "Scheduler" }), _jsxs("span", { className: "setting-value", children: [settings.scheduler.enabled ? 'Enabled' : 'Disabled', _jsxs("span", { className: "setting-value-muted", children: ["(", settings.scheduler.interval, "s interval)"] })] })] }), _jsx("p", { className: "setting-description", children: "Scheduler is kept disabled by default. Enable only if you need automated email polling." })] }), _jsxs("div", { className: "settings-section", children: [_jsx("h2", { children: "System Information" }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "App Name" }), _jsx("span", { className: "setting-value", children: "AI Email Auto-Reply Agent" })] }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "Version" }), _jsx("span", { className: "setting-value", children: "1.0.0" })] }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "Environment" }), _jsx("span", { className: "setting-value", children: "development" })] }), _jsxs("div", { className: "setting-row", children: [_jsx("span", { className: "setting-label", children: "Phase" }), _jsx("span", { className: "setting-value", children: "15_final" })] })] })] }));
};
