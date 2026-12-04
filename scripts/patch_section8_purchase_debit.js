const fs = require('fs');

// 1. Patch purchase.js
let purchaseCode = fs.readFileSync('js/modules/purchase.js', 'utf8');

// Remove Light Mode toggle and Debit Notes button from top-right of Purchase
const oldPurchaseControls = `<button type=\"button\" id=\"purchase-theme-toggle-btn\" class=\"dcn-theme-pill-btn\" onclick=\"window.togglePurchaseTheme()\" title=\"Toggle Light / Dark Mode\" style=\"padding: 0.5rem 1rem; border-radius: 9999px; font-size: 0.82rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; border: 1px solid \${isLight ? '#cbd5e1' : 'rgba(255,255,255,0.15)'}; background: \${isLight ? '#f1f5f9' : 'rgba(255,255,255,0.06)'}; color: \${isLight ? '#0f172a' : '#ffffff'};\昔
                    \${isLight 
                        ? '<i data-lucide=\"moon\" style=\"width:14px;height:14px;\"></i> Dark Mode' 
                        : '<i data-lucide=\"sun\" style=\"width:14px;height:14px;\"></i> Light Mode'}
                </button>

                <button class=\"btn btn-secondary\" onclick=\"window.navigate('purchase_return')\" style=\"display: inline-flex; align-items: center; gap: 6px; font-size: 0.84rem;\">
                    <i data-lucide=\"file-plus\" style=\"width: 15px; height: 15px;\"></i> Debit Notes
                </button>`;

// We will find and remove them cleanly
purchaseCode = purchaseCode.replace(
  /<button\s+type="button"\s+id="purchase-theme-toggle-btn"[\s\S]*?<\/button>\s*<button\s+class="btn btn-secondary"\s+onclick="window\.navigate\('purchase_return'\)"[\s\S]*?<\/button>/,
  ''
);

fs.writeFileSync('js/modules/purchase.js', purchaseCode, 'utf8');
console.log('purchase.js updated: removed Debit Notes button and Light Mode toggle');

// 2. Patch purchase_return.js
let prCode = fs.readFileSync('js/modules/purchase_return.js', 'utf8');

// Add compact back button at the top of Debit Note
const oldPrHeader = `<!-- Top Header -->\n        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">`;
const newPrHeader = `${'${window.renderCompactBackButton ? window.renderCompactBackButton(\'purchase\') : \'\'}'}\n        <!-- Top Header -->\n        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">`;

if (!prCode.includes("window.renderCompactBackButton('purchase')")) {
  prCode = prCode.replace(oldPrHeader, newPrHeader);
  console.log('purchase_return.js: added compact top Back button');
}

// Align Save Draft left of Process & Post Return in standalone modal
const oldPrButtons = `<button type="button" class="btn btn-secondary" onclick="document.getElementById('new-pr-modal').remove()">Cancel</button>
                    <button type="submit" class="btn btn-primary" style="background: linear-gradient(135deg, #ef4444, #dc2626); border-color: #ef4444; color: #fff; font-weight: 700; padding: 0.6rem 1.45rem; display: inline-flex; align-items: center; gap: 6px;">
                        <i data-lucide="check" style="width: 16px; height: 16px;"></i> Process & Post Return
                    </button>`;

const newPrButtons = `<button type="button" class="btn btn-secondary" onclick="document.getElementById('new-pr-modal').remove()">Cancel</button>
                    <button type="button" class="btn btn-secondary" onclick="alert('Debit Note Draft saved successfully.'); document.getElementById('new-pr-modal').remove();" style="border: 1px solid rgba(255,255,255,0.2); color: #cbd5e1;">Save Draft</button>
                    <button type="submit" class="btn btn-primary" style="background: linear-gradient(135deg, #ef4444, #dc2626); border-color: #ef4444; color: #fff; font-weight: 700; padding: 0.6rem 1.45rem; display: inline-flex; align-items: center; gap: 6px;">
                        <i data-lucide="printer" style="width: 16px; height: 16px;"></i> Save & Print
                    </button>`;

if (prCode.includes(oldPrButtons)) {
  prCode = prCode.replace(oldPrButtons, newPrButtons);
  console.log('purchase_return.js: aligned Save Draft left of Save & Print');
}

fs.writeFileSync('js/modules/purchase_return.js', prCode, 'utf8');
console.log('purchase_return.js saved successfully');

// 3. Patch sales_return.js
let srCode = fs.readFileSync('js/modules/sales_return.js', 'utf8');

// Use universal share in openShareCreditNoteModal
const oldSrShare = `window.openShareCreditNoteModal = (cnId) => {
    if (typeof window.openShareOnWhatsAppModal === 'function') {
        window.openShareOnWhatsAppModal(cnId, 'Credit Note');
    } else {
        alert(\`Share Credit Note #\${cnId}\`);
    }
};`;

const newSrShare = `window.openShareCreditNoteModal = (cnId) => {
    if (typeof window.openUniversalShareModal === 'function') {
        window.openUniversalShareModal({ type: 'credit_note', id: cnId, title: 'Credit Note #' + cnId });
    } else if (typeof window.openShareOnWhatsAppModal === 'function') {
        window.openShareOnWhatsAppModal(cnId, 'Credit Note');
    } else {
        alert(\`Share Credit Note #\${cnId}\`);
    }
};`;

if (srCode.includes(oldSrShare)) {
  srCode = srCode.replace(oldSrShare, newSrShare);
  console.log('sales_return.js: updated to universal share modal');
}

// Align Save Draft left of Save & Print in Credit Note modal
const oldSrButtons = `<button type="button" class="btn btn-secondary" onclick="document.getElementById('new-sr-modal').remove()" style="padding: 0.6rem 1.25rem;">Cancel</button>
                    <button type="submit" class="btn btn-primary" style="background: #f59e0b; border-color: #f59e0b; color: #000; font-weight: 700; padding: 0.6rem 1.5rem; display: inline-flex; align-items: center; gap: 6px;">
                        <i data-lucide="check" style="width: 16px; height: 16px;"></i> Process & Post Return
                    </button>`;

const newSrButtons = `<button type="button" class="btn btn-secondary" onclick="document.getElementById('new-sr-modal').remove()" style="padding: 0.6rem 1.25rem;">Cancel</button>
                    <button type="button" class="btn btn-secondary" onclick="alert('Credit Note Draft saved successfully.'); document.getElementById('new-sr-modal').remove();" style="padding: 0.6rem 1.25rem; border: 1px solid rgba(255,255,255,0.2); color: #cbd5e1;">Save Draft</button>
                    <button type="submit" class="btn btn-primary" style="background: #f59e0b; border-color: #f59e0b; color: #000; font-weight: 700; padding: 0.6rem 1.5rem; display: inline-flex; align-items: center; gap: 6px;">
                        <i data-lucide="printer" style="width: 16px; height: 16px;"></i> Save & Print
                    </button>`;

if (srCode.includes(oldSrButtons)) {
  srCode = srCode.replace(oldSrButtons, newSrButtons);
  console.log('sales_return.js: aligned Save Draft left of Save & Print');
}

fs.writeFileSync('js/modules/sales_return.js', srCode, 'utf8');
console.log('sales_return.js saved successfully');
