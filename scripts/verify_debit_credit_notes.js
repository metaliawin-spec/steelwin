const fs = require('fs');
const path = require('path');

// Mock browser globals for Node environment if running headless
if (typeof global.localStorage === 'undefined') {
    global.localStorage = {
        getItem: () => null,
        setItem: () => {},
        removeItem: () => {},
        clear: () => {}
    };
}
if (typeof global.window === 'undefined') {
    global.window = {
        location: { hash: '' }
    };
}

const bundlePath = path.join(__dirname, '..', 'js', 'bundle.js');
const stylePath = path.join(__dirname, '..', 'css', 'style.css');
const appPath = path.join(__dirname, '..', 'js', 'app.js');
const dcnPath = path.join(__dirname, '..', 'js', 'modules', 'debit_credit_note.js');
const prPath = path.join(__dirname, '..', 'js', 'modules', 'purchase_return.js');
const srPath = path.join(__dirname, '..', 'js', 'modules', 'sales_return.js');

const bundle = fs.readFileSync(bundlePath, 'utf8');
const style = fs.readFileSync(stylePath, 'utf8');
const appJs = fs.readFileSync(appPath, 'utf8');
const dcnJs = fs.readFileSync(dcnPath, 'utf8');
const prJs = fs.readFileSync(prPath, 'utf8');
const srJs = fs.readFileSync(srPath, 'utf8');

console.log('================================================================');
console.log('📑 VERIFYING: DEBIT NOTE & CREDIT NOTE MODULES & THEMES');
console.log('================================================================\n');

let passedCount = 0;
let failedCount = 0;

function assert(condition, testName) {
    if (condition) {
        console.log(`  ✓ PASS: ${testName}`);
        passedCount++;
    } else {
        console.error(`  ✗ FAIL: ${testName}`);
        failedCount++;
    }
}

// --- Section 1: Module Renaming ---
console.log('--- Section 1: Module Renaming & Navigation ---');
assert(appJs.includes("{ id: 'sales_return', label: 'Credit Note'"), 'Sidebar menu renames Sales Return to "Credit Note"');
assert(appJs.includes("{ id: 'purchase_return', label: 'Debit Note'"), 'Sidebar menu renames Purchase Return to "Debit Note"');
assert(bundle.includes("Credit Note") && bundle.includes("Debit Note"), 'Bundle reflects "Credit Note" and "Debit Note" in nav items');
assert(prJs.includes("Debit Note"), 'Purchase Return module heading re-titled to "Debit Note"');
assert(srJs.includes("Credit Note"), 'Sales Return module heading re-titled to "Credit Note"');
assert(prJs.includes("New Debit Note"), 'Purchase Return module primary action renamed to "New Debit Note"');
assert(srJs.includes("New Credit Note"), 'Sales Return module primary action renamed to "New Credit Note"');
assert(appJs.includes("viewId === 'credit_note'") && appJs.includes("viewId === 'debit_note'"), 'Router supports #credit_note and #debit_note direct aliases');

// --- Section 2: Exact Layout Replication (Screenshots) ---
console.log('\n--- Section 2: Screenshot UI Layout Replication ---');
// Customer Information Card
assert(dcnJs.includes("Customer Information") || dcnJs.includes("Vendor / Customer Information"), 'Card 1 header present');
assert(dcnJs.includes("M/S.") && dcnJs.includes("dcn-req"), 'Customer Information: M/S.* field with required indicator present');
assert(dcnJs.includes("dcn-address") && dcnJs.includes("Billing Address"), 'Customer Information: Address multi-line textarea present');
assert(dcnJs.includes("dcn-contact-person") && dcnJs.includes("Contact Person"), 'Customer Information: Contact Person field present');
assert(dcnJs.includes("dcn-phone-no") && dcnJs.includes("Phone No"), 'Customer Information: Phone No field present');
assert(dcnJs.includes("dcn-gstin") && dcnJs.includes("GSTIN / PAN"), 'Customer Information: GSTIN / PAN field present');
assert(dcnJs.includes("dcn-rev-charge") && dcnJs.includes("Rev. Charge"), 'Customer Information: Rev. Charge dropdown present');
assert(dcnJs.includes("dcn-ship-to") && dcnJs.includes("Ship To"), 'Customer Information: Ship To dropdown present');
assert(dcnJs.includes("Place of Supply") && dcnJs.includes("dcn-pos"), 'Customer Information: Place of Supply* field present');

// Note Details Card
assert(dcnJs.includes("Debit Note Detail") && dcnJs.includes("Credit Note Detail"), 'Card 2 header supports Debit & Credit Note Detail');
assert(dcnJs.includes("Doc. Type") && dcnJs.includes("Tax Invoice") && dcnJs.includes("Bill of Supply"), 'Note Details: Doc. Type dropdown present');
assert(dcnJs.includes("Type") && dcnJs.includes("Against Invoice") && dcnJs.includes("Goods Damaged"), 'Note Details: D.N. Type / C.N. Type dropdown present');
assert(dcnJs.includes("dcn-triplet-group") && dcnJs.includes("dcn-prefix") && dcnJs.includes("dcn-seqno") && dcnJs.includes("dcn-postfix"), 'Note Details: 3-part D.N./C.N. No.* (Prefix, 1, Postfix) present');
assert(dcnJs.includes("dcn-note-date") && dcnJs.includes("Date"), 'Note Details: D.N. / C.N. Date* present');
assert(dcnJs.includes("Against Invoice No") && dcnJs.includes("Please enter invoice number with prefix & postfix."), 'Note Details: Invoice No.* with italic helper note present');
assert(dcnJs.includes("Invoice Date") && dcnJs.includes("dd/mm/yy"), 'Note Details: Invoice Date present');
assert(dcnJs.includes("Challan No.") && dcnJs.includes("Challan Date"), 'Note Details: Challan No. and Challan Date present');
assert(dcnJs.includes("L.R. No.") && dcnJs.includes("E-Way No."), 'Note Details: L.R. No. and E-Way No. present');
assert(dcnJs.includes("Select Delivery Mode") && dcnJs.includes("By Hand") && dcnJs.includes("Road Transport"), 'Note Details: Delivery mode dropdown present');

// Product Items Card
assert(dcnJs.includes("Product Items"), 'Card 3: Product Items header present');
assert(dcnJs.includes("dcn-pill-toggle") && dcnJs.includes("Discount :") && dcnJs.includes("Rs") && dcnJs.includes("%"), 'Product Items: Discount pill toggle [ Rs ] [ % ] present');
assert(dcnJs.includes("SR.") && dcnJs.includes("PRODUCT / OTHER CHARGES") && dcnJs.includes("HSN/SAC CODE"), 'Product Items: Table headers matching reference present');
assert(dcnJs.includes("QTY.") && dcnJs.includes("UOM") && dcnJs.includes("PRICE (RS)") && dcnJs.includes("DISCOUNT") && dcnJs.includes("IGST") && dcnJs.includes("TOTAL"), 'Product Items: Remaining columns matching reference present');
assert(dcnJs.includes("Enter Product name"), 'Product Items: Product input with placeholder present');
assert(dcnJs.includes("dcn-textarea-yellow") && dcnJs.includes("Item Note...."), 'Product Items: Item Note.... yellow textarea directly below product present');
assert(dcnJs.includes("dcn-add-item-btn") && dcnJs.includes("+ Add Item"), 'Product Items: + Add Item button present');
assert(dcnJs.includes("Total Debit. Val") && dcnJs.includes("Total Credit. Val") && dcnJs.includes("dcn-summary-row"), 'Product Items: Yellow bottom summary row (Total Debit. Val / Total Credit. Val) present');

// Bottom Left: Bank, Terms & Remarks
assert(dcnJs.includes("Hide Bank Details") && dcnJs.includes("Show Bank Details"), 'Bottom Left: Bank dropdown present');
assert(dcnJs.includes("Terms & Condition / Additional Note") && dcnJs.includes("Add Notes"), 'Bottom Left: Terms & Condition / Additional Note with + Add Notes present');
assert(dcnJs.includes("Document Note / Remarks") && dcnJs.includes("Not Visible on Print"), 'Bottom Left: Document Note / Remarks with "Not Visible on Print" present');

// Bottom Right: Totals / Tax Calculation Area
assert(dcnJs.includes("Taxable") && dcnJs.includes("dcn-total-row"), 'Totals: Taxable row present');
assert(dcnJs.includes("+ Add Additional Charge") && dcnJs.includes("promptAdditionalCharge"), 'Totals: + Add Additional Charge present');
assert(dcnJs.includes("Total Taxable"), 'Totals: Total Taxable row present');
assert(dcnJs.includes("TCS") && dcnJs.includes("dcn-dashed-input"), 'Totals: TCS row with dashed border input present');
assert(dcnJs.includes("Total Tax"), 'Totals: Total Tax row present');
assert(dcnJs.includes("Discount") && dcnJs.includes("dcn-calc-input-row"), 'Totals: Discount row with dashed input, operator, type present');
assert(dcnJs.includes("Round Off") && dcnJs.includes("dcn-switch") && dcnJs.includes("dcn-slider"), 'Totals: Round Off green switch slider present');
assert(dcnJs.includes("dcn-grand-total-banner") && dcnJs.includes("Grand Total"), 'Totals: Grand Total banner present');
assert(dcnJs.includes("Total in Words") && dcnJs.includes("dcn-words-area"), 'Totals: Total in Words area present');
assert(dcnJs.includes("Smart Suggestion") && dcnJs.includes("dcn-smart-btn"), 'Totals: Smart Suggestion with green + button present');

// Footer Actions
assert(dcnJs.includes("Back") && dcnJs.includes("exitDebitCreditNote"), 'Footer: < Back button present');
assert(dcnJs.includes("Save Draft") && dcnJs.includes("saveDcnDraft"), 'Footer: Save Draft button present');
assert(dcnJs.includes("Save & Print") && dcnJs.includes("saveAndPrintDcn"), 'Footer: Save & Print button present');
assert(dcnJs.includes("Save") && dcnJs.includes("saveDcnRecord"), 'Footer: Save button present');

// --- Section 3: Seamless Light & Dark Theme Support ---
console.log('\n--- Section 3: Dual-Theme (Light Mode & Dark Mode) Styling ---');
assert(style.includes('[data-theme="light"] .dcn-card') && style.includes('background: #ffffff !important'), 'CSS: Light theme card background #ffffff');
assert(style.includes('[data-theme="light"] .dcn-textarea-yellow') && style.includes('background: #fef9c3 !important'), 'CSS: Light theme item note textarea pale yellow');
assert(style.includes('[data-theme="light"] .dcn-summary-row') && style.includes('background: #fef08a !important'), 'CSS: Light theme bottom summary row #fef08a');
assert(style.includes('[data-theme="light"] .dcn-grand-total-banner') && style.includes('background: #fef08a !important'), 'CSS: Light theme Grand Total banner #fef08a');
assert(style.includes('[data-theme="light"] .dcn-input') && style.includes('background: #ffffff !important'), 'CSS: Light theme input crisp white');

assert(style.includes('[data-theme="dark"] .dcn-card') || style.includes(':not([data-theme="light"]) .dcn-card'), 'CSS: Dark theme card styles defined');
assert(style.includes('[data-theme="dark"] .dcn-summary-row') || style.includes(':not([data-theme="light"]) .dcn-summary-row'), 'CSS: Dark theme rich golden summary row defined');
assert(style.includes('[data-theme="dark"] .dcn-grand-total-banner') || style.includes(':not([data-theme="light"]) .dcn-grand-total-banner'), 'CSS: Dark theme rich golden Grand Total banner defined');
assert(dcnJs.includes("toggleDebitCreditTheme") && dcnJs.includes("dcn-theme-pill-btn"), 'Component includes instant inline theme toggle button');

// --- Section 4: Indian Currency Number-to-Words Logic ---
console.log('\n--- Section 4: Dynamic Indian Rupee Words Conversion ---');
const { numberToWordsINR } = require('../js/modules/debit_credit_note.js');

assert(numberToWordsINR(0) === '₹ ZERO RUPEES ONLY', 'NumberToWords: 0 -> "₹ ZERO RUPEES ONLY"');
assert(numberToWordsINR(100) === '₹ ONE HUNDRED RUPEES ONLY', 'NumberToWords: 100 -> "₹ ONE HUNDRED RUPEES ONLY"');
assert(numberToWordsINR(1250) === '₹ ONE THOUSAND TWO HUNDRED AND FIFTY RUPEES ONLY', 'NumberToWords: 1250 -> "₹ ONE THOUSAND TWO HUNDRED AND FIFTY RUPEES ONLY"');
assert(numberToWordsINR(4873320) === '₹ FORTY EIGHT LAKH SEVENTY THREE THOUSAND THREE HUNDRED AND TWENTY RUPEES ONLY', 'NumberToWords: 48,73,320 -> Lakhs & Thousands formatted');

// Backward Compatibility Tests
console.log('\n--- Section 5: Backward Compatibility & Test Suite Invariants ---');
assert(bundle.includes('openNewSalesReturnModal'), 'Preserves openNewSalesReturnModal for existing ERP test suite');
assert(bundle.includes('openNewPurchaseReturnModal'), 'Preserves openNewPurchaseReturnModal for existing ERP test suite');
assert(bundle.includes('openNewCreditNoteModal'), 'Exposes openNewCreditNoteModal');
assert(bundle.includes('openNewDebitNoteModal'), 'Exposes openNewDebitNoteModal');
assert(bundle.includes('printDebitCreditNote'), 'Exposes printable voucher engine');

console.log('\n================================================================');
console.log(`TOTAL TESTS: ${passedCount + failedCount} | PASSED: ${passedCount} | FAILED: ${failedCount}`);
console.log('================================================================\n');

if (failedCount > 0) process.exit(1);
