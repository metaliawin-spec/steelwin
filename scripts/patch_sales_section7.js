const fs = require('fs');
let code = fs.readFileSync('js/modules/sales.js', 'utf8');

// 1. Initial state: add showGstDetails to printOptions
code = code.replace(
  `printOptions: {
            showLogoHeader: true,
            showBankDetails: true
        }`,
  `printOptions: {
            showLogoHeader: true,
            showBankDetails: true,
            showGstDetails: true
        }`
);

// 2. Auto-add next item row when 'qty' entered
const oldUpdateInvItem = `window.updateInvItem = (index, field, value) => {
    invoiceState.items[index][field] = value;
    window.calculateInvTotals();
};`;

const newUpdateInvItem = `window.updateInvItem = (index, field, value) => {
    invoiceState.items[index][field] = value;
    if (field === 'qty' && parseFloat(value) > 0 && index === invoiceState.items.length - 1) {
        window.addInvItem();
    } else {
        window.calculateInvTotals();
    }
};`;

if (code.includes(oldUpdateInvItem)) {
  code = code.replace(oldUpdateInvItem, newUpdateInvItem);
  console.log('updateInvItem auto-add row applied');
} else {
  console.log('Warning: oldUpdateInvItem not found');
}

// 3. Clean 'Product Items' header: Remove (Rate Inclusive 18%...) and Tax Inclusive badge
const oldProductHeader = `<h4 style="margin: 0; color: #f8fafc; font-size: 1.1rem; font-weight: 600; display: flex; align-items: center; gap: 0.5rem;">
                    <i data-lucide="package" style="color: var(--color-primary); width: 18px; height: 18px;"></i> Product Items (Rate Inclusive of 18% Tax)
                </h4>
                <span style="font-size: 0.76rem; background: rgba(56, 189, 248, 0.15); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.3); padding: 2px 8px; border-radius: 4px; font-weight: 600;">
                    Tax Inclusive Rates • Dynamic GST Breakout Below
                </span>`;

const newProductHeader = `<h4 style="margin: 0; color: #f8fafc; font-size: 1.1rem; font-weight: 600; display: flex; align-items: center; gap: 0.5rem;">
                    <i data-lucide="package" style="color: var(--color-primary); width: 18px; height: 18px;"></i> Product Items
                </h4>`;

if (code.includes(oldProductHeader)) {
  code = code.replace(oldProductHeader, newProductHeader);
  console.log('Cleaned Product Items header');
} else {
  console.log('Warning: oldProductHeader not found');
}

// 4. Rename Consolidated Discount to Discount
code = code.replace(
  '<span style="color: #cbd5e1; font-size: 0.85rem; font-weight: 600;">Consolidated Discount</span>',
  '<span style="color: #cbd5e1; font-size: 0.85rem; font-weight: 600;">Discount</span>'
);

// 5. Add 'Show GST Details' toggle in Print Document Options
const oldPrintOptionsToggles = `<div style="display: flex; gap: 1.25rem; flex-wrap: wrap;">
                        <label style="display: flex; align-items: center; gap: 0.6rem; cursor: pointer; font-size: 0.88rem; color: #f8fafc; font-weight: 500; background: rgba(255,255,255,0.04); padding: 0.55rem 0.9rem; border-radius: 6px; border: 1px solid rgba(255,255,255,0.08); transition: background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.08)'" onmouseout="this.style.background='rgba(255,255,255,0.04)'">
                            <input type="checkbox" id="inv-show-logo" 
                                   \${s.printOptions.showLogoHeader ? 'checked' : ''} 
                                   onchange="window.updateInvPrintOption('showLogoHeader', this.checked)"
                                   style="width: 17px; height: 17px; cursor: pointer; accent-color: var(--color-primary);">
                            <span>Show Company Logo/Header</span>
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.6rem; cursor: pointer; font-size: 0.88rem; color: #f8fafc; font-weight: 500; background: rgba(255,255,255,0.04); padding: 0.55rem 0.9rem; border-radius: 6px; border: 1px solid rgba(255,255,255,0.08); transition: background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.08)'" onmouseout="this.style.background='rgba(255,255,255,0.04)'">
                            <input type="checkbox" id="inv-show-bank" 
                                   \${s.printOptions.showBankDetails ? 'checked' : ''} 
                                   onchange="window.updateInvPrintOption('showBankDetails', this.checked)"
                                   style="width: 17px; height: 17px; cursor: pointer; accent-color: var(--color-primary);">
                            <span>Show Bank Details</span>
                        </label>
                    </div>`;

const newPrintOptionsToggles = `<div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                        <label style="display: flex; align-items: center; gap: 0.6rem; cursor: pointer; font-size: 0.88rem; color: #f8fafc; font-weight: 500; background: rgba(255,255,255,0.04); padding: 0.55rem 0.9rem; border-radius: 6px; border: 1px solid rgba(255,255,255,0.08); transition: background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.08)'" onmouseout="this.style.background='rgba(255,255,255,0.04)'">
                            <input type="checkbox" id="inv-show-logo" 
                                   \${s.printOptions.showLogoHeader !== false ? 'checked' : ''} 
                                   onchange="window.updateInvPrintOption('showLogoHeader', this.checked)"
                                   style="width: 17px; height: 17px; cursor: pointer; accent-color: var(--color-primary);">
                            <span>Show Company Logo</span>
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.6rem; cursor: pointer; font-size: 0.88rem; color: #f8fafc; font-weight: 500; background: rgba(255,255,255,0.04); padding: 0.55rem 0.9rem; border-radius: 6px; border: 1px solid rgba(255,255,255,0.08); transition: background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.08)'" onmouseout="this.style.background='rgba(255,255,255,0.04)'">
                            <input type="checkbox" id="inv-show-bank" 
                                   \${s.printOptions.showBankDetails !== false ? 'checked' : ''} 
                                   onchange="window.updateInvPrintOption('showBankDetails', this.checked)"
                                   style="width: 17px; height: 17px; cursor: pointer; accent-color: var(--color-primary);">
                            <span>Show Bank Details</span>
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.6rem; cursor: pointer; font-size: 0.88rem; color: #f8fafc; font-weight: 500; background: rgba(255,255,255,0.04); padding: 0.55rem 0.9rem; border-radius: 6px; border: 1px solid rgba(255,255,255,0.08); transition: background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.08)'" onmouseout="this.style.background='rgba(255,255,255,0.04)'">
                            <input type="checkbox" id="inv-show-gst" 
                                   \${s.printOptions.showGstDetails !== false ? 'checked' : ''} 
                                   onchange="window.updateInvPrintOption('showGstDetails', this.checked)"
                                   style="width: 17px; height: 17px; cursor: pointer; accent-color: var(--color-primary);">
                            <span>Show GST Details</span>
                        </label>
                    </div>`;

if (code.includes(oldPrintOptionsToggles)) {
  code = code.replace(oldPrintOptionsToggles, newPrintOptionsToggles);
  console.log('Added Show GST Details print toggle');
} else {
  console.log('Warning: oldPrintOptionsToggles not found');
}

// 6. Respect showGstDetails in print invoice preview
const oldPrintGstBreakout = `<div style="display: flex; justify-content: space-between; padding: 3px 0; color: #475569;">
                        <span>Taxable Base:</span>
                        <span>₹\${Number(s.summary?.taxableBase || (grandTotal / 1.18)).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 3px 0; color: #475569;">
                        <span>CGST (9%):</span>
                        <span>₹\${Number(s.summary?.cgst || ((grandTotal - (grandTotal / 1.18)) / 2)).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 3px 0; color: #475569;">
                        <span>SGST (9%):</span>
                        <span>₹\${Number(s.summary?.sgst || ((grandTotal - (grandTotal / 1.18)) / 2)).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 3px 0; color: #475569; font-weight: 600;">
                        <span>Total Tax (18%):</span>
                        <span>₹\${Number(s.summary?.totalTax || (grandTotal - (grandTotal / 1.18))).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    </div>`;

const newPrintGstBreakout = `\${printOptions.showGstDetails !== false ? \`
                    <div style="display: flex; justify-content: space-between; padding: 3px 0; color: #475569;">
                        <span>Taxable Base:</span>
                        <span>₹\${Number(s.summary?.taxableBase || (grandTotal / 1.18)).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 3px 0; color: #475569;">
                        <span>CGST (9%):</span>
                        <span>₹\${Number(s.summary?.cgst || ((grandTotal - (grandTotal / 1.18)) / 2)).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 3px 0; color: #475569;">
                        <span>SGST (9%):</span>
                        <span>₹\${Number(s.summary?.sgst || ((grandTotal - (grandTotal / 1.18)) / 2)).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; padding: 3px 0; color: #475569; font-weight: 600;">
                        <span>Total Tax (18%):</span>
                        <span>₹\${Number(s.summary?.totalTax || (grandTotal - (grandTotal / 1.18))).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    </div>
\` : ''}`;

if (code.includes(oldPrintGstBreakout)) {
  code = code.replace(oldPrintGstBreakout, newPrintGstBreakout);
  console.log('GST details print toggle applied to invoice preview');
} else {
  console.log('Warning: oldPrintGstBreakout not found');
}

fs.writeFileSync('js/modules/sales.js', code, 'utf8');
console.log('sales.js updated successfully');
