import { Store } from '../store.js';

// --- DEBIT NOTE & CREDIT NOTE REUSABLE MODULE ---
// Replicates the exact layout from reference screenshots:
// Customer Information, Note Details, Product Items with yellow note & summary row,
// Bank Details, Terms & Notes, Totals / Tax calculation with yellow Grand Total banner and Total in Words.

export function numberToWordsINR(amount) {
    const num = Math.round(Math.abs(Number(amount) || 0));
    if (num === 0) return '₹ ZERO RUPEES ONLY';

    const a = ['', 'ONE ', 'TWO ', 'THREE ', 'FOUR ', 'FIVE ', 'SIX ', 'SEVEN ', 'EIGHT ', 'NINE ', 'TEN ',
        'ELEVEN ', 'TWELVE ', 'THIRTEEN ', 'FOURTEEN ', 'FIFTEEN ', 'SIXTEEN ', 'SEVENTEEN ', 'EIGHTEEN ', 'NINETEEN '];
    const b = ['', '', 'TWENTY ', 'THIRTY ', 'FORTY ', 'FIFTY ', 'SIXTY ', 'SEVENTY ', 'EIGHTY ', 'NINETY '];

    function inWords(n) {
        if (n === 0) return '';
        if (n < 20) return a[n];
        if (n < 100) return b[Math.floor(n / 10)] + a[n % 10];
        if (n < 1000) return a[Math.floor(n / 100)] + 'HUNDRED ' + (n % 100 !== 0 ? 'AND ' + inWords(n % 100) : '');
        if (n < 100000) return inWords(Math.floor(n / 1000)) + 'THOUSAND ' + (n % 1000 !== 0 ? inWords(n % 1000) : '');
        if (n < 10000000) return inWords(Math.floor(n / 100000)) + 'LAKH ' + (n % 100000 !== 0 ? inWords(n % 100000) : '');
        return inWords(Math.floor(n / 10000000)) + 'CRORE ' + (n % 10000000 !== 0 ? inWords(n % 10000000) : '');
    }

    const words = inWords(num).trim();
    const prefix = Number(amount) < 0 ? 'MINUS ' : '';
    return `₹ ${prefix}${words} RUPEES ONLY`;
}

// Global helper for toggling light and dark theme directly from the note header
if (typeof window !== 'undefined') {
    window.toggleDebitCreditTheme = function() {
        const cur = (document.documentElement.getAttribute('data-theme') || 'dark').toLowerCase();
        const next = cur === 'light' ? 'dark' : 'light';
        if (typeof window.setTheme === 'function') {
            window.setTheme(next);
        } else {
            document.documentElement.setAttribute('data-theme', next);
        }
        const themeBtn = document.getElementById('dcn-theme-toggle-btn');
        if (themeBtn) {
            themeBtn.innerHTML = next === 'light' 
                ? '<i data-lucide="moon" style="width:14px;height:14px;"></i> Dark Mode' 
                : '<i data-lucide="sun" style="width:14px;height:14px;"></i> Light Mode';
        }
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }

        if (window.UniversalCustomerSearch) {
            window.UniversalCustomerSearch.register('dcn-party-search', {
                onSelect: (cust) => {
                    noteState.partyName = cust.name;
                    const partyInp = document.getElementById('dcn-party-name');
                    if (partyInp) partyInp.value = cust.name;
                    if (cust.address) {
                        const addrEl = document.getElementById('dcn-address');
                        if (addrEl) addrEl.value = cust.address;
                        noteState.address = cust.address;
                    }
                    if (cust.mobile || cust.phone) {
                        const phEl = document.getElementById('dcn-phone-no');
                        if (phEl) phEl.value = cust.mobile || cust.phone;
                        noteState.phoneNo = cust.mobile || cust.phone;
                    }
                    if (cust.gstin || (cust.raw && cust.raw.gstin)) {
                        const gstEl = document.getElementById('dcn-gstin');
                        if (gstEl) gstEl.value = cust.gstin || cust.raw.gstin;
                        noteState.gstin = cust.gstin || cust.raw.gstin;
                    }
                },
                onClear: () => {
                    noteState.partyName = '';
                    const partyInp = document.getElementById('dcn-party-name');
                    if (partyInp) partyInp.value = '';
                }
            });
        }
    };
}

export function renderDebitCreditNoteForm(type = 'debit', initialData = null, onBack = null, onSaved = null) {
    const isDebit = type === 'debit';
    const store = window.Store || Store;
    
    // Auto-generate next sequence number
    const list = isDebit ? (store.state.purchaseReturns || []) : (store.state.salesReturns || []);
    const nextSeq = list.length + 1;
    const today = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}-${months[today.getMonth()]}-${today.getFullYear()}`;

    // Default form model
    const noteState = {
        type: type,
        // Party Details
        partyName: (initialData && (initialData.vendor || initialData.customer || initialData.partyName)) || '',
        address: (initialData && initialData.address) || '',
        contactPerson: (initialData && initialData.contactPerson) || '',
        phoneNo: (initialData && initialData.phoneNo) || '',
        gstin: (initialData && initialData.gstin) || '',
        revCharge: (initialData && initialData.revCharge) || 'No',
        shipTo: (initialData && initialData.shipTo) || '--',
        placeOfSupply: (initialData && initialData.placeOfSupply) || '32-Kerala',
        
        // Note Details
        docType: (initialData && initialData.docType) || (isDebit ? 'Debit Note' : 'Credit Note'),
        noteType: (initialData && initialData.noteType) || (isDebit ? 'Purchase Return' : 'Against Invoice'),
        prefix: (initialData && initialData.prefix) || (isDebit ? 'DN/' : 'CN/'),
        seqNo: (initialData && initialData.seqNo) || String(nextSeq),
        postfix: (initialData && initialData.postfix) || '/26-27',
        noteDate: (initialData && initialData.noteDate) || formattedDate,
        invoiceNo: (initialData && (initialData.invoiceNo || initialData.poId || initialData.originalInvoiceId)) || '',
        invoiceDate: (initialData && initialData.invoiceDate) || '',
        challanNo: (initialData && initialData.challanNo) || '',
        challanDate: (initialData && initialData.challanDate) || '',
        lrNo: (initialData && initialData.lrNo) || '',
        ewayNo: (initialData && initialData.ewayNo) || '',
        deliveryMode: (initialData && initialData.deliveryMode) || '',
        
        // Product Items
        discountMode: (initialData && initialData.discountMode) || 'Rs', // 'Rs' or '%'
        items: (initialData && initialData.itemsList && initialData.itemsList.length > 0) ? initialData.itemsList : [
            {
                name: (initialData && initialData.items) || '',
                note: (initialData && initialData.reason) || '',
                hsn: '7610',
                qty: 1,
                uom: 'NOS',
                price: Number(initialData && (initialData.creditAmount || initialData.amount)) || 0,
                discount: 0,
                igstRate: 18,
                tax: 0,
                total: Number(initialData && (initialData.creditAmount || initialData.amount)) || 0
            }
        ],

        // Bottom left
        bankDetails: (initialData && initialData.bankDetails) || 'Hide Bank Details',
        termsAndConditions: (initialData && initialData.termsAndConditions) || '',
        showTerms: false,
        remarks: (initialData && initialData.remarks) || '',

        // Bottom right calculation
        additionalCharges: Number(initialData && initialData.additionalCharges) || 0,
        tcsRate: Number(initialData && initialData.tcsRate) || 0,
        tcsOperator: '+',
        tcsType: '%',
        bottomDiscount: Number(initialData && initialData.bottomDiscount) || 0,
        bottomDiscountOperator: '-',
        bottomDiscountType: 'Rs',
        roundOffEnabled: true,
        smartSuggestion: false
    };

    const container = document.createElement('div');
    container.className = 'debit-credit-note-workspace animate-fade-in';
    container.id = 'debit-credit-note-workspace';
    
    function calculateTotals() {
        let totalQty = 0;
        let totalPrice = 0;
        let totalItemDiscount = 0;
        let totalItemTax = 0;
        let totalTaxable = 0;

        noteState.items.forEach(item => {
            const qty = Number(item.qty) || 0;
            const price = Number(item.price) || 0;
            const base = qty * price;
            
            let disc = Number(item.discount) || 0;
            if (noteState.discountMode === '%') {
                disc = (base * disc) / 100;
            }
            const taxableRow = Math.max(0, base - disc);
            const igstRate = Number(item.igstRate) || 0;
            const tax = (taxableRow * igstRate) / 100;
            const rowTotal = taxableRow + tax;

            item.tax = tax;
            item.total = rowTotal;

            totalQty += qty;
            totalPrice += base;
            totalItemDiscount += disc;
            totalItemTax += tax;
            totalTaxable += taxableRow;
        });

        const grossTaxable = totalTaxable + (Number(noteState.additionalCharges) || 0);

        // TCS calculation
        let tcsVal = 0;
        if (noteState.tcsRate > 0) {
            if (noteState.tcsType === '%') {
                tcsVal = (grossTaxable * noteState.tcsRate) / 100;
            } else {
                tcsVal = noteState.tcsRate;
            }
            if (noteState.tcsOperator === '-') tcsVal = -tcsVal;
        }

        // Bottom discount calculation
        let bottomDiscVal = Number(noteState.bottomDiscount) || 0;
        if (noteState.bottomDiscountType === '%') {
            bottomDiscVal = (grossTaxable * bottomDiscVal) / 100;
        }
        if (noteState.bottomDiscountOperator === '-') {
            bottomDiscVal = -bottomDiscVal;
        }

        const unroundedGrand = grossTaxable + totalItemTax + tcsVal + bottomDiscVal;
        let grandTotal = unroundedGrand;
        let roundDiff = 0;

        if (noteState.roundOffEnabled) {
            grandTotal = Math.round(unroundedGrand);
            roundDiff = grandTotal - unroundedGrand;
        }

        return {
            totalQty,
            totalPrice,
            totalItemDiscount,
            totalItemTax,
            totalTaxable,
            grossTaxable,
            tcsVal,
            bottomDiscVal,
            roundDiff,
            grandTotal: Math.max(0, grandTotal)
        };
    }

    function renderUI() {
        const totals = calculateTotals();
        const currentTheme = (document.documentElement.getAttribute('data-theme') || 'dark').toLowerCase();
        const titleText = isDebit ? 'Create Debit Note' : 'Create Credit Note';
        const docPrefix = isDebit ? 'D.N.' : 'C.N.';
        const summaryLabel = isDebit ? 'Total Debit. Val' : 'Total Credit. Val';

        container.innerHTML = `
            <!-- Top App Bar: '← Back' directly above Create Credit Note / Create Debit Note Header -->
            <div class="dcn-top-bar" style="display: flex; flex-direction: column; align-items: flex-start; gap: 0.65rem;">
                ${onBack ? `
                    <button type="button" id="dcn-top-back-btn" class="btn btn-secondary dcn-back-btn" onclick="window.exitDebitCreditNote()" style="display: inline-flex; align-items: center; gap: 5px; padding: 0.38rem 0.85rem; font-size: 0.82rem; font-weight: 600;">
                        <i data-lucide="arrow-left" style="width: 15px; height: 15px;"></i> Back
                    </button>
                ` : ''}
                <div style="display: flex; align-items: center; gap: 0.65rem;">
                    <div class="dcn-title-icon">
                        <i data-lucide="edit-3" style="width: 20px; height: 20px;"></i>
                    </div>
                    <div>
                        <h2 class="dcn-page-title">${titleText}</h2>
                    </div>
                </div>
            </div>

            <!-- Top Two Cards: Customer Information (Left) & Note Details (Right) -->
            <div class="dcn-two-col-grid">
                <!-- Card 1: Customer Information -->
                <div class="dcn-card">
                    <div class="dcn-card-header">
                        <span class="dcn-card-title">${isDebit ? 'Vendor / Customer Information' : 'Customer Information'}</span>
                        <button type="button" class="dcn-icon-btn" title="More options"><i data-lucide="more-vertical" style="width: 16px; height: 16px;"></i></button>
                    </div>
                    <div class="dcn-form-grid">
                        <div class="dcn-form-row" style="align-items: flex-start;">
                            <label class="dcn-label" style="padding-top: 8px;">M/S.<span class="dcn-req">*</span></label>
                            <div style="flex: 1; min-width: 0;">
                                ${window.UniversalCustomerSearch ? window.UniversalCustomerSearch.renderHTML({
                                    id: 'dcn-party-search',
                                    inputId: 'dcn-party-name',
                                    value: noteState.partyName,
                                    placeholder: isDebit ? 'Search vendor or customer...' : 'Please select a customer name',
                                    infoTooltip: isDebit ? 'Search verified suppliers, clients, and leads' : 'Search verified clients, leads, and price calculation contacts'
                                }) : `<input autocomplete="new-password" type="text" id="dcn-party-name" class="dcn-input" value="${escapeHtml(noteState.partyName)}" placeholder="Party / Company Name">`}
                            </div>
                        </div>

                        <div class="dcn-form-row">
                            <label class="dcn-label">Address</label>
                            <textarea autocomplete="new-password" id="dcn-address" class="dcn-textarea" rows="2" placeholder="Billing Address">${escapeHtml(noteState.address)}</textarea>
                        </div>

                        <div class="dcn-form-row">
                            <label class="dcn-label">Contact Person</label>
                            <input autocomplete="new-password" type="text" id="dcn-contact-person" class="dcn-input" value="${escapeHtml(noteState.contactPerson)}" placeholder="Contact Person">
                        </div>

                        <div class="dcn-form-row">
                            <label class="dcn-label">Phone No</label>
                            <input autocomplete="new-password" type="text" id="dcn-phone-no" class="dcn-input" value="${escapeHtml(noteState.phoneNo)}" placeholder="Phone Number">
                        </div>

                        <div class="dcn-form-row">
                            <label class="dcn-label">GSTIN / PAN</label>
                            <input autocomplete="new-password" type="text" id="dcn-gstin" class="dcn-input" value="${escapeHtml(noteState.gstin)}" placeholder="32AAAAA0000A1Z5">
                        </div>

                        <div class="dcn-form-row">
                            <label class="dcn-label">Rev. Charge</label>
                            <select id="dcn-rev-charge" class="dcn-select">
                                <option value="No" ${noteState.revCharge === 'No' ? 'selected' : ''}>No</option>
                                <option value="Yes" ${noteState.revCharge === 'Yes' ? 'selected' : ''}>Yes</option>
                            </select>
                        </div>

                        <div class="dcn-form-row">
                            <label class="dcn-label">Ship To</label>
                            <select id="dcn-ship-to" class="dcn-select">
                                <option value="--" ${noteState.shipTo === '--' ? 'selected' : ''}>--</option>
                                <option value="Same as Billing Address" ${noteState.shipTo === 'Same as Billing Address' ? 'selected' : ''}>Same as Billing Address</option>
                                <option value="Calicut Central Warehouse" ${noteState.shipTo === 'Calicut Central Warehouse' ? 'selected' : ''}>Calicut Central Warehouse</option>
                                <option value="Project Job Site" ${noteState.shipTo === 'Project Job Site' ? 'selected' : ''}>Project Job Site</option>
                            </select>
                        </div>

                        <div class="dcn-form-row">
                            <label class="dcn-label">Place of Supply<span class="dcn-req">*</span></label>
                            <input autocomplete="new-password" type="text" id="dcn-pos" class="dcn-input" value="${escapeHtml(noteState.placeOfSupply)}" placeholder="32-Kerala">
                        </div>
                    </div>
                </div>

                <!-- Card 2: Note Details -->
                <div class="dcn-card">
                    <div class="dcn-card-header">
                        <span class="dcn-card-title">${isDebit ? 'Debit Note Detail' : 'Credit Note Detail'}</span>
                        <button type="button" class="dcn-icon-btn" title="Refresh / Switch"><i data-lucide="repeat" style="width: 16px; height: 16px;"></i></button>
                    </div>
                    <div class="dcn-form-grid">
                        <div class="dcn-form-row">
                            <label class="dcn-label">Doc. Type</label>
                            <select id="dcn-doc-type" class="dcn-select">
                                <option value="${isDebit ? 'Debit Note' : 'Credit Note'}" selected>${isDebit ? 'Debit Note' : 'Credit Note'}</option>
                                <option value="Tax Invoice">Tax Invoice</option>
                                <option value="Bill of Supply">Bill of Supply</option>
                            </select>
                        </div>

                        <div class="dcn-form-row">
                            <label class="dcn-label">${docPrefix} Type</label>
                            <select id="dcn-note-type" class="dcn-select">
                                <option value="Against Invoice" ${noteState.noteType === 'Against Invoice' ? 'selected' : ''}>Against Invoice</option>
                                <option value="Manual / Direct" ${noteState.noteType === 'Manual / Direct' ? 'selected' : ''}>Manual / Direct</option>
                                <option value="Price Adjustment" ${noteState.noteType === 'Price Adjustment' ? 'selected' : ''}>Price Adjustment</option>
                                <option value="Goods Damaged" ${noteState.noteType === 'Goods Damaged' ? 'selected' : ''}>Goods Damaged</option>
                                <option value="Sales Return" ${noteState.noteType === 'Sales Return' ? 'selected' : ''}>Sales Return</option>
                                <option value="Purchase Return" ${noteState.noteType === 'Purchase Return' ? 'selected' : ''}>Purchase Return</option>
                            </select>
                        </div>

                        <div class="dcn-form-row">
                            <label class="dcn-label">${docPrefix} No.<span class="dcn-req">*</span></label>
                            <div class="dcn-triplet-group">
                                <input autocomplete="new-password" type="text" id="dcn-prefix" class="dcn-input dcn-part" value="${escapeHtml(noteState.prefix)}" placeholder="Prefix">
                                <input autocomplete="new-password" type="text" id="dcn-seqno" class="dcn-input dcn-part" value="${escapeHtml(noteState.seqNo)}" placeholder="1" style="text-align: center; font-weight: 700;">
                                <input autocomplete="new-password" type="text" id="dcn-postfix" class="dcn-input dcn-part" value="${escapeHtml(noteState.postfix)}" placeholder="Postfix">
                            </div>
                        </div>

                        <div class="dcn-form-row">
                            <label class="dcn-label">${docPrefix} Date<span class="dcn-req">*</span></label>
                            <input autocomplete="new-password" type="text" id="dcn-note-date" class="dcn-input" value="${escapeHtml(noteState.noteDate)}" placeholder="dd-mmm-yyyy">
                        </div>

                        <div class="dcn-form-row">
                            <label class="dcn-label">Invoice No.<span class="dcn-req">*</span></label>
                            <div style="width: 100%;">
                                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
                                    <input autocomplete="new-password" type="text" id="dcn-invoice-no" class="dcn-input" value="${escapeHtml(noteState.invoiceNo)}" placeholder="Against Invoice No">
                                    <div style="display: flex; align-items: center; gap: 0.35rem;">
                                        <span class="dcn-sublabel">Invoice Date</span>
                                        <input autocomplete="new-password" type="text" id="dcn-invoice-date" class="dcn-input" value="${escapeHtml(noteState.invoiceDate)}" placeholder="dd/mm/yy">
                                    </div>
                                </div>
                                <div class="dcn-helper-italic">Please enter invoice number with prefix & postfix.</div>
                            </div>
                        </div>

                        <div class="dcn-form-row">
                            <label class="dcn-label">Challan No.</label>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; width: 100%;">
                                <input autocomplete="new-password" type="text" id="dcn-challan-no" class="dcn-input" value="${escapeHtml(noteState.challanNo)}" placeholder="Challan No.">
                                <div style="display: flex; align-items: center; gap: 0.35rem;">
                                    <span class="dcn-sublabel">Challan Date</span>
                                    <input autocomplete="new-password" type="text" id="dcn-challan-date" class="dcn-input" value="${escapeHtml(noteState.challanDate)}" placeholder="dd/mm/yy">
                                </div>
                            </div>
                        </div>

                        <div class="dcn-form-row">
                            <label class="dcn-label">L.R. No.</label>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; width: 100%;">
                                <input autocomplete="new-password" type="text" id="dcn-lr-no" class="dcn-input" value="${escapeHtml(noteState.lrNo)}" placeholder="L.R. No.">
                                <div style="display: flex; align-items: center; gap: 0.35rem;">
                                    <span class="dcn-sublabel">E-Way No.</span>
                                    <input autocomplete="new-password" type="text" id="dcn-eway-no" class="dcn-input" value="${escapeHtml(noteState.ewayNo)}" placeholder="E-Way No.">
                                </div>
                            </div>
                        </div>

                        <div class="dcn-form-row">
                            <label class="dcn-label">Delivery</label>
                            <select id="dcn-delivery" class="dcn-select">
                                <option value="">Select Delivery Mode</option>
                                <option value="By Hand" ${noteState.deliveryMode === 'By Hand' ? 'selected' : ''}>By Hand</option>
                                <option value="Road Transport" ${noteState.deliveryMode === 'Road Transport' ? 'selected' : ''}>Road Transport</option>
                                <option value="Courier" ${noteState.deliveryMode === 'Courier' ? 'selected' : ''}>Courier</option>
                                <option value="Self Pickup" ${noteState.deliveryMode === 'Self Pickup' ? 'selected' : ''}>Self Pickup</option>
                                <option value="Air Freight" ${noteState.deliveryMode === 'Air Freight' ? 'selected' : ''}>Air Freight</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Middle Card: Product Items Grid -->
            <div class="dcn-card" style="margin-top: 1.25rem;">
                <div class="dcn-card-header">
                    <span class="dcn-card-title">Product Items</span>
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div style="display: flex; align-items: center; gap: 0.35rem; font-size: 0.82rem; color: var(--color-text-muted);">
                            <span>Discount :</span>
                            <div class="dcn-pill-toggle">
                                <button type="button" class="dcn-pill-opt ${noteState.discountMode === 'Rs' ? 'active' : ''}" onclick="window.setDcnDiscountMode('Rs')">Rs</button>
                                <button type="button" class="dcn-pill-opt ${noteState.discountMode === '%' ? 'active' : ''}" onclick="window.setDcnDiscountMode('%')">%</button>
                            </div>
                        </div>
                        <button type="button" class="dcn-icon-btn" title="Grid options"><i data-lucide="more-vertical" style="width: 16px; height: 16px;"></i></button>
                    </div>
                </div>

                <div class="dcn-table-wrapper">
                    <table class="dcn-table">
                        <thead>
                            <tr>
                                <th style="width: 45px; text-align: center;">SR.</th>
                                <th style="min-width: 280px;">PRODUCT / OTHER CHARGES</th>
                                <th style="width: 120px;">HSN/SAC CODE</th>
                                <th style="width: 80px; text-align: right;">QTY.</th>
                                <th style="width: 80px;">UOM</th>
                                <th style="width: 100px; text-align: right;">PRICE (RS)</th>
                                <th style="width: 100px; text-align: right;">DISCOUNT</th>
                                <th style="width: 110px; text-align: center;">IGST</th>
                                <th style="width: 110px; text-align: right;">TOTAL</th>
                                <th style="width: 45px; text-align: center;"></th>
                            </tr>
                        </thead>
                        <tbody>
                            ${noteState.items.map((item, idx) => `
                                <tr class="dcn-item-row" data-idx="${idx}">
                                    <td style="text-align: center; vertical-align: top; padding-top: 0.75rem; font-weight: 600; color: var(--color-text-muted);">
                                        ${idx + 1}
                                    </td>
                                    <td style="vertical-align: top;">
                                        <div style="display: flex; flex-direction: column; gap: 4px;">
                                            <input autocomplete="new-password" 
                                                type="text" 
                                                class="dcn-input dcn-item-name" 
                                                value="${escapeHtml(item.name || '')}" 
                                                placeholder="Enter Product name"
                                                oninput="window.updateDcnItemField(${idx}, 'name', this.value)"
                                            >
                                            <textarea autocomplete="new-password" 
                                                class="dcn-textarea-yellow dcn-item-note" 
                                                rows="2" 
                                                placeholder="Item Note...."
                                                oninput="window.updateDcnItemField(${idx}, 'note', this.value)"
                                            >${escapeHtml(item.note || '')}</textarea>
                                        </div>
                                    </td>
                                    <td style="vertical-align: top;">
                                        <input autocomplete="new-password" 
                                            type="text" 
                                            class="dcn-input" 
                                            value="${escapeHtml(item.hsn || '')}" 
                                            placeholder="HSN/SAC"
                                            oninput="window.updateDcnItemField(${idx}, 'hsn', this.value)"
                                        >
                                    </td>
                                    <td style="vertical-align: top;">
                                        <input autocomplete="new-password" 
                                            type="number" 
                                            class="dcn-input" 
                                            style="text-align: right;" 
                                            value="${item.qty !== undefined ? item.qty : 1}" 
                                            min="0" 
                                            step="0.01" 
                                            placeholder="Qty."
                                            oninput="window.updateDcnItemField(${idx}, 'qty', this.value)"
                                        >
                                    </td>
                                    <td style="vertical-align: top;">
                                        <input autocomplete="new-password" 
                                            type="text" 
                                            class="dcn-input" 
                                            value="${escapeHtml(item.uom || 'NOS')}" 
                                            placeholder="UOM"
                                            oninput="window.updateDcnItemField(${idx}, 'uom', this.value)"
                                        >
                                    </td>
                                    <td style="vertical-align: top;">
                                        <input autocomplete="new-password" 
                                            type="number" 
                                            class="dcn-input" 
                                            style="text-align: right;" 
                                            value="${item.price || 0}" 
                                            min="0" 
                                            step="0.01" 
                                            placeholder="Price"
                                            oninput="window.updateDcnItemField(${idx}, 'price', this.value)"
                                        >
                                    </td>
                                    <td style="vertical-align: top;">
                                        <input autocomplete="new-password" 
                                            type="number" 
                                            class="dcn-input" 
                                            style="text-align: right;" 
                                            value="${item.discount || 0}" 
                                            min="0" 
                                            step="0.01" 
                                            placeholder="0"
                                            oninput="window.updateDcnItemField(${idx}, 'discount', this.value)"
                                        >
                                    </td>
                                    <td style="vertical-align: top; text-align: center;">
                                        <select 
                                            class="dcn-select" 
                                            style="font-size: 0.8rem; padding: 0.35rem 0.5rem;"
                                            onchange="window.updateDcnItemField(${idx}, 'igstRate', this.value)"
                                        >
                                            <option value="0" ${Number(item.igstRate) === 0 ? 'selected' : ''}>0%</option>
                                            <option value="5" ${Number(item.igstRate) === 5 ? 'selected' : ''}>5%</option>
                                            <option value="12" ${Number(item.igstRate) === 12 ? 'selected' : ''}>12%</option>
                                            <option value="18" ${Number(item.igstRate) === 18 ? 'selected' : ''}>18%</option>
                                            <option value="28" ${Number(item.igstRate) === 28 ? 'selected' : ''}>28%</option>
                                        </select>
                                        <div style="font-size: 0.74rem; color: var(--color-text-muted); margin-top: 3px; font-family: monospace;">
                                            ${(item.tax || 0).toFixed(2)}
                                        </div>
                                    </td>
                                    <td style="vertical-align: top; text-align: right; font-weight: 700; font-family: monospace; padding-top: 0.75rem;">
                                        ${(item.total || 0).toFixed(2)}
                                    </td>
                                    <td style="vertical-align: top; text-align: center; padding-top: 0.65rem;">
                                        <button type="button" class="dcn-row-del-btn" onclick="window.removeDcnItemRow(${idx})" title="Remove item">
                                            <i data-lucide="x" style="width: 14px; height: 14px;"></i>
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}

                            <!-- Soft Yellow Summary Row -->
                            <tr class="dcn-summary-row">
                                <td colspan="3" style="padding: 0.75rem 1rem; font-weight: 700; text-align: left;">
                                    ${summaryLabel}
                                </td>
                                <td style="padding: 0.75rem; text-align: right; font-weight: 700; font-family: monospace;">
                                    ${totals.totalQty}
                                </td>
                                <td></td>
                                <td style="padding: 0.75rem; text-align: right; font-weight: 700; font-family: monospace;">
                                    ${totals.totalPrice.toFixed(2)}
                                </td>
                                <td style="padding: 0.75rem; text-align: right; font-weight: 700; font-family: monospace;">
                                    ${totals.totalItemDiscount.toFixed(2)}
                                </td>
                                <td style="padding: 0.75rem; text-align: center; font-weight: 700; font-family: monospace;">
                                    ${totals.totalItemTax.toFixed(2)}
                                </td>
                                <td style="padding: 0.75rem; text-align: right; font-weight: 800; font-family: monospace;">
                                    ${totals.grossTaxable.toFixed(2)}
                                </td>
                                <td></td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div style="padding: 0.75rem 1rem; border-top: 1px solid var(--glass-border-subtle); display: flex; justify-content: flex-start;">
                    <button type="button" class="dcn-add-item-btn" onclick="window.addDcnItemRow()">
                        <i data-lucide="plus" style="width: 15px; height: 15px;"></i> + Add Item
                    </button>
                </div>
            </div>

            <!-- Bottom Area: Left (Bank, Notes, Remarks) & Right (Totals / Tax Area) -->
            <div class="dcn-bottom-grid">
                <!-- Left Column -->
                <div class="dcn-bottom-left">
                    <!-- Bank details -->
                    <div class="dcn-card" style="padding: 1rem 1.25rem;">
                        <div class="dcn-form-row">
                            <label class="dcn-label" style="width: 90px;">Bank</label>
                            <select id="dcn-bank-select" class="dcn-select" onchange="window.updateDcnField('bankDetails', this.value)">
                                <option value="Hide Bank Details" ${noteState.bankDetails === 'Hide Bank Details' ? 'selected' : ''}>Hide Bank Details</option>
                                <option value="Show Bank Details" ${noteState.bankDetails === 'Show Bank Details' ? 'selected' : ''}>Show Bank Details</option>
                                <option value="HDFC Bank - Current A/c 5020008472910" ${noteState.bankDetails.includes('HDFC') ? 'selected' : ''}>HDFC Bank - Current A/c 5020008472910</option>
                                <option value="State Bank of India - A/c 3829104928" ${noteState.bankDetails.includes('SBI') ? 'selected' : ''}>State Bank of India - A/c 3829104928</option>
                            </select>
                        </div>
                    </div>

                    <!-- Terms & Conditions / Additional Note -->
                    <div class="dcn-card" style="padding: 1rem 1.25rem;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <label class="dcn-card-title" style="font-size: 0.92rem;">Terms & Condition / Additional Note</label>
                            <button type="button" class="btn btn-secondary" onclick="window.toggleDcnTerms()" style="padding: 0.35rem 0.75rem; font-size: 0.8rem; display: inline-flex; align-items: center; gap: 4px;">
                                <i data-lucide="plus" style="width: 14px; height: 14px;"></i> Add Notes
                            </button>
                        </div>
                        <div id="dcn-terms-box" style="margin-top: 0.65rem; display: ${noteState.showTerms ? 'block' : 'none'};">
                            <textarea autocomplete="new-password" 
                                class="dcn-textarea" 
                                rows="3" 
                                placeholder="Enter specific commercial return terms or credit conditions..."
                                oninput="window.updateDcnField('termsAndConditions', this.value)"
                            >${escapeHtml(noteState.termsAndConditions)}</textarea>
                        </div>
                    </div>

                    <!-- Document Note / Remarks -->
                    <div class="dcn-card" style="padding: 1rem 1.25rem;">
                        <div style="margin-bottom: 0.4rem;">
                            <label class="dcn-card-title" style="font-size: 0.92rem; display: block;">Document Note / Remarks</label>
                            <span class="dcn-helper-italic">Not Visible on Print</span>
                        </div>
                        <textarea autocomplete="new-password" 
                            id="dcn-remarks" 
                            class="dcn-textarea" 
                            rows="3" 
                            placeholder="Internal auditor remarks, warehouse verification notes, authorization notes..."
                            oninput="window.updateDcnField('remarks', this.value)"
                        >${escapeHtml(noteState.remarks)}</textarea>
                    </div>
                </div>

                <!-- Right Column: Totals / Tax Calculation Area -->
                <div class="dcn-bottom-right">
                    <div class="dcn-card dcn-totals-card">
                        <!-- Taxable -->
                        <div class="dcn-total-row">
                            <span class="dcn-total-label">Taxable</span>
                            <span class="dcn-total-val">${totals.totalTaxable.toFixed(2)}</span>
                        </div>

                        <!-- Add Additional Charge Link -->
                        <div style="display: flex; justify-content: space-between; align-items: center; margin: 0.4rem 0;">
                            <button type="button" class="dcn-link-btn" onclick="window.promptAdditionalCharge()">+ Add Additional Charge</button>
                            ${noteState.additionalCharges > 0 ? `
                                <span class="dcn-total-val" style="color: #38bdf8;">₹${noteState.additionalCharges.toFixed(2)}</span>
                            ` : ''}
                        </div>

                        <!-- Total Taxable -->
                        <div class="dcn-total-row">
                            <span class="dcn-total-label">Total Taxable</span>
                            <span class="dcn-total-val">${totals.grossTaxable.toFixed(2)}</span>
                        </div>

                        <!-- TCS Row with dashed input, operator, type, amount -->
                        <div class="dcn-calc-input-row">
                            <span class="dcn-total-label">TCS</span>
                            <div style="display: flex; align-items: center; gap: 0.35rem;">
                                <input autocomplete="new-password" 
                                    type="number" 
                                    class="dcn-dashed-input" 
                                    value="${noteState.tcsRate || ''}" 
                                    placeholder="0" 
                                    style="width: 70px;"
                                    oninput="window.updateDcnField('tcsRate', this.value)"
                                >
                                <select class="dcn-select dcn-mini-select" onchange="window.updateDcnField('tcsOperator', this.value)">
                                    <option value="+" ${noteState.tcsOperator === '+' ? 'selected' : ''}>+</option>
                                    <option value="-" ${noteState.tcsOperator === '-' ? 'selected' : ''}>-</option>
                                </select>
                                <select class="dcn-select dcn-mini-select" onchange="window.updateDcnField('tcsType', this.value)">
                                    <option value="%" ${noteState.tcsType === '%' ? 'selected' : ''}>%</option>
                                    <option value="Rs" ${noteState.tcsType === 'Rs' ? 'selected' : ''}>Rs</option>
                                </select>
                                <span class="dcn-total-val" style="min-width: 65px; text-align: right;">₹ ${totals.tcsVal.toFixed(2)}</span>
                            </div>
                        </div>

                        <!-- Total Tax -->
                        <div class="dcn-total-row">
                            <span class="dcn-total-label">Total Tax</span>
                            <span class="dcn-total-val">${totals.totalItemTax.toFixed(2)}</span>
                        </div>

                        <!-- Discount with dashed input, operator, type, amount -->
                        <div class="dcn-calc-input-row">
                            <span class="dcn-total-label">Discount</span>
                            <div style="display: flex; align-items: center; gap: 0.35rem;">
                                <input autocomplete="new-password" 
                                    type="number" 
                                    class="dcn-dashed-input" 
                                    value="${noteState.bottomDiscount || ''}" 
                                    placeholder="0" 
                                    style="width: 70px;"
                                    oninput="window.updateDcnField('bottomDiscount', this.value)"
                                >
                                <select class="dcn-select dcn-mini-select" onchange="window.updateDcnField('bottomDiscountOperator', this.value)">
                                    <option value="-" ${noteState.bottomDiscountOperator === '-' ? 'selected' : ''}>-</option>
                                    <option value="+" ${noteState.bottomDiscountOperator === '+' ? 'selected' : ''}>+</option>
                                </select>
                                <select class="dcn-select dcn-mini-select" onchange="window.updateDcnField('bottomDiscountType', this.value)">
                                    <option value="Rs" ${noteState.bottomDiscountType === 'Rs' ? 'selected' : ''}>Rs</option>
                                    <option value="%" ${noteState.bottomDiscountType === '%' ? 'selected' : ''}>%</option>
                                </select>
                                <span class="dcn-total-val" style="min-width: 65px; text-align: right;">${totals.bottomDiscVal.toFixed(2)}</span>
                            </div>
                        </div>

                        <!-- Round Off switch -->
                        <div class="dcn-total-row" style="align-items: center;">
                            <div style="display: flex; align-items: center; gap: 0.65rem;">
                                <span class="dcn-total-label">Round Off</span>
                                <label class="dcn-switch">
                                    <input type="checkbox" ${noteState.roundOffEnabled ? 'checked' : ''} onchange="window.toggleDcnRoundOff(this.checked)">
                                    <span class="dcn-slider"></span>
                                </label>
                            </div>
                            <span class="dcn-total-val">${totals.roundDiff.toFixed(2)}</span>
                        </div>

                        <!-- Grand Total Yellow Highlighted Banner -->
                        <div class="dcn-grand-total-banner">
                            <span class="dcn-gt-label">Grand Total</span>
                            <span class="dcn-gt-amount">₹ ${totals.grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                        </div>

                        <!-- Total in Words -->
                        <div class="dcn-words-area">
                            <div class="dcn-words-title">Total in Words</div>
                            <div class="dcn-words-text">${numberToWordsINR(totals.grandTotal)}</div>
                        </div>

                        <!-- Smart Suggestion -->
                        <div class="dcn-smart-suggestion-row">
                            <span style="font-size: 0.82rem; color: var(--color-text-muted);">Smart Suggestion</span>
                            <button type="button" class="dcn-smart-btn" onclick="window.applyDcnSmartSuggestion()" title="Auto-match invoice item prices">
                                <i data-lucide="plus" style="width: 14px; height: 14px;"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Footer Action Bar -->
            <div class="dcn-footer-bar">
                <div style="display: flex; gap: 0.65rem; align-items: center;">
                    <button type="button" class="btn btn-secondary" onclick="window.exitDebitCreditNote()" style="display: inline-flex; align-items: center; gap: 6px;">
                        <i data-lucide="chevron-left" style="width: 16px; height: 16px;"></i> Back
                    </button>
                    <button type="button" class="btn btn-secondary" onclick="window.saveDcnDraft()" style="display: inline-flex; align-items: center; gap: 6px;">
                        <i data-lucide="file-text" style="width: 16px; height: 16px;"></i> Save Draft
                    </button>
                </div>

                <div style="display: flex; gap: 0.75rem; align-items: center;">
                    <button type="button" class="btn btn-primary dcn-btn-green" onclick="window.saveAndPrintDcn()" style="display: inline-flex; align-items: center; gap: 6px; padding: 0.65rem 1.45rem;">
                        <i data-lucide="printer" style="width: 16px; height: 16px;"></i> Save & Print
                    </button>
                    <button type="button" class="btn btn-primary dcn-btn-green" onclick="window.saveDcnRecord()" style="display: inline-flex; align-items: center; gap: 6px; padding: 0.65rem 1.6rem;">
                        <i data-lucide="save" style="width: 16px; height: 16px;"></i> Save
                    </button>
                </div>
            </div>
        `;

        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }

        if (window.UniversalCustomerSearch) {
            window.UniversalCustomerSearch.register('dcn-party-search', {
                onSelect: (cust) => {
                    noteState.partyName = cust.name;
                    const partyInp = document.getElementById('dcn-party-name');
                    if (partyInp) partyInp.value = cust.name;
                    if (cust.address) {
                        const addrEl = document.getElementById('dcn-address');
                        if (addrEl) addrEl.value = cust.address;
                        noteState.address = cust.address;
                    }
                    if (cust.mobile || cust.phone) {
                        const phEl = document.getElementById('dcn-phone-no');
                        if (phEl) phEl.value = cust.mobile || cust.phone;
                        noteState.phoneNo = cust.mobile || cust.phone;
                    }
                    if (cust.gstin || (cust.raw && cust.raw.gstin)) {
                        const gstEl = document.getElementById('dcn-gstin');
                        if (gstEl) gstEl.value = cust.gstin || cust.raw.gstin;
                        noteState.gstin = cust.gstin || cust.raw.gstin;
                    }
                },
                onClear: () => {
                    noteState.partyName = '';
                    const partyInp = document.getElementById('dcn-party-name');
                    if (partyInp) partyInp.value = '';
                }
            });
        }
    }

    // Window helpers for reactivity inside the form
    window.setDcnDiscountMode = (mode) => {
        noteState.discountMode = mode;
        renderUI();
    };

    window.updateDcnField = (field, val) => {
        noteState[field] = val;
        renderUI();
    };

    window.updateDcnItemField = (idx, field, val) => {
        if (!noteState.items[idx]) return;
        noteState.items[idx][field] = val;
        // Keep inputs in DOM without full rebuild if user is typing
        const totals = calculateTotals();
        
        // Update summary row and grand totals dynamically
        const summaryRow = container.querySelector('.dcn-summary-row');
        if (summaryRow) {
            const tds = summaryRow.querySelectorAll('td');
            if (tds.length >= 9) {
                tds[1].innerText = totals.totalQty;
                tds[3].innerText = totals.totalPrice.toFixed(2);
                tds[4].innerText = totals.totalItemDiscount.toFixed(2);
                tds[5].innerText = totals.totalItemTax.toFixed(2);
                tds[6].innerText = totals.grossTaxable.toFixed(2);
            }
        }
        const gtAmount = container.querySelector('.dcn-gt-amount');
        if (gtAmount) {
            gtAmount.innerText = `₹ ${totals.grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        }
        const wordsText = container.querySelector('.dcn-words-text');
        if (wordsText) {
            wordsText.innerText = numberToWordsINR(totals.grandTotal);
        }
    };

    window.addDcnItemRow = () => {
        noteState.items.push({
            name: '',
            note: '',
            hsn: '7610',
            qty: 1,
            uom: 'NOS',
            price: 0,
            discount: 0,
            igstRate: 18,
            tax: 0,
            total: 0
        });
        renderUI();
    };

    window.removeDcnItemRow = (idx) => {
        if (noteState.items.length <= 1) {
            // Keep at least one row, just clear it
            noteState.items[0] = {
                name: '',
                note: '',
                hsn: '7610',
                qty: 1,
                uom: 'NOS',
                price: 0,
                discount: 0,
                igstRate: 18,
                tax: 0,
                total: 0
            };
        } else {
            noteState.items.splice(idx, 1);
        }
        renderUI();
    };

    window.toggleDcnTerms = () => {
        noteState.showTerms = !noteState.showTerms;
        const box = document.getElementById('dcn-terms-box');
        if (box) box.style.display = noteState.showTerms ? 'block' : 'none';
    };

    window.toggleDcnRoundOff = (checked) => {
        noteState.roundOffEnabled = checked;
        renderUI();
    };

    window.promptAdditionalCharge = () => {
        const val = prompt('Enter Additional Charge Amount (Freight / Packing / Handling) in ₹:', noteState.additionalCharges || '0');
        if (val !== null) {
            noteState.additionalCharges = Math.max(0, parseFloat(val) || 0);
            renderUI();
        }
    };

    window.applyDcnSmartSuggestion = () => {
        // Smart suggestion: populate defaults from existing invoices
        const store = window.Store || Store;
        const sales = store.state.sales || [];
        const purchases = store.state.purchases || [];
        const sourceList = isDebit ? purchases : sales;
        if (sourceList.length > 0) {
            const first = sourceList[0];
            noteState.invoiceNo = first.id;
            noteState.partyName = first.vendor || first.customer || '';
            renderUI();
            if (window.showStudioToast) {
                window.showStudioToast('Smart Suggestion applied: Auto-linked ' + first.id);
            }
        }
    };

    window.exitDebitCreditNote = () => {
        if (typeof onBack === 'function') {
            onBack();
        } else {
            // Default return to register
            if (isDebit) {
                window.location.hash = '#purchase_return';
                if (typeof window.navigate === 'function') window.navigate('purchase_return');
            } else {
                window.location.hash = '#sales_return';
                if (typeof window.navigate === 'function') window.navigate('sales_return');
            }
        }
    };

    function collectFormData() {
        const partyName = (window.UniversalCustomerSearch ? window.UniversalCustomerSearch.getValue('dcn-party-search') : null) || document.getElementById('dcn-party-name')?.value?.trim() || noteState.partyName;
        const address = document.getElementById('dcn-address')?.value || noteState.address;
        const contactPerson = document.getElementById('dcn-contact-person')?.value || noteState.contactPerson;
        const phoneNo = document.getElementById('dcn-phone-no')?.value || noteState.phoneNo;
        const gstin = document.getElementById('dcn-gstin')?.value || noteState.gstin;
        const revCharge = document.getElementById('dcn-rev-charge')?.value || noteState.revCharge;
        const shipTo = document.getElementById('dcn-ship-to')?.value || noteState.shipTo;
        const placeOfSupply = document.getElementById('dcn-pos')?.value || noteState.placeOfSupply;

        const docType = document.getElementById('dcn-doc-type')?.value || noteState.docType;
        const noteType = document.getElementById('dcn-note-type')?.value || noteState.noteType;
        const prefix = document.getElementById('dcn-prefix')?.value || noteState.prefix;
        const seqNo = document.getElementById('dcn-seqno')?.value || noteState.seqNo;
        const postfix = document.getElementById('dcn-postfix')?.value || noteState.postfix;
        const noteDate = document.getElementById('dcn-note-date')?.value || noteState.noteDate;

        const invoiceNo = document.getElementById('dcn-invoice-no')?.value || noteState.invoiceNo;
        const invoiceDate = document.getElementById('dcn-invoice-date')?.value || noteState.invoiceDate;
        const challanNo = document.getElementById('dcn-challan-no')?.value || noteState.challanNo;
        const challanDate = document.getElementById('dcn-challan-date')?.value || noteState.challanDate;
        const lrNo = document.getElementById('dcn-lr-no')?.value || noteState.lrNo;
        const ewayNo = document.getElementById('dcn-eway-no')?.value || noteState.ewayNo;
        const deliveryMode = document.getElementById('dcn-delivery')?.value || noteState.deliveryMode;
        const remarks = document.getElementById('dcn-remarks')?.value || noteState.remarks;

        const totals = calculateTotals();
        const fullNoteNo = `${prefix}${seqNo}${postfix}`;

        return {
            id: fullNoteNo,
            type: noteState.type,
            docType,
            noteType,
            fullNoteNo,
            prefix,
            seqNo,
            postfix,
            date: noteDate,
            noteDate,
            partyName,
            vendor: partyName,
            customer: partyName,
            address,
            contactPerson,
            phoneNo,
            gstin,
            revCharge,
            shipTo,
            placeOfSupply,
            invoiceNo,
            poId: invoiceNo,
            originalInvoiceId: invoiceNo,
            invoiceDate,
            challanNo,
            challanDate,
            lrNo,
            ewayNo,
            deliveryMode,
            remarks,
            items: noteState.items.map(i => i.name || 'Materials').join(', '),
            itemsList: noteState.items,
            reason: noteState.items.map(i => i.note).filter(Boolean).join('; ') || 'Goods Returned / Adjusted',
            amount: totals.grandTotal,
            creditAmount: totals.grandTotal,
            taxableAmount: totals.grossTaxable,
            taxAmount: totals.totalItemTax,
            discountMode: noteState.discountMode,
            additionalCharges: noteState.additionalCharges,
            tcsRate: noteState.tcsRate,
            bottomDiscount: noteState.bottomDiscount,
            roundOff: totals.roundDiff,
            status: 'Approved',
            refundMode: isDebit ? 'Debit Note (Vendor Account)' : 'Credit Note (Customer Ledger)',
            totalInWords: numberToWordsINR(totals.grandTotal)
        };
    }

    window.saveDcnDraft = () => {
        const data = collectFormData();
        data.status = 'Draft';
        saveNoteToStore(data);
        if (window.showStudioToast) {
            window.showStudioToast(`Draft saved: ${data.id}`);
        }
    };

    window.saveDcnRecord = () => {
        const data = collectFormData();
        if (!data.partyName) {
            alert('Please enter M/S. Party Name');
            return;
        }
        saveNoteToStore(data);
        if (window.showStudioToast) {
            window.showStudioToast(`✓ ${isDebit ? 'Debit Note' : 'Credit Note'} ${data.id} recorded successfully!`);
        }
        if (typeof onSaved === 'function') {
            onSaved(data);
        } else {
            window.exitDebitCreditNote();
        }
    };

    window.saveAndPrintDcn = () => {
        const data = collectFormData();
        saveNoteToStore(data);
        window.printDebitCreditNote(data);
    };

    function saveNoteToStore(data) {
        const store = window.Store || Store;
        if (isDebit) {
            if (!store.state.purchaseReturns) store.state.purchaseReturns = [];
            const idx = store.state.purchaseReturns.findIndex(r => r.id === data.id);
            if (idx >= 0) {
                store.state.purchaseReturns[idx] = data;
            } else {
                store.state.purchaseReturns.unshift(data);
            }
        } else {
            if (!store.state.salesReturns) store.state.salesReturns = [];
            const idx = store.state.salesReturns.findIndex(r => r.id === data.id);
            if (idx >= 0) {
                store.state.salesReturns[idx] = data;
            } else {
                store.state.salesReturns.unshift(data);
            }
        }
        store.saveState();
        if (typeof store.notify === 'function') store.notify();
    }

    renderUI();
    return container;
}

// Global Printable Template
if (typeof window !== 'undefined') {
    window.printDebitCreditNote = function(note) {
        const isDebit = note.type === 'debit';
        const title = isDebit ? 'DEBIT NOTE' : 'CREDIT NOTE';
        const printWindow = window.open('', '_blank', 'width=900,height=750');
        if (!printWindow) {
            alert('Please allow popups to view printable voucher.');
            return;
        }

        const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>${title} - ${note.id || 'VOUCHER'}</title>
            <style>
                body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; margin: 0; padding: 25px; font-size: 13px; line-height: 1.4; }
                .voucher-box { border: 2px solid #0f172a; padding: 20px; max-width: 820px; margin: 0 auto; }
                .v-header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0f172a; padding-bottom: 12px; margin-bottom: 15px; }
                .v-company h2 { margin: 0; font-size: 22px; font-weight: 800; color: #0f172a; }
                .v-company p { margin: 2px 0 0; font-size: 11px; color: #64748b; }
                .v-title-block { text-align: right; }
                .v-title { font-size: 20px; font-weight: 800; color: #0f172a; letter-spacing: 1px; }
                .v-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px; }
                .v-card { border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; }
                .v-card h4 { margin: 0 0 6px; font-size: 11px; text-transform: uppercase; color: #64748b; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
                .v-table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }
                .v-table th { background: #f1f5f9; border: 1px solid #cbd5e1; padding: 8px; font-size: 11px; text-transform: uppercase; }
                .v-table td { border: 1px solid #cbd5e1; padding: 8px; font-size: 12px; }
                .v-yellow-row { background: #fef08a; font-weight: bold; }
                .v-totals { display: flex; justify-content: space-between; align-items: flex-start; margin-top: 10px; }
                .v-words { font-weight: 700; font-size: 12px; max-width: 55%; color: #0f172a; border-left: 3px solid #0f172a; padding-left: 8px; }
                .v-gt-box { text-align: right; width: 38%; }
                .v-gt-banner { background: #fef08a; padding: 10px; border: 1px solid #ca8a04; font-weight: 800; font-size: 16px; margin-top: 8px; display: flex; justify-content: space-between; }
                .v-signatures { display: flex; justify-content: space-between; margin-top: 50px; padding-top: 20px; border-top: 1px dashed #cbd5e1; }
                .v-sig-block { text-align: center; width: 200px; }
                .v-sig-line { border-top: 1px solid #0f172a; margin-top: 40px; font-size: 11px; font-weight: 600; padding-top: 4px; }
                @media print {
                    body { padding: 0; }
                    .no-print { display: none; }
                }
            </style>
        </head>
        <body>
            <div class="no-print" style="margin-bottom: 15px; text-align: right;">
                <button onclick="window.print()" style="padding: 8px 18px; font-weight: bold; background: #059669; color: white; border: none; border-radius: 4px; cursor: pointer;">Print Now</button>
                <button onclick="window.close()" style="padding: 8px 14px; margin-left: 6px; background: #e2e8f0; border: none; border-radius: 4px; cursor: pointer;">Close</button>
            </div>

            <div class="voucher-box">
                <div class="v-header">
                    <div class="v-company">
                        <h2>STYLO STEEL DOORS & WINDOWS</h2>
                        <p>NH-66, Near Bypass Junction, Kozhikode, Kerala 673001</p>
                        <p>GSTIN: 32AABCS1429M1Z8 | Phone: +91 98470 12345</p>
                    </div>
                    <div class="v-title-block">
                        <div class="v-title">${title}</div>
                        <div style="font-weight: bold; font-family: monospace; font-size: 14px; margin-top: 4px;">${note.id}</div>
                        <div style="color: #64748b; font-size: 12px;">Date: ${note.date || note.noteDate}</div>
                    </div>
                </div>

                <div class="v-grid">
                    <div class="v-card">
                        <h4>${isDebit ? 'To (Supplier / Vendor)' : 'To (Customer)'}</h4>
                        <div style="font-weight: 700; font-size: 13px; color: #0f172a;">${note.partyName || note.vendor || note.customer || '-'}</div>
                        <div style="margin-top: 4px; color: #475569;">${note.address || '-'}</div>
                        <div style="margin-top: 4px; font-size: 11px;">GSTIN: <strong>${note.gstin || '-'}</strong> | Place of Supply: <strong>${note.placeOfSupply || '32-Kerala'}</strong></div>
                    </div>
                    <div class="v-card">
                        <h4>Reference Details</h4>
                        <div>Against Invoice: <strong>${note.invoiceNo || note.poId || '-'}</strong></div>
                        <div>Invoice Date: <strong>${note.invoiceDate || '-'}</strong></div>
                        <div>Challan No: <strong>${note.challanNo || '-'}</strong> | L.R. No: <strong>${note.lrNo || '-'}</strong></div>
                        <div>Delivery Mode: <strong>${note.deliveryMode || '-'}</strong></div>
                    </div>
                </div>

                <table class="v-table">
                    <thead>
                        <tr>
                            <th style="width: 35px; text-align: center;">Sr</th>
                            <th>Description of Goods / Services</th>
                            <th style="width: 70px;">HSN</th>
                            <th style="width: 50px; text-align: right;">Qty</th>
                            <th style="width: 50px;">UOM</th>
                            <th style="width: 80px; text-align: right;">Price</th>
                            <th style="width: 60px; text-align: right;">Disc</th>
                            <th style="width: 70px; text-align: center;">IGST</th>
                            <th style="width: 90px; text-align: right;">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${(note.itemsList || []).map((it, idx) => `
                            <tr>
                                <td style="text-align: center;">${idx + 1}</td>
                                <td>
                                    <strong>${it.name || 'Materials'}</strong>
                                    ${it.note ? `<div style="font-size: 11px; color: #64748b; font-style: italic;">${it.note}</div>` : ''}
                                </td>
                                <td>${it.hsn || '-'}</td>
                                <td style="text-align: right;">${it.qty || 1}</td>
                                <td>${it.uom || 'NOS'}</td>
                                <td style="text-align: right;">${Number(it.price || 0).toFixed(2)}</td>
                                <td style="text-align: right;">${Number(it.discount || 0).toFixed(2)}</td>
                                <td style="text-align: center;">${it.igstRate || 0}%</td>
                                <td style="text-align: right; font-weight: bold;">${Number(it.total || 0).toFixed(2)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>

                <div class="v-totals">
                    <div class="v-words">
                        <div>Amount Chargeable (in words):</div>
                        <div style="margin-top: 4px; font-size: 13px;">${note.totalInWords || numberToWordsINR(note.amount || note.creditAmount)}</div>
                        ${note.remarks ? `<div style="margin-top: 10px; font-size: 11px; font-weight: normal; color: #64748b;">Remarks: ${note.remarks}</div>` : ''}
                    </div>

                    <div class="v-gt-box">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                            <span>Taxable Amount:</span>
                            <span>₹ ${(note.taxableAmount || 0).toFixed(2)}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                            <span>Total Tax:</span>
                            <span>₹ ${(note.taxAmount || 0).toFixed(2)}</span>
                        </div>
                        <div class="v-gt-banner">
                            <span>GRAND TOTAL</span>
                            <span>₹ ${Number(note.amount || note.creditAmount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                        </div>
                    </div>
                </div>

                <div class="v-signatures">
                    <div class="v-sig-block">
                        <div class="v-sig-line">Customer / Receiver's Signature</div>
                    </div>
                    <div class="v-sig-block">
                        <div class="v-sig-line">For Stylo Steel Doors & Windows<br>(Authorized Signatory)</div>
                    </div>
                </div>
            </div>
        </body>
        </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
};
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
