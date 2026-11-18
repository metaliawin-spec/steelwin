// scripts/verify_dashboard_adjusted_layout.js
import assert from 'assert';
import fs from 'fs';
import path from 'path';

console.log('================================================================');
console.log('📐 VERIFYING: DASHBOARD ADJUSTED LAYOUT & SIZING');
console.log('================================================================');

let passed = 0;
let total = 0;

function it(desc, fn) {
    total++;
    try {
        fn();
        console.log(`  ✓ PASS: ${desc}`);
        passed++;
    } catch (err) {
        console.error(`  ❌ FAIL: ${desc}`);
        console.error(`     Error: ${err.message}`);
    }
}

const dashboardPath = path.resolve('./js/modules/dashboard.js');
const bundlePath = path.resolve('./js/bundle.js');
const cssPath = path.resolve('./css/style.css');

const dashboardCode = fs.readFileSync(dashboardPath, 'utf8');
const bundleCode = fs.readFileSync(bundlePath, 'utf8');
const cssCode = fs.readFileSync(cssPath, 'utf8');

// 1. Quotation & Service (Left Column)
it('Left column has Quotation Pending on top and Site Visit & Service directly below it', () => {
    const qIndex = dashboardCode.indexOf('id="quotation-pending-scroll-container"');
    const sIndex = dashboardCode.indexOf('id="site-visit-service-scroll-container"');
    assert(qIndex !== -1, 'quotation-pending-scroll-container not found');
    assert(sIndex !== -1, 'site-visit-service-scroll-container not found');
    assert(qIndex < sIndex, 'Quotation Pending must be positioned above Site Visit & Service');
});

it('Left column is given 25% increased width (minmax(0, 1.25fr) minmax(320px, 1fr))', () => {
    assert(dashboardCode.includes('grid-template-columns: minmax(0, 1.25fr) minmax(320px, 1fr)'));
});

it('Internal space/padding of Quotation & Service sections is increased by 25% (padding: 1.35rem 1.65rem)', () => {
    assert(dashboardCode.includes('padding: 1.35rem 1.65rem'));
});

// 2. Stock Sections (Right Column)
it('Right column has Out of Stock on top and Low Stock directly below it', () => {
    const outIndex = dashboardCode.indexOf('id="out-of-stock-scroll-container"');
    const lowIndex = dashboardCode.indexOf('id="low-stock-scroll-container"');
    assert(outIndex !== -1, 'out-of-stock-scroll-container not found');
    assert(lowIndex !== -1, 'low-stock-scroll-container not found');
    assert(outIndex < lowIndex, 'Out of Stock must be positioned above Low Stock');
});

it('Quotation & Service (Left Column) and Stock Sections (Right Column) are in the same 2-column layout', () => {
    assert(dashboardCode.includes('class="dashboard-main-two-columns"'));
    assert(dashboardCode.includes('class="dashboard-left-column"'));
    assert(dashboardCode.includes('class="dashboard-right-column"'));
});

// 3. Delivery Location Map: 50% width
it('Delivery Location Map card width is reduced to 50% (width: 50%)', () => {
    assert(dashboardCode.includes('class="glass-panel map-canvas-card" style="width: 50%'));
});

// 4. Delivery Stats Relocation: Directly at top, above the map
it('Delivery statistics summary is positioned directly at the top, above the Delivery Location map SVG', () => {
    const statsIndex = dashboardCode.indexOf('id="mapDeliveryMetricsBar"');
    const mapSvgIndex = dashboardCode.indexOf('${createSmartZoomIndiaMapSvg()}');
    assert(statsIndex !== -1, 'mapDeliveryMetricsBar not found');
    assert(mapSvgIndex !== -1, 'createSmartZoomIndiaMapSvg not found');
    assert(statsIndex < mapSvgIndex, 'Delivery stats summary must be above the map SVG');
});

it('Delivery statistics summary has top-positioned border/padding (border-bottom and margin-bottom)', () => {
    assert(dashboardCode.includes('border-bottom: 1px solid var(--glass-border)'));
    assert(dashboardCode.includes('border-top: none'));
});

it('css/style.css contains styles for .map-delivery-metrics-bar with border-bottom and top positioning', () => {
    assert(cssCode.includes('border-bottom: 1px solid var(--glass-border) !important'));
    assert(cssCode.includes('border-top: none !important'));
});

// 5. Bundle Verification
it('bundle.js contains the updated 2-column middle section and 50% map with stats at top', () => {
    assert(bundleCode.includes('grid-template-columns: minmax(0, 1.25fr) minmax(320px, 1fr)'));
    assert(bundleCode.includes('class="glass-panel map-canvas-card" style="width: 50%'));
    const bStatsIndex = bundleCode.indexOf('id="mapDeliveryMetricsBar"');
    const bMapSvgIndex = bundleCode.indexOf('id="india-3d-map-svg"');
    assert(bStatsIndex !== -1 && bMapSvgIndex !== -1);
    assert(bStatsIndex < bMapSvgIndex, 'In bundle.js, mapDeliveryMetricsBar must be above the map SVG');
});

console.log('================================================================');
console.log(`TOTAL TESTS: ${total} | PASSED: ${passed} | FAILED: ${total - passed}`);
console.log('================================================================');

if (passed !== total) {
    process.exit(1);
}
