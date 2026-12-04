const fs = require('fs');
let s = fs.readFileSync('js/modules/settings.js', 'utf8');

const target = 'placeholder="e.g. Fully Locking System">';
const idx = s.indexOf(target);
if (idx === -1) { 
    console.error('Target not found'); 
    process.exit(1); 
}

// Find closing </div> of the card
const endCardIdx = s.indexOf('</div>', s.indexOf('</div>', s.indexOf('</div>', idx) + 1) + 1) + 6;

const customDetailsCard = `

             <!-- 4. Default Custom Details (Materials Used) Template -->
             <div class="glass-panel" style="padding: 2rem; margin-bottom: 2rem;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; border-bottom: 1px solid var(--glass-border); padding-bottom: 1rem;">
                    <div>
                        <h2 style="margin: 0; display: flex; align-items: center; gap: 0.6rem; font-size: 1.35rem; color: var(--color-text-heading); font-weight: 700;">
                            <i data-lucide="layers" style="color: #38bdf8; width: 22px; height: 22px;"></i>
                            Custom Details &amp; Materials Used Template
                        </h2>
                        <p style="margin: 4px 0 0 0; color: var(--color-text-muted); font-size: 0.85rem;">
                            Default materials specification template automatically populated into the mandatory Custom Details section of new quotations.
                        </p>
                    </div>
                </div>
                <div>
                    <label style="display: block; margin-bottom: 0.45rem; color: var(--color-text-muted); font-size: 0.85rem; font-weight: 500;">Default Materials Specification (One specification per line)</label>
                    <textarea id="set-quote-custom-details-template" class="glass-input" style="width: 100%; height: 110px; resize: vertical; line-height: 1.5; font-size: 0.88rem;" placeholder="Enter default materials specifications...">\${qDef.customDetailsTemplate || 'Profiles: Heavy Gauge Steel Window Frame\\nPipes: 20x20mm Square Tube Structural Grill\\nPanels: High-Density Laminated Sheet Panels\\nHinges: Heavy-Duty SS Ball Bearing Hinges\\nPaint: Premium Anti-Corrosive Epoxy Powder Coating\\nLocks: Multi-Point Safety Locking System'}</textarea>
                </div>
             </div>`;

s = s.substring(0, endCardIdx) + customDetailsCard + s.substring(endCardIdx);
fs.writeFileSync('js/modules/settings.js', s, 'utf8');
console.log('Successfully inserted Custom Details card in settings.js');
