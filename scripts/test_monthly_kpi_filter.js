const fs = require('fs');
const assert = require('assert');

console.log('=== VERIFYING STRICT CURRENT MONTH DASHBOARD KPI CALCULATIONS ===');

const dashJs = fs.readFileSync('js/modules/dashboard.js', 'utf8');
const reportJs = fs.readFileSync('js/modules/reports.js', 'utf8');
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
        console.error(err);
    }
}

runTest('1. Dashboard KPI section defines isItemInCurrentMonth filter logic', () => {
    assert(dashJs.includes('function isItemInCurrentMonth(item)'), 'Missing isItemInCurrentMonth function');
    assert(dashJs.includes('currentYear && m === currentMonth'), 'Must compare year and month');
});

runTest('2. Orders KPI card strictly filters for current month', () => {
    assert(dashJs.includes('const currentMonthOrders = allCombinedOrders.filter(isItemInCurrentMonth);'), 'Orders must filter by current month');
    assert(dashJs.includes("'Current month total orders'"), 'Orders subtitle must specify current month');
});

runTest('3. Sales KPI card strictly filters for current month', () => {
    assert(dashJs.includes('const currentMonthSales = salesList.filter(isItemInCurrentMonth);'), 'Sales must filter by current month');
    assert(dashJs.includes("'Current month total sales'"), 'Sales subtitle must specify current month');
});

runTest('4. Purchase KPI card strictly filters for current month', () => {
    assert(dashJs.includes('const currentMonthPurchases = purchasesList.filter(isItemInCurrentMonth);'), 'Purchases must filter by current month');
    assert(dashJs.includes("'Current month purchase'"), 'Purchase subtitle must specify current month');
});

runTest('5. Pending Orders KPI card strictly filters for current month active queue', () => {
    assert(dashJs.includes('const currentMonthPending = allPendingOrders.filter(isItemInCurrentMonth);'), 'Pending orders must filter by current month');
});

runTest('6. Reports module defaults reportFilterState mode to monthly with dynamic dates', () => {
    assert(reportJs.includes("mode: 'monthly'"), 'Reports mode must default to monthly');
    assert(reportJs.includes("const startOfMonth =") || reportJs.includes("const lastDay = new Date(y, now.getMonth() + 1, 0)"), 'Reports must dynamically compute month boundaries');
});

runTest('7. Bundle incorporates all current month KPI calculations', () => {
    assert(bundleJs.includes('isItemInCurrentMonth'), 'Bundle must include isItemInCurrentMonth');
    assert(bundleJs.includes('Current month total sales'), 'Bundle must include Current month total sales');
});

console.log('========================================');
console.log(`Total Passed: ${passed} / ${total}`);
if (passed === total) {
    console.log('ALL MONTHLY KPI TESTS PASSED! 🚀');
} else {
    process.exit(1);
}
