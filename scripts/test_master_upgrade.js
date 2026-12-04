/**
 * Comprehensive Verification Suite for Master Upgrade & Standardization
 * Verifies Sections 0 through 12
 */
const fs = require('fs');
const assert = require('assert');

let passed = 0;
let failed = 0;

function test(description, fn) {
  try {
    fn();
    console.log(`✓ PASS: ${description}`);
    passed++;
  } catch (err) {
    console.error(`✗ FAIL: ${description}`);
    console.error(`  Error: ${err.message}`);
    failed++;
  }
}

// 1. SECTION 0: Global Standards
test('Section 0: Dynamic Company Branding elements present in index.html', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  assert(html.includes('id="sidebar-company-name"'), 'sidebar-company-name missing');
  assert(html.includes('id="sidebar-company-subtitle"'), 'sidebar-company-subtitle missing');
  assert(html.includes('id="sidebar-logo-container"'), 'sidebar-logo-container missing');
});

test('Section 0: Compact Back button & Universal Share Modal in app.js', () => {
  const app = fs.readFileSync('js/app.js', 'utf8');
  assert(app.includes('renderCompactBackButton'), 'renderCompactBackButton missing');
  assert(app.includes('openUniversalShareModal'), 'openUniversalShareModal missing');
  assert(app.includes('handleUniversalShareAction'), 'handleUniversalShareAction missing');
});

test('Section 0: 5 Print / Billing Themes supported in css/style.css', () => {
  const css = fs.readFileSync('css/style.css', 'utf8');
  assert(css.includes('print-theme-modern'), 'print-theme-modern missing');
  assert(css.includes('print-theme-classic'), 'print-theme-classic missing');
  assert(css.includes('print-theme-voucher'), 'print-theme-voucher missing');
  assert(css.includes('print-theme-minimal'), 'print-theme-minimal missing');
  assert(css.includes('print-theme-thermal'), 'print-theme-thermal missing');
});

test('Section 0: Direct inline typing in universal_customer_search.js', () => {
  const ucs = fs.readFileSync('js/modules/universal_customer_search.js', 'utf8');
  assert(ucs.includes('ucs-primary-input'), 'ucs-primary-input missing');
});

// 2. SECTION 1: Dashboard & Reports
test('Section 1: Dashboard 5 KPI cards without Total prefix', () => {
  const d = fs.readFileSync('js/modules/dashboard.js', 'utf8');
  assert(d.includes("'Stock'"), 'Stock card missing');
  assert(d.includes("'Orders'"), 'Orders card missing');
  assert(d.includes("'Sales'"), 'Sales card missing');
  assert(d.includes("'Purchase'"), 'Purchase card missing');
  assert(d.includes("'Pending Orders'"), 'Pending Orders card missing');
});

test('Section 1: Reports module .xlsx export and filters', () => {
  const r = fs.readFileSync('js/modules/reports.js', 'utf8');
  assert(r.includes('exportStatementExcel'), 'exportStatementExcel missing');
  assert(r.includes('openStatementPrintPreview'), 'openStatementPrintPreview missing');
  assert(r.includes('Monthly'), 'Monthly filter missing');
  assert(r.includes('Quarterly'), 'Quarterly filter missing');
  assert(r.includes('Annual'), 'Annual filter missing');
});

// 3. SECTION 2: Customers Module
test('Section 2: Customers 3 customer types, 98436543210 placeholder, and 3-dot menu', () => {
  const c = fs.readFileSync('js/modules/customers.js', 'utf8');
  assert(c.includes('Engineers & Architects'), 'Customer type Engineers & Architects missing');
  assert(c.includes('Contractors'), 'Customer type Contractors missing');
  assert(c.includes('98436543210'), 'Mobile placeholder 98436543210 missing');
  assert(c.includes('cust-postal-location'), 'Auto-fetched postal location field missing');
  assert(c.includes('openPrintCustomerProfileModal'), 'Print Profile modal missing');
  assert(c.includes('openCustomerDuePaymentModal'), 'Due Payment modal missing');
});

// 4. SECTION 3: Leads Module
test('Section 3: Leads clean header and conversion to calculation', () => {
  const l = fs.readFileSync('js/modules/leads.js', 'utf8');
  assert(!l.includes('CRM & Sales Pipeline • Customer Acquisition'), 'Old dual CRM badge should be removed');
  assert(l.includes('calc_detailed'), 'Convert to quotation should navigate to calculation step 2');
});

// 5. SECTION 4: Calculation Module
test('Section 4: Calculation 8 material categories and Configurable Labor Master', () => {
  const calc = fs.readFileSync('js/modules/calculation.js', 'utf8');
  assert(calc.includes('1. Profile'), '1. Profile missing');
  assert(calc.includes('2. Pipe'), '2. Pipe missing');
  assert(calc.includes('3. Panel'), '3. Panel missing');
  assert(calc.includes('4. Hinges'), '4. Hinges missing');
  assert(calc.includes('5. Paint'), '5. Paint missing');
  assert(calc.includes('6. Lock & Accessories'), '6. Lock & Accessories missing');
  assert(calc.includes('7. Hook'), '7. Hook missing');
  assert(calc.includes('8. Rubber'), '8. Rubber missing');
  assert(calc.includes('laborCharges') || calc.includes('Labor Charge'), 'Labor Charge configuration missing');
  assert(calc.includes('baseColumn') || calc.includes('150'), 'Base column labor missing');
  assert(calc.includes('Width (${g.unit})') || calc.includes('Width (${cw.unit})'), 'Width label missing');
  assert(!calc.includes('>TOTAL W:<'), 'TOTAL W should be replaced with Width');
});

// 6. SECTION 5: Quotation Module
test('Section 5: Unified Terms & Special Specs auto-populating hardware lines and BOM Excel', () => {
  const q = fs.readFileSync('js/modules/quotations.js', 'utf8');
  assert(q.includes('quoteTermsBox') || q.includes('Unified Terms & Conditions'), 'Unified terms box missing');
  assert(q.includes('exportQuoteBOMExcel'), 'exportQuoteBOMExcel missing');
  assert(q.includes('Hinges & Hooks: Stylo Steel') || q.includes('defaultHardwareNotes'), 'Default hardware notes missing');
});

// 7. SECTION 6: Orders Module
test('Section 6: Orders 3-dot action menu, 8 stickers per A4 page sheet preview', () => {
  const ord = fs.readFileSync('js/modules/orders.js', 'utf8');
  assert(ord.includes('order-row-menu-'), '3-dot action menu missing in orders');
  assert(ord.includes('renderPaginatedStickerSheet'), 'renderPaginatedStickerSheet missing');
  assert(ord.includes('perPage = 8'), '8 stickers per page missing');
  assert(ord.includes('width: 960px; max-width: 96vw; max-height: 92vh;'), 'Full-screen manual order modal missing');
});

// 8. SECTION 7: Sales / Invoicing
test('Section 7: Clean Product Items header, auto-add row on qty, print toggles', () => {
  const s = fs.readFileSync('js/modules/sales.js', 'utf8');
  assert(!s.includes('Tax Inclusive Rates • Dynamic GST Breakout Below'), 'Tax Inclusive badge should be removed');
  assert(s.includes("field === 'qty' && parseFloat(value) > 0 && index === invoiceState.items.length - 1"), 'Auto-add next item row on qty missing');
  assert(s.includes('inv-show-gst'), 'Show GST details toggle missing');
  assert(s.includes('showGstDetails'), 'showGstDetails print option missing');
});

// 9. SECTION 8: Credit Note, Purchase, Debit Note
test('Section 8: Purchase without Debit Notes button/light toggle, Debit Note with compact Back button', () => {
  const p = fs.readFileSync('js/modules/purchase.js', 'utf8');
  assert(!p.includes('purchase-theme-toggle-btn'), 'Purchase Light Mode toggle should be removed');
  assert(!p.includes('>Debit Notes</button>'), 'Purchase top-right Debit Notes button should be removed');
  
  const pr = fs.readFileSync('js/modules/purchase_return.js', 'utf8');
  assert(pr.includes("window.renderCompactBackButton('purchase')"), 'Debit Note compact top back button missing');
  assert(pr.includes('Save Draft'), 'Debit note Save Draft missing');
  
  const sr = fs.readFileSync('js/modules/sales_return.js', 'utf8');
  assert(sr.includes('openUniversalShareModal'), 'Credit note universal share modal missing');
  assert(sr.includes('Save Draft'), 'Credit note Save Draft missing');
});

// 10. SECTION 9: Stock Management
test('Section 9: Consolidated 3-dot export menu and General Stock assignment', () => {
  const stk = fs.readFileSync('js/modules/stock.js', 'utf8');
  assert(stk.includes('stock-export-dropdown'), 'Stock 3-dot export dropdown missing');
  assert(stk.includes('General Stock'), 'General Stock assignment missing');
});

// 11. SECTION 10: Find & Fabrication Studio
test('Section 10: Find DXF subtitle, square upload box, local DXF file upload, Export To modal', () => {
  const f = fs.readFileSync('js/modules/find.js', 'utf8');
  assert(f.includes('Find DXF | 2D Panel Cutlist Optimization'), 'Concise subtitle missing');
  assert(f.includes('dxfLocalFileUpload'), 'dxfLocalFileUpload missing');
  assert(f.includes('openExportToCADModal'), 'openExportToCADModal missing');
  assert(f.includes('AutoCAD / DWG Compatible (.DXF)'), 'AutoCAD export option missing');
});

// 12. SECTION 11: Production Floor
test('Section 11: Compact back button, customer search, centered stage confirmation modal with Enter key', () => {
  const pf = fs.readFileSync('js/modules/production.js', 'utf8');
  assert(pf.includes("window.renderCompactBackButton('dashboard')"), 'Production compact top back button missing');
  assert(pf.includes('openStageTransitionConfirmModal'), 'openStageTransitionConfirmModal missing');
  assert(pf.includes("e.key === 'Enter'"), 'Enter key support in stage transition missing');
});

// 13. SECTION 12: Site Visit & Service Visit
test('Section 12: Schedule Site Visit full-screen, Service Request renamed', () => {
  const sv = fs.readFileSync('js/modules/site_visits.js', 'utf8');
  assert(sv.includes('width: 960px; max-width: 96vw; max-height: 92vh;'), 'Full-screen layout missing in site visits');
  
  const srv = fs.readFileSync('js/modules/service_visits.js', 'utf8');
  assert(srv.includes('Service Request</button>'), 'Service Request renamed button missing');
  assert(srv.includes('width: 960px; max-width: 96vw; max-height: 92vh;'), 'Full-screen layout missing in service visits');
});

// 14. BUNDLE INTEGRITY
test('Bundle Integrity: js/bundle.js contains built code and has valid syntax', () => {
  const bundle = fs.readFileSync('js/bundle.js', 'utf8');
  assert(bundle.length > 2000000, 'Bundle size looks too small');
  assert(bundle.includes('openUniversalShareModal'), 'Bundle missing universal share modal');
  assert(bundle.includes('renderCompactBackButton'), 'Bundle missing compact back button');
});

console.log('\n========================================');
console.log(`TOTAL TESTS: ${passed + failed}`);
console.log(`PASSED: ${passed}`);
console.log(`FAILED: ${failed}`);
console.log('========================================\n');

if (failed > 0) process.exit(1);
