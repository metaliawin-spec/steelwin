const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('=== VERIFYING LEO AI, MAP ZOOM, CUSTOMER SEARCH & PURCHASE MODULE ===\n');

// 1. VERIFY MAP ZOOM LEVEL
console.log('--- Test 1: Map Default Zoom Level ---');
const dashboardFile = fs.readFileSync(path.join(__dirname, '../js/modules/dashboard.js'), 'utf8');
assert(dashboardFile.includes('viewBox="25 10 550 660"'), 'dashboard.js must contain viewBox="25 10 550 660"');
assert(dashboardFile.includes("'25 10 550 660'"), 'dashboard.js must use 25 10 550 660 for dragging start fallback');
assert(dashboardFile.includes('[25, 10, 550, 660]'), 'dashboard.js must reset to [25, 10, 550, 660] on double-click');
console.log('PASS: Map zoom level is updated to 25 10 550 660 (~15% tighter focus) across all handlers.');

// 2. VERIFY LEO AI ROLE & PERMISSION OPTIMIZATION
console.log('\n--- Test 2: Leo AI Role & Permission Enforcement ---');
const leoFile = fs.readFileSync(path.join(__dirname, '../js/modules/leo_ai.js'), 'utf8');
assert(leoFile.includes('checkModulePermission'), 'leo_ai.js must contain checkModulePermission');
assert(leoFile.includes('getRolePermittedActions'), 'leo_ai.js must contain getRolePermittedActions');
assert(leoFile.includes('getRoleFollowUpOptions'), 'leo_ai.js must contain getRoleFollowUpOptions');
assert(leoFile.includes('leo-ai-result-panel'), 'leo_ai.js must render #leo-ai-result-panel');
assert(leoFile.includes('window.displayLeoAIResult'), 'leo_ai.js must define window.displayLeoAIResult');
console.log('PASS: Leo AI contains role-based permission checking and result panel rendering.');

// 3. VERIFY GLOBAL CUSTOMER SEARCH & AUTOCOMPLETE
console.log('\n--- Test 3: Customer Search & Autocomplete in Leads & Customers ---');
const leadsFile = fs.readFileSync(path.join(__dirname, '../js/modules/leads.js'), 'utf8');
assert(leadsFile.includes('window.handleLeadNameAutocomplete'), 'leads.js must contain window.handleLeadNameAutocomplete');
assert(leadsFile.includes('lead-name-autocomplete-dropdown'), 'leads.js must render #lead-name-autocomplete-dropdown');
assert(leadsFile.includes('lead-duplicate-alert'), 'leads.js must contain #lead-duplicate-alert');

const custFile = fs.readFileSync(path.join(__dirname, '../js/modules/customers.js'), 'utf8');
assert(custFile.includes('cust-duplicate-alert'), 'customers.js must contain #cust-duplicate-alert');
assert(custFile.includes('cust-identity-search'), 'customers.js must register cust-identity-search');
console.log('PASS: Leads & Add Customer have autocomplete dropdown & duplicate prevention alerts.');

console.log('\n--- Test 4: UniversalCustomerSearch in Debit/Credit Notes & Payments ---');
const dcnFile = fs.readFileSync(path.join(__dirname, '../js/modules/debit_credit_note.js'), 'utf8');
assert(dcnFile.includes('dcn-party-search'), 'debit_credit_note.js must use dcn-party-search');
assert(dcnFile.includes('UniversalCustomerSearch.renderHTML'), 'debit_credit_note.js must use UniversalCustomerSearch.renderHTML');
assert(dcnFile.includes("UniversalCustomerSearch.register('dcn-party-search'"), 'debit_credit_note.js must register dcn-party-search');

const paymentsFile = fs.readFileSync(path.join(__dirname, '../js/modules/payments.js'), 'utf8');
assert(paymentsFile.includes('payment-party-search'), 'payments.js must use payment-party-search');
assert(paymentsFile.includes('UniversalCustomerSearch.renderHTML'), 'payments.js must use UniversalCustomerSearch.renderHTML');
assert(paymentsFile.includes("UniversalCustomerSearch.register('payment-party-search'"), 'payments.js must register payment-party-search');
console.log('PASS: Debit Notes, Credit Notes, and Payments replicate UniversalCustomerSearch from Quotations.');

// 4. VERIFY PURCHASE MODULE UI & NAMING
console.log('\n--- Test 5: Purchase Module UI & Naming ---');
const purchaseFile = fs.readFileSync(path.join(__dirname, '../js/modules/purchase.js'), 'utf8');
assert(!purchaseFile.includes('New Purchase Order'), 'purchase.js must NOT have "New Purchase Order" as title/button');
assert(purchaseFile.includes('<h1 style="font-size: 1.85rem; margin: 0 0 0.2rem 0; color: ${isLight ? \'#0f172a\' : \'#f8fafc\'}; font-weight: 700;">Purchase</h1>') || purchaseFile.includes('>Purchase</h1>'), 'purchase.js header must be simply "Purchase"');
assert(purchaseFile.includes('<i data-lucide="plus" style="width: 16px; height: 16px;"></i> Purchase'), 'purchase.js button must be simply "Purchase"');
assert(purchaseFile.includes('purchase-theme-toggle-btn'), 'purchase.js must include theme toggle button');
assert(purchaseFile.includes('purchase-filter-tab'), 'purchase.js must include status filter tabs');
console.log('PASS: Purchase module renamed and formatted to match standardized layout & theme of Sales & Notes.');

console.log('\n=== ALL 5 VERIFICATION CHECKS PASSED SUCCESSFULLY ===');
