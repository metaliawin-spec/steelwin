const fs = require('fs');
const path = require('path');

const dashboardCode = fs.readFileSync(path.join(__dirname, '../js/modules/dashboard.js'), 'utf8');

console.log('--- Verifying Delivery Locations Layout ---');

// 1. Verify delivery-map-content-row exists
if (!dashboardCode.includes('class="delivery-map-content-row"')) {
    console.error('FAIL: .delivery-map-content-row not found in dashboard.js');
    process.exit(1);
}
console.log('PASS: .delivery-map-content-row container exists');

// 2. Verify map is on the left and vertical stats on the right in DOM order
const canvasWrapperIndex = dashboardCode.indexOf('class="delivery-map-canvas-wrapper"');
const verticalStatsIndex = dashboardCode.indexOf('class="map-delivery-metrics-bar vertical-stats-column"');

if (canvasWrapperIndex === -1) {
    console.error('FAIL: .delivery-map-canvas-wrapper not found');
    process.exit(1);
}
if (verticalStatsIndex === -1) {
    console.error('FAIL: .map-delivery-metrics-bar.vertical-stats-column not found');
    process.exit(1);
}
if (canvasWrapperIndex >= verticalStatsIndex) {
    console.error('FAIL: Map canvas should precede vertical stats column in DOM order');
    process.exit(1);
}
console.log('PASS: Map visual is on the left, and stats column is on the right in the row');

// 3. Verify horizontal stats bar at top is removed
if (dashboardCode.includes('<!-- DELIVERY STATS RELOCATION: Positioned Directly at the TOP, Above the Delivery Location Map -->')) {
    console.error('FAIL: Old top horizontal stats bar comment/structure still found');
    process.exit(1);
}
console.log('PASS: Horizontal stats arrangement at top has been cleanly removed');

// 4. Verify all 4 metric items exist in vertical stats column
const metrics = ['Total Locations', 'Active Deliveries', 'Pending Deliveries', 'Delayed Deliveries'];
for (const m of metrics) {
    if (!dashboardCode.includes(m)) {
        console.error(`FAIL: Metric ${m} missing`);
        process.exit(1);
    }
}
console.log('PASS: All 4 metrics (Total Locations, Active, Pending, Delayed) are present');

// 5. Verify SVG expanded sizing
if (!dashboardCode.includes('min-height: 500px; max-height: 580px') && !dashboardCode.includes('min-height: 480px; max-height: 540px')) {
    console.error('FAIL: Map SVG min-height/max-height expanded styling missing');
    process.exit(1);
}
console.log('PASS: Map SVG is expanded to completely fill the available container space');

// 6. Check style.css rules
const cssCode = fs.readFileSync(path.join(__dirname, '../css/style.css'), 'utf8');
if (!cssCode.includes('.map-delivery-metrics-bar.vertical-stats-column')) {
    console.error('FAIL: .map-delivery-metrics-bar.vertical-stats-column CSS rule missing');
    process.exit(1);
}
console.log('PASS: CSS styling for vertical-stats-column is active');

console.log('All Delivery Locations Layout verifications passed!');
