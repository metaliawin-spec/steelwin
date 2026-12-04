const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'js', 'modules', 'calculation.js');
let content = fs.readFileSync(filePath, 'utf8');

console.log('Patching calculation.js for Master Software Upgrade...');

// 1. Update Labor Charge Master in Material Catalog
const oldLaborMasterRegex = /<!-- Window Fabrication Engineering & Material Rates Master \(Formulas & Labour Tiers from Specifications\) -->[\s\S]*?<!-- Live Master Rates Grid -->[\s\S]*?<\/div>\s*<\/div>/;

const newLaborMaster = `<!-- Configurable Labor Charge Master -->
            <div class="glass-panel" style="padding: 1.25rem 1.6rem; border-radius: 12px; border: 1.5px solid var(--glass-border); background: var(--color-bg-surface-glass); box-shadow: 0 4px 16px rgba(0,0,0,0.06); display: flex; flex-direction: column; gap: 1rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.75rem; flex-wrap: wrap; gap: 0.75rem;">
                    <div style="display: flex; align-items: center; gap: 0.85rem;">
                        <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(59, 130, 246, 0.15); border: 1px solid rgba(59, 130, 246, 0.35); display: flex; align-items: center; justify-content: center; color: #3b82f6; flex-shrink: 0;">
                            <i data-lucide="wrench" style="width: 20px; height: 20px;"></i>
                        </div>
                        <div>
                            <div style="font-weight: 700; color: var(--color-text-heading); font-size: 1.05rem; display: flex; align-items: center; gap: 8px;">
                                Configurable Labor Charge Master
                                <span style="font-size: 0.68rem; background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe; padding: 2px 8px; border-radius: 4px; font-weight: 800;">CATALOG LABOR</span>
                            </div>
                            <div style="font-size: 0.76rem; color: var(--color-text-muted); margin-top: 2px;">
                                Configurable labor charges automatically applied during window calculations and quotations.
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Live Configurable Labor Charges Grid -->
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px;">
                    <!-- 1. Base Column / Shutter -->
                    <div style="background: var(--color-bg-card); padding: 10px 14px; border-radius: 8px; border: 1px solid var(--glass-border); display: flex; flex-direction: column; gap: 4px;">
                        <span style="font-size: 0.72rem; color: var(--color-text-muted); font-weight: 700;">BASE COLUMN / SHUTTER</span>
                        <div style="display: flex; align-items: center; gap: 6px;">
                            <span style="font-weight: 800; color: #3b82f6;">₹</span>
                            <input type="number" step="10" value="\${Store.state.laborCharges?.baseColumn ?? 150}" onchange="window.updateLaborChargeSetting('baseColumn', this.value)" style="width: 100%; height: 30px; font-weight: 800; background: var(--color-bg-input, #0f172a); color: var(--color-text-heading, white); border: 1px solid #3b82f6; border-radius: 4px; padding: 2px 8px; font-size: 0.95rem;">
                        </div>
                        <span style="font-size: 0.66rem; color: #64748b;">₹150 per column / shutter</span>
                    </div>

                    <!-- 2. Panel Addition -->
                    <div style="background: var(--color-bg-card); padding: 10px 14px; border-radius: 8px; border: 1px solid var(--glass-border); display: flex; flex-direction: column; gap: 4px;">
                        <span style="font-size: 0.72rem; color: var(--color-text-muted); font-weight: 700;">PANEL ADDITION</span>
                        <div style="display: flex; align-items: center; gap: 6px;">
                            <span style="font-weight: 800; color: #8b5cf6;">₹</span>
                            <input type="number" step="10" value="\${Store.state.laborCharges?.panelAddition ?? 150}" onchange="window.updateLaborChargeSetting('panelAddition', this.value)" style="width: 100%; height: 30px; font-weight: 800; background: var(--color-bg-input, #0f172a); color: var(--color-text-heading, white); border: 1px solid #8b5cf6; border-radius: 4px; padding: 2px 8px; font-size: 0.95rem;">
                        </div>
                        <span style="font-size: 0.66rem; color: #64748b;">+ ₹150 per added panel</span>
                    </div>

                    <!-- 3. Inner Partition Addition -->
                    <div style="background: var(--color-bg-card); padding: 10px 14px; border-radius: 8px; border: 1px solid var(--glass-border); display: flex; flex-direction: column; gap: 4px;">
                        <span style="font-size: 0.72rem; color: var(--color-text-muted); font-weight: 700;">INNER PARTITION ADDITION</span>
                        <div style="display: flex; align-items: center; gap: 6px;">
                            <span style="font-weight: 800; color: #f59e0b;">₹</span>
                            <input type="number" step="10" value="\${Store.state.laborCharges?.partitionAddition ?? 50}" onchange="window.updateLaborChargeSetting('partitionAddition', this.value)" style="width: 100%; height: 30px; font-weight: 800; background: var(--color-bg-input, #0f172a); color: var(--color-text-heading, white); border: 1px solid #f59e0b; border-radius: 4px; padding: 2px 8px; font-size: 0.95rem;">
                        </div>
                        <span style="font-size: 0.66rem; color: #64748b;">+ ₹50 per partition</span>
                    </div>

                    <!-- 4. Additional Panel in Partition -->
                    <div style="background: var(--color-bg-card); padding: 10px 14px; border-radius: 8px; border: 1px solid var(--glass-border); display: flex; flex-direction: column; gap: 4px;">
                        <span style="font-size: 0.72rem; color: var(--color-text-muted); font-weight: 700;">ADDITIONAL PANEL IN PARTITION</span>
                        <div style="display: flex; align-items: center; gap: 6px;">
                            <span style="font-weight: 800; color: #10b981;">₹</span>
                            <input type="number" step="10" value="\${Store.state.laborCharges?.additionalPanelInPartition ?? 150}" onchange="window.updateLaborChargeSetting('additionalPanelInPartition', this.value)" style="width: 100%; height: 30px; font-weight: 800; background: var(--color-bg-input, #0f172a); color: var(--color-text-heading, white); border: 1px solid #10b981; border-radius: 4px; padding: 2px 8px; font-size: 0.95rem;">
                        </div>
                        <span style="font-size: 0.66rem; color: #64748b;">+ ₹150 per panel in partitioned section</span>
                    </div>
                </div>
            </div>`;

if (oldLaborMasterRegex.test(content)) {
    content = content.replace(oldLaborMasterRegex, newLaborMaster);
    console.log('✓ Replaced legacy Base Labor with Configurable Labor Charge Master');
}

// Add updateLaborChargeSetting handler
if (!content.includes('window.updateLaborChargeSetting')) {
    content += `\nwindow.updateLaborChargeSetting = (field, val) => {
    if (!Store.state.laborCharges) {
        Store.state.laborCharges = { baseColumn: 150, panelAddition: 150, partitionAddition: 50, additionalPanelInPartition: 150 };
    }
    Store.state.laborCharges[field] = parseFloat(val) || 0;
    Store.saveState();
    Store.notify();
};\n`;
}

// 2. Update Dimension Label: 'TOTAL W:' -> 'Width'
content = content.replace(/<span style="font-size: 0\.70rem; color: #64748b; font-weight: 700;">TOTAL W:<\/span>/g,
    '<span style="font-size: 0.70rem; color: #64748b; font-weight: 700;">Width (${g.unit})</span>');

// 3. Remove quick-paint-complexity dropdown below Paint
const oldPaintComplexityRegex = /<select\s+id="quick-paint-complexity"[\s\S]*?<\/select>/;
if (oldPaintComplexityRegex.test(content)) {
    content = content.replace(oldPaintComplexityRegex, '');
    console.log('✓ Removed extra Standard dropdown below Paint');
}

// 4. Compact Active Tool Pill positioned directly underneath the Reset button
const oldActiveBannerRegex = /<div id="calc-armed-command-banner"[\s\S]*?<\/div>/;
const newActivePill = `\${window.calcArmedCommand ? \`
                        <div id="calc-armed-command-banner" style="position: absolute; top: 48px; right: 16px; display: flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 9999px; background: rgba(15, 23, 42, 0.92); border: 1.5px solid \${window.calcArmedCommand?.code === 'PR' ? '#ef4444' : '#3b82f6'}; color: #ffffff; font-size: 0.72rem; font-weight: 700; z-index: 50; box-shadow: 0 4px 12px rgba(0,0,0,0.25);">
                            <span class="cmd-text" style="display: flex; align-items: center; gap: 4px;">
                                <i data-lucide="crosshair" style="width: 12px; height: 12px; color: \${window.calcArmedCommand?.code === 'PR' ? '#ef4444' : '#38bdf8'};"></i>
                                Active: \${window.calcArmedCommand?.code || ''}
                            </span>
                            <button onclick="window.disarmCalcCommand()" style="background: rgba(255,255,255,0.18); border: none; color: #f1f5f9; padding: 1px 6px; border-radius: 8px; cursor: pointer; font-size: 0.68rem; font-weight: 700; margin-left: 4px;">×</button>
                        </div>
                    \` : ''}`;

if (oldActiveBannerRegex.test(content)) {
    content = content.replace(oldActiveBannerRegex, newActivePill);
    console.log('✓ Replaced oversized banner with compact Active Tool pill under Reset button');
}

// 5. Default 40cm offset for PT (Top Partition) and PB (Bottom Partition)
content = content.replace(/targetObj\.panePartitions\[paneIndex\] = 1;\s*targetObj\.partitionDir\[paneIndex\] = 'horizontal';\s*targetObj\.partitionPos\[paneIndex\] = 'top';/g,
    `targetObj.panePartitions[paneIndex] = 1;
            targetObj.partitionDir[paneIndex] = 'horizontal';
            targetObj.partitionPos[paneIndex] = 'top';
            if (!targetObj.partitionHeights) targetObj.partitionHeights = {};
            targetObj.partitionHeights[paneIndex] = 40;`);

content = content.replace(/targetObj\.panePartitions\[paneIndex\] = 1;\s*targetObj\.partitionDir\[paneIndex\] = 'horizontal';\s*targetObj\.partitionPos\[paneIndex\] = 'bottom';/g,
    `targetObj.panePartitions[paneIndex] = 1;
            targetObj.partitionDir[paneIndex] = 'horizontal';
            targetObj.partitionPos[paneIndex] = 'bottom';
            if (!targetObj.partitionHeights) targetObj.partitionHeights = {};
            const curH = targetObj.totalH || 140;
            targetObj.partitionHeights[paneIndex] = Math.max(10, curH - 40);`);

// 6. Rename 'Margin / Profit %' to 'Profit' and ensure persistence
content = content.replace(/<span style="font-size: 0\.8rem; font-weight: 700; color: var\(--color-text-heading\);">Margin \/ Profit %<\/span>/g,
    '<span style="font-size: 0.8rem; font-weight: 700; color: var(--color-text-heading);">Profit %</span>');

content = content.replace(/<span style="font-size: 0\.82rem; font-weight: 700; color: #ffffff;">Margin \/ Profit %<\/span>/g,
    '<span style="font-size: 0.82rem; font-weight: 700; color: #ffffff;">Profit %</span>');

// 7. Update Breakdown table to list Profile, Pipe, Panel, Hinges, Paint, Hook, Rubber, Lock, Labor
const oldHookRubberRowRegex = /<tr style="border-bottom: 1px solid rgba\(255,255,255,0\.06\);">\s*<td style="padding: 0\.65rem 0\.6rem; font-weight: 700; color: #ffffff;">Hook & Rubber<\/td>[\s\S]*?<\/tr>/;

const newHookAndRubberRows = `
                                    <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                                        <td style="padding: 0.65rem 0.6rem; font-weight: 700; color: #ffffff;">Hook</td>
                                        <td style="padding: 0.65rem 0.6rem; color: #94a3b8; font-size: 0.78rem;">\${hookItem.isNone ? '-- None (Not Included) --' : \`\${hookItem.name} (\${hookQty || (g.cols * 2)} nos)\`}</td>
                                        <td style="padding: 0.65rem 0.6rem; text-align: right; font-weight: 700; color: #10b981;">\${!hookItem.isNone ? '0.40 Kg' : '-'}</td>
                                        <td style="padding: 0.65rem 0.6rem; text-align: right; color: #cbd5e1;">\${hookItem.isNone ? '-' : \`\${currency}\${hookItem.rate || 0}\`}</td>
                                        <td style="padding: 0.65rem 0.6rem; text-align: right; font-weight: 800; color: #ffffff;">\${currency}\${hookItem.isNone ? 0 : Math.round((hookQty || (g.cols * 2)) * (hookItem.rate || 0)).toLocaleString('en-IN')}</td>
                                    </tr>
                                    <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                                        <td style="padding: 0.65rem 0.6rem; font-weight: 700; color: #ffffff;">Rubber</td>
                                        <td style="padding: 0.65rem 0.6rem; color: #94a3b8; font-size: 0.78rem;">\${rc.materials?.rubber && rc.materials.rubber !== 'none' ? 'Standard EPDM Rubber' : '-- None (Not Included) --'}</td>
                                        <td style="padding: 0.65rem 0.6rem; text-align: right; font-weight: 700; color: #14b8a6;">\${rc.materials?.rubber && rc.materials.rubber !== 'none' ? '0.30 Kg' : '-'}</td>
                                        <td style="padding: 0.65rem 0.6rem; text-align: right; color: #cbd5e1;">\${rc.materials?.rubber && rc.materials.rubber !== 'none' ? \`\${currency}30\` : '-'}</td>
                                        <td style="padding: 0.65rem 0.6rem; text-align: right; font-weight: 800; color: #ffffff;">\${currency}\${rc.materials?.rubber && rc.materials.rubber !== 'none' ? (g.cols * 2 * 30).toLocaleString('en-IN') : 0}</td>
                                    </tr>`;

if (oldHookRubberRowRegex.test(content)) {
    content = content.replace(oldHookRubberRowRegex, newHookAndRubberRows);
    console.log('✓ Split Hook & Rubber into distinct Hook and Rubber rows in Material Breakdown');
}

// 8. Add Labor row to Material Breakdown table
const oldLockRowEnd = `</td>\n                                    </tr>\n                                </tbody>`;
const newLaborBreakdownRow = `</td>
                                    </tr>
                                    <tr style="border-top: 1px dashed rgba(255,255,255,0.15);">
                                        <td style="padding: 0.65rem 0.6rem; font-weight: 700; color: #38bdf8;">Labor</td>
                                        <td style="padding: 0.65rem 0.6rem; color: #94a3b8; font-size: 0.78rem;">\${g.cols} columns + \${totalPartitions} partitions</td>
                                        <td style="padding: 0.65rem 0.6rem; text-align: right; font-weight: 700; color: #94a3b8;">-</td>
                                        <td style="padding: 0.65rem 0.6rem; text-align: right; color: #cbd5e1;">Rate Master</td>
                                        <td style="padding: 0.65rem 0.6rem; text-align: right; font-weight: 800; color: #38bdf8;">\${currency}\${Math.round(laborCharges).toLocaleString('en-IN')}</td>
                                    </tr>
                                </tbody>`;

if (content.includes(oldLockRowEnd)) {
    content = content.replace(oldLockRowEnd, newLaborBreakdownRow);
    console.log('✓ Added Labor row to Material Breakdown table');
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully patched calculation.js!');
