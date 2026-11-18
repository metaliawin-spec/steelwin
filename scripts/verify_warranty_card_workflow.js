const fs = require('fs');
const path = require('path');
const { Readable } = require('stream');
const { EventEmitter } = require('events');

// Node.js environment mocks for browser modules
global.window = global;
global.localStorage = {
    _data: {},
    getItem(k) { return this._data[k] || null; },
    setItem(k, v) { this._data[k] = String(v); },
    removeItem(k) { delete this._data[k]; }
};

// Import server
const { server } = require('../server.js');

function createMockReq(method, url, body = null, headers = {}) {
    const bodyStr = body ? (typeof body === 'string' ? body : JSON.stringify(body)) : null;
    const req = new Readable({
        read() {
            if (bodyStr) {
                this.push(bodyStr);
            }
            this.push(null);
        }
    });
    req.method = method;
    req.url = url;
    req.headers = {
        'content-type': 'application/json',
        'host': 'localhost:3000',
        ...headers
    };
    return req;
}

function createMockRes() {
    let statusCode = 200;
    let headers = {};
    let data = '';
    const res = new EventEmitter();
    res.writeHead = (code, hdrs) => {
        statusCode = code;
        if (hdrs) headers = { ...headers, ...hdrs };
    };
    res.setHeader = (k, v) => { headers[k.toLowerCase()] = v; };
    res.getHeader = (k) => headers[k.toLowerCase()];
    res.write = (chunk) => { data += chunk; };
    res.end = (chunk) => {
        if (chunk) data += chunk;
        res.emit('finish');
    };
    return {
        res,
        getResult: () => {
            let parsed = null;
            try {
                parsed = JSON.parse(data);
            } catch (e) {
                parsed = data;
            }
            return { statusCode, headers, data: parsed };
        }
    };
}

function invokeServer(method, url, body = null, headers = {}) {
    return new Promise((resolve) => {
        const req = createMockReq(method, url, body, headers);
        const { res, getResult } = createMockRes();
        res.on('finish', () => {
            resolve(getResult());
        });
        const requestListener = server.listeners('request')[0];
        requestListener(req, res);
    });
}

async function runTests() {
    console.log('================================================================');
    console.log('🛡️ VERIFYING: AUTO WARRANTY CARD GENERATION (159 x 102 mm)');
    console.log('================================================================\n');

    let passedCount = 0;
    let failedCount = 0;

    function assertTest(condition, testName, detail = '') {
        if (condition) {
            console.log(`  ✓ PASS: ${testName}`);
            passedCount++;
        } else {
            console.error(`  ✗ FAIL: ${testName}${detail ? ` (${detail})` : ''}`);
            failedCount++;
        }
    }

    // -------------------------------------------------------------
    // PART 1: Backend REST Endpoints for Warranty Templates
    // -------------------------------------------------------------
    console.log('--- Part 1: Backend API for 3 Customizable Warranty Templates ---');
    const getRes = await invokeServer('GET', '/api/warranty/templates');
    assertTest(getRes.statusCode === 200, 'GET /api/warranty/templates returns 200');
    assertTest(getRes.data && getRes.data.success === true, 'GET response has success: true');
    assertTest(Array.isArray(getRes.data.templates), 'Templates list is an array');
    assertTest(getRes.data.templates.length === 3, 'Exactly 3 customizable templates provided', `Found ${getRes.data.templates.length}`);
    assertTest(getRes.data.activeTemplateId === 'template-1', 'Active template defaults to template-1');

    // Test template 1 contents matching reference file adopic_stylo10wc_1.pdf
    const t1 = getRes.data.templates.find(t => t.id === 'template-1');
    assertTest(!!t1, 'Template 1 exists');
    assertTest(t1 && t1.warrantyHeading === '10 YEARS WARRANTY', 'Template 1 has "10 YEARS WARRANTY" text');
    assertTest(t1 && t1.warrantySubtitle.includes('Life Time SERVICE'), 'Template 1 has "Life Time SERVICE" subtitle');
    assertTest(t1 && t1.cardTitle === 'WARRANTY CARD', 'Template 1 has "WARRANTY CARD" badge');
    assertTest(t1 && t1.brandName === 'stylo Steel Doors & Windows', 'Template 1 has brand name "stylo Steel Doors & Windows"');
    assertTest(t1 && t1.regionalTagline.includes('വിശ്വസിക്കാം'), 'Template 1 has authentic Malayalam tagline');
    assertTest(t1 && t1.signSealPngUrl && t1.signSealPngUrl.length > 50, 'Template 1 has Authorized Sign & Seal image URI');
    assertTest(t1 && Array.isArray(t1.termsAndConditions) && t1.termsAndConditions.length >= 6, 'Template 1 has bilingual Terms & Conditions');
    assertTest(t1 && Array.isArray(t1.warrantyNotCovered) && t1.warrantyNotCovered.length >= 6, 'Template 1 has bilingual "Warranty Does Not Cover" clauses');
    assertTest(t1 && t1.footerPhones.includes('+91 8086888600'), 'Template 1 footer phone matches reference file');
    assertTest(t1 && t1.footerAddress.includes('Kondotty Road, Mundakkulam'), 'Template 1 footer address matches reference file');

    // Test updating template via PUT /api/warranty/templates
    console.log('\n--- Part 2: Updating Template & Switching Active Template ---');
    const putRes = await invokeServer('PUT', '/api/warranty/templates', {
        activeTemplateId: 'template-2',
        template: {
            id: 'template-1',
            brandName: 'Stylo Master Doors & Windows (Updated)',
            warrantyHeading: '10 YEARS COMPREHENSIVE WARRANTY'
        }
    });
    assertTest(putRes.statusCode === 200, 'PUT /api/warranty/templates returns 200');
    assertTest(putRes.data && putRes.data.activeTemplateId === 'template-2', 'Active template switched to template-2');

    const updatedT1 = putRes.data.templates.find(t => t.id === 'template-1');
    assertTest(updatedT1 && updatedT1.brandName === 'Stylo Master Doors & Windows (Updated)', 'Brand name updated in template');
    assertTest(updatedT1 && updatedT1.warrantyHeading === '10 YEARS COMPREHENSIVE WARRANTY', 'Warranty heading updated in template');

    // Reset back to factory defaults
    console.log('\n--- Part 3: Resetting Templates to Factory Defaults ---');
    const resetRes = await invokeServer('POST', '/api/warranty/templates/reset');
    assertTest(resetRes.statusCode === 200, 'POST /api/warranty/templates/reset returns 200');
    assertTest(resetRes.data && resetRes.data.activeTemplateId === 'template-1', 'Active template reset to template-1');
    assertTest(resetRes.data.templates.length === 3, '3 templates restored to defaults');

    // -------------------------------------------------------------
    // PART 4: Verification of Client-Side Module & Dynamic HTML Rendering
    // -------------------------------------------------------------
    console.log('\n--- Part 4: Dynamic HTML Generation & 159 mm x 102 mm Dimensions ---');
    const warrantyModule = require('../js/modules/warranty.js');

    const testInvoice = {
        id: 'INV-2025-889',
        orderNo: 'ORD-7720',
        date: '17/11/2026',
        customer: {
            name: 'Mohammed Faisal',
            address: 'Al-Haramain Residency, Kondotty, Kerala',
            phone: '+91 9846 554 433'
        }
    };

    const renderedHtml = warrantyModule.renderWarrantyCardHTML(testInvoice, t1);

    // Page Dimensions checks
    assertTest(renderedHtml.includes('159mm'), 'Rendered HTML enforces width: 159mm');
    assertTest(renderedHtml.includes('102mm'), 'Rendered HTML enforces height: 102mm');
    assertTest(renderedHtml.includes('max-width: 159mm'), 'Rendered HTML enforces max-width: 159mm');
    assertTest(renderedHtml.includes('max-height: 102mm'), 'Rendered HTML enforces max-height: 102mm');

    // Dynamic Data Mapping checks
    assertTest(renderedHtml.includes('Mohammed Faisal'), 'Customer Name correctly populated from invoice');
    assertTest(renderedHtml.includes('Al-Haramain Residency, Kondotty, Kerala'), 'Address correctly populated from invoice');
    assertTest(renderedHtml.includes('+91 9846 554 433'), 'Phone Number correctly populated from invoice');
    assertTest(renderedHtml.includes('INV-2025-889'), 'Invoice No correctly populated from invoice');
    assertTest(renderedHtml.includes('ORD-7720'), 'Order No correctly populated from invoice');
    assertTest(renderedHtml.includes('17/11/2026'), 'Date correctly populated from invoice');

    // Authorized Sign & Seal placeholder check
    assertTest(renderedHtml.includes('Authorized Sign &amp; Seal:') || renderedHtml.includes('Authorized Sign & Seal:'), 'Authorized Sign & Seal label present');
    assertTest(renderedHtml.includes('authorizedSignSealPlaceholder'), 'Authorized Sign & Seal dynamic placeholder element present');
    assertTest(renderedHtml.includes('<img') && renderedHtml.includes('alt="Authorized Sign & Seal"'), 'Sign & Seal PNG image rendered inside placeholder');

    // Editable elements mapped
    assertTest(renderedHtml.includes('10 YEARS WARRANTY'), '10 YEARS WARRANTY text rendered in hero badge');
    assertTest(renderedHtml.includes('Life Time') && renderedHtml.includes('SERVICE'), 'Life Time SERVICE rendered');
    assertTest(renderedHtml.includes('WARRANTY CARD'), 'WARRANTY CARD pill badge rendered');
    assertTest(renderedHtml.includes('Terms &amp; Conditions') || renderedHtml.includes('Terms & Conditions'), 'Terms & Conditions header rendered');
    assertTest(renderedHtml.includes('Warranty Does Not Cover The Following'), '"Warranty Does Not Cover The Following" header rendered');
    assertTest(renderedHtml.includes('+91 8086888600'), 'Footer phone number rendered');
    assertTest(renderedHtml.includes('Steel Windows &amp; Door Manufacturers') || renderedHtml.includes('Steel Windows & Door Manufacturers'), 'Footer manufacturing tagline rendered');
    assertTest(renderedHtml.includes('Kondotty Road, Mundakkulam'), 'Footer address rendered');

    // Test dynamic brand replacement in terms
    const customBrandTemplate = {
        ...t1,
        brandName: 'Apex Premium Architectural Doors'
    };
    const brandHtml = warrantyModule.renderWarrantyCardHTML(testInvoice, customBrandTemplate);
    assertTest(brandHtml.includes('Apex Premium Architectural Doors'), 'Company name dynamically replaced in terms');

    // -------------------------------------------------------------
    // PART 5: Bundle.js & Frontend Integration Verification
    // -------------------------------------------------------------
    console.log('\n--- Part 5: Bundle.js & System Integration Contracts ---');
    const bundle = fs.readFileSync(path.resolve(__dirname, '../js/bundle.js'), 'utf8');

    // Settings -> Accounts Configuration -> Warranty
    assertTest(bundle.includes('subtab-accounts-warranty'), 'Settings has subtab-accounts-warranty button');
    assertTest(bundle.includes('Warranty Configuration (3 Templates)'), 'Settings has "Warranty Configuration (3 Templates)" sub-tab');
    assertTest(bundle.includes('renderWarrantySettingsHTML'), 'Settings renders renderWarrantySettingsHTML');
    assertTest(bundle.includes('switchAccountsConfigSubTab'), 'switchAccountsConfigSubTab helper present');
    assertTest(bundle.includes('Warranty & Guarantee Card Engine') || bundle.includes('Warranty Card & Guarantee Automation'), 'Accounts Configuration has Warranty module card');

    // PDF Dimensions in bundle
    assertTest(bundle.includes('format: [159, 102]'), 'PDF generator explicitly specifies format: [159, 102]');
    assertTest(bundle.includes("unit: 'mm'"), 'PDF generator explicitly specifies unit: mm');
    assertTest(bundle.includes("orientation: 'landscape'"), 'PDF generator specifies orientation: landscape');

    // Auto Warranty Card Generation on Invoice creation
    assertTest(bundle.includes('autoGenerateWarrantyCardOnInvoice'), 'autoGenerateWarrantyCardOnInvoice function present');
    assertTest(bundle.includes('window.autoGenerateWarrantyCardOnInvoice(newInvoice)'), 'Sales module calls autoGenerateWarrantyCardOnInvoice upon saving invoice');
    assertTest(bundle.includes('generateAndOpenWarrantyCard'), 'Sales invoices table has generateAndOpenWarrantyCard action button');
    assertTest(bundle.includes('openWarrantyCardModal'), 'Invoice print preview modal has openWarrantyCardModal action button');

    console.log('\n================================================================');
    console.log(`TOTAL TESTS: ${passedCount + failedCount} | PASSED: ${passedCount} | FAILED: ${failedCount}`);
    console.log('================================================================\n');

    if (failedCount > 0) {
        process.exit(1);
    }
    process.exit(0);
}

runTests().catch(err => {
    console.error('Fatal error during test run:', err);
    process.exit(1);
});
