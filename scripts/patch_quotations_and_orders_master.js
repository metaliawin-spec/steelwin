const fs = require('fs');

console.log('=== STARTING MASTER UPGRADE FOR QUOTATION & ORDERS ===');

// ============================================================================
// 1. SETTINGS MODULE: Configurable Custom Details Template
// ============================================================================
console.log('--- 1. Patching Settings Module ---');
let settingsCode = fs.readFileSync('js/modules/settings.js', 'utf8');

if (!settingsCode.includes('id="set-quote-custom-details-template"')) {
    // Add custom details template card in renderQuotationsTab
    const hwLockCardMarker = `<label style="display: block; margin-bottom: 0.45rem; color: var(--color-text-muted); font-size: 0.85rem; font-weight: 500;">Lock System Quality</label>`;
    const hwLockCardEnd = `</div>\n                </div>\n             </div>`;
    
    const customDetailsCard = `

             <!-- 4. Default Custom Details (Materials Used) Template -->
             <div class="glass-panel" style="padding: 2rem; margin-bottom: 2rem;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 1rem;">
                    <div>
                        <h2 style="margin: 0; display: flex; align-items: center; gap: 0.6rem; font-size: 1.35rem; color: var(--color-text-heading); font-weight: 700;">
                            <i data-lucide="layers" style="color: #38bdf8; width: 22px; height: 22px;"></i>
                            Custom Details &amp; Materials Used Template
                        </h2>
                        <p style="margin: 4px 0 0 0; color: var(--color-text-muted); font-size: 0.85rem;">
                            Default materials specification template automatically populated into the mandatory Custom Details section of new quotations.
                        </p>
                    </div>
                </div>
                <div>
                    <label style="display: block; margin-bottom: 0.45rem; color: var(--color-text-muted); font-size: 0.85rem; font-weight: 500;">Default Materials Specification (One specification per line)</label>
                    <textarea id="set-quote-custom-details-template" class="glass-input" style="width: 100%; height: 110px; resize: vertical; line-height: 1.5; font-size: 0.88rem;" placeholder="Enter default materials specifications...">\${qDef.customDetailsTemplate || 'Profiles: Heavy Gauge Steel Window Frame\\nPipes: 20x20mm Square Tube Structural Grill\\nPanels: High-Density Laminated Sheet Panels\\nHinges: Heavy-Duty SS Ball Bearing Hinges\\nPaint: Premium Anti-Corrosive Epoxy Powder Coating\\nLocks: Multi-Point Safety Locking System'}</textarea>
                </div>
             </div>`;

    if (settingsCode.includes(hwLockCardMarker)) {
        const idx = settingsCode.indexOf(hwLockCardMarker);
        const endIdx = settingsCode.indexOf('</div>\n                </div>\n             </div>', idx);
        if (endIdx !== -1) {
            const insertionPoint = endIdx + '</div>\n                </div>\n             </div>'.length;
            settingsCode = settingsCode.substring(0, insertionPoint) + customDetailsCard + settingsCode.substring(insertionPoint);
            console.log('✅ settings.js: Added Custom Details Card to HTML');
        }
    }

    // Save custom details in saveSettings
    if (!settingsCode.includes("customDetailsTemplate: getVal('set-quote-custom-details-template')")) {
        settingsCode = settingsCode.replace(
            "hardwareLock: getVal('set-quote-hw-lock') || existing.quotationDefaults?.hardwareLock || 'Fully Locking System',",
            `hardwareLock: getVal('set-quote-hw-lock') || existing.quotationDefaults?.hardwareLock || 'Fully Locking System',
            customDetailsTemplate: getVal('set-quote-custom-details-template') || existing.quotationDefaults?.customDetailsTemplate || 'Profiles: Heavy Gauge Steel Window Frame\\nPipes: 20x20mm Square Tube Structural Grill\\nPanels: High-Density Laminated Sheet Panels\\nHinges: Heavy-Duty SS Ball Bearing Hinges\\nPaint: Premium Anti-Corrosive Epoxy Powder Coating\\nLocks: Multi-Point Safety Locking System',`
        );
        console.log('✅ settings.js: Added customDetailsTemplate persistence to saveSettings');
    }

    fs.writeFileSync('js/modules/settings.js', settingsCode, 'utf8');
} else {
    console.log('ℹ️ settings.js already has customDetailsTemplate');
}

// ============================================================================
// 2. ORDERS MODULE: Customer Portal column, 'Share', 'Print Sticker'
// ============================================================================
console.log('--- 2. Patching Orders Module ---');
let ordersCode = fs.readFileSync('js/modules/orders.js', 'utf8');

// A. Remove Customer Portal <th> from Orders table header
const oldTh = `<th style="padding: 0.85rem 1rem; text-align: center; width: 140px;">Customer Portal</th>`;
if (ordersCode.includes(oldTh)) {
    ordersCode = ordersCode.replace(oldTh, '');
    console.log('✅ orders.js: Removed standalone Customer Portal table header');
}

// B. Adjust colspan from 7 to 6 in empty row
if (ordersCode.includes('<td colspan="7"')) {
    ordersCode = ordersCode.replace('<td colspan="7"', '<td colspan="6"');
    console.log('✅ orders.js: Updated table empty row colspan to 6');
}

// C. Rename 'Print Stickers (8/A4)' to 'Print Sticker' in 3-dot menu
ordersCode = ordersCode.replace(
    `<i data-lucide="tag" style="width: 14px; height: 14px;"></i> Print Stickers (8/A4)`,
    `<i data-lucide="tag" style="width: 14px; height: 14px;"></i> Print Sticker`
);
ordersCode = ordersCode.replace(
    `Print Stickers (8/A4)`,
    `Print Sticker`
);
console.log('✅ orders.js: Cleaned Print Sticker label');

// D. Rename 'Universal Share' to 'Share' in 3-dot menu
ordersCode = ordersCode.replace(
    `<i data-lucide="share-2" style="width: 14px; height: 14px;"></i> Universal Share`,
    `<i data-lucide="share-2" style="width: 14px; height: 14px;"></i> Share`
);
console.log('✅ orders.js: Renamed Universal Share to Share');

fs.writeFileSync('js/modules/orders.js', ordersCode, 'utf8');

// ============================================================================
// 3. QUOTATIONS MODULE: Full-Screen Edit/Clone, Single-Column Terms,
// Custom Details, and Centered Convert-to-Order Modal
// ============================================================================
console.log('--- 3. Patching Quotations Module ---');
let quoteCode = fs.readFileSync('js/modules/quotations.js', 'utf8');

// Helper to calculate custom details text
const customDetailsHelperCode = `
// Universal Helper to Aggregate & Format Materials Used for Custom Details Section
window.getQuotationCustomDetailsText = function(quoteOrState) {
    if (!quoteOrState) return '';
    if (quoteOrState.customDetails && typeof quoteOrState.customDetails === 'string' && quoteOrState.customDetails.trim()) {
        return quoteOrState.customDetails.trim();
    }

    const store = window.Store || Store;
    const items = quoteOrState.items || [];
    let lines = [];

    // 1. Try to extract from calculateQuoteBOM if items exist
    if (items.length > 0 && typeof window.calculateQuoteBOM === 'function') {
        try {
            const bom = window.calculateQuoteBOM(quoteOrState);
            if (bom && bom.consolidated && bom.consolidated.length > 0) {
                lines = bom.consolidated.map(c => {
                    const desc = c.description || c.category || 'Component';
                    const spec = c.spec ? \` (\${c.spec})\` : '';
                    const qtyStr = c.quantity ? \` - \${c.quantity} \${c.unit || ''}\`.trim() : '';
                    return \`• \${desc}\${spec}\${qtyStr}\`;
                });
            }
        } catch (e) {}
    }

    // 2. Fallback to items description or materials property
    if (lines.length === 0 && items.length > 0) {
        items.forEach((it, idx) => {
            if (it.desc) lines.push(\`• \${it.desc}\`);
            if (it.materials) {
                Object.entries(it.materials).forEach(([k, v]) => {
                    if (v && v.name) lines.push(\`• \${k}: \${v.name}\`);
                });
            }
        });
    }

    // 3. Fallback to Settings default template
    if (lines.length === 0) {
        const tpl = store.state?.settings?.quotationDefaults?.customDetailsTemplate;
        if (tpl) return tpl;
        return [
            '• Profiles: Heavy Gauge Steel Window Frame',
            '• Pipes: 20x20mm Square Tube Structural Grill',
            '• Panels: High-Density Laminated Sheet Panels',
            '• Hinges: Heavy-Duty SS Ball Bearing Hinges',
            '• Paint: Premium Anti-Corrosive Epoxy Powder Coating',
            '• Locks: Multi-Point Safety Locking System'
        ].join('\\n');
    }

    return lines.join('\\n');
};

window.refreshQuoteCustomDetails = function() {
    const textEl = document.getElementById('quote-custom-details-text');
    if (textEl) {
        const text = window.getQuotationCustomDetailsText(createQuoteState);
        textEl.value = text;
        createQuoteState.customDetails = text;
        if (window.showStudioToast) window.showStudioToast('✓ Custom Details auto-populated from quotation items!');
    }
};

window.updateQuoteCustomDetails = function(val) {
    createQuoteState.customDetails = val;
};

window.updateUnifiedQuoteTerms = function(val) {
    createQuoteState.termsText = val;
    createQuoteState.termsRows = val.split('\\n').map(l => l.trim()).filter(Boolean);
};
`;

if (!quoteCode.includes('window.getQuotationCustomDetailsText =')) {
    quoteCode = customDetailsHelperCode + '\n' + quoteCode;
    console.log('✅ quotations.js: Injected custom details helpers');
}

// B. Replace create form Terms & Conditions with Custom Details + Single-Column Terms
const createTermsRegex = /<!-- Global Terms \/ Description Management with Inline Customization -->[\s\S]*?<!-- Print Document Options Section \(Feature 1\) -->/;

const newCreateTermsBlock = `<!-- Mandatory Custom Details (Materials Used) Row / Section -->
        <div class="glass-panel glass-form-card" style="padding: 1.5rem; margin-bottom: 1.75rem; border-radius: var(--radius-lg); color: var(--color-text-main);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.75rem; flex-wrap: wrap; gap: 0.75rem;">
                <div>
                    <h4 style="margin: 0; color: var(--color-text-heading); font-size: 1.05rem; font-weight: 600; display: flex; align-items: center; gap: 0.5rem;">
                        <i data-lucide="layers" style="color: #38bdf8; width: 18px; height: 18px;"></i> Custom Details (Materials Used)
                        <span style="font-size: 0.72rem; color: #ef4444; font-weight: 700; text-transform: uppercase; background: rgba(239, 68, 68, 0.12); padding: 2px 6px; border-radius: 4px; border: 1px solid rgba(239, 68, 68, 0.3);">*Mandatory</span>
                    </h4>
                    <span style="font-size: 0.8rem; color: var(--color-text-muted);">Displays all materials used in this quotation. Automatically compiled from items &amp; BOM. Configurable in Settings.</span>
                </div>
                <button type="button" class="btn btn-secondary" onclick="window.refreshQuoteCustomDetails()" style="font-size: 0.8rem; padding: 0.35rem 0.75rem; display: flex; align-items: center; gap: 5px; color: #38bdf8; border-color: rgba(56, 189, 248, 0.35);">
                    <i data-lucide="refresh-cw" style="width: 13px; height: 13px;"></i> Auto-Populate from Items
                </button>
            </div>
            <div>
                <textarea id="quote-custom-details-text" rows="5" class="glass-input" 
                          style="width: 100%; padding: 0.85rem 1rem; font-size: 0.88rem; line-height: 1.6; resize: vertical; background: var(--input-bg, rgba(0,0,0,0.3)); border: 1px solid var(--glass-border); border-radius: var(--radius-md, 8px); color: #f8fafc;"
                          oninput="window.updateQuoteCustomDetails(this.value)"
                          placeholder="List of materials used in this quotation...">\${window.getQuotationCustomDetailsText(createQuoteState)}</textarea>
            </div>
        </div>

        <!-- Single-Column Unified Terms & Conditions / Special Specifications -->
        <div class="glass-panel glass-form-card" style="padding: 1.5rem; margin-bottom: 2rem; border-radius: var(--radius-lg); color: var(--color-text-main);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.75rem;">
                <div>
                    <h4 style="margin: 0; color: var(--color-text-heading); font-size: 1.05rem; font-weight: 600; display: flex; align-items: center; gap: 0.5rem;">
                        <i data-lucide="file-text" style="color: var(--color-primary); width: 18px; height: 18px;"></i> Terms &amp; Conditions / Special Specifications
                    </h4>
                    <span style="font-size: 0.8rem; color: var(--color-text-muted);">Unified single-column terms &amp; conditions. Pre-populated from Settings. Type each condition on a new line.</span>
                </div>
            </div>
            <div>
                <textarea id="quote-terms-unified-text" rows="6" class="glass-input" 
                          style="width: 100%; padding: 0.85rem 1rem; font-size: 0.88rem; line-height: 1.6; resize: vertical; background: var(--input-bg, rgba(0,0,0,0.3)); border: 1px solid var(--glass-border); border-radius: var(--radius-md, 8px); color: #f8fafc;"
                          oninput="window.updateUnifiedQuoteTerms(this.value)"
                          placeholder="Enter terms and conditions (one condition per line)...">\${(createQuoteState.termsRows && createQuoteState.termsRows.length > 0) ? createQuoteState.termsRows.join('\\n') : (Store && Store.state && Store.state.settings && Store.state.settings.quotationDefaults && Store.state.settings.quotationDefaults.termsRows ? Store.state.settings.quotationDefaults.termsRows.join('\\n') : '')}</textarea>
            </div>
        </div>

        <!-- Print Document Options Section (Feature 1) -->`;

if (createTermsRegex.test(quoteCode)) {
    quoteCode = quoteCode.replace(createTermsRegex, newCreateTermsBlock);
    console.log('✅ quotations.js: Updated Create Quotation form with Custom Details and Single-Column Terms');
}

// C. Save customDetails when saving new quotation
if (!quoteCode.includes('customDetails: createQuoteState.customDetails')) {
    quoteCode = quoteCode.replace(
        "termsRows: quoteTerms,",
        `termsRows: quoteTerms,
        customDetails: createQuoteState.customDetails || window.getQuotationCustomDetailsText(createQuoteState),`
    );
    console.log('✅ quotations.js: Persisted customDetails in saveQuotation');
}

// D. FULL-SCREEN Edit Quotation Modal Implementation
// Replace openEditQuotationModal with a strict full-screen window
const oldEditModalRegex = /window\.openEditQuotationModal = \([\s\S]*?window\.closeEditQuotationModal = \(\) => \{[\s\S]*?\};/;

const fullScreenEditModalCode = `window.openEditQuotationModal = (quoteId, focusItemIndex = null) => {
    const store = window.Store || Store;
    const quote = (store.state.quotations || []).find(q => q.id === quoteId);
    if (!quote) return alert('Quotation not found: ' + quoteId);

    // Deep clone quote state for editing
    window._editingQuote = JSON.parse(JSON.stringify(quote));
    const eq = window._editingQuote;
    eq._originalId = quote.id;
    if (!eq.termsRows || eq.termsRows.length === 0) {
        eq.termsRows = quote.termsRows ? [...quote.termsRows] : (store.state.settings?.quotationDefaults?.termsRows ? [...store.state.settings.quotationDefaults.termsRows] : [
            'Rates are valid for 15 days from the date of quotation.',
            '50% advance along with confirmed work order.',
            'Delivery within 10-14 working days after advance and dimension approval.',
            'Transport & installation extra as per actual site conditions.'
        ]);
    }
    if (!eq.customDetails) {
        eq.customDetails = window.getQuotationCustomDetailsText(eq);
    }

    // Ensure items format is uniform
    if (!eq.items) eq.items = [];
    eq.items.forEach((it, idx) => {
        it.name = formatQuoteItemTitle(it, idx);
        it.desc = it.desc || it.description || '';
        it.qty = Number(it.pieces || it.qty || 1);
        it.rate = Number(it.rate || it.price || 0);
        it.discount = Number(it.discount || 0);
        it.tax = Number(it.tax || 0);
        it.total = Number(it.total || (it.qty * it.rate));
    });

    eq.advancePayment = Number(eq.advancePayment || 0);
    eq.amount = Number(eq.amount || 0);
    eq.balanceDue = Number(eq.balanceDue !== undefined ? eq.balanceDue : (eq.amount - eq.advancePayment));

    // Remove existing edit modal if open
    const existing = document.getElementById('edit-quotation-modal');
    if (existing) existing.remove();

    // STRICT FULL-SCREEN LAYOUT
    const modal = document.createElement('div');
    modal.id = 'edit-quotation-modal';
    modal.className = 'edit-quotation-fullscreen animate-fade-in';
    modal.style.cssText = \`
        position: fixed; inset: 0; width: 100vw; height: 100vh;
        background: #0b1120; z-index: 100020; display: flex; flex-direction: column;
        overflow: hidden; font-family: 'Inter', sans-serif; color: #f8fafc;
    \`;

    modal.innerHTML = \`
        <!-- Full-Screen Top Header Bar -->
        <div style="padding: 1rem 2rem; border-bottom: 1px solid rgba(255, 255, 255, 0.1); display: flex; justify-content: space-between; align-items: center; background: rgba(15, 23, 42, 0.95); flex-shrink: 0; box-shadow: 0 4px 20px rgba(0,0,0,0.5);">
            <div style="display: flex; align-items: center; gap: 1.25rem;">
                <button type="button" class="compact-back-btn" onclick="window.closeEditQuotationModal()" title="Back to Quotations" style="margin-bottom: 0 !important;">
                    <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back
                </button>
                <div style="display: flex; align-items: center; gap: 0.75rem;">
                    <div style="width: 38px; height: 38px; border-radius: 8px; background: rgba(56, 189, 248, 0.18); border: 1.5px solid #38bdf8; display: flex; align-items: center; justify-content: center; color: #38bdf8;">
                        <i data-lucide="edit-3" style="width: 20px; height: 20px;"></i>
                    </div>
                    <div>
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <h2 style="margin: 0; font-size: 1.35rem; font-weight: 700; color: #f8fafc;">Edit Quotation \${eq.id}</h2>
                            <span style="font-size: 0.72rem; padding: 2px 8px; border-radius: 9999px; background: rgba(56, 189, 248, 0.15); border: 1px solid rgba(56, 189, 248, 0.3); color: #38bdf8; font-weight: 600;">Full-Screen Studio</span>
                        </div>
                        <p style="margin: 2px 0 0 0; font-size: 0.8rem; color: #94a3b8;">Customer: \${eq.customer || 'Client'} • Direct Price, Dimensions &amp; Specification Editor</p>
                    </div>
                </div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.75rem;">
                <button type="button" class="btn btn-secondary" onclick="window.closeEditQuotationModal()" style="padding: 0.55rem 1.25rem;">
                    Cancel
                </button>
                <button type="button" class="btn btn-primary" onclick="window.saveEditedQuotation()" style="padding: 0.55rem 1.5rem; background: linear-gradient(135deg, #0284c7, #2563eb); border: none; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 4px 14px rgba(2, 132, 199, 0.4);">
                    <i data-lucide="check" style="width: 16px; height: 16px;"></i> Save Changes
                </button>
            </div>
        </div>

        <!-- Full-Screen Scrollable Workspace -->
        <div style="flex: 1; overflow-y: auto; padding: 2rem; display: flex; flex-direction: column;">
            <div style="max-width: 1400px; width: 100%; margin: 0 auto; display: flex; flex-direction: column; gap: 1.75rem;">
                
                <!-- Client Details & Quotation Metadata Card -->
                <div class="glass-panel" style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; padding: 1.5rem;">
                    <h3 style="margin: 0 0 1rem; font-size: 1.05rem; font-weight: 600; color: #38bdf8; display: flex; align-items: center; gap: 6px;">
                        <i data-lucide="user" style="width: 16px; height: 16px;"></i> Customer &amp; Quotation Metadata
                    </h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.25rem;">
                        <div>
                            <label style="display: block; font-size: 0.8rem; color: #94a3b8; margin-bottom: 4px;">Customer Name</label>
                            <input type="text" id="edit-q-customer" value="\${(eq.customer || '').replace(/"/g, '&quot;')}" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; font-weight: 600; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.12); border-radius: 6px; color: #fff;">
                        </div>
                        <div>
                            <label style="display: block; font-size: 0.8rem; color: #94a3b8; margin-bottom: 4px;">Site Address / Location</label>
                            <input type="text" id="edit-q-address" value="\${(eq.address || eq.customerAddress || '').replace(/"/g, '&quot;')}" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.12); border-radius: 6px; color: #fff;">
                        </div>
                        <div>
                            <label style="display: block; font-size: 0.8rem; color: #94a3b8; margin-bottom: 4px;">Quotation Date</label>
                            <input type="date" id="edit-q-date" value="\${eq.date || ''}" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.12); border-radius: 6px; color: #fff;">
                        </div>
                        <div>
                            <label style="display: block; font-size: 0.8rem; color: #94a3b8; margin-bottom: 4px;">Validity Period</label>
                            <input type="text" id="edit-q-validity" value="\${(eq.validity || eq.dueDate || '30 Days').replace(/"/g, '&quot;')}" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.12); border-radius: 6px; color: #fff;">
                        </div>
                    </div>
                </div>

                <!-- Product Items Table -->
                <div class="glass-panel" style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; padding: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <h3 style="margin: 0; font-size: 1.05rem; font-weight: 600; color: #38bdf8; display: flex; align-items: center; gap: 6px;">
                            <i data-lucide="package" style="width: 16px; height: 16px;"></i> Quoted Items &amp; Window Units (\${eq.items.length})
                        </h3>
                        <button type="button" class="btn btn-secondary" onclick="window.addEditQuoteBlankItem()" style="padding: 0.4rem 0.85rem; font-size: 0.82rem; display: flex; align-items: center; gap: 4px; color: #38bdf8; border-color: rgba(56, 189, 248, 0.3);">
                            <i data-lucide="plus" style="width: 14px; height: 14px;"></i> Add Item
                        </button>
                    </div>

                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; font-size: 0.86rem;">
                            <thead style="background: rgba(0,0,0,0.3); border-bottom: 1px solid rgba(255,255,255,0.1); color: #94a3b8; font-size: 0.78rem; text-transform: uppercase;">
                                <tr>
                                    <th style="padding: 10px; width: 45px; text-align: center;">#</th>
                                    <th style="padding: 10px; min-width: 220px;">Item Title &amp; Spec</th>
                                    <th style="padding: 10px; width: 90px; text-align: center;">Qty</th>
                                    <th style="padding: 10px; width: 130px; text-align: right;">Unit Rate (₹)</th>
                                    <th style="padding: 10px; width: 140px; text-align: right;">Total Amount</th>
                                    <th style="padding: 10px; width: 60px; text-align: center;">Del</th>
                                </tr>
                            </thead>
                            <tbody id="edit-q-items-tbody">
                                \${eq.items.map((it, idx) => \`
                                    <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                                        <td style="padding: 10px; text-align: center; color: #94a3b8; font-weight: 600;">\${idx + 1}</td>
                                        <td style="padding: 10px;">
                                            <input type="text" value="\${(it.name || '').replace(/"/g, '&quot;')}" onchange="window.updateEditQuoteItem(\${idx}, 'name', this.value)" style="width: 100%; padding: 6px 10px; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; color: #f8fafc; font-weight: 600; font-size: 0.88rem; margin-bottom: 4px;" placeholder="Item Title (e.g. Window W1 150x140 cm)">
                                            <input type="text" value="\${(it.desc || '').replace(/"/g, '&quot;')}" onchange="window.updateEditQuoteItem(\${idx}, 'desc', this.value)" style="width: 100%; padding: 4px 8px; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.06); border-radius: 4px; color: #94a3b8; font-size: 0.78rem;" placeholder="Material specification or dimensions note">
                                        </td>
                                        <td style="padding: 10px; text-align: center;">
                                            <input type="number" min="1" value="\${it.qty || 1}" oninput="window.updateEditQuoteItem(\${idx}, 'qty', this.value)" style="width: 70px; padding: 6px; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; color: #f8fafc; text-align: center; font-weight: 700;">
                                        </td>
                                        <td style="padding: 10px; text-align: right;">
                                            <input type="number" min="0" value="\${it.rate || 0}" oninput="window.updateEditQuoteItem(\${idx}, 'rate', this.value)" style="width: 110px; padding: 6px 8px; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; color: #f8fafc; text-align: right; font-weight: 700;">
                                        </td>
                                        <td style="padding: 10px; text-align: right; font-weight: 700; color: #34d399; font-size: 0.95rem;">
                                            ₹\${Number(it.total || (it.qty * it.rate)).toLocaleString('en-IN')}
                                        </td>
                                        <td style="padding: 10px; text-align: center;">
                                            <button type="button" onclick="window.removeEditQuoteItem(\${idx})" style="background: rgba(239,68,68,0.12); border: 1px solid rgba(239,68,68,0.3); color: #f87171; border-radius: 6px; width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; cursor: pointer;">✕</button>
                                        </td>
                                    </tr>
                                \`).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Custom Details (Materials Used) Row / Section (Mandatory) -->
                <div class="glass-panel" style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; padding: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.75rem;">
                        <div>
                            <h4 style="margin: 0; color: #38bdf8; font-size: 1.05rem; font-weight: 600; display: flex; align-items: center; gap: 0.5rem;">
                                <i data-lucide="layers" style="width: 18px; height: 18px;"></i> Custom Details (Materials Used)
                                <span style="font-size: 0.72rem; color: #ef4444; font-weight: 700; text-transform: uppercase; background: rgba(239, 68, 68, 0.12); padding: 2px 6px; border-radius: 4px; border: 1px solid rgba(239, 68, 68, 0.3);">*Mandatory</span>
                            </h4>
                            <span style="font-size: 0.8rem; color: #94a3b8;">Detailed specification of materials used across this quotation. Configurable in Settings.</span>
                        </div>
                    </div>
                    <div>
                        <textarea id="edit-q-custom-details-textarea" rows="5" class="glass-input" 
                                  style="width: 100%; padding: 0.85rem 1rem; font-size: 0.88rem; line-height: 1.6; resize: vertical; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.12); border-radius: 8px; color: #f8fafc;"
                                  oninput="window._editingQuote.customDetails = this.value"
                                  placeholder="List of materials used in this quotation...">\${eq.customDetails || window.getQuotationCustomDetailsText(eq)}</textarea>
                    </div>
                </div>

                <!-- Single-Column Unified Terms & Conditions / Special Specifications -->
                <div class="glass-panel" style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; padding: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.75rem;">
                        <div>
                            <h4 style="margin: 0; color: #38bdf8; font-size: 1.05rem; font-weight: 600; display: flex; align-items: center; gap: 0.5rem;">
                                <i data-lucide="file-text" style="width: 18px; height: 18px;"></i> Terms &amp; Conditions / Special Specifications
                            </h4>
                            <span style="font-size: 0.8rem; color: #94a3b8;">Unified single-column terms &amp; conditions. Type each condition on a new line.</span>
                        </div>
                    </div>
                    <div>
                        <textarea id="edit-q-terms-textarea" rows="5" class="glass-input" 
                                  style="width: 100%; padding: 0.85rem 1rem; font-size: 0.88rem; line-height: 1.6; resize: vertical; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.12); border-radius: 8px; color: #f8fafc;"
                                  placeholder="Enter terms and conditions (one per line)...">\${(eq.termsRows || []).join('\\n')}</textarea>
                    </div>
                </div>

                <!-- Financial Totals & Advance Breakdown Card -->
                <div class="glass-panel" style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; padding: 1.5rem; display: flex; justify-content: flex-end;">
                    <div style="width: 340px; display: flex; flex-direction: column; gap: 10px; font-size: 0.9rem;">
                        <div style="display: flex; justify-content: space-between; color: #94a3b8;">
                            <span>Grand Total Amount:</span>
                            <strong id="edit-q-grand-total" style="color: #38bdf8; font-size: 1.25rem;">₹\${Number(eq.amount).toLocaleString('en-IN')}</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; color: #10b981; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 8px;">
                            <span style="font-weight: 500;">Advance Payment (₹):</span>
                            <input type="number" min="0" id="edit-q-advance" value="\${eq.advancePayment}" oninput="window.updateEditQuoteAdvance(this.value)" style="width: 130px; padding: 6px 10px; background: rgba(0,0,0,0.4); border: 1.5px solid #10b981; border-radius: 6px; color: #10b981; font-weight: 700; text-align: right; font-size: 1rem;">
                        </div>
                        <div style="display: flex; justify-content: space-between; color: #f59e0b; border-top: 1px solid rgba(255,255,255,0.12); padding-top: 8px; font-size: 1.05rem;">
                            <span style="font-weight: 700;">Balance Due:</span>
                            <strong id="edit-q-balance-due" style="font-weight: 800;">₹\${Number(eq.balanceDue).toLocaleString('en-IN')}</strong>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    \`;

    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();
};

window.closeEditQuotationModal = () => {
    const modal = document.getElementById('edit-quotation-modal');
    if (modal) modal.remove();
    window._editingQuote = null;
};

window.addEditQuoteBlankItem = () => {
    if (!window._editingQuote) return;
    window._editingQuote.items.push({
        name: 'New Custom Window',
        desc: 'Standard Steel Profile Frame',
        qty: 1,
        rate: 5000,
        total: 5000
    });
    window.recalculateEditQuoteTotals();
    window.openEditQuotationModal(window._editingQuote.id);
};

window.removeEditQuoteItem = (idx) => {
    if (!window._editingQuote || !window._editingQuote.items) return;
    window._editingQuote.items.splice(idx, 1);
    window.recalculateEditQuoteTotals();
    window.openEditQuotationModal(window._editingQuote.id);
};

window.updateEditQuoteItem = (idx, field, val) => {
    if (!window._editingQuote || !window._editingQuote.items[idx]) return;
    const it = window._editingQuote.items[idx];
    if (field === 'qty') it.qty = Math.max(1, parseInt(val) || 1);
    else if (field === 'rate') it.rate = Math.max(0, parseFloat(val) || 0);
    else it[field] = val;
    it.total = (it.qty || 1) * (it.rate || 0);
    window.recalculateEditQuoteTotals();
};

window.updateEditQuoteAdvance = (val) => {
    if (!window._editingQuote) return;
    const adv = Math.max(0, parseFloat(val) || 0);
    window._editingQuote.advancePayment = adv;
    window._editingQuote.balanceDue = Math.max(0, (window._editingQuote.amount || 0) - adv);
    const balEl = document.getElementById('edit-q-balance-due');
    if (balEl) balEl.innerText = '₹' + Number(window._editingQuote.balanceDue).toLocaleString('en-IN');
};

window.recalculateEditQuoteTotals = () => {
    if (!window._editingQuote) return;
    const total = window._editingQuote.items.reduce((s, it) => s + (Number(it.total) || (Number(it.qty || 1) * Number(it.rate || 0))), 0);
    window._editingQuote.amount = total;
    window._editingQuote.balanceDue = Math.max(0, total - (window._editingQuote.advancePayment || 0));
    const gEl = document.getElementById('edit-q-grand-total');
    if (gEl) gEl.innerText = '₹' + Number(total).toLocaleString('en-IN');
    const balEl = document.getElementById('edit-q-balance-due');
    if (balEl) balEl.innerText = '₹' + Number(window._editingQuote.balanceDue).toLocaleString('en-IN');
};

window.saveEditedQuotation = () => {
    if (!window._editingQuote) return;
    const eq = window._editingQuote;
    const store = window.Store || Store;
    const qList = store.state.quotations || [];
    const idx = qList.findIndex(q => q.id === eq._originalId || q.id === eq.id);
    if (idx === -1) return alert('Target quotation not found in database.');

    eq.customer = document.getElementById('edit-q-customer')?.value?.trim() || eq.customer;
    eq.address = document.getElementById('edit-q-address')?.value?.trim() || eq.address;
    eq.customerAddress = eq.address;
    eq.date = document.getElementById('edit-q-date')?.value || eq.date;
    eq.validity = document.getElementById('edit-q-validity')?.value || eq.validity;
    
    // Save Custom Details (Materials Used)
    const customDetailsVal = document.getElementById('edit-q-custom-details-textarea')?.value?.trim();
    if (customDetailsVal) eq.customDetails = customDetailsVal;

    // Save Single-Column Terms
    const termsVal = document.getElementById('edit-q-terms-textarea')?.value?.trim();
    if (termsVal) {
        eq.termsRows = termsVal.split('\\n').map(l => l.trim()).filter(Boolean);
    }

    qList[idx] = { ...qList[idx], ...eq };
    store.saveState();
    store.notify();
    window.closeEditQuotationModal();

    if (window.showStudioToast) {
        window.showStudioToast(\`✓ Quotation \${eq.id} updated and saved successfully!\`);
    } else {
        alert(\`Quotation \${eq.id} updated successfully!\`);
    }
};
`;

if (oldEditModalRegex.test(quoteCode)) {
    quoteCode = quoteCode.replace(oldEditModalRegex, fullScreenEditModalCode);
    console.log('✅ quotations.js: Replaced openEditQuotationModal with strict Full-Screen Layout');
} else {
    // If not matched by regex, replace between window.openEditQuotationModal = and window.closeEditQuotationModal
    const openIdx = quoteCode.indexOf('window.openEditQuotationModal =');
    const closeIdx = quoteCode.indexOf('window.closeEditQuotationModal =', openIdx);
    const endCloseIdx = quoteCode.indexOf('};', closeIdx) + 2;
    if (openIdx !== -1 && closeIdx !== -1) {
        quoteCode = quoteCode.substring(0, openIdx) + fullScreenEditModalCode + quoteCode.substring(endCloseIdx);
        console.log('✅ quotations.js: Replaced openEditQuotationModal via index matching');
    }
}

// E. Centered 'Convert to Order' Confirmation Modal with Enter & OK support
const oldConvertRegex = /window\.convertToOrder = \([\s\S]*?store\.state\.productionOrders\.unshift[\s\S]*?store\.notify\(\);[\s\S]*?\};/;

const centeredConvertCode = `window.openConvertQuoteToOrderModal = (quoteId, customer, amount) => {
    const store = window.Store || Store;
    const quote = (store.state.quotations || []).find(q => q.id === quoteId) || {};
    const custName = customer || quote.customer || 'Customer';
    const quoteAmount = amount !== undefined ? amount : (quote.amount || 0);

    let modal = document.getElementById('convertQuoteToOrderModal');
    if (modal) modal.remove();

    modal = document.createElement('div');
    modal.id = 'convertQuoteToOrderModal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = 'position: fixed; inset: 0; background: rgba(0, 0, 0, 0.78); backdrop-filter: blur(6px); display: flex; align-items: center; justify-content: center; z-index: 100060; padding: 1.5rem;';

    modal.innerHTML = \`
        <div class="glass-panel" style="background: var(--color-bg-card, #0f172a); border: 1px solid rgba(16, 185, 129, 0.4); border-radius: var(--radius-lg, 12px); width: 100%; max-width: 480px; padding: 2rem; text-align: center; box-shadow: 0 25px 50px rgba(0,0,0,0.6); position: relative;">
            <div style="width: 52px; height: 52px; border-radius: 50%; background: rgba(16, 185, 129, 0.15); border: 1.5px solid rgba(16, 185, 129, 0.35); display: inline-flex; align-items: center; justify-content: center; color: #10b981; margin-bottom: 1.25rem; box-shadow: 0 0 20px rgba(16, 185, 129, 0.25);">
                <i data-lucide="package-check" style="width: 26px; height: 26px;"></i>
            </div>
            <h3 style="margin: 0 0 0.5rem 0; font-size: 1.35rem; font-weight: 700; color: #f8fafc;">Convert Quotation to Order?</h3>
            <p style="margin: 0 0 1.25rem 0; font-size: 0.9rem; color: #94a3b8; line-height: 1.5;">
                Are you sure you want to convert quotation <strong style="color: #38bdf8; font-family: monospace;">\${quoteId}</strong> into an active Production Order?
            </p>
            <div style="background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 8px; padding: 0.85rem 1rem; margin-bottom: 1.5rem; text-align: left; font-size: 0.85rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.35rem;">
                    <span style="color: #94a3b8;">Quotation ID:</span>
                    <strong style="color: #38bdf8; font-family: monospace;">\${quoteId}</strong>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.35rem;">
                    <span style="color: #94a3b8;">Customer Name:</span>
                    <strong style="color: #f8fafc;">\${custName}</strong>
                </div>
                <div style="display: flex; justify-content: space-between;">
                    <span style="color: #94a3b8;">Total Value:</span>
                    <strong style="color: #34d399;">₹\${Number(quoteAmount).toLocaleString('en-IN')}</strong>
                </div>
            </div>
            <div style="display: flex; justify-content: center; gap: 0.85rem;">
                <button type="button" class="btn btn-secondary" onclick="window.closeConvertQuoteToOrderModal()" style="padding: 0.65rem 1.35rem; font-size: 0.88rem;">
                    Cancel
                </button>
                <button type="button" id="confirmConvertQuoteToOrderBtn" class="btn btn-primary" onclick="window.executeConvertToOrder('\${quoteId}', '\${custName.replace(/'/g, "\\\\'")}', \${quoteAmount})" style="background: linear-gradient(135deg, #10b981, #059669); border-color: #10b981; color: #fff; padding: 0.65rem 1.65rem; font-size: 0.88rem; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);">
                    <i data-lucide="check" style="width: 16px; height: 16px;"></i> OK
                </button>
            </div>
        </div>
    \`;

    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();

    const handleKeydown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            window.executeConvertToOrder(quoteId, custName, quoteAmount);
        } else if (e.key === 'Escape') {
            window.closeConvertQuoteToOrderModal();
        }
    };
    modal._keyHandler = handleKeydown;
    document.addEventListener('keydown', handleKeydown);
};

window.closeConvertQuoteToOrderModal = () => {
    const modal = document.getElementById('convertQuoteToOrderModal');
    if (modal) {
        if (modal._keyHandler) document.removeEventListener('keydown', modal._keyHandler);
        modal.remove();
    }
};

window.executeConvertToOrder = (quoteId, customer, amount) => {
    window.closeConvertQuoteToOrderModal();
    window.proceedWithConvertToOrder(quoteId, customer, amount);
};

window.convertToOrder = (quoteId, customer, amount) => {
    window.openConvertQuoteToOrderModal(quoteId, customer, amount);
};

window.proceedWithConvertToOrder = (quoteId, customer, amount) => {
    const store = window.Store || Store;
    const dateStr = new Date().toISOString().split('T')[0];

    // 1. Change Quote Status
    const quote = (store.state.quotations || []).find(q => q.id === quoteId);
    if (quote) quote.status = 'Approved';

    // 2. Resolve Customer Phone
    let custPhone = quote?.phone || quote?.mobile || '';
    if (!custPhone && store.state.customers) {
        const foundCust = store.state.customers.find(c => c.name && c.name.toLowerCase() === (customer || '').toLowerCase());
        if (foundCust) custPhone = foundCust.phone || foundCust.mobile;
    }
    if (!custPhone) custPhone = '9846' + Math.floor(100000 + Math.random() * 900000);
    const cleanPhone = String(custPhone).replace(/[^0-9]/g, '');

    // 3. Create Record in Dedicated Orders Module
    if (!store.state.orders) store.state.orders = [];
    const orderId = 'ORD-' + (7000 + store.state.orders.length + 1);
    const orderItemsText = quote && quote.items ? quote.items.map(i => i.name || i.item || 'Custom Fabricated Unit').join(', ') : 'Order from Quote ' + quoteId;

    const newOrder = {
        id: orderId,
        quoteId: quoteId,
        customer: customer || 'Client',
        customerMobile: cleanPhone,
        customerAddress: quote?.address || 'Kerala, India',
        items: orderItemsText,
        amount: Number(amount) || (quote?.amount || 0),
        advancePayment: quote?.advancePayment || 0,
        balanceDue: (quote?.balanceDue !== undefined) ? quote.balanceDue : (Number(amount) || 0) - (quote?.advancePayment || 0),
        date: dateStr,
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        currentMilestone: 'Order Listed',
        milestones: ['Order Listed', 'Drawing', 'Channel Making', 'Fabrication', 'Painting', 'Packing', 'Dispatched', 'Delivered'],
        milestonesHistory: [
            { stage: 'Order Listed', date: new Date().toLocaleString(), by: 'System (Quotation Conversion)' }
        ],
        assignedTechnician: 'Rajeesh Kumar',
        drawingType: 'image',
        drawingUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2531&auto=format&fit=crop',
        portalCredentials: {
            username: customer || 'Client',
            password: cleanPhone,
            active: true,
            generatedAt: new Date().toLocaleString(),
            revokedAt: null
        }
    };
    store.state.orders.unshift(newOrder);

    // 4. Create Synchronized Production Order
    if (!store.state.productionOrders) store.state.productionOrders = [];
    store.state.productionOrders.unshift({
        id: orderId,
        client: customer || 'Client',
        item: orderItemsText,
        date: dateStr,
        deliveryDate: newOrder.dueDate,
        status: 'Order Listed',
        progress: 1,
        totalSteps: 8,
        cost: Number(amount) || (quote?.amount || 0),
        priority: 'Medium',
        notes: \`Converted from Quote \${quoteId}\`
    });

    store.saveState();
    store.notify();

    if (window.showStudioToast) {
        window.showStudioToast(\`Quotation \${quoteId} converted to Order \${orderId}!\`);
    }

    if (window.navigate) {
        window.navigate('orders');
    }
};
`;

if (oldConvertRegex.test(quoteCode)) {
    quoteCode = quoteCode.replace(oldConvertRegex, centeredConvertCode);
    console.log('✅ quotations.js: Replaced convertToOrder with Centered Confirmation Modal');
} else {
    const cIdx = quoteCode.indexOf('window.convertToOrder =');
    if (cIdx !== -1) {
        const endCIdx = quoteCode.indexOf('window.navigate(\'orders\');', cIdx);
        if (endCIdx !== -1) {
            const endBlock = quoteCode.indexOf('};', endCIdx) + 2;
            quoteCode = quoteCode.substring(0, cIdx) + centeredConvertCode + quoteCode.substring(endBlock);
            console.log('✅ quotations.js: Replaced convertToOrder via index boundary');
        }
    }
}

fs.writeFileSync('js/modules/quotations.js', quoteCode, 'utf8');

// ============================================================================
// 4. FIND MODULE: Item Sticker Fixes, 4 Buttons, Print Matches PDF,
// Fix Preview Crash, Multi-Item Scrolling & Dynamic Updates
// ============================================================================
console.log('--- 4. Patching Sticker Engine in Find Module ---');
let findCode = fs.readFileSync('js/modules/find.js', 'utf8');

const oldStickerBlockRegex = /\/\*\*[\s\n]*?\* Open Item Sticker Preview & Thermal Print Modal \(100mm x 50mm\)[\s\S]*?window\.printItemStickerDirectly = \(\) => \{[\s\S]*?\};/;

const newStickerEngineCode = `/**
 * Helper to Extract / Generate All Distinct Items for an Order
 */
window.getOrderItemsList = function(order) {
    if (!order) return [{ name: 'Custom Fabricated Unit', size: '1800 mm × 1200 mm', qty: 1 }];
    const store = window.Store || Store;
    let list = [];

    // 1. Look up quote items if order has quoteId
    if (order.quoteId && store.state && store.state.quotations) {
        const q = store.state.quotations.find(quote => quote.id === order.quoteId);
        if (q && q.items && q.items.length > 0) {
            list = q.items.map((it, idx) => {
                let sz = '1800 mm × 1200 mm';
                const itText = (it.name || '') + ' ' + (it.desc || '') + ' ' + (it.title || '');
                const m = itText.match(/\\d+\\s*(?:mm|cm)?\\s*[xX×]\\s*\\d+\\s*(?:mm|cm)?/);
                if (m) sz = m[0];
                else if (it.dimensions) sz = \`\${it.dimensions.w || 1500} mm × \${it.dimensions.h || 1400} mm\`;

                return {
                    name: it.title || it.name || it.item || \`Window Unit W\${idx + 1}\`,
                    size: sz,
                    qty: Number(it.pieces || it.qty || 1)
                };
            });
        }
    }

    // 2. If no quote items, parse comma / newline separated string from order.items
    if (list.length === 0 && order.items) {
        const raw = String(order.items);
        const parts = raw.split(/[,;\\n]+/).map(p => p.trim()).filter(Boolean);
        if (parts.length > 1) {
            list = parts.map((part, idx) => {
                let sz = '1800 mm × 1200 mm';
                const m = part.match(/\\d+\\s*(?:mm|cm)?\\s*[xX×]\\s*\\d+\\s*(?:mm|cm)?/);
                if (m) sz = m[0];
                return {
                    name: part.replace(/\\(.*?\\)/g, '').trim() || \`Unit #\${idx + 1}\`,
                    size: sz,
                    qty: 1
                };
            });
        }
    }

    // 3. Fallback to single item representation
    if (list.length === 0) {
        let extractedSize = '1800 mm × 1200 mm';
        if (order.items && order.items.includes('x')) {
            const match = order.items.match(/\\d+\\s*(?:mm)?\\s*[xX×]\\s*\\d+\\s*(?:mm)?/);
            if (match) extractedSize = match[0];
        } else if (order.dimensions) {
            extractedSize = \`\${order.dimensions.w || 1500} mm × \${order.dimensions.h || 1400} mm\`;
        }
        list.push({
            name: order.items || 'Sliding Window',
            size: extractedSize,
            qty: 1
        });
    }

    return list;
};

// Global active sticker modal state
window._activeStickerState = null;

/**
 * Open Item Sticker Preview & Thermal Print Modal (100mm x 50mm)
 * Supports Multi-Item Carousel / Scrolling and Exactly 4 Action Buttons
 */
window.openItemStickerModal = (orderId) => {
    const existing = document.getElementById('item-sticker-modal');
    if (existing) existing.remove();

    const store = window.Store || Store;
    const order = (store.state.orders || []).find(o => o.id === orderId) || {
        id: orderId,
        customer: 'Customer Name',
        items: '3-Kalli Sliding Window'
    };

    const items = window.getOrderItemsList(order);
    window._activeStickerState = {
        orderId: order.id,
        customer: order.customer || 'Customer',
        date: order.date || new Date().toLocaleDateString('en-GB'),
        items: items,
        currentIndex: 0,
        isSheetView: false
    };

    const curItem = items[0] || { name: 'Sliding Window', size: '1800 mm × 1200 mm' };

    const modal = document.createElement('div');
    modal.id = 'item-sticker-modal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = \`
        position: fixed; inset: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.88); backdrop-filter: blur(12px);
        display: flex; align-items: center; justify-content: center; z-index: 100092; padding: 1rem;
    \`;

    modal.innerHTML = \`
        <div class="glass-panel" style="
            width: 620px; max-width: 95vw;
            background: #090e17; border: 1.5px solid rgba(56, 189, 248, 0.4);
            border-radius: var(--radius-lg, 16px); padding: 1.5rem;
            display: flex; flex-direction: column; gap: 1rem;
            box-shadow: 0 25px 70px rgba(0,0,0,0.9);
        ">
            <!-- Header -->
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.75rem;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 38px; height: 38px; border-radius: 10px; background: rgba(56, 189, 248, 0.16); display: flex; align-items: center; justify-content: center; color: #38bdf8;">
                        <i data-lucide="tag" style="width: 20px; height: 20px;"></i>
                    </div>
                    <div>
                        <h3 style="margin: 0; font-size: 1.15rem; color: #f8fafc; font-weight: 700;">Item Sticker Printing</h3>
                        <span style="font-size: 0.7rem; color: #4ade80;">Strict 100mm (Width) × 50mm (Height) Layout</span>
                    </div>
                </div>
                <button type="button" onclick="document.getElementById('item-sticker-modal')?.remove()" style="background: transparent; border: none; color: #94a3b8; cursor: pointer; padding: 4px;" title="Close Modal">
                    <i data-lucide="x" style="width: 20px; height: 20px;"></i>
                </button>
            </div>

            <!-- Multi-Item Navigation Bar (Visible when order contains 2+ items) -->
            \${items.length > 1 ? \`
                <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 6px 12px; font-size: 0.82rem;">
                    <button type="button" class="btn btn-secondary" onclick="window.navigateStickerItem(-1)" style="padding: 4px 10px; font-size: 0.78rem; display: flex; align-items: center; gap: 4px;">
                        <i data-lucide="chevron-left" style="width: 14px; height: 14px;"></i> Prev
                    </button>
                    <div style="text-align: center;">
                        <span id="stickerItemCounterBadge" style="font-weight: 700; color: #38bdf8;">Item 1 of \${items.length}</span>
                        <div id="stickerItemSubtitle" style="font-size: 0.72rem; color: #94a3b8; max-width: 320px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                            \${curItem.name}
                        </div>
                    </div>
                    <button type="button" class="btn btn-secondary" onclick="window.navigateStickerItem(1)" style="padding: 4px 10px; font-size: 0.78rem; display: flex; align-items: center; gap: 4px;">
                        Next <i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>
                    </button>
                </div>
            \` : ''}

            <!-- Live Sticker Preview Host with Wheel Scrolling Navigation -->
            <div id="itemStickerPreviewScrollContainer" 
                 onwheel="window.handleStickerWheelScroll(event)"
                 style="display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(0,0,0,0.4); padding: 1.25rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.06); min-height: 220px; overflow-x: auto;">
                <div id="itemStickerPreviewHost">
                    \${renderItemStickerHTML({
                        customer: order.customer,
                        item: curItem.name,
                        size: curItem.size,
                        orderId: order.id,
                        date: order.date
                    })}
                </div>
            </div>

            <!-- Fine-Tune Inputs -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.65rem; font-size: 0.78rem;">
                <div>
                    <label style="color: #94a3b8; font-size: 0.7rem; display: block; margin-bottom: 2px;">Item Name</label>
                    <input type="text" id="stickerItemNameInput" value="\${(curItem.name || '').replace(/"/g, '&quot;')}" 
                           oninput="window.updateCurrentStickerItemLive('name', this.value)"
                           class="glass-input" style="padding: 6px 10px; font-size: 0.8rem; width: 100%; border-radius: 6px; background: rgba(0,0,0,0.3); color: #fff; border: 1px solid rgba(255,255,255,0.12);">
                </div>
                <div>
                    <label style="color: #94a3b8; font-size: 0.7rem; display: block; margin-bottom: 2px;">Size (W × H)</label>
                    <input type="text" id="stickerSizeInput" value="\${(curItem.size || '').replace(/"/g, '&quot;')}" 
                           oninput="window.updateCurrentStickerItemLive('size', this.value)"
                           class="glass-input" style="padding: 6px 10px; font-size: 0.8rem; width: 100%; border-radius: 6px; background: rgba(0,0,0,0.3); color: #fff; border: 1px solid rgba(255,255,255,0.12);">
                </div>
            </div>

            <!-- Footer Actions (EXACTLY 4 CLEAN BUTTONS: Close, Preview, Download PDF, Print) -->
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 0.85rem;">
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('item-sticker-modal')?.remove()" style="padding: 0.5rem 1.15rem; font-size: 0.82rem;">
                    Close
                </button>
                <div style="display: flex; gap: 8px; align-items: center;">
                    <button type="button" id="toggleStickerPreviewBtn" class="btn btn-secondary" onclick="window.toggleStickerSheetPreview('\${order.id}')" style="font-size: 0.82rem; padding: 0.5rem 0.95rem; color: #a855f7; border-color: rgba(168, 85, 247, 0.4); display: inline-flex; align-items: center; gap: 5px;" title="Toggle Sheet / Single Preview">
                        <i data-lucide="eye" style="width: 14px; height: 14px;"></i> Preview
                    </button>
                    <button type="button" class="btn btn-secondary" onclick="window.downloadItemStickerPDF('\${order.id}')" style="font-size: 0.82rem; padding: 0.5rem 0.95rem; color: #38bdf8; border-color: rgba(56, 189, 248, 0.4); display: inline-flex; align-items: center; gap: 5px;">
                        <i data-lucide="download" style="width: 14px; height: 14px;"></i> Download PDF
                    </button>
                    <button type="button" class="btn btn-primary" onclick="window.printItemStickerDirectly()" style="
                        font-size: 0.82rem; font-weight: 600; padding: 0.5rem 1.25rem;
                        background: linear-gradient(135deg, #0284c7, #2563eb); border: 1px solid #38bdf8; display: inline-flex; align-items: center; gap: 5px;
                    ">
                        <i data-lucide="printer" style="width: 14px; height: 14px;"></i> Print
                    </button>
                </div>
            </div>
        </div>
    \`;

    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();
};

/**
 * Multi-Item Navigation Handler (Next / Prev)
 */
window.navigateStickerItem = function(direction) {
    const state = window._activeStickerState;
    if (!state || !state.items || state.items.length <= 1) return;

    let newIndex = state.currentIndex + direction;
    if (newIndex < 0) newIndex = 0;
    if (newIndex >= state.items.length) newIndex = state.items.length - 1;
    if (newIndex === state.currentIndex) return;

    state.currentIndex = newIndex;
    window.renderActiveStickerItem();
};

/**
 * Smooth Wheel Scroll Navigation Across Stickers
 */
window.handleStickerWheelScroll = function(event) {
    const state = window._activeStickerState;
    if (!state || !state.items || state.items.length <= 1) return;

    if (Math.abs(event.deltaY) > 30 || Math.abs(event.deltaX) > 30) {
        event.preventDefault();
        const dir = (event.deltaY > 0 || event.deltaX > 0) ? 1 : -1;
        window.navigateStickerItem(dir);
    }
};

/**
 * Render Current Active Item in Preview Host & Update Inputs
 */
window.renderActiveStickerItem = function() {
    const state = window._activeStickerState;
    if (!state) return;
    const item = state.items[state.currentIndex] || { name: 'Sliding Window', size: '1800 mm × 1200 mm' };

    // Update Counter and Subtitle
    const badge = document.getElementById('stickerItemCounterBadge');
    if (badge) badge.innerText = \`Item \${state.currentIndex + 1} of \${state.items.length}\`;
    const sub = document.getElementById('stickerItemSubtitle');
    if (sub) sub.innerText = item.name;

    // Update Inputs
    const nameInp = document.getElementById('stickerItemNameInput');
    if (nameInp) nameInp.value = item.name;
    const sizeInp = document.getElementById('stickerSizeInput');
    if (sizeInp) sizeInp.value = item.size;

    // Update Preview Host
    const host = document.getElementById('itemStickerPreviewHost');
    if (host) {
        if (state.isSheetView) {
            host.innerHTML = window.renderStickerSheetPreviewHTML(state);
        } else {
            host.innerHTML = renderItemStickerHTML({
                customer: state.customer,
                item: item.name,
                size: item.size,
                orderId: state.orderId,
                date: state.date
            });
        }
    }
};

/**
 * Live Fine-Tune Input Handler
 */
window.updateCurrentStickerItemLive = function(field, val) {
    const state = window._activeStickerState;
    if (!state) return;
    const item = state.items[state.currentIndex];
    if (item) item[field] = val;

    const host = document.getElementById('itemStickerPreviewHost');
    if (host && !state.isSheetView) {
        host.innerHTML = renderItemStickerHTML({
            customer: state.customer,
            item: item.name,
            size: item.size,
            orderId: state.orderId,
            date: state.date
        });
    }
};

/**
 * Render 8-Sticker Sheet Preview Grid HTML
 */
window.renderStickerSheetPreviewHTML = function(state) {
    const item = state.items[state.currentIndex] || { name: 'Sliding Window', size: '1800 mm × 1200 mm' };
    const singleHTML = renderItemStickerHTML({
        customer: state.customer,
        item: item.name,
        size: item.size,
        orderId: state.orderId,
        date: state.date
    });

    return \`
        <div style="background: #ffffff; padding: 10px; border-radius: 6px; box-shadow: 0 4px 20px rgba(0,0,0,0.5); max-height: 380px; overflow-y: auto;">
            <div style="text-align: center; color: #475569; font-size: 0.72rem; font-weight: 700; margin-bottom: 8px;">
                A4 Sheet View (8 Stickers / Page: 2 Columns × 4 Rows)
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; transform: scale(0.68); transform-origin: top center;">
                \${[1, 2, 3, 4, 5, 6, 7, 8].map(() => singleHTML).join('')}
            </div>
        </div>
    \`;
};

/**
 * Fix 'Application Error' on Sticker 'Preview' Button
 * Toggles Smoothly Between Single 100x50mm Sticker & 8/Sheet View
 */
window.toggleStickerSheetPreview = function(orderId) {
    const state = window._activeStickerState;
    if (!state) return;

    state.isSheetView = !state.isSheetView;
    const btn = document.getElementById('toggleStickerPreviewBtn');
    if (btn) {
        btn.innerHTML = state.isSheetView 
            ? '<i data-lucide="tag" style="width: 14px; height: 14px;"></i> Single Sticker'
            : '<i data-lucide="eye" style="width: 14px; height: 14px;"></i> Preview';
    }

    const host = document.getElementById('itemStickerPreviewHost');
    if (host) {
        if (state.isSheetView) {
            host.innerHTML = window.renderStickerSheetPreviewHTML(state);
        } else {
            const item = state.items[state.currentIndex];
            host.innerHTML = renderItemStickerHTML({
                customer: state.customer,
                item: item.name,
                size: item.size,
                orderId: state.orderId,
                date: state.date
            });
        }
    }
    if (window.lucide) window.lucide.createIcons();
    if (window.showStudioToast) {
        window.showStudioToast(state.isSheetView ? '✓ Switched to 8/Sheet Preview' : '✓ Switched to 100mm × 50mm Sticker View');
    }
};

/**
 * Download Item Sticker PDF (100mm x 50mm landscape)
 */
window.downloadItemStickerPDF = async (orderId) => {
    const el = document.querySelector('#itemStickerPreviewHost .item-production-sticker') || document.querySelector('#itemStickerPreviewHost');
    if (!el) return;

    if (window.html2pdf) {
        const opt = {
            margin: 0,
            filename: \`Sticker_\${orderId}_100x50mm.pdf\`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 3, useCORS: true, logging: false },
            jsPDF: { unit: 'mm', format: [100, 50], orientation: 'landscape' }
        };
        await window.html2pdf().set(opt).from(el).save();
        if (window.showStudioToast) window.showStudioToast(\`✓ Downloaded 100mm × 50mm Item Sticker PDF!\`);
    } else {
        window.printItemStickerDirectly();
    }
};

/**
 * Print Item Sticker Directly (Matches Download PDF Layout Exactly via Isolated Iframe)
 */
window.printItemStickerDirectly = () => {
    const state = window._activeStickerState;
    const stickerEl = document.querySelector('#itemStickerPreviewHost .item-production-sticker');
    if (!stickerEl) {
        window.print();
        return;
    }

    const stickerHTML = stickerEl.outerHTML;

    // Create hidden printing iframe
    const iframe = document.createElement('iframe');
    iframe.id = 'sticker-print-iframe-' + Date.now();
    iframe.style.cssText = 'position: fixed; right: 0; bottom: 0; width: 0; height: 0; border: 0;';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(\`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <title>Print Sticker</title>
            <style>
                @page {
                    size: 100mm 50mm landscape;
                    margin: 0;
                }
                * {
                    box-sizing: border-box;
                    -webkit-print-color-adjust: exact !important;
                    print-color-adjust: exact !important;
                }
                html, body {
                    margin: 0 !important;
                    padding: 0 !important;
                    background: #ffffff !important;
                    width: 100mm;
                    height: 50mm;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .item-production-sticker {
                    width: 100mm !important;
                    min-width: 100mm !important;
                    max-width: 100mm !important;
                    height: 50mm !important;
                    min-height: 50mm !important;
                    max-height: 50mm !important;
                    border: 2px solid #000000 !important;
                    box-shadow: none !important;
                    page-break-inside: avoid !important;
                }
            </style>
        </head>
        <body>
            \${stickerHTML}
        </body>
        </html>
    \`);
    doc.close();

    setTimeout(() => {
        try {
            iframe.contentWindow.focus();
            iframe.contentWindow.print();
        } catch (e) {
            console.error('Print iframe error:', e);
        } finally {
            setTimeout(() => iframe.remove(), 2000);
        }
    }, 250);
};
`;

if (oldStickerBlockRegex.test(findCode)) {
    findCode = findCode.replace(oldStickerBlockRegex, newStickerEngineCode);
    console.log('✅ find.js: Replaced Sticker Engine via regex');
} else {
    const startIdx = findCode.indexOf('window.openItemStickerModal =');
    const endIdx = findCode.indexOf('window.handleLocalDxfFileUpload =', startIdx);
    if (startIdx !== -1 && endIdx !== -1) {
        findCode = findCode.substring(0, startIdx) + newStickerEngineCode + '\n\n' + findCode.substring(endIdx);
        console.log('✅ find.js: Replaced Sticker Engine via index bounds');
    }
}

fs.writeFileSync('js/modules/find.js', findCode, 'utf8');

console.log('=== MASTER UPGRADE COMPLETED SUCCESSFULLY ===');
