const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

console.log('--- Testing LeoEngine and Features in Isolated Runtime ---');

// Mock browser globals
const domContext = {
    window: {},
    location: {
        hash: '',
        search: '',
        pathname: '/'
    },
    fetch: async () => ({ ok: false }),
    document: {
        head: {
            appendChild: () => {}
        },
        documentElement: {
            getAttribute: () => 'dark',
            setAttribute: () => {}
        },
        body: {
            appendChild: () => {},
            querySelectorAll: () => []
        },
        createElement: (tag) => ({
            id: '',
            className: '',
            style: {},
            setAttribute: () => {},
            getAttribute: () => '',
            querySelectorAll: () => [],
            querySelector: () => null,
            appendChild: () => {},
            remove: () => {}
        }),
        getElementById: (id) => ({
            id,
            innerHTML: '',
            style: {},
            classList: { add: () => {}, remove: () => {}, contains: () => false },
            appendChild: () => {},
            querySelector: () => null,
            querySelectorAll: () => []
        }),
        querySelectorAll: () => [],
        addEventListener: () => {}
    },
    navigator: {
        mediaDevices: null
    },
    localStorage: {
        getItem: () => null,
        setItem: () => {}
    },
    setTimeout: (fn) => fn(),
    clearTimeout: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    console: console,
    Math: Math,
    Date: Date,
    parseFloat: parseFloat,
    Number: Number,
    String: String,
    JSON: JSON,
    Array: Array,
    Object: Object
};
domContext.window = domContext;
vm.createContext(domContext);

// Read bundle
const bundleCode = fs.readFileSync(path.join(__dirname, '../js/bundle.js'), 'utf8');
vm.runInContext(bundleCode, domContext);

console.log('Bundle loaded into runtime context successfully.');

// Test 1: LeoEngine exists and detects language
assert(domContext.window.LeoEngine, 'window.LeoEngine must exist');
const detectedMl = domContext.window.LeoEngine.detectLanguage('ഇന്നത്തെ സെയിൽസ് എത്രയാണ്');
console.log('Language detected for Malayalam:', detectedMl);
assert(detectedMl === 'ml-IN', 'Should detect ml-IN');

// Test 2: Window Calculation via LeoEngine
const calcRes = domContext.window.LeoEngine.query('150x140 window rate');
console.log('Window Calc Result:', calcRes.title, calcRes.metrics);
assert(!calcRes.isRestricted, 'Window calculation must be unrestricted');
assert(calcRes.metrics.length === 4, 'Window calculation must return 4 key metrics');
assert(calcRes.actions.some(a => a.route === 'calculation'), 'Window calculation must provide action button to calculator');

// Test 3: Role Restrictions
// 3A: Production Floor role
domContext.window.Store.state.activeUserOverride = {
    id: 'EMP-104', name: 'Mani Kangan', role: 'Staff / Production', roleCode: 'production', isSuperAdmin: false
};
const prodStatement = domContext.window.LeoEngine.query('what is profit margin statement?');
console.log('Production Statement Query Restriction:', prodStatement.isRestricted, prodStatement.title);
assert(prodStatement.isRestricted, 'Production floor must be restricted from P&L statement');
assert(prodStatement.actions.some(a => a.route === 'production'), 'Should provide Production permitted action');

// 3B: Sales Executive role
domContext.window.Store.state.activeUserOverride = {
    id: 'EMP-102', name: 'Rahul Sharma', role: 'Sales Executive', roleCode: 'sales', isSuperAdmin: false
};
const salesPurchase = domContext.window.LeoEngine.query('purchases and supplier spend');
console.log('Sales Purchase Query Restriction:', salesPurchase.isRestricted, salesPurchase.title);
assert(salesPurchase.isRestricted, 'Sales must be restricted from purchases');
assert(salesPurchase.actions.some(a => a.route === 'quotations'), 'Should provide Sales permitted action');

// 3C: Super Admin role
domContext.window.Store.state.activeUserOverride = {
    id: 'SB-9901', name: 'Shamsudheen V.K.', role: 'Super Administrator', roleCode: 'admin', isSuperAdmin: true
};
const adminStatement = domContext.window.LeoEngine.query('what is profit margin statement?');
console.log('Admin Statement Query Allowed:', !adminStatement.isRestricted, adminStatement.title);
assert(!adminStatement.isRestricted, 'Super Admin must have full access');
assert(adminStatement.metrics.length > 0, 'Admin must receive data breakdown');

// Test 4: Leads Autocomplete Logic
assert(typeof domContext.window.handleLeadNameAutocomplete === 'function', 'handleLeadNameAutocomplete must be defined');
assert(typeof domContext.window.selectExistingCustomerForLeadById === 'function', 'selectExistingCustomerForLeadById must be defined');

// Test 5: Purchase Module
if (typeof domContext.window.navigate === 'function') {
    domContext.window.navigate('purchase');
}
assert(typeof domContext.window.openNewPurchaseModal === 'function', 'openNewPurchaseModal must be defined');
assert(typeof domContext.window.togglePurchaseTheme === 'function', 'togglePurchaseTheme must be defined');

console.log('\n=== ALL RUNTIME FUNCTIONAL TESTS PASSED! ===');
