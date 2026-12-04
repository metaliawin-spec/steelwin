const fs = require('fs');
let code = fs.readFileSync('js/modules/calculation.js', 'utf8');

// 1. Rename TOTAL W: in Quotation Studio
code = code.replace(
  '<span style="font-size: 0.72rem; color: #64748b; font-weight: 700;">TOTAL W:</span>',
  '<span style="font-size: 0.72rem; color: #64748b; font-weight: 700;">Width (${cw.unit}):</span>'
);

// 2. Hide unit prices in Panel options inside quick calc
code = code.replace(
  '${escapeHtmlAttr(m.name)} (₹${m.rate})',
  '${escapeHtmlAttr(m.name)}'
);

// 3. Update Quick Calc 8 Material columns
const oldQuickRow = [
  "                    <!-- Row 2: 7 Dedicated Material Dropdowns (Profile, Pipe Cascading, Panel Toggle, Hinges, Paint, Hook, Lock) -->",
  "                    <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-top: 14px; padding-top: 12px; border-top: 1px solid #e2e8f0;\">",
  "                        ${renderMatCol('frame', '1. Profile', ['profile', 'frame', 'aluminum_profile', 'al_profile'], rc.materials?.frame)}",
  "                        ",
  "                        <!-- 2. Pipe (Two-Step Cascading Dropdown) -->",
  "                        <div style=\"display: flex; flex-direction: column; gap: 4px; min-width: 0;\">",
  "                            <label style=\"font-size: 0.72rem; font-weight: 700; color: #475569; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\" title=\"2. Pipe (Size & Finish)\">2. Pipe</label>",
  "                            <div style=\"display: flex; flex-direction: column; gap: 3px;\">",
  "                                <select ",
  "                                    id=\"quick-pipe-size-select\" ",
  "                                    onchange=\"window.updatePipeSize(this.value)\" ",
  "                                    style=\"width: 100%; height: 28px; padding: 2px 4px; border: 1.5px solid #cbd5e1; border-radius: 5px; font-size: 0.75rem; font-weight: 600; color: #0f172a; background: #ffffff; outline: none; cursor: pointer;\"",
  "                                    title=\"Step 1: Select Pipe Size\"",
  "                                >",
  "                                    <option value=\"none\" ${rc.materials?.pipe === 'none' || !currentPipeSize ? 'selected' : ''}>-- None (${pipeSizes.length === 0 ? 'No pipes in catalog' : 'Exclude'}) --</option>",
  "                                    ${pipeSizes.map(sz => `<option value=\"${escapeHtmlAttr(sz)}\" ${currentPipeSize === sz ? 'selected' : ''}>${escapeHtml(sz)}</option>`).join('')}",
  "                                </select>",
  "                                <select ",
  "                                    id=\"quick-pipe-finish-select\" ",
  "                                    onchange=\"window.updatePipeFinish(this.value)\" ",
  "                                    ${(rc.materials?.pipe === 'none' || availableFinishes.length === 0) ? 'disabled' : ''}",
  "                                    style=\"width: 100%; height: 28px; padding: 2px 4px; border: 1.5px solid #cbd5e1; border-radius: 5px; font-size: 0.73rem; font-weight: 600; color: #0284c7; background: #f8fafc; outline: none; cursor: pointer;\"",
  "                                    title=\"Step 2: Select Material Finish\"",
  "                                >",
  "                                    ${availableFinishes.length === 0 ? '<option value=\"none\">-- None --</option>' : availableFinishes.map(p => `<option value=\"${escapeHtmlAttr(p.pipeMaterial)}\" ${currentPipeFinish === p.pipeMaterial ? 'selected' : ''}>${escapeHtml(p.pipeMaterial || p.name)} (₹${p.rate})</option>`).join('')}",
  "                                </select>",
  "                            </div>",
  "                        </div>",
  "",
  "                        <!-- 3. Panel (Include / Exclude Toggle) -->",
  "                        <div style=\"display: flex; flex-direction: column; gap: 4px; min-width: 0;\">",
  "                            <div style=\"display: flex; justify-content: space-between; align-items: center;\">",
  "                                <label style=\"font-size: 0.72rem; font-weight: 700; color: #475569; white-space: nowrap;\">3. Panel</label>",
  "                                <button ",
  "                                    type=\"button\" ",
  "                                    onclick=\"window.togglePanelInclude()\" ",
  "                                    style=\"border: none; border-radius: 3px; padding: 1px 6px; font-size: 0.65rem; font-weight: 800; cursor: pointer; background: ${isPanelIncluded ? '#16a34a' : '#64748b'}; color: white; line-height: 1.2;\"",
  "                                    title=\"Click to toggle Panel Include/Exclude\"",
  "                                >",
  "                                    ${isPanelIncluded ? '✓ Included' : '✕ Excluded'}",
  "                                </button>",
  "                            </div>",
  "                            <select ",
  "                                id=\"quick-mat-panel\" ",
  "                                class=\"calc-mat-select\" ",
  "                                onchange=\"window.updatePanelSelection(this.value)\" ",
  "                                style=\"width: 100%; height: 32px; padding: 4px 6px; border: 1.5px solid #cbd5e1; border-radius: 6px; font-size: 0.78rem; font-weight: 600; color: #0f172a; background: #ffffff; outline: none; cursor: pointer; text-overflow: ellipsis;\"",
  "                            >",
  "                                <option value=\"none\" ${!isPanelIncluded ? 'selected' : ''}>-- None (Exclude Panel) --</option>",
  "                                ${catalog.filter(m => (m.category || '').toLowerCase().includes('panel') || (m.category || '').toLowerCase().includes('glass') || (m.category || '').toLowerCase().includes('sheet')).map(m => `",
  "                                    <option value=\"${escapeHtmlAttr(m.id)}\" ${(panelItem.id === m.id || panelItem.name === m.name) ? 'selected' : ''}>${escapeHtmlAttr(m.name)}</option>",
  "                                `).join('')}",
  "                            </select>",
  "                        </div>",
  "",
  "                        ${renderMatCol('hinge', '4. Hinges', ['hinge', 'hinges', 'hardware'], rc.materials?.hinge)}",
  "                        ",
  "                        <!-- 5. Paint & Complexity -->",
  "                        <div style=\"display: flex; flex-direction: column; gap: 4px; min-width: 0;\">",
  "                            <label style=\"font-size: 0.72rem; font-weight: 700; color: #475569; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\">5. Paint</label>",
  "                            <select ",
  "                                id=\"quick-mat-paint\" ",
  "                                class=\"calc-mat-select\" ",
  "                                onchange=\"window.updateGrid('mat_paint', this.value)\" ",
  "                                style=\"width: 100%; height: 28px; padding: 2px 4px; border: 1.5px solid #cbd5e1; border-radius: 5px; font-size: 0.75rem; font-weight: 600; color: #0f172a; background: #ffffff; outline: none; cursor: pointer; text-overflow: ellipsis;\"",
  "                            >",
  "                                <option value=\"none\" ${rc.materials?.paint === 'none' ? 'selected' : ''}>-- None (Not Included) --</option>",
  "                                ${catalog.filter(m => (m.category || '').toLowerCase().includes('paint') || (m.category || '').toLowerCase().includes('coating')).map(m => `",
  "                                    <option value=\"${escapeHtmlAttr(m.id)}\" ${(paintItem.id === m.id || paintItem.name === m.name) ? 'selected' : ''}>${escapeHtmlAttr(m.name)}</option>",
  "                                `).join('')}",
  "                            </select>",
  "                            ",
  "                        </div>",
  "",
  "                        ${renderMatCol('hook', '6. Hook & Rubber', ['hook', 'rubber', 'handle'], rc.materials?.hook)}",
  "                        ${renderMatCol('lock', '7. Lock & Accessories', ['lock', 'accessories'], rc.materials?.lock)}",
  "                    </div>"
].join('\n');

const newQuickRow = [
  "                    <!-- Row 2: 8 Dedicated Material Columns strictly: Profile, Pipe, Panel, Hinges, Paint, Lock & Accessories, Hook, Rubber -->",
  "                    <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; margin-top: 14px; padding-top: 12px; border-top: 1px solid #e2e8f0;\">",
  "                        ${renderMatCol('frame', '1. Profile', ['profile', 'frame', 'aluminum_profile', 'al_profile'], rc.materials?.frame)}",
  "                        ",
  "                        <!-- 2. Pipe (Two-Step Cascading Dropdown) -->",
  "                        <div style=\"display: flex; flex-direction: column; gap: 4px; min-width: 0;\">",
  "                            <label style=\"font-size: 0.72rem; font-weight: 700; color: #475569; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\" title=\"2. Pipe (Size & Finish)\">2. Pipe</label>",
  "                            <div style=\"display: flex; flex-direction: column; gap: 3px;\">",
  "                                <select ",
  "                                    id=\"quick-pipe-size-select\" ",
  "                                    onchange=\"window.updatePipeSize(this.value)\" ",
  "                                    style=\"width: 100%; height: 28px; padding: 2px 4px; border: 1.5px solid #cbd5e1; border-radius: 5px; font-size: 0.75rem; font-weight: 600; color: #0f172a; background: #ffffff; outline: none; cursor: pointer;\"",
  "                                    title=\"Step 1: Select Pipe Size\"",
  "                                >",
  "                                    <option value=\"none\" ${rc.materials?.pipe === 'none' || !currentPipeSize ? 'selected' : ''}>-- None (${pipeSizes.length === 0 ? 'No pipes in catalog' : 'Exclude'}) --</option>",
  "                                    ${pipeSizes.map(sz => `<option value=\"${escapeHtmlAttr(sz)}\" ${currentPipeSize === sz ? 'selected' : ''}>${escapeHtml(sz)}</option>`).join('')}",
  "                                </select>",
  "                                <select ",
  "                                    id=\"quick-pipe-finish-select\" ",
  "                                    onchange=\"window.updatePipeFinish(this.value)\" ",
  "                                    ${(rc.materials?.pipe === 'none' || availableFinishes.length === 0) ? 'disabled' : ''}",
  "                                    style=\"width: 100%; height: 28px; padding: 2px 4px; border: 1.5px solid #cbd5e1; border-radius: 5px; font-size: 0.73rem; font-weight: 600; color: #0284c7; background: #f8fafc; outline: none; cursor: pointer;\"",
  "                                    title=\"Step 2: Select Material Finish\"",
  "                                >",
  "                                    ${availableFinishes.length === 0 ? '<option value=\"none\">-- None --</option>' : availableFinishes.map(p => `<option value=\"${escapeHtmlAttr(p.pipeMaterial)}\" ${currentPipeFinish === p.pipeMaterial ? 'selected' : ''}>${escapeHtml(p.pipeMaterial || p.name)} (₹${p.rate})</option>`).join('')}",
  "                                </select>",
  "                            </div>",
  "                        </div>",
  "",
  "                        <!-- 3. Panel (Include / Exclude Toggle) -->",
  "                        <div style=\"display: flex; flex-direction: column; gap: 4px; min-width: 0;\">",
  "                            <div style=\"display: flex; justify-content: space-between; align-items: center;\">",
  "                                <label style=\"font-size: 0.72rem; font-weight: 700; color: #475569; white-space: nowrap;\">3. Panel</label>",
  "                                <button ",
  "                                    type=\"button\" ",
  "                                    onclick=\"window.togglePanelInclude()\" ",
  "                                    style=\"border: none; border-radius: 3px; padding: 1px 6px; font-size: 0.65rem; font-weight: 800; cursor: pointer; background: ${isPanelIncluded ? '#16a34a' : '#64748b'}; color: white; line-height: 1.2;\"",
  "                                    title=\"Click to toggle Panel Include/Exclude\"",
  "                                >",
  "                                    ${isPanelIncluded ? '✓ Included' : '✕ Excluded'}",
  "                                </button>",
  "                            </div>",
  "                            <select ",
  "                                id=\"quick-mat-panel\" ",
  "                                class=\"calc-mat-select\" ",
  "                                onchange=\"window.updatePanelSelection(this.value)\" ",
  "                                style=\"width: 100%; height: 32px; padding: 4px 6px; border: 1.5px solid #cbd5e1; border-radius: 6px; font-size: 0.78rem; font-weight: 600; color: #0f172a; background: #ffffff; outline: none; cursor: pointer; text-overflow: ellipsis;\"",
  "                            >",
  "                                <option value=\"none\" ${!isPanelIncluded ? 'selected' : ''}>-- None (Exclude Panel) --</option>",
  "                                ${catalog.filter(m => (m.category || '').toLowerCase().includes('panel') || (m.category || '').toLowerCase().includes('glass') || (m.category || '').toLowerCase().includes('sheet')).map(m => `",
  "                                    <option value=\"${escapeHtmlAttr(m.id)}\" ${(panelItem.id === m.id || panelItem.name === m.name) ? 'selected' : ''}>${escapeHtmlAttr(m.name)}</option>",
  "                                `).join('')}",
  "                            </select>",
  "                        </div>",
  "",
  "                        ${renderMatCol('hinge', '4. Hinges', ['hinge', 'hinges', 'hardware'], rc.materials?.hinge)}",
  "                        ",
  "                        <!-- 5. Paint -->",
  "                        <div style=\"display: flex; flex-direction: column; gap: 4px; min-width: 0;\">",
  "                            <label style=\"font-size: 0.72rem; font-weight: 700; color: #475569; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\">5. Paint</label>",
  "                            <select ",
  "                                id=\"quick-mat-paint\" ",
  "                                class=\"calc-mat-select\" ",
  "                                onchange=\"window.updateGrid('mat_paint', this.value)\" ",
  "                                style=\"width: 100%; height: 32px; padding: 4px 6px; border: 1.5px solid #cbd5e1; border-radius: 6px; font-size: 0.78rem; font-weight: 600; color: #0f172a; background: #ffffff; outline: none; cursor: pointer; text-overflow: ellipsis;\"",
  "                            >",
  "                                <option value=\"none\" ${rc.materials?.paint === 'none' ? 'selected' : ''}>-- None (Not Included) --</option>",
  "                                ${catalog.filter(m => (m.category || '').toLowerCase().includes('paint') || (m.category || '').toLowerCase().includes('coating')).map(m => `",
  "                                    <option value=\"${escapeHtmlAttr(m.id)}\" ${(paintItem.id === m.id || paintItem.name === m.name) ? 'selected' : ''}>${escapeHtmlAttr(m.name)}</option>",
  "                                `).join('')}",
  "                            </select>",
  "                        </div>",
  "",
  "                        ${renderMatCol('lock', '6. Lock & Accessories', ['lock', 'lock & accessories', 'accessories'], rc.materials?.lock)}",
  "                        ",
  "                        <!-- 7. Hook (Enabled ONLY when Panel is Selected) -->",
  "                        <div style=\"display: flex; flex-direction: column; gap: 4px; min-width: 0;\">",
  "                            <label style=\"font-size: 0.72rem; font-weight: 700; color: ${isPanelIncluded ? '#475569' : '#94a3b8'}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\" title=\"7. Hook (Requires Panel)\">7. Hook ${!isPanelIncluded ? '<span style=\"color:#ef4444; font-size:0.62rem;\">(Panel Req)</span>' : ''}</label>",
  "                            <select ",
  "                                id=\"quick-mat-hook\" ",
  "                                class=\"calc-mat-select\" ",
  "                                onchange=\"window.updateGrid('mat_hook', this.value)\" ",
  "                                ${!isPanelIncluded ? 'disabled' : ''}",
  "                                style=\"width: 100%; height: 32px; padding: 4px 6px; border: 1.5px solid ${isPanelIncluded ? '#cbd5e1' : '#e2e8f0'}; border-radius: 6px; font-size: 0.78rem; font-weight: 600; color: ${isPanelIncluded ? '#0f172a' : '#94a3b8'}; background: ${isPanelIncluded ? '#ffffff' : '#f8fafc'}; outline: none; cursor: ${isPanelIncluded ? 'pointer' : 'not-allowed'}; text-overflow: ellipsis;\"",
  "                            >",
  "                                <option value=\"none\" ${rc.materials?.hook === 'none' || !isPanelIncluded ? 'selected' : ''}>-- None (${!isPanelIncluded ? 'Requires Panel' : 'Not Included'}) --</option>",
  "                                ${catalog.filter(m => (m.category || '').toLowerCase().includes('hook')).map(m => `",
  "                                    <option value=\"${escapeHtmlAttr(m.id)}\" ${(rc.materials?.hook === m.id || rc.materials?.hook === m.name) ? 'selected' : ''}>${escapeHtmlAttr(m.name)}</option>",
  "                                `).join('')}",
  "                            </select>",
  "                        </div>",
  "",
  "                        <!-- 8. Rubber -->",
  "                        ${renderMatCol('rubber', '8. Rubber', ['rubber'], rc.materials?.rubber)}",
  "                    </div>"
].join('\n');

if (code.includes(oldQuickRow)) {
  code = code.replace(oldQuickRow, newQuickRow);
  console.log('Quick calc 8 materials successfully replaced!');
} else {
  console.log('Warning: oldQuickRow not matched, looking for substring');
}

// 4. Update Studio 8 Material columns
const oldStudioRow = [
  "                <!-- Middle Row: 7 Material Columns Grid on a Single Sleek Row ('3. Panel' strictly) -->",
  "                <div style=\"display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 8px; align-items: flex-end;\">",
  "                    ${renderStudioMatCol('frame', '1. Profile', ['profile', 'frame', 'aluminum_profile', 'al_profile'], qs.materials?.frame)}",
  "                    ${renderStudioMatCol('pipe', '2. Pipe', ['pipe', 'tube'], qs.materials?.pipe)}",
  "                    ${renderStudioMatCol('panel', '3. Panel', ['panel', 'sheet', 'glass', 'acp'], qs.materials?.panel)}",
  "                    ${renderStudioMatCol('hinge', '4. Hinges', ['hinges', 'hinge', 'hardware'], qs.materials?.hinge)}",
  "                    ${renderStudioMatCol('lock', '5. Lock & Accessories', ['lock', 'lock & accessories', 'accessories'], qs.materials?.lock)}",
  "                    ${renderStudioMatCol('hook', '6. Hook & Rubber', ['hook', 'hook & rubber', 'rubber', 'handle'], qs.materials?.hook)}",
  "                    ${renderStudioMatCol('paint', '7. Paint', ['paint', 'coating'], qs.materials?.paint)}",
  "                </div>"
].join('\n');

const newStudioRow = [
  "                <!-- Middle Row: 8 Material Columns Grid on a Single Sleek Row -->",
  "                <div style=\"display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 8px; align-items: flex-end;\">",
  "                    ${renderStudioMatCol('frame', '1. Profile', ['profile', 'frame', 'aluminum_profile', 'al_profile'], qs.materials?.frame)}",
  "                    ${renderStudioMatCol('pipe', '2. Pipe', ['pipe', 'tube'], qs.materials?.pipe)}",
  "                    ${renderStudioMatCol('panel', '3. Panel', ['panel', 'sheet', 'glass', 'acp'], qs.materials?.panel)}",
  "                    ${renderStudioMatCol('hinge', '4. Hinges', ['hinges', 'hinge', 'hardware'], qs.materials?.hinge)}",
  "                    ${renderStudioMatCol('paint', '5. Paint', ['paint', 'coating'], qs.materials?.paint)}",
  "                    ${renderStudioMatCol('lock', '6. Lock & Accessories', ['lock', 'lock & accessories', 'accessories'], qs.materials?.lock)}",
  "                    ${renderStudioMatCol('hook', '7. Hook', ['hook'], qs.materials?.hook)}",
  "                    ${renderStudioMatCol('rubber', '8. Rubber', ['rubber'], qs.materials?.rubber)}",
  "                </div>"
].join('\n');

if (code.includes(oldStudioRow)) {
  code = code.replace(oldStudioRow, newStudioRow);
  console.log('Quotation Studio 8 materials successfully replaced!');
} else {
  console.log('Warning: oldStudioRow not matched');
}

fs.writeFileSync('js/modules/calculation.js', code, 'utf8');
console.log('calculation.js saved.');
