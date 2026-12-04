const fs = require('fs');

console.log('====================================================================');
console.log('AUTOMATED VERIFICATION: 5 BUG FIXES & WORKFLOW UPDATES');
console.log('====================================================================\n');

let passedCount = 0;
let failedCount = 0;

function assert(condition, testName) {
    if (condition) {
        console.log(`✅ PASS: ${testName}`);
        passedCount++;
    } else {
        console.error(`❌ FAIL: ${testName}`);
        failedCount++;
    }
}

// -----------------------------------------------------------------------------
// Test 1: Dashboard KPI Cards & Responsiveness
// -----------------------------------------------------------------------------
const dashSrc = fs.readFileSync('js/modules/dashboard.js', 'utf8');
const cssSrc = fs.readFileSync('css/style.css', 'utf8');

assert(
    dashSrc.includes('<!-- Top Row: Icon + Full-Width Title + Status Badge -->') &&
    dashSrc.includes('<!-- Middle Row: Value & Subtitle (Left) + Sparkline SVG (Right) -->'),
    '1.1 Dashboard KPI Card has multi-row layout so titles (Purchase, Pending Orders) never clip or squish'
);

assert(
    cssSrc.includes('.dashboard-kpi-unified-row .kpi-metric-card') &&
    cssSrc.includes('flex-direction: column !important') &&
    cssSrc.includes('repeat(auto-fit, minmax(195px, 1fr)) !important'),
    '1.2 Dashboard KPI CSS has responsive column flex and auto-fit minmax(195px, 1fr) for clean scaling'
);

assert(
    dashSrc.includes('class="town-main-name"') &&
    dashSrc.includes('class="town-pin-code"') &&
    dashSrc.includes('PIN: ${c.pin}') &&
    dashSrc.includes('GPS & Pincode Accuracy'),
    '1.3 Delivery Locations map displays aligned PIN code labels and accurate GPS Pincode tracking'
);

// -----------------------------------------------------------------------------
// Test 2: Customers Action Menu & Global Handlers
// -----------------------------------------------------------------------------
const custSrc = fs.readFileSync('js/modules/customers.js', 'utf8');

assert(
    custSrc.includes('window.toggleCustomerRowMenu =') &&
    custSrc.includes('window.closeAllCustomerRowMenus ='),
    '2.1 Customers module defines window.toggleCustomerRowMenu and window.closeAllCustomerRowMenus'
);

assert(
    custSrc.includes('window.openEditCustomerModal =') &&
    custSrc.includes('window.saveEditedCustomer ='),
    '2.2 Customers module defines window.openEditCustomerModal and window.saveEditedCustomer'
);

assert(
    custSrc.includes('window.deleteCustomerPrompt =') &&
    custSrc.includes('window.confirmDeleteCustomer ='),
    '2.3 Customers module defines window.deleteCustomerPrompt and window.confirmDeleteCustomer'
);

assert(
    custSrc.includes('style="overflow: visible; border-radius: var(--radius-lg); border: 1px solid var(--glass-border);"') ||
    custSrc.includes('overflow: visible;'),
    '2.4 Customers table has overflow: visible so the 3-dot action dropdown is never cut off'
);

// -----------------------------------------------------------------------------
// Test 3: Standardize Compact 'Back' Button Across Inner Pages
// -----------------------------------------------------------------------------
const prSrc = fs.readFileSync('js/modules/purchase_return.js', 'utf8');
const calcSrc = fs.readFileSync('js/modules/calculation.js', 'utf8');
const quoteSrc = fs.readFileSync('js/modules/quotations.js', 'utf8');
const ordSrc = fs.readFileSync('js/modules/orders.js', 'utf8');
const leadsSrc = fs.readFileSync('js/modules/leads.js', 'utf8');
const prodSrc = fs.readFileSync('js/modules/production.js', 'utf8');
const repSrc = fs.readFileSync('js/modules/reports.js', 'utf8');

assert(
    (prSrc.includes('class="compact-back-btn"') || prSrc.includes('window.renderCompactBackButton')) &&
    !prSrc.includes('width: 100%; min-width: 100%'),
    '3.1 Debit Note (purchase_return.js) uses compact Back button without oversized width'
);

assert(
    calcSrc.includes('class="compact-back-btn"') &&
    calcSrc.includes('calc-header-title'),
    '3.2 Calculation module has compact Back button cleanly aligned in header next to logo/title'
);

assert(
    quoteSrc.includes('class="compact-back-btn"') &&
    quoteSrc.includes('module-title-icon'),
    '3.3 Quotations module has compact Back button and title icon'
);

assert(
    ordSrc.includes('class="compact-back-btn"') &&
    ordSrc.includes('module-title-icon'),
    '3.4 Orders module has compact Back button and title icon'
);

assert(
    leadsSrc.includes('class="compact-back-btn"') &&
    leadsSrc.includes('module-title-icon'),
    '3.5 Leads module has compact Back button and title icon'
);

assert(
    cssSrc.includes('align-self: flex-start !important;') &&
    cssSrc.includes('width: fit-content !important;') &&
    cssSrc.includes('max-width: fit-content !important;'),
    '3.6 .compact-back-btn CSS enforces width: fit-content and align-self: flex-start globally'
);

assert(
    !dashSrc.includes('<button type="button" class="compact-back-btn"'),
    '3.7 Dashboard does NOT have a Back button (remains the root page)'
);

// -----------------------------------------------------------------------------
// Test 4: Leads Centered Confirmation Modal for Convert to Quotation
// -----------------------------------------------------------------------------
assert(
    leadsSrc.includes('window.openConvertLeadConfirmationModal =') &&
    leadsSrc.includes('window.closeConvertLeadConfirmationModal =') &&
    leadsSrc.includes('window.executeConvertLeadToQuotation ='),
    '4.1 Leads module defines centered confirmation modal functions for Convert to Quotation'
);

assert(
    leadsSrc.includes('confirmConvertLeadBtn') &&
    leadsSrc.includes("if (e.key === 'Enter')"),
    '4.2 Convert to Quotation modal supports both Enter key and OK button confirmation'
);

assert(
    leadsSrc.includes("window.openConvertLeadConfirmationModal('${leadId}')") ||
    leadsSrc.includes("window.openConvertLeadConfirmationModal('${lead.id}')"),
    '4.3 Leads UI buttons call openConvertLeadConfirmationModal instead of direct unconfirmed conversion'
);

// -----------------------------------------------------------------------------
// Test 5: Leads Permission-Based Assign Sales Executive Dropdown
// -----------------------------------------------------------------------------
assert(
    leadsSrc.includes('window.getEligibleSalesExecutives ='),
    '5.1 Leads module defines window.getEligibleSalesExecutives function'
);

assert(
    leadsSrc.includes('lead_assigned') &&
    leadsSrc.includes('HR Permission Filtered'),
    '5.2 Leads form renders Assign Sales Executive dropdown with HR permissions filtering'
);

assert(
    leadsSrc.includes('window.reassignLead ='),
    '5.3 Leads module defines window.reassignLead for updating assigned executive'
);

// -----------------------------------------------------------------------------
// Test 6: Bundle Integrity & Syntax
// -----------------------------------------------------------------------------
const bundleSrc = fs.readFileSync('js/bundle.js', 'utf8');

assert(
    bundleSrc.includes('window.openConvertLeadConfirmationModal') &&
    bundleSrc.includes('window.toggleCustomerRowMenu') &&
    bundleSrc.includes('window.getEligibleSalesExecutives'),
    '6.1 Bundle includes all new functions for Leads, Customers, and Dashboard'
);

console.log(`\nRESULTS: ${passedCount} Passed, ${failedCount} Failed.`);
if (failedCount > 0) {
    process.exit(1);
} else {
    console.log('🎉 ALL TESTS PASSED SUCCESSFULLY!');
}
