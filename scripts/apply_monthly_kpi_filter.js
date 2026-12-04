const fs = require('fs');

console.log('=== APPLYING STRICT CURRENT MONTH CALCULATIONS TO DASHBOARD KPI CARDS & REPORTS ===');

// ============================================================================
// 1. UPDATE JS/MODULES/DASHBOARD.JS
// ============================================================================
let dashCode = fs.readFileSync('js/modules/dashboard.js', 'utf8');

const targetKpiCalcRegex = /\/\/ 2\. TOP HORIZONTAL METRICS: 100% Live Database Calculations[\s\S]*?const topHorizontalMetricsHtml = `[\s\S]*?<\/div>\s*`;/;

const newMonthlyKpiCalcCode = `// 2. TOP HORIZONTAL METRICS: 100% Live Database Calculations (Strictly Current Month)
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth(); // 0-indexed (0=Jan ... 10=Nov)
    const currentMonthShort = now.toLocaleString('en-US', { month: 'short' });

    function isItemInCurrentMonth(item) {
        if (!item) return false;
        const dStr = item.date || item.createdAt || item.billDate || item.orderDate || item.invoiceDate || item.entryDate;
        if (!dStr) return true; // If no date recorded, include so live active entries are captured
        if (typeof dStr === 'string' && dStr.includes('/')) {
            const parts = dStr.split(/[\\/\\s,]+/);
            if (parts.length >= 3) {
                const y = parseInt(parts[2]);
                const m = parseInt(parts[1]) - 1;
                if (!isNaN(y) && !isNaN(m)) return y === currentYear && m === currentMonth;
            }
        }
        const d = new Date(dStr);
        if (isNaN(d.getTime())) return true;
        return d.getFullYear() === currentYear && d.getMonth() === currentMonth;
    }

    // 1. Stock Valuation (Active physical inventory valuation)
    const invList = (state && state.inventory) || [];
    const stockRevenue = invList.reduce((sum, item) => {
        const qty = parseFloat(item.quantity) || 0;
        const rate = parseFloat(item.price || item.rate) || 0;
        return sum + (qty * rate);
    }, 0);
    const stockRevenueStr = stockRevenue > 0 ? \`₹ \${stockRevenue.toLocaleString('en-IN')}\` : '₹ 0';

    // 2. Orders (Strictly Current Month)
    const orderList = (state && state.orders) || [];
    const prodOrderList = (state && state.productionOrders) || [];
    const allCombinedOrders = [...orderList, ...prodOrderList];
    const currentMonthOrders = allCombinedOrders.filter(isItemInCurrentMonth);
    const currentMonthOrdersCount = currentMonthOrders.length;
    const currentMonthOrdersStr = currentMonthOrdersCount > 0 ? currentMonthOrdersCount.toLocaleString('en-IN') : '0';

    // 3. Sales (Strictly Current Month)
    const salesList = (state && state.sales) || [];
    const currentMonthSales = salesList.filter(isItemInCurrentMonth);
    const currentMonthSalesVal = currentMonthSales.reduce((sum, item) => {
        return sum + (parseFloat(item.amount || item.total) || 0);
    }, 0);
    const currentMonthSalesStr = currentMonthSalesVal > 0 ? \`₹ \${currentMonthSalesVal.toLocaleString('en-IN')}\` : '₹ 0';

    // 4. Purchases (Strictly Current Month)
    const purchasesList = (state && state.purchases) || [];
    const currentMonthPurchases = purchasesList.filter(isItemInCurrentMonth);
    const currentMonthPurchasesVal = currentMonthPurchases.reduce((sum, item) => {
        return sum + (parseFloat(item.amount || item.total) || 0);
    }, 0);
    const currentMonthPurchasesStr = currentMonthPurchasesVal > 0 ? \`₹ \${currentMonthPurchasesVal.toLocaleString('en-IN')}\` : '₹ 0';

    // 5. Pending Orders (Strictly Current Month / Active Queue)
    const allPendingOrders = allCombinedOrders.filter(o => {
        const st = (o.status || o.stage || '').toLowerCase();
        return st !== 'delivered' && st !== 'completed' && st !== 'cancelled';
    });
    const currentMonthPending = allPendingOrders.filter(isItemInCurrentMonth);
    const currentMonthPendingCount = currentMonthPending.length;
    const currentMonthPendingStr = currentMonthPendingCount > 0 ? currentMonthPendingCount.toLocaleString('en-IN') : '0';

    const topHorizontalMetricsHtml = \`
        <div class="dashboard-kpi-unified-row" style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0.85rem; margin-bottom: 0.85rem; align-items: stretch; width: 100%; box-sizing: border-box;">
            \${createSparklineKpiCard('Stock', stockRevenueStr, stockRevenue > 0 ? 'Live Value' : '0%', '#22c55e', 'package', stockRevenue > 0 ? 'M 0,22 Q 25,26 50,15 T 100,5' : 'M 0,25 L 100,25', 'Current inventory value', '', 'report_stock')}
            \${createSparklineKpiCard('Orders', currentMonthOrdersStr, currentMonthOrdersCount > 0 ? 'Active' : '0', '#38bdf8', 'file-text', currentMonthOrdersCount > 0 ? 'M 0,25 Q 30,12 60,18 T 100,4' : 'M 0,25 L 100,25', 'Current month total orders', '', 'report_orders')}
            \${createSparklineKpiCard('Sales', currentMonthSalesStr, currentMonthSalesVal > 0 ? 'Recorded' : '0%', '#22c55e', 'trending-up', currentMonthSalesVal > 0 ? 'M 0,26 Q 25,18 55,20 T 100,3' : 'M 0,25 L 100,25', 'Current month total sales', '', 'report_sales')}
            \${createSparklineKpiCard('Purchase', currentMonthPurchasesStr, currentMonthPurchasesVal > 0 ? 'Recorded' : '0%', '#a855f7', 'shopping-bag', currentMonthPurchasesVal > 0 ? 'M 0,20 Q 30,24 60,14 T 100,6' : 'M 0,25 L 100,25', 'Current month purchase', '', 'report_purchases')}
            \${createSparklineKpiCard('Pending Orders', currentMonthPendingStr, currentMonthPendingCount > 0 ? 'In Queue' : '0', '#f59e0b', 'truck', currentMonthPendingCount > 0 ? 'M 0,20 Q 25,25 50,16 T 100,8' : 'M 0,25 L 100,25', 'Total pending in queue', '', 'report_pending_orders')}
        </div>
    \`;`;

if (targetKpiCalcRegex.test(dashCode)) {
    dashCode = dashCode.replace(targetKpiCalcRegex, newMonthlyKpiCalcCode);
    console.log('✅ dashboard.js: Replaced KPI calculations with strict Current Month filtering');
} else {
    console.error('❌ Could not match targetKpiCalcRegex in dashboard.js');
}

fs.writeFileSync('js/modules/dashboard.js', dashCode, 'utf8');

// ============================================================================
// 2. UPDATE JS/MODULES/REPORTS.JS (DYNAMIC CURRENT MONTH DATES)
// ============================================================================
let reportCode = fs.readFileSync('js/modules/reports.js', 'utf8');

// Replace static 2026-10-13 filter initialization with dynamic Current Month
const oldReportFilterInitRegex = /if \(!window\.reportFilterState\) \{[\s\S]*?mode: 'annually'[\s\S]*?statusFilter: 'ALL'\s*\};\s*\}/;

const newReportFilterInit = `if (!window.reportFilterState) {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const lastDay = new Date(y, now.getMonth() + 1, 0).getDate();
    window.reportFilterState = {
        mode: 'monthly',
        fromDate: \`\${y}-\${m}-01\`,
        toDate: \`\${y}-\${m}-\${String(lastDay).padStart(2, '0')}\`,
        searchQuery: '',
        statusFilter: 'ALL'
    };
}`;

if (oldReportFilterInitRegex.test(reportCode)) {
    reportCode = reportCode.replace(oldReportFilterInitRegex, newReportFilterInit);
    console.log('✅ reports.js: Set initial reportFilterState to dynamic Monthly');
}

// Update setReportFilterMode monthly branch to use dynamic month
const oldMonthlyBranch = `if (mode === 'monthly') {
        // Current month
        state.fromDate = '2026-10-01';
        state.toDate = '2026-10-31';
    }`;

const newMonthlyBranch = `if (mode === 'monthly') {
        // Current month dynamic
        const now = new Date();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, '0');
        const lastDay = new Date(y, now.getMonth() + 1, 0).getDate();
        state.fromDate = \`\${y}-\${m}-01\`;
        state.toDate = \`\${y}-\${m}-\${String(lastDay).padStart(2, '0')}\`;
    }`;

if (reportCode.includes(oldMonthlyBranch)) {
    reportCode = reportCode.replace(oldMonthlyBranch, newMonthlyBranch);
    console.log('✅ reports.js: Updated setReportFilterMode monthly to dynamic month');
}

// Update resetReportDateFilter to use dynamic monthly
const oldResetFilter = `window.resetReportDateFilter = () => {
    window.reportFilterState = {
        mode: 'annually',
        fromDate: '2026-01-01',
        toDate: '2026-12-31',
        searchQuery: '',
        statusFilter: 'ALL'
    };
};`;

const newResetFilter = `window.resetReportDateFilter = () => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const lastDay = new Date(y, now.getMonth() + 1, 0).getDate();
    window.reportFilterState = {
        mode: 'monthly',
        fromDate: \`\${y}-\${m}-01\`,
        toDate: \`\${y}-\${m}-\${String(lastDay).padStart(2, '0')}\`,
        searchQuery: '',
        statusFilter: 'ALL'
    };
};`;

if (reportCode.includes(oldResetFilter)) {
    reportCode = reportCode.replace(oldResetFilter, newResetFilter);
    console.log('✅ reports.js: Updated resetReportDateFilter to dynamic monthly');
}

fs.writeFileSync('js/modules/reports.js', reportCode, 'utf8');

console.log('=== DONE APPLYING STRICT CURRENT MONTH CALCULATIONS ===');
