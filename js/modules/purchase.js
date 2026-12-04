import { Store } from '../store.js';

/**
 * ============================================================================
 * PURCHASE MODULE - STANDARDIZED UI, THEME & DESIGN MATCHING SALES & NOTES
 * ============================================================================
 * Renamed button and modal title to simply 'Purchase' per user requirement.
 * Formatted to match standardized layout of Sales, Credit Note, and Debit Note modules.
 */

window.currentPurchaseTheme = window.currentPurchaseTheme || (typeof localStorage !== 'undefined' && localStorage.getItem('gl_theme_mode')) || 'dark';
window.purchaseSearchQuery = window.purchaseSearchQuery || '';
window.purchaseStatusFilter = window.purchaseStatusFilter || 'all';

export function renderPurchase(state) {
    const container = document.createElement('div');
    container.className = 'animate-fade-in';
    container.style.height = '100%';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.padding = '1.75rem';

    const store = window.Store || Store;
    if (!store.state.purchases) store.state.purchases = [];
    if (!store.state.purchaseReturns) store.state.purchaseReturns = [];

    const purchases = store.state.purchases || [];
    const purchaseReturns = store.state.purchaseReturns || [];
    const currentTheme = window.currentPurchaseTheme;

    // Theme toggle handler
    window.togglePurchaseTheme = () => {
        window.currentPurchaseTheme = window.currentPurchaseTheme === 'light' ? 'dark' : 'light';
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem('gl_theme_mode', window.currentPurchaseTheme);
        }
        if (store) store.notify();
    };

    // Filter & Search handler
    window.setPurchaseSearch = (query) => {
        window.purchaseSearchQuery = (query || '').toLowerCase().trim();
        const rows = document.querySelectorAll('.purchase-data-row');
        rows.forEach(r => {
            const text = (r.getAttribute('data-search') || '').toLowerCase();
            const status = (r.getAttribute('data-status') || '').toLowerCase();
            const matchesQuery = !window.purchaseSearchQuery || text.includes(window.purchaseSearchQuery);
            const matchesStatus = window.purchaseStatusFilter === 'all' || status === window.purchaseStatusFilter;
            r.style.display = (matchesQuery && matchesStatus) ? '' : 'none';
        });
    };

    window.setPurchaseFilter = (status) => {
        window.purchaseStatusFilter = status.toLowerCase();
        document.querySelectorAll('.purchase-filter-tab').forEach(tab => {
            const tabStatus = tab.getAttribute('data-filter') || 'all';
            if (tabStatus === window.purchaseStatusFilter) {
                tab.style.background = 'var(--color-primary, #2563eb)';
                tab.style.color = '#ffffff';
            } else {
                tab.style.background = 'transparent';
                tab.style.color = 'var(--color-text-muted, #94a3b8)';
            }
        });
        window.setPurchaseSearch(window.purchaseSearchQuery);
    };

    // KPI Metrics calculation
    const totalSpend = purchases.reduce((acc, p) => acc + (Number(p.amount) || 0), 0);
    const totalPaid = purchases.reduce((acc, p) => acc + (Number(p.paidAmount) || 0), 0);
    const totalBalance = purchases.reduce((acc, p) => acc + (Number(p.balance) || 0), 0);
    const orderedCount = purchases.filter(p => p.status === 'Ordered').length;

    // Standardized Purchase Modal (Renamed title to 'Purchase')
    window.openNewPurchaseModal = () => {
        const oldModal = document.getElementById('new-purchase-modal');
        if (oldModal) oldModal.remove();

        const isLight = window.currentPurchaseTheme === 'light';
        const modal = document.createElement('div');
        modal.id = 'new-purchase-modal';
        modal.className = 'modal-backdrop animate-fade-in';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.8); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); z-index: 1000;
            display: flex; align-items: center; justify-content: center;
        `;

        modal.innerHTML = `
            <div class="glass-panel" style="width: 540px; max-width: calc(100vw - 32px); padding: 1.75rem 2rem; background: ${isLight ? '#ffffff' : 'rgba(15, 23, 42, 0.98)'}; border: 1.5px solid ${isLight ? '#cbd5e1' : 'rgba(59, 130, 246, 0.35)'}; border-radius: 14px; box-shadow: 0 16px 45px rgba(0,0,0,0.65); color: ${isLight ? '#0f172a' : '#ffffff'};">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
                    <div style="display: flex; align-items: center; gap: 0.65rem;">
                        <div style="width: 36px; height: 36px; border-radius: 9px; background: linear-gradient(135deg, #1d4ed8, #2563eb); display: flex; align-items: center; justify-content: center; color: white;">
                            <i data-lucide="shopping-bag" style="width: 18px; height: 18px;"></i>
                        </div>
                        <div>
                            <h2 style="margin: 0; font-size: 1.35rem; font-weight: 700; color: ${isLight ? '#0f172a' : '#f8fafc'};">Purchase</h2>
                            <p style="margin: 2px 0 0; font-size: 0.78rem; color: ${isLight ? '#64748b' : '#94a3b8'};">Record vendor procurement, supplier bill & payment terms</p>
                        </div>
                    </div>
                    <button type="button" onclick="document.getElementById('new-purchase-modal').remove()" style="background: none; border: none; color: #94a3b8; font-size: 1.35rem; cursor: pointer; padding: 2px 6px;">&times;</button>
                </div>
                
                <div style="display: flex; flex-direction: column; gap: 1.15rem;">
                    <div>
                        ${window.UniversalCustomerSearch ? window.UniversalCustomerSearch.renderHTML({
                            id: 'purchase-vendor-search',
                            label: 'Vendor / Supplier Name*',
                            placeholder: 'Search supplier or enter vendor name...',
                            infoTooltip: 'Search verified suppliers, clients, leads, and price calculation contacts',
                            inputId: 'np-vendor'
                        }) : `
                            <label style="display: block; margin-bottom: 0.4rem; color: ${isLight ? '#475569' : 'var(--color-text-muted)'}; font-size: 0.85rem; font-weight: 500;">Vendor Name*</label>
                            <input autocomplete="new-password" type="text" id="np-vendor" class="glass-input" style="width: 100%;" placeholder="e.g. Steel Suppliers">
                        `}
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 0.4rem; color: ${isLight ? '#475569' : 'var(--color-text-muted)'}; font-size: 0.82rem; font-weight: 500;">Items / Material Description*</label>
                        <textarea autocomplete="new-password" id="np-items" class="glass-input" style="width: 100%; height: 60px; resize: none; background: ${isLight ? '#f8fafc' : 'rgba(255,255,255,0.06)'}; color: ${isLight ? '#0f172a' : '#f8fafc'}; border: 1px solid ${isLight ? '#cbd5e1' : 'rgba(255,255,255,0.12)'}; border-radius: 6px; padding: 0.5rem;" placeholder="e.g. MS Pipe 30x30, 4x2.5 Aluminium Section (x20 bundles)"></textarea>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div>
                            <label style="display: block; margin-bottom: 0.4rem; color: ${isLight ? '#475569' : 'var(--color-text-muted)'}; font-size: 0.82rem; font-weight: 500;">Total Amount (₹)*</label>
                            <input autocomplete="new-password" type="number" id="np-amount" class="glass-input" style="width: 100%; background: ${isLight ? '#f8fafc' : 'rgba(255,255,255,0.06)'}; color: ${isLight ? '#0f172a' : '#f8fafc'}; border: 1px solid ${isLight ? '#cbd5e1' : 'rgba(255,255,255,0.12)'}; border-radius: 6px; padding: 0.5rem; font-weight: 700;" placeholder="0.00">
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 0.4rem; color: ${isLight ? '#475569' : 'var(--color-text-muted)'}; font-size: 0.82rem; font-weight: 500;">Payment Terms</label>
                            <select id="np-terms" class="glass-input" style="width: 100%; background: ${isLight ? '#f8fafc' : 'rgba(255,255,255,0.06)'}; color: ${isLight ? '#0f172a' : '#f8fafc'}; border: 1px solid ${isLight ? '#cbd5e1' : 'rgba(255,255,255,0.12)'}; border-radius: 6px; padding: 0.5rem;">
                                <option value="Credit">Credit (Net 30 Days)</option>
                                <option value="Advance">Advance Payment</option>
                                <option value="Cash">Cash on Delivery</option>
                                <option value="Bank Transfer">Bank Transfer (RTGS/NEFT)</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 0.4rem; color: ${isLight ? '#475569' : 'var(--color-text-muted)'}; font-size: 0.82rem; font-weight: 500;">Due Date</label>
                        <input autocomplete="new-password" type="date" id="np-date" class="glass-input" value="${new Date().toISOString().split('T')[0]}" style="width: 100%; background: ${isLight ? '#f8fafc' : 'rgba(255,255,255,0.06)'}; color: ${isLight ? '#0f172a' : '#f8fafc'}; border: 1px solid ${isLight ? '#cbd5e1' : 'rgba(255,255,255,0.12)'}; border-radius: 6px; padding: 0.5rem;">
                    </div>
                </div>

                <div style="margin-top: 1.75rem; display: flex; justify-content: flex-end; gap: 0.85rem; border-top: 1px solid ${isLight ? '#e2e8f0' : 'rgba(255,255,255,0.08)'}; padding-top: 1rem;">
                    <button type="button" class="btn btn-secondary" onclick="document.getElementById('new-purchase-modal').remove()">Cancel</button>
                    <button type="button" class="btn btn-primary" onclick="window.createPurchase()" style="background: linear-gradient(135deg, #1d4ed8, #2563eb); border: 1px solid #60a5fa; padding: 0.55rem 1.35rem; font-weight: 600; display: inline-flex; align-items: center; gap: 6px;">
                        <i data-lucide="check" style="width: 15px; height: 15px;"></i> Purchase
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        if (window.lucide) window.lucide.createIcons();
        if (window.UniversalCustomerSearch) {
            window.UniversalCustomerSearch.register('purchase-vendor-search', {
                onSelect: (cust) => {
                    const inp = document.getElementById('np-vendor');
                    if (inp) inp.value = cust.name;
                },
                onClear: () => {
                    const inp = document.getElementById('np-vendor');
                    if (inp) inp.value = '';
                }
            });
        }
    };

    window.createPurchase = () => {
        const vendor = (window.UniversalCustomerSearch ? window.UniversalCustomerSearch.getValue('purchase-vendor-search') : null) || document.getElementById('np-vendor')?.value?.trim();
        const items = document.getElementById('np-items')?.value?.trim();
        const amount = parseFloat(document.getElementById('np-amount')?.value);
        const date = document.getElementById('np-date')?.value;
        const terms = document.getElementById('np-terms')?.value || 'Credit';

        if (!vendor || !amount) return alert('Please enter Vendor Name and Total Amount');

        const newPO = {
            id: `PO-${1000 + (store.state.purchases?.length || 0) + 1}`,
            vendor,
            items: items || 'Raw Material Procurement',
            amount,
            paidAmount: terms === 'Advance' ? amount : 0,
            balance: terms === 'Advance' ? 0 : amount,
            status: terms === 'Advance' ? 'Received' : 'Ordered',
            date: new Date().toISOString().split('T')[0],
            dueDate: date || new Date().toISOString().split('T')[0],
            paymentType: terms
        };

        store.state.purchases.unshift(newPO);
        if (typeof store.saveState === 'function') store.saveState();
        store.notify();
        document.getElementById('new-purchase-modal')?.remove();
    };

    // Backward compatibility for purchase returns
    window.switchPurchaseSubView = (view) => {
        if (view === 'returns') {
            window.navigate('purchase_return');
        } else {
            window.navigate('purchase');
        }
    };

    window.openNewPurchaseReturnModal = () => {
        if (typeof window.navigate === 'function') {
            window.navigate('purchase_return');
        }
    };

    const isLight = currentTheme === 'light';

    container.innerHTML = `
        <!-- Top App Bar Standardized with Theme Switcher & Purchase Button -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
                <div style="width: 44px; height: 44px; border-radius: 12px; background: linear-gradient(135deg, #1d4ed8, #2563eb); border: 1.5px solid #60a5fa; display: flex; align-items: center; justify-content: center; color: #ffffff; box-shadow: 0 4px 15px rgba(37,99,235,0.4);">
                    <i data-lucide="shopping-bag" style="width: 22px; height: 22px;"></i>
                </div>
                <div>
                    <h1 style="font-size: 1.85rem; margin: 0 0 0.2rem 0; color: ${isLight ? '#0f172a' : '#f8fafc'}; font-weight: 700;">Purchase</h1>
                    <p style="color: ${isLight ? '#64748b' : 'var(--color-text-muted)'}; margin: 0; font-size: 0.85rem;">Track vendor purchase orders, material procurements, and supplier payables.</p>
                </div>
            </div>
            
            <div style="display: flex; gap: 0.75rem; align-items: center;">
                <!-- Seamless Theme Switcher Button matching Debit/Credit Notes -->
                

                <!-- Renamed Button to simply 'Purchase' per requirement -->
                <button class="btn btn-primary" onclick="window.openNewPurchaseModal()" style="display: inline-flex; align-items: center; gap: 6px; background: linear-gradient(135deg, #1d4ed8, #2563eb); border: 1px solid #60a5fa; padding: 0.55rem 1.25rem; font-weight: 600;">
                    <i data-lucide="plus" style="width: 16px; height: 16px;"></i> Purchase
                </button>
            </div>
        </div>

        <!-- KPI Metric Summary Row matching Sales & Notes -->
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem;">
            <div class="glass-panel" style="padding: 1.15rem; background: ${isLight ? '#ffffff' : 'var(--glass-bg)'}; border: 1px solid ${isLight ? '#e2e8f0' : 'var(--glass-border)'}; border-radius: 10px;">
                <div style="display: flex; justify-content: space-between; align-items: center; color: ${isLight ? '#64748b' : 'var(--color-text-muted)'}; font-size: 0.8rem; font-weight: 600; text-transform: uppercase;">
                    <span>Total Purchases</span>
                    <i data-lucide="package" style="width: 16px; height: 16px; color: #38bdf8;"></i>
                </div>
                <div style="font-size: 1.55rem; font-weight: 700; margin-top: 0.4rem; color: ${isLight ? '#0f172a' : '#ffffff'};">
                    ₹ ${totalSpend.toLocaleString('en-IN')}
                </div>
                <div style="font-size: 0.76rem; color: ${isLight ? '#64748b' : 'var(--color-text-muted)'}; margin-top: 2px;">
                    ${purchases.length} total purchase orders
                </div>
            </div>

            <div class="glass-panel" style="padding: 1.15rem; background: ${isLight ? '#ffffff' : 'var(--glass-bg)'}; border: 1px solid ${isLight ? '#e2e8f0' : 'var(--glass-border)'}; border-radius: 10px;">
                <div style="display: flex; justify-content: space-between; align-items: center; color: ${isLight ? '#64748b' : 'var(--color-text-muted)'}; font-size: 0.8rem; font-weight: 600; text-transform: uppercase;">
                    <span>Paid to Suppliers</span>
                    <i data-lucide="check-circle-2" style="width: 16px; height: 16px; color: #22c55e;"></i>
                </div>
                <div style="font-size: 1.55rem; font-weight: 700; margin-top: 0.4rem; color: #22c55e;">
                    ₹ ${totalPaid.toLocaleString('en-IN')}
                </div>
                <div style="font-size: 0.76rem; color: ${isLight ? '#64748b' : 'var(--color-text-muted)'}; margin-top: 2px;">
                    Settled disbursements
                </div>
            </div>

            <div class="glass-panel" style="padding: 1.15rem; background: ${isLight ? '#ffffff' : 'var(--glass-bg)'}; border: 1px solid ${isLight ? '#e2e8f0' : 'var(--glass-border)'}; border-radius: 10px;">
                <div style="display: flex; justify-content: space-between; align-items: center; color: ${isLight ? '#64748b' : 'var(--color-text-muted)'}; font-size: 0.8rem; font-weight: 600; text-transform: uppercase;">
                    <span>Outstanding Payables</span>
                    <i data-lucide="clock" style="width: 16px; height: 16px; color: #f59e0b;"></i>
                </div>
                <div style="font-size: 1.55rem; font-weight: 700; margin-top: 0.4rem; color: #f59e0b;">
                    ₹ ${totalBalance.toLocaleString('en-IN')}
                </div>
                <div style="font-size: 0.76rem; color: ${isLight ? '#64748b' : 'var(--color-text-muted)'}; margin-top: 2px;">
                    Pending balance due
                </div>
            </div>

            <div class="glass-panel" style="padding: 1.15rem; background: ${isLight ? '#ffffff' : 'var(--glass-bg)'}; border: 1px solid ${isLight ? '#e2e8f0' : 'var(--glass-border)'}; border-radius: 10px;">
                <div style="display: flex; justify-content: space-between; align-items: center; color: ${isLight ? '#64748b' : 'var(--color-text-muted)'}; font-size: 0.8rem; font-weight: 600; text-transform: uppercase;">
                    <span>Ordered / Pipeline</span>
                    <i data-lucide="truck" style="width: 16px; height: 16px; color: #818cf8;"></i>
                </div>
                <div style="font-size: 1.55rem; font-weight: 700; margin-top: 0.4rem; color: #818cf8;">
                    ${orderedCount} Orders
                </div>
                <div style="font-size: 0.76rem; color: ${isLight ? '#64748b' : 'var(--color-text-muted)'}; margin-top: 2px;">
                    Awaiting warehouse delivery
                </div>
            </div>
        </div>

        <!-- Filter & Search Toolbar matching Sales & Notes -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; flex-wrap: wrap; gap: 0.85rem;">
            <div style="position: relative; flex: 1; max-width: 420px; min-width: 260px;">
                <i data-lucide="search" style="position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: #94a3b8;"></i>
                <input autocomplete="new-password" type="text" placeholder="Search PO ID, vendor name, or items..." 
                       value="${escapeHtml(window.purchaseSearchQuery)}"
                       oninput="window.setPurchaseSearch(this.value)" 
                       class="glass-input" 
                       style="width: 100%; padding: 0.6rem 0.85rem 0.6rem 2.45rem; font-size: 0.88rem; background: ${isLight ? '#ffffff' : 'rgba(0,0,0,0.25)'}; color: ${isLight ? '#0f172a' : '#ffffff'}; border: 1px solid ${isLight ? '#cbd5e1' : 'var(--glass-border)'}; border-radius: 8px;">
            </div>

            <div class="glass-panel" style="padding: 3px; display: flex; gap: 3px; border-radius: 8px; background: ${isLight ? '#f1f5f9' : 'rgba(0,0,0,0.3)'};">
                <button type="button" class="purchase-filter-tab" data-filter="all" onclick="window.setPurchaseFilter('all')" style="padding: 6px 14px; border-radius: 6px; border: none; font-size: 0.8rem; font-weight: 600; cursor: pointer; transition: all 0.2s; background: ${window.purchaseStatusFilter === 'all' ? 'var(--color-primary, #2563eb)' : 'transparent'}; color: ${window.purchaseStatusFilter === 'all' ? '#ffffff' : 'var(--color-text-muted)'};">
                    All (${purchases.length})
                </button>
                <button type="button" class="purchase-filter-tab" data-filter="ordered" onclick="window.setPurchaseFilter('ordered')" style="padding: 6px 14px; border-radius: 6px; border: none; font-size: 0.8rem; font-weight: 600; cursor: pointer; transition: all 0.2s; background: ${window.purchaseStatusFilter === 'ordered' ? 'var(--color-primary, #2563eb)' : 'transparent'}; color: ${window.purchaseStatusFilter === 'ordered' ? '#ffffff' : 'var(--color-text-muted)'};">
                    Ordered (${purchases.filter(p => p.status === 'Ordered').length})
                </button>
                <button type="button" class="purchase-filter-tab" data-filter="received" onclick="window.setPurchaseFilter('received')" style="padding: 6px 14px; border-radius: 6px; border: none; font-size: 0.8rem; font-weight: 600; cursor: pointer; transition: all 0.2s; background: ${window.purchaseStatusFilter === 'received' ? 'var(--color-primary, #2563eb)' : 'transparent'}; color: ${window.purchaseStatusFilter === 'received' ? '#ffffff' : 'var(--color-text-muted)'};">
                    Received (${purchases.filter(p => p.status === 'Received').length})
                </button>
            </div>
        </div>

        <!-- Primary Standardized Table matching Sales & Debit/Credit Notes -->
        <div class="glass-panel" style="padding: 0; overflow: hidden; border-radius: 12px; border: 1px solid ${isLight ? '#e2e8f0' : 'var(--glass-border)'}; background: ${isLight ? '#ffffff' : 'var(--glass-bg)'};">
            <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem;">
                <thead style="background: ${isLight ? '#f8fafc' : 'rgba(255,255,255,0.04)'}; border-bottom: 1px solid ${isLight ? '#e2e8f0' : 'var(--glass-border)'};">
                    <tr style="color: ${isLight ? '#475569' : 'var(--color-text-muted)'}; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.03em;">
                        <th style="padding: 0.95rem 1rem; font-weight: 600;">PO ID</th>
                        <th style="padding: 0.95rem 1rem; font-weight: 600;">Vendor / Supplier</th>
                        <th style="padding: 0.95rem 1rem; font-weight: 600;">Items & Materials</th>
                        <th style="padding: 0.95rem 1rem; font-weight: 600;">Order Date</th>
                        <th style="padding: 0.95rem 1rem; font-weight: 600;">Due Date</th>
                        <th style="padding: 0.95rem 1rem; font-weight: 600; text-align: right;">Amount (₹)</th>
                        <th style="padding: 0.95rem 1rem; font-weight: 600; text-align: center;">Status</th>
                        <th style="padding: 0.95rem 1rem; font-weight: 600; text-align: right;">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${purchases.length > 0 ? purchases.map(po => {
                        const status = po.status || 'Ordered';
                        const isReceived = status.toLowerCase() === 'received';
                        const isPaid = (po.balance || 0) <= 0;
                        return `
                            <tr class="purchase-data-row" data-search="${escapeHtml(po.id + ' ' + po.vendor + ' ' + po.items)}" data-status="${status.toLowerCase()}" style="border-bottom: 1px solid ${isLight ? '#f1f5f9' : 'var(--glass-border)'}; color: ${isLight ? '#0f172a' : '#f8fafc'}; transition: background 0.15s ease;">
                                <td style="padding: 0.95rem 1rem; font-family: monospace; color: #38bdf8; font-weight: 700;">
                                    ${po.id}
                                </td>
                                <td style="padding: 0.95rem 1rem; font-weight: 600;">
                                    ${escapeHtml(po.vendor)}
                                </td>
                                <td style="padding: 0.95rem 1rem; color: ${isLight ? '#475569' : '#cbd5e1'}; max-width: 240px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                    ${escapeHtml(po.items)}
                                </td>
                                <td style="padding: 0.95rem 1rem; color: ${isLight ? '#64748b' : 'var(--color-text-muted)'}; font-size: 0.82rem;">
                                    ${po.date || '-'}
                                </td>
                                <td style="padding: 0.95rem 1rem; color: ${isLight ? '#64748b' : 'var(--color-text-muted)'}; font-size: 0.82rem;">
                                    ${po.dueDate || '-'}
                                </td>
                                <td style="padding: 0.95rem 1rem; text-align: right; font-weight: 700; color: #22c55e;">
                                    ₹ ${(Number(po.amount) || 0).toLocaleString('en-IN')}
                                </td>
                                <td style="padding: 0.95rem 1rem; text-align: center;">
                                    <span style="
                                        font-size: 0.74rem; font-weight: 600; padding: 3px 9px; border-radius: 9999px;
                                        background: ${isReceived ? 'rgba(34, 197, 94, 0.15)' : 'rgba(56, 189, 248, 0.15)'};
                                        border: 1px solid ${isReceived ? 'rgba(34, 197, 94, 0.35)' : 'rgba(56, 189, 248, 0.35)'};
                                        color: ${isReceived ? '#22c55e' : '#38bdf8'};
                                    ">${status}</span>
                                </td>
                                <td style="padding: 0.95rem 1rem; text-align: center; white-space: nowrap;">
                                    <div style="display: flex; gap: 6px; justify-content: center; align-items: center;">
                                        <button class="btn btn-secondary" onclick="window.openPrintPurchaseModal('${po.id}')" style="padding: 0.35rem 0.65rem;" title="Print Purchase Order">
                                            <i data-lucide="printer" style="width: 15px; height: 15px;"></i>
                                        </button>
                                        <button class="btn btn-secondary po-more-btn" onclick="window.togglePurchaseActionMenu('${po.id}', event)" style="padding: 0.35rem 0.6rem; color: #cbd5e1; border-color: rgba(255,255,255,0.2);" title="More Actions">
                                            <i data-lucide="more-vertical" style="width: 15px; height: 15px;"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        `;
                    }).join('') : `
                        <tr>
                            <td colspan="8" style="padding: 3.5rem; text-align: center; color: var(--color-text-muted);">
                                <i data-lucide="shopping-bag" style="width: 44px; height: 44px; opacity: 0.35; margin-bottom: 0.75rem;"></i>
                                <p style="margin: 0; font-size: 0.95rem;">No purchase orders found.</p>
                                <button class="btn btn-primary" onclick="window.openNewPurchaseModal()" style="margin-top: 1rem; font-size: 0.84rem;">
                                    <i data-lucide="plus"></i> Purchase
                                </button>
                            </td>
                        </tr>
                    `}
                </tbody>
            </table>
        </div>
    `;

    setTimeout(() => {
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }
    }, 0);

    return container;
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// =========================================================================
// --- STANDARDIZED ACTION MENU FOR PURCHASES ---
// Replicates the Quotation module's action menu: Print Preview, Edit Details, Clone, Share, Cancel, Delete
// =========================================================================

window.togglePurchaseActionMenu = (poId, event) => {
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }
    const existing = document.getElementById('purchase-action-dropdown');
    if (existing && existing.dataset.poId === poId) {
        existing.remove();
        return;
    }
    if (existing) existing.remove();

    const store = window.Store || Store;
    const po = (store.state.purchases || []).find(p => p.id === poId);
    if (!po) return;

    const btn = event.currentTarget;
    const rect = btn.getBoundingClientRect();

    const menu = document.createElement('div');
    menu.id = 'purchase-action-dropdown';
    menu.className = 'action-container action-dropdown';
    menu.dataset.poId = poId;
    menu.style.cssText = `
        position: fixed;
        top: ${rect.bottom + 5}px;
        left: ${Math.max(10, rect.right - 215)}px;
        width: 215px;
        background: #0f172a;
        border: 1px solid rgba(255, 255, 255, 0.18);
        border-radius: 10px;
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.75);
        z-index: 100050;
        padding: 6px 0;
        font-family: 'Inter', sans-serif;
        display: flex;
        flex-direction: column;
    `;

    menu.innerHTML = `
        <button type="button" class="po-menu-action" onclick="window.openPrintPurchaseModal('${poId}'); document.getElementById('purchase-action-dropdown')?.remove();" style="background: transparent; border: none; padding: 8px 14px; color: #f8fafc; font-size: 0.83rem; font-weight: 500; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 9px; width: 100%; transition: background 0.15s ease;" onmouseover="this.style.background='rgba(56,189,248,0.12)'" onmouseout="this.style.background='transparent'">
            <i data-lucide="printer" style="width: 15px; height: 15px; color: #38bdf8;"></i> <span>Print Preview</span>
        </button>
        <button type="button" class="po-menu-action" onclick="window.openEditPurchaseModal('${poId}'); document.getElementById('purchase-action-dropdown')?.remove();" style="background: transparent; border: none; padding: 8px 14px; color: #f8fafc; font-size: 0.83rem; font-weight: 500; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 9px; width: 100%; transition: background 0.15s ease;" onmouseover="this.style.background='rgba(56,189,248,0.12)'" onmouseout="this.style.background='transparent'">
            <i data-lucide="edit-3" style="width: 15px; height: 15px; color: #38bdf8;"></i> <span>Edit Details</span>
        </button>
        <button type="button" class="po-menu-action" onclick="window.clonePurchase('${poId}'); document.getElementById('purchase-action-dropdown')?.remove();" style="background: transparent; border: none; padding: 8px 14px; color: #f8fafc; font-size: 0.83rem; font-weight: 500; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 9px; width: 100%; transition: background 0.15s ease;" onmouseover="this.style.background='rgba(129,140,248,0.12)'" onmouseout="this.style.background='transparent'">
            <i data-lucide="copy" style="width: 15px; height: 15px; color: #818cf8;"></i> <span>Clone</span>
        </button>
        <button type="button" class="po-menu-action" onclick="window.openSharePurchaseModal('${poId}'); document.getElementById('purchase-action-dropdown')?.remove();" style="background: transparent; border: none; padding: 8px 14px; color: #f8fafc; font-size: 0.83rem; font-weight: 500; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 9px; width: 100%; transition: background 0.15s ease;" onmouseover="this.style.background='rgba(34,197,94,0.12)'" onmouseout="this.style.background='transparent'">
            <i data-lucide="share-2" style="width: 15px; height: 15px; color: #34d399;"></i> <span>Share</span>
        </button>
        <button type="button" class="po-menu-action" onclick="window.navigate('purchase_return'); document.getElementById('purchase-action-dropdown')?.remove();" style="background: transparent; border: none; padding: 8px 14px; color: #f8fafc; font-size: 0.83rem; font-weight: 500; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 9px; width: 100%; transition: background 0.15s ease;" onmouseover="this.style.background='rgba(239,68,68,0.12)'" onmouseout="this.style.background='transparent'">
            <i data-lucide="rotate-ccw" style="width: 15px; height: 15px; color: #f87171;"></i> <span>Debit Note / Return</span>
        </button>
        <div style="height: 1px; background: rgba(255,255,255,0.1); margin: 4px 0;"></div>
        <button type="button" class="po-menu-action" onclick="window.promptCancelPurchase('${poId}'); document.getElementById('purchase-action-dropdown')?.remove();" style="background: transparent; border: none; padding: 8px 14px; color: #fbbf24; font-size: 0.83rem; font-weight: 500; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 9px; width: 100%; transition: background 0.15s ease;" onmouseover="this.style.background='rgba(251,191,36,0.12)'" onmouseout="this.style.background='transparent'">
            <i data-lucide="ban" style="width: 15px; height: 15px; color: #fbbf24;"></i> <span>Cancel</span>
        </button>
        <button type="button" class="po-menu-action" onclick="window.promptDeletePurchase('${poId}'); document.getElementById('purchase-action-dropdown')?.remove();" style="background: transparent; border: none; padding: 8px 14px; color: #f87171; font-size: 0.83rem; font-weight: 600; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 9px; width: 100%; transition: background 0.15s ease;" onmouseover="this.style.background='rgba(239,68,68,0.15)'" onmouseout="this.style.background='transparent'">
            <i data-lucide="trash-2" style="width: 15px; height: 15px; color: #ef4444;"></i> <span>Delete</span>
        </button>
    `;

    document.body.appendChild(menu);
    setTimeout(() => { if (window.lucide) window.lucide.createIcons(); }, 0);

    const onDocClick = (e) => {
        if (!e.target.closest('#purchase-action-dropdown') && !e.target.closest('.po-more-btn')) {
            const d = document.getElementById('purchase-action-dropdown');
            if (d) d.remove();
            document.removeEventListener('click', onDocClick);
        }
    };
    setTimeout(() => {
        document.addEventListener('click', onDocClick);
    }, 50);
};

window.renderPrintablePurchaseHTML = (po) => {
    const store = window.Store || Store;
    const company = store.state?.settings?.company || { name: 'Stylo Steel', address: '', phone: '', taxId: '' };
    return `
        <div id="printable-purchase" style="background: white; color: #0f172a; width: 100%; max-width: 820px; padding: 2.25rem; font-family: 'Inter', sans-serif; box-sizing: border-box;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0f172a; padding-bottom: 1rem; margin-bottom: 1.5rem;">
                <div>
                    <div style="font-size: 1.35rem; font-weight: 800; color: #0f172a;">${escapeHtml(company.name || 'Stylo Steel')}</div>
                    ${company.address ? `<div style="font-size: 0.82rem; color: #475569; margin-top: 2px; white-space: pre-line;">${escapeHtml(company.address)}</div>` : ''}
                    ${company.taxId ? `<div style="font-size: 0.8rem; color: #334155; margin-top: 2px;"><strong>GSTIN:</strong> ${escapeHtml(company.taxId)}</div>` : ''}
                </div>
                <div style="text-align: right;">
                    <h2 style="margin: 0; font-size: 1.5rem; color: #1e3a8a; font-weight: 800;">PURCHASE ORDER</h2>
                    <div style="font-family: monospace; font-size: 0.92rem; color: #334155; font-weight: 700; margin-top: 4px;">#${escapeHtml(po.id || '')}</div>
                    <div style="font-size: 0.85rem; color: #475569; margin-top: 2px;">Date: ${escapeHtml(po.date || '')}</div>
                    <div style="font-size: 0.82rem; color: #64748b;">Due Date: ${escapeHtml(po.dueDate || po.date || '')}</div>
                </div>
            </div>
            <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 1rem; margin-bottom: 1.5rem;">
                <div style="font-size: 0.75rem; text-transform: uppercase; color: #64748b; font-weight: 700;">Vendor / Supplier:</div>
                <div style="font-size: 1.15rem; font-weight: 700; color: #0f172a; margin-top: 2px;">${escapeHtml(po.vendor || 'Vendor')}</div>
                ${po.status ? `<div style="font-size: 0.82rem; color: #475569; margin-top: 3px;">Status: <strong>${escapeHtml(po.status)}</strong></div>` : ''}
            </div>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 1.5rem; font-size: 0.9rem;">
                <thead>
                    <tr style="background: #f1f5f9; border-top: 1px solid #cbd5e1; border-bottom: 2px solid #0f172a; text-align: left;">
                        <th style="padding: 9px 12px;">Item / Description</th>
                        <th style="padding: 9px 12px; text-align: right;">Amount (₹)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom: 1px solid #e2e8f0;">
                        <td style="padding: 12px;">${escapeHtml(po.items || 'Standard Hardware & Profiles')}</td>
                        <td style="padding: 12px; text-align: right; font-weight: 700;">₹${Number(po.amount || 0).toLocaleString('en-IN')}</td>
                    </tr>
                </tbody>
                <tfoot>
                    <tr>
                        <td style="padding: 12px; font-weight: 800; text-align: right; border-top: 2px solid #0f172a;">Total Purchase Amount:</td>
                        <td style="padding: 12px; font-weight: 800; text-align: right; font-size: 1.15rem; color: #1e3a8a; border-top: 2px solid #0f172a;">₹${Number(po.amount || 0).toLocaleString('en-IN')}</td>
                    </tr>
                </tfoot>
            </table>
            <div style="display: flex; justify-content: flex-end; margin-top: 2.5rem; font-size: 0.82rem; color: #475569;">
                <div style="text-align: center; width: 180px;">
                    <div style="height: 36px;"></div>
                    <div style="border-top: 1px solid #94a3b8; padding-top: 4px; font-weight: 600; color: #0f172a;">For ${escapeHtml(company.name || 'Stylo Steel')}</div>
                    <div style="font-size: 0.74rem; color: #64748b;">Authorized Signatory</div>
                </div>
            </div>
        </div>
    `;
};

window.openPrintPurchaseModal = (poId) => {
    const store = window.Store || Store;
    const po = (store.state.purchases || []).find(p => p.id === poId);
    if (!po) return alert('Purchase order not found!');

    const existing = document.getElementById('print-purchase-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'print-purchase-modal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = `
        position: fixed; inset: 0; background: rgba(0,0,0,0.85);
        backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center;
        z-index: 100060; padding: 1.5rem;
    `;

    modal.innerHTML = `
        <div style="background: white; color: #0f172a; width: 680px; max-width: 95vw; border-radius: 12px; padding: 2rem; box-shadow: 0 25px 50px rgba(0,0,0,0.5);">
            <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #e2e8f0; padding-bottom: 1rem; margin-bottom: 1.5rem;">
                <div>
                    <h2 style="margin: 0; font-size: 1.5rem; color: #1e3a8a; font-weight: 800;">PURCHASE ORDER</h2>
                    <div style="font-family: monospace; font-size: 0.9rem; color: #64748b; margin-top: 4px;">#${po.id}</div>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: 700; color: #0f172a;">Date: ${po.date}</div>
                    <div style="font-size: 0.85rem; color: #64748b;">Due Date: ${po.dueDate || po.date}</div>
                </div>
            </div>
            <div style="margin-bottom: 1.5rem;">
                <div style="font-size: 0.78rem; text-transform: uppercase; color: #64748b; font-weight: 700;">Vendor / Supplier:</div>
                <div style="font-size: 1.15rem; font-weight: 700; color: #0f172a;">${escapeHtml(po.vendor)}</div>
            </div>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 1.5rem; font-size: 0.9rem;">
                <thead>
                    <tr style="background: #f1f5f9; border-bottom: 1px solid #cbd5e1; text-align: left;">
                        <th style="padding: 8px 12px;">Item / Description</th>
                        <th style="padding: 8px 12px; text-align: right;">Amount (₹)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom: 1px solid #e2e8f0;">
                        <td style="padding: 10px 12px;">${escapeHtml(po.items || 'Standard Hardware & Profiles')}</td>
                        <td style="padding: 10px 12px; text-align: right; font-weight: 700;">₹${Number(po.amount || 0).toLocaleString('en-IN')}</td>
                    </tr>
                </tbody>
                <tfoot>
                    <tr>
                        <td style="padding: 12px; font-weight: 800; text-align: right;">Total Purchase Amount:</td>
                        <td style="padding: 12px; font-weight: 800; text-align: right; font-size: 1.1rem; color: #1e3a8a;">₹${Number(po.amount || 0).toLocaleString('en-IN')}</td>
                    </tr>
                </tfoot>
            </table>
            <div style="display: flex; justify-content: flex-end; gap: 10px;">
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('print-purchase-modal').remove()">Close</button>
                <button type="button" class="btn btn-primary" onclick="window.print()" style="background: #1e3a8a; color: white;">
                    <i data-lucide="printer"></i> Print Purchase PO
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();
};

window.openEditPurchaseModal = (poId) => {
    const store = window.Store || Store;
    const po = (store.state.purchases || []).find(p => p.id === poId);
    if (!po) return alert('Purchase order not found!');

    window.openNewPurchaseModal();
    setTimeout(() => {
        const vInput = document.getElementById('new-po-vendor');
        const aInput = document.getElementById('new-po-amount');
        const dInput = document.getElementById('new-po-date');
        const iInput = document.getElementById('new-po-items');
        if (vInput) vInput.value = po.vendor || '';
        if (aInput) aInput.value = po.amount || '';
        if (dInput) dInput.value = po.dueDate || po.date || '';
        if (iInput) iInput.value = po.items || '';

        // Override createPurchase for editing
        window.createPurchase = () => {
            po.vendor = document.getElementById('new-po-vendor').value.trim();
            po.amount = parseFloat(document.getElementById('new-po-amount').value) || 0;
            po.dueDate = document.getElementById('new-po-date').value;
            po.items = document.getElementById('new-po-items').value.trim();
            if (typeof store.saveState === 'function') store.saveState();
            store.notify();
            document.getElementById('new-purchase-modal')?.remove();
            if (window.showStudioToast) window.showStudioToast(`Purchase PO #${poId} updated.`);
        };
    }, 100);
};

window.clonePurchase = (poId) => {
    const store = window.Store || Store;
    const po = (store.state.purchases || []).find(p => p.id === poId);
    if (!po) return alert('Purchase order not found!');

    const cloned = JSON.parse(JSON.stringify(po));
    cloned.id = `PO-${Math.floor(1000 + Math.random() * 9000)}`;
    cloned.vendor = `${cloned.vendor} (Clone)`;
    cloned.date = new Date().toISOString().split('T')[0];

    if (!store.state.purchases) store.state.purchases = [];
    store.state.purchases.unshift(cloned);
    if (typeof store.saveState === 'function') store.saveState();
    store.notify();
    if (window.showStudioToast) window.showStudioToast(`Purchase order cloned as ${cloned.id}`);
};

window.openSharePurchaseModal = (poId) => {
    if (typeof window.openShareOnWhatsAppModal === 'function') {
        window.openShareOnWhatsAppModal(poId, 'Purchase Order');
    } else {
        alert(`Share Purchase Order #${poId}`);
    }
};

window.promptCancelPurchase = (poId) => {
    if (!confirm(`Are you sure you want to cancel Purchase Order #${poId}?`)) return;
    const store = window.Store || Store;
    const po = (store.state.purchases || []).find(p => p.id === poId);
    if (po) {
        po.status = 'Cancelled';
        if (typeof store.saveState === 'function') store.saveState();
        store.notify();
        if (window.showStudioToast) window.showStudioToast(`Purchase Order #${poId} cancelled.`);
    }
};

window.promptDeletePurchase = (poId) => {
    if (!confirm(`Are you sure you want to permanently delete Purchase Order #${poId}? This action cannot be undone.`)) return;
    const store = window.Store || Store;
    const idx = (store.state.purchases || []).findIndex(p => p.id === poId);
    if (idx >= 0) {
        store.state.purchases.splice(idx, 1);
        if (typeof store.saveState === 'function') store.saveState();
        store.notify();
        if (window.showStudioToast) window.showStudioToast(`Purchase Order #${poId} deleted.`);
    }
};
