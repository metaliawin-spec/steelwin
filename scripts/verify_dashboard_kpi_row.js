// scripts/verify_dashboard_kpi_row.js
import assert from 'assert';
import fs from 'fs';
import path from 'path';

console.log('================================================================');
console.log('📊 VERIFYING: DASHBOARD KPI CARDS SAME ROW & EQUAL HEIGHT');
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

const dashboardCode = fs.readFileSync(path.resolve('./js/modules/dashboard.js'), 'utf8');
const bundleCode = fs.readFileSync(path.resolve('./js/bundle.js'), 'utf8');
const cssCode = fs.readFileSync(path.resolve('./css/style.css'), 'utf8');

// 1. Single Row Verification
it('dashboard.js places all 5 cards in a single row using repeat(5, minmax(0, 1fr))', () => {
    assert(dashboardCode.includes('grid-template-columns: repeat(5, minmax(0, 1fr))'));
    assert(dashboardCode.includes('class="dashboard-kpi-unified-row"'));
});

it('dashboard.js no longer contains the 2-row 3:2 layout', () => {
    assert(!dashboardCode.includes('class="dashboard-kpi-3-2-grid"'));
    assert(!dashboardCode.includes('repeat(3, 1fr)'));
});

// 2. All 5 KPI Cards are present
it('All 5 overview KPI metrics are included in topHorizontalMetricsHtml', () => {
    assert(dashboardCode.includes('Total Stock Revenue'));
    assert(dashboardCode.includes('Total Orders'));
    assert(dashboardCode.includes('Total Sales'));
    assert(dashboardCode.includes('Total Purchases'));
    assert(dashboardCode.includes('Pending Orders'));
});

// 3. Same Height & Layout Alignment
it('createSparklineKpiCard enforces height: 100% and min-height: 146px with align-items: stretch', () => {
    assert(dashboardCode.includes('height: 100%'));
    assert(dashboardCode.includes('min-height: 146px'));
    assert(dashboardCode.includes('align-items: stretch'));
});

it('createSparklineKpiCard uses invisible placeholder for missing yearly text so all cards have identical line count', () => {
    assert(dashboardCode.includes('<span style="visibility: hidden; user-select: none;">&nbsp;</span>'));
});

it('createSparklineKpiCard includes kpi-metric-card class', () => {
    assert(dashboardCode.includes('kpi-metric-card'));
});

// 4. CSS Rules in style.css
it('css/style.css contains .dashboard-kpi-unified-row with repeat(5, minmax(0, 1fr))', () => {
    assert(cssCode.includes('.dashboard-kpi-unified-row'));
    assert(cssCode.includes('repeat(5, minmax(0, 1fr))'));
});

it('css/style.css contains .kpi-metric-card with height: 100% and min-height', () => {
    assert(cssCode.includes('.kpi-metric-card'));
    assert(cssCode.includes('min-height: 146px'));
});

// 5. Bundle.js verification
it('bundle.js contains the updated unified 5-column row and same height cards', () => {
    assert(bundleCode.includes('class="dashboard-kpi-unified-row"'));
    assert(bundleCode.includes('repeat(5, minmax(0, 1fr))'));
    assert(bundleCode.includes('kpi-metric-card'));
});

console.log('================================================================');
console.log(`TOTAL TESTS: ${total} | PASSED: ${passed} | FAILED: ${total - passed}`);
console.log('================================================================');

if (passed !== total) {
    process.exit(1);
}

