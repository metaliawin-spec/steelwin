const fs = require('fs');

console.log('=== APPLYING DASHBOARD MONTHLY REPORT & GLOBAL HOVER ENHANCEMENTS ===');

// ============================================================================
// 1. CSS/STYLE.CSS: GLOBAL HOVER HIGHLIGHT & DISTINCT ACTION CONTAINERS
// ============================================================================
console.log('--- 1. Updating css/style.css ---');
let cssCode = fs.readFileSync('css/style.css', 'utf8');

const globalHoverCss = `
/* ==========================================================================
   GLOBAL MOUSE-HOVER COLOR HIGHLIGHT & DISTINCT ACTION CONTAINERS
   ========================================================================== */

/* 1. Dashboard Top KPI Metric Cards Hover Highlight */
.kpi-metric-card {
    transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1) !important;
}
.kpi-metric-card:hover {
    background: var(--color-bg-card-hover, rgba(30, 36, 50, 0.95)) !important;
    border-color: rgba(99, 102, 241, 0.45) !important;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45), 0 0 18px rgba(99, 102, 241, 0.22) !important;
    transform: translateY(-2px);
}

/* 2. Sidebar Menu Items Hover Highlight */
.nav-item {
    transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1) !important;
}
.nav-item:not(.active):hover,
#main-nav button:not(.active):hover,
.sidebar a:not(.active):hover {
    background: rgba(99, 102, 241, 0.16) !important;
    color: #ffffff !important;
    border-color: rgba(99, 102, 241, 0.35) !important;
    transform: translateX(4px);
}
.nav-item:not(.active):hover i,
#main-nav button:not(.active):hover i,
.sidebar a:not(.active):hover i {
    color: #818cf8 !important;
}

/* 3. Global Tabs & Pill Buttons Hover Highlight */
.tab-btn,
.calc-tab-btn,
.settings-nav-item,
.subtab-btn,
.filter-btn,
.dash-report-pill-btn,
.nav-tabs button {
    transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1) !important;
}
.tab-btn:not(.active):hover,
.calc-tab-btn:not(.active):hover,
.settings-nav-item:not(.active):hover,
.subtab-btn:not(.active):hover,
.filter-btn:not(.active):hover,
.dash-report-pill-btn:not(.active):hover,
.nav-tabs button:not(.active):hover {
    background: rgba(99, 102, 241, 0.14) !important;
    color: #ffffff !important;
    border-color: rgba(99, 102, 241, 0.35) !important;
}

.dash-report-pill-btn.active {
    background: linear-gradient(135deg, #0284c7, #2563eb) !important;
    color: #ffffff !important;
    border-color: #38bdf8 !important;
    box-shadow: 0 2px 10px rgba(2, 132, 199, 0.4) !important;
}

/* 4. Selectable Table Rows Hover Highlight Across All Tables */
table tbody tr,
.table tbody tr,
.table-hover tbody tr,
.gogst-table tbody tr,
.selectable-row {
    transition: background 0.15s ease, transform 0.12s ease !important;
}
table tbody tr:hover,
.table tbody tr:hover,
.table-hover tbody tr:hover,
.gogst-table tbody tr:hover,
.selectable-row:hover {
    background: rgba(99, 102, 241, 0.08) !important;
    cursor: pointer;
}
table tbody tr:hover td,
.table tbody tr:hover td,
.table-hover tbody tr:hover td,
.gogst-table tbody tr:hover td,
.selectable-row:hover td {
    background: transparent !important;
}

/* 5. Clear Action Containers Across All Modules */
.action-container,
.action-dropdown,
.order-action-dropdown,
#quote-action-dropdown,
#sales-action-dropdown,
#purchase-action-dropdown,
[id^="cust-row-menu-"],
[id^="order-row-menu-"] {
    background: #0f172a !important;
    border: 1.5px solid rgba(99, 102, 241, 0.38) !important;
    border-radius: 10px !important;
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.75), 0 0 18px rgba(99, 102, 241, 0.18) !important;
    padding: 6px 4px !important;
    z-index: 100050 !important;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
}

/* 6. Active Hover State for Every Action Menu Option */
.action-container button,
.action-dropdown button,
.action-menu-item,
.quote-menu-action,
.order-menu-action,
.cust-menu-action,
.sales-menu-action,
.order-action-dropdown button,
#quote-action-dropdown button,
#sales-action-dropdown button,
#purchase-action-dropdown button,
[id^="cust-row-menu-"] button,
[id^="order-row-menu-"] button {
    width: 100% !important;
    text-align: left !important;
    padding: 8px 12px !important;
    background: transparent !important;
    border: none !important;
    border-radius: 6px !important;
    color: #e2e8f0 !important;
    font-size: 0.83rem !important;
    font-weight: 500 !important;
    display: flex !important;
    align-items: center !important;
    gap: 9px !important;
    cursor: pointer !important;
    transition: all 0.15s cubic-bezier(0.16, 1, 0.3, 1) !important;
    box-sizing: border-box !important;
}

.action-container button:hover,
.action-dropdown button:hover,
.action-menu-item:hover,
.quote-menu-action:hover,
.order-menu-action:hover,
.cust-menu-action:hover,
.sales-menu-action:hover,
.order-action-dropdown button:hover,
#quote-action-dropdown button:hover,
#sales-action-dropdown button:hover,
#purchase-action-dropdown button:hover,
[id^="cust-row-menu-"] button:hover,
[id^="order-row-menu-"] button:hover {
    background: rgba(99, 102, 241, 0.22) !important;
    color: #ffffff !important;
    transform: translateX(3px) !important;
}

.action-container button:hover i,
.action-dropdown button:hover i,
.action-menu-item:hover i,
.quote-menu-action:hover i,
.order-menu-action:hover i,
.cust-menu-action:hover i,
.sales-menu-action:hover i,
.order-action-dropdown button:hover i,
#quote-action-dropdown button:hover i,
#sales-action-dropdown button:hover i,
#purchase-action-dropdown button:hover i,
[id^="cust-row-menu-"] button:hover i,
[id^="order-row-menu-"] button:hover i {
    color: #818cf8 !important;
}

/* Light Theme Adaptations */
[data-theme="light"] .kpi-metric-card:hover {
    background: rgba(99, 102, 241, 0.08) !important;
    border-color: rgba(99, 102, 241, 0.35) !important;
}
[data-theme="light"] .nav-item:not(.active):hover,
[data-theme="light"] #main-nav button:not(.active):hover {
    background: rgba(99, 102, 241, 0.10) !important;
    color: #1e1b4b !important;
}
[data-theme="light"] table tbody tr:hover,
[data-theme="light"] .table tbody tr:hover,
[data-theme="light"] .selectable-row:hover {
    background: rgba(99, 102, 241, 0.06) !important;
}
[data-theme="light"] .action-container,
[data-theme="light"] .action-dropdown,
[data-theme="light"] .order-action-dropdown,
[data-theme="light"] #quote-action-dropdown,
[data-theme="light"] #sales-action-dropdown,
[data-theme="light"] #purchase-action-dropdown,
[data-theme="light"] [id^="cust-row-menu-"],
[data-theme="light"] [id^="order-row-menu-"] {
    background: #ffffff !important;
    border: 1.5px solid rgba(99, 102, 241, 0.25) !important;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15) !important;
}
[data-theme="light"] .action-container button,
[data-theme="light"] .action-dropdown button,
[data-theme="light"] .quote-menu-action,
[data-theme="light"] .order-menu-action,
[data-theme="light"] .cust-menu-action,
[data-theme="light"] .sales-menu-action {
    color: #1e293b !important;
}
[data-theme="light"] .action-container button:hover,
[data-theme="light"] .action-dropdown button:hover,
[data-theme="light"] .quote-menu-action:hover,
[data-theme="light"] .order-menu-action:hover,
[data-theme="light"] .cust-menu-action:hover,
[data-theme="light"] .sales-menu-action:hover {
    background: rgba(99, 102, 241, 0.12) !important;
    color: #1e1b4b !important;
}
`;

if (!cssCode.includes('GLOBAL MOUSE-HOVER COLOR HIGHLIGHT')) {
    cssCode += '\n' + globalHoverCss;
    fs.writeFileSync('css/style.css', cssCode, 'utf8');
    console.log('✅ css/style.css: Injected global hover rules & action container styles');
}

// ============================================================================
// 2. DASHBOARD MODULE: MONTHLY REPORT AS PRIMARY VIEW BENEATH TOP KPI CARDS
// ============================================================================
console.log('--- 2. Updating js/modules/dashboard.js ---');
let dashCode = fs.readFileSync('js/modules/dashboard.js', 'utf8');

const monthlyReportEngine = `
// ============================================================================
// DASHBOARD MONTHLY REPORT & QUICK BILL/VIEW SWITCHING ENGINE
// ============================================================================
if (typeof window !== 'undefined') {
    window._dashboardReportTab = window._dashboardReportTab || 'sales';
    window._dashboardReportMonth = window._dashboardReportMonth || 'current';

    window.switchDashboardReportView = function(viewKey) {
        window._dashboardReportTab = viewKey;
        const container = document.getElementById('dashboard-monthly-report-body');
        if (container) {
            const store = window.Store || (typeof Store !== 'undefined' ? Store : {});
            container.innerHTML = window.renderDashboardMonthlyReportContent(store.state, viewKey);
            
            // Update active state on tab pill buttons
            document.querySelectorAll('.dash-report-pill-btn').forEach(btn => {
                if (btn.dataset.tab === viewKey) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
            if (window.lucide) window.lucide.createIcons();
        }
    };

    window.filterDashboardReportRows = function(query) {
        const q = (query || '').toLowerCase().trim();
        const rows = document.querySelectorAll('#dashboard-monthly-report-tbody tr');
        rows.forEach(tr => {
            const text = tr.innerText.toLowerCase();
            tr.style.display = text.includes(q) ? '' : 'none';
        });
    };
}

function renderDashboardMonthlyReportContent(state, activeTab = 'sales') {
    state = state || {};

    if (activeTab === 'sales') {
        const sales = state.sales || [];
        const totalBilled = sales.reduce((sum, s) => sum + (Number(s.amount) || 0), 0);
        const totalCollected = sales.reduce((sum, s) => sum + ((Number(s.amount) || 0) - (Number(s.balance !== undefined ? s.balance : 0))), 0);
        const totalBalance = sales.reduce((sum, s) => sum + (Number(s.balance !== undefined ? s.balance : s.amount) || 0), 0);

        return \`
            <!-- Sales Summary Badges -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.85rem; margin-bottom: 1.25rem;">
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #10b981;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Total Invoiced</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #10b981; margin-top: 2px;">₹\${totalBilled.toLocaleString('en-IN')}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #38bdf8;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Advance &amp; Collected</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #38bdf8; margin-top: 2px;">₹\${totalCollected.toLocaleString('en-IN')}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #f59e0b;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Pending Balance Due</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #f59e0b; margin-top: 2px;">₹\${totalBalance.toLocaleString('en-IN')}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #a855f7;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Invoices Logged</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #f8fafc; margin-top: 2px;">\${sales.length}</div>
                </div>
            </div>

            <!-- Live Bills Table -->
            <div style="overflow-x: auto; border: 1px solid var(--glass-border); border-radius: 8px;">
                <table style="width: 100%; border-collapse: collapse; font-size: 0.84rem;">
                    <thead style="background: rgba(0,0,0,0.3); border-bottom: 1px solid var(--glass-border); color: #94a3b8; font-size: 0.75rem; text-transform: uppercase;">
                        <tr>
                            <th style="padding: 9px 12px; text-align: left;">Date</th>
                            <th style="padding: 9px 12px; text-align: left;">Bill / Invoice #</th>
                            <th style="padding: 9px 12px; text-align: left;">Customer</th>
                            <th style="padding: 9px 12px; text-align: left;">Items Summary</th>
                            <th style="padding: 9px 12px; text-align: right;">Total Amount</th>
                            <th style="padding: 9px 12px; text-align: right;">Balance Due</th>
                            <th style="padding: 9px 12px; text-align: center;">Status</th>
                            <th style="padding: 9px 12px; text-align: center;">Action</th>
                        </tr>
                    </thead>
                    <tbody id="dashboard-monthly-report-tbody">
                        \${sales.length === 0 ? \`
                            <tr>
                                <td colspan="8" style="padding: 2rem; text-align: center; color: #94a3b8;">
                                    <i data-lucide="receipt" style="width: 32px; height: 32px; margin-bottom: 0.5rem; opacity: 0.5;"></i>
                                    <div>No sales bills recorded for this period. Click 'Sales' in the sidebar to generate an invoice.</div>
                                </td>
                            </tr>
                        \` : sales.map(s => {
                            const isPaid = (Number(s.balance) || 0) <= 0;
                            const isPartial = (Number(s.balance) || 0) > 0 && (Number(s.balance) < Number(s.amount));
                            const statusColor = isPaid ? '#10b981' : (isPartial ? '#f59e0b' : '#ef4444');
                            const statusText = isPaid ? 'PAID' : (isPartial ? 'PARTIAL' : 'UNPAID');

                            return \`
                                <tr class="selectable-row" style="border-bottom: 1px solid rgba(255,255,255,0.05);" onclick="window.navigate('sales')">
                                    <td style="padding: 9px 12px; color: #94a3b8; font-family: monospace;">\${s.date || '-'}</td>
                                    <td style="padding: 9px 12px; font-weight: 700; color: #38bdf8; font-family: monospace;">\${s.id}</td>
                                    <td style="padding: 9px 12px; font-weight: 600; color: #f8fafc;">\${s.customer || 'Customer'}</td>
                                    <td style="padding: 9px 12px; color: #94a3b8; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">\${s.items || 'Custom Windows & Doors'}</td>
                                    <td style="padding: 9px 12px; text-align: right; font-weight: 700; color: #f8fafc;">₹\${Number(s.amount || 0).toLocaleString('en-IN')}</td>
                                    <td style="padding: 9px 12px; text-align: right; font-weight: 700; color: \${statusColor};">₹\${Number(s.balance !== undefined ? s.balance : s.amount).toLocaleString('en-IN')}</td>
                                    <td style="padding: 9px 12px; text-align: center;">
                                        <span style="font-size: 0.68rem; padding: 2px 7px; border-radius: 4px; font-weight: 700; background: \${statusColor}20; color: \${statusColor}; border: 1px solid \${statusColor}40;">
                                            \${statusText}
                                        </span>
                                    </td>
                                    <td style="padding: 9px 12px; text-align: center;">
                                        <button type="button" class="btn btn-secondary" onclick="event.stopPropagation(); window.navigate('sales')" style="padding: 3px 8px; font-size: 0.74rem;">
                                            View Bill
                                        </button>
                                    </td>
                                </tr>
                            \`;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        \`;
    }

    if (activeTab === 'purchases') {
        const purchases = state.purchases || [];
        const totalPurchased = purchases.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
        const totalPaid = purchases.reduce((sum, p) => sum + (Number(p.paidAmount || p.amount) || 0), 0);
        const totalBalance = purchases.reduce((sum, p) => sum + (Number(p.balanceDue || 0)), 0);

        return \`
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.85rem; margin-bottom: 1.25rem;">
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #a855f7;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Total Procurement</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #a855f7; margin-top: 2px;">₹\${totalPurchased.toLocaleString('en-IN')}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #10b981;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Amount Settled</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #10b981; margin-top: 2px;">₹\${totalPaid.toLocaleString('en-IN')}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #f59e0b;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Vendor Payables</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #f59e0b; margin-top: 2px;">₹\${totalBalance.toLocaleString('en-IN')}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #38bdf8;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Purchase Bills</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #f8fafc; margin-top: 2px;">\${purchases.length}</div>
                </div>
            </div>

            <div style="overflow-x: auto; border: 1px solid var(--glass-border); border-radius: 8px;">
                <table style="width: 100%; border-collapse: collapse; font-size: 0.84rem;">
                    <thead style="background: rgba(0,0,0,0.3); border-bottom: 1px solid var(--glass-border); color: #94a3b8; font-size: 0.75rem; text-transform: uppercase;">
                        <tr>
                            <th style="padding: 9px 12px; text-align: left;">Date</th>
                            <th style="padding: 9px 12px; text-align: left;">PO / Bill #</th>
                            <th style="padding: 9px 12px; text-align: left;">Supplier / Vendor</th>
                            <th style="padding: 9px 12px; text-align: left;">Items Description</th>
                            <th style="padding: 9px 12px; text-align: right;">Bill Amount</th>
                            <th style="padding: 9px 12px; text-align: center;">Status</th>
                            <th style="padding: 9px 12px; text-align: center;">Action</th>
                        </tr>
                    </thead>
                    <tbody id="dashboard-monthly-report-tbody">
                        \${purchases.length === 0 ? \`
                            <tr>
                                <td colspan="7" style="padding: 2rem; text-align: center; color: #94a3b8;">
                                    <i data-lucide="shopping-bag" style="width: 32px; height: 32px; margin-bottom: 0.5rem; opacity: 0.5;"></i>
                                    <div>No purchase bills recorded for this period.</div>
                                </td>
                            </tr>
                        \` : purchases.map(p => \`
                            <tr class="selectable-row" style="border-bottom: 1px solid rgba(255,255,255,0.05);" onclick="window.navigate('purchase')">
                                <td style="padding: 9px 12px; color: #94a3b8; font-family: monospace;">\${p.date || '-'}</td>
                                <td style="padding: 9px 12px; font-weight: 700; color: #a855f7; font-family: monospace;">\${p.id}</td>
                                <td style="padding: 9px 12px; font-weight: 600; color: #f8fafc;">\${p.vendor || p.supplier || 'Vendor'}</td>
                                <td style="padding: 9px 12px; color: #94a3b8; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">\${p.items || 'Raw Materials & Profiles'}</td>
                                <td style="padding: 9px 12px; text-align: right; font-weight: 700; color: #f8fafc;">₹\${Number(p.amount || 0).toLocaleString('en-IN')}</td>
                                <td style="padding: 9px 12px; text-align: center;">
                                    <span style="font-size: 0.68rem; padding: 2px 7px; border-radius: 4px; font-weight: 700; background: rgba(16, 185, 129, 0.15); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.3);">
                                        \${p.status || 'Received'}
                                    </span>
                                </td>
                                <td style="padding: 9px 12px; text-align: center;">
                                    <button type="button" class="btn btn-secondary" onclick="event.stopPropagation(); window.navigate('purchase')" style="padding: 3px 8px; font-size: 0.74rem;">
                                        View Bill
                                    </button>
                                </td>
                            </tr>
                        \`).join('')}
                    </tbody>
                </table>
            </div>
        \`;
    }

    if (activeTab === 'orders') {
        const orders = state.orders || state.productionOrders || [];
        const totalVal = orders.reduce((sum, o) => sum + (Number(o.amount || o.cost) || 0), 0);
        const deliveredCount = orders.filter(o => o.currentMilestone === 'Delivered' || o.status === 'Delivered').length;
        const activeCount = orders.length - deliveredCount;

        return \`
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.85rem; margin-bottom: 1.25rem;">
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #38bdf8;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Total Orders Value</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #38bdf8; margin-top: 2px;">₹\${totalVal.toLocaleString('en-IN')}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #f59e0b;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">In Production</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #f59e0b; margin-top: 2px;">\${activeCount}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #10b981;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Delivered Orders</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #10b981; margin-top: 2px;">\${deliveredCount}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #a855f7;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Total Orders</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #f8fafc; margin-top: 2px;">\${orders.length}</div>
                </div>
            </div>

            <div style="overflow-x: auto; border: 1px solid var(--glass-border); border-radius: 8px;">
                <table style="width: 100%; border-collapse: collapse; font-size: 0.84rem;">
                    <thead style="background: rgba(0,0,0,0.3); border-bottom: 1px solid var(--glass-border); color: #94a3b8; font-size: 0.75rem; text-transform: uppercase;">
                        <tr>
                            <th style="padding: 9px 12px; text-align: left;">Date</th>
                            <th style="padding: 9px 12px; text-align: left;">Order ID</th>
                            <th style="padding: 9px 12px; text-align: left;">Customer</th>
                            <th style="padding: 9px 12px; text-align: left;">Fabricated Items</th>
                            <th style="padding: 9px 12px; text-align: right;">Order Value</th>
                            <th style="padding: 9px 12px; text-align: center;">Production Milestone</th>
                            <th style="padding: 9px 12px; text-align: center;">Action</th>
                        </tr>
                    </thead>
                    <tbody id="dashboard-monthly-report-tbody">
                        \${orders.length === 0 ? \`
                            <tr>
                                <td colspan="7" style="padding: 2rem; text-align: center; color: #94a3b8;">
                                    <i data-lucide="package" style="width: 32px; height: 32px; margin-bottom: 0.5rem; opacity: 0.5;"></i>
                                    <div>No manufacturing orders found.</div>
                                </td>
                            </tr>
                        \` : orders.map(o => \`
                            <tr class="selectable-row" style="border-bottom: 1px solid rgba(255,255,255,0.05);" onclick="window.navigate('orders')">
                                <td style="padding: 9px 12px; color: #94a3b8; font-family: monospace;">\${o.date || '-'}</td>
                                <td style="padding: 9px 12px; font-weight: 700; color: #38bdf8; font-family: monospace;">\${o.id}</td>
                                <td style="padding: 9px 12px; font-weight: 600; color: #f8fafc;">\${o.customer || o.client || 'Client'}</td>
                                <td style="padding: 9px 12px; color: #94a3b8; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">\${o.items || o.item || 'Custom Fabricated Unit'}</td>
                                <td style="padding: 9px 12px; text-align: right; font-weight: 700; color: #f8fafc;">₹\${Number(o.amount || o.cost || 0).toLocaleString('en-IN')}</td>
                                <td style="padding: 9px 12px; text-align: center;">
                                    <span style="font-size: 0.68rem; padding: 2px 7px; border-radius: 4px; font-weight: 700; background: rgba(56, 189, 248, 0.15); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.3);">
                                        \${o.currentMilestone || o.status || 'Order Listed'}
                                    </span>
                                </td>
                                <td style="padding: 9px 12px; text-align: center;">
                                    <button type="button" class="btn btn-secondary" onclick="event.stopPropagation(); window.navigate('orders')" style="padding: 3px 8px; font-size: 0.74rem;">
                                        View Order
                                    </button>
                                </td>
                            </tr>
                        \`).join('')}
                    </tbody>
                </table>
            </div>
        \`;
    }

    if (activeTab === 'quotations') {
        const quotes = state.quotations || [];
        const totalQuoted = quotes.reduce((sum, q) => sum + (Number(q.amount) || 0), 0);
        const approvedCount = quotes.filter(q => q.status === 'Approved' || q.status === 'Accepted').length;
        const draftCount = quotes.length - approvedCount;

        return \`
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.85rem; margin-bottom: 1.25rem;">
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #f59e0b;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Total Quoted Value</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #f59e0b; margin-top: 2px;">₹\${totalQuoted.toLocaleString('en-IN')}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #10b981;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Approved / Converted</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #10b981; margin-top: 2px;">\${approvedCount}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #38bdf8;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Draft &amp; Pending</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #38bdf8; margin-top: 2px;">\${draftCount}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #a855f7;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Total Estimates</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #f8fafc; margin-top: 2px;">\${quotes.length}</div>
                </div>
            </div>

            <div style="overflow-x: auto; border: 1px solid var(--glass-border); border-radius: 8px;">
                <table style="width: 100%; border-collapse: collapse; font-size: 0.84rem;">
                    <thead style="background: rgba(0,0,0,0.3); border-bottom: 1px solid var(--glass-border); color: #94a3b8; font-size: 0.75rem; text-transform: uppercase;">
                        <tr>
                            <th style="padding: 9px 12px; text-align: left;">Date</th>
                            <th style="padding: 9px 12px; text-align: left;">Quote ID</th>
                            <th style="padding: 9px 12px; text-align: left;">Customer</th>
                            <th style="padding: 9px 12px; text-align: left;">Validity</th>
                            <th style="padding: 9px 12px; text-align: right;">Quotation Value</th>
                            <th style="padding: 9px 12px; text-align: center;">Status</th>
                            <th style="padding: 9px 12px; text-align: center;">Action</th>
                        </tr>
                    </thead>
                    <tbody id="dashboard-monthly-report-tbody">
                        \${quotes.length === 0 ? \`
                            <tr>
                                <td colspan="7" style="padding: 2rem; text-align: center; color: #94a3b8;">
                                    <i data-lucide="tag" style="width: 32px; height: 32px; margin-bottom: 0.5rem; opacity: 0.5;"></i>
                                    <div>No quotations found.</div>
                                </td>
                            </tr>
                        \` : quotes.map(q => \`
                            <tr class="selectable-row" style="border-bottom: 1px solid rgba(255,255,255,0.05);" onclick="window.navigate('quotations')">
                                <td style="padding: 9px 12px; color: #94a3b8; font-family: monospace;">\${q.date || '-'}</td>
                                <td style="padding: 9px 12px; font-weight: 700; color: #f59e0b; font-family: monospace;">\${q.id}</td>
                                <td style="padding: 9px 12px; font-weight: 600; color: #f8fafc;">\${q.customer || 'Client'}</td>
                                <td style="padding: 9px 12px; color: #94a3b8;">\${q.validity || '30 Days'}</td>
                                <td style="padding: 9px 12px; text-align: right; font-weight: 700; color: #f8fafc;">₹\${Number(q.amount || 0).toLocaleString('en-IN')}</td>
                                <td style="padding: 9px 12px; text-align: center;">
                                    <span style="font-size: 0.68rem; padding: 2px 7px; border-radius: 4px; font-weight: 700; background: \${q.status === 'Approved' ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)'}; color: \${q.status === 'Approved' ? '#10b981' : '#f59e0b'}; border: 1px solid \${q.status === 'Approved' ? 'rgba(16,185,129,0.3)' : 'rgba(245,158,11,0.3)'};">
                                        \${q.status || 'Draft'}
                                    </span>
                                </td>
                                <td style="padding: 9px 12px; text-align: center;">
                                    <button type="button" class="btn btn-secondary" onclick="event.stopPropagation(); window.navigate('quotations')" style="padding: 3px 8px; font-size: 0.74rem;">
                                        View Quote
                                    </button>
                                </td>
                            </tr>
                        \`).join('')}
                    </tbody>
                </table>
            </div>
        \`;
    }

    if (activeTab === 'stock') {
        const inventory = state.inventory || [];
        const totalVal = inventory.reduce((sum, i) => sum + ((parseFloat(i.quantity) || 0) * (parseFloat(i.price) || 0)), 0);
        const outCount = inventory.filter(i => (parseFloat(i.quantity) || 0) <= 0).length;
        const lowCount = inventory.filter(i => {
            const q = parseFloat(i.quantity) || 0;
            const min = parseFloat(i.min || i.minStock || 10);
            return q > 0 && q <= min;
        }).length;
        const healthyCount = inventory.length - outCount - lowCount;

        return \`
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.85rem; margin-bottom: 1.25rem;">
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #22c55e;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Stock Valuation</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #22c55e; margin-top: 2px;">₹\${totalVal.toLocaleString('en-IN')}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #38bdf8;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Healthy In-Stock</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #38bdf8; margin-top: 2px;">\${healthyCount}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #f59e0b;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Low Stock Alerts</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #f59e0b; margin-top: 2px;">\${lowCount}</div>
                </div>
                <div class="glass-panel" style="padding: 0.85rem 1rem; border-radius: 8px; border-left: 3px solid #ef4444;">
                    <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase; font-weight: 600;">Out of Stock</div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #ef4444; margin-top: 2px;">\${outCount}</div>
                </div>
            </div>

            <div style="overflow-x: auto; border: 1px solid var(--glass-border); border-radius: 8px;">
                <table style="width: 100%; border-collapse: collapse; font-size: 0.84rem;">
                    <thead style="background: rgba(0,0,0,0.3); border-bottom: 1px solid var(--glass-border); color: #94a3b8; font-size: 0.75rem; text-transform: uppercase;">
                        <tr>
                            <th style="padding: 9px 12px; text-align: left;">Item Code</th>
                            <th style="padding: 9px 12px; text-align: left;">Material Description</th>
                            <th style="padding: 9px 12px; text-align: left;">Category</th>
                            <th style="padding: 9px 12px; text-align: right;">Quantity</th>
                            <th style="padding: 9px 12px; text-align: right;">Unit Rate</th>
                            <th style="padding: 9px 12px; text-align: right;">Total Valuation</th>
                            <th style="padding: 9px 12px; text-align: center;">Stock Status</th>
                            <th style="padding: 9px 12px; text-align: center;">Action</th>
                        </tr>
                    </thead>
                    <tbody id="dashboard-monthly-report-tbody">
                        \${inventory.length === 0 ? \`
                            <tr>
                                <td colspan="8" style="padding: 2rem; text-align: center; color: #94a3b8;">
                                    <i data-lucide="package" style="width: 32px; height: 32px; margin-bottom: 0.5rem; opacity: 0.5;"></i>
                                    <div>No inventory items recorded.</div>
                                </td>
                            </tr>
                        \` : inventory.map(it => {
                            const qty = parseFloat(it.quantity) || 0;
                            const min = parseFloat(it.min || it.minStock || 10);
                            const val = qty * (parseFloat(it.price) || 0);
                            const isOut = qty <= 0;
                            const isLow = qty > 0 && qty <= min;
                            const statusColor = isOut ? '#ef4444' : (isLow ? '#f59e0b' : '#10b981');
                            const statusText = isOut ? 'OUT OF STOCK' : (isLow ? 'LOW STOCK' : 'IN STOCK');

                            return \`
                                <tr class="selectable-row" style="border-bottom: 1px solid rgba(255,255,255,0.05);" onclick="window.navigate('stock')">
                                    <td style="padding: 9px 12px; color: #38bdf8; font-family: monospace; font-weight: 700;">\${it.id || '-'}</td>
                                    <td style="padding: 9px 12px; font-weight: 600; color: #f8fafc;">\${it.name || 'Material Item'}</td>
                                    <td style="padding: 9px 12px; color: #94a3b8;">\${it.category || 'General'}</td>
                                    <td style="padding: 9px 12px; text-align: right; font-weight: 700; color: #f8fafc;">\${qty} \${it.unit || ''}</td>
                                    <td style="padding: 9px 12px; text-align: right; color: #cbd5e1;">₹\${Number(it.price || 0).toLocaleString('en-IN')}</td>
                                    <td style="padding: 9px 12px; text-align: right; font-weight: 700; color: #22c55e;">₹\${Number(val).toLocaleString('en-IN')}</td>
                                    <td style="padding: 9px 12px; text-align: center;">
                                        <span style="font-size: 0.68rem; padding: 2px 7px; border-radius: 4px; font-weight: 700; background: \${statusColor}20; color: \${statusColor}; border: 1px solid \${statusColor}40;">
                                            \${statusText}
                                        </span>
                                    </td>
                                    <td style="padding: 9px 12px; text-align: center;">
                                        <button type="button" class="btn btn-secondary" onclick="event.stopPropagation(); window.navigate('stock')" style="padding: 3px 8px; font-size: 0.74rem;">
                                            Inventory
                                        </button>
                                    </td>
                                </tr>
                            \`;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        \`;
    }

    return '';
}

if (typeof window !== 'undefined') {
    window.renderDashboardMonthlyReportContent = renderDashboardMonthlyReportContent;
}

function renderDashboardMonthlyReportSection(state) {
    const curTab = (typeof window !== 'undefined' && window._dashboardReportTab) || 'sales';

    return \`
        <!-- PRIMARY DASHBOARD MONTHLY REPORT & BILL SWITCHER VIEW (Beneath Top KPI Cards) -->
        <div id="dashboard-monthly-report-card" class="glass-panel" style="padding: 1.5rem 1.65rem; border-radius: var(--radius-lg); margin-bottom: 1.25rem; border: 1.5px solid var(--glass-border); background: var(--color-bg-card); box-shadow: var(--shadow-md);">
            
            <!-- Header Bar with Quick View Switching Controls -->
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 1rem; margin-bottom: 1.25rem;">
                <div>
                    <h3 style="margin: 0; font-size: 1.22rem; font-weight: 700; color: var(--color-text-heading); display: flex; align-items: center; gap: 0.6rem;">
                        <i data-lucide="bar-chart-3" style="width: 22px; height: 22px; color: #38bdf8;"></i>
                        <span>Monthly Performance Report &amp; Bill Statement</span>
                    </h3>
                    <p style="margin: 3px 0 0 0; font-size: 0.8rem; color: var(--color-text-muted);">
                        Primary view beneath top metrics. Real-time billing, manufacturing orders &amp; inventory statements.
                    </p>
                </div>

                <!-- Action Bar: Search Input & Full Statements Navigation -->
                <div style="display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap;">
                    <div style="position: relative;">
                        <i data-lucide="search" style="position: absolute; left: 8px; top: 50%; transform: translateY(-50%); width: 13px; height: 13px; color: var(--color-text-muted); pointer-events: none;"></i>
                        <input type="text" id="dashReportSearchInput" placeholder="Filter bills or parties..."
                               oninput="window.filterDashboardReportRows(this.value)"
                               class="glass-input" style="padding: 0.38rem 0.65rem 0.38rem 1.8rem; font-size: 0.78rem; width: 190px; border-radius: 6px; background: rgba(0,0,0,0.3); border: 1px solid var(--glass-border); color: #fff;">
                    </div>
                    <button type="button" class="btn btn-secondary" onclick="window.navigate('reports')" style="font-size: 0.78rem; padding: 0.42rem 0.85rem; display: inline-flex; align-items: center; gap: 5px;" title="Open Statements Module">
                        <i data-lucide="external-link" style="width: 13px; height: 13px; color: #38bdf8;"></i> Full Statements
                    </button>
                </div>
            </div>

            <!-- Segmented Control Bar: Smooth Switching Between Bills & Report Views -->
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1.25rem;">
                <div style="display: flex; align-items: center; background: rgba(0, 0, 0, 0.35); border: 1px solid var(--glass-border); border-radius: 8px; padding: 3px; gap: 4px; flex-wrap: wrap;">
                    <button type="button" data-tab="sales" class="dash-report-pill-btn \${curTab === 'sales' ? 'active' : ''}" onclick="window.switchDashboardReportView('sales')" style="border-radius: 6px; padding: 5px 12px; font-size: 0.8rem; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; cursor: pointer; border: 1px solid transparent; background: transparent; color: var(--color-text-main);">
                        <i data-lucide="receipt" style="width: 14px; height: 14px;"></i> Sales Bills
                    </button>
                    <button type="button" data-tab="purchases" class="dash-report-pill-btn \${curTab === 'purchases' ? 'active' : ''}" onclick="window.switchDashboardReportView('purchases')" style="border-radius: 6px; padding: 5px 12px; font-size: 0.8rem; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; cursor: pointer; border: 1px solid transparent; background: transparent; color: var(--color-text-main);">
                        <i data-lucide="shopping-bag" style="width: 14px; height: 14px;"></i> Purchase Bills
                    </button>
                    <button type="button" data-tab="orders" class="dash-report-pill-btn \${curTab === 'orders' ? 'active' : ''}" onclick="window.switchDashboardReportView('orders')" style="border-radius: 6px; padding: 5px 12px; font-size: 0.8rem; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; cursor: pointer; border: 1px solid transparent; background: transparent; color: var(--color-text-main);">
                        <i data-lucide="file-text" style="width: 14px; height: 14px;"></i> Orders
                    </button>
                    <button type="button" data-tab="quotations" class="dash-report-pill-btn \${curTab === 'quotations' ? 'active' : ''}" onclick="window.switchDashboardReportView('quotations')" style="border-radius: 6px; padding: 5px 12px; font-size: 0.8rem; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; cursor: pointer; border: 1px solid transparent; background: transparent; color: var(--color-text-main);">
                        <i data-lucide="tag" style="width: 14px; height: 14px;"></i> Quotations
                    </button>
                    <button type="button" data-tab="stock" class="dash-report-pill-btn \${curTab === 'stock' ? 'active' : ''}" onclick="window.switchDashboardReportView('stock')" style="border-radius: 6px; padding: 5px 12px; font-size: 0.8rem; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; cursor: pointer; border: 1px solid transparent; background: transparent; color: var(--color-text-main);">
                        <i data-lucide="package" style="width: 14px; height: 14px;"></i> Stock Valuation
                    </button>
                </div>

                <!-- Active Month Tag -->
                <div style="display: flex; align-items: center; gap: 6px; font-size: 0.78rem; color: #94a3b8; background: rgba(255, 255, 255, 0.04); padding: 5px 12px; border-radius: 6px; border: 1px solid var(--glass-border);">
                    <i data-lucide="calendar" style="width: 14px; height: 14px; color: #38bdf8;"></i>
                    <span>Current Active Cycle: <strong style="color: #f8fafc;">November 2026</strong></span>
                </div>
            </div>

            <!-- Dynamic Body (Replaces In Place When User Toggles Bills / Views) -->
            <div id="dashboard-monthly-report-body">
                \${renderDashboardMonthlyReportContent(state, curTab)}
            </div>

        </div>
    \`;
}
`;

if (!dashCode.includes('window.switchDashboardReportView')) {
    dashCode = monthlyReportEngine + '\n' + dashCode;
    console.log('✅ dashboard.js: Injected Monthly Report Engine and switcher functions');
}

// Update createSparklineKpiCard to seamlessly switch dashboard view and scroll into view
const oldSparklineFuncRegex = /function createSparklineKpiCard\(title, value, change, color, icon, sparklinePath, subtitle = '', yearlyText = '', route = ''\) \{[\s\S]*?return `[\s\S]*?<div class="glass-panel kpi-metric-card"[\s\S]*?onclick="\${route \? `window\.navigate\('\${route}'\)` : ''}"[\s\S]*?<\/div>\s*`;\s*\}/;

const newSparklineFuncCode = `function createSparklineKpiCard(title, value, change, color, icon, sparklinePath, subtitle = '', yearlyText = '', route = '') {
    // Map KPI title directly to the corresponding monthly report bill tab
    const tabMapping = {
        'Stock': 'stock',
        'Orders': 'orders',
        'Sales': 'sales',
        'Purchase': 'purchases',
        'Pending Orders': 'orders'
    };
    const targetTab = tabMapping[title] || 'sales';
    const clickHandler = \`window.switchDashboardReportView('\${targetTab}'); const repEl = document.getElementById('dashboard-monthly-report-card'); if (repEl) repEl.scrollIntoView({ behavior: 'smooth', block: 'start' });\`;

    return \`
        <div class="glass-panel kpi-metric-card" 
             onclick="\${clickHandler}"
             title="Click to view \${title} Monthly Report &amp; Bill Statement directly below"
             style="
                 padding: 0.85rem 1rem; border-radius: var(--radius-md); display: flex; flex-direction: column; justify-content: space-between; 
                 position: relative; overflow: hidden; background: var(--color-bg-card); border: 1px solid var(--glass-border); 
                 cursor: pointer; transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
                 height: 100%; min-height: 140px; box-sizing: border-box;
             ">
            
            <!-- Top Row: Icon + Full-Width Title + Status Badge -->
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.45rem; width: 100%; margin-bottom: 0.45rem;">
                <div style="display: flex; align-items: center; gap: 0.45rem; min-width: 0; flex: 1;">
                    <div style="
                        width: 28px; height: 28px; border-radius: 6px; 
                        background: \${color}20; border: 1px solid \${color}40; 
                        display: flex; align-items: center; justify-content: center; 
                        color: \${color}; flex-shrink: 0;
                    ">
                        <i data-lucide="\${icon}" style="width: 15px; height: 15px;"></i>
                    </div>
                    <span class="kpi-card-title-text" style="
                        font-size: 0.85rem; font-weight: 700; color: var(--color-text-main); 
                        line-height: 1.2; word-break: break-word; overflow-wrap: break-word; hyphens: auto; min-width: 0;
                    ">\${title}</span>
                </div>
                <span style="
                    font-size: 0.7rem; font-weight: 700; color: \${color}; 
                    background: \${color}18; border: 1px solid \${color}35;
                    padding: 2px 7px; border-radius: 9999px; white-space: nowrap; flex-shrink: 0;
                ">\${change}</span>
            </div>

            <!-- Middle Row: Large Value Amount -->
            <div style="margin: 0.35rem 0 0.5rem 0;">
                <div style="font-size: 1.45rem; font-weight: 800; color: var(--color-text-heading); letter-spacing: -0.5px; line-height: 1.15;">
                    \${value}
                </div>
                \${subtitle ? \`<div style="font-size: 0.7rem; color: var(--color-text-muted); margin-top: 3px; font-weight: 500;">\${subtitle}</div>\` : ''}
            </div>

            <!-- Bottom Row: Sparkline Curve + Dynamic Yearly Label -->
            <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 0.5rem; margin-top: auto; padding-top: 0.35rem; border-top: 1px solid rgba(255,255,255,0.05);">
                <div style="font-size: 0.68rem; color: var(--color-text-muted); font-weight: 500; display: flex; align-items: center; gap: 4px;">
                    <i data-lucide="bar-chart-2" style="width: 11px; height: 11px; color: \${color};"></i>
                    <span>\${yearlyText || 'Switch view below'}</span>
                </div>
                <svg width="70" height="24" viewBox="0 0 100 30" style="overflow: visible; flex-shrink: 0;">
                    <path d="\${sparklinePath}" fill="none" stroke="\${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </div>
        </div>
    \`;
}`;

dashCode = dashCode.replace(oldSparklineFuncRegex, newSparklineFuncCode);
console.log('✅ dashboard.js: Updated createSparklineKpiCard to seamlessly switch Monthly Report');

// Insert monthlyReportSectionHtml directly beneath metricsGridHtml in renderDashboard
if (!dashCode.includes('monthlyReportSectionHtml')) {
    const targetHtmlAssembly = `container.innerHTML = topHeaderHtml + metricsGridHtml + (window.dashboardMapPlacement === 'middle' ? (deliveryMapSectionHtml + middleTwoColumnSectionHtml) : (middleTwoColumnSectionHtml + deliveryMapSectionHtml));`;
    
    const newHtmlAssembly = `const monthlyReportSectionHtml = renderDashboardMonthlyReportSection(state);
    container.innerHTML = topHeaderHtml + metricsGridHtml + monthlyReportSectionHtml + (window.dashboardMapPlacement === 'middle' ? (deliveryMapSectionHtml + middleTwoColumnSectionHtml) : (middleTwoColumnSectionHtml + deliveryMapSectionHtml));`;

    dashCode = dashCode.replace(targetHtmlAssembly, newHtmlAssembly);
    console.log('✅ dashboard.js: Placed Monthly Report as PRIMARY view beneath top KPI cards');
}

fs.writeFileSync('js/modules/dashboard.js', dashCode, 'utf8');

// ============================================================================
// 3. ACTION CONTAINERS IN CUSTOMERS, ORDERS, QUOTATIONS
// ============================================================================
console.log('--- 3. Updating Action Containers in Customers, Orders, Quotations ---');

// A. Customers Action Container
let custCode = fs.readFileSync('js/modules/customers.js', 'utf8');
custCode = custCode.replace(
    'class="glass-panel" style="display: none; position: absolute; right: 0; top: 100%; margin-top: 4px; z-index: 1000; min-width: 145px; padding: 4px; border-radius: 8px;',
    'class="action-container action-dropdown" style="display: none; position: absolute; right: 0; top: 100%; margin-top: 4px; z-index: 1000; min-width: 165px; border-radius: 8px;'
);
custCode = custCode.replace(
    /class="btn" style="width: 100%; justify-content: flex-start; padding: 6px 10px; font-size: 0\.82rem; background: transparent; border: none; color: var\(--color-text-main\); display: flex; align-items: center; gap: 8px;"/g,
    'class="action-menu-item cust-menu-action"'
);
fs.writeFileSync('js/modules/customers.js', custCode, 'utf8');
console.log('✅ customers.js: Wrapped action options inside Action Container with active hover');

// B. Orders Action Container
let ordCode = fs.readFileSync('js/modules/orders.js', 'utf8');
ordCode = ordCode.replace(
    'class="order-action-dropdown"',
    'class="order-action-dropdown action-container action-dropdown"'
);
fs.writeFileSync('js/modules/orders.js', ordCode, 'utf8');
console.log('✅ orders.js: Marked order dropdown with action-container');

// C. Quotations Action Container
let qCode = fs.readFileSync('js/modules/quotations.js', 'utf8');
if (!qCode.includes("menu.className = 'action-container action-dropdown';")) {
    qCode = qCode.replace(
        "menu.id = 'quote-action-dropdown';",
        "menu.id = 'quote-action-dropdown';\n    menu.className = 'action-container action-dropdown';"
    );
    fs.writeFileSync('js/modules/quotations.js', qCode, 'utf8');
    console.log('✅ quotations.js: Marked quote dropdown with action-container');
}

// D. Sales Action Container
let sCode = fs.readFileSync('js/modules/sales.js', 'utf8');
if (!sCode.includes("menu.className = 'action-container action-dropdown';")) {
    sCode = sCode.replace(
        "menu.id = 'sales-action-dropdown';",
        "menu.id = 'sales-action-dropdown';\n    menu.className = 'action-container action-dropdown';"
    );
    fs.writeFileSync('js/modules/sales.js', sCode, 'utf8');
    console.log('✅ sales.js: Marked sales dropdown with action-container');
}

// E. Purchase Action Container
let pCode = fs.readFileSync('js/modules/purchase.js', 'utf8');
if (!pCode.includes("menu.className = 'action-container action-dropdown';")) {
    pCode = pCode.replace(
        "menu.id = 'purchase-action-dropdown';",
        "menu.id = 'purchase-action-dropdown';\n    menu.className = 'action-container action-dropdown';"
    );
    fs.writeFileSync('js/modules/purchase.js', pCode, 'utf8');
    console.log('✅ purchase.js: Marked purchase dropdown with action-container');
}

console.log('=== ENHANCEMENTS APPLIED SUCCESSFULLY ===');
