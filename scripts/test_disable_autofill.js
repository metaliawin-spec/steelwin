const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('=== VERIFYING GLOBAL BROWSER AUTOFILL SUPPRESSION ===');

const appJs = fs.readFileSync('js/app.js', 'utf8');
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

runTest('1. Global runtime autofill suppression engine initialized in js/app.js', () => {
    assert(appJs.includes('__globalAutofillGuardInitialized'), 'Missing global autofill guard flag');
    assert(appJs.includes('window.suppressBrowserAutofill = suppressTree'), 'Missing global suppressBrowserAutofill helper');
    assert(appJs.includes("el.setAttribute('autocomplete', 'new-password')"), 'Must enforce autocomplete="new-password" on inputs/textareas');
    assert(appJs.includes("el.setAttribute('autocomplete', 'off')"), 'Must enforce autocomplete="off" on forms');
    assert(appJs.includes("document.addEventListener('focusin'"), 'Must include capture-phase focusin guard');
    assert(appJs.includes('new MutationObserver'), 'Must include MutationObserver for dynamically rendered elements');
});

runTest('2. All major modules have static autocomplete="new-password" on contact/text inputs', () => {
    const requiredModules = [
        'js/modules/customers.js',
        'js/modules/leads.js',
        'js/modules/quotations.js',
        'js/modules/orders.js',
        'js/modules/sales.js',
        'js/modules/purchase.js',
        'js/modules/hr.js',
        'js/modules/settings.js',
        'js/modules/universal_customer_search.js',
        'js/modules/site_visits.js',
        'js/modules/service_visits.js',
        'js/modules/payments.js',
        'js/modules/calculation.js'
    ];
    for (const mod of requiredModules) {
        const src = fs.readFileSync(mod, 'utf8');
        assert(src.includes('autocomplete="new-password"'), `${mod} missing autocomplete="new-password"`);
    }
});

runTest('3. All <form> tags across modules enforce autocomplete="off"', () => {
    const modFiles = fs.readdirSync('js/modules').filter(f => f.endsWith('.js')).map(f => path.join('js/modules', f));
    for (const mod of modFiles) {
        const src = fs.readFileSync(mod, 'utf8');
        const formTags = src.match(/<form\b[^>]*>/gi) || [];
        for (const tag of formTags) {
            assert(/autocomplete\s*=\s*["']off["']/i.test(tag), `Unprotected <form> found in ${mod}: ${tag.slice(0, 80)}`);
        }
    }
});

runTest('4. No input/textarea retains weak autocomplete="off" or autocomplete="on" across modules', () => {
    const modFiles = fs.readdirSync('js/modules').filter(f => f.endsWith('.js')).map(f => path.join('js/modules', f));
    for (const mod of modFiles) {
        const src = fs.readFileSync(mod, 'utf8');
        const badInputMatches = src.match(/<(?:input|textarea)\b[^>]*\bautocomplete\s*=\s*["'](?:off|on|email|tel|name|username|street-address)["']/gi) || [];
        assert.strictEqual(badInputMatches.length, 0, `Weak autocomplete attribute found in ${mod}: ${badInputMatches[0]}`);
    }
});

runTest('5. CSS resets browser autofill tinting', () => {
    assert(css.includes('input:-webkit-autofill'), 'Missing -webkit-autofill CSS reset');
    assert(css.includes('textarea:-webkit-autofill'), 'Missing textarea -webkit-autofill CSS reset');
});

runTest('6. Bundle includes global autofill suppression engine and static attributes', () => {
    assert(bundleJs.includes('__globalAutofillGuardInitialized'), 'Bundle missing global autofill guard');
    assert(bundleJs.includes('window.suppressBrowserAutofill'), 'Bundle missing suppressBrowserAutofill');
    const count = (bundleJs.match(/autocomplete="new-password"/g) || []).length;
    assert(count >= 300, `Expected >= 300 autocomplete="new-password" attributes in bundle, found ${count}`);
});

console.log('========================================');
console.log(`Total Passed: ${passed} / ${total}`);
if (passed !== total) {
    process.exit(1);
}
console.log('ALL AUTOFILL SUPPRESSION TESTS PASSED! 🚀');
