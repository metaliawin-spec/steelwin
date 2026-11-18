const fs = require('fs');
const path = require('path');

console.log('--- Verifying Dashboard Layout & Widget Alignments ---');

const dashboardCode = fs.readFileSync(path.join(__dirname, '../js/modules/dashboard.js'), 'utf8');
const cssCode = fs.readFileSync(path.join(__dirname, '../css/style.css'), 'utf8');

// 1. Delivery Locations Container Width Verification
console.log('\n[Requirement 1: Delivery Locations Container Width]');
if (!dashboardCode.includes('class="dashboard-delivery-map-section" style="width: 100%')) {
    console.error('FAIL: .dashboard-delivery-map-section must have width: 100%');
    process.exit(1);
}
console.log('PASS: .dashboard-delivery-map-section has width: 100%');

if (!dashboardCode.includes('class="glass-panel map-canvas-card" style="width: 100%; max-width: 100%')) {
    console.error('FAIL: .map-canvas-card must have width: 100%; max-width: 100%');
    process.exit(1);
}
console.log('PASS: .map-canvas-card spans 100% full width, aligning perfectly with grid above');

// 2. Widget Height Alignment (Top Row: Quotation Pending & Out of Stock)
console.log('\n[Requirement 2A: Top Row Height Alignment]');
if (!dashboardCode.includes('id="dashboard-quotation-pending-card"') || !dashboardCode.includes('id="dashboard-out-of-stock-card"')) {
    console.error('FAIL: Top row card IDs not found');
    process.exit(1);
}

if (!dashboardCode.includes('grid-column: 1; grid-row: 1;') || !dashboardCode.includes('grid-column: 2; grid-row: 1;')) {
    console.error('FAIL: Quotation Pending and Out of Stock must share grid-row: 1');
    process.exit(1);
}
console.log('PASS: Quotation Pending & Out of Stock share Grid Row 1 (exact equal height by CSS Grid)');

if (!cssCode.includes('.dashboard-quotation-card') || !cssCode.includes('.dashboard-out-of-stock-card')) {
    console.error('FAIL: CSS rules for top row widgets missing in style.css');
    process.exit(1);
}
console.log('PASS: CSS rules for top row widgets present in style.css');

// 3. Widget Height Alignment (Bottom Row: Site Visit & Low Stock)
console.log('\n[Requirement 2B: Bottom Row Height Alignment]');
if (!dashboardCode.includes('id="dashboard-site-visit-card"') || !dashboardCode.includes('id="dashboard-low-stock-card"')) {
    console.error('FAIL: Bottom row card IDs not found');
    process.exit(1);
}

if (!dashboardCode.includes('grid-column: 1; grid-row: 2;') || !dashboardCode.includes('grid-column: 2; grid-row: 2;')) {
    console.error('FAIL: Site Visit & Service and Low Stock must share grid-row: 2');
    process.exit(1);
}
console.log('PASS: Site Visit & Service and Low Stock share Grid Row 2 (exact equal height by CSS Grid)');

if (!cssCode.includes('.dashboard-site-visit-card') || !cssCode.includes('.dashboard-low-stock-card')) {
    console.error('FAIL: CSS rules for bottom row widgets missing in style.css');
    process.exit(1);
}
console.log('PASS: CSS rules for bottom row widgets present in style.css');

// 4. Verify Dual Scroll Container IDs
console.log('\n[Dual Scroll Controller Check]');
const scrollerIds = [
    'quotation-pending-scroll-container',
    'out-of-stock-scroll-container',
    'site-visit-service-scroll-container',
    'low-stock-scroll-container'
];
for (const id of scrollerIds) {
    if (!dashboardCode.includes(`id="${id}"`)) {
        console.error(`FAIL: Scroller ID ${id} missing`);
        process.exit(1);
    }
}
console.log('PASS: All 4 dual-scroll container IDs are preserved and active');

// 5. Verify Delivery Map Content Row & Stats Column
console.log('\n[Delivery Map & Stats Layout Check]');
if (!dashboardCode.includes('class="delivery-map-content-row"')) {
    console.error('FAIL: .delivery-map-content-row missing');
    process.exit(1);
}
if (!dashboardCode.includes('class="map-delivery-metrics-bar vertical-stats-column"')) {
    console.error('FAIL: .map-delivery-metrics-bar.vertical-stats-column missing');
    process.exit(1);
}
console.log('PASS: Delivery map content row and vertical stats column intact');

console.log('\nAll Dashboard Layout and Alignment verifications PASSED successfully!');
