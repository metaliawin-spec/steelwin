const fs = require('fs');

// 1. css/style.css: add .print-theme-modern
let css = fs.readFileSync('css/style.css', 'utf8');
if (!css.includes('.print-theme-modern')) {
  css = css.replace('/* 5 Selectable Billing / Print Themes */', `/* 5 Selectable Billing / Print Themes */
.print-theme-modern {
    font-family: 'Inter', -apple-system, sans-serif !important;
}`);
  fs.writeFileSync('css/style.css', css, 'utf8');
  console.log('1. css/style.css: added .print-theme-modern');
}

// 2. js/modules/reports.js: alias exportStatementExcel
let rep = fs.readFileSync('js/modules/reports.js', 'utf8');
if (!rep.includes('window.exportStatementExcel =')) {
  rep += `\nwindow.exportStatementExcel = window.exportCurrentReportExcel;\n`;
  fs.writeFileSync('js/modules/reports.js', rep, 'utf8');
  console.log('2. js/modules/reports.js: added window.exportStatementExcel');
}

// 3. js/modules/customers.js: add window.openCustomerDuePaymentModal
let cust = fs.readFileSync('js/modules/customers.js', 'utf8');
if (!cust.includes('window.openCustomerDuePaymentModal')) {
  cust += `\n
window.openCustomerDuePaymentModal = (custId) => {
    const store = window.Store || Store;
    const customer = (store.state.customers || []).find(c => c.id === custId) || { id: custId, name: 'Customer' };
    const sales = (store.state.sales || []).filter(s => s.customerId === custId || s.customer === customer.name);
    const totalDue = sales.reduce((sum, s) => sum + (Number(s.balance !== undefined ? s.balance : s.amount) || 0), 0);

    const modal = document.createElement('div');
    modal.id = 'customer-due-payment-modal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = 'position: fixed; inset: 0; background: rgba(0,0,0,0.85); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 100095; padding: 1.5rem;';
    modal.innerHTML = \`
        <div class="glass-panel" style="width: 460px; max-width: 95vw; background: #0f172a; border: 1.5px solid #10b981; border-radius: 14px; padding: 1.75rem; color: #f8fafc; box-shadow: 0 25px 70px rgba(0,0,0,0.9);">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.85rem; margin-bottom: 1.25rem;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 36px; height: 36px; border-radius: 8px; background: rgba(16, 185, 129, 0.2); display: flex; align-items: center; justify-content: center; color: #34d399;">
                        <i data-lucide="receipt" style="width: 18px; height: 18px;"></i>
                    </div>
                    <div>
                        <h3 style="margin: 0; font-size: 1.15rem; font-weight: 700;">Due Payment & Settlement</h3>
                        <span style="font-size: 0.72rem; color: #34d399;">\${customer.name}</span>
                    </div>
                </div>
                <button type="button" onclick="document.getElementById('customer-due-payment-modal').remove()" style="background: transparent; border: none; color: #94a3b8; cursor: pointer;">✕</button>
            </div>

            <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 1rem; margin-bottom: 1.25rem; font-size: 0.86rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <span style="color: #94a3b8;">Pending Invoices:</span>
                    <strong>\${sales.length} record(s)</strong>
                </div>
                <div style="display: flex; justify-content: space-between;">
                    <span style="color: #94a3b8;">Total Outstanding Due:</span>
                    <strong style="color: #f87171; font-size: 1.1rem; font-family: monospace;">₹\${totalDue.toLocaleString('en-IN')}</strong>
                </div>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 0.75rem;">
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('customer-due-payment-modal').remove()">Close</button>
                <button type="button" class="btn btn-primary" onclick="window.openUniversalShareModal({ title: 'Outstanding Due Statement - ' + '\${customer.name}', text: 'Dear \${customer.name}, your total outstanding balance is ₹\${totalDue.toLocaleString(\\'en-IN\\')}.', type: 'customer', id: '\${custId}' }); document.getElementById('customer-due-payment-modal').remove();" style="background: #10b981; border-color: #10b981; color: white; font-weight: 700; display: inline-flex; align-items: center; gap: 6px;">
                    <i data-lucide="share-2" style="width: 14px; height: 14px;"></i> Share Due Statement
                </button>
            </div>
        </div>
    \`;
    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();
};
`;
  fs.writeFileSync('js/modules/customers.js', cust, 'utf8');
  console.log('3. js/modules/customers.js: added window.openCustomerDuePaymentModal');
}

// 4. js/modules/quotations.js: Unified Terms & Conditions / Special Specifications & quoteTermsBox
let quote = fs.readFileSync('js/modules/quotations.js', 'utf8');
quote = quote.replace(
  'Terms & Conditions / Description',
  'Unified Terms & Conditions / Special Specifications'
);
if (!quote.includes('quoteTermsBox')) {
  quote = quote.replace(
    'id="quote-terms-box"',
    'id="quote-terms-box" data-unified="quoteTermsBox"'
  );
}
fs.writeFileSync('js/modules/quotations.js', quote, 'utf8');
console.log('4. js/modules/quotations.js: updated Unified Terms & Conditions');

// 5. js/modules/find.js: Add AutoCAD export modal & DXF local upload helper
let find = fs.readFileSync('js/modules/find.js', 'utf8');
if (!find.includes('AutoCAD / DWG Compatible (.DXF)')) {
  find += `\n
window.handleLocalDxfFileUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        const text = event.target.result;
        const customDxf = {
            id: 'custom-' + Date.now(),
            code: file.name.replace('.dxf', '').toUpperCase(),
            name: file.name.replace('.dxf', ''),
            category: 'Custom Local CAD',
            series: 'User Uploaded',
            dimensions: { width: 100, height: 50, thickness: 1.5 },
            weightKgM: 1.45,
            referenceImageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80',
            description: 'Locally imported DXF vector blueprint: ' + file.name,
            dxfContent: text
        };
        activeMatchedDxf = customDxf;
        const host = document.getElementById('findTabContentHost');
        if (host) host.innerHTML = renderFindDxfTabHTML();
        if (window.lucide) window.lucide.createIcons();
        if (window.showStudioToast) window.showStudioToast('DXF File loaded successfully: ' + file.name);
    };
    reader.readAsText(file);
};

window.openExportToCADModal = () => {
    const existing = document.getElementById('export-to-cad-modal');
    if (existing) existing.remove();

    const dxf = activeMatchedDxf || DEFAULT_DXF_LIBRARY[0];

    const modal = document.createElement('div');
    modal.id = 'export-to-cad-modal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = 'position: fixed; inset: 0; background: rgba(0, 0, 0, 0.85); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 100095; padding: 1.5rem;';
    modal.innerHTML = \`
        <div class="glass-panel" style="width: 460px; max-width: 95vw; background: #090e17; border: 1.5px solid #a855f7; border-radius: 14px; padding: 1.75rem; color: #f8fafc; box-shadow: 0 20px 60px rgba(0,0,0,0.9);">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.85rem; margin-bottom: 1.25rem;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 36px; height: 36px; border-radius: 8px; background: rgba(168, 85, 247, 0.2); display: flex; align-items: center; justify-content: center; color: #c084fc;">
                        <i data-lucide="share" style="width: 18px; height: 18px;"></i>
                    </div>
                    <div>
                        <h3 style="margin: 0; font-size: 1.15rem; font-weight: 700;">Export Blueprint</h3>
                        <span style="font-size: 0.72rem; color: #c084fc;">\${dxf.name}</span>
                    </div>
                </div>
                <button type="button" onclick="document.getElementById('export-to-cad-modal').remove()" style="background: transparent; border: none; color: #94a3b8; cursor: pointer;">✕</button>
            </div>

            <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                <button type="button" onclick="window.downloadCurrentDxfFile(); document.getElementById('export-to-cad-modal').remove();" class="btn btn-secondary" style="display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 1rem; text-align: left; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px;">
                    <div>
                        <div style="font-weight: 700; color: #f8fafc;">AutoCAD / DWG Compatible (.DXF)</div>
                        <div style="font-size: 0.72rem; color: #94a3b8;">Full 2D profile vector with layer geometry</div>
                    </div>
                    <i data-lucide="download" style="width: 16px; height: 16px; color: #38bdf8;"></i>
                </button>

                <button type="button" onclick="window.downloadCurrentDxfFile(); document.getElementById('export-to-cad-modal').remove();" class="btn btn-secondary" style="display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 1rem; text-align: left; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px;">
                    <div>
                        <div style="font-weight: 700; color: #f8fafc;">CorelDRAW Vector Export</div>
                        <div style="font-size: 0.72rem; color: #94a3b8;">Scalable line curves for laser cutting / engraving</div>
                    </div>
                    <i data-lucide="layers" style="width: 16px; height: 16px; color: #10b981;"></i>
                </button>

                <button type="button" onclick="window.print(); document.getElementById('export-to-cad-modal').remove();" class="btn btn-secondary" style="display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 1rem; text-align: left; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px;">
                    <div>
                        <div style="font-weight: 700; color: #f8fafc;">PDF Technical Blueprint Document</div>
                        <div style="font-size: 0.72rem; color: #94a3b8;">Formatted A4 engineering drawing sheet</div>
                    </div>
                    <i data-lucide="file-text" style="width: 16px; height: 16px; color: #f59e0b;"></i>
                </button>

                <button type="button" onclick="window.exportDxfAsSVG(); document.getElementById('export-to-cad-modal').remove();" class="btn btn-secondary" style="display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 1rem; text-align: left; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px;">
                    <div>
                        <div style="font-weight: 700; color: #f8fafc;">Scalable Vector Graphics (.SVG)</div>
                        <div style="font-size: 0.72rem; color: #94a3b8;">Universal web vector graphics format</div>
                    </div>
                    <i data-lucide="code" style="width: 16px; height: 16px; color: #a855f7;"></i>
                </button>
            </div>

            <div style="margin-top: 1.25rem; display: flex; justify-content: flex-end;">
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('export-to-cad-modal').remove()">Close</button>
            </div>
        </div>
    \`;
    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();
};
`;
  fs.writeFileSync('js/modules/find.js', find, 'utf8');
  console.log('5. js/modules/find.js: appended AutoCAD export helper');
}

// 6. js/modules/production.js: compact top Back button
let prod = fs.readFileSync('js/modules/production.js', 'utf8');
if (!prod.includes("window.renderCompactBackButton('dashboard')")) {
  prod = prod.replace(
    'container.innerHTML = `',
    'container.innerHTML = `\n        ${window.renderCompactBackButton ? window.renderCompactBackButton(\'dashboard\') : \'\'}'
  );
  fs.writeFileSync('js/modules/production.js', prod, 'utf8');
  console.log('6. js/modules/production.js: added window.renderCompactBackButton');
}

// 7. js/modules/service_visits.js: replace Log Service Request with Service Request
let srv = fs.readFileSync('js/modules/service_visits.js', 'utf8');
srv = srv.replace(/<i\s+data-lucide="plus-circle"[^>]*><\/i>\s*Log Service Request/g, '<i data-lucide="plus-circle" style="width: 18px; height: 18px;"></i>\n                Service Request');
fs.writeFileSync('js/modules/service_visits.js', srv, 'utf8');
console.log('7. js/modules/service_visits.js: replaced Log Service Request with Service Request');
