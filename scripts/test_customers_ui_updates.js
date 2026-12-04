const fs = require('fs');
const assert = require('assert');

console.log('=== VERIFYING CUSTOMERS MODULE UI UPDATES ===');

const custJs = fs.readFileSync('js/modules/customers.js', 'utf8');
const css = fs.readFileSync('css/style.css', 'utf8');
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
        console.error(err.message);
    }
}

// 1. Add Customer form has NO Settings section
runTest('1. Add Customer form completely removes Financial & Site Settings section', () => {
    const addFormStart = custJs.indexOf('export function renderAddCustomerFullScreen');
    const addFormEnd = custJs.indexOf('window.openAddCustomerModal =', addFormStart);
    const addFormSrc = custJs.substring(addFormStart, addFormEnd);

    assert(!addFormSrc.includes('Financial & Site Settings'), 'Financial & Site Settings heading must be removed');
    assert(!addFormSrc.includes('Settings'), 'No Settings section should exist in Add Customer form');
    assert(!addFormSrc.includes('id="cust-advance"'), 'cust-advance field from Settings card must be removed');
    assert(!addFormSrc.includes('id="cust-notes"'), 'cust-notes field from Settings card must be removed');
    assert(addFormSrc.includes('Client Identification'), 'Client Identification card must remain');
    assert(addFormSrc.includes('Geographic & Postal Location'), 'Geographic & Postal Location card must remain');
});

// 2. Customers table Action column uses compact 3-Dot Action Menu (⋮) and removes View Profile option
runTest('2. Customers table Action column uses compact 3-Dot Menu (⋮) without View Profile option', () => {
    const listStart = custJs.indexOf('export function renderCustomers(state)');
    const listEnd = custJs.indexOf('function countOrders');
    const listSrc = custJs.substring(listStart, listEnd);

    assert(listSrc.includes('cust-action-dots-btn'), 'Compact 3-dot trigger button missing');
    assert(listSrc.includes('⋮'), '3-dot glyph (⋮) missing on trigger button');
    assert(listSrc.includes('id="cust-row-menu-${c.id}"'), 'Dropdown action container missing');
    assert(!listSrc.includes('View Profile'), 'View Profile option must be completely removed from the 3-dot menu and Action column');
});

// 3. Dropdown menu includes Add Payment, Edit, and Delete inside Action Container
runTest('3. Customer 3-Dot Menu contains Add Payment, Edit, and Delete with unified hover classes', () => {
    const listStart = custJs.indexOf('export function renderCustomers(state)');
    const listEnd = custJs.indexOf('function countOrders');
    const listSrc = custJs.substring(listStart, listEnd);

    assert(listSrc.includes('class="action-container action-dropdown"'), 'Must use .action-container');
    assert(listSrc.includes('Add Payment'), 'Add Payment option missing');
    assert(listSrc.includes('window.openAddCustomerPaymentModal'), 'Add Payment handler call missing');
    assert(listSrc.includes('window.openEditCustomerModal'), 'Edit action missing');
    assert(listSrc.includes('window.deleteCustomerPrompt'), 'Delete action missing');
    assert(listSrc.includes('action-menu-item cust-menu-action action-danger'), 'Delete action must use unified action-menu-item + action-danger');
});

// 4. Add Payment modal and save handler exist
runTest('4. Customer Add Payment modal and saveCustomerPayment handler are implemented', () => {
    assert(custJs.includes('window.openAddCustomerPaymentModal ='), 'Missing openAddCustomerPaymentModal');
    assert(custJs.includes('window.saveCustomerPayment ='), 'Missing saveCustomerPayment');
    assert(custJs.includes('id="cust-pay-amount"'), 'Missing payment amount input');
    assert(custJs.includes('id="cust-pay-type"'), 'Missing payment type selector');
    assert(custJs.includes('id="cust-pay-mode"'), 'Missing payment mode selector');
});

// 5. Danger hover styling in CSS
runTest('5. CSS defines red danger styling and hover state for Delete menu item', () => {
    assert(css.includes('[id^="cust-row-menu-"] button.action-danger'), 'Missing danger color rule');
    assert(css.includes('[id^="cust-row-menu-"] button.action-danger:hover'), 'Missing danger hover rule');
});

// 6. Bundle reflects all updates cleanly
runTest('6. Bundle includes Add Payment action & handlers and excludes Financial & Site Settings', () => {
    assert(!bundleJs.includes('Financial & Site Settings'), 'Bundle must not include Financial & Site Settings');
    assert(bundleJs.includes('cust-action-dots-btn'), 'Bundle must include cust-action-dots-btn');
    assert(bundleJs.includes('window.openAddCustomerPaymentModal'), 'Bundle must include openAddCustomerPaymentModal');
    assert(bundleJs.includes('window.saveCustomerPayment'), 'Bundle must include saveCustomerPayment');
    assert(bundleJs.includes('window.toggleCustomerRowMenu'), 'Bundle must include toggleCustomerRowMenu');
});

console.log('========================================');
console.log(`Total Passed: ${passed} / ${total}`);
if (passed !== total) {
    process.exit(1);
}
console.log('ALL CUSTOMERS UI UPDATE TESTS PASSED! 🚀');
