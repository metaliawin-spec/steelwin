const fs = require('fs');
const assert = require('assert');

console.log('=== VERIFYING UNIFIED FULL-SCREEN QUOTATION TEMPLATE (CREATE / EDIT / CLONE) ===');

const qJs = fs.readFileSync('js/modules/quotations.js', 'utf8');
const css = fs.readFileSync('css/style.css', 'utf8');
const bundleJs = fs.readFileSync('js/bundle.js', 'utf8');

let total = 0;
let passed = 0;

function runTest(name, fn) {
    total++;
    try {
        fn();
        console.log(`✅ PASS: ${name}`);
        passed++;
    } catch (err) {
        console.error(`❌ FAIL: ${name}`);
        console.error(err.message);
    }
}

runTest('1. Create, Edit, and Clone all route into the Unified Full-Screen Quote Editor (Clone does NOT auto-save)', () => {
    assert(qJs.includes("window.openUnifiedQuoteEditor('create', createQuoteState)"), 'initCreateQuotation must open unified editor in create mode');
    assert(!qJs.includes('return window.startQuotationStudio();'), 'initCreateQuotation must no longer divert to Calculation Studio');
    assert(qJs.includes('window.openUnifiedQuoteEditor(mode, quote, focusItemIndex)'), 'openEditQuotationModal must open unified editor (including Calculation-generated quotes)');

    const cloneStart = qJs.indexOf('window.cloneQuotation = (quoteId) => {');
    const cloneEnd = qJs.indexOf('window.deleteQuotation = (quoteId) => {', cloneStart);
    const cloneBody = qJs.substring(cloneStart, cloneEnd);

    assert(!cloneBody.includes('qList.unshift(clone)'), 'cloneQuotation must NOT immediately add clone to Quotation List');
    assert(!cloneBody.includes('store.saveState()'), 'cloneQuotation must NOT auto-save on Clone click');
    assert(cloneBody.includes("window.openUnifiedQuoteEditor('clone', clone)"), 'cloneQuotation must open pre-filled full-screen editor directly');
    assert(qJs.includes("if (mode === 'create' || mode === 'clone')"), 'saveUnifiedQuotation must persist cloned quote only on explicit Save');
    assert(qJs.includes('id="uq-bottom-save-btn"'), 'Unified form must include bottom Save button');
});

runTest('2. Top Customer Section has Customer Name* with side-by-side BILLING ADDRESS & SHIPPING ADDRESS and inline edit icons', () => {
    assert(qJs.includes('Customer Name*'), 'Missing Customer Name* label');
    assert(qJs.includes('BILLING ADDRESS'), 'Missing BILLING ADDRESS block');
    assert(qJs.includes('SHIPPING ADDRESS'), 'Missing SHIPPING ADDRESS block');
    assert(qJs.includes('window.uqToggleAddressEdit'), 'Missing inline address edit toggle');
    assert(qJs.includes('window.uqSaveAddressEdit'), 'Missing inline address save handler');
});

runTest('3. Quote Metadata matches reference structure (Quote#*, Reference#, Quote Date*, Expiry Date, Salesperson, Project Name, Subject)', () => {
    assert(qJs.includes('Quote#*'), 'Missing Quote#* label');
    assert(qJs.includes('Reference#'), 'Missing Reference# label');
    assert(qJs.includes('Quote Date*'), 'Missing Quote Date* label');
    assert(qJs.includes('Expiry Date'), 'Missing Expiry Date label');
    assert(qJs.includes('Salesperson'), 'Missing Salesperson field');
    assert(qJs.includes('Project Name'), 'Missing Project Name field');
    assert(qJs.includes('Subject'), 'Missing Subject field');
    assert(qJs.includes('Let your customer know what this Quote is for'), 'Missing Subject placeholder');
    assert(qJs.includes('class="uq-divider"'), 'Missing subtle section dividers');
});

runTest('4. ITEM DETAILS Table has required columns, drag handles, duplicate/delete icons, and + Add another line', () => {
    assert(qJs.includes('ITEM DETAILS'), 'Missing ITEM DETAILS column header');
    assert(qJs.includes('QUANTITY'), 'Missing QUANTITY column header');
    assert(qJs.includes('RATE'), 'Missing RATE column header');
    assert(qJs.includes('TAX'), 'Missing TAX column header');
    assert(qJs.includes('AMOUNT'), 'Missing AMOUNT column header');
    assert(qJs.includes('uq-drag-handle'), 'Missing left row drag handle');
    assert(qJs.includes('window.uqDuplicateItemRow'), 'Missing row duplicate button');
    assert(qJs.includes('window.uqRemoveItemRow'), 'Missing row delete button');
    assert(qJs.includes('Add another line'), 'Missing + Add another line button');
    assert(qJs.includes('Type or click to select an item.'), 'Missing exact item input placeholder');
});

runTest('5. Left-Side Item Picture Thumbnail dynamically renders 2D Calculation SVGs & uploaded product images', () => {
    assert(qJs.includes('class="uq-item-thumb-box"'), 'Missing left-side item picture thumbnail box');
    assert(qJs.includes('function uqGetItemThumbnailHtml(it)'), 'Missing dynamic thumbnail renderer');
    assert(qJs.includes('it.drawingSvg'), 'Must dynamically render Calculation 2D drawingSvg inside thumbnail box');
    assert(qJs.includes('window.generateWindowCadSvg'), 'Must support fallback CAD SVG synthesis');
    assert(qJs.includes('window.uqHandleRowImageSelected'), 'Must support uploading/replacing item product pictures');
});

runTest('6. Totals Summary Box displays Sub Total, Discount %, Shipping Charges (with Apply Tax on Shipping Charge), Adjustment, and Total', () => {
    assert(qJs.includes('Sub Total'), 'Missing Sub Total');
    assert(qJs.includes('id="uq-discount-pct"'), 'Missing Discount % input');
    assert(qJs.includes('Shipping Charges'), 'Missing Shipping Charges');
    assert(qJs.includes('Apply Tax on Shipping Charge'), 'Missing Apply Tax on Shipping Charge option');
    assert(qJs.includes('window.uqToggleShippingTax'), 'Missing Apply Tax on Shipping Charge handler');
    assert(qJs.includes('id="uq-adjustment-label"'), 'Missing editable Adjustment label');
    assert(qJs.includes('id="uq-adjustment-input"'), 'Missing Adjustment input');
    assert(qJs.includes('id="uq-grand-total"'), 'Missing bold Grand Total');
});

runTest('7. Customer Notes, single-column Terms & Conditions, and Attach File(s) to Quote (Upload File)', () => {
    assert(qJs.includes('Customer Notes'), 'Missing Customer Notes label');
    assert(qJs.includes('Looking forward for your business.'), 'Missing Customer Notes placeholder');
    assert(qJs.includes('Terms &amp; Conditions'), 'Missing Terms & Conditions label');
    assert(qJs.includes('Enter the terms and conditions of your business to be displayed in your transaction'), 'Missing Terms placeholder');
    assert(qJs.includes('Attach File(s) to Quote'), 'Missing Attach File(s) to Quote');
    assert(qJs.includes('Upload File'), 'Missing Upload File button');
    assert(qJs.includes('You can upload a maximum of 5 files, 5MB each'), 'Missing attachment limits helper text');
});

runTest('8. Unified template enforces browser autofill suppression and CSS styles exist in bundle', () => {
    assert(qJs.includes('<form autocomplete="off" id="unified-quotation-form"'), 'Unified quote form must enforce autocomplete="off"');
    assert(css.includes('.uq-fullscreen'), 'Missing .uq-fullscreen CSS');
    assert(css.includes('.uq-item-thumb-box'), 'Missing .uq-item-thumb-box CSS');
    assert(bundleJs.includes('window.openUnifiedQuoteEditor'), 'Bundle missing openUnifiedQuoteEditor');
    assert(bundleJs.includes('uq-item-thumb-box'), 'Bundle missing uq-item-thumb-box');
});

console.log('========================================');
console.log(`Total Passed: ${passed} / ${total}`);
if (passed !== total) {
    process.exit(1);
}
console.log('ALL UNIFIED QUOTATION TEMPLATE TESTS PASSED! 🚀');
