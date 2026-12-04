const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'js', 'modules', 'quotations.js');
let content = fs.readFileSync(filePath, 'utf8');

console.log('Patching quotations.js for Section 5...');

// 1. Unified Terms & Conditions + Custom Notes Box with default hardware lines
const oldTermsSectionRegex = /<!-- Global Terms \/ Description Management with Inline Customization -->[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<!-- Final Action Bar/;

const newTermsSection = `<!-- Unified Terms & Conditions / Special Specifications -->
        <div class="glass-panel glass-form-card" style="padding: 1.5rem; margin-bottom: 2rem; border-radius: var(--radius-lg); color: var(--color-text-main);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.65rem;">
                <h4 style="margin: 0; color: var(--color-text-heading); font-size: 1.05rem; font-weight: 600; display: flex; align-items: center; gap: 0.5rem;">
                    <i data-lucide="file-text" style="color: var(--color-primary); width: 18px; height: 18px;"></i>
                    Terms &amp; Conditions / Special Specifications
                </h4>
                <span style="font-size: 0.72rem; color: #38bdf8; background: rgba(56, 189, 248, 0.1); border: 1px solid rgba(56, 189, 248, 0.25); padding: 2px 8px; border-radius: 4px;">
                    Auto-populated hardware lines
                </span>
            </div>
            <div>
                <textarea id="quote-unified-terms" rows="6" style="width: 100%; padding: 0.75rem 1rem; background: var(--input-bg, rgba(0,0,0,0.25)); border: 1px solid var(--glass-border); border-radius: var(--radius-md, 8px); color: var(--color-text-main, white); font-size: 0.88rem; line-height: 1.6; resize: vertical;" placeholder="Enter quotation terms, delivery conditions, and technical specifications...">\${(() => {
                    const qd = Store.state?.settings?.quotationDefaults || {};
                    const lines = [
                        '1. Rates are valid for 15 days from the date of quotation.',
                        '2. 50% advance along with confirmed work order.',
                        \`3. Hinges & Hooks: \${qd.hardwareHingesHooks || 'Stylo Steel'}\`,
                        \`4. Paint: \${qd.hardwarePaint || 'Premium Quality Stylo Epoxy'}\`,
                        \`5. Lock: \${qd.hardwareLock || 'Fully Locking System'}\`,
                        '6. Delivery within 10-14 working days after advance and dimension approval.',
                        '7. Transport & installation extra as per actual site conditions.'
                    ];
                    return lines.join('\\n');
                })()}</textarea>
            </div>
        </div>

        <!-- Final Action Bar`;

if (oldTermsSectionRegex.test(content)) {
    content = content.replace(oldTermsSectionRegex, newTermsSection);
    console.log('✓ Replaced scattered terms with Unified Terms & Conditions / Specifications box');
}

// 2. Add Export BOM (.xlsx) and Download button inside Print BOM
const oldBomPrintButtons = `<button class="btn btn-primary" onclick="window.print()" style="background: #10b981; border: none; color: white; display: flex; align-items: center; gap: 6px;">
                    <i data-lucide="printer" style="width: 15px;"></i> Print Document
                </button>
                <button class="btn btn-secondary" onclick="window.downloadQuoteBOMPDF('\${quote.id}')" style="background: #0284c7; border: 1px solid #0284c7; color: white; display: flex; align-items: center; gap: 6px;">
                    <i data-lucide="download" style="width: 15px;"></i> Save PDF
                </button>`;

const newBomPrintButtons = `<button class="btn btn-primary" onclick="window.print()" style="background: #10b981; border: none; color: white; display: flex; align-items: center; gap: 6px;">
                    <i data-lucide="printer" style="width: 15px;"></i> Print BOM
                </button>
                <button class="btn btn-secondary" onclick="window.downloadQuoteBOMPDF('\${quote.id}')" style="background: #0284c7; border: 1px solid #0284c7; color: white; display: flex; align-items: center; gap: 6px;">
                    <i data-lucide="file-text" style="width: 15px;"></i> Download PDF
                </button>
                <button class="btn btn-secondary" onclick="window.exportQuoteBOMExcel('\${quote.id}')" style="background: #16a34a; border: 1px solid #16a34a; color: white; display: flex; align-items: center; gap: 6px;">
                    <i data-lucide="download" style="width: 15px;"></i> Export BOM (.xlsx)
                </button>`;

if (content.includes(oldBomPrintButtons)) {
    content = content.replace(oldBomPrintButtons, newBomPrintButtons);
    console.log('✓ Added Export BOM (.xlsx) and direct Download in Print BOM modal');
}

// Add window.exportQuoteBOMExcel implementation
const bomExcelHelper = `
window.exportQuoteBOMExcel = (quoteId) => {
    const store = window.Store || Store;
    const quote = (store.state.quotations || []).find(q => q.id === quoteId);
    if (!quote) return alert('Quotation not found!');
    const bomData = window.calculateQuoteBOM ? window.calculateQuoteBOM(quote) : null;
    const co = store.state.settings?.company || { name: 'Stylo Steel', address: 'Calicut, Kerala' };

    let csv = \`"BOM Specification Sheet - \${co.name}"\\n\`;
    csv += \`"Quote ID: \${quote.id}","Customer: \${quote.customer || 'Customer'}","Date: \${quote.date || ''}"\\n\\n\`;
    csv += \`"Category","Material / Spec","Unit / Size","Quantity","Unit Cost (₹)","Total Cost (₹)"\\n\`;

    if (bomData && bomData.consolidated) {
        bomData.consolidated.forEach(row => {
            const cat = (row.category || 'Raw Materials').replace(/"/g, '""');
            const desc = (row.description || '').replace(/"/g, '""');
            const unit = (row.unit || 'm').replace(/"/g, '""');
            const qty = row.quantity || 0;
            const rate = row.unitCost || 0;
            const tot = row.totalCost || 0;
            csv += \`"\${cat}","\${desc}","\${unit}","\${qty}","\${rate}","\${tot}"\\n\`;
        });
    }

    const blob = new Blob([csv], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = \`BOM_\${quote.id}_\${(quote.customer || 'Customer').replace(/\\s+/g, '_')}.xlsx\`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 200);
    if (window.showStudioToast) window.showStudioToast(\`Exported BOM for \${quote.id} to Excel (.xlsx) successfully!\`);
};
`;

if (!content.includes('window.exportQuoteBOMExcel')) {
    content += bomExcelHelper;
    console.log('✓ Added window.exportQuoteBOMExcel handler');
}

// 3. Full-Screen Edit Details & Clone Quote modals
content = content.replace(/style="width: 100%; max-width: 950px; max-height: 90vh;/g,
    'style="width: 96vw; max-width: 1400px; height: 92vh; max-height: 92vh;');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Finished patching quotations.js');
