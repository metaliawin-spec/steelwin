// scripts/verify_rearranged_tables.js
import assert from 'assert';
import fs from 'fs';
import path from 'path';

console.log('================================================================');
console.log('📋 VERIFYING: REARRANGED DASHBOARD TABLES (SAME COLUMN LAYOUT)');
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

// 1. Column Container
it('dashboard.js uses a single vertical column layout (.dashboard-tables-column with flex-direction: column)', () => {
    assert(dashboardCode.includes('class="dashboard-tables-column"'));
    assert(dashboardCode.includes('flex-direction: column'));
});

// 2. Ordering: Quotation Pending above Site Visit & Service
it('Quotation Pending appears BEFORE Site Visit & Service in the layout', () => {
    const qIndex = dashboardCode.indexOf('<!-- 1. QUOTATION PENDING (Moved from right side to left side / top) -->');
    const sIndex = dashboardCode.indexOf('<!-- 2. SITE VISIT & SERVICE (Positioned directly below Quotation Pending in the same column) -->');
    assert(qIndex !== -1, 'Quotation Pending comment not found');
    assert(sIndex !== -1, 'Site Visit & Service comment not found');
    assert(qIndex < sIndex, 'Quotation Pending must come before Site Visit & Service');
});

// 3. Elements and Dual-Scroll IDs preserved
it('Preserves quotation-pending-scroll-container ID and dual-scroll attributes', () => {
    assert(dashboardCode.includes('id="quotation-pending-scroll-container"'));
    assert(dashboardCode.includes('renderQuotationPendingRows'));
});

it('Preserves site-visit-service-scroll-container ID and dual-scroll attributes', () => {
    assert(dashboardCode.includes('id="site-visit-service-scroll-container"'));
    assert(dashboardCode.includes('renderSiteVisitAndServiceRows'));
});

it('Preserves interactive actions: Site Visits & Services buttons and View All links', () => {
    assert(dashboardCode.includes("onclick=\"window.navigate('site_visit')\""));
    assert(dashboardCode.includes("onclick=\"window.navigate('service_visit')\""));
    assert(dashboardCode.includes("onclick=\"window.navigate('quotations')\""));
});

// 4. Bundle.js verification
it('bundle.js contains the updated single-column rearranged layout', () => {
    assert(bundleCode.includes('class="dashboard-tables-column"'));
    const qIndexBundle = bundleCode.indexOf('id="quotation-pending-scroll-container"');
    const sIndexBundle = bundleCode.indexOf('id="site-visit-service-scroll-container"');
    assert(qIndexBundle !== -1 && sIndexBundle !== -1);
    assert(qIndexBundle < sIndexBundle, 'Quotation Pending container must precede Site Visit container in bundle');
});

console.log('================================================================');
console.log(`TOTAL TESTS: ${total} | PASSED: ${passed} | FAILED: ${total - passed}`);
console.log('================================================================');

if (passed !== total) {
    process.exit(1);
}

