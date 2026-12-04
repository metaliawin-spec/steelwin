const fs = require('fs');

// 1. reports.js: alias openStatementPrintPreview
let rep = fs.readFileSync('js/modules/reports.js', 'utf8');
if (!rep.includes('window.openStatementPrintPreview')) {
  rep += `\nwindow.openStatementPrintPreview = window.printCurrentReportStatement;\n`;
  fs.writeFileSync('js/modules/reports.js', rep, 'utf8');
  console.log('Added openStatementPrintPreview alias');
}

// 2. quotations.js: auto-populate default hardware lines
let quote = fs.readFileSync('js/modules/quotations.js', 'utf8');
const oldTermsInit = `    const defTerms = store.state?.settings?.quotationDefaults?.termsRows ? [...store.state.settings.quotationDefaults.termsRows] : [
        '1. Rates are valid for 15 days from the date of quotation.',
        '2. 50% advance along with confirmed work order.',
        '3. Delivery within 10-14 working days after advance and dimension approval.',
        '4. Transport & installation extra as per actual site conditions.'
    ];`;

const newTermsInit = `    const qDefaults = store.state?.settings?.quotationDefaults || {};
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
    ];`;

if (quote.includes(oldTermsInit)) {
  quote = quote.replace(oldTermsInit, newTermsInit);
  console.log('Quotation terms updated with default hardware lines');
}
fs.writeFileSync('js/modules/quotations.js', quote, 'utf8');

// 3. service_visits.js: format Service Request button
let srv = fs.readFileSync('js/modules/service_visits.js', 'utf8');
srv = srv.replace(
  /<button\s+onclick="window\.openNewServiceRequestModal\(\)"[^>]*>[\s\S]*?<\/button>/,
  `<button onclick="window.openNewServiceRequestModal()" class="btn btn-primary" style="display: flex; align-items: center; gap: 0.5rem; padding: 0.75rem 1.25rem; font-size: 0.95rem; font-weight: 600; box-shadow: 0 4px 15px rgba(245, 158, 11, 0.3); background: #f59e0b; border-color: #f59e0b; color: black;"><i data-lucide="plus-circle" style="width: 18px; height: 18px;"></i> Service Request</button>`
);
fs.writeFileSync('js/modules/service_visits.js', srv, 'utf8');
console.log('Service visit button formatted cleanly');
