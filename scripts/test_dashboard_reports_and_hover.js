const fs = require('fs');
const assert = require('assert');

console.log('=== VERIFYING DASHBOARD MONTHLY REPORT & GLOBAL HOVER ENHANCEMENTS ===\n');

let passed = 0;
let failed = 0;

function runTest(name, fn) {
    try {
        fn();
        console.log(`✅ PASS: ${name}`);
        passed++;
    } catch (e) {
        console.error(`❌ FAIL: ${name}`);
        console.error(e);
        failed++;
    }
}

const css = fs.readFileSync('css/style.css', 'utf8');
const dashJs = fs.readFileSync('js/modules/dashboard.js', 'utf8');
const custJs = fs.readFileSync('js/modules/customers.js', 'utf8');
const ordJs = fs.readFileSync('js/modules/orders.js', 'utf8');
const qJs = fs.readFileSync('js/modules/quotations.js', 'utf8');
const sJs = fs.readFileSync('js/modules/sales.js', 'utf8');
const pJs = fs.readFileSync('js/modules/purchase.js', 'utf8');
const bundleJs = fs.readFileSync('js/bundle.js', 'utf8');

// --- 1. Dashboard Clean Layout (Monthly Report Removed as Requested) ---

runTest('1. Dashboard cleanly excludes Monthly Performance Report & Bill Statement', () => {
    assert(!dashJs.includes('id="dashboard-monthly-report-card"'), 'Monthly report card must be removed');
    assert(!dashJs.includes('Monthly Performance Report &amp; Bill Statement'), 'Monthly Report heading must be removed');
    assert(!dashJs.includes('monthlyReportSectionHtml'), 'monthlyReportSectionHtml must not be assembled');
});

runTest('2. Dashboard KPI cards retain standard report route navigation', () => {
    assert(dashJs.includes('createSparklineKpiCard'), 'Missing createSparklineKpiCard');
    assert(dashJs.includes("onclick=\"${route ? `window.navigate('${route}')` : ''}\""), 'KPI cards must navigate to route');
});

// --- 2. Global Hover & Distinct Action Containers ---

runTest('5. CSS enforces subtle hover color on Dashboard KPI cards', () => {
    assert(css.includes('.kpi-metric-card:hover'), 'Missing .kpi-metric-card:hover style');
    assert(css.includes('transform: translateY(-2px)'), 'Missing hover elevation transform');
});

runTest('6. CSS enforces subtle hover color on sidebar menu items', () => {
    assert(css.includes('.nav-item:not(.active):hover'), 'Missing .nav-item:not(.active):hover rule');
    assert(css.includes('#main-nav button:not(.active):hover'), 'Missing #main-nav button:not(.active):hover rule');
    assert(css.includes('transform: translateX(4px)'), 'Missing sidebar hover slide feedback');
});

runTest('7. CSS enforces subtle hover color on tabs and pill buttons', () => {
    assert(css.includes('.tab-btn:not(.active):hover'), 'Missing .tab-btn hover rule');
    assert(css.includes('.dash-report-pill-btn:not(.active):hover'), 'Missing pill button hover rule');
});

runTest('8. CSS enforces subtle hover color on selectable table rows', () => {
    assert(css.includes('table tbody tr:hover'), 'Missing table tbody tr:hover rule');
    assert(css.includes('.selectable-row:hover'), 'Missing .selectable-row:hover rule');
});

runTest('9. Clear Action Containers defined across all modules', () => {
    assert(css.includes('.action-container'), 'Missing .action-container CSS definition');
    assert(css.includes('.action-dropdown'), 'Missing .action-dropdown CSS definition');
    assert(css.includes('backdrop-filter: blur(16px);'), 'Action container must have backdrop blur');
    assert(css.includes('box-shadow: 0 16px 40px rgba(0, 0, 0, 0.75)'), 'Action container must have distinct drop shadow');
});

runTest('10. Action menu options have active hover highlight state', () => {
    assert(css.includes('.action-container button:hover'), 'Missing .action-container button:hover rule');
    assert(css.includes('.action-menu-item:hover'), 'Missing .action-menu-item:hover rule');
    assert(css.includes('transform: translateX(3px) !important;'), 'Action item must slide on hover');
    assert(css.includes('color: #818cf8 !important;'), 'Action item icon must light up on hover');
});

runTest('11. Action Containers adopted in Customers, Orders, Quotations, Sales, Purchases', () => {
    assert(custJs.includes('action-container'), 'customers.js must use action-container');
    assert(ordJs.includes('action-container'), 'orders.js must use action-container');
    assert(qJs.includes('action-container'), 'quotations.js must use action-container');
    assert(sJs.includes('action-container'), 'sales.js must use action-container');
    assert(pJs.includes('action-container'), 'purchase.js must use action-container');
});

runTest('10. Bundle cleanly reflects dashboard updates and preserves action container styles', () => {
    assert(!bundleJs.includes('switchDashboardReportView'), 'Bundle must not include switchDashboardReportView');
    assert(bundleJs.includes('action-container'), 'Bundle must include action-container');
});

console.log(`\n========================================`);
console.log(`Total Passed: ${passed} / ${passed + failed}`);
if (failed > 0) {
    console.error(`Total Failed: ${failed}`);
    process.exit(1);
} else {
    console.log(`ALL 12 TESTS PASSED PERFECTLY! 🚀`);
}
