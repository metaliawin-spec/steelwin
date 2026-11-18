// scripts/verify_dashboard_bottom_map.js
import assert from 'assert';
import fs from 'fs';
import path from 'path';

console.log('================================================================');
console.log('📍 VERIFYING: DASHBOARD DELIVERY LOCATIONS BOTTOM PLACEMENT & FIX');
console.log('================================================================');

// Polyfills for Node environment
global.window = global.window || {};
global.document = {
    getElementById: () => null,
    querySelectorAll: () => [],
    addEventListener: () => {}
};
global.localStorage = {
    _data: {},
    getItem(k) { return this._data[k] || null; },
    setItem(k, v) { this._data[k] = String(v); },
    removeItem(k) { delete this._data[k]; }
};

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

// Read dashboard.js and bundle.js
const dashboardPath = path.resolve('./js/modules/dashboard.js');
const bundlePath = path.resolve('./js/bundle.js');
const dashboardCode = fs.readFileSync(dashboardPath, 'utf8');
const bundleCode = fs.readFileSync(bundlePath, 'utf8');

// 1. Placement Default and Toggle logic
it('dashboard.js defines window.dashboardMapPlacement defaulting to "bottom"', () => {
    assert(dashboardCode.includes("window.dashboardMapPlacement = savedPlacement || window.dashboardMapPlacement || 'bottom'"));
});

it('dashboard.js exposes window.toggleDashboardMapPlacement function', () => {
    assert(dashboardCode.includes('window.toggleDashboardMapPlacement = () => {'));
});

it('dashboard.js renders bottomHorizontalLayoutHtml above mainExpandedSectionHtml when isMapAtBottom is true', () => {
    assert(dashboardCode.includes('${isMapAtBottom ? bottomHorizontalLayoutHtml : mainExpandedSectionHtml}'));
    assert(dashboardCode.includes('${isMapAtBottom ? mainExpandedSectionHtml : bottomHorizontalLayoutHtml}'));
});

// 2. Map SVG Viewbox and Southern Clearance (fixing bottom clipping)
it('SVG viewBox is updated from 0 0 612 696 to "0 -10 612 735" for full South India visibility', () => {
    assert(dashboardCode.includes('viewBox="0 -10 612 735"'));
    assert(!dashboardCode.includes('viewBox="0 0 612 696"'));
});

it('Double-click reset in handleIndiaMapDoubleClick uses [0, -10, 612, 735]', () => {
    assert(dashboardCode.includes('[0, -10, 612, 735]'));
});

it('Pan and drag initial viewBox uses [0, -10, 612, 735]', () => {
    assert(dashboardCode.includes('let startVb = [0, -10, 612, 735];'));
});

// 3. Header toggle button
it('Delivery Locations card header contains 1-click toggle button for placement', () => {
    assert(dashboardCode.includes('onclick="window.toggleDashboardMapPlacement()"'));
    assert(dashboardCode.includes('Bottom Section (Active)'));
});

// 4. Delivery Metrics Bar visibility (no clipping at bottom)
it('Delivery metrics bar has margin-top: auto and flex-shrink: 0 to prevent cutoff', () => {
    assert(dashboardCode.includes('id="mapDeliveryMetricsBar"'));
    assert(dashboardCode.includes('margin-top: auto; padding-top: 0.75rem; border-top: 1px solid var(--glass-border); width: 100%; box-sizing: border-box; flex-shrink: 0;'));
});

// 5. Bundle.js verification
it('bundle.js contains window.toggleDashboardMapPlacement', () => {
    assert(bundleCode.includes('window.toggleDashboardMapPlacement = () => {'));
});

it('bundle.js contains the updated viewBox 0 -10 612 735', () => {
    assert(bundleCode.includes('viewBox="0 -10 612 735"'));
});

console.log('================================================================');
console.log(`TOTAL TESTS: ${total} | PASSED: ${passed} | FAILED: ${total - passed}`);
console.log('================================================================');

if (passed !== total) {
    process.exit(1);
}

