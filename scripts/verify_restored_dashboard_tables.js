// scripts/verify_restored_dashboard_tables.js
import assert from 'assert';
import fs from 'fs';
import path from 'path';

console.log('================================================================');
console.log('🔄 VERIFYING: RESTORED SIDE-BY-SIDE DASHBOARD TABLES');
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

// 1. Restored Side-by-Side 2-Column Grid
it('dashboard.js restores side-by-side 2-column layout (grid-template-columns: 1fr 1fr)', () => {
    assert(dashboardCode.includes('grid-template-columns: 1fr 1fr; gap: 1.25rem; align-items: stretch;'));
});

// 2. Ordering: Site Visit & Service on Left, Quotation Pending on Right
it('Site Visit & Service appears on the LEFT and Quotation Pending on the RIGHT', () => {
    const sIndex = dashboardCode.indexOf("<!-- LEFT WIDGET: 'Site Visit & Service'");
    const qIndex = dashboardCode.indexOf("<!-- RIGHT WIDGET: 'Quotation Pending'");
    assert(sIndex !== -1, 'Site Visit & Service comment not found');
    assert(qIndex !== -1, 'Quotation Pending comment not found');
    assert(sIndex < qIndex, 'Site Visit & Service must come before Quotation Pending (Left side first)');
});

// 3. Both Scroll Containers and Action Links
it('Preserves site-visit-service-scroll-container and quotation-pending-scroll-container', () => {
    assert(dashboardCode.includes('id="site-visit-service-scroll-container"'));
    assert(dashboardCode.includes('id="quotation-pending-scroll-container"'));
});

it('Preserves interactive actions: Site Visits & Services buttons and View All links', () => {
    assert(dashboardCode.includes("onclick=\"window.navigate('site_visit')\""));
    assert(dashboardCode.includes("onclick=\"window.navigate('service_visit')\""));
    assert(dashboardCode.includes("onclick=\"window.navigate('quotations')\""));
});

// 4. Bundle.js verification
it('bundle.js contains the restored side-by-side layout', () => {
    assert(bundleCode.includes('grid-template-columns: 1fr 1fr; gap: 1.25rem; align-items: stretch;'));
    const sIndexBundle = bundleCode.indexOf('id="site-visit-service-scroll-container"');
    const qIndexBundle = bundleCode.indexOf('id="quotation-pending-scroll-container"');
    assert(sIndexBundle !== -1 && qIndexBundle !== -1);
    assert(sIndexBundle < qIndexBundle, 'Site Visit & Service must precede Quotation Pending in bundle');
});

console.log('================================================================');
console.log(`TOTAL TESTS: ${total} | PASSED: ${passed} | FAILED: ${total - passed}`);
console.log('================================================================');

if (passed !== total) {
    process.exit(1);
}
