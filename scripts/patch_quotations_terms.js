const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'js', 'modules', 'quotations.js');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Unified Terms & Conditions + Custom Notes Box
const oldTermsBlock = `        <!-- Global Terms / Description Management with Inline Customization -->
        <div class="glass-panel glass-form-card" style="padding: 1.5rem; margin-bottom: 2rem; border-radius: var(--radius-lg); color: var(--color-text-main);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.75rem;">
                <div>
                    <h4 style="margin: 0; color: var(--color-text-heading); font-size: 1.05rem; font-weight: 600; display: flex; align-items: center; gap: 0.5rem;">
                        <i data-lucide="file-text" style="color: var(--color-primary); width: 18px; height: 18px;"></i> Terms & Conditions / Description
                    </h4>
                    <span style="font-size: 0.8rem; color: var(--color-text-muted);">Pre-populated from Settings -> Quotations. Edit, append or remove bullet points below.</span>
                </div>
                <button type="button" class="btn btn-secondary" onclick="window.addQuoteTermRow()" style="padding: 0.35rem 0.85rem; font-size: 0.82rem; display: flex; align-items: center; gap: 5px;">
                    <i data-lucide="plus" style="width: 14px; height: 14px;"></i> Add Row
                </button>
            </div>
            <div id="quote-terms-list" style="display: flex; flex-direction: column; gap: 0.6rem;">
                \${(createQuoteState.termsRows || []).map((term, tIdx) => {
                    const cleanTerm = term.replace(/^(\\d+[\\.\\)]\\s*)/, '');
                    return \`
                        <div style="display: flex; gap: 0.6rem; align-items: center;">
                            <span style="width: 26px; text-align: center; font-size: 0.88rem; font-weight: 700; color: var(--color-primary);">\${tIdx + 1}.</span>
                            <input type="text" class="glass-input glass-dimmed-input" style="flex: 1; padding: 0.55rem 0.85rem; font-size: 0.88rem;" value="\${cleanTerm.replace(/"/g, '&quot;')}" onchange="window.updateQuoteTermRow(\${tIdx}, this.value)" placeholder="Enter condition or term specification">
                            <button type="button" onclick="window.removeQuoteTermRow(\${tIdx})" style="color: #ef4444; background: rgba(239, 68, 68, 0.12); border: 1px solid rgba(239, 68, 68, 0.25); border-radius: 6px; width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.15s;" title="Delete row">
                                <i data-lucide="trash-2" style="width: 15px; height: 15px;"></i>
                            </button>
                        </div>
                    \`;
                }).join('')}
            </div>
        </div>`;

const newTermsBlock = `        <!-- Unified Terms & Conditions / Special Specifications -->
        <div class="glass-panel glass-form-card" style="padding: 1.5rem; margin-bottom: 2rem; border-radius: var(--radius-lg); color: var(--color-text-main);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.65rem;">
                <div>
                    <h4 style="margin: 0; color: var(--color-text-heading); font-size: 1.05rem; font-weight: 600; display: flex; align-items: center; gap: 0.5rem;">
                        <i data-lucide="file-text" style="color: var(--color-primary); width: 18px; height: 18px;"></i>
                        Terms &amp; Conditions / Special Specifications
                    </h4>
                    <span style="font-size: 0.8rem; color: var(--color-text-muted);">Auto-populates hardware &amp; quality standards from Settings.</span>
                </div>
                <span style="font-size: 0.72rem; color: #38bdf8; background: rgba(56, 189, 248, 0.1); border: 1px solid rgba(56, 189, 248, 0.25); padding: 2px 8px; border-radius: 4px;">
                    Auto-populated hardware lines
                </span>
            </div>
            <div>
                <textarea id="quote-unified-terms" rows="6" oninput="window.updateUnifiedTerms(this.value)" style="width: 100%; padding: 0.75rem 1rem; background: var(--input-bg, rgba(0,0,0,0.25)); border: 1px solid var(--glass-border); border-radius: var(--radius-md, 8px); color: var(--color-text-main, white); font-size: 0.88rem; line-height: 1.6; resize: vertical;" placeholder="Enter quotation terms, delivery conditions, and technical specifications...">\${(() => {
                    const qd = Store.state?.settings?.quotationDefaults || {};
                    if (createQuoteState.termsRows && createQuoteState.termsRows.length > 0) {
                        return createQuoteState.termsRows.join('\\n');
                    }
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
        </div>`;

if (content.includes(oldTermsBlock)) {
    content = content.replace(oldTermsBlock, newTermsBlock);
    console.log('✓ Successfully replaced terms block with Unified Terms & Conditions box');
}

// 2. Add updateUnifiedTerms helper
if (!content.includes('window.updateUnifiedTerms')) {
    content += `\nwindow.updateUnifiedTerms = (text) => {
    if (!createQuoteState.termsRows) createQuoteState.termsRows = [];
    createQuoteState.termsRows = (text || '').split('\\n').map(l => l.trim()).filter(Boolean);
};\n`;
}

// 3. Update BOM Print Modal buttons
const oldBomButtons = `<button class="btn btn-primary" onclick="window.print()" style="background: #10b981; border: none; color: white; display: flex; align-items: center; gap: 6px;">
                    <i data-lucide="printer" style="width: 15px;"></i> Print Document
                </button>
                <button class="btn btn-secondary" onclick="window.downloadQuoteBOMPDF('\${quote.id}')" style="background: #0284c7; border: 1px solid #0284c7; color: white; display: flex; align-items: center; gap: 6px;">
                    <i data-lucide="download" style="width: 15px;"></i> Save PDF
                </button>`;

const newBomButtons = `<button class="btn btn-primary" onclick="window.print()" style="background: #10b981; border: none; color: white; display: flex; align-items: center; gap: 6px;">
                    <i data-lucide="printer" style="width: 15px;"></i> Print BOM
                </button>
                <button class="btn btn-secondary" onclick="window.downloadQuoteBOMPDF('\${quote.id}')" style="background: #0284c7; border: 1px solid #0284c7; color: white; display: flex; align-items: center; gap: 6px;">
                    <i data-lucide="download" style="width: 15px;"></i> Download PDF
                </button>
                <button class="btn btn-secondary" onclick="window.exportQuoteBOMExcel('\${quote.id}')" style="background: #16a34a; border: 1px solid #16a34a; color: white; display: flex; align-items: center; gap: 6px;">
                    <i data-lucide="file-spreadsheet" style="width: 15px;"></i> Export BOM (.xlsx)
                </button>`;

if (content.includes(oldBomButtons)) {
    content = content.replace(oldBomButtons, newBomButtons);
    console.log('✓ Successfully updated BOM print modal buttons');
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Finished updating quotations.js');
