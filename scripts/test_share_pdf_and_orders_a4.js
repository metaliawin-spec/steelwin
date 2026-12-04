const fs = require('fs');
const assert = require('assert');

console.log('=== VERIFYING EXACT PDF SHARING, A4 8-STICKER PRINT & ORDERS LIST UI ===');

const qJs = fs.readFileSync('js/modules/quotations.js', 'utf8');
const salesJs = fs.readFileSync('js/modules/sales.js', 'utf8');
const purchaseJs = fs.readFileSync('js/modules/purchase.js', 'utf8');
const srJs = fs.readFileSync('js/modules/sales_return.js', 'utf8');
const prJs = fs.readFileSync('js/modules/purchase_return.js', 'utf8');
const ordersJs = fs.readFileSync('js/modules/orders.js', 'utf8');
const findJs = fs.readFileSync('js/modules/find.js', 'utf8');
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

// --- 1. Exact Document PDF Sharing Across All Billing Modules ---

runTest('1. All billing modules expose exact printable document HTML renderers matching Print', () => {
    assert(salesJs.includes('window.renderPrintableSalesInvoiceHTML ='), 'sales.js missing renderPrintableSalesInvoiceHTML');
    assert(purchaseJs.includes('window.renderPrintablePurchaseHTML ='), 'purchase.js missing renderPrintablePurchaseHTML');
    assert(srJs.includes('window.renderPrintableCreditNoteHTML ='), 'sales_return.js missing renderPrintableCreditNoteHTML');
    assert(prJs.includes('window.renderPrintableDebitNoteHTML ='), 'purchase_return.js missing renderPrintableDebitNoteHTML');
    assert(qJs.includes('window.renderPrintableQuotationHTML ='), 'quotations.js missing renderPrintableQuotationHTML');
});

runTest('2. Universal Share resolves exact records across Sales, Quotations, Purchases, Credit Note & Debit Note', () => {
    assert(qJs.includes('window.resolveDocumentRecordForShare ='), 'Missing resolveDocumentRecordForShare');
    assert(qJs.includes('store.state.sales'), 'Must look up Sales records');
    assert(qJs.includes('store.state.purchases'), 'Must look up Purchase records');
    assert(qJs.includes('store.state.salesReturns'), 'Must look up Credit Note records');
    assert(qJs.includes('store.state.purchaseReturns'), 'Must look up Debit Note records');
    assert(srJs.includes("window.openShareOnWhatsAppModal(cnId, 'Credit Note')"), 'Credit Note Share must route through PDF Share modal');
});

runTest('3. Universal PDF generator compiles exact matching PDF per document type (no generic statement)', () => {
    assert(qJs.includes('window.generateDocumentPdfBlob = async'), 'Missing generateDocumentPdfBlob');
    assert(qJs.includes('window.renderPrintableSalesInvoiceHTML(record)'), 'Sales Share must compile Sales Invoice PDF');
    assert(qJs.includes('window.renderPrintablePurchaseHTML(record)'), 'Purchase Share must compile Purchase PDF');
    assert(qJs.includes('window.renderPrintableCreditNoteHTML(record)'), 'Credit Note Share must compile Credit Note PDF');
    assert(qJs.includes('window.renderPrintableDebitNoteHTML(record)'), 'Debit Note Share must compile Debit Note PDF');
    assert(qJs.includes('window.renderPrintableQuotationHTML(record'), 'Quotation Share must compile Quotation PDF');
    assert(!qJs.includes("const custName = quote.customer || custObj.name || 'Subair Nechikkattu';"), 'Hardcoded dummy fallback customer must be removed');
});

// --- 2. Orders A4 8-Sticker Layout (2 Columns x 4 Rows) ---

runTest('4. Print Sticker builds strict A4 8-sticker layout (2 Columns x 4 Rows per A4 page)', () => {
    assert(findJs.includes('window.buildA4StickerPagesHTML = function'), 'Missing buildA4StickerPagesHTML');
    assert(findJs.includes('window.buildA4StickerCellHTML = function'), 'Missing buildA4StickerCellHTML');
    assert(findJs.includes('grid-template-columns: repeat(2, 1fr)'), 'Missing 2-column A4 grid');
    assert(findJs.includes('grid-template-rows: repeat(4, 1fr)'), 'Missing 4-row A4 grid');
    assert(findJs.includes('aspect-ratio: 210 / 297'), 'Preview must display exact A4 proportions');
    assert(findJs.includes('isSheetView: true'), 'Preview modal must default to A4 8-sticker sheet view');
});

runTest('5. Sticker Print and Download PDF both produce the exact same A4 8-sticker output', () => {
    assert(findJs.includes("format: 'a4', orientation: 'portrait'"), 'Download PDF must use standard A4 portrait format');
    assert(findJs.includes('window.buildA4StickerPagesHTML(state, true)'), 'Download PDF & Print must both render buildA4StickerPagesHTML(state, true)');
    assert(findJs.includes('size: A4 portrait;'), 'Print iframe CSS must enforce @page size: A4 portrait');
    assert(findJs.includes('iframe.contentWindow.print()'), 'Print must trigger isolated iframe print');
});

// --- 3. Orders List Header Cleanup & Scrollable 3-Dot Action Menu ---

runTest('6. Orders List header removes Order Management & Tracking and Convert banner, keeping clean Orders List title', () => {
    assert(!ordersJs.includes('Order Management &amp; Tracking'), 'Order Management & Tracking caption must be removed');
    assert(!ordersJs.includes('Customer Portal Live Sync'), 'Extra header badge must be removed');
    assert(!ordersJs.includes('Convert from Quotations'), 'Convert from Quotations banner/button must be removed');
    assert(!ordersJs.includes('Convert a quotation'), 'Convert a quotation caption must be removed');
    assert(ordersJs.includes('Orders List'), 'Clean Orders List title must be present');
});

runTest('7. Orders List 3-dot (⋮) action menu uses fixed viewport-aware positioning and vertical scrolling', () => {
    assert(ordersJs.includes("window.toggleOrderRowMenu('${order.id}', event)"), '3-dot button must pass event to toggleOrderRowMenu');
    assert(ordersJs.includes("el.style.position = 'fixed'"), '3-dot menu must use fixed positioning to prevent clipping');
    assert(ordersJs.includes("el.style.overflowY = 'auto'"), '3-dot menu must be scrollable');
    assert(ordersJs.includes('max-height: min(300px, calc(100vh - 24px)); overflow-y: auto;'), '3-dot menu container must enforce scrollable max-height');
    assert(ordersJs.includes('overflow: visible;'), 'Orders table wrapper must not clip dropdowns');
});

runTest('8. Bundle includes all exact PDF share, A4 8-sticker, and Orders List updates', () => {
    assert(bundleJs.includes('window.renderPrintableSalesInvoiceHTML'), 'Bundle missing renderPrintableSalesInvoiceHTML');
    assert(bundleJs.includes('window.generateDocumentPdfBlob'), 'Bundle missing generateDocumentPdfBlob');
    assert(bundleJs.includes('window.buildA4StickerPagesHTML'), 'Bundle missing buildA4StickerPagesHTML');
    assert(bundleJs.includes('Orders List'), 'Bundle missing Orders List');
});

console.log('========================================');
console.log(`Total Passed: ${passed} / ${total}`);
if (passed !== total) {
    process.exit(1);
}
console.log('ALL SHARE PDF, A4 STICKER & ORDERS LIST TESTS PASSED! 🚀');
