
export function renderPayments(state) {
    const container = document.createElement('div');
    container.className = 'animate-fade-in';
    container.style.height = '100%';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.padding = '2rem';

    // State for Tabs
    if (!window.currentPaymentType) window.currentPaymentType = 'inward'; // 'inward' (sales) or 'outward' (purchase)
    if (!window.currentPaymentTab) window.currentPaymentTab = 'pending';

    const sales = state.sales || [];
    const purchases = state.purchases || [];

    // Logic for Views
    const today = new Date();

    // Inward Lists (Sales)
    const in_pending = sales.filter(s => s.balance > 0 && new Date(s.dueDate) >= today);
    const in_overdue = sales.filter(s => s.balance > 0 && new Date(s.dueDate) < today);
    const in_advance = sales.filter(s => s.paymentType === 'Advance' || s.status === 'Advance');

    // Outward Lists (Purchases)
    const out_pending = purchases.filter(p => p.balance > 0 && new Date(p.dueDate) >= today);
    const out_overdue = purchases.filter(p => p.balance > 0 && new Date(p.dueDate) < today);
    const out_processed = purchases.filter(p => p.balance === 0); // Just "completed" for now

    // Determine Active Lists based on Payment Type
    const isInward = window.currentPaymentType === 'inward';
    const active_pending = isInward ? in_pending : out_pending;
    const active_overdue = isInward ? in_overdue : out_overdue;
    const active_third = isInward ? in_advance : out_processed; // Advance for Inward, Processed for Outward

    // Helper: Modals
    window.openAdvancePaymentModal = () => {
        const modal = document.createElement('div');
        modal.id = 'adv-pay-modal';
        modal.className = 'modal-backdrop animate-fade-in';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.7); z-index: 1000;
            display: flex; align-items: center; justify-content: center;
        `;
        modal.innerHTML = `
            <div class="glass-panel" style="width: 460px; padding: 2rem; background: var(--color-bg-sidebar);">
                <h3 style="margin-top: 0;">${isInward ? 'Record Customer Advance' : 'Record Vendor Advance'}</h3>
                <p style="color: var(--color-text-muted); font-size: 0.9rem;">${isInward ? 'Direct customer receipt & advance allocation' : 'Disbursement to supplier / vendor'}</p>
                <div style="display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem;">
                    <div style="width: 100%;">
                        ${window.UniversalCustomerSearch ? window.UniversalCustomerSearch.renderHTML({
                            id: 'payment-party-search',
                            inputId: 'adv-cust',
                            placeholder: isInward ? 'Please select a customer name' : 'Please select a vendor or supplier name',
                            label: isInward ? 'Customer Name*' : 'Vendor / Supplier Name*',
                            infoTooltip: isInward ? 'Search verified clients, leads, and price calculation contacts' : 'Search verified suppliers and material vendors'
                        }) : `<input autocomplete="new-password" type="text" id="adv-cust" class="glass-input" placeholder="Customer Name">`}
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.85rem; color: var(--color-text-muted); font-weight: 500; margin-bottom: 0.4rem;">Amount (₹)*</label>
                        <input autocomplete="new-password" type="number" id="adv-amt" class="glass-input" placeholder="Amount (₹)" style="width: 100%;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.85rem; color: var(--color-text-muted); font-weight: 500; margin-bottom: 0.4rem;">Reference / Note</label>
                        <input autocomplete="new-password" type="text" id="adv-note" class="glass-input" placeholder="Reference / Note" style="width: 100%;">
                    </div>
                </div>
                <div style="margin-top: 2rem; display: flex; justify-content: flex-end; gap: 1rem;">
                    <button class="btn" onclick="document.getElementById('adv-pay-modal').remove()">Cancel</button>
                    <button class="btn btn-primary" onclick="window.saveAdvancePayment()">Save</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        if (window.lucide) window.lucide.createIcons();
        if (window.UniversalCustomerSearch) {
            window.UniversalCustomerSearch.register('payment-party-search', {
                onSelect: (cust) => {
                    const inp = document.getElementById('adv-cust');
                    if (inp) inp.value = cust.name;
                },
                onClear: () => {
                    const inp = document.getElementById('adv-cust');
                    if (inp) inp.value = '';
                }
            });
        }
    };

    window.saveAdvancePayment = () => {
        const cust = (window.UniversalCustomerSearch ? window.UniversalCustomerSearch.getValue('payment-party-search') : null) || document.getElementById('adv-cust')?.value?.trim();
        const amt = parseFloat(document.getElementById('adv-amt')?.value);
        if (!cust || !amt) return alert('Customer / Vendor name and Amount are required');

        const store = window.Store || Store;
        store.state.sales.push({
            id: `ADV-${Date.now().toString().slice(-4)}`,
            customer: cust, date: new Date().toISOString().split('T')[0],
            amount: amt, paidAmount: amt, balance: 0,
            items: 'Ad-hoc Advance Payment', status: 'Advance',
            dueDate: new Date().toISOString().split('T')[0], paymentType: 'Advance'
        });
        store.notify();
        document.getElementById('adv-pay-modal').remove();
    };


    // Helper: Tab Button
    const renderSummaryCard = (id, label, count, color, icon) => {
        const isActive = window.currentPaymentTab === id;
        return `
            <button onclick="window.switchPaymentTab('${id}')" 
                class="glass-panel"
                style="
                    flex: 1; padding: 1.5rem; text-align: left; cursor: pointer;
                    background: ${isActive ? 'var(--glass-bg)' : 'transparent'};
                    border: 1px solid ${isActive ? color : 'var(--glass-border)'};
                    transition: all 0.2s; position: relative; overflow: hidden;
                "
            >
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                    <span style="color: var(--color-text-muted); font-size: 0.9rem; font-weight: 600; text-transform: uppercase;">${label}</span>
                    <div style="
                        width: 32px; height: 32px; border-radius: 50%; 
                        background: ${color}20; color: ${color}; 
                        display: flex; align-items: center; justify-content: center;
                    ">
                        <i data-lucide="${icon}" style="width: 18px;"></i>
                    </div>
                </div>
                <div style="font-size: 2rem; font-weight: 700; color: var(--color-text-main);">
                    ${count}
                </div>
                ${isActive ? `<div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 4px; background: ${color};"></div>` : ''}
            </button>
        `;
    };

    // Helper: List Render
    const renderList = (items, emptyMsg) => {
        if (items.length === 0) return `<div style="text-align: center; padding: 4rem; color: var(--color-text-muted);"><i data-lucide="inbox" style="width: 48px; height: 48px; opacity: 0.5; margin-bottom: 1rem;"></i><p>${emptyMsg}</p></div>`;
        return `
            <div style="display: flex; flex-direction: column; gap: 1rem;">
                ${items.map(item => `
                     <div class="glass-panel" style="padding: 1.5rem; display: flex; align-items: center; justify-content: space-between;">
                        <div style="display: flex; align-items: center; gap: 1rem;">
                            <div style="
                                width: 48px; height: 48px; border-radius: 50%; 
                                background: var(--color-bg-main); display: flex; align-items: center; justify-content: center;
                                border: 1px solid var(--glass-border);
                            ">
                                <span style="font-weight: 600; font-size: 1.1rem;">${(item.customer || item.vendor).charAt(0)}</span>
                            </div>
                            <div>
                                <h3 style="margin: 0; font-size: 1.1rem;">${item.customer || item.vendor}</h3>
                                <div style="display: flex; gap: 0.75rem; align-items: center; margin-top: 0.25rem;">
                                    <span style="font-size: 0.85rem; color: var(--color-text-muted);">${item.id}</span>
                                    <span style="font-size: 0.85rem; color: var(--color-text-muted);">•</span>
                                    <span style="font-size: 0.85rem; color: var(--color-text-muted);">Due: ${item.dueDate}</span>
                                </div>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 1.25rem;">
                            <div style="text-align: right;">
                                <div style="font-size: 1.2rem; font-weight: 700; color: ${item.balance > 0 ? 'var(--color-danger)' : 'var(--color-success)'};">
                                    ₹ ${item.balance > 0 ? item.balance.toLocaleString() : item.amount.toLocaleString()}
                                </div>
                                <div style="font-size: 0.85rem; color: var(--color-text-muted); margin-top: 0.25rem;">
                                    ${item.balance > 0 ? 'Balance Due' : 'Paid'}
                                </div>
                            </div>
                            <div style="display: flex; gap: 6px; align-items: center;">
                                <button type="button" class="btn btn-secondary" onclick="window.openPrintPaymentVoucher('${item.id}', '${item.customer ? 'inward' : 'outward'}')" style="padding: 0.35rem 0.65rem;" title="Print Voucher">
                                    <i data-lucide="printer" style="width: 15px; height: 15px;"></i>
                                </button>
                                <button type="button" class="btn btn-secondary pay-more-btn" onclick="window.togglePaymentActionMenu('${item.id}', '${item.customer ? 'inward' : 'outward'}', event)" style="padding: 0.35rem 0.6rem; color: #cbd5e1; border-color: rgba(255,255,255,0.2);" title="More Actions">
                                    <i data-lucide="more-vertical" style="width: 15px; height: 15px;"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    };

    container.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
            <div>
                <h1 style="font-size: 2rem; margin-bottom: 0.5rem;">Payments</h1>
                <p style="color: var(--color-text-muted);">Manage cash flow, track overdue invoices, and record payments.</p>
            </div>
            
            <div style="display: flex; gap: 1rem; align-items: center;">
                 <div class="glass-panel" style="padding: 4px; display: flex; gap: 4px; border-radius: 8px;">
                    <button onclick="window.switchPaymentType('inward')" 
                        style="padding: 8px 16px; border-radius: 6px; border: none; font-weight: 500; cursor: pointer; transition: all 0.2s;
                        background: ${isInward ? 'var(--color-primary)' : 'transparent'}; color: ${isInward ? 'white' : 'var(--color-text-muted)'};">
                        Inward (Sales)
                    </button>
                    <button onclick="window.switchPaymentType('outward')" 
                        style="padding: 8px 16px; border-radius: 6px; border: none; font-weight: 500; cursor: pointer; transition: all 0.2s;
                        background: ${!isInward ? 'var(--color-primary)' : 'transparent'}; color: ${!isInward ? 'white' : 'var(--color-text-muted)'};">
                        Outward (Purchase)
                    </button>
                 </div>
                 <button class="btn btn-primary" onclick="window.openAdvancePaymentModal()">
                    <i data-lucide="plus"></i> ${isInward ? 'Advance Pay' : 'Vendor Advance'}
                </button>
            </div>
        </div>

        <div style="display: flex; gap: 1rem; margin-bottom: 2rem;">
            ${renderSummaryCard('pending', 'Pending', active_pending.length, 'var(--color-warning)', 'clock')}
            ${renderSummaryCard('overdue', 'Overdue', active_overdue.length, 'var(--color-danger)', 'alert-circle')}
            ${renderSummaryCard('third', isInward ? 'Advance' : 'Completed', active_third.length, 'var(--color-success)', isInward ? 'wallet' : 'check-circle')}
        </div>

        <div class="glass-panel" style="flex: 1; padding: 2rem; overflow-y: auto;">
             <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h2 style="margin: 0; font-size: 1.25rem;">
                   ${window.currentPaymentTab.charAt(0).toUpperCase() + window.currentPaymentTab.slice(1)} List
                </h2>
            </div>
            ${window.currentPaymentTab === 'pending' ? renderList(active_pending, 'No pending items.') :
            window.currentPaymentTab === 'overdue' ? renderList(active_overdue, 'No overdue items.') :
                renderList(active_third, 'No items found.')}
        </div>
    `;

    return container;
}

window.switchPaymentType = (type) => {
    window.currentPaymentType = type;
    window.currentPaymentTab = 'pending'; // Reset tab on switch
    if (typeof window.syncUrlRoute === 'function') {
        window.syncUrlRoute('payments', { type, tab: 'pending' });
    }
    const store = window.Store || Store;
    if (store) store.notify();
};

// Global Tab Switcher (Existing)
window.switchPaymentTab = (tab) => {
    window.currentPaymentTab = tab;
    if (typeof window.syncUrlRoute === 'function') {
        window.syncUrlRoute('payments', { type: window.currentPaymentType || 'receivable', tab });
    }
    const store = window.Store || Store;
    if (store) store.notify();
};

// =========================================================================
// --- STANDARDIZED ACTION MENU FOR PAYMENTS ---
// Replicates the Quotation module's action menu: Print Preview, Edit Details, Clone, Share, Cancel, Delete
// =========================================================================

window.togglePaymentActionMenu = (itemId, type, event) => {
    if (event) {
        event.stopPropagation();
        event.preventDefault();
    }
    const existing = document.getElementById('payment-action-dropdown');
    if (existing && existing.dataset.itemId === itemId) {
        existing.remove();
        return;
    }
    if (existing) existing.remove();

    const btn = event.currentTarget;
    const rect = btn.getBoundingClientRect();

    const menu = document.createElement('div');
    menu.id = 'payment-action-dropdown';
    menu.dataset.itemId = itemId;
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
        <button type="button" class="pay-menu-action" onclick="window.openPrintPaymentVoucher('${itemId}', '${type}'); document.getElementById('payment-action-dropdown')?.remove();" style="background: transparent; border: none; padding: 8px 14px; color: #f8fafc; font-size: 0.83rem; font-weight: 500; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 9px; width: 100%; transition: background 0.15s ease;" onmouseover="this.style.background='rgba(56,189,248,0.12)'" onmouseout="this.style.background='transparent'">
            <i data-lucide="printer" style="width: 15px; height: 15px; color: #38bdf8;"></i> <span>Print Voucher</span>
        </button>
        <button type="button" class="pay-menu-action" onclick="window.openEditPaymentModal('${itemId}', '${type}'); document.getElementById('payment-action-dropdown')?.remove();" style="background: transparent; border: none; padding: 8px 14px; color: #f8fafc; font-size: 0.83rem; font-weight: 500; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 9px; width: 100%; transition: background 0.15s ease;" onmouseover="this.style.background='rgba(56,189,248,0.12)'" onmouseout="this.style.background='transparent'">
            <i data-lucide="edit-3" style="width: 15px; height: 15px; color: #38bdf8;"></i> <span>Edit Details</span>
        </button>
        <button type="button" class="pay-menu-action" onclick="window.clonePaymentRecord('${itemId}', '${type}'); document.getElementById('payment-action-dropdown')?.remove();" style="background: transparent; border: none; padding: 8px 14px; color: #f8fafc; font-size: 0.83rem; font-weight: 500; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 9px; width: 100%; transition: background 0.15s ease;" onmouseover="this.style.background='rgba(129,140,248,0.12)'" onmouseout="this.style.background='transparent'">
            <i data-lucide="copy" style="width: 15px; height: 15px; color: #818cf8;"></i> <span>Clone</span>
        </button>
        <button type="button" class="pay-menu-action" onclick="window.openSharePaymentModal('${itemId}', '${type}'); document.getElementById('payment-action-dropdown')?.remove();" style="background: transparent; border: none; padding: 8px 14px; color: #f8fafc; font-size: 0.83rem; font-weight: 500; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 9px; width: 100%; transition: background 0.15s ease;" onmouseover="this.style.background='rgba(34,197,94,0.12)'" onmouseout="this.style.background='transparent'">
            <i data-lucide="share-2" style="width: 15px; height: 15px; color: #34d399;"></i> <span>Share</span>
        </button>
        <div style="height: 1px; background: rgba(255,255,255,0.1); margin: 4px 0;"></div>
        <button type="button" class="pay-menu-action" onclick="window.promptCancelPaymentRecord('${itemId}', '${type}'); document.getElementById('payment-action-dropdown')?.remove();" style="background: transparent; border: none; padding: 8px 14px; color: #fbbf24; font-size: 0.83rem; font-weight: 500; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 9px; width: 100%; transition: background 0.15s ease;" onmouseover="this.style.background='rgba(251,191,36,0.12)'" onmouseout="this.style.background='transparent'">
            <i data-lucide="ban" style="width: 15px; height: 15px; color: #fbbf24;"></i> <span>Cancel</span>
        </button>
        <button type="button" class="pay-menu-action" onclick="window.promptDeletePaymentRecord('${itemId}', '${type}'); document.getElementById('payment-action-dropdown')?.remove();" style="background: transparent; border: none; padding: 8px 14px; color: #f87171; font-size: 0.83rem; font-weight: 600; text-align: left; cursor: pointer; display: flex; align-items: center; gap: 9px; width: 100%; transition: background 0.15s ease;" onmouseover="this.style.background='rgba(239,68,68,0.15)'" onmouseout="this.style.background='transparent'">
            <i data-lucide="trash-2" style="width: 15px; height: 15px; color: #ef4444;"></i> <span>Delete</span>
        </button>
    `;

    document.body.appendChild(menu);
    setTimeout(() => { if (window.lucide) window.lucide.createIcons(); }, 0);

    const onDocClick = (e) => {
        if (!e.target.closest('#payment-action-dropdown') && !e.target.closest('.pay-more-btn')) {
            const d = document.getElementById('payment-action-dropdown');
            if (d) d.remove();
            document.removeEventListener('click', onDocClick);
        }
    };
    setTimeout(() => {
        document.addEventListener('click', onDocClick);
    }, 50);
};

window.openPrintPaymentVoucher = (itemId, type) => {
    const store = window.Store || Store;
    const list = type === 'inward' ? (store.state.sales || []) : (store.state.purchases || []);
    const item = list.find(x => x.id === itemId);
    if (!item) return alert('Payment record not found!');

    const existing = document.getElementById('print-payment-voucher-modal');
    if (existing) existing.remove();

    const party = item.customer || item.vendor || 'Party';
    const modal = document.createElement('div');
    modal.id = 'print-payment-voucher-modal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = `
        position: fixed; inset: 0; background: rgba(0,0,0,0.85);
        backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center;
        z-index: 100060; padding: 1.5rem;
    `;

    modal.innerHTML = `
        <div style="background: white; color: #0f172a; width: 620px; max-width: 95vw; border-radius: 12px; padding: 2rem; box-shadow: 0 25px 50px rgba(0,0,0,0.5);">
            <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #e2e8f0; padding-bottom: 1rem; margin-bottom: 1.5rem;">
                <div>
                    <h2 style="margin: 0; font-size: 1.4rem; color: #059669; font-weight: 800;">${type === 'inward' ? 'RECEIPT VOUCHER' : 'PAYMENT VOUCHER'}</h2>
                    <div style="font-family: monospace; font-size: 0.9rem; color: #64748b; margin-top: 4px;">Ref: ${item.id}</div>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: 700; color: #0f172a;">Date: ${item.date || new Date().toISOString().split('T')[0]}</div>
                    <div style="font-size: 0.85rem; color: #64748b;">Due: ${item.dueDate || item.date}</div>
                </div>
            </div>
            <div style="margin-bottom: 1.5rem;">
                <div style="font-size: 0.78rem; text-transform: uppercase; color: #64748b; font-weight: 700;">${type === 'inward' ? 'Received From:' : 'Paid To:'}</div>
                <div style="font-size: 1.2rem; font-weight: 700; color: #0f172a;">${party}</div>
            </div>
            <div style="background: #f8fafc; border: 1.5px solid #e2e8f0; border-radius: 8px; padding: 1.25rem; margin-bottom: 1.5rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span style="color: #64748b; font-size: 0.9rem;">Invoice Total:</span>
                    <span style="font-weight: 700; font-size: 1rem;">₹${Number(item.amount || 0).toLocaleString('en-IN')}</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span style="color: #64748b; font-size: 0.9rem;">Paid / Settled:</span>
                    <span style="font-weight: 700; font-size: 1rem; color: #16a34a;">₹${Number((item.amount || 0) - (item.balance || 0)).toLocaleString('en-IN')}</span>
                </div>
                <div style="display: flex; justify-content: space-between; padding-top: 8px; border-top: 1px dashed #cbd5e1;">
                    <span style="font-weight: 700; color: #0f172a;">Balance Outstanding:</span>
                    <span style="font-weight: 800; font-size: 1.15rem; color: ${item.balance > 0 ? '#dc2626' : '#16a34a'};">₹${Number(item.balance || 0).toLocaleString('en-IN')}</span>
                </div>
            </div>
            <div style="display: flex; justify-content: flex-end; gap: 10px;">
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('print-payment-voucher-modal').remove()">Close</button>
                <button type="button" class="btn btn-primary" onclick="window.print()" style="background: #059669; color: white;">
                    <i data-lucide="printer"></i> Print Voucher
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();
};

window.openEditPaymentModal = (itemId, type) => {
    const store = window.Store || Store;
    const list = type === 'inward' ? (store.state.sales || []) : (store.state.purchases || []);
    const item = list.find(x => x.id === itemId);
    if (!item) return alert('Payment record not found!');

    const newAmt = prompt(`Update amount for ${item.id}:`, item.amount);
    if (newAmt !== null && !isNaN(parseFloat(newAmt))) {
        item.amount = parseFloat(newAmt);
        if (item.balance !== undefined) item.balance = Math.max(0, item.amount - (item.advancePayment || 0));
        if (typeof store.saveState === 'function') store.saveState();
        store.notify();
        if (window.showStudioToast) window.showStudioToast(`Payment record ${itemId} updated.`);
    }
};

window.clonePaymentRecord = (itemId, type) => {
    const store = window.Store || Store;
    const list = type === 'inward' ? store.state.sales : store.state.purchases;
    const item = (list || []).find(x => x.id === itemId);
    if (!item) return alert('Payment record not found!');

    const cloned = JSON.parse(JSON.stringify(item));
    cloned.id = `${type === 'inward' ? 'INV' : 'PO'}-${Math.floor(1000 + Math.random() * 9000)}`;
    if (cloned.customer) cloned.customer = `${cloned.customer} (Clone)`;
    if (cloned.vendor) cloned.vendor = `${cloned.vendor} (Clone)`;
    cloned.date = new Date().toISOString().split('T')[0];

    list.unshift(cloned);
    if (typeof store.saveState === 'function') store.saveState();
    store.notify();
    if (window.showStudioToast) window.showStudioToast(`Payment record cloned as ${cloned.id}`);
};

window.openSharePaymentModal = (itemId, type) => {
    if (typeof window.openShareOnWhatsAppModal === 'function') {
        window.openShareOnWhatsAppModal(itemId, type === 'inward' ? 'Payment Receipt' : 'Payment Voucher');
    } else {
        alert(`Share Voucher #${itemId}`);
    }
};

window.promptCancelPaymentRecord = (itemId, type) => {
    if (!confirm(`Are you sure you want to cancel payment record #${itemId}?`)) return;
    const store = window.Store || Store;
    const list = type === 'inward' ? store.state.sales : store.state.purchases;
    const item = (list || []).find(x => x.id === itemId);
    if (item) {
        item.status = 'Cancelled';
        if (typeof store.saveState === 'function') store.saveState();
        store.notify();
        if (window.showStudioToast) window.showStudioToast(`Payment record #${itemId} cancelled.`);
    }
};

window.promptDeletePaymentRecord = (itemId, type) => {
    if (!confirm(`Are you sure you want to permanently delete payment record #${itemId}? This action cannot be undone.`)) return;
    const store = window.Store || Store;
    const list = type === 'inward' ? store.state.sales : store.state.purchases;
    const idx = (list || []).findIndex(x => x.id === itemId);
    if (idx >= 0) {
        list.splice(idx, 1);
        if (typeof store.saveState === 'function') store.saveState();
        store.notify();
        if (window.showStudioToast) window.showStudioToast(`Payment record #${itemId} deleted.`);
    }
};
