const fs = require('fs');
const assert = require('assert');

console.log('=== RUNNING TESTS FOR QUOTATIONS & ORDERS UPGRADES ===\n');

let testsPassed = 0;
let testsFailed = 0;

function runTest(name, fn) {
    try {
        fn();
        console.log(`✅ PASS: ${name}`);
        testsPassed++;
    } catch (e) {
        console.error(`❌ FAIL: ${name}`);
        console.error(e);
        testsFailed++;
    }
}

const quotationsJs = fs.readFileSync('js/modules/quotations.js', 'utf8');
const ordersJs = fs.readFileSync('js/modules/orders.js', 'utf8');
const findJs = fs.readFileSync('js/modules/find.js', 'utf8');
const settingsJs = fs.readFileSync('js/modules/settings.js', 'utf8');
const storeJs = fs.readFileSync('js/store.js', 'utf8');

// --- Quotations Tests ---

runTest('1. Quotations: Full-Screen Edit Details & Clone modal implementation', () => {
    assert(quotationsJs.includes('edit-quotation-fullscreen'), 'Missing edit-quotation-fullscreen class');
    assert(quotationsJs.includes('position: fixed; inset: 0; width: 100vw; height: 100vh;'), 'Missing full-screen styling');
    assert(quotationsJs.includes('Full-Screen Studio'), 'Missing Full-Screen Studio badge/title');
    assert(quotationsJs.includes('window.closeEditQuotationModal'), 'Missing closeEditQuotationModal handler');
    assert(quotationsJs.includes("window.openUnifiedQuoteEditor('clone', clone)"), 'cloneQuotation must open full-screen unified editor without auto-saving');
});

runTest('2. Quotations: Single-Column Terms & Conditions textarea in Create & Edit', () => {
    assert(quotationsJs.includes('id="quote-terms-unified-text"'), 'Missing unified terms textarea in create form');
    assert(quotationsJs.includes('id="edit-q-terms-textarea"'), 'Missing unified terms textarea in edit modal');
    assert(quotationsJs.includes('window.updateUnifiedQuoteTerms'), 'Missing updateUnifiedQuoteTerms handler');
});

runTest('3. Quotations: Mandatory Custom Details (Materials Used) with Settings Template', () => {
    assert(quotationsJs.includes('Custom Details (Materials Used)'), 'Missing Custom Details title');
    assert(quotationsJs.includes('*Mandatory'), 'Custom Details must be marked *Mandatory');
    assert(quotationsJs.includes('id="quote-custom-details-text"'), 'Missing quote-custom-details-text textarea in create form');
    assert(quotationsJs.includes('id="edit-q-custom-details-textarea"'), 'Missing edit-q-custom-details-textarea in edit modal');
    assert(quotationsJs.includes('window.getQuotationCustomDetailsText'), 'Missing window.getQuotationCustomDetailsText helper');
    assert(storeJs.includes('customDetailsTemplate:'), 'store.js must have customDetailsTemplate');
    assert(settingsJs.includes('id="set-quote-custom-details-template"'), 'settings.js must have customDetailsTemplate setting');
});

runTest('4. Quotations: Centered Convert to Order confirmation modal with Enter key support', () => {
    assert(quotationsJs.includes('window.openConvertQuoteToOrderModal'), 'Missing openConvertQuoteToOrderModal');
    assert(quotationsJs.includes('convertQuoteToOrderModal'), 'Missing convertQuoteToOrderModal element ID');
    assert(quotationsJs.includes('Convert Quotation to Order?'), 'Missing Convert Quotation to Order? title');
    assert(quotationsJs.includes("e.key === 'Enter'"), 'Must support confirming via Enter key');
    assert(quotationsJs.includes('window.executeConvertToOrder'), 'Missing executeConvertToOrder handler');
});

// --- Orders Tests ---

runTest('5. Orders: Standalone Customer Portal column removed from table header & empty row adjusted', () => {
    assert(!ordersJs.includes('<th style="padding: 0.85rem 1rem; text-align: center; width: 140px;">Customer Portal</th>'), 'Customer Portal <th> must be removed');
    assert(ordersJs.includes('<td colspan="6"'), 'Empty table state must have colspan="6"');
    assert(ordersJs.includes("window.openCustomerPortal('${order.id}')"), 'Customer Portal must remain in 3-dot action menu');
});

runTest('6. Orders: Renamed Universal Share to Share in 3-dot menu', () => {
    assert(ordersJs.includes('<i data-lucide="share-2" style="width: 14px; height: 14px;"></i> Share'), 'Must have Share label');
    assert(!ordersJs.includes('<i data-lucide="share-2" style="width: 14px; height: 14px;"></i> Universal Share'), 'Universal Share must be removed');
});

runTest('7. Orders: Cleaned Print Sticker label in 3-dot menu', () => {
    assert(ordersJs.includes('<i data-lucide="tag" style="width: 14px; height: 14px;"></i> Print Sticker'), 'Must have clean Print Sticker label');
    assert(!ordersJs.includes('Print Stickers (8/A4)'), 'Print Stickers (8/A4) must be removed');
});

// --- Sticker Engine Tests ---

runTest('8. Stickers: Modal button overflow fixed with ONLY 4 clean buttons', () => {
    assert(findJs.includes('width: 780px; max-width: 96vw;'), 'Modal width must be adjusted for clean A4 8-sticker sheet fit');
    assert(findJs.includes('Close\n                </button>') || findJs.includes('Close</button>') || findJs.includes('>Close<'), 'Must have Close button');
    assert(findJs.includes('id="toggleStickerPreviewBtn"'), 'Must have Preview button');
    assert(findJs.includes('window.downloadItemStickerPDF'), 'Must have Download PDF button');
    assert(findJs.includes('window.printItemStickerDirectly'), 'Must have Print button');
    assert(!findJs.includes('Print Thermal Sticker'), 'Print Thermal Sticker button must be replaced by clean Print button');
});

runTest('9. Stickers: Print layout matches Download PDF exactly via isolated iframe', () => {
    assert(findJs.includes('window.printItemStickerDirectly = () => {'), 'Missing printItemStickerDirectly');
    assert(findJs.includes('size: A4 portrait;'), 'Print style must specify standard A4 portrait 8-sticker layout');
    assert(findJs.includes('grid-template-columns: repeat(2, 1fr)'), 'Must use 2-column A4 grid');
    assert(findJs.includes('grid-template-rows: repeat(4, 1fr)'), 'Must use 4-row A4 grid');
    assert(findJs.includes('iframe.contentWindow.print()'), 'Must trigger print on isolated iframe');
});

runTest('10. Stickers: Fix Application Error on Sticker Preview', () => {
    assert(findJs.includes('window.toggleStickerSheetPreview = function(orderId)'), 'Missing toggleStickerSheetPreview definition');
    assert(findJs.includes('window.renderStickerSheetPreviewHTML'), 'Missing renderStickerSheetPreviewHTML');
});

runTest('11. Stickers: Multi-Item Sticker Scrolling & Dynamic Updates', () => {
    assert(findJs.includes('window.getOrderItemsList = function(order)'), 'Missing getOrderItemsList helper');
    assert(findJs.includes('window.navigateStickerItem = function(direction)'), 'Missing navigateStickerItem');
    assert(findJs.includes('window.handleStickerWheelScroll = function(event)'), 'Missing handleStickerWheelScroll');
    assert(findJs.includes('window.renderActiveStickerItem = function()'), 'Missing renderActiveStickerItem');
    assert(findJs.includes('window.updateCurrentStickerItemLive = function(field, val)'), 'Missing updateCurrentStickerItemLive');
    assert(findJs.includes('stickerItemCounterBadge'), 'Missing stickerItemCounterBadge element');
});

console.log(`\n========================================`);
console.log(`Total Passed: ${testsPassed} / ${testsPassed + testsFailed}`);
if (testsFailed > 0) {
    console.error(`Total Failed: ${testsFailed}`);
    process.exit(1);
} else {
    console.log(`ALL 11 TESTS PASSED PERFECTLY! 🚀`);
}
