const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'js', 'modules', 'customers.js');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Update Header in renderCustomers
const oldHeaderRegex = /<h1 style="font-size: 1\.85rem; font-weight: 700; color: var\(--color-text-heading\); margin: 0; line-height: 1\.2;">Client Management<\/h1>\s*<p style="color: var\(--color-text-muted\); font-size: 0\.88rem; margin: 4px 0 0 0;">Manage customer accounts, geo-locations, production milestones, and financial ledgers\.<\/p>/;

const newHeader = [
    '${typeof window !== "undefined" && window.renderCompactBackButton ? window.renderCompactBackButton("dashboard") : ""}',
    '<div>',
    '    <h1 style="font-size: 1.85rem; font-weight: 700; color: var(--color-text-heading); margin: 0; line-height: 1.2; display: flex; align-items: center; gap: 0.65rem;">',
    '        <i data-lucide="user-check" class="module-title-icon" style="width: 26px; height: 26px; color: var(--color-primary);"></i>',
    '        Customers',
    '    </h1>',
    '    <p style="color: var(--color-text-muted); font-size: 0.88rem; margin: 4px 0 0 0;">Manage Customer Accounts</p>',
    '</div>'
].join('\n');

if (oldHeaderRegex.test(content)) {
    content = content.replace(oldHeaderRegex, newHeader);
    console.log('✓ Updated Customer Module Header');
}

// 2. Action Menu: Exactly 3 Actions (View Profile, Edit, Delete)
const oldActionColRegex = /<td style="padding: 1rem 1\.25rem; text-align: center; border-bottom: 1px solid var\(--glass-border-subtle\);">\s*<button class="btn btn-secondary"[^>]*onclick="event\.stopPropagation\(\); window\.viewCustomer\('\$\{c\.id\}'\)">\s*View Profile <i data-lucide="chevron-right"[^>]*><\/i>\s*<\/button>\s*<\/td>/;

const newActionCol = [
    '<td style="padding: 0.75rem 1.25rem; text-align: center; border-bottom: 1px solid var(--glass-border-subtle); position: relative;" onclick="event.stopPropagation()">',
    '    <div class="dropdown" style="display: inline-block; position: relative;">',
    '        <button class="btn btn-secondary" onclick="event.stopPropagation(); window.toggleCustomerRowMenu(\'${c.id}\')" style="padding: 0.4rem 0.65rem; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center;" title="Actions">',
    '            <i data-lucide="more-vertical" style="width: 15px; height: 15px;"></i>',
    '        </button>',
    '        <div id="cust-row-menu-${c.id}" class="glass-panel" style="display: none; position: absolute; right: 0; top: 100%; margin-top: 4px; z-index: 1000; min-width: 145px; padding: 4px; border-radius: 8px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); background: var(--color-bg-card, #0f172a); border: 1px solid var(--glass-border); text-align: left;">',
    '            <button onclick="event.stopPropagation(); window.viewCustomer(\'${c.id}\'); window.closeAllCustomerRowMenus();" class="btn" style="width: 100%; justify-content: flex-start; padding: 6px 10px; font-size: 0.82rem; background: transparent; border: none; color: var(--color-text-main); display: flex; align-items: center; gap: 8px;">',
    '                <i data-lucide="user" style="width: 14px; height: 14px; color: var(--color-primary);"></i> View Profile',
    '            </button>',
    '            <button onclick="event.stopPropagation(); window.openEditCustomerModal(\'${c.id}\'); window.closeAllCustomerRowMenus();" class="btn" style="width: 100%; justify-content: flex-start; padding: 6px 10px; font-size: 0.82rem; background: transparent; border: none; color: var(--color-text-main); display: flex; align-items: center; gap: 8px;">',
    '                <i data-lucide="edit-3" style="width: 14px; height: 14px; color: #f59e0b;"></i> Edit',
    '            </button>',
    '            <button onclick="event.stopPropagation(); window.deleteCustomerPrompt(\'${c.id}\'); window.closeAllCustomerRowMenus();" class="btn" style="width: 100%; justify-content: flex-start; padding: 6px 10px; font-size: 0.82rem; background: transparent; border: none; color: #ef4444; display: flex; align-items: center; gap: 8px;">',
    '                <i data-lucide="trash-2" style="width: 14px; height: 14px; color: #ef4444;"></i> Delete',
    '            </button>',
    '        </div>',
    '    </div>',
    '</td>'
].join('\n');

if (oldActionColRegex.test(content)) {
    content = content.replace(oldActionColRegex, newActionCol);
    console.log('✓ Updated Customer Action Menu to 3-dot dropdown with 3 actions');
}

// 3. Customer Category dropdown (Customer, Engineers & Architects, Contractors)
const oldCustCat = `<select id="cust-category" class="glass-input" style="width: 100%; padding: 0.7rem 0.95rem; font-size: 0.9rem; background: var(--input-bg); border: 1px solid var(--input-border); border-radius: var(--radius-md); color: var(--input-color);">
                                <option value="Individual Residential">Individual Residential (Villa / Homeowner)</option>
                                <option value="Commercial Developer">Commercial Developer / Builder</option>
                                <option value="Architect & Consultant">Architect / Interior Consultant</option>
                                <option value="Institutional / Hospital">Institutional / Healthcare / Hospital</option>
                                <option value="Contractor">Fabrication Subcontractor</option>
                            </select>`;

const newCustCat = `<select id="cust-category" class="glass-input" style="width: 100%; padding: 0.7rem 0.95rem; font-size: 0.9rem; background: var(--input-bg); border: 1px solid var(--input-border); border-radius: var(--radius-md); color: var(--input-color);">
                                <option value="Customer">Customer</option>
                                <option value="Engineers & Architects">Engineers & Architects</option>
                                <option value="Contractors">Contractors</option>
                            </select>`;

if (content.includes(oldCustCat)) {
    content = content.replace(oldCustCat, newCustCat);
    console.log('✓ Updated Customer Category to 3 options');
}

// 4. Mobile phone placeholder: 98436543210
content = content.replace(/placeholder="e\.g\.\s*9846112233"/g, 'placeholder="98436543210"');
content = content.replace(/placeholder="9846112233"/g, 'placeholder="98436543210"');

// 5. Update Address & Location Layout in Add Customer Form
// Replace the CARD 2 contents to put Details & Site Address at top, then Left: Place & Location, Right: Pincode
const oldCard2Regex = /<!-- CARD 2: Required Location Fields & PIN Code Auto-Fetch Logic -->[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<!-- CARD 3:/;

const newCard2 = `<!-- CARD 2: Required Location Fields & PIN Code Auto-Fetch Logic -->
                <div class="glass-panel" style="padding: 1.75rem; border-radius: var(--radius-lg); border: 1px solid var(--glass-border); background: var(--color-bg-card);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.85rem;">
                        <div style="display: flex; align-items: center; gap: 0.65rem;">
                            <div style="width: 32px; height: 32px; border-radius: 8px; background: var(--color-primary-subtle); display: flex; align-items: center; justify-content: center; color: var(--color-primary);">
                                <i data-lucide="map-pin" style="width: 18px; height: 18px;"></i>
                            </div>
                            <div>
                                <h3 style="margin: 0; font-size: 1.15rem; color: var(--color-text-heading); font-weight: 600;">Geographic & Postal Location</h3>
                                <p style="margin: 2px 0 0; font-size: 0.74rem; color: var(--color-text-muted);">Site address & postal lookup</p>
                            </div>
                        </div>

                        <span id="pincode-fetch-badge" style="font-size: 0.72rem; padding: 3px 9px; border-radius: 9999px; background: var(--color-primary-subtle); color: var(--color-primary); font-weight: 600; display: inline-flex; align-items: center; gap: 4px; border: 1px solid var(--color-primary-border);">
                            <i data-lucide="zap" style="width: 12px; height: 12px;"></i> Postal Auto-Fill Active
                        </span>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 1.15rem;">
                        <!-- TOP: Details & Site Address / Landmark -->
                        <div>
                            <label style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--color-text-heading); margin-bottom: 0.4rem;">
                                Details & Site Address / Landmark
                            </label>
                            <textarea id="cust-address" class="glass-input" style="width: 100%; height: 55px; padding: 0.6rem 0.85rem; font-size: 0.85rem; background: var(--input-bg); border: 1px solid var(--input-border); border-radius: var(--radius-md); color: var(--input-color); resize: none;" placeholder="House/Plot No., Street, Building Name, Landmark..."></textarea>
                        </div>

                        <!-- 2 Columns: Left = Place & Location (top manual, bottom auto-fetched), Right = Pincode -->
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <!-- Left: Place & Location -->
                            <div>
                                <label style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--color-text-heading); margin-bottom: 0.4rem;">
                                    Place & Location <span style="color: var(--color-danger);">*</span>
                                </label>
                                <input type="text" id="cust-place" required placeholder="e.g. Kozhikode Malabar / Kakkanad" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; font-size: 0.88rem; background: var(--input-bg); border: 1px solid var(--input-border); border-radius: var(--radius-md); color: var(--input-color);">
                                <input type="text" id="cust-postal-location" readonly placeholder="Auto-fetched postal location..." style="width: 100%; margin-top: 5px; padding: 0.45rem 0.75rem; font-size: 0.78rem; background: rgba(255,255,255,0.04); border: 1px dashed var(--glass-border); border-radius: var(--radius-md); color: var(--color-text-muted);">
                            </div>

                            <!-- Right: Pincode (Compact box, no helper text) -->
                            <div>
                                <label style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--color-text-heading); margin-bottom: 0.4rem;">
                                    Pincode <span style="color: var(--color-danger);">*</span>
                                </label>
                                <div style="position: relative;">
                                    <input type="text" id="cust-pincode" maxlength="6" required placeholder="6-digit PIN" oninput="window.handlePincodeAutoFetch(this.value)" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; font-size: 0.95rem; font-weight: 700; letter-spacing: 1px; font-family: monospace; background: var(--input-bg); border: 1px solid var(--color-primary-border); border-radius: var(--radius-md); color: var(--color-primary);">
                                    <span id="pincode-spinner" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); font-size: 0.75rem; color: var(--color-success); display: none;">
                                        ✓ Fetched
                                    </span>
                                </div>
                            </div>
                        </div>

                        <!-- 2-Column: District & State -->
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <div>
                                <label style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--color-text-heading); margin-bottom: 0.4rem;">
                                    District <span style="color: var(--color-danger);">*</span>
                                </label>
                                <input type="text" id="cust-district" required placeholder="e.g. Kozhikode" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; font-size: 0.88rem; background: var(--input-bg); border: 1px solid var(--input-border); border-radius: var(--radius-md); color: var(--input-color);">
                            </div>
                            <div>
                                <label style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--color-text-heading); margin-bottom: 0.4rem;">
                                    State <span style="color: var(--color-danger);">*</span>
                                </label>
                                <input type="text" id="cust-state" required value="Kerala" placeholder="e.g. Kerala" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; font-size: 0.88rem; background: var(--input-bg); border: 1px solid var(--input-border); border-radius: var(--radius-md); color: var(--input-color);">
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <!-- CARD 3:`;

if (oldCard2Regex.test(content)) {
    content = content.replace(oldCard2Regex, newCard2);
    console.log('✓ Updated CARD 2 location & site address layout');
}

// 6. Update CARD 3: Financial Settings (50% width Advance box, Special Project Notes underneath)
const oldCard3Regex = /<!-- CARD 3: Financial Balances & Project Specifications -->[\s\S]*?<!-- Bottom Action Row -->/;

const newCard3 = `<!-- CARD 3: Financial Balances & Project Specifications -->
            <div class="glass-panel" style="padding: 1.75rem; border-radius: var(--radius-lg); border: 1px solid var(--glass-border); background: var(--color-bg-card);">
                <div style="display: flex; align-items: center; gap: 0.65rem; margin-bottom: 1.25rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.85rem;">
                    <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(34, 197, 94, 0.2); display: flex; align-items: center; justify-content: center; color: var(--color-success);">
                        <i data-lucide="credit-card" style="width: 18px; height: 18px;"></i>
                    </div>
                    <div>
                        <h3 style="margin: 0; font-size: 1.15rem; color: var(--color-text-heading); font-weight: 600;">Financial & Site Settings</h3>
                        <p style="margin: 2px 0 0; font-size: 0.74rem; color: var(--color-text-muted);">Initial advance balance & installation remarks</p>
                    </div>
                </div>

                <div style="display: flex; flex-direction: column; gap: 1.25rem;">
                    <!-- 50% Width Advance Box -->
                    <div style="max-width: 50%;">
                        <label style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--color-text-heading); margin-bottom: 0.4rem;">
                            Initial Advance Balance (₹)
                        </label>
                        <input type="number" id="cust-advance" value="0" min="0" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; font-size: 0.95rem; font-weight: 700; color: var(--color-success); background: var(--input-bg); border: 1px solid var(--color-success); border-radius: var(--radius-md);">
                        <div style="font-size: 0.72rem; color: var(--color-text-muted); margin-top: 4px;">Advance will automatically credit against customer's future invoices.</div>
                    </div>

                    <!-- Special Project Notes Underneath Advance -->
                    <div>
                        <label style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--color-text-heading); margin-bottom: 0.4rem;">
                            Special Project Notes / Installation Remarks
                        </label>
                        <textarea id="cust-notes" class="glass-input" style="width: 100%; height: 60px; padding: 0.65rem 0.85rem; font-size: 0.85rem; background: var(--input-bg); border: 1px solid var(--input-border); border-radius: var(--radius-md); color: var(--input-color); resize: none;" placeholder="e.g. Requires heavy crane access on 3rd floor; anodized champagne finish."></textarea>
                    </div>
                </div>
            </div>

            <!-- Bottom Action Row -->`;

if (oldCard3Regex.test(content)) {
    content = content.replace(oldCard3Regex, newCard3);
    console.log('✓ Updated CARD 3 50% width Advance and notes underneath');
}

// 7. Update Profile Action Buttons to include: New Quotation, Print Profile, New Invoice, Due Payment & Share
const oldProfileActionsRegex = /<!-- Quick Action Hub: Completely removed 'Long Service' \/ 'Log Service' label & option -->[\s\S]*?<\/div>\s*<\/div>\s*<!-- Sticky Quick Navigation/;

const newProfileActions = `<!-- Quick Action Hub: Unified Workflows -->
            <div style="display: flex; gap: 0.55rem; align-items: center; flex-wrap: wrap;">
                <button class="btn btn-secondary" onclick="window.quickCreateForCustomer('quote', '\${customer.name}')" style="display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.82rem; padding: 0.5rem 0.9rem;">
                    <i data-lucide="file-plus" style="width: 15px; height: 15px; color: #fbbf24;"></i> New Quotation
                </button>
                <button class="btn btn-secondary" onclick="window.openPrintCustomerProfileModal('\${customer.id}')" style="display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.82rem; padding: 0.5rem 0.9rem;">
                    <i data-lucide="printer" style="width: 15px; height: 15px; color: #38bdf8;"></i> Print Profile
                </button>
                <button class="btn btn-primary" onclick="window.quickCreateForCustomer('invoice', '\${customer.name}')" style="display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.82rem; padding: 0.5rem 0.95rem; font-weight: 600;">
                    <i data-lucide="shopping-cart" style="width: 15px; height: 15px;"></i> New Invoice
                </button>
                <button class="btn btn-secondary" onclick="window.openUniversalShareModal({ title: 'Customer Profile - ' + '\${customer.name}', text: 'Customer Statement for ' + '\${customer.name}', type: 'customer', id: '\${customer.id}' })" style="display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.82rem; padding: 0.5rem 0.9rem; color: #10b981; border-color: rgba(16, 185, 129, 0.4);">
                    <i data-lucide="share-2" style="width: 15px; height: 15px; color: #10b981;"></i> Due Payment & Share
                </button>
            </div>
        </div>

        <!-- Sticky Quick Navigation`;

if (oldProfileActionsRegex.test(content)) {
    content = content.replace(oldProfileActionsRegex, newProfileActions);
    console.log('✓ Updated Customer Profile action buttons');
}

// 8. Update quickCreateForCustomer for 'quote' to navigate to calculation quotation (calc_detailed)
const oldQuickCreate = `window.quickCreateForCustomer = (type, customerName) => {
    const store = window.Store || Store;
    if (type === 'invoice') {
        store.navigate('sales');
        setTimeout(() => {
            if (window.initCreateInvoice) {
                window.initCreateInvoice();
                if (window.selectInvCustomer) window.selectInvCustomer(customerName);
            }
        }, 100);
    } else if (type === 'quote') {
        store.navigate('quotations');
        setTimeout(() => {
            if (window.initCreateQuotation) {
                window.initCreateQuotation();
                if (window.selectQuoteCustomer) window.selectQuoteCustomer(customerName);
            }
        }, 100);
    }
};`;

const newQuickCreate = `window.quickCreateForCustomer = (type, customerName) => {
    const store = window.Store || Store;
    if (type === 'invoice') {
        store.navigate('sales');
        setTimeout(() => {
            if (window.initCreateInvoice) {
                window.initCreateInvoice();
                if (window.selectInvCustomer) window.selectInvCustomer(customerName);
            }
        }, 100);
    } else if (type === 'quote') {
        // Direct navigation to Calculation Quotation (calc_detailed) with prefilled customer
        store.state.currentView = 'calc_detailed';
        store.state.calcTab = 'quotation';
        if (!store.state.quoteStudio) store.state.quoteStudio = { step: 'info', currentWindow: null, items: [] };
        store.state.quoteStudio.customer = customerName;
        store.state.quoteStudio.step = 'editor';
        store.notify();
    }
};`;

if (content.includes(oldQuickCreate)) {
    content = content.replace(oldQuickCreate, newQuickCreate);
    console.log('✓ Updated quickCreateForCustomer to directly route quote to calc_detailed');
}

// 9. Update handlePincodeAutoFetch to not overwrite manual place text, but set postal location
const oldPinFetch = `if (placeInput && !placeInput.value.trim()) placeInput.value = entry.place;`;
const newPinFetch = `const postalLocInput = document.getElementById('cust-postal-location');
        if (postalLocInput) postalLocInput.value = entry.place;
        if (placeInput && !placeInput.value.trim()) placeInput.value = entry.place;`;

if (content.includes(oldPinFetch)) {
    content = content.replace(oldPinFetch, newPinFetch);
    console.log('✓ Updated pincode auto-fetch to populate postal location without overwriting manual text');
}

// 10. Add customer helpers if not present
const helperCode = `
// Customer Row Action Handlers (3 Actions: View Profile, Edit, Delete)
window.toggleCustomerRowMenu = (id) => {
    const el = document.getElementById('cust-row-menu-' + id);
    const isOpen = el && el.style.display === 'block';
    window.closeAllCustomerRowMenus();
    if (el && !isOpen) {
        el.style.display = 'block';
    }
};

window.closeAllCustomerRowMenus = () => {
    document.querySelectorAll('[id^="cust-row-menu-"]').forEach(m => m.style.display = 'none');
};
document.addEventListener('click', () => { if (window.closeAllCustomerRowMenus) window.closeAllCustomerRowMenus(); });

window.openEditCustomerModal = (customerId) => {
    const store = window.Store || Store;
    const cust = (store.state.customers || []).find(c => c.id === customerId);
    if (!cust) return;
    store.state.isAddingCustomer = true;
    store.state.editingCustomerId = cust.id;
    store.notify();
    setTimeout(() => {
        window.populateCustomerIdentity(cust);
        const nameInput = document.getElementById('cust-name');
        if (nameInput) nameInput.value = cust.name || '';
        const phoneInput = document.getElementById('cust-phone');
        if (phoneInput) phoneInput.value = cust.mobile || '';
        const emailInput = document.getElementById('cust-email');
        if (emailInput) emailInput.value = cust.email || '';
        const catSelect = document.getElementById('cust-category');
        if (catSelect) catSelect.value = cust.category || 'Customer';
        const pinInput = document.getElementById('cust-pincode');
        if (pinInput) pinInput.value = cust.pincode || '';
        const placeInput = document.getElementById('cust-place');
        if (placeInput) placeInput.value = cust.place || '';
        const postalLocInput = document.getElementById('cust-postal-location');
        if (postalLocInput) postalLocInput.value = cust.postalLocation || cust.place || '';
        const distInput = document.getElementById('cust-district');
        if (distInput) distInput.value = cust.district || '';
        const stateInput = document.getElementById('cust-state');
        if (stateInput) stateInput.value = cust.state || 'Kerala';
        const addrInput = document.getElementById('cust-address');
        if (addrInput) addrInput.value = cust.address || '';
        const advInput = document.getElementById('cust-advance');
        if (advInput) advInput.value = cust.advanceBalance || 0;
        const notesInput = document.getElementById('cust-notes');
        if (notesInput) notesInput.value = cust.notes || '';
    }, 50);
};

window.deleteCustomerPrompt = (customerId) => {
    const store = window.Store || Store;
    const cust = (store.state.customers || []).find(c => c.id === customerId);
    if (!cust) return;
    if (confirm(\`Are you sure you want to delete customer "\${cust.name}" (\${cust.id})? This action cannot be undone.\`)) {
        store.state.customers = store.state.customers.filter(c => c.id !== customerId);
        if (store.state.selectedCustomer === customerId) {
            store.state.selectedCustomer = null;
        }
        store.notify();
        if (typeof window.showToast === 'function') window.showToast(\`Customer \${cust.name} deleted successfully\`);
    }
};

window.openPrintCustomerProfileModal = (customerId) => {
    const store = window.Store || Store;
    const cust = (store.state.customers || []).find(c => c.id === customerId);
    if (!cust) return;
    const co = store.state.settings?.company || { name: 'Stylo Steel', address: 'Calicut, Kerala', phone: '98436543210' };
    const sales = (store.state.sales || []).filter(s => s.customer && s.customer.toLowerCase() === cust.name.toLowerCase());
    const totalBilled = sales.reduce((sum, s) => sum + (Number(s.amount) || 0), 0);
    const totalAdvance = cust.advanceBalance || 0;

    const modal = document.createElement('div');
    modal.id = 'customer-print-profile-modal';
    modal.className = 'modal-backdrop';
    modal.style.cssText = 'position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.85); z-index:10000; display:flex; align-items:center; justify-content:center; padding:1.5rem;';
    modal.innerHTML = \`
        <div class="glass-panel" style="width: 100%; max-width: 820px; max-height: 90vh; overflow-y: auto; background: white; color: #0f172a; padding: 2rem; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.5);">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 1rem; margin-bottom: 1.5rem;">
                <div>
                    <h2 style="margin: 0; font-size: 1.5rem; color: #0f172a; font-weight: 800;">\${co.name || 'Stylo Steel'}</h2>
                    <p style="margin: 3px 0 0; font-size: 0.85rem; color: #64748b;">\${co.subtitle || 'Windows & Doors'} â€¢ \${co.address || 'Calicut, Kerala'}</p>
                </div>
                <div style="text-align: right;">
                    <span style="display: inline-block; padding: 4px 10px; background: #e0f2fe; color: #0284c7; font-weight: 700; border-radius: 6px; font-size: 0.82rem;">CUSTOMER PROFILE STATEMENT</span>
                    <div style="font-size: 0.78rem; color: #64748b; margin-top: 4px;">Generated: \${new Date().toLocaleDateString('en-GB')}</div>
                </div>
            </div>

            <!-- Period Filter Selector -->
            <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 1.25rem; flex-wrap: wrap; background: #f8fafc; padding: 0.75rem; border-radius: 8px; border: 1px solid #e2e8f0;">
                <span style="font-size: 0.8rem; font-weight: 700; color: #475569;">Period Filter:</span>
                <button type="button" class="btn btn-secondary" onclick="this.parentElement.querySelectorAll('button').forEach(b => b.style.borderColor=''); this.style.borderColor='#3b82f6';" style="font-size: 0.78rem; padding: 4px 10px;">Monthly</button>
                <button type="button" class="btn btn-secondary" onclick="this.parentElement.querySelectorAll('button').forEach(b => b.style.borderColor=''); this.style.borderColor='#3b82f6';" style="font-size: 0.78rem; padding: 4px 10px;">Quarterly</button>
                <button type="button" class="btn btn-secondary" onclick="this.parentElement.querySelectorAll('button').forEach(b => b.style.borderColor=''); this.style.borderColor='#3b82f6';" style="font-size: 0.78rem; padding: 4px 10px;">Annual</button>
                <button type="button" class="btn btn-secondary" style="font-size: 0.78rem; padding: 4px 10px; border-color: #3b82f6;" onclick="this.parentElement.querySelectorAll('button').forEach(b => b.style.borderColor=''); this.style.borderColor='#3b82f6';">All Records</button>
                <input type="date" style="font-size: 0.78rem; padding: 3px 6px; border: 1px solid #cbd5e1; border-radius: 4px;">
                <span style="font-size: 0.8rem; color: #64748b;">to</span>
                <input type="date" style="font-size: 0.78rem; padding: 3px 6px; border: 1px solid #cbd5e1; border-radius: 4px;">
            </div>

            <!-- Customer Summary Card -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; padding: 1rem; border: 1px solid #e2e8f0; border-radius: 8px; background: #f8fafc;">
                <div>
                    <div style="font-size: 0.75rem; color: #64748b; text-transform: uppercase; font-weight: 700;">Customer Details</div>
                    <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-top: 2px;">\${cust.name}</div>
                    <div style="font-size: 0.85rem; color: #475569; margin-top: 2px;">Phone: \${cust.mobile || '-'}</div>
                    <div style="font-size: 0.85rem; color: #475569;">Address: \${cust.address || '-'}</div>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 0.75rem; color: #64748b; text-transform: uppercase; font-weight: 700;">Financial Overview</div>
                    <div style="font-size: 1.15rem; font-weight: 800; color: #0f172a; margin-top: 2px;">Total Billed: ₹ \${totalBilled.toLocaleString('en-IN')}</div>
                    <div style="font-size: 0.95rem; font-weight: 700; color: #16a34a; margin-top: 2px;">Advance Balance: ₹ \${totalAdvance.toLocaleString('en-IN')}</div>
                </div>
            </div>

            <!-- Invoices / Transactions Table -->
            <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem; margin-bottom: 1.5rem;">
                <thead>
                    <tr style="background: #f1f5f9; border-bottom: 2px solid #cbd5e1;">
                        <th style="padding: 8px; text-align: left;">Invoice / Transaction</th>
                        <th style="padding: 8px; text-align: left;">Date</th>
                        <th style="padding: 8px; text-align: left;">Description</th>
                        <th style="padding: 8px; text-align: right;">Amount (₹)</th>
                        <th style="padding: 8px; text-align: center;">Status</th>
                    </tr>
                </thead>
                <tbody>
                    \${sales.length === 0 ? '<tr><td colspan="5" style="text-align: center; padding: 1.5rem; color: #94a3b8;">No invoice records found for this period.</td></tr>' : sales.map(s => \`
                        <tr style="border-bottom: 1px solid #e2e8f0;">
                            <td style="padding: 8px; font-family: monospace; font-weight: 700; color: #0284c7;">\${s.id}</td>
                            <td style="padding: 8px;">\${s.date || '-'}</td>
                            <td style="padding: 8px;">\${s.items || 'Fabrication Work'}</td>
                            <td style="padding: 8px; text-align: right; font-weight: 700;">₹ \${Number(s.amount || 0).toLocaleString('en-IN')}</td>
                            <td style="padding: 8px; text-align: center;"><span style="padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; background: #dcfce7; color: #15803d; font-weight: 700;">\${s.status || 'Paid'}</span></td>
                        </tr>
                    \`).join('')}
                </tbody>
            </table>

            <div style="display: flex; justify-content: flex-end; gap: 0.75rem;">
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('customer-print-profile-modal').remove()" style="padding: 0.6rem 1.25rem;">Close</button>
                <button type="button" class="btn btn-primary" onclick="window.print()" style="padding: 0.6rem 1.5rem; font-weight: 700;">Print Profile</button>
            </div>
        </div>
    \`;
    document.body.appendChild(modal);
};
`;

if (!content.includes('window.openPrintCustomerProfileModal')) {
    content += helperCode;
    console.log('✓ Added customer row action handlers and print statement modal');
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Finished patching customers.js');
