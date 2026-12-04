const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'js', 'modules', 'calculation.js');
let content = fs.readFileSync(filePath, 'utf8');

// Replace getCategoryFieldsHtml implementation
const oldFuncRegex = /function getCategoryFieldsHtml\(category\) {[\s\S]*?return `\s*<div style="display: flex; flex-direction: column; gap: 0\.85rem;">[\s\S]*?<\/form>/;

// Let's find the exact boundaries of getCategoryFieldsHtml
const startIdx = content.indexOf('function getCategoryFieldsHtml(category) {');
const endMarker = 'window.saveNewCatalogMaterial = (e) => {';
const endIdx = content.indexOf(endMarker);

if (startIdx !== -1 && endIdx !== -1) {
    const newFunc = `function getCategoryFieldsHtml(category) {
    const cat = (category || '').toLowerCase();
    
    if (cat === 'profile' || cat === 'frame') {
        return \`
            <div style="display: flex; flex-direction: column; gap: 0.85rem;">
                <div>
                    <label style="display: block; font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Profile Size / Name *</label>
                    <input type="text" id="mat-new-name" required placeholder="e.g. 4x2.5 Profile, 5x3 Profile" class="glass-input" style="width: 100%; font-size: 0.95rem; padding: 8px 12px;">
                </div>

                <!-- Side Profile (Outer Frame) -->
                <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border); border-radius: 8px; padding: 10px; display: flex; flex-direction: column; gap: 8px;">
                    <div style="font-size: 0.82rem; font-weight: 700; color: #38bdf8;">Side Profile (Outer Frame)</div>
                    <div>
                        <label style="display: block; font-size: 0.78rem; color: var(--color-text-muted); margin-bottom: 0.25rem;">16 Gauge (1.5mm) Weight (kg / 30cm) *</label>
                        <input type="number" step="0.001" id="mat-prof-side-wt16" required placeholder="e.g. 1.45" value="1.45" class="glass-input" style="width: 100%; padding: 6px 10px; font-size: 0.88rem;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.78rem; color: var(--color-text-muted); margin-bottom: 0.25rem;">18 Gauge (1.2mm) Weight (kg / 30cm) *</label>
                        <input type="number" step="0.001" id="mat-prof-side-wt18" required placeholder="e.g. 1.20" value="1.20" class="glass-input" style="width: 100%; padding: 6px 10px; font-size: 0.88rem;">
                    </div>
                </div>

                <!-- Center Profile (Center Kaal / Mullion) -->
                <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border); border-radius: 8px; padding: 10px; display: flex; flex-direction: column; gap: 8px;">
                    <div style="font-size: 0.82rem; font-weight: 700; color: #818cf8;">Center Profile (Center Kaal / Mullion)</div>
                    <div>
                        <label style="display: block; font-size: 0.78rem; color: var(--color-text-muted); margin-bottom: 0.25rem;">16 Gauge (1.5mm) Weight (kg / 30cm) *</label>
                        <input type="number" step="0.001" id="mat-prof-center-wt16" required placeholder="e.g. 1.30" value="1.30" class="glass-input" style="width: 100%; padding: 6px 10px; font-size: 0.88rem;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.78rem; color: var(--color-text-muted); margin-bottom: 0.25rem;">18 Gauge (1.2mm) Weight (kg / 30cm) *</label>
                        <input type="number" step="0.001" id="mat-prof-center-wt18" required placeholder="e.g. 1.10" value="1.10" class="glass-input" style="width: 100%; padding: 6px 10px; font-size: 0.88rem;">
                    </div>
                </div>

                <div>
                    <label style="display: block; font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Rate per kg (₹) *</label>
                    <input type="number" step="0.5" id="mat-new-rate" required placeholder="e.g. 180" value="180" class="glass-input" style="width: 100%; padding: 8px 12px; font-weight: 700; color: #10b981;">
                </div>
            </div>
        \`;
    } else if (cat === 'pipe') {
        return \`
            <div style="display: flex; flex-direction: column; gap: 0.85rem;">
                <div>
                    <label style="display: block; font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Pipe Type / Name *</label>
                    <input type="text" id="mat-new-name" required placeholder="e.g. 20x20 Square Pipe, 1\" MS Pipe" class="glass-input" style="width: 100%; font-size: 0.95rem; padding: 8px 12px;">
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                    <div>
                        <label style="display: block; font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Thickness *</label>
                        <input type="text" id="mat-pipe-thick" placeholder="e.g. 18G / 1.2mm" value="18G" class="glass-input" style="width: 100%; padding: 8px 12px;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Pipe Width (mm) *</label>
                        <input type="number" step="0.1" id="mat-pipe-width" required placeholder="e.g. 20" value="20" class="glass-input" style="width: 100%; padding: 8px 12px;">
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                    <div>
                        <label style="display: block; font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Total Length (cm) *</label>
                        <input type="number" step="1" id="mat-pipe-len-cm" required placeholder="e.g. 600" value="600" oninput="window.calcPipeRatePerMeter()" class="glass-input" style="width: 100%; padding: 8px 12px;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Weight per Length (kg) *</label>
                        <input type="number" step="0.01" id="mat-pipe-wt" required placeholder="e.g. 1.15" value="1.15" class="glass-input" style="width: 100%; padding: 8px 12px;">
                    </div>
                </div>

                <div>
                    <label style="display: block; font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Rate per Length (₹) *</label>
                    <input type="number" step="0.5" id="mat-new-rate" required placeholder="e.g. 570" value="570" oninput="window.calcPipeRatePerMeter()" class="glass-input" style="width: 100%; padding: 8px 12px; font-weight: 700; color: #10b981;">
                </div>

                <div id="pipe-rate-meter-preview" style="padding: 8px 12px; border-radius: 6px; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.3); color: #ef4444; font-weight: 800; font-size: 0.92rem; display: flex; align-items: center; justify-content: space-between;">
                    <span>Auto-computed Rate per Meter:</span>
                    <span id="pipe-rate-meter-val" style="font-size: 1.05rem;">₹ 95.00 / m</span>
                </div>
            </div>
        \`;
    } else if (cat === 'panel') {
        return \`
            <div style="display: flex; flex-direction: column; gap: 0.85rem;">
                <div>
                    <label style="display: block; font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Panel Type / Name *</label>
                    <input type="text" id="mat-new-name" required placeholder="e.g. 5mm Clear Float Glass, 4mm ACP Solid Sheet" class="glass-input" style="width: 100%; font-size: 0.95rem; padding: 8px 12px;">
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                    <div>
                        <label style="display: block; font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Total Length (cm) *</label>
                        <input type="number" step="1" id="mat-panel-len-cm" required placeholder="e.g. 600" value="600" oninput="window.calcPanelRatePerMeter()" class="glass-input" style="width: 100%; padding: 8px 12px;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Rate per Length (₹) *</label>
                        <input type="number" step="0.5" id="mat-new-rate" required placeholder="e.g. 660" value="660" oninput="window.calcPanelRatePerMeter()" class="glass-input" style="width: 100%; padding: 8px 12px; font-weight: 700; color: #10b981;">
                    </div>
                </div>

                <div id="panel-rate-meter-preview" style="padding: 8px 12px; border-radius: 6px; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.3); color: #ef4444; font-weight: 800; font-size: 0.92rem; display: flex; align-items: center; justify-content: space-between;">
                    <span>Auto-computed Rate per Meter:</span>
                    <span id="panel-rate-meter-val" style="font-size: 1.05rem;">₹ 110.00 / m</span>
                </div>
            </div>
        \`;
    } else if (cat === 'rubber') {
        return \`
            <div style="display: flex; flex-direction: column; gap: 0.85rem;">
                <div>
                    <label style="display: block; font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Item Name *</label>
                    <input type="text" id="mat-new-name" required placeholder="e.g. EPDM Weather Seal Rubber, Shutter Gasket" class="glass-input" style="width: 100%; font-size: 0.95rem; padding: 8px 12px;">
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                    <div>
                        <label style="display: block; font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Price (Rate per Piece) (₹) *</label>
                        <input type="number" step="1" id="mat-new-rate" required placeholder="e.g. 30" value="30" class="glass-input" style="width: 100%; padding: 8px 12px; font-weight: 700; color: #10b981;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Quantity / Pieces *</label>
                        <input type="number" step="1" id="mat-rubber-qty" required placeholder="e.g. 2" value="2" class="glass-input" style="width: 100%; padding: 8px 12px;">
                    </div>
                </div>
            </div>
        \`;
    } else if (cat === 'paint') {
        return \`
            <div style="display: flex; flex-direction: column; gap: 0.85rem;">
                <div>
                    <label style="display: block; font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Paint Type / Name *</label>
                    <input type="text" id="mat-new-name" required placeholder="e.g. Epoxy Powder Coating (Matte Black)" class="glass-input" style="width: 100%; font-size: 0.95rem; padding: 8px 12px;">
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                    <div>
                        <label style="display: block; font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Pricing Option *</label>
                        <select id="mat-paint-mode" class="glass-input" style="width: 100%; padding: 8px 10px;">
                            <option value="kalli" selected>Price per Kalli (Pane)</option>
                            <option value="sqft">Price per Sq.Ft</option>
                        </select>
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Price (₹) *</label>
                        <input type="number" step="1" id="mat-new-rate" required placeholder="e.g. 150 per kalli" value="150" class="glass-input" style="width: 100%; padding: 8px 12px; font-weight: 700; color: #10b981;">
                    </div>
                </div>
            </div>
        \`;
    } else {
        // Hinges, Lock & Accessories, Hook, Generic
        return \`
            <div style="display: flex; flex-direction: column; gap: 0.85rem;">
                <div>
                    <label style="display: block; font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Type / Name *</label>
                    <input type="text" id="mat-new-name" required placeholder="e.g. Heavy Duty Hinge, Multi-Point Lock" class="glass-input" style="width: 100%; font-size: 0.95rem; padding: 8px 12px;">
                </div>
                <div>
                    <label style="display: block; font-size: 0.82rem; color: var(--color-text-muted); margin-bottom: 0.35rem; font-weight: 600;">Rate per Piece (₹) *</label>
                    <input type="number" step="0.5" id="mat-new-rate" required placeholder="e.g. 85" class="glass-input" style="width: 100%; padding: 8px 12px; font-weight: 700; color: #10b981;">
                </div>
            </div>
        \`;
    }
}

window.calcPipeRatePerMeter = () => {
    const lenCm = parseFloat(document.getElementById('mat-pipe-len-cm')?.value) || 600;
    const rateLen = parseFloat(document.getElementById('mat-new-rate')?.value) || 0;
    const ratePerM = lenCm > 0 ? (rateLen / (lenCm / 100)) : 0;
    const display = document.getElementById('pipe-rate-meter-val');
    if (display) display.innerText = '₹ ' + ratePerM.toFixed(2) + ' / m';
};

window.calcPanelRatePerMeter = () => {
    const lenCm = parseFloat(document.getElementById('mat-panel-len-cm')?.value) || 600;
    const rateLen = parseFloat(document.getElementById('mat-new-rate')?.value) || 0;
    const ratePerM = lenCm > 0 ? (rateLen / (lenCm / 100)) : 0;
    const display = document.getElementById('panel-rate-meter-val');
    if (display) display.innerText = '₹ ' + ratePerM.toFixed(2) + ' / m';
};
\n\n`;

    content = content.slice(0, startIdx) + newFunc + content.slice(endIdx);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('✓ Successfully updated getCategoryFieldsHtml with exact category fields & red computed Rate/m');
} else {
    console.error('Could not locate start or end of getCategoryFieldsHtml');
}
