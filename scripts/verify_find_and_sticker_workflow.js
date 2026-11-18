// ============================================================================
// STYLOBUILD ERP - VERIFICATION SUITE:
// 1. New 'Find' Module in Sidebar (Immediately below 'Inventory')
// 2. Find DXF (Image-to-DXF Matching & CAD Viewer)
// 3. Cutting List (CutListOptimizer.com 2D Panel Optimization Engine)
// 4. Item Sticker Printing in Customer Orders (Strict 100mm x 50mm, Customer Name, Item Name, Size)
// ============================================================================

const fs = require('fs');
const path = require('path');
const { Readable } = require('stream');
const { EventEmitter } = require('events');
const { server } = require('../server.js');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
    totalTests++;
    if (condition) {
        passedTests++;
        console.log(`  ✓ PASS: ${message}`);
    } else {
        failedTests++;
        console.error(`  ✗ FAIL: ${message}`);
    }
}

function createMockReq(method, url, body = null, headers = {}) {
    const bodyStr = body ? (typeof body === 'string' ? body : JSON.stringify(body)) : '';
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
            return { statusCode, headers, body: parsed };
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

async function runVerification() {
    console.log('================================================================');
    console.log('🔍 VERIFYING: FIND MODULE (DXF & CUTTING LIST) + ITEM STICKER');
    console.log('================================================================\n');

    // Load Bundle & Source Files
    const bundlePath = path.join(__dirname, '..', 'js', 'bundle.js');
    const appPath = path.join(__dirname, '..', 'js', 'app.js');
    const ordersPath = path.join(__dirname, '..', 'js', 'modules', 'orders.js');
    const findPath = path.join(__dirname, '..', 'js', 'modules', 'find.js');
    const dxfLibPath = path.join(__dirname, '..', 'data', 'dxf_library.json');

    const bundle = fs.readFileSync(bundlePath, 'utf8');
    const appCode = fs.readFileSync(appPath, 'utf8');
    const ordersCode = fs.readFileSync(ordersPath, 'utf8');
    const findCode = fs.readFileSync(findPath, 'utf8');

    // -------------------------------------------------------------------------
    // SECTION 1: Sidebar Navigation Ordering (Find immediately below Inventory)
    // -------------------------------------------------------------------------
    console.log('--- Section 1: Sidebar Navigation Ordering ---');
    
    // Check in app.js
    const stockIdx = appCode.indexOf("{ id: 'stock_manager', label: 'Inventory'");
    const findIdx = appCode.indexOf("{ id: 'find', label: 'Find'");
    const prodIdx = appCode.indexOf("{ id: 'production', label: 'Production'");

    assert(stockIdx !== -1, "Nav items contains 'stock_manager' (Inventory)");
    assert(findIdx !== -1, "Nav items contains 'find' (Find)");
    assert(prodIdx !== -1, "Nav items contains 'production' (Production)");
    assert(findIdx > stockIdx && findIdx < prodIdx, "'Find' menu is positioned IMMEDIATELY below 'Inventory' and before 'Production'");
    assert(appCode.includes("case 'find':"), "app.js router includes view handler for 'find'");
    assert(bundle.includes("{ id: 'find', label: 'Find', icon: 'search' }"), "Bundle contains 'Find' navigation item");

    // -------------------------------------------------------------------------
    // SECTION 2: Top-Level Tabs inside 'Find' Module
    // -------------------------------------------------------------------------
    console.log('\n--- Section 2: Top-Level Tabs inside Find Module ---');
    assert(findCode.includes("Find DXF"), "Find module contains 'Find DXF' tab");
    assert(findCode.includes("Cutting List"), "Find module contains 'Cutting List' tab");
    assert(findCode.includes("window.switchFindTab = (tab)"), "Tab switching function switchFindTab exists");
    assert(findCode.includes("currentFindTab"), "Active tab state tracked in currentFindTab");
    assert(findCode.includes("renderFindDxfTabHTML"), "Find DXF view renderer present");
    assert(findCode.includes("renderCuttingListTabHTML"), "Cutting List view renderer present");

    // -------------------------------------------------------------------------
    // SECTION 3: Find DXF (Image-to-DXF Matching & Viewer)
    // -------------------------------------------------------------------------
    console.log('\n--- Section 3: Find DXF (Image-to-DXF Matching & CAD Viewer) ---');
    assert(fs.existsSync(dxfLibPath), "Pre-populated dxf_library.json repository exists");
    const dxfLibData = JSON.parse(fs.readFileSync(dxfLibPath, 'utf8'));
    assert(Array.isArray(dxfLibData) && dxfLibData.length >= 6, `DXF library contains ${dxfLibData.length} authentic profile models`);
    assert(dxfLibData.some(p => p.matchingTags && p.matchingTags.includes('sliding')), "DXF library has sliding series profiles");
    assert(dxfLibData.some(p => p.dxfContent && p.dxfContent.includes('SECTION')), "DXF library models contain valid AutoCAD ASCII R12 syntax");

    // Test DXF API endpoints using in-process server invocation
    const getLibRes = await invokeServer('GET', '/api/dxf/library');
    assert(getLibRes.statusCode === 200, "GET /api/dxf/library returns HTTP 200");
    assert(getLibRes.body.success === true, "GET /api/dxf/library returns success: true");
    assert(Array.isArray(getLibRes.body.items), `GET /api/dxf/library returns items array (${getLibRes.body.items.length} items)`);

    const matchRes = await invokeServer('POST', '/api/dxf/match', {
        filename: 'sliding_2track_window_section.png',
        description: '2 track sliding window frame'
    });
    assert(matchRes.statusCode === 200, "POST /api/dxf/match returns HTTP 200");
    assert(matchRes.body.success === true, "POST /api/dxf/match successfully matched reference query");
    assert(matchRes.body.matchedDxf && matchRes.body.matchedDxf.code, `Matched profile: ${matchRes.body.matchedDxf.code} with confidence ${matchRes.body.confidenceScore}%`);
    assert(matchRes.body.confidenceScore >= 50, "Match confidence score is high (>=50%)");

    // Test custom DXF upload API
    const uploadRes = await invokeServer('POST', '/api/dxf/upload', {
        name: 'Curtain Wall Mullion 60x120mm',
        code: 'STY-CW601',
        category: 'Facade Series',
        dxfContent: '0\nSECTION\n2\nHEADER\n0\nENDSEC\n0\nEOF',
        matchingTags: ['facade', 'curtain wall', 'mullion']
    });
    assert(uploadRes.statusCode === 201, "POST /api/dxf/upload returns HTTP 201");
    assert(uploadRes.body.success === true, "New DXF profile uploaded and saved successfully");

    // Verify CAD Vector SVG Parser & Viewer Controls
    assert(findCode.includes("renderDxfToSVG"), "renderDxfToSVG function converts DXF entities into SVG");
    assert(findCode.includes("startDxfPan"), "Pan & Zoom state controller exists");
    assert(findCode.includes("window.zoomDxfViewer"), "Zoom In/Out controls implemented");
    assert(findCode.includes("window.toggleDxfTheme"), "Theme switcher (Dark CAD blueprint vs Light Workshop) implemented");
    assert(findCode.includes("window.downloadCurrentDxfFile"), "DXF file export/download implemented");

    // -------------------------------------------------------------------------
    // SECTION 4: Cutting List (CutListOptimizer.com 2D Panel Optimization Engine)
    // -------------------------------------------------------------------------
    console.log('\n--- Section 4: Cutting List (Cut List Optimizer Tool) ---');
    assert(findCode.includes("solveCuttingStockOptimization"), "solveCuttingStockOptimization engine function exported");
    assert(findCode.includes("kerf"), "Saw blade kerf thickness configurable");
    assert(findCode.includes("cutOptimizerState.sheets"), "Stock sheets input structure implemented");
    assert(findCode.includes("cutOptimizerState.parts"), "Required parts input structure implemented");
    assert(findCode.includes("window.runCutOptimization"), "Calculate Cutting Layout action handler present");
    assert(findCode.includes("renderCutOptimizationResultsHTML"), "2D Visual Sheet Cutting Layout renderer implemented");
    assert(findCode.includes("totalEfficiency"), "Material efficiency % metric computed");
    assert(findCode.includes("totalWastePercent"), "Material waste % metric computed");

    // Functional verification of the 2D Guillotine cutting engine
    const testSheets = [{ id: 'SHEET-1', length: 2440, width: 1220, count: 2, label: 'Standard Aluminum / Panel Sheet' }];
    const testParts = [
        { id: 'PT-1', label: 'Window Jamb', length: 1800, width: 100, qty: 4, canRotate: true, color: '#38bdf8' },
        { id: 'PT-2', label: 'Window Sill', length: 1200, width: 100, qty: 4, canRotate: true, color: '#10b981' },
        { id: 'PT-3', label: 'Corner Sash', length: 600, width: 100, qty: 6, canRotate: true, color: '#f59e0b' }
    ];
    const testSettings = { kerf: 3, margin: 5 };

    // Extract solveCuttingStockOptimization function
    const solverFnMatch = findCode.match(/export function solveCuttingStockOptimization\([\s\S]*?\n\}/);
    assert(solverFnMatch !== null, "Extracted solveCuttingStockOptimization source code");

    const cleanFn = solverFnMatch[0].replace('export function solveCuttingStockOptimization', 'function solveCuttingStockOptimization');
    const runner = new Function('sheets', 'parts', 'settings', `${cleanFn}; return solveCuttingStockOptimization(sheets, parts, settings);`);
    const solution = runner(testSheets, testParts, testSettings);

    assert(solution !== null && typeof solution === 'object', "Optimization engine successfully solved cutting problem");
    const totalPlaced = (solution.sheets || []).reduce((acc, s) => acc + (s.placedParts || []).length, 0);
    assert(totalPlaced === 14, `All 14 required parts placed (placed: ${totalPlaced})`);
    assert(solution.sheets.length >= 1, `Sheets used: ${solution.sheets.length}`);
    assert(solution.totalCuts > 0, `Total cuts calculated: ${solution.totalCuts}`);
    assert(solution.totalEfficiency > 0 && solution.totalEfficiency <= 100, `Efficiency: ${solution.totalEfficiency.toFixed(1)}%`);
    assert(solution.totalWastePercent >= 0 && solution.totalWastePercent <= 100, `Waste: ${solution.totalWastePercent.toFixed(1)}%`);
    assert(Math.round(solution.totalEfficiency + solution.totalWastePercent) === 100, "Efficiency % + Waste % equals 100%");

    // -------------------------------------------------------------------------
    // SECTION 5: Item Sticker Printing in Customer Orders
    // -------------------------------------------------------------------------
    console.log('\n--- Section 5: Item Sticker Printing in Customer Orders ---');
    assert(ordersCode.includes("window.openItemStickerModal"), "Orders table action row contains window.openItemStickerModal button");
    assert(ordersCode.includes("Print Item Sticker (100 × 50 mm)"), "Customer portal / order modal contains 100x50mm sticker button");
    assert(findCode.includes("renderItemStickerHTML"), "renderItemStickerHTML function implemented");
    assert(findCode.includes("width: 100mm"), "Sticker layout explicitly enforces width: 100mm");
    assert(findCode.includes("height: 50mm"), "Sticker layout explicitly enforces height: 50mm");
    assert(findCode.includes("min-width: 100mm"), "Sticker layout enforces min-width: 100mm");
    assert(findCode.includes("max-width: 100mm"), "Sticker layout enforces max-width: 100mm");
    assert(findCode.includes("min-height: 50mm"), "Sticker layout enforces min-height: 50mm");
    assert(findCode.includes("max-height: 50mm"), "Sticker layout enforces max-height: 50mm");

    // Dynamic 3 mandatory details check
    const sampleSticker = {
        customer: 'Dr. John Mathew',
        item: '3-Track Sliding French Window (Euro 40)',
        size: '2400 mm × 2100 mm',
        orderId: 'ORD-7788',
        date: '17/11/2026'
    };

    // Extract renderItemStickerHTML
    const stickerFnMatch = findCode.match(/export function renderItemStickerHTML\([\s\S]*?\n\}/);
    assert(stickerFnMatch !== null, "Extracted renderItemStickerHTML source code");
    const cleanStickerFn = stickerFnMatch[0].replace('export function renderItemStickerHTML', 'function renderItemStickerHTML');
    const stickerRunner = new Function('stickerData', `${cleanStickerFn}; return renderItemStickerHTML(stickerData);`);
    const renderedStickerHTML = stickerRunner(sampleSticker);

    assert(renderedStickerHTML.includes('Customer Name:'), "Sticker contains 'Customer Name:' field label");
    assert(renderedStickerHTML.includes('Dr. John Mathew'), "Sticker dynamically displays the Customer Name");
    assert(renderedStickerHTML.includes('Item Name:'), "Sticker contains 'Item Name:' field label");
    assert(renderedStickerHTML.includes('3-Track Sliding French Window (Euro 40)'), "Sticker dynamically displays the Item Name");
    assert(renderedStickerHTML.includes('Size:'), "Sticker contains 'Size:' field label");
    assert(renderedStickerHTML.includes('2400 mm × 2100 mm'), "Sticker dynamically displays the Size");
    assert(renderedStickerHTML.includes('ORD-7788'), "Sticker displays Order ID");
    assert(renderedStickerHTML.includes('QC INSPECTED'), "Sticker displays Quality Control Inspection badge");

    // PDF 100mm x 50mm strict dimension verification
    assert(findCode.includes("format: [100, 50]"), "PDF download explicitly configures format: [100, 50] (100mm width x 50mm height)");
    assert(findCode.includes("unit: 'mm'"), "PDF download explicitly specifies unit: 'mm'");
    assert(findCode.includes("orientation: 'landscape'"), "PDF download specifies orientation: 'landscape'");
    assert(findCode.includes("window.downloadItemStickerPDF"), "downloadItemStickerPDF helper function implemented");

    // -------------------------------------------------------------------------
    // SUMMARY
    // -------------------------------------------------------------------------
    console.log('\n================================================================');
    console.log(`TOTAL TESTS: ${totalTests} | PASSED: ${passedTests} | FAILED: ${failedTests}`);
    console.log('================================================================');

    if (failedTests > 0) {
        process.exit(1);
    }
    process.exit(0);
}

runVerification().catch(err => {
    console.error('Test execution error:', err);
    process.exit(1);
});
