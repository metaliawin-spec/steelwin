const fs = require('fs');
let code = fs.readFileSync('js/modules/find.js', 'utf8');

// 1. Update Header & Subtitle
const oldHeader = `<h1 style="margin: 0; font-size: 1.5rem; color: #f8fafc; font-weight: 800; letter-spacing: -0.3px;">Find &amp; Fabrication Studio</h1>
                        <p style="margin: 3px 0 0; color: #94a3b8; font-size: 0.84rem;">
                            AI Image-to-CAD (DXF) matching, technical blueprint viewer &amp; 2D panel cut list optimization engine
                        </p>`;

const newHeader = `<h1 style="margin: 0; font-size: 1.5rem; color: #f8fafc; font-weight: 800; letter-spacing: -0.3px;">Find &amp; Fabrication Studio</h1>
                        <p style="margin: 3px 0 0; color: #38bdf8; font-size: 0.84rem; font-weight: 600;">
                            Find DXF | 2D Panel Cutlist Optimization
                        </p>`;

code = code.replace(oldHeader, newHeader);

// 2. Upload Controls: Clean square Upload box, Upload DXF file option, remove samples
const uploadRegex = /<div style="display: flex; gap: 0\.5rem; align-items: center; flex-wrap: wrap;">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/;

const newUploadBar = `<div style="display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap;">
                        <!-- Clean Square Upload Box -->
                        <label style="
                            width: 110px; height: 75px; border: 2px dashed #0284c7; border-radius: 8px;
                            background: rgba(2, 132, 199, 0.08); color: #38bdf8; cursor: pointer;
                            display: flex; flex-direction: column; align-items: center; justify-content: center;
                            gap: 4px; transition: all 0.2s; text-align: center; font-size: 0.72rem; font-weight: 700;
                        " title="Click to upload reference image">
                            <i data-lucide="upload-cloud" style="width: 20px; height: 20px;"></i>
                            <span>Upload Image</span>
                            <input type="file" id="dxfReferenceImageUpload" accept="image/*" onchange="window.handleDxfReferenceImageUpload(event)" style="display: none;">
                        </label>

                        <!-- Upload DXF File Option -->
                        <label style="
                            width: 110px; height: 75px; border: 2px dashed #10b981; border-radius: 8px;
                            background: rgba(16, 185, 129, 0.08); color: #34d399; cursor: pointer;
                            display: flex; flex-direction: column; align-items: center; justify-content: center;
                            gap: 4px; transition: all 0.2s; text-align: center; font-size: 0.72rem; font-weight: 700;
                        " title="Load local .dxf file from computer">
                            <i data-lucide="file-code" style="width: 20px; height: 20px;"></i>
                            <span>Upload DXF</span>
                            <input type="file" id="dxfLocalFileUpload" accept=".dxf" onchange="window.handleLocalDxfFileUpload(event)" style="display: none;">
                        </label>

                        <!-- All DXF Profiles Library -->
                        <button type="button" class="btn btn-secondary" onclick="window.openDxfLibraryModal()" style="padding: 0.65rem 1rem; font-size: 0.8rem; display: inline-flex; align-items: center; gap: 6px; height: 75px;">
                            <i data-lucide="folder" style="width: 16px; height: 16px; color: #38bdf8;"></i>
                            <span>Browse DXF Library (\${library.length})</span>
                        </button>
                    </div>
                </div>
            </div>`;

if (uploadRegex.test(code)) {
  code = code.replace(uploadRegex, newUploadBar);
  console.log('Upload controls replaced via regex');
}

// 3. Replace 'Copy Raw DXF Text' with 'Export To' popup button
code = code.replace(
  `                            <button type="button" class="btn btn-secondary" onclick="window.copyDxfContentToClipboard()" style="padding: 2px 8px; font-size: 0.72rem;">
                                Copy Raw DXF Text
                            </button>`,
  `                            <button type="button" class="btn btn-primary" onclick="window.openExportToCADModal()" style="padding: 4px 12px; font-size: 0.76rem; font-weight: 700; background: linear-gradient(135deg, #a855f7, #7c3aed); border: 1px solid #c084fc; color: white; display: inline-flex; align-items: center; gap: 5px;">
                                <i data-lucide="external-link" style="width: 13px; height: 13px;"></i> Export To
                            </button>`
);

// 4. Add window.handleLocalDxfFileUpload & window.openExportToCADModal
if (!code.includes('window.handleLocalDxfFileUpload')) {
  const helpers = [
    "",
    "window.handleLocalDxfFileUpload = (e) => {",
    "    const file = e.target.files && e.target.files[0];",
    "    if (!file) return;",
    "    const reader = new FileReader();",
    "    reader.onload = (event) => {",
    "        const text = event.target.result;",
    "        const customDxf = {",
    "            id: 'custom-' + Date.now(),",
    "            code: file.name.replace('.dxf', '').toUpperCase(),",
    "            name: file.name.replace('.dxf', ''),",
    "            category: 'Custom Local CAD',",
    "            series: 'User Uploaded',",
    "            dimensions: { width: 100, height: 50, thickness: 1.5 },",
    "            weightKgM: 1.45,",
    "            referenceImageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80',",
    "            description: 'Locally imported DXF vector blueprint: ' + file.name,",
    "            dxfContent: text",
    "        };",
    "        activeMatchedDxf = customDxf;",
    "        const host = document.getElementById('findTabContentHost');",
    "        if (host) host.innerHTML = renderFindDxfTabHTML();",
    "        if (window.lucide) window.lucide.createIcons();",
    "        if (window.showStudioToast) window.showStudioToast('DXF File loaded successfully: ' + file.name);",
    "    };",
    "    reader.readAsText(file);",
    "};",
    "",
    "window.openExportToCADModal = () => {",
    "    const existing = document.getElementById('export-to-cad-modal');",
    "    if (existing) existing.remove();",
    "    const dxf = activeMatchedDxf || DEFAULT_DXF_LIBRARY[0];",
    "    const modal = document.createElement('div');",
    "    modal.id = 'export-to-cad-modal';",
    "    modal.className = 'modal-backdrop animate-fade-in';",
    "    modal.style.cssText = 'position: fixed; inset: 0; background: rgba(0, 0, 0, 0.85); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 100095; padding: 1.5rem;';",
    "    modal.innerHTML = `",
    "        <div class=\"glass-panel\" style=\"width: 460px; max-width: 95vw; background: #090e17; border: 1.5px solid #a855f7; border-radius: 14px; padding: 1.75rem; color: #f8fafc; box-shadow: 0 20px 60px rgba(0,0,0,0.9);\">",
    "            <div style=\"display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.85rem; margin-bottom: 1.25rem;\">",
    "                <div style=\"display: flex; align-items: center; gap: 8px;\">",
    "                    <div style=\"width: 36px; height: 36px; border-radius: 8px; background: rgba(168, 85, 247, 0.2); display: flex; align-items: center; justify-content: center; color: #c084fc;\">",
    "                        <i data-lucide=\"share\" style=\"width: 18px; height: 18px;\"></i>",
    "                    </div>",
    "                    <div>",
    "                        <h3 style=\"margin: 0; font-size: 1.15rem; font-weight: 700;\">Export Blueprint</h3>",
    "                        <span style=\"font-size: 0.72rem; color: #c084fc;\">${dxf.name}</span>",
    "                    </div>",
    "                </div>",
    "                <button type=\"button\" onclick=\"document.getElementById('export-to-cad-modal').remove()\" style=\"background: transparent; border: none; color: #94a3b8; cursor: pointer;\">✕</button>",
    "            </div>",
    "            <div style=\"display: flex; flex-direction: column; gap: 0.75rem;\">",
    "                <button type=\"button\" onclick=\"window.downloadCurrentDxfFile(); document.getElementById('export-to-cad-modal').remove();\" class=\"btn btn-secondary\" style=\"display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 1rem; text-align: left; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px;\">",
    "                    <div>",
    "                        <div style=\"font-weight: 700; color: #f8fafc;\">AutoCAD / DWG Compatible (.DXF)</div>",
    "                        <div style=\"font-size: 0.72rem; color: #94a3b8;\">Full 2D profile vector with layer geometry</div>",
    "                    </div>",
    "                    <i data-lucide=\"download\" style=\"width: 16px; height: 16px; color: #38bdf8;\"></i>",
    "                </button>",
    "                <button type=\"button\" onclick=\"window.downloadCurrentDxfFile(); document.getElementById('export-to-cad-modal').remove();\" class=\"btn btn-secondary\" style=\"display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 1rem; text-align: left; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px;\">",
    "                    <div>",
    "                        <div style=\"font-weight: 700; color: #f8fafc;\">CorelDRAW Vector Export</div>",
    "                        <div style=\"font-size: 0.72rem; color: #94a3b8;\">Scalable line curves for laser cutting / engraving</div>",
    "                    </div>",
    "                    <i data-lucide=\"layers\" style=\"width: 16px; height: 16px; color: #10b981;\"></i>",
    "                </button>",
    "                <button type=\"button\" onclick=\"window.print(); document.getElementById('export-to-cad-modal').remove();\" class=\"btn btn-secondary\" style=\"display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 1rem; text-align: left; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px;\">",
    "                    <div>",
    "                        <div style=\"font-weight: 700; color: #f8fafc;\">PDF Technical Blueprint Document</div>",
    "                        <div style=\"font-size: 0.72rem; color: #94a3b8;\">Formatted A4 engineering drawing sheet</div>",
    "                    </div>",
    "                    <i data-lucide=\"file-text\" style=\"width: 16px; height: 16px; color: #f59e0b;\"></i>",
    "                </button>",
    "                <button type=\"button\" onclick=\"window.exportDxfAsSVG(); document.getElementById('export-to-cad-modal').remove();\" class=\"btn btn-secondary\" style=\"display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 1rem; text-align: left; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px;\">",
    "                    <div>",
    "                        <div style=\"font-weight: 700; color: #f8fafc;\">Scalable Vector Graphics (.SVG)</div>",
    "                        <div style=\"font-size: 0.72rem; color: #94a3b8;\">Universal web vector graphics format</div>",
    "                    </div>",
    "                    <i data-lucide=\"code\" style=\"width: 16px; height: 16px; color: #a855f7;\"></i>",
    "                </button>",
    "            </div>",
    "            <div style=\"margin-top: 1.25rem; display: flex; justify-content: flex-end;\">",
    "                <button type=\"button\" class=\"btn btn-secondary\" onclick=\"document.getElementById('export-to-cad-modal').remove()\">Close</button>",
    "            </div>",
    "        </div>",
    "    `;",
    "    document.body.appendChild(modal);",
    "    if (window.lucide) window.lucide.createIcons();",
    "};"
  ].join('\n');
  code += helpers;
}

fs.writeFileSync('js/modules/find.js', code, 'utf8');
console.log('find.js updated successfully');
