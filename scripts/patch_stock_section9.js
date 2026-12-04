const fs = require('fs');
let code = fs.readFileSync('js/modules/stock.js', 'utf8');

const regexToolbar = /<!-- Toolbar -->\r?\n\s*<div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">[\s\S]*?<\/div>\r?\n\s*<\/div>/;

const newToolbar = `<!-- Toolbar -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                     <div></div>
                     <div style="display: flex; gap: 0.75rem; align-items: center; position: relative;">
                         <button class="btn btn-secondary" onclick="window.openAddStockCategoryModal()">
                            <i data-lucide="folder-plus"></i> + Add Category
                         </button>
                         <button class="btn btn-primary" onclick="window.openAddStockModal()">
                            <i data-lucide="plus"></i> Add Raw Material
                         </button>
                         <!-- 3-Dot Export Menu -->
                         <div style="position: relative; display: inline-block;">
                             <button type="button" class="btn btn-secondary" onclick="window.toggleStockExportMenu(event)" style="padding: 0.55rem 0.75rem; font-size: 1.1rem; line-height: 1;" title="Export Options">
                                 ⋮
                             </button>
                             <div id="stock-export-dropdown" style="display: none; position: absolute; right: 0; top: calc(100% + 4px); background: #0f172a; border: 1.5px solid #334155; border-radius: 8px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); z-index: 1000; min-width: 170px; text-align: left; padding: 4px 0;">
                                 <button type="button" onclick="window.print(); window.closeStockExportMenu();" style="width: 100%; text-align: left; padding: 8px 14px; background: transparent; border: none; color: #38bdf8; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 0.82rem; font-weight: 600;">
                                     <i data-lucide="file-text" style="width: 14px; height: 14px;"></i> Download PDF
                                 </button>
                                 <button type="button" onclick="window.downloadStockExcel(); window.closeStockExportMenu();" style="width: 100%; text-align: left; padding: 8px 14px; background: transparent; border: none; color: #10b981; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 0.82rem; font-weight: 600;">
                                     <i data-lucide="sheet" style="width: 14px; height: 14px;"></i> Download Excel
                                 </button>
                             </div>
                         </div>
                     </div>
                </div>`;

if (regexToolbar.test(code)) {
  code = code.replace(regexToolbar, newToolbar);
  console.log('Stock toolbar replaced with 3-dot export menu via regex!');
} else {
  console.log('Regex did not match');
}

fs.writeFileSync('js/modules/stock.js', code, 'utf8');
