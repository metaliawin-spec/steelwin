const fs = require('fs');

console.log('=== APPLYING UNIFIED FULL-SCREEN QUOTATION TEMPLATE (CREATE / EDIT / CLONE) ===');

let src = fs.readFileSync('js/modules/quotations.js', 'utf8');

// ---------------------------------------------------------------------------
// 1. Update initCreateQuotation & renderCreateView to open Unified Full-Screen Template
// ---------------------------------------------------------------------------
const oldInitStart = src.indexOf('window.initCreateQuotation = (forceStandard = false) => {');
const oldInitEnd = src.indexOf('window.selectQuoteCustomer = (nameOrId) => {');

if (oldInitStart === -1 || oldInitEnd === -1) {
    console.error('❌ Could not locate initCreateQuotation block');
    process.exit(1);
}

const newInitBlock = `window.initCreateQuotation = (forceStandard = false) => {
    const store = window.Store || Store;
    const defId = store.generateNextQuotationNumber ? store.generateNextQuotationNumber(false) : ('QT-' + String((store.state.quotations || []).length + 1).padStart(6, '0'));
    const qDefaults = store.state?.settings?.quotationDefaults || {};
    const defaultHardwareNotes = [
        \`Hinges & Hooks: \${qDefaults.hardwareHingesHooks || 'Stylo Steel'}\`,
        \`Paint: \${qDefaults.hardwarePaint || 'Premium Quality Epoxy'}\`,
        \`Lock: \${qDefaults.hardwareLock || 'Fully Locking System'}\`
    ];
    const defTerms = [
        ...(qDefaults.termsRows ? [...qDefaults.termsRows] : [
            '1. Rates are valid for 15 days from the date of quotation.',
            '2. 50% advance along with confirmed work order.',
            '3. Delivery within 10-14 working days after advance and dimension approval.',
            '4. Transport & installation extra as per actual site conditions.'
        ]),
        ...defaultHardwareNotes
    ];

    createQuoteState = {
        id: defId,
        title: qDefaults.title || 'Quotation / Estimate',
        customer: '',
        customerId: '',
        customerAddress: '',
        billingAddress: '',
        shippingAddress: '',
        customerPhone: '',
        date: new Date().toISOString().split('T')[0],
        dueDate: '',
        refNo: '',
        salesperson: '',
        projectName: '',
        subject: '',
        customerNotes: 'Looking forward for your business.',
        items: [{ id: Date.now(), name: '', desc: '', description: '', qty: 1, uom: 'pcs', rate: 0, price: 0, discount: 0, tax: 0, total: 0, image: '', drawingSvg: '' }],
        discountType: 'percentage',
        discountValue: 0,
        shippingCharges: 0,
        applyShippingTax: false,
        shippingTaxRate: 18,
        adjustmentLabel: 'Adjustment',
        adjustment: 0,
        transport: 0,
        labour: 0,
        roundOff: false,
        advancePayment: 0,
        balanceDue: 0,
        termsRows: [...defTerms],
        attachments: [],
        printOptions: {
            showLogoHeader: true,
            showBankDetails: true
        }
    };

    window.openUnifiedQuoteEditor('create', createQuoteState);
};

function renderCreateView() {
    window.openUnifiedQuoteEditor('create', createQuoteState);
}

`;

src = src.slice(0, oldInitStart) + newInitBlock + src.slice(oldInitEnd);
console.log('✅ Updated initCreateQuotation & renderCreateView to open Unified Full-Screen Template');

// ---------------------------------------------------------------------------
// 2. Replace Edit Quotation Modal block with Unified Full-Screen Template Engine
//    (Used identically by Create Quotation, Edit, Clone, and Calculation-Generated Quotes)
// ---------------------------------------------------------------------------
const editStartMarker = 'window._editingQuote = null;';
const cloneStartMarker = '// --- CLONE, DELETE & 3-DOT MORE ACTIONS MENU ---';

const editStartIdx = src.indexOf(editStartMarker);
const cloneBannerIdx = src.indexOf(cloneStartMarker);

if (editStartIdx === -1 || cloneBannerIdx === -1) {
    console.error('❌ Could not locate edit quotation modal block');
    process.exit(1);
}

// Walk back to include separator comment before cloneStartMarker if present
let replaceEndIdx = cloneBannerIdx;
const prevDividerIdx = src.lastIndexOf('// =========================================================================', cloneBannerIdx);
if (prevDividerIdx !== -1 && cloneBannerIdx - prevDividerIdx < 120) {
    replaceEndIdx = prevDividerIdx;
}

const unifiedEditorEngine = `window._editingQuote = null;
window._unifiedQuoteMode = 'edit'; // 'create' | 'edit' | 'clone'
window._uqEditBilling = false;
window._uqEditShipping = false;
window._uqDragIndex = null;

// Helper: Escape HTML attribute safely
function uqEsc(val) {
    return String(val === undefined || val === null ? '' : val)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Helper: Resolve formatted multi-line address from customer object
function uqFormatCustomerAddress(cust) {
    if (!cust) return '';
    const line1 = [cust.street, cust.place].filter(Boolean).join(', ');
    const line2 = [cust.district, cust.state, cust.pincode].filter(Boolean).join(', ');
    if (line1 && line2) return \`\${line1}\\n\${line2}\`;
    return cust.address || line1 || line2 || '';
}

// Helper: Resolve dynamic item thumbnail HTML (Uploaded Image -> Calculation 2D SVG -> Auto-CAD SVG -> Placeholder)
function uqGetItemThumbnailHtml(it) {
    if (it && (it.image || it.imageUrl || it.thumbnail)) {
        const imgSrc = it.image || it.imageUrl || it.thumbnail;
        return \`<img src="\${imgSrc}" alt="Item" style="width: 100%; height: 100%; object-fit: contain; display: block;">\`;
    }
    if (it && it.drawingSvg && String(it.drawingSvg).includes('<svg')) {
        return \`<div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; padding: 2px; background: #ffffff; border-radius: 4px;">\${it.drawingSvg}</div>\`;
    }
    if (it && it.width && it.height && typeof window.generateWindowCadSvg === 'function') {
        try {
            const genSvg = window.generateWindowCadSvg(it, { isThumbnail: true, showDimensions: false, viewW: 120, viewH: 90 });
            if (genSvg && genSvg.includes('<svg')) {
                it.drawingSvg = genSvg;
                return \`<div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; padding: 2px; background: #ffffff; border-radius: 4px;">\${genSvg}</div>\`;
            }
        } catch (e) {}
    }
    return \`<i data-lucide="image" style="width: 20px; height: 20px; color: var(--uq-muted); opacity: 0.65;"></i>\`;
}

// Helper: Gather Salespersons from HR staff + settings employees
function uqGetSalespersonsList(store) {
    const names = new Set();
    const hrStaff = (store.state?.hr?.staff) || [];
    const emps = (store.state?.employees) || [];
    const user = store.state?.user;
    if (user && user.name) names.add(user.name);
    hrStaff.forEach(s => { if (s && s.name) names.add(s.name); });
    emps.forEach(e => { if (e && e.name) names.add(e.name); });
    return Array.from(names);
}

// Helper: Gather Catalog / Inventory items for quick item autocomplete
function uqGetCatalogItems(store) {
    const list = [];
    const seen = new Set();
    (store.state?.inventory || []).forEach(inv => {
        if (!inv || !inv.name) return;
        const key = inv.name.toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        list.push({
            name: inv.name,
            desc: inv.category ? \`Category: \${inv.category}\` : '',
            rate: Number(inv.price || inv.rate || 0),
            tax: Number(inv.tax || 18),
            image: inv.image || inv.imageUrl || inv.thumbnail || ''
        });
    });
    (store.state?.materialCatalog || []).forEach(mat => {
        if (!mat || !mat.name) return;
        const key = mat.name.toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        list.push({
            name: mat.name,
            desc: mat.category ? \`\${mat.category}\${mat.spec ? ' • ' + mat.spec : ''}\` : '',
            rate: Number(mat.rate || mat.price || 0),
            tax: 18,
            image: mat.image || mat.imageUrl || ''
        });
    });
    return list;
}

// Helper: Compute live totals for unified quote state
function uqComputeTotals(eq) {
    const items = eq.items || [];
    let subTotal = 0;
    let totalItemTax = 0;

    items.forEach(it => {
        const qty = parseFloat(it.qty) || 0;
        const rate = parseFloat(it.rate) || 0;
        const taxPct = parseFloat(it.tax) || 0;
        const lineBase = qty * rate;
        const lineTax = lineBase * (taxPct / 100);
        it.total = lineBase;
        it.taxAmount = lineTax;
        subTotal += lineBase;
        totalItemTax += lineTax;
    });

    const discountPct = parseFloat(eq.discountValue) || 0;
    const discountAmt = subTotal * (discountPct / 100);
    const shipping = parseFloat(eq.shippingCharges) || 0;
    const shippingTaxRate = parseFloat(eq.shippingTaxRate) || 18;
    const shippingTaxAmt = eq.applyShippingTax ? (shipping * (shippingTaxRate / 100)) : 0;
    const adjustment = parseFloat(eq.adjustment) || 0;

    const grandTotal = Math.max(0, subTotal - discountAmt + totalItemTax + shipping + shippingTaxAmt + adjustment);

    eq.subTotal = subTotal;
    eq.discountAmount = discountAmt;
    eq.totalTax = totalItemTax + shippingTaxAmt;
    eq.shippingTaxAmount = shippingTaxAmt;
    eq.amount = Math.round(grandTotal * 100) / 100;
    eq.total = eq.amount;
    eq.balanceDue = Math.max(0, eq.amount - (parseFloat(eq.advancePayment) || 0));

    return {
        subTotal,
        discountAmt,
        totalItemTax,
        shipping,
        shippingTaxAmt,
        adjustment,
        grandTotal: eq.amount
    };
}

// UNIFIED FULL-SCREEN QUOTATION EDITOR (Create, Edit, Clone & Calculation-Generated Quotes)
window.openUnifiedQuoteEditor = (mode = 'create', quoteData = null, focusItemIndex = null) => {
    const store = window.Store || Store;
    window._unifiedQuoteMode = mode;
    window._uqEditBilling = false;
    window._uqEditShipping = false;

    const eq = JSON.parse(JSON.stringify(quoteData || {}));
    const qDefaults = store.state?.settings?.quotationDefaults || {};

    // Normalize ID & Metadata
    eq.id = eq.id || (store.generateNextQuotationNumber ? store.generateNextQuotationNumber(false) : ('QT-' + String((store.state.quotations || []).length + 1).padStart(6, '0')));
    if (mode === 'edit' || mode === 'clone') {
        eq._originalId = eq._originalId || eq.id;
    }
    eq.title = eq.title || qDefaults.title || 'Quotation / Estimate';
    eq.customer = eq.customer || '';
    eq.customerId = eq.customerId || '';
    eq.customerPhone = eq.customerPhone || '';

    // Lookup matching customer to auto-populate billing/shipping address if missing
    const matchedCust = (store.state.customers || []).find(c =>
        (eq.customerId && c.id === eq.customerId) ||
        (c.name && eq.customer && c.name.trim().toLowerCase() === eq.customer.trim().toLowerCase())
    );
    const fallbackAddr = eq.customerAddress || (matchedCust ? uqFormatCustomerAddress(matchedCust) : '');
    eq.billingAddress = eq.billingAddress !== undefined && eq.billingAddress !== '' ? eq.billingAddress : fallbackAddr;
    eq.shippingAddress = eq.shippingAddress !== undefined && eq.shippingAddress !== '' ? eq.shippingAddress : eq.billingAddress;
    eq.customerAddress = eq.billingAddress;

    eq.refNo = eq.refNo || '';
    eq.date = eq.date || new Date().toISOString().split('T')[0];
    eq.dueDate = eq.dueDate || '';
    eq.salesperson = typeof eq.salesPerson === 'object' && eq.salesPerson !== null
        ? (eq.salesPerson.name || '')
        : (eq.salesperson || eq.salesPerson || '');
    eq.projectName = eq.projectName || '';
    eq.subject = eq.subject !== undefined ? eq.subject : (eq.description || '');
    eq.customerNotes = eq.customerNotes !== undefined ? eq.customerNotes : 'Looking forward for your business.';

    // Normalize Terms & Conditions
    if (!eq.termsRows || eq.termsRows.length === 0) {
        const defaultHardwareNotes = [
            \`Hinges & Hooks: \${qDefaults.hardwareHingesHooks || 'Stylo Steel'}\`,
            \`Paint: \${qDefaults.hardwarePaint || 'Premium Quality Epoxy'}\`,
            \`Lock: \${qDefaults.hardwareLock || 'Fully Locking System'}\`
        ];
        eq.termsRows = qDefaults.termsRows
            ? [...qDefaults.termsRows]
            : [
                '1. Rates are valid for 15 days from the date of quotation.',
                '2. 50% advance along with confirmed work order.',
                '3. Delivery within 10-14 working days after advance and dimension approval.',
                '4. Transport & installation extra as per actual site conditions.',
                ...defaultHardwareNotes
            ];
    }

    // Normalize Custom Details (Mandatory Materials Used)
    if (!eq.customDetails) {
        eq.customDetails = window.getQuotationCustomDetailsText ? window.getQuotationCustomDetailsText(eq) : '';
    }

    // Normalize Items (preserving ALL Calculation 2D drawingSvg, BOM, and uploaded images!)
    if (!Array.isArray(eq.items) || eq.items.length === 0) {
        eq.items = [{ id: Date.now(), name: '', desc: '', description: '', qty: 1, rate: 0, price: 0, tax: 0, total: 0, image: '', drawingSvg: '' }];
    } else {
        eq.items = eq.items.map((it, idx) => {
            const rawName = (it.name || it.modelTitle || '').trim();
            const resolvedName = rawName ? formatQuoteItemTitle(it, idx) : '';
            const qty = Number(it.pieces !== undefined ? it.pieces : (it.qty !== undefined ? it.qty : 1));
            const rate = Number(it.rate !== undefined ? it.rate : (it.price !== undefined ? it.price : 0));
            return {
                ...it,
                id: it.id || (Date.now() + idx),
                name: resolvedName,
                desc: it.desc || it.description || '',
                qty: isNaN(qty) ? 1 : qty,
                rate: isNaN(rate) ? 0 : rate,
                price: isNaN(rate) ? 0 : rate,
                tax: Number(it.tax || 0),
                total: Number(it.total || (qty * rate)),
                image: it.image || it.imageUrl || it.thumbnail || '',
                drawingSvg: it.drawingSvg || ''
            };
        });
    }

    // Normalize Totals & Charges
    eq.discountValue = Number(eq.discountValue || 0);
    eq.shippingCharges = Number(eq.shippingCharges !== undefined ? eq.shippingCharges : (eq.transport || 0));
    eq.applyShippingTax = Boolean(eq.applyShippingTax);
    eq.shippingTaxRate = Number(eq.shippingTaxRate || 18);
    eq.adjustmentLabel = eq.adjustmentLabel || 'Adjustment';
    eq.adjustment = Number(eq.adjustment || 0);
    eq.attachments = Array.isArray(eq.attachments) ? eq.attachments : [];

    window._editingQuote = eq;
    uqComputeTotals(eq);

    // Mount Full-Screen Editor
    const existing = document.getElementById('edit-quotation-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'edit-quotation-modal';
    modal.className = 'edit-quotation-fullscreen uq-fullscreen animate-fade-in';
    modal.style.cssText = 'position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: 100020; display: flex; flex-direction: column; overflow: hidden;';

    document.body.appendChild(modal);
    window.renderUnifiedQuoteEditorContent(focusItemIndex);
};

window.renderUnifiedQuoteEditorContent = (focusItemIndex = null) => {
    const modal = document.getElementById('edit-quotation-modal');
    const eq = window._editingQuote;
    if (!modal || !eq) return;

    const store = window.Store || Store;
    const mode = window._unifiedQuoteMode || 'edit';
    const currency = store.state?.settings?.preferences?.currency || '₹';
    const totals = uqComputeTotals(eq);
    const salespersons = uqGetSalespersonsList(store);
    if (eq.salesperson && !salespersons.includes(eq.salesperson)) {
        salespersons.unshift(eq.salesperson);
    }

    const modeTitle = mode === 'create' ? 'New Quote' : mode === 'clone' ? 'Clone Quote' : 'Edit Quote';
    const termsTextareaId = mode === 'create' ? 'quote-terms-unified-text' : 'edit-q-terms-textarea';
    const customDetailsTextareaId = mode === 'create' ? 'quote-custom-details-text' : 'edit-q-custom-details-textarea';

    modal.innerHTML = \`
        <!-- Top Sticky Header Bar -->
        <div class="uq-topbar">
            <div style="display: flex; align-items: center; gap: 1rem;">
                <button type="button" class="compact-back-btn" onclick="window.closeEditQuotationModal()" title="Back to Quotations" style="margin-bottom: 0 !important;">
                    <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back
                </button>
                <div style="display: flex; align-items: center; gap: 0.65rem;">
                    <div style="width: 34px; height: 34px; border-radius: 8px; background: rgba(59, 130, 246, 0.14); border: 1px solid rgba(59, 130, 246, 0.35); display: flex; align-items: center; justify-content: center; color: var(--uq-accent);">
                        <i data-lucide="file-text" style="width: 18px; height: 18px;"></i>
                    </div>
                    <div style="display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap;">
                        <h2 style="margin: 0; font-size: 1.25rem; font-weight: 700; color: var(--uq-text);">\${modeTitle}</h2>
                        <span style="font-size: 0.72rem; padding: 2px 9px; border-radius: 9999px; background: rgba(59, 130, 246, 0.14); border: 1px solid rgba(59, 130, 246, 0.3); color: var(--uq-accent); font-weight: 600; font-family: monospace;">\${uqEsc(eq.id)}</span>
                        <span style="font-size: 0.68rem; padding: 2px 8px; border-radius: 9999px; background: rgba(99, 102, 241, 0.12); color: #818cf8; font-weight: 600;">Full-Screen Studio</span>
                    </div>
                </div>
            </div>

            <div style="display: flex; align-items: center; gap: 0.65rem;">
                <button type="button" class="btn btn-secondary" onclick="window.closeEditQuotationModal()" style="padding: 0.5rem 1.05rem; font-size: 0.84rem;">
                    Cancel
                </button>
                <button type="button" class="btn btn-secondary" onclick="window.saveUnifiedQuotation('Draft', false)" style="padding: 0.5rem 1.05rem; font-size: 0.84rem; display: inline-flex; align-items: center; gap: 5px;">
                    <i data-lucide="save" style="width: 14px; height: 14px;"></i> Save as Draft
                </button>
                <button type="button" class="btn btn-secondary" onclick="window.saveUnifiedQuotation('Sent', true)" style="padding: 0.5rem 1.05rem; font-size: 0.84rem; border-color: rgba(59,130,246,0.4); color: var(--uq-accent); display: inline-flex; align-items: center; gap: 5px;">
                    <i data-lucide="printer" style="width: 14px; height: 14px;"></i> Save &amp; Print
                </button>
                <button type="button" class="btn btn-primary" onclick="window.saveUnifiedQuotation('Sent', false)" style="padding: 0.5rem 1.35rem; font-size: 0.85rem; font-weight: 600; background: #2563eb; border-color: #2563eb; color: #ffffff; display: inline-flex; align-items: center; gap: 5px;">
                    <i data-lucide="check" style="width: 15px; height: 15px;"></i> \${mode === 'create' ? 'Save Quote' : 'Save Changes'}
                </button>
            </div>
        </div>

        <!-- Scrollable Full-Screen Form Body -->
        <div class="uq-scroll-body">
            <form autocomplete="off" id="unified-quotation-form" onsubmit="event.preventDefault(); window.saveUnifiedQuotation('Sent', false);" class="uq-inner-wrap">

                <!-- 1. CUSTOMER SECTION (Reference Top Tinted Band) -->
                <div class="uq-customer-band">
                    <div class="uq-field-row" style="margin-bottom: 0;">
                        <label class="uq-field-label uq-req">Customer Name*</label>
                        <div style="flex: 1; max-width: 560px; position: relative; z-index: 60;">
                            \${window.UniversalCustomerSearch ? window.UniversalCustomerSearch.renderHTML({
                                id: 'uq-customer-search',
                                inputId: 'uq-customer-input',
                                label: '',
                                value: eq.customer || '',
                                placeholder: 'Select or add a customer',
                                infoTooltip: ''
                            }) : \`
                                <input autocomplete="new-password" type="text" id="uq-customer-input" class="uq-field-input" value="\${uqEsc(eq.customer)}" placeholder="Select or add a customer" oninput="window.uqUpdateField('customer', this.value)">
                            \`}
                        </div>
                    </div>

                    <!-- Side-by-Side BILLING ADDRESS & SHIPPING ADDRESS -->
                    <div id="uq-address-blocks-wrap" class="uq-address-grid">
                        \${window.uqRenderAddressBlocksHtml()}
                    </div>
                </div>

                <!-- 2. QUOTE METADATA SECTION -->
                <div class="uq-meta-section">
                    <!-- Group 1: Quote#*, Reference#, Quote Date* & Expiry Date -->
                    <div class="uq-field-row">
                        <label class="uq-field-label uq-req" for="uq-quote-number">Quote#*</label>
                        <div style="position: relative; width: 100%; max-width: 340px;">
                            <input autocomplete="new-password" type="text" id="uq-quote-number" class="uq-field-input" value="\${uqEsc(eq.id)}" oninput="window.uqUpdateField('id', this.value)" style="padding-right: 36px; font-weight: 600;">
                            <button type="button" onclick="window.uqRegenerateQuoteNumber()" title="Auto-generate next Quote#" style="position: absolute; right: 8px; top: 50%; transform: translateY(-50%); background: transparent; border: none; color: var(--uq-accent); cursor: pointer; padding: 3px; display: inline-flex; align-items: center;">
                                <i data-lucide="settings" style="width: 15px; height: 15px;"></i>
                            </button>
                        </div>
                    </div>

                    <div class="uq-field-row">
                        <label class="uq-field-label" for="uq-reference-no">Reference#</label>
                        <div style="width: 100%; max-width: 340px;">
                            <input autocomplete="new-password" type="text" id="uq-reference-no" class="uq-field-input" value="\${uqEsc(eq.refNo)}" oninput="window.uqUpdateField('refNo', this.value)" placeholder="">
                        </div>
                    </div>

                    <div class="uq-field-row" style="gap: 1.25rem;">
                        <label class="uq-field-label uq-req" for="uq-quote-date">Quote Date*</label>
                        <div style="width: 100%; max-width: 340px;">
                            <input autocomplete="new-password" type="date" id="uq-quote-date" class="uq-field-input" value="\${uqEsc(eq.date)}" onchange="window.uqUpdateField('date', this.value)">
                        </div>
                        <label class="uq-field-label" for="uq-expiry-date" style="width: auto; margin-left: 1.25rem; min-width: 95px;">Expiry Date</label>
                        <div style="width: 100%; max-width: 320px;">
                            <input autocomplete="new-password" type="date" id="uq-expiry-date" class="uq-field-input" value="\${uqEsc(eq.dueDate)}" onchange="window.uqUpdateField('dueDate', this.value)" placeholder="dd MMM yyyy">
                        </div>
                    </div>

                    <div class="uq-divider"></div>

                    <!-- Group 2: Salesperson & Project Name -->
                    <div class="uq-field-row">
                        <label class="uq-field-label" for="uq-salesperson">Salesperson</label>
                        <div style="width: 100%; max-width: 340px;">
                            <select id="uq-salesperson" class="uq-field-input" onchange="window.uqHandleSalespersonChange(this)">
                                <option value="">Select or Add Salesperson</option>
                                \${salespersons.map(sp => \`<option value="\${uqEsc(sp)}" \${eq.salesperson === sp ? 'selected' : ''}>\${uqEsc(sp)}</option>\`).join('')}
                                <option value="__ADD_NEW__">+ Add Custom Salesperson...</option>
                            </select>
                        </div>
                    </div>

                    <div class="uq-field-row">
                        <label class="uq-field-label" for="uq-project-name">Project Name</label>
                        <div style="width: 100%; max-width: 340px;">
                            <input autocomplete="new-password" type="text" id="uq-project-name" class="uq-field-input" value="\${uqEsc(eq.projectName)}" oninput="window.uqUpdateField('projectName', this.value)" placeholder="Select a project">
                        </div>
                    </div>

                    <div class="uq-divider"></div>

                    <!-- Group 3: Subject -->
                    <div class="uq-field-row" style="align-items: flex-start;">
                        <label class="uq-field-label" for="uq-subject" style="padding-top: 0.5rem;">
                            Subject
                            <span title="Brief description of what this quotation covers" style="display: inline-flex; color: var(--uq-muted); cursor: help;">
                                <i data-lucide="info" style="width: 14px; height: 14px;"></i>
                            </span>
                        </label>
                        <div style="flex: 1; max-width: 560px;">
                            <textarea autocomplete="new-password" id="uq-subject" rows="2" class="uq-field-input" oninput="window.uqUpdateField('subject', this.value)" placeholder="Let your customer know what this Quote is for" style="resize: vertical; min-height: 44px;">\${uqEsc(eq.subject)}</textarea>
                        </div>
                    </div>
                </div>

                <!-- 3. ITEM DETAILS TABLE WITH LEFT-SIDE PICTURE THUMBNAIL -->
                <div class="uq-items-wrap">
                    <div style="overflow: visible;">
                        <table class="uq-items-table">
                            <thead>
                                <tr>
                                    <th style="width: 28px; padding: 0.65rem 4px;"></th>
                                    <th style="text-align: left;">ITEM DETAILS</th>
                                    <th style="width: 115px; text-align: right;">QUANTITY</th>
                                    <th style="width: 130px; text-align: right;">RATE</th>
                                    <th style="width: 165px; text-align: left;">TAX</th>
                                    <th style="width: 130px; text-align: right;">AMOUNT</th>
                                    <th style="width: 68px; text-align: center;"></th>
                                </tr>
                            </thead>
                            <tbody id="uq-items-tbody">
                                \${window.uqRenderItemRowsHtml()}
                            </tbody>
                        </table>
                    </div>

                    <div style="margin-top: 0.9rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.75rem;">
                        <button type="button" class="uq-add-line-btn" onclick="window.uqAddItemRow()">
                            <i data-lucide="plus-circle" style="width: 15px; height: 15px; color: var(--uq-accent);"></i>
                            <span>Add another line</span>
                        </button>
                    </div>
                </div>

                <!-- 4. CUSTOMER NOTES (LEFT) & TOTALS SUMMARY BOX (RIGHT) -->
                <div class="uq-summary-split">
                    <!-- Left: Customer Notes + Mandatory Custom Details -->
                    <div style="display: flex; flex-direction: column; gap: 1.25rem; margin-top: 1.25rem;">
                        <div>
                            <label for="uq-customer-notes" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--uq-text); margin-bottom: 0.45rem;">Customer Notes</label>
                            <textarea autocomplete="new-password" id="uq-customer-notes" rows="3" class="uq-field-input" oninput="window.uqUpdateField('customerNotes', this.value)" placeholder="Looking forward for your business." style="resize: vertical; min-height: 76px;">\${uqEsc(eq.customerNotes)}</textarea>
                        </div>

                        <!-- Mandatory Custom Details (Materials Used) synced with Settings Template -->
                        <div style="border: 1px solid var(--uq-border); border-radius: 8px; padding: 0.85rem 1rem; background: var(--uq-band-bg);">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.45rem;">
                                <label for="\${customDetailsTextareaId}" style="font-size: 0.8rem; font-weight: 600; color: var(--uq-text); display: inline-flex; align-items: center; gap: 6px;">
                                    <i data-lucide="layers" style="width: 14px; height: 14px; color: var(--uq-accent);"></i>
                                    Custom Details (Materials Used)
                                    <span style="color: var(--uq-required); font-size: 0.72rem; font-weight: 700;">*Mandatory</span>
                                </label>
                                <button type="button" onclick="window.uqSyncCustomDetailsFromTemplate()" style="background: transparent; border: none; color: var(--uq-accent); font-size: 0.74rem; font-weight: 600; cursor: pointer;">Reset from Settings</button>
                            </div>
                            <textarea autocomplete="new-password" id="\${customDetailsTextareaId}" rows="2" class="uq-field-input" oninput="window.uqUpdateField('customDetails', this.value)" placeholder="Frame, Pipe, Panel, Hinges, Paint, Lock specifications..." style="font-size: 0.81rem; resize: vertical;">\${uqEsc(eq.customDetails || '')}</textarea>
                        </div>
                    </div>

                    <!-- Right: Totals Summary Card (Reference Screenshot) -->
                    <div class="uq-totals-box">
                        <!-- Sub Total -->
                        <div class="uq-total-row">
                            <span style="font-weight: 600; color: var(--uq-text);">Sub Total</span>
                            <span></span>
                            <span id="uq-subtotal" style="text-align: right; font-weight: 600; font-family: monospace; font-size: 0.92rem;">\${totals.subTotal.toFixed(2)}</span>
                        </div>

                        <!-- Discount (%) -->
                        <div class="uq-total-row">
                            <span style="color: var(--uq-text);">Discount</span>
                            <div style="display: flex; align-items: center; gap: 6px;">
                                <input autocomplete="new-password" type="number" id="uq-discount-pct" min="0" max="100" step="any" class="uq-field-input" value="\${eq.discountValue || 0}" oninput="window.uqUpdateSummaryField('discountValue', this.value)" style="width: 90px; text-align: right; padding: 0.4rem 0.6rem;">
                                <span style="font-weight: 600; color: var(--uq-muted);">%</span>
                            </div>
                            <span id="uq-discount-amt" style="text-align: right; font-family: monospace; color: var(--uq-muted);">\${totals.discountAmt > 0 ? '-' + totals.discountAmt.toFixed(2) : '0.00'}</span>
                        </div>

                        <!-- Line Tax Summary (shown live when item taxes > 0) -->
                        <div id="uq-tax-summary-row" class="uq-total-row" style="display: \${totals.totalItemTax > 0 ? 'grid' : 'none'};">
                            <span style="color: var(--uq-muted);">GST / Item Tax</span>
                            <span></span>
                            <span id="uq-tax-amt" style="text-align: right; font-family: monospace; color: var(--uq-muted);">\${totals.totalItemTax.toFixed(2)}</span>
                        </div>

                        <!-- Shipping Charges + Apply Tax on Shipping Charge -->
                        <div class="uq-total-row" style="align-items: start;">
                            <div style="display: flex; flex-direction: column; gap: 3px; padding-top: 4px;">
                                <span style="color: var(--uq-text);">Shipping Charges</span>
                                <button type="button" id="uq-shipping-tax-toggle" onclick="window.uqToggleShippingTax()" style="background: transparent; border: none; padding: 0; text-align: left; font-size: 0.75rem; font-weight: 600; color: var(--uq-accent); cursor: pointer; line-height: 1.3;">
                                    \${eq.applyShippingTax ? '✓ Tax Applied on Shipping (' + (eq.shippingTaxRate || 18) + '%)' : 'Apply Tax on Shipping Charge'}
                                </button>
                                <div id="uq-shipping-tax-rate-wrap" style="display: \${eq.applyShippingTax ? 'flex' : 'none'}; align-items: center; gap: 4px; margin-top: 3px;">
                                    <select id="uq-shipping-tax-rate" class="uq-field-input" onchange="window.uqUpdateSummaryField('shippingTaxRate', this.value)" style="padding: 2px 6px; font-size: 0.74rem; width: 92px;">
                                        <option value="5" \${Number(eq.shippingTaxRate) === 5 ? 'selected' : ''}>GST 5%</option>
                                        <option value="12" \${Number(eq.shippingTaxRate) === 12 ? 'selected' : ''}>GST 12%</option>
                                        <option value="18" \${Number(eq.shippingTaxRate || 18) === 18 ? 'selected' : ''}>GST 18%</option>
                                        <option value="28" \${Number(eq.shippingTaxRate) === 28 ? 'selected' : ''}>GST 28%</option>
                                    </select>
                                </div>
                            </div>
                            <div style="display: flex; align-items: center; gap: 6px;">
                                <input autocomplete="new-password" type="number" id="uq-shipping-input" min="0" step="any" class="uq-field-input" value="\${eq.shippingCharges || ''}" placeholder="0.00" oninput="window.uqUpdateSummaryField('shippingCharges', this.value)" style="width: 112px; text-align: right; padding: 0.4rem 0.6rem;">
                                <span title="Freight, transport, or delivery handling charges" style="color: var(--uq-muted); display: inline-flex; cursor: help;">
                                    <i data-lucide="help-circle" style="width: 14px; height: 14px;"></i>
                                </span>
                            </div>
                            <div style="text-align: right; font-family: monospace; padding-top: 6px;">
                                <div id="uq-shipping-amt" style="color: var(--uq-muted);">\${totals.shipping.toFixed(2)}</div>
                                <div id="uq-shipping-tax-amt" style="font-size: 0.72rem; color: var(--uq-accent); display: \${eq.applyShippingTax && totals.shippingTaxAmt > 0 ? 'block' : 'none'};">+\${totals.shippingTaxAmt.toFixed(2)} tax</div>
                            </div>
                        </div>

                        <!-- Adjustment (Editable dashed label + numeric value) -->
                        <div class="uq-total-row">
                            <div>
                                <input autocomplete="new-password" type="text" id="uq-adjustment-label" class="uq-dashed-label-input" value="\${uqEsc(eq.adjustmentLabel || 'Adjustment')}" oninput="window.uqUpdateField('adjustmentLabel', this.value)" placeholder="Adjustment">
                            </div>
                            <div style="display: flex; align-items: center; gap: 6px;">
                                <input autocomplete="new-password" type="number" id="uq-adjustment-input" step="any" class="uq-field-input" value="\${eq.adjustment || ''}" placeholder="0.00" oninput="window.uqUpdateSummaryField('adjustment', this.value)" style="width: 112px; text-align: right; padding: 0.4rem 0.6rem;">
                                <span title="Add positive or negative round-off / custom adjustment" style="color: var(--uq-muted); display: inline-flex; cursor: help;">
                                    <i data-lucide="help-circle" style="width: 14px; height: 14px;"></i>
                                </span>
                            </div>
                            <span id="uq-adjustment-amt" style="text-align: right; font-family: monospace; color: var(--uq-muted);">\${totals.adjustment.toFixed(2)}</span>
                        </div>

                        <!-- Bold Grand Total -->
                        <div class="uq-total-row uq-grand">
                            <span>Total ( \${currency} )</span>
                            <span></span>
                            <span id="uq-grand-total" style="text-align: right; font-family: monospace;">\${totals.grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>
                    </div>
                </div>

                <!-- 5. BOTTOM ROW: SINGLE-COLUMN TERMS & CONDITIONS (LEFT) + ATTACH FILE(S) TO QUOTE (RIGHT) -->
                <div class="uq-bottom-band">
                    <div>
                        <label for="\${termsTextareaId}" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--uq-text); margin-bottom: 0.5rem;">Terms &amp; Conditions</label>
                        <textarea autocomplete="new-password" id="\${termsTextareaId}" rows="4" class="uq-field-input" oninput="window.uqUpdateTermsText(this.value)" placeholder="Enter the terms and conditions of your business to be displayed in your transaction" style="resize: vertical; min-height: 92px; line-height: 1.55;">\${uqEsc((eq.termsRows || []).join('\\n'))}</textarea>
                    </div>

                    <div class="uq-attach-col">
                        <label style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--uq-text); margin-bottom: 0.6rem;">Attach File(s) to Quote</label>
                        <input type="file" id="uq-file-upload-input" multiple style="display: none;" onchange="window.uqHandleFileAttachments(this)">
                        <button type="button" class="uq-upload-btn" onclick="document.getElementById('uq-file-upload-input').click()">
                            <i data-lucide="upload" style="width: 15px; height: 15px;"></i>
                            <span>Upload File</span>
                            <i data-lucide="chevron-down" style="width: 13px; height: 13px; opacity: 0.7; margin-left: 2px;"></i>
                        </button>
                        <p style="margin: 0.55rem 0 0; font-size: 0.75rem; color: var(--uq-muted);">You can upload a maximum of 5 files, 5MB each</p>

                        <div id="uq-attachments-list" style="display: flex; flex-direction: column; gap: 6px; margin-top: 0.75rem;">
                            \${window.uqRenderAttachmentsListHtml()}
                        </div>
                    </div>
                </div>

                <!-- Hidden input for per-row item picture uploads -->
                <input type="file" id="uq-row-image-upload" accept="image/*" style="display: none;" onchange="window.uqHandleRowImageSelected(this)">
            </form>
        </div>
    \`;

    setTimeout(() => {
        if (window.lucide) window.lucide.createIcons();
        if (window.suppressBrowserAutofill) window.suppressBrowserAutofill(modal);
        if (window.UniversalCustomerSearch) {
            window.UniversalCustomerSearch.register('uq-customer-search', {
                onSelect: (cust) => {
                    window.uqSelectCustomerObj(cust);
                },
                onClear: () => {
                    if (window._editingQuote) {
                        window._editingQuote.customer = '';
                        window._editingQuote.customerId = '';
                    }
                }
            });
            const inp = document.getElementById('uq-customer-input');
            if (inp) {
                inp.addEventListener('input', () => {
                    if (window._editingQuote) window._editingQuote.customer = inp.value;
                });
            }
        }
        if (focusItemIndex !== null) {
            const el = document.getElementById(\`uq-item-name-\${focusItemIndex}\`);
            if (el) el.focus();
        }
    }, 0);
};

// Render side-by-side Billing & Shipping Address blocks with inline edit icons
window.uqRenderAddressBlocksHtml = () => {
    const eq = window._editingQuote;
    if (!eq) return '';

    const billingHtml = window._uqEditBilling ? \`
        <textarea autocomplete="new-password" id="uq-billing-textarea" rows="3" class="uq-field-input" style="font-size: 0.82rem; margin-top: 4px;">\${uqEsc(eq.billingAddress || '')}</textarea>
        <div style="display: flex; gap: 6px; margin-top: 6px;">
            <button type="button" class="btn btn-primary" onclick="window.uqSaveAddressEdit('billing')" style="padding: 3px 10px; font-size: 0.74rem;">Save</button>
            <button type="button" class="btn btn-secondary" onclick="window.uqToggleAddressEdit('billing', false)" style="padding: 3px 10px; font-size: 0.74rem;">Cancel</button>
        </div>
    \` : \`
        <div class="uq-address-text">\${eq.billingAddress ? uqEsc(eq.billingAddress) : '<span style="color: var(--uq-muted); font-style: italic;">No billing address set</span>'}</div>
    \`;

    const shippingHtml = window._uqEditShipping ? \`
        <textarea autocomplete="new-password" id="uq-shipping-textarea" rows="3" class="uq-field-input" style="font-size: 0.82rem; margin-top: 4px;">\${uqEsc(eq.shippingAddress || '')}</textarea>
        <div style="display: flex; gap: 6px; margin-top: 6px; flex-wrap: wrap;">
            <button type="button" class="btn btn-primary" onclick="window.uqSaveAddressEdit('shipping')" style="padding: 3px 10px; font-size: 0.74rem;">Save</button>
            <button type="button" class="btn btn-secondary" onclick="window.uqCopyBillingToShipping()" style="padding: 3px 8px; font-size: 0.72rem;">Same as Billing</button>
            <button type="button" class="btn btn-secondary" onclick="window.uqToggleAddressEdit('shipping', false)" style="padding: 3px 10px; font-size: 0.74rem;">Cancel</button>
        </div>
    \` : \`
        <div class="uq-address-text">\${eq.shippingAddress ? uqEsc(eq.shippingAddress) : '<span style="color: var(--uq-muted); font-style: italic;">No shipping address set</span>'}</div>
    \`;

    return \`
        <div>
            <div class="uq-address-title">
                <span>BILLING ADDRESS</span>
                <button type="button" class="uq-address-edit-btn" onclick="window.uqToggleAddressEdit('billing', true)" title="Edit Billing Address">
                    <i data-lucide="pencil" style="width: 12px; height: 12px;"></i>
                </button>
            </div>
            \${billingHtml}
        </div>
        <div>
            <div class="uq-address-title">
                <span>SHIPPING ADDRESS</span>
                <button type="button" class="uq-address-edit-btn" onclick="window.uqToggleAddressEdit('shipping', true)" title="Edit Shipping Address">
                    <i data-lucide="pencil" style="width: 12px; height: 12px;"></i>
                </button>
            </div>
            \${shippingHtml}
        </div>
    \`;
};

window.uqRefreshAddressBlocks = () => {
    const wrap = document.getElementById('uq-address-blocks-wrap');
    if (wrap) {
        wrap.innerHTML = window.uqRenderAddressBlocksHtml();
        if (window.lucide) window.lucide.createIcons();
        if (window.suppressBrowserAutofill) window.suppressBrowserAutofill(wrap);
    }
};

window.uqToggleAddressEdit = (which, editing) => {
    if (which === 'billing') window._uqEditBilling = editing;
    else window._uqEditShipping = editing;
    window.uqRefreshAddressBlocks();
};

window.uqSaveAddressEdit = (which) => {
    const eq = window._editingQuote;
    if (!eq) return;
    if (which === 'billing') {
        const val = document.getElementById('uq-billing-textarea')?.value?.trim() || '';
        eq.billingAddress = val;
        eq.customerAddress = val;
        if (!eq.shippingAddress) eq.shippingAddress = val;
        window._uqEditBilling = false;
    } else {
        const val = document.getElementById('uq-shipping-textarea')?.value?.trim() || '';
        eq.shippingAddress = val;
        window._uqEditShipping = false;
    }
    window.uqRefreshAddressBlocks();
};

window.uqCopyBillingToShipping = () => {
    const eq = window._editingQuote;
    if (!eq) return;
    const ta = document.getElementById('uq-shipping-textarea');
    if (ta) ta.value = eq.billingAddress || '';
};

window.uqSelectCustomerObj = (cust) => {
    const eq = window._editingQuote;
    if (!eq || !cust) return;
    eq.customer = cust.name || '';
    eq.customerId = cust.id || '';
    eq.customerPhone = cust.mobile || cust.phone || '';
    const formattedAddr = uqFormatCustomerAddress(cust.raw || cust);
    eq.billingAddress = formattedAddr;
    eq.shippingAddress = formattedAddr;
    eq.customerAddress = formattedAddr;
    window._uqEditBilling = false;
    window._uqEditShipping = false;
    window.uqRefreshAddressBlocks();
};

window.uqUpdateField = (field, val) => {
    if (!window._editingQuote) return;
    window._editingQuote[field] = val;
    if (field === 'subject') {
        window._editingQuote.description = val;
    }
};

window.uqUpdateTermsText = (val) => {
    if (!window._editingQuote) return;
    window._editingQuote.termsRows = String(val || '').split('\\n');
};

window.uqSyncCustomDetailsFromTemplate = () => {
    const eq = window._editingQuote;
    if (!eq) return;
    const fresh = window.getQuotationCustomDetailsText ? window.getQuotationCustomDetailsText({ ...eq, customDetails: '' }) : '';
    eq.customDetails = fresh;
    const ta = document.getElementById('quote-custom-details-text') || document.getElementById('edit-q-custom-details-textarea');
    if (ta) ta.value = fresh;
};

window.uqRegenerateQuoteNumber = () => {
    const store = window.Store || Store;
    const nextNo = store.generateNextQuotationNumber ? store.generateNextQuotationNumber(false) : ('QT-' + String((store.state.quotations || []).length + 1).padStart(6, '0'));
    if (window._editingQuote) window._editingQuote.id = nextNo;
    const inp = document.getElementById('uq-quote-number');
    if (inp) inp.value = nextNo;
};

window.uqHandleSalespersonChange = (sel) => {
    const eq = window._editingQuote;
    if (!eq) return;
    if (sel.value === '__ADD_NEW__') {
        const customName = prompt('Enter Salesperson Name:');
        if (customName && customName.trim()) {
            const clean = customName.trim();
            eq.salesperson = clean;
            const opt = document.createElement('option');
            opt.value = clean;
            opt.textContent = clean;
            opt.selected = true;
            sel.insertBefore(opt, sel.lastElementChild);
        } else {
            sel.value = eq.salesperson || '';
        }
    } else {
        eq.salesperson = sel.value;
    }
};

// Render ITEM DETAILS table rows with Left-Side Item Picture Thumbnail
window.uqRenderItemRowsHtml = () => {
    const eq = window._editingQuote;
    if (!eq || !eq.items) return '';

    return eq.items.map((it, idx) => {
        const lineAmt = (parseFloat(it.qty) || 0) * (parseFloat(it.rate) || 0);
        const lineTax = lineAmt * ((parseFloat(it.tax) || 0) / 100);
        const hasPicture = Boolean((it.image || it.imageUrl || it.thumbnail) || (it.drawingSvg && String(it.drawingSvg).includes('<svg')) || (it.width && it.height));

        return \`
            <tr draggable="true"
                ondragstart="window.uqOnRowDragStart(\${idx}, event)"
                ondragover="window.uqOnRowDragOver(event)"
                ondrop="window.uqOnRowDrop(\${idx}, event)"
                data-row-idx="\${idx}">
                <!-- Left Drag Handle -->
                <td style="padding: 0.65rem 4px; text-align: center; vertical-align: middle;">
                    <span class="uq-drag-handle" title="Drag to reorder row">
                        <i data-lucide="grip-vertical" style="width: 15px; height: 15px;"></i>
                    </span>
                </td>

                <!-- ITEM DETAILS with Left-Side Item Picture Thumbnail -->
                <td style="position: relative;">
                    <div style="display: flex; align-items: flex-start; gap: 11px;">
                        <div class="uq-item-thumb-box"
                             onclick="window.uqOnThumbClick(\${idx})"
                             title="\${hasPicture ? 'Click to preview or change item picture' : 'Click to upload item picture'}">
                            \${uqGetItemThumbnailHtml(it)}
                        </div>
                        <div style="flex: 1; min-width: 0; position: relative;">
                            <input autocomplete="new-password"
                                   type="text"
                                   id="uq-item-name-\${idx}"
                                   class="uq-cell-input"
                                   value="\${uqEsc(it.name || '')}"
                                   placeholder="Type or click to select an item."
                                   onfocus="window.uqOpenItemSuggest(\${idx}, this.value)"
                                   oninput="window.uqUpdateItemCell(\${idx}, 'name', this.value); window.uqOpenItemSuggest(\${idx}, this.value);"
                                   onblur="setTimeout(() => window.uqCloseItemSuggest(\${idx}), 180)"
                                   style="font-weight: 500;">
                            <div id="uq-item-suggest-\${idx}" style="display: none;"></div>
                            \${it.desc ? \`
                                <input autocomplete="new-password"
                                       type="text"
                                       class="uq-cell-input"
                                       value="\${uqEsc(it.desc)}"
                                       oninput="window.uqUpdateItemCell(\${idx}, 'desc', this.value)"
                                       placeholder="Item specification / description..."
                                       style="font-size: 0.76rem; color: var(--uq-muted); padding: 2px 0.55rem; margin-top: 2px;">
                            \` : ''}
                        </div>
                    </div>
                </td>

                <!-- QUANTITY -->
                <td>
                    <input autocomplete="new-password"
                           type="number"
                           step="any"
                           min="0"
                           class="uq-cell-input"
                           value="\${it.qty !== undefined && it.qty !== '' ? it.qty : 1}"
                           oninput="window.uqUpdateItemCell(\${idx}, 'qty', this.value)"
                           style="text-align: right; font-family: monospace;">
                </td>

                <!-- RATE -->
                <td>
                    <input autocomplete="new-password"
                           type="number"
                           step="any"
                           min="0"
                           class="uq-cell-input"
                           value="\${it.rate !== undefined && it.rate !== '' ? it.rate : 0}"
                           oninput="window.uqUpdateItemCell(\${idx}, 'rate', this.value)"
                           style="text-align: right; font-family: monospace;">
                </td>

                <!-- TAX -->
                <td>
                    <select class="uq-cell-input" onchange="window.uqUpdateItemCell(\${idx}, 'tax', this.value)" style="cursor: pointer;">
                        <option value="0" \${Number(it.tax || 0) === 0 ? 'selected' : ''}>Select a Tax</option>
                        <option value="5" \${Number(it.tax) === 5 ? 'selected' : ''}>GST 5%</option>
                        <option value="12" \${Number(it.tax) === 12 ? 'selected' : ''}>GST 12%</option>
                        <option value="18" \${Number(it.tax) === 18 ? 'selected' : ''}>GST 18%</option>
                        <option value="28" \${Number(it.tax) === 28 ? 'selected' : ''}>GST 28%</option>
                    </select>
                </td>

                <!-- AMOUNT -->
                <td style="text-align: right; padding-top: 0.95rem;">
                    <div id="uq-line-amt-\${idx}" style="font-weight: 700; font-family: monospace; font-size: 0.9rem; color: var(--uq-text);">\${lineAmt.toFixed(2)}</div>
                    <div id="uq-line-tax-\${idx}" style="font-size: 0.7rem; color: var(--uq-muted); font-family: monospace; display: \${lineTax > 0 ? 'block' : 'none'};">+\${lineTax.toFixed(2)} tax</div>
                </td>

                <!-- Duplicate & Delete Icons -->
                <td style="text-align: center; padding-top: 0.78rem; white-space: nowrap;">
                    <button type="button" class="uq-row-icon-btn" onclick="window.uqDuplicateItemRow(\${idx})" title="Duplicate line">
                        <i data-lucide="copy-plus" style="width: 15px; height: 15px; color: var(--uq-accent);"></i>
                    </button>
                    <button type="button" class="uq-row-icon-btn uq-del" onclick="window.uqRemoveItemRow(\${idx})" title="Delete line">
                        <i data-lucide="x-circle" style="width: 15px; height: 15px; color: #f87171;"></i>
                    </button>
                </td>
            </tr>
        \`;
    }).join('');
};

window.uqRefreshItemsTable = () => {
    const tbody = document.getElementById('uq-items-tbody');
    if (tbody) {
        tbody.innerHTML = window.uqRenderItemRowsHtml();
        if (window.lucide) window.lucide.createIcons();
        if (window.suppressBrowserAutofill) window.suppressBrowserAutofill(tbody);
    }
    window.uqRefreshSummaryDOM();
};

window.uqUpdateItemCell = (idx, field, val) => {
    const eq = window._editingQuote;
    if (!eq || !eq.items || !eq.items[idx]) return;
    const it = eq.items[idx];
    if (field === 'qty' || field === 'rate' || field === 'tax') {
        it[field] = parseFloat(val) || 0;
        if (field === 'rate') it.price = it.rate;
        if (field === 'qty') it.pieces = it.qty;
    } else {
        it[field] = val;
        if (field === 'name') it.modelTitle = val;
        if (field === 'desc') it.description = val;
    }

    const lineAmt = (parseFloat(it.qty) || 0) * (parseFloat(it.rate) || 0);
    const lineTax = lineAmt * ((parseFloat(it.tax) || 0) / 100);
    const amtEl = document.getElementById(\`uq-line-amt-\${idx}\`);
    const taxEl = document.getElementById(\`uq-line-tax-\${idx}\`);
    if (amtEl) amtEl.textContent = lineAmt.toFixed(2);
    if (taxEl) {
        taxEl.textContent = \`+\${lineTax.toFixed(2)} tax\`;
        taxEl.style.display = lineTax > 0 ? 'block' : 'none';
    }
    window.uqRefreshSummaryDOM();
};

window.uqOpenItemSuggest = (idx, query) => {
    const box = document.getElementById(\`uq-item-suggest-\${idx}\`);
    if (!box) return;
    const store = window.Store || Store;
    const allItems = uqGetCatalogItems(store);
    if (allItems.length === 0) {
        box.style.display = 'none';
        return;
    }
    const q = (query || '').toLowerCase().trim();
    const matches = allItems.filter(it => !q || it.name.toLowerCase().includes(q) || (it.desc && it.desc.toLowerCase().includes(q))).slice(0, 8);
    if (matches.length === 0) {
        box.style.display = 'none';
        return;
    }
    const currency = store.state?.settings?.preferences?.currency || '₹';
    box.className = 'uq-item-suggest-dropdown';
    box.style.display = 'block';
    box.innerHTML = matches.map((m, mIdx) => \`
        <button type="button" class="uq-item-suggest-opt" onmousedown="event.preventDefault(); window.uqPickCatalogItem(\${idx}, \${mIdx}, '\${uqEsc(q)}')">
            <span style="font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">\${uqEsc(m.name)}</span>
            <span style="font-family: monospace; color: var(--uq-muted); flex-shrink: 0;">\${currency}\${Number(m.rate || 0).toLocaleString('en-IN')}</span>
        </button>
    \`).join('');
};

window.uqCloseItemSuggest = (idx) => {
    const box = document.getElementById(\`uq-item-suggest-\${idx}\`);
    if (box) box.style.display = 'none';
};

window.uqPickCatalogItem = (idx, matchIdx, query) => {
    const store = window.Store || Store;
    const allItems = uqGetCatalogItems(store);
    const q = (query || '').toLowerCase().trim();
    const matches = allItems.filter(it => !q || it.name.toLowerCase().includes(q) || (it.desc && it.desc.toLowerCase().includes(q))).slice(0, 8);
    const chosen = matches[matchIdx];
    const eq = window._editingQuote;
    if (!chosen || !eq || !eq.items[idx]) return;

    const it = eq.items[idx];
    it.name = chosen.name;
    it.modelTitle = chosen.name;
    if (chosen.desc && !it.desc) it.desc = chosen.desc;
    it.rate = chosen.rate;
    it.price = chosen.rate;
    if (chosen.tax) it.tax = chosen.tax;
    if (chosen.image && !it.image) it.image = chosen.image;

    window.uqCloseItemSuggest(idx);
    window.uqRefreshItemsTable();
};

window.uqAddItemRow = () => {
    const eq = window._editingQuote;
    if (!eq) return;
    eq.items.push({
        id: Date.now() + Math.floor(Math.random() * 1000),
        name: '',
        desc: '',
        description: '',
        qty: 1,
        rate: 0,
        price: 0,
        tax: 0,
        total: 0,
        image: '',
        drawingSvg: ''
    });
    window.uqRefreshItemsTable();
    setTimeout(() => {
        const inp = document.getElementById(\`uq-item-name-\${eq.items.length - 1}\`);
        if (inp) inp.focus();
    }, 20);
};

window.uqDuplicateItemRow = (idx) => {
    const eq = window._editingQuote;
    if (!eq || !eq.items[idx]) return;
    const copy = JSON.parse(JSON.stringify(eq.items[idx]));
    copy.id = Date.now() + Math.floor(Math.random() * 1000);
    eq.items.splice(idx + 1, 0, copy);
    window.uqRefreshItemsTable();
};

window.uqRemoveItemRow = (idx) => {
    const eq = window._editingQuote;
    if (!eq || !eq.items) return;
    if (eq.items.length <= 1) {
        eq.items[0] = { id: Date.now(), name: '', desc: '', description: '', qty: 1, rate: 0, price: 0, tax: 0, total: 0, image: '', drawingSvg: '' };
    } else {
        eq.items.splice(idx, 1);
    }
    window.uqRefreshItemsTable();
};

// Drag & Drop Row Reordering
window.uqOnRowDragStart = (idx, ev) => {
    window._uqDragIndex = idx;
    if (ev && ev.dataTransfer) ev.dataTransfer.effectAllowed = 'move';
};
window.uqOnRowDragOver = (ev) => {
    if (ev && ev.preventDefault) ev.preventDefault();
};
window.uqOnRowDrop = (targetIdx, ev) => {
    if (ev && ev.preventDefault) ev.preventDefault();
    const fromIdx = window._uqDragIndex;
    window._uqDragIndex = null;
    const eq = window._editingQuote;
    if (fromIdx === null || fromIdx === undefined || fromIdx === targetIdx || !eq || !eq.items) return;
    const [moved] = eq.items.splice(fromIdx, 1);
    eq.items.splice(targetIdx, 0, moved);
    window.uqRefreshItemsTable();
};

// Item Picture Thumbnail Click: Upload or Preview/Replace Modal
window._uqActiveImageRowIdx = null;
window.uqOnThumbClick = (idx) => {
    const eq = window._editingQuote;
    if (!eq || !eq.items[idx]) return;
    const it = eq.items[idx];
    window._uqActiveImageRowIdx = idx;

    const hasPic = Boolean((it.image || it.imageUrl || it.thumbnail) || (it.drawingSvg && String(it.drawingSvg).includes('<svg')));
    if (!hasPic) {
        const fileInput = document.getElementById('uq-row-image-upload');
        if (fileInput) {
            fileInput.value = '';
            fileInput.click();
        }
        return;
    }

    // Open crisp Item Picture Preview & Replace modal
    const existing = document.getElementById('uq-thumb-preview-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'uq-thumb-preview-modal';
    modal.style.cssText = 'position: fixed; inset: 0; background: rgba(0,0,0,0.75); backdrop-filter: blur(4px); z-index: 100080; display: flex; align-items: center; justify-content: center; padding: 1.5rem;';
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    modal.innerHTML = \`
        <div class="glass-panel" style="background: var(--color-bg-card, #0f172a); border: 1px solid var(--glass-border); border-radius: 12px; width: 100%; max-width: 480px; padding: 1.5rem; box-shadow: 0 24px 50px rgba(0,0,0,0.6);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <h4 style="margin: 0; font-size: 1rem; font-weight: 700; color: var(--color-text-heading);">\${uqEsc(it.name || 'Item Picture')}</h4>
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('uq-thumb-preview-modal').remove()" style="padding: 3px 8px;">✕</button>
            </div>
            <div style="width: 100%; height: 280px; background: #ffffff; border-radius: 8px; border: 1px solid var(--glass-border); display: flex; align-items: center; justify-content: center; padding: 12px; overflow: hidden; margin-bottom: 1rem;">
                \${uqGetItemThumbnailHtml(it)}
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.75rem;">
                \${it.image ? \`<button type="button" class="btn btn-secondary" onclick="window.uqClearRowImage(\${idx}); document.getElementById('uq-thumb-preview-modal').remove();" style="color: #ef4444;">Remove Uploaded Photo</button>\` : '<span></span>'}
                <div style="display: flex; gap: 0.5rem;">
                    <button type="button" class="btn btn-primary" onclick="document.getElementById('uq-thumb-preview-modal').remove(); const fi = document.getElementById('uq-row-image-upload'); if(fi){fi.value=''; fi.click();}">Upload / Replace Image</button>
                </div>
            </div>
        </div>
    \`;
    document.body.appendChild(modal);
};

window.uqHandleRowImageSelected = (input) => {
    const file = input && input.files && input.files[0];
    const idx = window._uqActiveImageRowIdx;
    const eq = window._editingQuote;
    if (!file || idx === null || !eq || !eq.items[idx]) return;
    if (file.size > 5 * 1024 * 1024) {
        alert('Image must be 5MB or smaller.');
        return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
        eq.items[idx].image = ev.target.result;
        window.uqRefreshItemsTable();
    };
    reader.readAsDataURL(file);
};

window.uqClearRowImage = (idx) => {
    const eq = window._editingQuote;
    if (!eq || !eq.items[idx]) return;
    eq.items[idx].image = '';
    eq.items[idx].imageUrl = '';
    eq.items[idx].thumbnail = '';
    window.uqRefreshItemsTable();
};

// Totals Summary Live Updates
window.uqUpdateSummaryField = (field, val) => {
    const eq = window._editingQuote;
    if (!eq) return;
    eq[field] = parseFloat(val) || 0;
    if (field === 'shippingCharges') eq.transport = eq.shippingCharges;
    window.uqRefreshSummaryDOM();
};

window.uqToggleShippingTax = () => {
    const eq = window._editingQuote;
    if (!eq) return;
    eq.applyShippingTax = !eq.applyShippingTax;
    const toggleBtn = document.getElementById('uq-shipping-tax-toggle');
    const rateWrap = document.getElementById('uq-shipping-tax-rate-wrap');
    if (toggleBtn) {
        toggleBtn.textContent = eq.applyShippingTax
            ? \`✓ Tax Applied on Shipping (\${eq.shippingTaxRate || 18}%)\`
            : 'Apply Tax on Shipping Charge';
    }
    if (rateWrap) {
        rateWrap.style.display = eq.applyShippingTax ? 'flex' : 'none';
    }
    window.uqRefreshSummaryDOM();
};

window.uqRefreshSummaryDOM = () => {
    const eq = window._editingQuote;
    if (!eq) return;
    const t = uqComputeTotals(eq);

    const subEl = document.getElementById('uq-subtotal');
    const discEl = document.getElementById('uq-discount-amt');
    const taxRow = document.getElementById('uq-tax-summary-row');
    const taxEl = document.getElementById('uq-tax-amt');
    const shipEl = document.getElementById('uq-shipping-amt');
    const shipTaxEl = document.getElementById('uq-shipping-tax-amt');
    const adjEl = document.getElementById('uq-adjustment-amt');
    const grandEl = document.getElementById('uq-grand-total');
    const toggleBtn = document.getElementById('uq-shipping-tax-toggle');

    if (subEl) subEl.textContent = t.subTotal.toFixed(2);
    if (discEl) discEl.textContent = t.discountAmt > 0 ? \`-\${t.discountAmt.toFixed(2)}\` : '0.00';
    if (taxRow) taxRow.style.display = t.totalItemTax > 0 ? 'grid' : 'none';
    if (taxEl) taxEl.textContent = t.totalItemTax.toFixed(2);
    if (shipEl) shipEl.textContent = t.shipping.toFixed(2);
    if (shipTaxEl) {
        shipTaxEl.textContent = \`+\${t.shippingTaxAmt.toFixed(2)} tax\`;
        shipTaxEl.style.display = eq.applyShippingTax && t.shippingTaxAmt > 0 ? 'block' : 'none';
    }
    if (toggleBtn && eq.applyShippingTax) {
        toggleBtn.textContent = \`✓ Tax Applied on Shipping (\${eq.shippingTaxRate || 18}%)\`;
    }
    if (adjEl) adjEl.textContent = t.adjustment.toFixed(2);
    if (grandEl) grandEl.textContent = t.grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

// Attachments Handling (Max 5 files, 5MB each)
window.uqRenderAttachmentsListHtml = () => {
    const eq = window._editingQuote;
    const files = (eq && eq.attachments) || [];
    if (files.length === 0) return '';
    return files.map((f, i) => \`
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 5px 10px; border-radius: 6px; background: var(--uq-input-bg); border: 1px solid var(--uq-border); font-size: 0.78rem;">
            <div style="display: flex; align-items: center; gap: 6px; min-width: 0;">
                <i data-lucide="paperclip" style="width: 13px; height: 13px; color: var(--uq-accent); flex-shrink: 0;"></i>
                <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--uq-text);">\${uqEsc(f.name || 'Attachment')}</span>
                <span style="color: var(--uq-muted); font-size: 0.7rem; flex-shrink: 0;">\${f.size ? Math.max(1, Math.round(f.size / 1024)) + ' KB' : ''}</span>
            </div>
            <button type="button" onclick="window.uqRemoveAttachment(\${i})" style="background: transparent; border: none; color: #ef4444; cursor: pointer; font-weight: 700; padding: 0 4px;">×</button>
        </div>
    \`).join('');
};

window.uqHandleFileAttachments = (input) => {
    const eq = window._editingQuote;
    if (!eq || !input || !input.files) return;
    if (!eq.attachments) eq.attachments = [];

    const selected = Array.from(input.files);
    for (const file of selected) {
        if (eq.attachments.length >= 5) {
            alert('You can upload a maximum of 5 files.');
            break;
        }
        if (file.size > 5 * 1024 * 1024) {
            alert(\`"\${file.name}" exceeds the 5MB limit.\`);
            continue;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
            eq.attachments.push({
                name: file.name,
                size: file.size,
                type: file.type,
                dataUrl: ev.target.result,
                uploadedAt: new Date().toISOString()
            });
            const listEl = document.getElementById('uq-attachments-list');
            if (listEl) {
                listEl.innerHTML = window.uqRenderAttachmentsListHtml();
                if (window.lucide) window.lucide.createIcons();
            }
        };
        reader.readAsDataURL(file);
    }
    input.value = '';
};

window.uqRemoveAttachment = (idx) => {
    const eq = window._editingQuote;
    if (!eq || !eq.attachments) return;
    eq.attachments.splice(idx, 1);
    const listEl = document.getElementById('uq-attachments-list');
    if (listEl) {
        listEl.innerHTML = window.uqRenderAttachmentsListHtml();
        if (window.lucide) window.lucide.createIcons();
    }
};

// Save Unified Quotation (handles Create, Edit, and Clone uniformly!)
window.saveUnifiedQuotation = (statusOverride = null, andPrint = false) => {
    const eq = window._editingQuote;
    if (!eq) return;

    const custInput = document.getElementById('uq-customer-input');
    if (custInput && custInput.value.trim()) {
        eq.customer = custInput.value.trim();
    }

    if (!eq.customer || !eq.customer.trim()) {
        alert('Please select or enter a Customer Name.');
        if (custInput) custInput.focus();
        return;
    }

    const validItems = (eq.items || []).filter(it => (it.name && it.name.trim()) || (parseFloat(it.rate) > 0));
    if (validItems.length === 0) {
        alert('Please add at least one item in ITEM DETAILS.');
        return;
    }

    const store = window.Store || Store;
    if (!store.state.quotations) store.state.quotations = [];
    const qList = store.state.quotations;
    const mode = window._unifiedQuoteMode || 'edit';

    // Recompute final totals
    eq.items = validItems.map(it => ({
        ...it,
        qty: parseFloat(it.qty) || 1,
        pieces: parseFloat(it.qty) || 1,
        rate: parseFloat(it.rate) || 0,
        price: parseFloat(it.rate) || 0,
        tax: parseFloat(it.tax) || 0,
        modelTitle: it.name
    }));
    uqComputeTotals(eq);

    // Clean terms rows
    eq.termsRows = (eq.termsRows || []).map(t => String(t).trim()).filter(Boolean);
    eq.customerAddress = eq.billingAddress || eq.customerAddress || '';
    eq.description = eq.subject || eq.description || \`Quotation for \${eq.customer}\`;
    eq.salesPerson = { name: eq.salesperson || (store.state.user && store.state.user.name) || 'Admin', contact: '' };
    eq.validity = eq.dueDate || eq.validity || '30 Days';
    eq.transport = eq.shippingCharges || 0;
    if (statusOverride) {
        eq.status = statusOverride;
    } else if (!eq.status) {
        eq.status = 'Draft';
    }

    // Ensure customer exists in global Customers directory
    if (typeof store.addCustomer === 'function') {
        store.addCustomer({
            id: eq.customerId || undefined,
            name: eq.customer,
            mobile: eq.customerPhone || '',
            address: eq.billingAddress || ''
        });
    }

    let savedQuote = null;

    if (mode === 'create') {
        const cleanId = (eq.id || '').trim() || (store.generateNextQuotationNumber ? store.generateNextQuotationNumber(true) : ('QT-' + Date.now().toString().slice(-6)));
        eq.id = cleanId;
        if (store.generateNextQuotationNumber && eq.id === store.generateNextQuotationNumber(false)) {
            store.generateNextQuotationNumber(true);
        }
        delete eq._originalId;
        savedQuote = JSON.parse(JSON.stringify(eq));
        qList.unshift(savedQuote);
    } else {
        const origId = eq._originalId || eq.id;
        const idx = qList.findIndex(q => q.id === origId);
        const newId = (eq.id || origId).trim();
        if (newId !== origId && qList.some(q => q.id === newId)) {
            alert(\`Quotation number "\${newId}" already exists. Please choose a unique Quote#.\`);
            return;
        }
        eq.id = newId;
        delete eq._originalId;
        if (idx !== -1) {
            qList[idx] = { ...qList[idx], ...JSON.parse(JSON.stringify(eq)) };
            savedQuote = qList[idx];
        } else {
            savedQuote = JSON.parse(JSON.stringify(eq));
            qList.unshift(savedQuote);
        }
    }

    store.saveState();
    store.notify();
    window.closeEditQuotationModal();

    if (andPrint && savedQuote && typeof window.openPrintQuotationModal === 'function') {
        window.openPrintQuotationModal(savedQuote);
    } else {
        const printModal = document.getElementById('quote-print-modal');
        if (printModal && savedQuote) {
            printModal.remove();
            window.openPrintQuotationModal(savedQuote);
        }
        if (window.showStudioToast) {
            window.showStudioToast(\`Quotation \${savedQuote.id} saved successfully!\`);
        }
    }
};

// Standardized Entry Points for Edit & Legacy Compatibility
window.openEditQuotationModal = (quoteId, focusItemIndex = null) => {
    const store = window.Store || Store;
    const quote = (store.state.quotations || []).find(q => q.id === quoteId);
    if (!quote) return alert('Quotation not found: ' + quoteId);

    const mode = window._nextQuoteEditorMode || 'edit';
    window._nextQuoteEditorMode = null;
    window.openUnifiedQuoteEditor(mode, quote, focusItemIndex);
};

window.closeEditQuotationModal = () => {
    const m = document.getElementById('edit-quotation-modal');
    if (m) m.remove();
    window._editingQuote = null;
    window._nextQuoteEditorMode = null;
};

window.saveEditedQuotation = () => window.saveUnifiedQuotation(null, false);
window.addEditQuoteItem = () => window.uqAddItemRow();
window.addEditQuoteBlankItem = () => window.uqAddItemRow();
window.removeEditQuoteItem = (idx) => window.uqRemoveItemRow(idx);
window.updateEditQuoteItemField = (idx, field, val) => window.uqUpdateItemCell(idx, field, val);
window.updateEditQuoteMeta = (field, val) => window.uqUpdateField(field, val);
window.recalcEditQuoteTotals = () => window.uqRefreshSummaryDOM();
window.recalculateEditQuoteTotals = () => window.uqRefreshSummaryDOM();

`;

src = src.slice(0, editStartIdx) + unifiedEditorEngine + src.slice(replaceEndIdx);
console.log('✅ Replaced Edit Quotation Modal with Unified Full-Screen Quotation Template Engine');

// ---------------------------------------------------------------------------
// 3. Update cloneQuotation to tag mode = 'clone' right before calling openEditQuotationModal(newId)
// ---------------------------------------------------------------------------
const cloneOpenHook = `        if (typeof window.openEditQuotationModal === 'function') {
            window.openEditQuotationModal(newId);
        }`;
const cloneOpenHookCRLF = cloneOpenHook.replace(/\n/g, '\r\n');

const newCloneOpenHook = `        if (typeof window.openEditQuotationModal === 'function') {
            window._nextQuoteEditorMode = 'clone';
            window.openEditQuotationModal(newId);
        }`;

if (src.includes(cloneOpenHook)) {
    src = src.replace(cloneOpenHook, newCloneOpenHook);
    console.log('✅ Updated cloneQuotation to launch Unified Full-Screen Template in Clone mode');
} else if (src.includes(cloneOpenHookCRLF)) {
    src = src.replace(cloneOpenHookCRLF, newCloneOpenHook);
    console.log('✅ Updated cloneQuotation (CRLF) to launch Unified Full-Screen Template in Clone mode');
} else {
    console.log('ℹ️ cloneQuotation already delegates to openEditQuotationModal(newId)');
}

fs.writeFileSync('js/modules/quotations.js', src, 'utf8');
console.log('=== SUCCESSFULLY WROTE UNIFIED QUOTATION TEMPLATE TO js/modules/quotations.js ===');
