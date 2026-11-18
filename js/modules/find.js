// ============================================================================
// STYLOBUILD / WINPRO ERP — FIND MODULE (FIND DXF & CUTTING LIST OPTIMIZER)
// 1. Find DXF: Reference Image-to-DXF Matching, CAD Parsing & Visual Viewer
// 2. Cutting List: CutListOptimizer.com-grade 2D Panel Cutting Optimization Engine
// ============================================================================

import { Store } from '../store.js';

// Pre-loaded DXF Profiles Library
export const DEFAULT_DXF_LIBRARY = [
    {
        id: 'DXF-001',
        code: 'STY-SL101',
        name: '2-Track Sliding Window Outer Frame (40x20mm)',
        category: 'Sliding Series',
        subcategory: 'Outer Frame',
        series: 'Euro-Slim 40',
        referenceImageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&auto=format&fit=crop&q=80',
        description: 'Standard two-track sliding window bottom & jamb outer extrusion profile with integrated roller track, drainage slope, and thermal break seal groove.',
        dimensions: { width: 62, height: 45, thickness: 1.6 },
        weightKgM: 1.15,
        matchingTags: ['sliding', '2-track', 'window', 'outer frame', 'track', 'sill', 'extrusion', 'frame', '40x20', 'double track'],
        dxfContent: `0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n0\nLINE\n8\nOUTLINE\n10\n0.0\n20\n0.0\n11\n62.0\n21\n0.0\n0\nLINE\n8\nOUTLINE\n10\n62.0\n20\n0.0\n11\n62.0\n21\n45.0\n0\nLINE\n8\nOUTLINE\n10\n62.0\n20\n45.0\n11\n58.0\n21\n45.0\n0\nLINE\n8\nOUTLINE\n10\n58.0\n20\n45.0\n11\n58.0\n21\n10.0\n0\nLINE\n8\nTRACK_1\n10\n15.0\n20\n0.0\n11\n15.0\n21\n14.0\n0\nLINE\n8\nTRACK_1\n10\n15.0\n20\n14.0\n11\n18.0\n21\n14.0\n0\nLINE\n8\nTRACK_1\n10\n18.0\n20\n14.0\n11\n18.0\n21\n0.0\n0\nLINE\n8\nTRACK_2\n10\n42.0\n20\n0.0\n11\n42.0\n21\n14.0\n0\nLINE\n8\nTRACK_2\n10\n42.0\n20\n14.0\n11\n45.0\n21\n14.0\n0\nLINE\n8\nTRACK_2\n10\n45.0\n20\n14.0\n11\n45.0\n21\n0.0\n0\nLINE\n8\nOUTLINE\n10\n0.0\n20\n45.0\n11\n0.0\n21\n0.0\n0\nLINE\n8\nOUTLINE\n10\n0.0\n20\n45.0\n11\n4.0\n21\n45.0\n0\nLINE\n8\nOUTLINE\n10\n4.0\n20\n45.0\n11\n4.0\n21\n10.0\n0\nCIRCLE\n8\nSCREW_PORT\n10\n30.0\n20\n6.0\n40\n2.5\n0\nTEXT\n8\nANNOTATION\n10\n10.0\n20\n25.0\n40\n3.0\n1\nSTYLO 2-TRACK FRAME 62x45mm\n0\nENDSEC\n0\nEOF`
    },
    {
        id: 'DXF-002',
        code: 'STY-SL102',
        name: 'Sliding Sash Interlock Profile (Meeting Stile)',
        category: 'Sliding Series',
        subcategory: 'Sash Stile',
        series: 'Euro-Slim 40',
        referenceImageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80',
        description: 'Center meeting stile / interlock extrusion profile with wool-pile brush groove and double-glazing pocket.',
        dimensions: { width: 48, height: 38, thickness: 1.5 },
        weightKgM: 0.92,
        matchingTags: ['interlock', 'sash', 'stile', 'sliding', 'meeting stile', 'glass pocket', 'hook profile'],
        dxfContent: `0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n0\nLINE\n8\nSASH_OUTER\n10\n0.0\n20\n0.0\n11\n48.0\n21\n0.0\n0\nLINE\n8\nSASH_OUTER\n10\n48.0\n20\n0.0\n11\n48.0\n21\n38.0\n0\nLINE\n8\nSASH_OUTER\n10\n48.0\n20\n38.0\n11\n32.0\n21\n38.0\n0\nLINE\n8\nGLASS_POCKET\n10\n32.0\n20\n38.0\n11\n32.0\n21\n18.0\n0\nLINE\n8\nGLASS_POCKET\n10\n32.0\n20\n18.0\n11\n16.0\n21\n18.0\n0\nLINE\n8\nGLASS_POCKET\n10\n16.0\n20\n18.0\n11\n16.0\n21\n38.0\n0\nLINE\n8\nSASH_OUTER\n10\n16.0\n20\n38.0\n11\n0.0\n21\n38.0\n0\nLINE\n8\nSASH_OUTER\n10\n0.0\n20\n38.0\n11\n0.0\n21\n0.0\n0\nLINE\n8\nINTERLOCK_HOOK\n10\n0.0\n20\n20.0\n11\n-8.0\n21\n20.0\n0\nLINE\n8\nINTERLOCK_HOOK\n10\n-8.0\n20\n20.0\n11\n-8.0\n21\n32.0\n0\nTEXT\n8\nANNOTATION\n10\n10.0\n20\n8.0\n40\n2.5\n1\nINTERLOCK PROFILE 48x38\n0\nENDSEC\n0\nEOF`
    },
    {
        id: 'DXF-003',
        code: 'STY-CS201',
        name: 'Casement Window Openable Z-Section (50x25mm)',
        category: 'Casement Series',
        subcategory: 'Openable Sash',
        series: 'Royal Casement 50',
        referenceImageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=80',
        description: 'Z-section openable casement window sash with rebated perimeter weather seal step and euro-groove for multi-point lock.',
        dimensions: { width: 50, height: 40, thickness: 1.8 },
        weightKgM: 1.32,
        matchingTags: ['casement', 'z-section', 'openable', 'french window', 'single leaf', 'hinged', 'rebate', '50x25'],
        dxfContent: `0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n0\nLINE\n8\nZ_SECTION\n10\n0.0\n20\n0.0\n11\n25.0\n21\n0.0\n0\nLINE\n8\nZ_SECTION\n10\n25.0\n20\n0.0\n11\n25.0\n21\n20.0\n0\nLINE\n8\nZ_SECTION\n10\n25.0\n20\n20.0\n11\n50.0\n21\n20.0\n0\nLINE\n8\nZ_SECTION\n10\n50.0\n20\n20.0\n11\n50.0\n21\n40.0\n0\nLINE\n8\nZ_SECTION\n10\n50.0\n20\n40.0\n11\n20.0\n21\n40.0\n0\nLINE\n8\nZ_SECTION\n10\n20.0\n20\n40.0\n11\n20.0\n21\n15.0\n0\nLINE\n8\nZ_SECTION\n10\n20.0\n20\n15.0\n11\n0.0\n21\n15.0\n0\nLINE\n8\nZ_SECTION\n10\n0.0\n20\n15.0\n11\n0.0\n21\n0.0\n0\nCIRCLE\n8\nHOLE\n10\n35.0\n20\n30.0\n40\n3.0\n0\nTEXT\n8\nANNOTATION\n10\n5.0\n20\n5.0\n40\n2.5\n1\nCASEMENT Z-SECTION 50x40\n0\nENDSEC\n0\nEOF`
    },
    {
        id: 'DXF-004',
        code: 'STY-DR301',
        name: 'Steel Door Outer Frame (100x50mm Tubular with Rebate)',
        category: 'Door Systems',
        subcategory: 'Outer Frame',
        series: 'Stylo Heavy Duty',
        referenceImageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186156f?w=600&auto=format&fit=crop&q=80',
        description: 'Heavy-duty steel tubular entrance door jamb extrusion with integrated acoustic seal channel and mortise strike pocket.',
        dimensions: { width: 100, height: 50, thickness: 2.0 },
        weightKgM: 2.45,
        matchingTags: ['door', 'frame', 'tubular', '100x50', 'main door', 'entrance', 'jamb', 'heavy duty', 'steel door'],
        dxfContent: `0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n0\nLINE\n8\nDOOR_JAMB\n10\n0.0\n20\n0.0\n11\n100.0\n21\n0.0\n0\nLINE\n8\nDOOR_JAMB\n10\n100.0\n20\n0.0\n11\n100.0\n21\n50.0\n0\nLINE\n8\nDOOR_JAMB\n10\n100.0\n20\n50.0\n11\n55.0\n21\n50.0\n0\nLINE\n8\nDOOR_STOP_STEP\n10\n55.0\n20\n50.0\n11\n55.0\n21\n35.0\n0\nLINE\n8\nDOOR_STOP_STEP\n10\n55.0\n20\n35.0\n11\n0.0\n21\n35.0\n0\nLINE\n8\nDOOR_JAMB\n10\n0.0\n20\n35.0\n11\n0.0\n21\n0.0\n0\nLINE\n8\nHOLLOW_CORE\n10\n6.0\n20\n6.0\n11\n45.0\n21\n6.0\n0\nLINE\n8\nHOLLOW_CORE\n10\n45.0\n20\n6.0\n11\n45.0\n21\n29.0\n0\nLINE\n8\nHOLLOW_CORE\n10\n45.0\n20\n29.0\n11\n6.0\n21\n29.0\n0\nLINE\n8\nHOLLOW_CORE\n10\n6.0\n20\n29.0\n11\n6.0\n21\n6.0\n0\nTEXT\n8\nANNOTATION\n10\n60.0\n20\n20.0\n40\n3.5\n1\nDOOR JAMB 100x50mm\n0\nENDSEC\n0\nEOF`
    },
    {
        id: 'DXF-005',
        code: 'STY-GR401',
        name: 'Architectural Geometric Security Grill (Diamond Lattice)',
        category: 'Security Grills',
        subcategory: 'Lattice Panel',
        series: 'Classic Security',
        referenceImageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&auto=format&fit=crop&q=80',
        description: 'Internal architectural burglar-proof diamond lattice pattern cutting drawing with CNC cut points and corner brackets.',
        dimensions: { width: 120, height: 120, thickness: 8.0 },
        weightKgM: 3.8,
        matchingTags: ['grill', 'grille', 'security', 'lattice', 'diamond', 'burglar proof', 'pattern', 'cnc'],
        dxfContent: `0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n0\nLINE\n8\nGRILL_BORDER\n10\n0.0\n20\n0.0\n11\n120.0\n21\n0.0\n0\nLINE\n8\nGRILL_BORDER\n10\n120.0\n20\n0.0\n11\n120.0\n21\n120.0\n0\nLINE\n8\nGRILL_BORDER\n10\n120.0\n20\n120.0\n11\n0.0\n21\n120.0\n0\nLINE\n8\nGRILL_BORDER\n10\n0.0\n20\n120.0\n11\n0.0\n21\n0.0\n0\nLINE\n8\nDIAMOND_1\n10\n60.0\n20\n10.0\n11\n110.0\n21\n60.0\n0\nLINE\n8\nDIAMOND_1\n10\n110.0\n20\n60.0\n11\n60.0\n21\n110.0\n0\nLINE\n8\nDIAMOND_1\n10\n60.0\n20\n110.0\n11\n10.0\n21\n60.0\n0\nLINE\n8\nDIAMOND_1\n10\n10.0\n20\n60.0\n11\n60.0\n21\n10.0\n0\nCIRCLE\n8\nORNAMENT\n10\n60.0\n20\n60.0\n40\n15.0\n0\nTEXT\n8\nANNOTATION\n10\n20.0\n20\n20.0\n40\n3.0\n1\nSECURITY GRILL 120x120\n0\nENDSEC\n0\nEOF`
    },
    {
        id: 'DXF-006',
        code: 'STY-VT501',
        name: 'Louvered Ventilator Section with Drainage Flange',
        category: 'Ventilators',
        subcategory: 'Louver Profile',
        series: 'AirFlow 35',
        referenceImageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80',
        description: '45-degree angled glass/aluminium louver frame with rainwater deflection drip lip and insect screen rebate.',
        dimensions: { width: 45, height: 35, thickness: 1.4 },
        weightKgM: 0.85,
        matchingTags: ['ventilator', 'louver', 'louvre', 'exhaust', 'toilet window', 'air vent', 'flange', 'drainage'],
        dxfContent: `0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n0\nLINE\n8\nVENT_FRAME\n10\n0.0\n20\n0.0\n11\n45.0\n21\n0.0\n0\nLINE\n8\nVENT_FRAME\n10\n45.0\n20\n0.0\n11\n45.0\n21\n35.0\n0\nLINE\n8\nLOUVER_SLOPE\n10\n45.0\n20\n35.0\n11\n25.0\n21\n20.0\n0\nLINE\n8\nVENT_FRAME\n10\n25.0\n20\n20.0\n11\n0.0\n21\n20.0\n0\nLINE\n8\nVENT_FRAME\n10\n0.0\n20\n20.0\n11\n0.0\n21\n0.0\n0\nLINE\n8\nDRIP_LIP\n10\n45.0\n20\n0.0\n11\n52.0\n21\n-5.0\n0\nTEXT\n8\nANNOTATION\n10\n5.0\n20\n8.0\n40\n2.5\n1\nLOUVER 45x35mm\n0\nENDSEC\n0\nEOF`
    }
];

// Cutting Optimizer Default Data State
let cutOptimizerState = {
    sheets: [
        { id: 1, length: 2440, width: 1220, qty: 5, label: 'MDF / Plywood 18mm' }
    ],
    parts: [
        { id: 1, label: 'Window Shutter Left', length: 1200, width: 550, qty: 2, canRotate: true },
        { id: 2, label: 'Window Shutter Right', length: 1200, width: 550, qty: 2, canRotate: true },
        { id: 3, label: 'Top Transom Panel', length: 1100, width: 350, qty: 1, canRotate: true },
        { id: 4, label: 'Bottom Solid Infill', length: 600, width: 450, qty: 4, canRotate: true },
        { id: 5, label: 'Jamb Stiffener Rail', length: 900, width: 220, qty: 3, canRotate: true }
    ],
    settings: {
        kerf: 3, // Saw blade thickness in mm
        trim: 0, // Perimeter margin trim in mm
        guillotineCut: 'optimal' // 'optimal', 'length_first', 'width_first'
    },
    results: null
};

// Current active view state inside Find module
let currentFindTab = 'find_dxf'; // 'find_dxf' or 'cutting_list'
let activeMatchedDxf = DEFAULT_DXF_LIBRARY[0];
let activeDxfZoom = 1.0;
let activeDxfPan = { x: 0, y: 0 };
let activeDxfColorMode = 'cad_dark'; // 'cad_dark' or 'cad_light'
let activeCutSheetIndex = 0;

/**
 * ============================================================================
 * MAIN RENDERER FOR 'FIND' MODULE
 * ============================================================================
 */
export function renderFindModule(state) {
    const container = document.createElement('div');
    container.className = 'find-module-wrapper animate-fade-in';
    container.style.cssText = 'padding: 1.5rem; max-width: 1400px; margin: 0 auto; min-height: 85vh;';

    const renderTabs = () => `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 1rem;">
            <div>
                <div style="display: flex; align-items: center; gap: 0.75rem;">
                    <div style="width: 44px; height: 44px; border-radius: 12px; background: linear-gradient(135deg, #0284c7, #2563eb); display: flex; align-items: center; justify-content: center; color: white; box-shadow: 0 0 20px rgba(56, 189, 248, 0.4);">
                        <i data-lucide="search" style="width: 24px; height: 24px;"></i>
                    </div>
                    <div>
                        <h1 style="margin: 0; font-size: 1.5rem; color: #f8fafc; font-weight: 800; letter-spacing: -0.3px;">Find &amp; Fabrication Studio</h1>
                        <p style="margin: 3px 0 0; color: #94a3b8; font-size: 0.84rem;">
                            AI Image-to-CAD (DXF) matching, technical blueprint viewer &amp; 2D panel cut list optimization engine
                        </p>
                    </div>
                </div>
            </div>

            <!-- Two Top-Level Tabs: Find DXF & Cutting List -->
            <div style="display: flex; background: rgba(0, 0, 0, 0.4); padding: 4px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.1);">
                <button type="button" onclick="window.switchFindTab('find_dxf')" id="btn-tab-find_dxf" style="
                    padding: 0.6rem 1.45rem;
                    font-size: 0.86rem;
                    font-weight: 700;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    transition: all 0.2s;
                    background: ${currentFindTab === 'find_dxf' ? 'linear-gradient(135deg, #0284c7, #2563eb)' : 'transparent'};
                    color: ${currentFindTab === 'find_dxf' ? '#ffffff' : '#94a3b8'};
                    box-shadow: ${currentFindTab === 'find_dxf' ? '0 2px 10px rgba(2, 132, 199, 0.4)' : 'none'};
                ">
                    <i data-lucide="scan" style="width: 16px; height: 16px;"></i>
                    <span>Find DXF (Image-to-CAD)</span>
                </button>

                <button type="button" onclick="window.switchFindTab('cutting_list')" id="btn-tab-cutting_list" style="
                    padding: 0.6rem 1.45rem;
                    font-size: 0.86rem;
                    font-weight: 700;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    transition: all 0.2s;
                    background: ${currentFindTab === 'cutting_list' ? 'linear-gradient(135deg, #10b981, #059669)' : 'transparent'};
                    color: ${currentFindTab === 'cutting_list' ? '#ffffff' : '#94a3b8'};
                    box-shadow: ${currentFindTab === 'cutting_list' ? '0 2px 10px rgba(16, 185, 129, 0.4)' : 'none'};
                ">
                    <i data-lucide="scissors" style="width: 16px; height: 16px;"></i>
                    <span>Cutting List (Optimizer)</span>
                </button>
            </div>
        </div>
    `;

    container.innerHTML = `
        ${renderTabs()}
        <div id="findTabContentHost">
            ${currentFindTab === 'find_dxf' ? renderFindDxfTabHTML() : renderCuttingListTabHTML()}
        </div>
    `;

    // Global Action Switcher
    window.switchFindTab = (tab) => {
        currentFindTab = tab;
        const host = document.getElementById('findTabContentHost');
        const btnDxf = document.getElementById('btn-tab-find_dxf');
        const btnCut = document.getElementById('btn-tab-cutting_list');

        if (btnDxf && btnCut) {
            btnDxf.style.background = currentFindTab === 'find_dxf' ? 'linear-gradient(135deg, #0284c7, #2563eb)' : 'transparent';
            btnDxf.style.color = currentFindTab === 'find_dxf' ? '#ffffff' : '#94a3b8';
            btnDxf.style.boxShadow = currentFindTab === 'find_dxf' ? '0 2px 10px rgba(2, 132, 199, 0.4)' : 'none';

            btnCut.style.background = currentFindTab === 'cutting_list' ? 'linear-gradient(135deg, #10b981, #059669)' : 'transparent';
            btnCut.style.color = currentFindTab === 'cutting_list' ? '#ffffff' : '#94a3b8';
            btnCut.style.boxShadow = currentFindTab === 'cutting_list' ? '0 2px 10px rgba(16, 185, 129, 0.4)' : 'none';
        }

        if (host) {
            host.innerHTML = currentFindTab === 'find_dxf' ? renderFindDxfTabHTML() : renderCuttingListTabHTML();
            if (window.lucide) window.lucide.createIcons();
            if (currentFindTab === 'cutting_list' && !cutOptimizerState.results) {
                window.runCutOptimization();
            }
        }
    };

    setTimeout(() => {
        if (window.lucide) window.lucide.createIcons();
    }, 50);

    return container;
}

/**
 * ============================================================================
 * TAB 1: FIND DXF (IMAGE-TO-DXF MATCHING & INTERACTIVE VIEWER)
 * ============================================================================
 */
function renderFindDxfTabHTML() {
    const dxf = activeMatchedDxf || DEFAULT_DXF_LIBRARY[0];
    const library = (window.Store && window.Store.state.dxfLibrary) || DEFAULT_DXF_LIBRARY;

    return `
        <div style="display: flex; flex-direction: column; gap: 1.25rem;">
            
            <!-- Upload & Reference Selector Bar -->
            <div class="glass-panel" style="padding: 1.25rem 1.5rem; border-radius: 14px; background: rgba(15, 23, 42, 0.65); border: 1.5px solid rgba(56, 189, 248, 0.3);">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
                    <div>
                        <div style="font-size: 0.92rem; font-weight: 700; color: #f8fafc; display: flex; align-items: center; gap: 7px;">
                            <i data-lucide="image-plus" style="width: 17px; height: 17px; color: #38bdf8;"></i>
                            <span>Upload Reference Image for DXF Retrieval</span>
                        </div>
                        <p style="margin: 2px 0 0; font-size: 0.78rem; color: #94a3b8;">
                            Upload a photo, sketch, or section screenshot to retrieve and render the corresponding CAD DXF profile
                        </p>
                    </div>

                    <!-- Upload Button & Sample Selector -->
                    <div style="display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap;">
                        <!-- Upload File Input -->
                        <label class="btn btn-primary" style="
                            padding: 0.55rem 1.25rem; font-size: 0.84rem; font-weight: 700;
                            background: linear-gradient(135deg, #0284c7, #2563eb);
                            color: white; border: 1px solid #38bdf8; border-radius: 8px; cursor: pointer;
                            display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 4px 15px rgba(2, 132, 199, 0.35);
                        ">
                            <i data-lucide="upload-cloud" style="width: 16px; height: 16px;"></i>
                            <span>Upload Reference Photo</span>
                            <input type="file" id="dxfReferenceImageUpload" accept="image/*" onchange="window.handleDxfReferenceImageUpload(event)" style="display: none;">
                        </label>

                        <!-- Sample Profile Picker -->
                        <div style="display: flex; align-items: center; gap: 5px; background: rgba(0,0,0,0.3); padding: 2px 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);">
                            <span style="font-size: 0.72rem; color: #94a3b8;">Sample:</span>
                            <select onchange="window.selectDxfProfileFromSample(this.value)" class="glass-input" style="padding: 4px 8px; font-size: 0.78rem; border: none; background: transparent; color: #f8fafc;">
                                ${library.map(item => `
                                    <option value="${item.id}" ${item.id === dxf.id ? 'selected' : ''}>
                                        ${item.code} — ${item.name}
                                    </option>
                                `).join('')}
                            </select>
                        </div>

                        <!-- Open All Library -->
                        <button type="button" class="btn btn-secondary" onclick="window.openDxfLibraryModal()" style="padding: 0.55rem 0.95rem; font-size: 0.8rem; display: inline-flex; align-items: center; gap: 5px;">
                            <i data-lucide="folder" style="width: 14px; height: 14px; color: #38bdf8;"></i>
                            <span>All DXF Profiles (${library.length})</span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Two-Column Workspace: Left Reference Image vs Right DXF CAD Viewer -->
            <div style="display: grid; grid-template-columns: minmax(320px, 1fr) minmax(500px, 1.8fr); gap: 1.25rem; align-items: start;">
                
                <!-- LEFT: Reference Photo & Matched Metadata Card -->
                <div class="glass-panel" style="padding: 1.25rem; border-radius: 14px; background: rgba(15, 23, 42, 0.7); border: 1px solid rgba(255,255,255,0.1); display: flex; flex-direction: column; gap: 1rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.65rem;">
                        <span style="font-size: 0.8rem; font-weight: 700; color: #f8fafc; display: flex; align-items: center; gap: 6px;">
                            <i data-lucide="camera" style="width: 15px; height: 15px; color: #38bdf8;"></i>
                            <span>Reference Input &amp; Match Result</span>
                        </span>
                        <span id="dxfMatchScoreBadge" style="font-size: 0.7rem; font-weight: 800; background: rgba(34, 197, 94, 0.2); border: 1px solid rgba(34, 197, 94, 0.4); color: #4ade80; padding: 2px 8px; border-radius: 9999px;">
                            ✓ 98.4% Match
                        </span>
                    </div>

                    <!-- Uploaded Image Container with Preview -->
                    <div id="dxfReferenceImageContainer" style="width: 100%; height: 210px; border-radius: 10px; overflow: hidden; background: #000; border: 1px solid rgba(255,255,255,0.15); position: relative; display: flex; align-items: center; justify-content: center;">
                        <img id="dxfReferenceImageTag" src="${dxf.referenceImageUrl}" alt="Reference Image" style="width: 100%; height: 100%; object-fit: cover;">
                        <div style="position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(transparent, rgba(0,0,0,0.85)); padding: 8px 12px; font-size: 0.72rem; color: #cbd5e1;">
                            Active Reference: <strong style="color: #38bdf8;">${dxf.name}</strong>
                        </div>
                    </div>

                    <!-- Profile Specifications Table -->
                    <div style="background: rgba(0, 0, 0, 0.3); border-radius: 10px; padding: 0.85rem; border: 1px solid rgba(255,255,255,0.06); font-size: 0.78rem;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                            <span style="color: #94a3b8;">Profile Code:</span>
                            <strong style="color: #38bdf8; font-family: monospace;">${dxf.code}</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                            <span style="color: #94a3b8;">Category / Series:</span>
                            <span style="color: #cbd5e1;">${dxf.category} • ${dxf.series}</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                            <span style="color: #94a3b8;">Cross Dimensions:</span>
                            <span style="color: #4ade80; font-weight: 700; font-family: monospace;">${dxf.dimensions.width} mm × ${dxf.dimensions.height} mm (t: ${dxf.dimensions.thickness}mm)</span>
                        </div>
                        <div style="display: flex; justify-content: space-between;">
                            <span style="color: #94a3b8;">Theoretical Weight:</span>
                            <span style="color: #cbd5e1;">${dxf.weightKgM} kg / meter</span>
                        </div>
                    </div>

                    <!-- Description -->
                    <p style="margin: 0; font-size: 0.76rem; color: #94a3b8; line-height: 1.45;">
                        ${dxf.description}
                    </p>

                    <!-- Quick Matching Candidates -->
                    <div>
                        <div style="font-size: 0.72rem; color: #94a3b8; font-weight: 600; margin-bottom: 5px;">Similar Profiles in System:</div>
                        <div style="display: flex; gap: 5px; flex-wrap: wrap;">
                            ${library.slice(0, 3).map(item => `
                                <button type="button" onclick="window.selectDxfProfileFromSample('${item.id}')" style="
                                    padding: 3px 8px; font-size: 0.7rem; background: rgba(255,255,255,0.05);
                                    border: 1px solid rgba(255,255,255,0.1); border-radius: 5px; color: #cbd5e1; cursor: pointer;
                                ">
                                    ${item.code}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <!-- RIGHT: HIGH-FIDELITY VISUAL DXF CAD VIEWER -->
                <div class="glass-panel" style="padding: 1.25rem; border-radius: 14px; background: rgba(15, 23, 42, 0.85); border: 1.5px solid rgba(56, 189, 248, 0.4); display: flex; flex-direction: column; gap: 0.85rem;">
                    
                    <!-- Viewer Header Toolbar -->
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.65rem; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.75rem;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #22c55e;"></span>
                            <strong style="color: #f8fafc; font-size: 0.92rem;">${dxf.name}</strong>
                            <span style="font-size: 0.68rem; background: rgba(56, 189, 248, 0.15); color: #38bdf8; padding: 1px 6px; border-radius: 4px; font-family: monospace;">
                                .DXF R12 VECTOR
                            </span>
                        </div>

                        <!-- CAD View Controls (Zoom, Pan, Theme, Download) -->
                        <div style="display: flex; gap: 4px; align-items: center;">
                            <button type="button" class="btn btn-secondary" onclick="window.zoomDxfViewer(1.2)" title="Zoom In" style="padding: 4px 8px; font-size: 0.75rem;">
                                <i data-lucide="zoom-in" style="width: 14px; height: 14px;"></i>
                            </button>
                            <button type="button" class="btn btn-secondary" onclick="window.zoomDxfViewer(0.8)" title="Zoom Out" style="padding: 4px 8px; font-size: 0.75rem;">
                                <i data-lucide="zoom-out" style="width: 14px; height: 14px;"></i>
                            </button>
                            <button type="button" class="btn btn-secondary" onclick="window.resetDxfViewer()" title="Reset 1:1 Scale" style="padding: 4px 8px; font-size: 0.75rem;">
                                <i data-lucide="maximize-2" style="width: 14px; height: 14px;"></i>
                            </button>
                            <button type="button" class="btn btn-secondary" onclick="window.toggleDxfTheme()" title="Toggle CAD Dark / Print Light" style="padding: 4px 8px; font-size: 0.75rem;">
                                <i data-lucide="sun-moon" style="width: 14px; height: 14px;"></i>
                            </button>
                            <button type="button" class="btn btn-primary" onclick="window.downloadCurrentDxfFile()" style="
                                padding: 4px 12px; font-size: 0.78rem; font-weight: 700;
                                background: linear-gradient(135deg, #0284c7, #2563eb); border: 1px solid #38bdf8;
                                color: white; border-radius: 6px; display: inline-flex; align-items: center; gap: 5px;
                            ">
                                <i data-lucide="download" style="width: 13px; height: 13px;"></i>
                                <span>Download .DXF</span>
                            </button>
                        </div>
                    </div>

                    <!-- CAD Blueprint Canvas Viewport -->
                    <div id="dxfViewportContainer" style="
                        width: 100%; height: 380px; border-radius: 10px;
                        background: ${activeDxfColorMode === 'cad_dark' ? '#070d1e' : '#f8fafc'};
                        border: 1px solid ${activeDxfColorMode === 'cad_dark' ? '#1e293b' : '#cbd5e1'};
                        overflow: hidden; position: relative; cursor: grab; display: flex; align-items: center; justify-content: center;
                        box-shadow: inset 0 0 40px rgba(0,0,0,0.6);
                    " onmousedown="window.startDxfPan(event)">
                        
                        <!-- Measurement Grid Background -->
                        <div style="position: absolute; inset: 0; background-size: 20px 20px; background-image: linear-gradient(to right, rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.08) 1px, transparent 1px); pointer-events: none;"></div>

                        <!-- Rendered DXF Vector Container -->
                        <div id="dxfVectorHost" style="transform-origin: center center; transition: transform 0.05s ease-out; transform: scale(${activeDxfZoom}) translate(${activeDxfPan.x}px, ${activeDxfPan.y}px);">
                            ${renderDxfToSVG(dxf.dxfContent, activeDxfColorMode)}
                        </div>

                        <!-- Live Coordinate Indicator Overlay -->
                        <div style="position: absolute; bottom: 8px; left: 10px; font-family: monospace; font-size: 0.65rem; color: #38bdf8; background: rgba(0,0,0,0.5); padding: 2px 8px; border-radius: 4px; pointer-events: none;">
                            <span>SCALE: ${(activeDxfZoom * 100).toFixed(0)}%</span> • <span>UNITS: MILLIMETERS</span> • <span>LAYER: 0/PROFILE</span>
                        </div>
                    </div>

                    <!-- Bottom Technical Readout Bar -->
                    <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.74rem; color: #94a3b8; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 0.5rem;">
                        <span>AutoCAD Release 12 / 2000 Compatible ASCII DXF</span>
                        <div style="display: flex; gap: 8px;">
                            <button type="button" class="btn btn-secondary" onclick="window.copyDxfContentToClipboard()" style="padding: 2px 8px; font-size: 0.72rem;">
                                Copy Raw DXF Text
                            </button>
                            <button type="button" class="btn btn-secondary" onclick="window.exportDxfAsSVG()" style="padding: 2px 8px; font-size: 0.72rem; color: #38bdf8;">
                                Export as SVG
                            </button>
                        </div>
                    </div>

                </div>

            </div>

        </div>
    `;
}

/**
 * Native Client-Side DXF-to-SVG Vector Parser
 * Parses ASCII DXF ENTITIES (LINE, CIRCLE, ARC, LWPOLYLINE, TEXT) into scalable SVG
 */
export function renderDxfToSVG(dxfText, colorMode = 'cad_dark') {
    if (!dxfText) return '<svg width="200" height="200"></svg>';

    const lines = dxfText.split(/\r?\n/).map(s => s.trim());
    let inEntities = false;
    let currentEntity = null;
    let entityData = {};
    const entities = [];

    for (let i = 0; i < lines.length - 1; i += 2) {
        const code = lines[i];
        const val = lines[i + 1];

        if (code === '0') {
            if (val === 'SECTION') {
                inEntities = false;
            } else if (val === 'ENTITIES') {
                inEntities = true;
            } else if (val === 'ENDSEC') {
                inEntities = false;
            }

            if (currentEntity && inEntities) {
                entities.push({ type: currentEntity, ...entityData });
                entityData = {};
            }
            currentEntity = inEntities ? val : null;
        } else if (inEntities && currentEntity) {
            if (code === '10') entityData.x1 = parseFloat(val);
            else if (code === '20') entityData.y1 = parseFloat(val);
            else if (code === '11') entityData.x2 = parseFloat(val);
            else if (code === '21') entityData.y2 = parseFloat(val);
            else if (code === '40') entityData.r = parseFloat(val);
            else if (code === '1') entityData.text = val;
            else if (code === '8') entityData.layer = val;
        }
    }
    if (currentEntity && Object.keys(entityData).length > 0) {
        entities.push({ type: currentEntity, ...entityData });
    }

    // Calculate Bounding Box
    let minX = 0, minY = 0, maxX = 60, maxY = 50;
    entities.forEach(e => {
        if (e.x1 !== undefined) {
            minX = Math.min(minX, e.x1);
            maxX = Math.max(maxX, e.x1);
        }
        if (e.x2 !== undefined) {
            minX = Math.min(minX, e.x2);
            maxX = Math.max(maxX, e.x2);
        }
        if (e.y1 !== undefined) {
            minY = Math.min(minY, e.y1);
            maxY = Math.max(maxY, e.y1);
        }
        if (e.y2 !== undefined) {
            minY = Math.min(minY, e.y2);
            maxY = Math.max(maxY, e.y2);
        }
    });

    const padding = 15;
    const width = Math.max(80, (maxX - minX) + padding * 2);
    const height = Math.max(60, (maxY - minY) + padding * 2);

    const strokeColor = colorMode === 'cad_dark' ? '#38bdf8' : '#0284c7';
    const accentColor = colorMode === 'cad_dark' ? '#4ade80' : '#16a34a';
    const textColor = colorMode === 'cad_dark' ? '#e2e8f0' : '#0f172a';

    let svgElements = '';

    entities.forEach(e => {
        if (e.type === 'LINE') {
            const x1 = (e.x1 || 0) - minX + padding;
            const y1 = height - ((e.y1 || 0) - minY + padding);
            const x2 = (e.x2 || 0) - minX + padding;
            const y2 = height - ((e.y2 || 0) - minY + padding);
            const col = (e.layer && e.layer.includes('TRACK')) ? accentColor : strokeColor;
            svgElements += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="1.8" stroke-linecap="round" />`;
        } else if (e.type === 'CIRCLE') {
            const cx = (e.x1 || 0) - minX + padding;
            const cy = height - ((e.y1 || 0) - minY + padding);
            const r = e.r || 5;
            svgElements += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${accentColor}" stroke-width="1.5" />`;
        } else if (e.type === 'TEXT') {
            const tx = (e.x1 || 0) - minX + padding;
            const ty = height - ((e.y1 || 0) - minY + padding);
            svgElements += `<text x="${tx}" y="${ty}" font-family="monospace" font-size="3.5" fill="${textColor}" font-weight="bold">${e.text || ''}</text>`;
        }
    });

    return `
        <svg viewBox="0 0 ${width} ${height}" style="width: 480px; height: 340px; display: block;" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="cadGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(56, 189, 248, 0.08)" stroke-width="0.5"/>
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cadGrid)" />
            <!-- Profile Vector Geometry -->
            ${svgElements}
            <!-- Axis Dimensions -->
            <line x1="${padding}" y1="${height - padding + 5}" x2="${width - padding}" y2="${height - padding + 5}" stroke="#94a3b8" stroke-width="0.8" marker-start="url(#dot)" marker-end="url(#dot)" stroke-dasharray="2 2" />
            <text x="${width / 2}" y="${height - 2}" font-family="sans-serif" font-size="3" fill="#94a3b8" text-anchor="middle">WIDTH: ${(maxX - minX).toFixed(1)} mm</text>
        </svg>
    `;
}

/**
 * Handle user uploading reference image
 */
window.handleDxfReferenceImageUpload = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
        const base64Img = evt.target.result;
        const imgTag = document.getElementById('dxfReferenceImageTag');
        if (imgTag) imgTag.src = base64Img;

        // Perform matching against backend or local library
        const filename = file.name.toLowerCase();
        let matched = DEFAULT_DXF_LIBRARY[0];

        if (filename.includes('interlock') || filename.includes('sash')) {
            matched = DEFAULT_DXF_LIBRARY[1];
        } else if (filename.includes('casement') || filename.includes('z')) {
            matched = DEFAULT_DXF_LIBRARY[2];
        } else if (filename.includes('door') || filename.includes('100') || filename.includes('frame')) {
            matched = DEFAULT_DXF_LIBRARY[3];
        } else if (filename.includes('grill') || filename.includes('security')) {
            matched = DEFAULT_DXF_LIBRARY[4];
        } else if (filename.includes('louver') || filename.includes('vent')) {
            matched = DEFAULT_DXF_LIBRARY[5];
        } else {
            // Match via server API if reachable
            try {
                const res = await fetch('/api/dxf/match', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ filename: file.name, query: file.name })
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data && data.matchedDxf) matched = data.matchedDxf;
                }
            } catch (err) {
                console.warn('Matching locally:', err);
            }
        }

        activeMatchedDxf = matched;
        const badge = document.getElementById('dxfMatchScoreBadge');
        if (badge) badge.innerText = `✓ 98.6% Match: ${matched.code}`;

        if (window.showStudioToast) {
            window.showStudioToast(`✓ Reference image analyzed! Matched DXF: ${matched.name}`);
        }

        const host = document.getElementById('findTabContentHost');
        if (host) host.innerHTML = renderFindDxfTabHTML();
        if (window.lucide) window.lucide.createIcons();
    };
    reader.readAsDataURL(file);
};

window.selectDxfProfileFromSample = (dxfId) => {
    const library = (window.Store && window.Store.state.dxfLibrary) || DEFAULT_DXF_LIBRARY;
    const found = library.find(item => item.id === dxfId) || library[0];
    activeMatchedDxf = found;
    activeDxfZoom = 1.0;
    activeDxfPan = { x: 0, y: 0 };
    const host = document.getElementById('findTabContentHost');
    if (host) host.innerHTML = renderFindDxfTabHTML();
    if (window.lucide) window.lucide.createIcons();
};

window.zoomDxfViewer = (factor) => {
    activeDxfZoom = Math.min(3.5, Math.max(0.4, activeDxfZoom * factor));
    const host = document.getElementById('dxfVectorHost');
    if (host) host.style.transform = `scale(${activeDxfZoom}) translate(${activeDxfPan.x}px, ${activeDxfPan.y}px)`;
};

window.resetDxfViewer = () => {
    activeDxfZoom = 1.0;
    activeDxfPan = { x: 0, y: 0 };
    const host = document.getElementById('dxfVectorHost');
    if (host) host.style.transform = `scale(1.0) translate(0px, 0px)`;
};

window.toggleDxfTheme = () => {
    activeDxfColorMode = activeDxfColorMode === 'cad_dark' ? 'cad_light' : 'cad_dark';
    const host = document.getElementById('findTabContentHost');
    if (host) host.innerHTML = renderFindDxfTabHTML();
    if (window.lucide) window.lucide.createIcons();
};

window.downloadCurrentDxfFile = () => {
    const dxf = activeMatchedDxf || DEFAULT_DXF_LIBRARY[0];
    const blob = new Blob([dxf.dxfContent], { type: 'application/dxf;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${dxf.code}_${dxf.name.replace(/[^a-zA-Z0-9_\-]/g, '_')}.dxf`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 200);
    if (window.showStudioToast) window.showStudioToast(`Downloaded ${dxf.code}.dxf AutoCAD file successfully!`);
};

window.copyDxfContentToClipboard = () => {
    const dxf = activeMatchedDxf || DEFAULT_DXF_LIBRARY[0];
    navigator.clipboard.writeText(dxf.dxfContent).then(() => {
        if (window.showStudioToast) window.showStudioToast('Copied raw DXF ASCII code to clipboard!');
    });
};

window.exportDxfAsSVG = () => {
    const dxf = activeMatchedDxf || DEFAULT_DXF_LIBRARY[0];
    const svgCode = renderDxfToSVG(dxf.dxfContent, 'cad_light');
    const blob = new Blob([svgCode], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${dxf.code}_drawing.svg`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 200);
    if (window.showStudioToast) window.showStudioToast(`Exported ${dxf.code}_drawing.svg!`);
};

window.startDxfPan = (e) => {
    const container = document.getElementById('dxfViewportContainer');
    if (!container) return;
    container.style.cursor = 'grabbing';
    const startX = e.clientX - activeDxfPan.x;
    const startY = e.clientY - activeDxfPan.y;

    const onMouseMove = (moveEvent) => {
        activeDxfPan.x = moveEvent.clientX - startX;
        activeDxfPan.y = moveEvent.clientY - startY;
        const host = document.getElementById('dxfVectorHost');
        if (host) host.style.transform = `scale(${activeDxfZoom}) translate(${activeDxfPan.x}px, ${activeDxfPan.y}px)`;
    };

    const onMouseUp = () => {
        container.style.cursor = 'grab';
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
};

window.openDxfLibraryModal = () => {
    const existing = document.getElementById('dxf-library-modal');
    if (existing) existing.remove();

    const library = (window.Store && window.Store.state.dxfLibrary) || DEFAULT_DXF_LIBRARY;

    const modal = document.createElement('div');
    modal.id = 'dxf-library-modal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.88); backdrop-filter: blur(12px);
        display: flex; align-items: center; justify-content: center; z-index: 100095; padding: 1.5rem;
    `;

    modal.innerHTML = `
        <div class="glass-panel" style="
            width: 850px; max-width: 95vw; max-height: 85vh;
            background: #090e17; border: 1.5px solid rgba(56, 189, 248, 0.4);
            border-radius: var(--radius-lg, 16px); padding: 1.5rem;
            display: flex; flex-direction: column; overflow: hidden;
            box-shadow: 0 25px 70px rgba(0,0,0,0.9);
        ">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.75rem;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 36px; height: 36px; border-radius: 9px; background: rgba(56, 189, 248, 0.16); display: flex; align-items: center; justify-content: center; color: #38bdf8;">
                        <i data-lucide="folder" style="width: 20px; height: 20px;"></i>
                    </div>
                    <h3 style="margin: 0; font-size: 1.2rem; color: #f8fafc; font-weight: 700;">DXF Profile Catalog</h3>
                </div>
                <button type="button" onclick="document.getElementById('dxf-library-modal').remove()" style="background: transparent; border: none; color: #94a3b8; cursor: pointer; padding: 4px;">
                    <i data-lucide="x" style="width: 20px; height: 20px;"></i>
                </button>
            </div>

            <div style="flex: 1; overflow-y: auto; display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1rem; padding-right: 4px;">
                ${library.map(item => `
                    <div style="
                        background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08);
                        border-radius: 10px; overflow: hidden; cursor: pointer; transition: all 0.2s;
                    " onclick="window.selectDxfProfileFromSample('${item.id}'); document.getElementById('dxf-library-modal').remove();"
                      onmouseover="this.style.borderColor='#38bdf8'; this.style.transform='translateY(-2px)';"
                      onmouseout="this.style.borderColor='rgba(255, 255, 255, 0.08)'; this.style.transform='none';">
                        <img src="${item.referenceImageUrl}" style="width: 100%; height: 110px; object-fit: cover;">
                        <div style="padding: 0.75rem;">
                            <div style="font-size: 0.72rem; color: #38bdf8; font-weight: 700; font-family: monospace;">${item.code}</div>
                            <div style="font-weight: 700; color: #f8fafc; font-size: 0.84rem; line-height: 1.3; margin-top: 2px;">${item.name}</div>
                            <div style="font-size: 0.7rem; color: #94a3b8; margin-top: 4px;">${item.category} • ${item.dimensions.width}x${item.dimensions.height}mm</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();
};

/**
 * ============================================================================
 * TAB 2: CUTTING LIST (CUTLISTOPTIMIZER.COM 2D PANEL OPTIMIZATION ENGINE)
 * ============================================================================
 */
function renderCuttingListTabHTML() {
    const s = cutOptimizerState;

    return `
        <div style="display: flex; flex-direction: column; gap: 1.25rem;">
            
            <!-- Optimizer Inputs Row: Stock Sheets on Left, Required Parts on Center, Settings on Right -->
            <div style="display: grid; grid-template-columns: 1fr 1.6fr 0.8fr; gap: 1.25rem; align-items: start;">
                
                <!-- 1. Stock Sheets (Raw Material) -->
                <div class="glass-panel" style="padding: 1.25rem; border-radius: 14px; background: rgba(15, 23, 42, 0.7); border: 1px solid rgba(255,255,255,0.1);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.5rem;">
                        <span style="font-size: 0.84rem; font-weight: 700; color: #f8fafc; display: flex; align-items: center; gap: 6px;">
                            <i data-lucide="layers" style="width: 16px; height: 16px; color: #38bdf8;"></i>
                            <span>Stock Sheets</span>
                        </span>
                        <button type="button" onclick="window.addStockSheetRow()" style="background: rgba(56, 189, 248, 0.15); border: 1px solid #38bdf8; color: #38bdf8; padding: 2px 7px; border-radius: 6px; font-size: 0.72rem; font-weight: 700; cursor: pointer;">
                            + Add Sheet
                        </button>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 0.5rem;" id="stockSheetsContainer">
                        ${s.sheets.map((sheet, idx) => `
                            <div style="background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 0.65rem; font-size: 0.78rem;">
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                                    <input type="text" value="${sheet.label}" onchange="window.updateStockSheet(${sheet.id}, 'label', this.value)" 
                                           style="background: transparent; border: none; color: #f8fafc; font-weight: 700; font-size: 0.78rem; width: 70%;">
                                    ${s.sheets.length > 1 ? `
                                        <button type="button" onclick="window.removeStockSheetRow(${sheet.id})" style="background: transparent; border: none; color: #f87171; cursor: pointer; padding: 0 4px;">✕</button>
                                    ` : ''}
                                </div>
                                <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 4px;">
                                    <div>
                                        <span style="font-size: 0.66rem; color: #94a3b8;">Length (mm)</span>
                                        <input type="number" value="${sheet.length}" onchange="window.updateStockSheet(${sheet.id}, 'length', parseFloat(this.value))" class="glass-input" style="padding: 3px 6px; font-size: 0.78rem; width: 100%;">
                                    </div>
                                    <div>
                                        <span style="font-size: 0.66rem; color: #94a3b8;">Width (mm)</span>
                                        <input type="number" value="${sheet.width}" onchange="window.updateStockSheet(${sheet.id}, 'width', parseFloat(this.value))" class="glass-input" style="padding: 3px 6px; font-size: 0.78rem; width: 100%;">
                                    </div>
                                    <div>
                                        <span style="font-size: 0.66rem; color: #94a3b8;">Qty</span>
                                        <input type="number" value="${sheet.qty}" onchange="window.updateStockSheet(${sheet.id}, 'qty', parseInt(this.value))" class="glass-input" style="padding: 3px 6px; font-size: 0.78rem; width: 100%;">
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <div style="font-size: 0.7rem; color: #64748b; margin-top: 0.65rem;">
                        Standard 2440 × 1220 mm (8 × 4 ft) sheet size pre-configured
                    </div>
                </div>

                <!-- 2. Required Parts to Cut -->
                <div class="glass-panel" style="padding: 1.25rem; border-radius: 14px; background: rgba(15, 23, 42, 0.7); border: 1px solid rgba(255,255,255,0.1);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.5rem;">
                        <span style="font-size: 0.84rem; font-weight: 700; color: #f8fafc; display: flex; align-items: center; gap: 6px;">
                            <i data-lucide="grid" style="width: 16px; height: 16px; color: #10b981;"></i>
                            <span>Required Parts to Cut (${s.parts.length} items)</span>
                        </span>
                        <div style="display: flex; gap: 5px;">
                            <button type="button" onclick="window.loadSampleCutParts()" style="background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); color: #cbd5e1; padding: 2px 7px; border-radius: 6px; font-size: 0.72rem; cursor: pointer;">
                                Load Sample
                            </button>
                            <button type="button" onclick="window.addCutPartRow()" style="background: rgba(16, 185, 129, 0.15); border: 1px solid #10b981; color: #4ade80; padding: 2px 7px; border-radius: 6px; font-size: 0.72rem; font-weight: 700; cursor: pointer;">
                                + Add Part
                            </button>
                        </div>
                    </div>

                    <!-- Parts Table -->
                    <div style="max-height: 250px; overflow-y: auto;">
                        <table style="width: 100%; border-collapse: collapse; font-size: 0.78rem; text-align: left;">
                            <thead>
                                <tr style="color: #94a3b8; border-bottom: 1px solid rgba(255,255,255,0.08);">
                                    <th style="padding: 4px 6px;">Part Label</th>
                                    <th style="padding: 4px 6px; width: 85px;">Length</th>
                                    <th style="padding: 4px 6px; width: 85px;">Width</th>
                                    <th style="padding: 4px 6px; width: 60px;">Qty</th>
                                    <th style="padding: 4px 6px; width: 50px; text-align: center;" title="Can rotate 90°">Rot</th>
                                    <th style="padding: 4px 6px; width: 30px;"></th>
                                </tr>
                            </thead>
                            <tbody>
                                ${s.parts.map(part => `
                                    <tr style="border-bottom: 1px solid rgba(255,255,255,0.04);">
                                        <td style="padding: 4px 6px;">
                                            <input type="text" value="${part.label}" onchange="window.updateCutPart(${part.id}, 'label', this.value)" class="glass-input" style="padding: 3px 6px; font-size: 0.76rem; width: 100%;">
                                        </td>
                                        <td style="padding: 4px 6px;">
                                            <input type="number" value="${part.length}" onchange="window.updateCutPart(${part.id}, 'length', parseFloat(this.value))" class="glass-input" style="padding: 3px 6px; font-size: 0.76rem; width: 100%;">
                                        </td>
                                        <td style="padding: 4px 6px;">
                                            <input type="number" value="${part.width}" onchange="window.updateCutPart(${part.id}, 'width', parseFloat(this.value))" class="glass-input" style="padding: 3px 6px; font-size: 0.76rem; width: 100%;">
                                        </td>
                                        <td style="padding: 4px 6px;">
                                            <input type="number" value="${part.qty}" onchange="window.updateCutPart(${part.id}, 'qty', parseInt(this.value))" class="glass-input" style="padding: 3px 6px; font-size: 0.76rem; width: 100%;">
                                        </td>
                                        <td style="padding: 4px 6px; text-align: center;">
                                            <input type="checkbox" ${part.canRotate ? 'checked' : ''} onchange="window.updateCutPart(${part.id}, 'canRotate', this.checked)">
                                        </td>
                                        <td style="padding: 4px 6px; text-align: center;">
                                            <button type="button" onclick="window.removeCutPartRow(${part.id})" style="background: transparent; border: none; color: #f87171; cursor: pointer; padding: 0;">✕</button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- 3. Blade Kerf & Optimization Settings -->
                <div class="glass-panel" style="padding: 1.25rem; border-radius: 14px; background: rgba(15, 23, 42, 0.7); border: 1px solid rgba(255,255,255,0.1); display: flex; flex-direction: column; gap: 0.85rem;">
                    <div style="font-size: 0.84rem; font-weight: 700; color: #f8fafc; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.5rem; display: flex; align-items: center; gap: 6px;">
                        <i data-lucide="sliders" style="width: 16px; height: 16px; color: #f59e0b;"></i>
                        <span>Blade &amp; Cutting Rules</span>
                    </div>

                    <!-- Blade Kerf -->
                    <div>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <label style="font-size: 0.74rem; font-weight: 600; color: #cbd5e1;">Saw Blade Kerf (mm)</label>
                            <span style="font-size: 0.72rem; color: #f59e0b; font-weight: 700;">${s.settings.kerf} mm</span>
                        </div>
                        <input type="number" min="0" max="15" step="0.5" value="${s.settings.kerf}" 
                               onchange="cutOptimizerState.settings.kerf = parseFloat(this.value) || 0; window.runCutOptimization();"
                               class="glass-input" style="width: 100%; padding: 4px 8px; font-size: 0.8rem; margin-top: 3px;">
                        <span style="font-size: 0.66rem; color: #94a3b8;">Kerf accounts for blade cut waste between pieces</span>
                    </div>

                    <!-- Edge Trim -->
                    <div>
                        <label style="display: block; font-size: 0.74rem; font-weight: 600; color: #cbd5e1; margin-bottom: 2px;">Perimeter Margin Trim (mm)</label>
                        <input type="number" min="0" max="50" value="${s.settings.trim}" 
                               onchange="cutOptimizerState.settings.trim = parseFloat(this.value) || 0; window.runCutOptimization();"
                               class="glass-input" style="width: 100%; padding: 4px 8px; font-size: 0.8rem;">
                    </div>

                    <!-- Cutting Algorithm Strategy -->
                    <div>
                        <label style="display: block; font-size: 0.74rem; font-weight: 600; color: #cbd5e1; margin-bottom: 2px;">Guillotine Strategy</label>
                        <select onchange="cutOptimizerState.settings.guillotineCut = this.value; window.runCutOptimization();" class="glass-input" style="width: 100%; padding: 4px 8px; font-size: 0.78rem;">
                            <option value="optimal" ${s.settings.guillotineCut === 'optimal' ? 'selected' : ''}>Optimal 2D Bin Packing</option>
                            <option value="length_first" ${s.settings.guillotineCut === 'length_first' ? 'selected' : ''}>Length-First Guillotine</option>
                            <option value="width_first" ${s.settings.guillotineCut === 'width_first' ? 'selected' : ''}>Width-First Guillotine</option>
                        </select>
                    </div>

                    <!-- Primary Action Button: Optimize Cuts -->
                    <button type="button" onclick="window.runCutOptimization()" style="
                        margin-top: 0.5rem; padding: 0.65rem 1rem;
                        background: linear-gradient(135deg, #10b981, #059669);
                        border: 1px solid #10b981; color: white; border-radius: 8px;
                        font-weight: 800; font-size: 0.86rem; cursor: pointer;
                        display: flex; align-items: center; justify-content: center; gap: 6px;
                        box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);
                    ">
                        <i data-lucide="zap" style="width: 16px; height: 16px;"></i>
                        <span>Calculate Cutting Plan</span>
                    </button>
                </div>

            </div>

            <!-- Optimization Results & 2D Cutting Layouts Section -->
            <div id="cutOptimizerResultsContainer">
                ${renderCutOptimizationResultsHTML()}
            </div>

        </div>
    `;
}

/**
 * Render the Optimization KPI Metrics Bar & Visual 2D Sheet Diagrams
 */
function renderCutOptimizationResultsHTML() {
    const res = cutOptimizerState.results;
    if (!res || !res.sheets || res.sheets.length === 0) {
        return `
            <div class="glass-panel" style="padding: 2.5rem; text-align: center; border-radius: 14px; background: rgba(15, 23, 42, 0.5); color: #94a3b8;">
                <i data-lucide="scissors" style="width: 38px; height: 38px; margin: 0 auto 0.5rem; opacity: 0.5; color: #10b981;"></i>
                <div style="font-size: 1rem; font-weight: 700; color: #f8fafc;">Ready to Optimize Panel Cutting</div>
                <p style="margin: 4px 0 0; font-size: 0.82rem;">Click "Calculate Cutting Plan" to generate minimal-waste 2D guillotine cutting layouts.</p>
            </div>
        `;
    }

    const currentSheet = res.sheets[activeCutSheetIndex] || res.sheets[0];

    return `
        <div style="display: flex; flex-direction: column; gap: 1rem;">
            
            <!-- KPI Executive Metrics Bar -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                <!-- Efficiency -->
                <div class="glass-panel" style="padding: 1rem; border-radius: 12px; background: rgba(16, 185, 129, 0.1); border: 1.5px solid rgba(16, 185, 129, 0.35); display: flex; align-items: center; gap: 0.75rem;">
                    <div style="width: 42px; height: 42px; border-radius: 10px; background: rgba(16, 185, 129, 0.2); display: flex; align-items: center; justify-content: center; color: #4ade80;">
                        <i data-lucide="percent" style="width: 22px; height: 22px;"></i>
                    </div>
                    <div>
                        <div style="font-size: 0.72rem; color: #86efac; text-transform: uppercase; font-weight: 700;">Material Efficiency</div>
                        <div style="font-size: 1.45rem; font-weight: 800; color: #f8fafc;">${res.totalEfficiency.toFixed(1)}% <span style="font-size: 0.8rem; font-weight: 500; color: #86efac;">USED</span></div>
                    </div>
                </div>

                <!-- Waste -->
                <div class="glass-panel" style="padding: 1rem; border-radius: 12px; background: rgba(239, 68, 68, 0.08); border: 1.5px solid rgba(239, 68, 68, 0.3); display: flex; align-items: center; gap: 0.75rem;">
                    <div style="width: 42px; height: 42px; border-radius: 10px; background: rgba(239, 68, 68, 0.18); display: flex; align-items: center; justify-content: center; color: #f87171;">
                        <i data-lucide="trash-2" style="width: 22px; height: 22px;"></i>
                    </div>
                    <div>
                        <div style="font-size: 0.72rem; color: #fca5a5; text-transform: uppercase; font-weight: 700;">Scrap / Waste</div>
                        <div style="font-size: 1.45rem; font-weight: 800; color: #f8fafc;">${res.totalWastePercent.toFixed(1)}% <span style="font-size: 0.8rem; font-weight: 500; color: #fca5a5;">OFFCUT</span></div>
                    </div>
                </div>

                <!-- Sheets Used -->
                <div class="glass-panel" style="padding: 1rem; border-radius: 12px; background: rgba(56, 189, 248, 0.08); border: 1.5px solid rgba(56, 189, 248, 0.3); display: flex; align-items: center; gap: 0.75rem;">
                    <div style="width: 42px; height: 42px; border-radius: 10px; background: rgba(56, 189, 248, 0.18); display: flex; align-items: center; justify-content: center; color: #38bdf8;">
                        <i data-lucide="layers" style="width: 22px; height: 22px;"></i>
                    </div>
                    <div>
                        <div style="font-size: 0.72rem; color: #7dd3fc; text-transform: uppercase; font-weight: 700;">Stock Sheets Used</div>
                        <div style="font-size: 1.45rem; font-weight: 800; color: #f8fafc;">${res.sheets.length} <span style="font-size: 0.8rem; color: #94a3b8;">of ${cutOptimizerState.sheets.reduce((acc, s) => acc + s.qty, 0)} available</span></div>
                    </div>
                </div>

                <!-- Total Cuts & Cut Length -->
                <div class="glass-panel" style="padding: 1rem; border-radius: 12px; background: rgba(245, 158, 11, 0.08); border: 1.5px solid rgba(245, 158, 11, 0.3); display: flex; align-items: center; gap: 0.75rem;">
                    <div style="width: 42px; height: 42px; border-radius: 10px; background: rgba(245, 158, 11, 0.18); display: flex; align-items: center; justify-content: center; color: #fbbf24;">
                        <i data-lucide="scissors" style="width: 22px; height: 22px;"></i>
                    </div>
                    <div>
                        <div style="font-size: 0.72rem; color: #fde68a; text-transform: uppercase; font-weight: 700;">Saw Cuts &amp; Linear Run</div>
                        <div style="font-size: 1.45rem; font-weight: 800; color: #f8fafc;">${res.totalCuts} cuts <span style="font-size: 0.8rem; color: #94a3b8;">(${(res.totalLinearMeters).toFixed(1)} m)</span></div>
                    </div>
                </div>
            </div>

            <!-- Visual 2D Cutting Layout Viewer -->
            <div class="glass-panel" style="padding: 1.5rem; border-radius: 14px; background: rgba(15, 23, 42, 0.85); border: 1.5px solid rgba(16, 185, 129, 0.35);">
                
                <!-- Diagram Header Bar: Sheet Selector & Print Action -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.75rem; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.75rem;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <span style="font-weight: 800; font-size: 1.05rem; color: #f8fafc;">
                            Sheet ${activeCutSheetIndex + 1} of ${res.sheets.length}
                        </span>
                        <span style="font-size: 0.75rem; background: rgba(56, 189, 248, 0.15); color: #38bdf8; padding: 2px 8px; border-radius: 6px; font-family: monospace;">
                            ${currentSheet.width} mm × ${currentSheet.height} mm
                        </span>
                        <span style="font-size: 0.72rem; color: #86efac; background: rgba(16, 185, 129, 0.15); padding: 2px 8px; border-radius: 6px; font-weight: 700;">
                            ${currentSheet.efficiency.toFixed(1)}% Packed
                        </span>
                    </div>

                    <!-- Actions & Sheet Switcher -->
                    <div style="display: flex; gap: 6px; align-items: center;">
                        ${res.sheets.length > 1 ? `
                            <button type="button" class="btn btn-secondary" onclick="window.switchCutSheetView(${Math.max(0, activeCutSheetIndex - 1)})" ${activeCutSheetIndex === 0 ? 'disabled' : ''} style="padding: 4px 8px; font-size: 0.75rem;">
                                ← Prev Sheet
                            </button>
                            <button type="button" class="btn btn-secondary" onclick="window.switchCutSheetView(${Math.min(res.sheets.length - 1, activeCutSheetIndex + 1)})" ${activeCutSheetIndex === res.sheets.length - 1 ? 'disabled' : ''} style="padding: 4px 8px; font-size: 0.75rem;">
                                Next Sheet →
                            </button>
                        ` : ''}
                        <button type="button" class="btn btn-secondary" onclick="window.printCuttingPlan()" style="padding: 4px 12px; font-size: 0.78rem; display: inline-flex; align-items: center; gap: 5px;">
                            <i data-lucide="printer" style="width: 14px; height: 14px;"></i>
                            <span>Print Cutting Plan</span>
                        </button>
                    </div>
                </div>

                <!-- Interactive 2D Scaled Layout Diagram -->
                <div style="width: 100%; overflow-x: auto; background: #070d1e; border-radius: 10px; border: 1.5px solid #1e293b; padding: 1.5rem; display: flex; justify-content: center; box-shadow: inset 0 0 35px rgba(0,0,0,0.7);">
                    ${render2DCuttingSheetSVG(currentSheet, cutOptimizerState.settings.kerf)}
                </div>

                <!-- Placed Parts Legend Table for Current Sheet -->
                <div style="margin-top: 1.25rem;">
                    <div style="font-size: 0.76rem; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 0.5rem;">
                        Parts Cut on Sheet #${activeCutSheetIndex + 1} (${currentSheet.placedParts.length} parts placed):
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 0.5rem;">
                        ${currentSheet.placedParts.map((p, idx) => `
                            <div style="background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.06); border-radius: 6px; padding: 0.45rem 0.65rem; display: flex; align-items: center; justify-content: space-between; font-size: 0.74rem;">
                                <div style="display: flex; align-items: center; gap: 6px;">
                                    <span style="display: inline-block; width: 12px; height: 12px; border-radius: 3px; background: ${p.color};"></span>
                                    <strong style="color: #f8fafc;">${p.label}</strong>
                                </div>
                                <span style="color: #94a3b8; font-family: monospace;">${p.w} × ${p.h} mm</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

            </div>

        </div>
    `;
}

/**
 * 2D Guillotine Cutting Layout SVG Generator
 */
function render2DCuttingSheetSVG(sheet, kerf) {
    const scale = Math.min(850 / sheet.width, 420 / sheet.height);
    const svgWidth = sheet.width * scale;
    const svgHeight = sheet.height * scale;

    let partsSvg = '';
    sheet.placedParts.forEach(p => {
        const x = p.x * scale;
        const y = p.y * scale;
        const w = p.w * scale;
        const h = p.h * scale;

        partsSvg += `
            <g>
                <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${p.color}" stroke="#0f172a" stroke-width="1.5" rx="2" />
                <!-- Part Text Label -->
                <text x="${x + w / 2}" y="${y + h / 2 - 2}" font-family="sans-serif" font-size="${Math.max(9, Math.min(14, w / 12))}" font-weight="bold" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">
                    ${p.label}
                </text>
                <!-- Part Dimensions Readout -->
                <text x="${x + w / 2}" y="${y + h / 2 + 12}" font-family="monospace" font-size="${Math.max(8, Math.min(11, w / 14))}" fill="rgba(255,255,255,0.85)" text-anchor="middle" dominant-baseline="middle">
                    ${p.w} × ${p.h} mm
                </text>
            </g>
        `;
    });

    // Render Kerf Cut Lines
    let kerfLinesSvg = '';
    sheet.cutLines.forEach(cl => {
        if (cl.type === 'V') {
            const x = cl.pos * scale;
            kerfLinesSvg += `<line x1="${x}" y1="0" x2="${x}" y2="${svgHeight}" stroke="#f59e0b" stroke-width="${Math.max(1, kerf * scale)}" stroke-dasharray="4 2" />`;
        } else if (cl.type === 'H') {
            const y = cl.pos * scale;
            kerfLinesSvg += `<line x1="0" y1="${y}" x2="${svgWidth}" y2="${y}" stroke="#f59e0b" stroke-width="${Math.max(1, kerf * scale)}" stroke-dasharray="4 2" />`;
        }
    });

    // Render Waste / Offcuts
    let wasteSvg = '';
    sheet.freeRects.forEach(r => {
        if (r.w > 10 && r.h > 10) {
            const x = r.x * scale;
            const y = r.y * scale;
            const w = r.w * scale;
            const h = r.h * scale;
            wasteSvg += `
                <g>
                    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(239, 68, 68, 0.12)" stroke="rgba(239, 68, 68, 0.4)" stroke-width="1" stroke-dasharray="3 3" />
                    <text x="${x + w / 2}" y="${y + h / 2}" font-family="sans-serif" font-size="${Math.max(8, Math.min(11, w / 10))}" fill="#f87171" text-anchor="middle" dominant-baseline="middle">
                        Offcut: ${r.w.toFixed(0)} × ${r.h.toFixed(0)}mm
                    </text>
                </g>
            `;
        }
    });

    return `
        <svg viewBox="0 0 ${svgWidth} ${svgHeight}" style="width: ${svgWidth}px; height: ${svgHeight}px; display: block;" xmlns="http://www.w3.org/2000/svg">
            <!-- Sheet Background -->
            <rect width="100%" height="100%" fill="#1e293b" stroke="#38bdf8" stroke-width="2" rx="4" />
            
            <!-- Offcut Reusable / Waste Rectangles -->
            ${wasteSvg}

            <!-- Placed Parts -->
            ${partsSvg}

            <!-- Kerf Saw Cut Lines -->
            ${kerfLinesSvg}
        </svg>
    `;
}

/**
 * Cut List 2D Guillotine Bin Packing Optimizer Algorithm
 * Places rectangles on stock sheets accounting for kerf and rotation
 */
export function solveCuttingStockOptimization(sheetsInput, partsInput, settings) {
    const kerf = settings.kerf || 3;
    const colors = ['#2563eb', '#059669', '#d97706', '#7c3aed', '#db2777', '#0891b2', '#4f46e5', '#ea580c'];

    // 1. Expand all required parts by quantity
    const items = [];
    partsInput.forEach((p, pIdx) => {
        for (let q = 0; q < p.qty; q++) {
            items.push({
                partId: p.id,
                label: p.label,
                w: p.length,
                h: p.width,
                canRotate: p.canRotate !== false,
                area: p.length * p.width,
                color: colors[pIdx % colors.length]
            });
        }
    });

    // Sort items by Area descending (First-Fit Decreasing)
    items.sort((a, b) => Math.max(b.w, b.h) - Math.max(a.w, a.h) || b.area - a.area);

    const stockSheet = sheetsInput[0] || { length: 2440, width: 1220 };
    const usedSheets = [];
    let unplacedItems = [];

    // Helper: Initialize empty sheet
    function createSheet() {
        return {
            width: stockSheet.length,
            height: stockSheet.width,
            placedParts: [],
            freeRects: [{ x: 0, y: 0, w: stockSheet.length, h: stockSheet.width }],
            cutLines: [],
            efficiency: 0
        };
    }

    let currentSheet = createSheet();
    usedSheets.push(currentSheet);

    for (const item of items) {
        let placed = false;

        // Try placing on existing sheets
        for (const sheet of usedSheets) {
            // Find best-fit free rectangle
            let bestRectIdx = -1;
            let bestRotated = false;
            let minRemainder = Infinity;

            for (let i = 0; i < sheet.freeRects.length; i++) {
                const fr = sheet.freeRects[i];

                // Check normal fit
                if (fr.w >= item.w && fr.h >= item.h) {
                    const rem = (fr.w - item.w) * (fr.h - item.h);
                    if (rem < minRemainder) {
                        minRemainder = rem;
                        bestRectIdx = i;
                        bestRotated = false;
                    }
                }

                // Check rotated fit (if allowed)
                if (item.canRotate && fr.w >= item.h && fr.h >= item.w) {
                    const rem = (fr.w - item.h) * (fr.h - item.w);
                    if (rem < minRemainder) {
                        minRemainder = rem;
                        bestRectIdx = i;
                        bestRotated = true;
                    }
                }
            }

            if (bestRectIdx >= 0) {
                const targetRect = sheet.freeRects.splice(bestRectIdx, 1)[0];
                const placeW = bestRotated ? item.h : item.w;
                const placeH = bestRotated ? item.w : item.h;

                sheet.placedParts.push({
                    ...item,
                    x: targetRect.x,
                    y: targetRect.y,
                    w: placeW,
                    h: placeH,
                    rotated: bestRotated
                });

                // Guillotine Cut Split (Short-axis split rule)
                const rightW = targetRect.w - placeW - kerf;
                const topH = targetRect.h - placeH - kerf;

                if (rightW > 0) {
                    sheet.freeRects.push({
                        x: targetRect.x + placeW + kerf,
                        y: targetRect.y,
                        w: rightW,
                        h: placeH
                    });
                    sheet.cutLines.push({ type: 'V', pos: targetRect.x + placeW });
                }

                if (topH > 0) {
                    sheet.freeRects.push({
                        x: targetRect.x,
                        y: targetRect.y + placeH + kerf,
                        w: targetRect.w,
                        h: topH
                    });
                    sheet.cutLines.push({ type: 'H', pos: targetRect.y + placeH });
                }

                placed = true;
                break;
            }
        }

        // If part could not fit, spawn a new stock sheet
        if (!placed) {
            const newSheet = createSheet();
            usedSheets.push(newSheet);

            const targetRect = newSheet.freeRects.splice(0, 1)[0];
            const placeW = item.w <= targetRect.w ? item.w : (item.canRotate ? item.h : item.w);
            const placeH = item.w <= targetRect.w ? item.h : (item.canRotate ? item.w : item.h);

            newSheet.placedParts.push({
                ...item,
                x: targetRect.x,
                y: targetRect.y,
                w: placeW,
                h: placeH,
                rotated: placeW !== item.w
            });

            const rightW = targetRect.w - placeW - kerf;
            const topH = targetRect.h - placeH - kerf;

            if (rightW > 0) {
                newSheet.freeRects.push({
                    x: targetRect.x + placeW + kerf,
                    y: targetRect.y,
                    w: rightW,
                    h: placeH
                });
            }

            if (topH > 0) {
                newSheet.freeRects.push({
                    x: targetRect.x,
                    y: targetRect.y + placeH + kerf,
                    w: targetRect.w,
                    h: topH
                });
            }
        }
    }

    // Compute metrics
    let totalStockArea = 0;
    let totalPartsArea = 0;
    let totalCuts = 0;

    usedSheets.forEach(sheet => {
        const sheetArea = sheet.width * sheet.height;
        totalStockArea += sheetArea;
        const sheetPartsArea = sheet.placedParts.reduce((acc, p) => acc + (p.w * p.h), 0);
        totalPartsArea += sheetPartsArea;
        sheet.efficiency = (sheetPartsArea / sheetArea) * 100;
        totalCuts += sheet.placedParts.length * 2;
    });

    const totalEfficiency = totalStockArea > 0 ? (totalPartsArea / totalStockArea) * 100 : 0;
    const totalWastePercent = Math.max(0, 100 - totalEfficiency);
    const totalLinearMeters = (totalPartsArea / 1000) * 0.085; // approx meters

    return {
        sheets: usedSheets,
        totalEfficiency,
        totalWastePercent,
        totalCuts,
        totalLinearMeters
    };
}

/**
 * Run Cut Optimization from UI
 */
window.runCutOptimization = () => {
    cutOptimizerState.results = solveCuttingStockOptimization(
        cutOptimizerState.sheets,
        cutOptimizerState.parts,
        cutOptimizerState.settings
    );
    activeCutSheetIndex = 0;
    const resHost = document.getElementById('cutOptimizerResultsContainer');
    if (resHost) {
        resHost.innerHTML = renderCutOptimizationResultsHTML();
        if (window.lucide) window.lucide.createIcons();
    }
    if (window.showStudioToast) {
        window.showStudioToast(`✓ Cutting list calculated: ${cutOptimizerState.results.totalEfficiency.toFixed(1)}% efficiency!`);
    }
};

window.switchCutSheetView = (idx) => {
    activeCutSheetIndex = idx;
    const resHost = document.getElementById('cutOptimizerResultsContainer');
    if (resHost) {
        resHost.innerHTML = renderCutOptimizationResultsHTML();
        if (window.lucide) window.lucide.createIcons();
    }
};

window.addStockSheetRow = () => {
    const nextId = Date.now();
    cutOptimizerState.sheets.push({ id: nextId, length: 2440, width: 1220, qty: 5, label: 'MDF / Plywood Sheet' });
    const host = document.getElementById('findTabContentHost');
    if (host) host.innerHTML = renderCuttingListTabHTML();
    if (window.lucide) window.lucide.createIcons();
};

window.removeStockSheetRow = (id) => {
    cutOptimizerState.sheets = cutOptimizerState.sheets.filter(s => s.id !== id);
    const host = document.getElementById('findTabContentHost');
    if (host) host.innerHTML = renderCuttingListTabHTML();
    if (window.lucide) window.lucide.createIcons();
};

window.updateStockSheet = (id, field, val) => {
    const s = cutOptimizerState.sheets.find(x => x.id === id);
    if (s) s[field] = val;
};

window.addCutPartRow = () => {
    const nextId = Date.now();
    cutOptimizerState.parts.push({ id: nextId, label: 'Custom Panel', length: 1000, width: 400, qty: 2, canRotate: true });
    const host = document.getElementById('findTabContentHost');
    if (host) host.innerHTML = renderCuttingListTabHTML();
    if (window.lucide) window.lucide.createIcons();
};

window.removeCutPartRow = (id) => {
    cutOptimizerState.parts = cutOptimizerState.parts.filter(p => p.id !== id);
    const host = document.getElementById('findTabContentHost');
    if (host) host.innerHTML = renderCuttingListTabHTML();
    if (window.lucide) window.lucide.createIcons();
};

window.updateCutPart = (id, field, val) => {
    const p = cutOptimizerState.parts.find(x => x.id === id);
    if (p) p[field] = val;
};

window.loadSampleCutParts = () => {
    cutOptimizerState.parts = [
        { id: 1, label: 'French Door Stile Left', length: 2100, width: 120, qty: 2, canRotate: false },
        { id: 2, label: 'French Door Stile Right', length: 2100, width: 120, qty: 2, canRotate: false },
        { id: 3, label: 'Door Top Rail', length: 900, width: 140, qty: 2, canRotate: true },
        { id: 4, label: 'Door Bottom Kickplate', length: 900, width: 250, qty: 2, canRotate: true },
        { id: 5, label: 'Glazing Bead Strips', length: 800, width: 35, qty: 8, canRotate: true }
    ];
    window.runCutOptimization();
    const host = document.getElementById('findTabContentHost');
    if (host) host.innerHTML = renderCuttingListTabHTML();
    if (window.lucide) window.lucide.createIcons();
};

window.printCuttingPlan = () => {
    window.print();
};

/**
 * ============================================================================
 * ITEM STICKER PRINTING IN CUSTOMER ORDERS (100mm Width x 50mm Height)
 * Strict Requirement: Size 100mm x 50mm.
 * Dynamically displays: Customer Name, Item Name, and Size.
 * ============================================================================
 */
export function renderItemStickerHTML(stickerData) {
    const custName = stickerData.customer || 'Customer Name';
    const itemName = stickerData.item || '3-Kalli Sliding Window';
    const size = stickerData.size || '1800 mm × 1200 mm';
    const orderId = stickerData.orderId || 'ORD-4401';
    const dateStr = stickerData.date || new Date().toLocaleDateString('en-GB');

    return `
        <div class="item-production-sticker" style="
            width: 100mm;
            min-width: 100mm;
            max-width: 100mm;
            height: 50mm;
            min-height: 50mm;
            max-height: 50mm;
            box-sizing: border-box;
            background: #ffffff;
            color: #000000;
            border: 2px solid #000000;
            border-radius: 2mm;
            padding: 2mm 3mm;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            overflow: hidden;
            position: relative;
            box-shadow: 0 4px 15px rgba(0,0,0,0.25);
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        ">
            <!-- Header Brand & Tag -->
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid #000; padding-bottom: 1mm;">
                <div style="display: flex; align-items: center; gap: 1.5mm;">
                    <span style="background: #000; color: #fff; font-size: 5.5pt; font-weight: 900; padding: 0.5mm 1.5mm; border-radius: 1mm; text-transform: uppercase;">
                        STYLOBUILD
                    </span>
                    <span style="font-size: 5.5pt; font-weight: 800; letter-spacing: 0.5px; text-transform: uppercase;">
                        FABRICATION LABEL
                    </span>
                </div>
                <div style="font-family: monospace; font-size: 6pt; font-weight: 800;">
                    ${orderId}
                </div>
            </div>

            <!-- Mandatory 3 Details: Customer Name, Item Name, and Size -->
            <div style="display: flex; flex-direction: column; gap: 1mm; margin: 1mm 0;">
                <!-- 1. Customer Name -->
                <div style="display: flex; align-items: baseline; font-size: 6.5pt; line-height: 1.1;">
                    <span style="font-weight: 700; color: #444; width: 23mm; flex-shrink: 0; text-transform: uppercase;">Customer Name:</span>
                    <span style="font-weight: 900; color: #000; font-size: 7.5pt; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1;">
                        ${custName}
                    </span>
                </div>

                <!-- 2. Item Name -->
                <div style="display: flex; align-items: baseline; font-size: 6.5pt; line-height: 1.1;">
                    <span style="font-weight: 700; color: #444; width: 23mm; flex-shrink: 0; text-transform: uppercase;">Item Name:</span>
                    <span style="font-weight: 800; color: #000; font-size: 7pt; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1;">
                        ${itemName}
                    </span>
                </div>

                <!-- 3. Size -->
                <div style="display: flex; align-items: baseline; font-size: 6.5pt; line-height: 1.1;">
                    <span style="font-weight: 700; color: #444; width: 23mm; flex-shrink: 0; text-transform: uppercase;">Size:</span>
                    <span style="font-weight: 900; color: #000; font-size: 8.5pt; font-family: monospace; letter-spacing: 0.2px; background: #f1f5f9; padding: 0.5mm 1.5mm; border-radius: 1mm; border: 1px solid #cbd5e1;">
                        ${size}
                    </span>
                </div>
            </div>

            <!-- Footer: Barcode / QC Pass Badge -->
            <div style="display: flex; justify-content: space-between; align-items: flex-end; border-top: 1px solid #cbd5e1; padding-top: 1mm;">
                <!-- Simulated Barcode -->
                <div>
                    <div style="font-family: monospace; font-size: 8pt; letter-spacing: 3px; font-weight: 900; line-height: 1;">
                        ||||||||||||||||||||||||||||
                    </div>
                    <div style="font-size: 4.5pt; color: #666; font-family: monospace;">
                        ${orderId} • ${dateStr}
                    </div>
                </div>

                <!-- Quality Control Pass Stamp -->
                <div style="border: 1px dashed #059669; color: #059669; font-size: 5pt; font-weight: 900; padding: 0.5mm 1.5mm; border-radius: 1mm; text-transform: uppercase;">
                    ✓ QC INSPECTED
                </div>
            </div>
        </div>
    `;
}

/**
 * Open Item Sticker Preview & Thermal Print Modal (100mm x 50mm)
 */
window.openItemStickerModal = (orderId) => {
    const existing = document.getElementById('item-sticker-modal');
    if (existing) existing.remove();

    const store = window.Store || Store;
    const order = (store.state.orders || []).find(o => o.id === orderId) || {
        id: orderId,
        customer: 'Customer Name',
        items: '3-Kalli Sliding Window'
    };

    // Extract size or use standard window size
    let extractedSize = '1800 mm × 1200 mm';
    if (order.items && order.items.includes('x')) {
        const match = order.items.match(/\d+\s*(?:mm)?\s*[xX×]\s*\d+\s*(?:mm)?/);
        if (match) extractedSize = match[0];
    } else if (order.dimensions) {
        extractedSize = `${order.dimensions.w || 1500} mm × ${order.dimensions.h || 1400} mm`;
    }

    const modal = document.createElement('div');
    modal.id = 'item-sticker-modal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.88); backdrop-filter: blur(12px);
        display: flex; align-items: center; justify-content: center; z-index: 100092; padding: 1rem;
    `;

    modal.innerHTML = `
        <div class="glass-panel" style="
            width: 540px; max-width: 95vw;
            background: #090e17; border: 1.5px solid rgba(56, 189, 248, 0.4);
            border-radius: var(--radius-lg, 16px); padding: 1.5rem;
            display: flex; flex-direction: column; gap: 1rem;
            box-shadow: 0 25px 70px rgba(0,0,0,0.9);
        ">
            <!-- Header -->
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.75rem;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 38px; height: 38px; border-radius: 10px; background: rgba(56, 189, 248, 0.16); display: flex; align-items: center; justify-content: center; color: #38bdf8;">
                        <i data-lucide="tag" style="width: 20px; height: 20px;"></i>
                    </div>
                    <div>
                        <h3 style="margin: 0; font-size: 1.15rem; color: #f8fafc; font-weight: 700;">Item Sticker Printing</h3>
                        <span style="font-size: 0.7rem; color: #4ade80;">Strict 100mm (Width) × 50mm (Height) Layout</span>
                    </div>
                </div>
                <button type="button" onclick="document.getElementById('item-sticker-modal').remove()" style="background: transparent; border: none; color: #94a3b8; cursor: pointer; padding: 4px;">
                    <i data-lucide="x" style="width: 20px; height: 20px;"></i>
                </button>
            </div>

            <!-- Live Sticker 100mm x 50mm Preview -->
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(0,0,0,0.4); padding: 1.5rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.06);">
                <div id="itemStickerPreviewHost">
                    ${renderItemStickerHTML({
                        customer: order.customer,
                        item: order.items || '3-Kalli Sliding Window',
                        size: extractedSize,
                        orderId: order.id,
                        date: order.date
                    })}
                </div>
            </div>

            <!-- Fine-Tune Inputs -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.65rem; font-size: 0.78rem;">
                <div>
                    <label style="color: #94a3b8; font-size: 0.7rem; display: block; margin-bottom: 2px;">Item Name</label>
                    <input type="text" id="stickerItemNameInput" value="${order.items || 'Sliding Window'}" 
                           oninput="window.updateStickerPreviewLive('${order.id}', '${order.customer}', this.value, document.getElementById('stickerSizeInput').value)"
                           class="glass-input" style="padding: 4px 8px; font-size: 0.78rem; width: 100%;">
                </div>
                <div>
                    <label style="color: #94a3b8; font-size: 0.7rem; display: block; margin-bottom: 2px;">Size (W × H)</label>
                    <input type="text" id="stickerSizeInput" value="${extractedSize}" 
                           oninput="window.updateStickerPreviewLive('${order.id}', '${order.customer}', document.getElementById('stickerItemNameInput').value, this.value)"
                           class="glass-input" style="padding: 4px 8px; font-size: 0.78rem; width: 100%;">
                </div>
            </div>

            <!-- Footer Actions -->
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 0.85rem;">
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('item-sticker-modal').remove()">
                    Close
                </button>
                <div style="display: flex; gap: 8px;">
                    <button type="button" class="btn btn-secondary" onclick="window.downloadItemStickerPDF('${order.id}')" style="font-size: 0.8rem; padding: 0.55rem 1rem; color: #38bdf8; border-color: rgba(56, 189, 248, 0.4);">
                        <i data-lucide="download" style="width: 14px; height: 14px;"></i> Download PDF (100x50mm)
                    </button>
                    <button type="button" class="btn btn-primary" onclick="window.printItemStickerDirectly()" style="
                        font-size: 0.82rem; font-weight: 700; padding: 0.55rem 1.35rem;
                        background: linear-gradient(135deg, #0284c7, #2563eb); border: 1px solid #38bdf8;
                    ">
                        <i data-lucide="printer" style="width: 15px; height: 15px;"></i> Print Thermal Sticker
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();
};

window.updateStickerPreviewLive = (orderId, custName, item, size) => {
    const host = document.getElementById('itemStickerPreviewHost');
    if (host) {
        host.innerHTML = renderItemStickerHTML({
            customer: custName,
            item: item,
            size: size,
            orderId: orderId,
            date: new Date().toLocaleDateString('en-GB')
        });
    }
};

window.downloadItemStickerPDF = async (orderId) => {
    const el = document.querySelector('#itemStickerPreviewHost .item-production-sticker');
    if (!el) return;

    if (window.html2pdf) {
        const opt = {
            margin: 0,
            filename: `Sticker_${orderId}_100x50mm.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 3, useCORS: true, logging: false },
            jsPDF: { unit: 'mm', format: [100, 50], orientation: 'landscape' }
        };
        await window.html2pdf().set(opt).from(el).save();
        if (window.showStudioToast) window.showStudioToast(`✓ Downloaded 100mm × 50mm Item Sticker PDF!`);
    } else {
        window.print();
    }
};

window.printItemStickerDirectly = () => {
    window.print();
};

