const fs = require('fs');
const path = require('path');

// Setup Node browser mock
const mockStorage = {};
global.localStorage = {
    getItem: (k) => mockStorage[k] || null,
    setItem: (k, v) => { mockStorage[k] = String(v); },
    removeItem: (k) => { delete mockStorage[k]; },
    clear: () => { Object.keys(mockStorage).forEach(k => delete mockStorage[k]); }
};
global.window = global;
global.window.addEventListener = () => {};
global.window.removeEventListener = () => {};
global.document = {
    getElementById: () => null,
    querySelectorAll: () => [],
    createElement: () => ({ style: {}, appendChild: () => {}, querySelector: () => null, innerHTML: '' }),
    body: { appendChild: () => {} },
    addEventListener: () => {},
    removeEventListener: () => {},
    activeElement: { tagName: 'BODY' }
};

// Load Store and Calculation module
const storeContent = fs.readFileSync(path.join(__dirname, '..', 'js', 'store.js'), 'utf8')
    .replace(/export\s+(function|const|let|var)\s+([a-zA-Z0-9_$]+)/g, '$1 $2')
    .replace(/const\s+Store\s*=/, 'const Store = window.Store =');
eval(storeContent);
if (!Store.state.rateCalc) {
    Store.state.rateCalc = {
        grid: { cols: 1, unit: 'cm', totalW: 50, totalH: 140, paneWidths: [50], panePartitions: [0], partitionPos: ['top'], activePaneIndex: 0 },
        materials: { frame: 'none', pipe: 'none', panel: 'none', hinge: 'none', paint: 'none', hook: 'none', lock: 'none' },
        params: { laborCharge: 0, profitMarginPercent: 0, frameWeightPerFt: 0, frameRatePerKg: 0, hingeCost: 0, panelRate: 0, partitionRate: 0 },
        includePanel: false,
        paintComplexity: 'standard'
    };
}

const calcContent = fs.readFileSync(path.join(__dirname, '..', 'js', 'modules', 'calculation.js'), 'utf8')
    .replace(/import\s+(?:\{[^}]*\}|(?:\*\s+as\s+[a-zA-Z0-9_$]+)|[a-zA-Z0-9_$]+)?\s*(?:from\s*)?['"][^'"]*['"];?/g, '')
    .replace(/export\s+(async\s+)?(function|const|let|var)\s+([a-zA-Z0-9_$]+)/g, (m, p1, p2, p3) => `${p1 || ''}${p2} ${p3}`);
eval(calcContent);

console.log('--- RUNNING CALCULATION MODULE VERIFICATION TESTS ---');

let passed = 0;
let failed = 0;
function assert(desc, condition) {
    if (condition) {
        console.log(`✓ PASS: ${desc}`);
        passed++;
    } else {
        console.error(`✗ FAIL: ${desc}`);
        failed++;
    }
}

// -------------------------------------------------------------------------
// TEST SUITE 1: Column / Partition Width Auto-Balance Logic
// -------------------------------------------------------------------------
console.log('\n--- 1. Testing Column Width Auto-Balance Logic ---');

// Setup 3-column window: Total Width 150, 50|50|50
Store.state.currentView = 'calculation';
Store.state.materialCatalog = [];
Store.state.rateCalc.grid = {
    cols: 3,
    totalW: 150,
    totalH: 140,
    unit: 'cm',
    paneWidths: [50, 50, 50],
    panePartitions: [0, 0, 0],
    partitionPos: ['top', 'top', 'top'],
    partitionDir: ['horizontal', 'horizontal', 'horizontal']
};

renderManualCalc(Store.state); // Initializes window.updateIndividualPaneWidth etc.

// 1.1 Center column modified from 50 to 80
window.updateIndividualPaneWidth(1, 80);
const g = Store.state.rateCalc.grid;
assert('Total Width strictly locked at 150 cm', g.totalW === 150);
assert('Center column updated to 80', g.paneWidths[1] === 80);
assert('Side columns auto-balanced to 35 | 35 (layout: 35 | 80 | 35)', 
    g.paneWidths[0] === 35 && g.paneWidths[1] === 80 && g.paneWidths[2] === 35);
assert('Sum of pane widths exactly equals 150', g.paneWidths.reduce((a, b) => a + b, 0) === 150);

// 1.2 Modify Column 0 to 40
window.updateIndividualPaneWidth(0, 40);
assert('Total Width still locked at 150 cm', g.totalW === 150);
assert('Remaining width 110 distributed equally across remaining 2 columns (40 | 55 | 55)', 
    g.paneWidths[0] === 40 && g.paneWidths[1] === 55 && g.paneWidths[2] === 55);

// 1.3 Validation: Single column cannot exceed Total Width (Push remaining <= 0)
// For 3 columns in cm, minColW = 1. Max allowed = 150 - 2 = 148.
window.updateIndividualPaneWidth(1, 200); // Attempt to exceed total width
assert('Clamped so center column cannot exceed maxAllowed (148 cm)', g.paneWidths[1] === 148);
assert('Remaining columns kept above 0 at safe minimum (1 cm each)', 
    g.paneWidths[0] === 1 && g.paneWidths[2] === 1);
assert('Total Width strictly preserved at 150 cm', g.totalW === 150);

// 1.4 Validation: Single column cannot be <= 0
window.updateIndividualPaneWidth(1, -10);
assert('Clamped so column width is not negative (minColW = 1 cm)', g.paneWidths[1] === 1);
assert('Remaining columns auto-balanced (74.5 | 1 | 74.5)', 
    g.paneWidths[0] === 74.5 && g.paneWidths[1] === 1 && g.paneWidths[2] === 74.5);
assert('Sum still exactly equals 150', g.paneWidths.reduce((a, b) => a + b, 0) === 150);

// 1.5 Studio Canvas mode auto-balance
Store.state.quoteStudio = {
    step: 'canvas',
    currentWindow: {
        cols: 3,
        totalW: 120,
        totalH: 140,
        unit: 'cm',
        paneWidths: [40, 40, 40],
        panePartitions: [0, 0, 0]
    }
};
window.updateStudioPaneWidth(0, 60);
const cw = Store.state.quoteStudio.currentWindow;
assert('Studio Canvas Total Width locked at 120 cm', cw.totalW === 120);
assert('Studio Canvas auto-balances remaining columns: 60 | 30 | 30', 
    cw.paneWidths[0] === 60 && cw.paneWidths[1] === 30 && cw.paneWidths[2] === 30);


// -------------------------------------------------------------------------
// TEST SUITE 2: Persistent / Sticky Quick Access Shortcuts
// -------------------------------------------------------------------------
console.log('\n--- 2. Testing Persistent / Sticky Quick Access Shortcuts ---');

// Reset grid
Store.state.rateCalc.grid = {
    cols: 3,
    totalW: 150,
    totalH: 140,
    unit: 'cm',
    paneWidths: [50, 50, 50],
    panePartitions: [0, 0, 0],
    partitionPos: ['top', 'top', 'top'],
    partitionDir: ['horizontal', 'horizontal', 'horizontal']
};

// 2.1 Activate PT (Top Partition) via toggle
window.toggleCalcCommand('PARTITION_TOP', 'PT', 'Top Partition', 'Click any pane to apply Top Partition');
assert('PT shortcut is armed in window.calcArmedCommand', window.calcArmedCommand && window.calcArmedCommand.code === 'PT');

// 2.2 Continuous Tool Activation: Click pane 0 to apply
window.handleSubPaneClick(0, 0);
assert('Pane 0 has partition applied (parts = 1, pos = top)', 
    Store.state.rateCalc.grid.panePartitions[0] === 1 && Store.state.rateCalc.grid.partitionPos[0] === 'top');
assert('PT tool remains armed after first pane click (sticky mode)', window.calcArmedCommand && window.calcArmedCommand.code === 'PT');

// 2.3 Continuous Tool Activation: Click pane 1 to apply without re-arming
window.handleSubPaneClick(1, 0);
assert('Pane 1 has partition applied (parts = 1, pos = top)', 
    Store.state.rateCalc.grid.panePartitions[1] === 1 && Store.state.rateCalc.grid.partitionPos[1] === 'top');
assert('PT tool still remains armed after second pane click', window.calcArmedCommand && window.calcArmedCommand.code === 'PT');

// 2.4 Toggle off via toolbar button
window.toggleCalcCommand('PARTITION_TOP', 'PT', 'Top Partition', 'Click any pane to apply Top Partition');
assert('Clicking active shortcut button toggles it off (disarmed)', window.calcArmedCommand === null);

// 2.5 Deactivate via Escape / Spacebar simulation
window.armCalcCommand('PARTITION_BOTTOM', 'PB', 'Bottom Partition', 'Click any pane');
assert('PB is armed', window.calcArmedCommand?.code === 'PB');
window.disarmCalcCommand(); // Equivalent to Esc/Space handler
assert('Disarmed via Esc/Space', window.calcArmedCommand === null);


// -------------------------------------------------------------------------
// TEST SUITE 3: Targeted Partition Removal (PR) & Column Merging
// -------------------------------------------------------------------------
console.log('\n--- 3. Testing Targeted Partition Removal (PR) & Column Merging ---');

// Arm PR
window.toggleCalcCommand('REMOVE_PARTITION', 'PR', 'Remove Partition / Merge Columns', 'Hover over divider to remove', true);
assert('PR mode is armed and sticky', window.calcArmedCommand && window.calcArmedCommand.code === 'PR');

// Setup: 3 columns [35, 80, 35] with partitions in col 0 and 1
Store.state.rateCalc.grid.paneWidths = [35, 80, 35];
Store.state.rateCalc.grid.panePartitions = [1, 2, 0];
Store.state.rateCalc.grid.totalW = 150;

// 3.1 Targeted Horizontal Divider Removal: Remove divider in col 0
window.removeHorizontalPartitionDivider(0, 0);
assert('Horizontal divider removed from Column 0 (parts = 0)', Store.state.rateCalc.grid.panePartitions[0] === 0);
assert('PR mode remains sticky after horizontal divider removal', window.calcArmedCommand?.code === 'PR');

// 3.2 Targeted Horizontal Divider Removal on multiple partitions: Col 1 had 2 partitions
window.removeHorizontalPartitionDivider(1, 0);
assert('Horizontal divider in Col 1 decremented from 2 to 1 partition', Store.state.rateCalc.grid.panePartitions[1] === 1);
assert('PR mode still sticky', window.calcArmedCommand?.code === 'PR');

// 3.3 Vertical Center Mullion Removal (Column Merging):
// Window has 3 columns: [35, 80, 35], totalW = 150
// Click vertical mullion 0 (between Column 1 and Column 2)
window.removeVerticalMullion(0);
const gMerged = Store.state.rateCalc.grid;
assert('Column count reduced from 3 to 2', gMerged.cols === 2);
assert('Column 0 and Column 1 merged into width 35 + 80 = 115', gMerged.paneWidths[0] === 115);
assert('Remaining column width preserved at 35 (layout: [115, 35])', gMerged.paneWidths[1] === 35);
assert('Total Width strictly preserved at 150 cm', gMerged.totalW === 150);
assert('PR mode remains sticky after vertical column merge', window.calcArmedCommand?.code === 'PR');

// 3.4 Merge remaining vertical mullion into 1-column window
window.removeVerticalMullion(0);
assert('Column count reduced from 2 to 1', gMerged.cols === 1);
assert('Merged into single column of width 150 (layout: [150])', gMerged.paneWidths[0] === 150);
assert('Total Width strictly preserved at 150 cm', gMerged.totalW === 150);
assert('PR mode still sticky', window.calcArmedCommand?.code === 'PR');

// 3.5 Disarm PR via toggle
window.toggleCalcCommand('REMOVE_PARTITION', 'PR', 'Remove Partition / Merge Columns', '', true);
assert('PR disarmed cleanly', window.calcArmedCommand === null);

// -------------------------------------------------------------------------
// TEST SUITE 4: UI Rendering Verification (Overlays, Dividers, Visual Feedback)
// -------------------------------------------------------------------------
console.log('\n--- 4. Testing UI Wireframe Rendering & Divider Overlays ---');

Store.state.rateCalc.grid = {
    cols: 3,
    totalW: 150,
    totalH: 140,
    unit: 'cm',
    paneWidths: [35, 80, 35],
    panePartitions: [1, 0, 0],
    partitionPos: ['top', 'top', 'top'],
    partitionDir: ['horizontal', 'horizontal', 'horizontal']
};

// Render while PR is active
window.armCalcCommand('REMOVE_PARTITION', 'PR', 'Remove Partition', '', true);
const htmlPR = renderManualCalc(Store.state);

assert('Rendered HTML contains pr-active class on frame wrapper', htmlPR.includes('pr-active'));
assert('Rendered HTML contains vertical mullion target for Column 1 & 2', htmlPR.includes('id="calc-mullion-0"'));
assert('Rendered HTML contains vertical mullion target for Column 2 & 3', htmlPR.includes('id="calc-mullion-1"'));
assert('Rendered HTML contains horizontal divider target for Column 1', htmlPR.includes('id="calc-divider-0-0"'));
assert('Rendered HTML contains glowing red hover feedback style (#ef4444)', htmlPR.includes('#ef4444'));
assert('Rendered HTML contains active indicator badge [ON] on PR button', htmlPR.includes('>ON</span>'));
assert('Rendered HTML contains sticky cancel text in banner', htmlPR.includes('Stop (Space / Esc)'));

// Disarm and render normal
window.disarmCalcCommand();
const htmlNormal = renderManualCalc(Store.state);
assert('When PR inactive, pr-active class is not on wrapper', !htmlNormal.includes('class="pr-active"'));
assert('When PR inactive, banner is hidden', htmlNormal.includes('id="calc-armed-command-banner" style="display: none'));

console.log(`\n========================================`);
console.log(`TEST RESULTS: ${passed} PASSED, ${failed} FAILED`);
console.log(`========================================`);

if (failed > 0) {
    process.exit(1);
}
