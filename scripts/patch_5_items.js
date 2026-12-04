const fs = require('fs');

console.log('--- Applying Patch for the 5 User Requests ---');

// ============================================================================
// 1. CSS UPDATES (css/style.css)
// ============================================================================
let css = fs.readFileSync('css/style.css', 'utf8');

// Update .dashboard-kpi-unified-row and .kpi-metric-card
const oldKpiCss = `.dashboard-kpi-unified-row {
    display: grid !important;
    grid-template-columns: repeat(5, minmax(0, 1fr)) !important;
    gap: 0.85rem !important;
    margin-bottom: 0.85rem !important;
    align-items: stretch !important;
    width: 100% !important;
    box-sizing: border-box !important;
}

.dashboard-kpi-unified-row .kpi-metric-card {
    height: 100% !important;
    min-height: 146px !important;
    box-sizing: border-box !important;
    display: flex !important;
    flex-direction: row !important;
    justify-content: space-between !important;
    align-items: stretch !important;
}

@media (max-width: 1100px) {
    .dashboard-kpi-unified-row {
        grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)) !important;
    }
}`;

const newKpiCss = `.dashboard-kpi-unified-row {
    display: grid !important;
    grid-template-columns: repeat(5, minmax(0, 1fr)) !important;
    gap: 0.85rem !important;
    margin-bottom: 0.85rem !important;
    align-items: stretch !important;
    width: 100% !important;
    box-sizing: border-box !important;
}

@media (max-width: 1380px) {
    .dashboard-kpi-unified-row {
        grid-template-columns: repeat(auto-fit, minmax(195px, 1fr)) !important;
    }
}

@media (max-width: 640px) {
    .dashboard-kpi-unified-row {
        grid-template-columns: 1fr !important;
    }
}

.dashboard-kpi-unified-row .kpi-metric-card {
    height: 100% !important;
    min-height: 140px !important;
    box-sizing: border-box !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: space-between !important;
    align-items: stretch !important;
}`;

if (css.includes(oldKpiCss)) {
    css = css.replace(oldKpiCss, newKpiCss);
    console.log('✅ Updated .dashboard-kpi-unified-row in css/style.css');
} else {
    console.log('⚠️ oldKpiCss not found exactly, ensuring updated CSS is present');
    css += '\n' + newKpiCss;
}

// Update .compact-back-btn
if (!css.includes('align-self: flex-start !important;')) {
    css = css.replace('.compact-back-btn {', `.compact-back-btn {
    align-self: flex-start !important;
    width: fit-content !important;
    max-width: fit-content !important;
    margin-bottom: 0.85rem !important;`);
    console.log('✅ Updated .compact-back-btn flex alignment in css/style.css');
}

fs.writeFileSync('css/style.css', css, 'utf8');

console.log('--- Step 1 CSS Complete ---');

// ============================================================================
// 2. DASHBOARD KPI CARDS & LOCATION PINCODE (js/modules/dashboard.js)
// ============================================================================
let dash = fs.readFileSync('js/modules/dashboard.js', 'utf8');

// Replace createSparklineKpiCard function
const oldSparklineFuncStart = dash.indexOf('function createSparklineKpiCard(');
const oldSparklineFuncEnd = dash.indexOf('// Helper: Stock Alert Notification Bell', oldSparklineFuncStart);

if (oldSparklineFuncStart !== -1 && oldSparklineFuncEnd !== -1) {
    const newSparklineFunc = `function createSparklineKpiCard(title, value, change, color, icon, sparklinePath, subtitle = '', yearlyText = '', route = '') {
    return \`
        <div class="glass-panel kpi-metric-card" 
             onclick="\${route ? \`window.navigate('\${route}')\` : ''}"
             title="\${route ? \`Click to view \${title} Detailed Statement & Report\` : ''}"
             style="
                 padding: 0.85rem 1rem; border-radius: var(--radius-md); display: flex; flex-direction: column; justify-content: space-between; 
                 position: relative; overflow: hidden; background: var(--color-bg-card); border: 1px solid var(--glass-border); 
                 cursor: \${route ? 'pointer' : 'default'}; transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
                 height: 100%; min-height: 140px; box-sizing: border-box;
             " 
             onmouseover="this.style.transform='translateY(-3px)'; this.style.borderColor='\${color}80'; this.style.boxShadow='var(--shadow-md), 0 0 16px \${color}30';" 
             onmouseout="this.style.transform='none'; this.style.borderColor='var(--glass-border)'; this.style.boxShadow='none';">
            
            <!-- Top Row: Icon + Full-Width Title + Status Badge -->
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.45rem; width: 100%; margin-bottom: 0.45rem;">
                <div style="display: flex; align-items: center; gap: 0.45rem; min-width: 0; flex: 1;">
                    <div style="width: 26px; height: 26px; border-radius: 6px; background: \${color}20; display: flex; align-items: center; justify-content: center; color: \${color}; flex-shrink: 0;">
                        <i data-lucide="\${icon}" style="width: 14px; height: 14px;"></i>
                    </div>
                    <span style="font-size: 0.78rem; color: var(--color-text-muted); font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.2;" title="\${title}">\${title}</span>
                </div>
                <span style="font-size: 0.72rem; color: \${color}; font-weight: 700; flex-shrink: 0; background: \${color}15; padding: 2px 6px; border-radius: 4px; line-height: 1.2;">\${change}</span>
            </div>

            <!-- Middle Row: Value & Subtitle (Left) + Sparkline SVG (Right) -->
            <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 0.5rem; width: 100%; margin-bottom: 0.25rem;">
                <div style="min-width: 0; flex: 1;">
                    <div style="font-size: 1.35rem; font-weight: 700; color: var(--color-text-heading); letter-spacing: -0.3px; line-height: 1.2; margin-bottom: 0.15rem;">\${value}</div>
                    <div style="font-size: 0.7rem; color: var(--color-text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.2;">\${subtitle || '&nbsp;'}</div>
                </div>
                <div style="width: 54px; height: 32px; flex-shrink: 0; opacity: 0.9;">
                    <svg viewBox="0 0 100 32" style="width: 100%; height: 100%; overflow: visible;">
                        <path d="\${sparklinePath}" fill="none" stroke="\${color}" stroke-width="2.5" stroke-linecap="round" />
                        <circle cx="100" cy="4" r="3.5" fill="\${color}" />
                    </svg>
                </div>
            </div>

            <!-- Bottom Row: Yearly Text or Statement Link -->
            <div style="width: 100%; display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 0.25rem; border-top: 1px solid rgba(255, 255, 255, 0.04);">
                <div style="font-size: 0.71rem; color: var(--color-text-subtle); font-weight: 500; min-height: 16px; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                    \${yearlyText ? yearlyText : '<span style="visibility: hidden; user-select: none;">&nbsp;</span>'}
                </div>
                \${route ? \`
                    <div style="display: flex; align-items: center; gap: 3px; font-size: 0.68rem; color: \${color}; font-weight: 600; opacity: 0.95; flex-shrink: 0;">
                        <span>Click for Statement</span>
                        <i data-lucide="chevron-right" style="width: 11px; height: 11px;"></i>
                    </div>
                \` : ''}
            </div>

        </div>
    \`;
}

`;
    dash = dash.substring(0, oldSparklineFuncStart) + newSparklineFunc + dash.substring(oldSparklineFuncEnd);
    console.log('✅ Replaced createSparklineKpiCard with responsive multi-row layout in dashboard.js');
}

// Update Location Pincode labels in SVG
const oldTownLabel = `<g class="town-label-group" transform="translate(\${c.x > 380 ? -5.5 : 5.5}, \${c.y > 640 ? -5 : 1.5})">
                            <text x="0" y="0" 
                                  class="town-main-name"
                                  fill="\${c.isOrigin ? '#fbbf24' : '#cbd5e1'}" 
                                  font-size="\${c.isOrigin ? '4.6' : c.isCapital ? '4.2' : '3.6'}" 
                                  font-weight="\${c.isOrigin || c.isCapital ? '700' : '500'}" 
                                  opacity="\${c.isOrigin ? '0.88' : c.isCapital ? '0.75' : '0.5'}" 
                                  font-family="'Inter', sans-serif" 
                                  letter-spacing="0.25px"
                                  text-anchor="\${c.x > 380 ? 'end' : 'start'}"
                                  style="filter: drop-shadow(0 1px 2px rgba(0,0,0,0.9)); transition: all 0.2s ease;">
                                \${c.isOrigin ? '★ ' : ''}\${c.name}
                            </text>
                            
                            <!-- Detailed Town Subtext (Active Orders only - strictly NO raw PIN numeric clutter) -->
                            <text x="0" y="3.2" 
                                  class="town-deep-detail"
                                  fill="#38bdf8" 
                                  font-size="2.4" 
                                  font-weight="600" 
                                  opacity="0" 
                                  font-family="'Inter', sans-serif"
                                  text-anchor="\${c.x > 380 ? 'end' : 'start'}"
                                  style="transition: opacity 0.3s ease; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.9));">
                                \${c.orders} Active Orders
                            </text>
                        </g>`;

const newTownLabel = `<g class="town-label-group" transform="translate(\${c.x > 380 ? -7 : 7}, -3.5)">
                            <text x="0" y="-1" 
                                  class="town-main-name"
                                  fill="\${c.isOrigin ? '#fbbf24' : '#f8fafc'}" 
                                  font-size="\${c.isOrigin ? '4.2' : c.isCapital ? '3.8' : '3.2'}" 
                                  font-weight="\${c.isOrigin || c.isCapital ? '700' : '600'}" 
                                  opacity="\${c.isOrigin ? '0.95' : c.isCapital ? '0.9' : '0.88'}" 
                                  font-family="'Inter', sans-serif" 
                                  letter-spacing="0.2px"
                                  text-anchor="\${c.x > 380 ? 'end' : 'start'}"
                                  style="filter: drop-shadow(0 1px 2px rgba(0,0,0,0.95));">
                                \${c.isOrigin ? '★ ' : ''}\${c.name}
                            </text>
                            
                            <!-- Detailed Pincode and Active Orders Subtext -->
                            <text x="0" y="3.5" 
                                  class="town-pin-code"
                                  fill="#38bdf8" 
                                  font-size="2.3" 
                                  font-weight="600" 
                                  opacity="0.92" 
                                  font-family="'Inter', sans-serif"
                                  text-anchor="\${c.x > 380 ? 'end' : 'start'}"
                                  style="filter: drop-shadow(0 1px 2px rgba(0,0,0,0.95));">
                                PIN: \${c.pin}\${c.orders > 0 ? \` • \${c.orders} Orders\` : ''}
                            </text>
                        </g>`;

if (dash.includes(oldTownLabel)) {
    dash = dash.replace(oldTownLabel, newTownLabel);
    console.log('✅ Replaced town labels with aligned Pincode and Town text in dashboard.js');
} else {
    console.log('⚠️ oldTownLabel not found, checking substring replacement');
    const idx = dash.indexOf('<g class="town-label-group"');
    if (idx !== -1) {
        const endIdx = dash.indexOf('</g>', idx) + 4;
        dash = dash.substring(0, idx) + newTownLabel + dash.substring(endIdx);
        console.log('✅ Replaced town label group by index in dashboard.js');
    }
}

// Update font-size in setDashboardMapZoom
dash = dash.replace(/document\.querySelectorAll\('\.town-label-group text'\)\.forEach\(t => \{[\s\S]*?\}\);/g, `
            document.querySelectorAll('.town-main-name').forEach(t => t.setAttribute('font-size', '3.2'));
            document.querySelectorAll('.town-pin-code').forEach(t => t.setAttribute('font-size', '2.3'));
`);
dash = dash.replace(/document\.querySelectorAll\('\.town-label-group text'\)\.forEach\(t => t\.setAttribute\('font-size', '3\.6'\)\);/g, `
            document.querySelectorAll('.town-main-name').forEach(t => t.setAttribute('font-size', '2.8'));
            document.querySelectorAll('.town-pin-code').forEach(t => t.setAttribute('font-size', '2.0'));
`);

// Update header pill in dashboard.js
dash = dash.replace('Official All-India Map: Metropolitan & Logistics View', 'GPS & Pincode Accuracy (Live Pins)');
dash = dash.replace('100% Politically accurate India map • Origin: PIN 673638', 'Live Pincode-Mapped India Logistics Network • Central Hub: Kozhikode (PIN: 673638)');

fs.writeFileSync('js/modules/dashboard.js', dash, 'utf8');
console.log('--- Step 2 Dashboard Complete ---');

// ============================================================================
// 3. CUSTOMERS ACTION MENU & GLOBAL FUNCTIONS (js/modules/customers.js)
// ============================================================================
let cust = fs.readFileSync('js/modules/customers.js', 'utf8');

// Ensure compact back button at the very top of renderCustomers
if (!cust.includes('class="compact-back-btn"')) {
    const tableMountIdx = cust.indexOf('container.innerHTML = `');
    if (tableMountIdx !== -1) {
        cust = cust.substring(0, tableMountIdx + 23) + `
        <div style="display: flex; align-items: center; margin-bottom: 0.85rem; width: 100%;">
            <button type="button" class="compact-back-btn" onclick="window.navigate('dashboard')" title="Back to Dashboard">
                <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back
            </button>
        </div>
        ` + cust.substring(tableMountIdx + 23);
        console.log('✅ Added compact Back button to customers.js header');
    }
}

// Ensure table panel has overflow: visible so dropdown is never clipped
cust = cust.replace('class="table-responsive"', 'class="table-responsive" style="overflow: visible;"');

// Append Customer Action Functions
const customerActionsCode = `
// =========================================================================
// CUSTOMER 3-DOT ACTION MENU & EDIT/DELETE HANDLERS
// =========================================================================

window.toggleCustomerRowMenu = (id, event) => {
    if (event && event.stopPropagation) event.stopPropagation();
    const allMenus = document.querySelectorAll('[id^="cust-row-menu-"]');
    const target = document.getElementById(\`cust-row-menu-\${id}\`);
    allMenus.forEach(m => {
        if (m !== target) m.style.display = 'none';
    });
    if (target) {
        const isHidden = target.style.display === 'none' || !target.style.display;
        target.style.display = isHidden ? 'block' : 'none';
        if (isHidden) {
            target.style.zIndex = '99999';
        }
    }
};

window.closeAllCustomerRowMenus = () => {
    const allMenus = document.querySelectorAll('[id^="cust-row-menu-"]');
    allMenus.forEach(m => { m.style.display = 'none'; });
};

document.addEventListener('click', (ev) => {
    if (!ev.target.closest('[id^="cust-row-menu-"]') && !ev.target.closest('button[onclick*="toggleCustomerRowMenu"]')) {
        window.closeAllCustomerRowMenus();
    }
});

window.openEditCustomerModal = (customerId) => {
    const store = window.Store || Store;
    const c = (store.state.customers || []).find(item => item.id === customerId);
    if (!c) {
        alert('Customer record not found.');
        return;
    }

    let modal = document.getElementById('editCustomerModal');
    if (modal) modal.remove();

    modal = document.createElement('div');
    modal.id = 'editCustomerModal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = 'position: fixed; inset: 0; background: rgba(0,0,0,0.78); backdrop-filter: blur(5px); display: flex; align-items: center; justify-content: center; z-index: 100020; padding: 1.5rem;';
    modal.innerHTML = \`
        <div class="glass-panel" style="background: var(--color-bg-card, #0f172a); border: 1px solid var(--glass-border); border-radius: var(--radius-lg, 12px); width: 100%; max-width: 580px; max-height: 90vh; overflow-y: auto; padding: 1.75rem; box-shadow: 0 25px 50px rgba(0,0,0,0.6);">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.85rem; margin-bottom: 1.25rem;">
                <div style="display: flex; align-items: center; gap: 0.6rem;">
                    <div style="width: 34px; height: 34px; border-radius: 8px; background: rgba(245, 158, 11, 0.15); display: flex; align-items: center; justify-content: center; color: #f59e0b;">
                        <i data-lucide="edit-3" style="width: 18px; height: 18px;"></i>
                    </div>
                    <div>
                        <h3 style="margin: 0; font-size: 1.2rem; font-weight: 700; color: #f8fafc;">Edit Customer Profile</h3>
                        <p style="margin: 2px 0 0; font-size: 0.78rem; color: #94a3b8;">Customer ID: \${c.id}</p>
                    </div>
                </div>
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('editCustomerModal').remove()" style="padding: 0.35rem 0.6rem; border-radius: 6px;">✕</button>
            </div>

            <form onsubmit="window.saveEditedCustomer(event, '\${c.id}')" style="display: flex; flex-direction: column; gap: 1rem;">
                <div>
                    <label style="display: block; font-size: 0.82rem; font-weight: 600; color: #e2e8f0; margin-bottom: 0.35rem;">Full Name / Company Name *</label>
                    <input type="text" id="edit-cust-name" required value="\${c.name || ''}" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; font-size: 0.9rem; background: var(--input-bg, #1e293b); border: 1px solid var(--input-border, rgba(255,255,255,0.12)); border-radius: var(--radius-md, 8px); color: #fff;">
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div>
                        <label style="display: block; font-size: 0.82rem; font-weight: 600; color: #e2e8f0; margin-bottom: 0.35rem;">Mobile Phone *</label>
                        <input type="tel" id="edit-cust-phone" required value="\${c.mobile || c.phone || ''}" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; font-size: 0.9rem; background: var(--input-bg, #1e293b); border: 1px solid var(--input-border, rgba(255,255,255,0.12)); border-radius: var(--radius-md, 8px); color: #fff;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.82rem; font-weight: 600; color: #e2e8f0; margin-bottom: 0.35rem;">Customer Type</label>
                        <select id="edit-cust-category" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; font-size: 0.9rem; background: var(--input-bg, #1e293b); border: 1px solid var(--input-border, rgba(255,255,255,0.12)); border-radius: var(--radius-md, 8px); color: #fff;">
                            <option value="Individual Residential" \${(c.category || c.type) === 'Individual Residential' ? 'selected' : ''}>Individual Residential</option>
                            <option value="Commercial / Builder" \${(c.category || c.type) === 'Commercial / Builder' ? 'selected' : ''}>Commercial / Builder</option>
                            <option value="Fabricator / Dealer" \${(c.category || c.type) === 'Fabricator / Dealer' ? 'selected' : ''}>Fabricator / Dealer</option>
                        </select>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div>
                        <label style="display: block; font-size: 0.82rem; font-weight: 600; color: #e2e8f0; margin-bottom: 0.35rem;">PIN Code</label>
                        <input type="text" id="edit-cust-pincode" maxlength="6" value="\${c.pincode || ''}" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; font-size: 0.9rem; background: var(--input-bg, #1e293b); border: 1px solid var(--input-border, rgba(255,255,255,0.12)); border-radius: var(--radius-md, 8px); color: #fff;">
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.82rem; font-weight: 600; color: #e2e8f0; margin-bottom: 0.35rem;">District / Town</label>
                        <input type="text" id="edit-cust-district" value="\${c.district || c.place || ''}" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; font-size: 0.9rem; background: var(--input-bg, #1e293b); border: 1px solid var(--input-border, rgba(255,255,255,0.12)); border-radius: var(--radius-md, 8px); color: #fff;">
                    </div>
                </div>

                <div>
                    <label style="display: block; font-size: 0.82rem; font-weight: 600; color: #e2e8f0; margin-bottom: 0.35rem;">State</label>
                    <input type="text" id="edit-cust-state" value="\${c.state || 'Kerala'}" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; font-size: 0.9rem; background: var(--input-bg, #1e293b); border: 1px solid var(--input-border, rgba(255,255,255,0.12)); border-radius: var(--radius-md, 8px); color: #fff;">
                </div>

                <div>
                    <label style="display: block; font-size: 0.82rem; font-weight: 600; color: #e2e8f0; margin-bottom: 0.35rem;">Street Address / Site Location</label>
                    <textarea id="edit-cust-address" rows="2" class="glass-input" style="width: 100%; padding: 0.65rem 0.85rem; font-size: 0.9rem; background: var(--input-bg, #1e293b); border: 1px solid var(--input-border, rgba(255,255,255,0.12)); border-radius: var(--radius-md, 8px); color: #fff; resize: vertical;">\${c.street || c.address || ''}</textarea>
                </div>

                <div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 0.75rem; border-top: 1px solid var(--glass-border); padding-top: 1rem;">
                    <button type="button" class="btn btn-secondary" onclick="document.getElementById('editCustomerModal').remove()" style="padding: 0.55rem 1.25rem;">Cancel</button>
                    <button type="submit" class="btn btn-primary" style="padding: 0.55rem 1.5rem; font-weight: 600; display: inline-flex; align-items: center; gap: 0.4rem;">
                        <i data-lucide="save" style="width: 15px; height: 15px;"></i> Save Changes
                    </button>
                </div>
            </form>
        </div>
    \`;
    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();
};

window.saveEditedCustomer = (e, customerId) => {
    if (e && e.preventDefault) e.preventDefault();
    const store = window.Store || Store;
    const cust = (store.state.customers || []).find(c => c.id === customerId);
    if (!cust) return;

    const name = document.getElementById('edit-cust-name')?.value?.trim();
    const mobile = document.getElementById('edit-cust-phone')?.value?.trim();
    const category = document.getElementById('edit-cust-category')?.value;
    const pincode = document.getElementById('edit-cust-pincode')?.value?.trim();
    const district = document.getElementById('edit-cust-district')?.value?.trim();
    const state = document.getElementById('edit-cust-state')?.value?.trim();
    const street = document.getElementById('edit-cust-address')?.value?.trim();

    if (!name || !mobile) {
        alert('Name and Phone are required.');
        return;
    }

    cust.name = name;
    cust.mobile = mobile;
    cust.phone = mobile;
    cust.category = category;
    cust.pincode = pincode;
    cust.district = district;
    cust.state = state;
    cust.street = street;
    cust.address = [district, state, pincode].filter(Boolean).join(', ') || street;

    const modal = document.getElementById('editCustomerModal');
    if (modal) modal.remove();

    store.notify();
};

window.deleteCustomerPrompt = (customerId) => {
    const store = window.Store || Store;
    const cust = (store.state.customers || []).find(c => c.id === customerId);
    if (!cust) return;

    let modal = document.getElementById('deleteCustomerModal');
    if (modal) modal.remove();

    modal = document.createElement('div');
    modal.id = 'deleteCustomerModal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = 'position: fixed; inset: 0; background: rgba(0,0,0,0.78); backdrop-filter: blur(5px); display: flex; align-items: center; justify-content: center; z-index: 100020; padding: 1.5rem;';
    modal.innerHTML = \`
        <div class="glass-panel" style="background: var(--color-bg-card, #0f172a); border: 1px solid rgba(239, 68, 68, 0.4); border-radius: var(--radius-lg, 12px); width: 100%; max-width: 440px; padding: 1.75rem; text-align: center; box-shadow: 0 25px 50px rgba(0,0,0,0.6);">
            <div style="width: 50px; height: 50px; border-radius: 50%; background: rgba(239, 68, 68, 0.15); border: 1px solid rgba(239, 68, 68, 0.3); display: inline-flex; align-items: center; justify-content: center; color: #ef4444; margin-bottom: 1rem;">
                <i data-lucide="trash-2" style="width: 24px; height: 24px;"></i>
            </div>
            <h3 style="margin: 0 0 0.5rem 0; font-size: 1.25rem; font-weight: 700; color: #f8fafc;">Delete Customer?</h3>
            <p style="margin: 0 0 1.25rem 0; font-size: 0.88rem; color: #94a3b8; line-height: 1.4;">
                Are you sure you want to delete customer <strong style="color: #f1f5f9;">"\${cust.name}"</strong> (\${cust.id})? This cannot be undone.
            </p>
            <div style="display: flex; justify-content: center; gap: 0.75rem;">
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('deleteCustomerModal').remove()" style="padding: 0.55rem 1.25rem;">Cancel</button>
                <button type="button" id="confirmDeleteCustBtn" class="btn btn-danger" onclick="window.confirmDeleteCustomer('\${cust.id}')" style="padding: 0.55rem 1.5rem; font-weight: 600; background: #ef4444; color: white;">
                    Delete
                </button>
            </div>
        </div>
    \`;
    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();
};

window.confirmDeleteCustomer = (customerId) => {
    const store = window.Store || Store;
    const idx = (store.state.customers || []).findIndex(c => c.id === customerId);
    if (idx !== -1) {
        store.state.customers.splice(idx, 1);
        const modal = document.getElementById('deleteCustomerModal');
        if (modal) modal.remove();
        store.notify();
    }
};
`;

if (!cust.includes('window.toggleCustomerRowMenu =')) {
    cust += '\n' + customerActionsCode;
    console.log('✅ Added customer action menu and modal handlers to customers.js');
}

fs.writeFileSync('js/modules/customers.js', cust, 'utf8');
console.log('--- Step 3 Customers Complete ---');

// ============================================================================
// 4. BACK BUTTON & LOGO ALIGNMENT (purchase_return, calculation, quotations, orders)
// ============================================================================

// A. Debit Note (purchase_return.js)
let pr = fs.readFileSync('js/modules/purchase_return.js', 'utf8');
const oldPrBack = `\${window.renderCompactBackButton ? window.renderCompactBackButton('purchase') : ''}`;
const newPrBack = `<div style="display: flex; align-items: center; margin-bottom: 0.85rem; width: 100%;">
            <button type="button" class="compact-back-btn" onclick="window.navigate('dashboard')" title="Back to Dashboard">
                <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back
            </button>
        </div>`;
if (pr.includes(oldPrBack)) {
    pr = pr.replace(oldPrBack, newPrBack);
    console.log('✅ Standardized compact Back button in purchase_return.js');
}
fs.writeFileSync('js/modules/purchase_return.js', pr, 'utf8');

// B. Calculation (calculation.js)
let calc = fs.readFileSync('js/modules/calculation.js', 'utf8');
const oldCalcHeader = `<header style="height: 64px; border-bottom: 1px solid var(--glass-border); background: var(--color-bg-surface-glass); padding: 0 2rem; display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; backdrop-filter: blur(10px);">
                <div>
                     <h2 id="calc-header-title" style="font-size: 1.35rem; margin: 0; display:flex; align-items:center; gap:0.75rem; font-weight: 700; color: var(--color-text-heading);">
                        \${getTabIcon(state.calcTab)}
                        \${getTabTitle(state.calcTab)}
                     </h2>
                </div>`;

const newCalcHeader = `<header style="height: 64px; border-bottom: 1px solid var(--glass-border); background: var(--color-bg-surface-glass); padding: 0 1.5rem; display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; backdrop-filter: blur(10px);">
                <div style="display: flex; align-items: center; gap: 0.85rem;">
                     <button type="button" class="compact-back-btn" onclick="window.navigate('dashboard')" title="Back to Dashboard" style="margin-bottom: 0 !important;">
                         <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back
                     </button>
                     <h2 id="calc-header-title" style="font-size: 1.35rem; margin: 0; display:flex; align-items:center; gap:0.65rem; font-weight: 700; color: var(--color-text-heading);">
                        \${getTabIcon(state.calcTab)}
                        \${getTabTitle(state.calcTab)}
                     </h2>
                </div>`;

if (calc.includes(oldCalcHeader)) {
    calc = calc.replace(oldCalcHeader, newCalcHeader);
    console.log('✅ Added compact Back button and logo alignment in calculation.js header');
} else {
    console.log('⚠️ oldCalcHeader not found exactly in calculation.js, checking alternate replace');
    calc = calc.replace('<header style="height: 64px;', `<header style="height: 64px; border-bottom: 1px solid var(--glass-border); background: var(--color-bg-surface-glass); padding: 0 1.5rem; display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; backdrop-filter: blur(10px);">
                <div style="display: flex; align-items: center; gap: 0.85rem;">
                     <button type="button" class="compact-back-btn" onclick="window.navigate('dashboard')" title="Back to Dashboard" style="margin-bottom: 0 !important;">
                         <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back
                     </button>`);
}
fs.writeFileSync('js/modules/calculation.js', calc, 'utf8');

// C. Quotations (quotations.js)
let quote = fs.readFileSync('js/modules/quotations.js', 'utf8');
const oldQuoteHeader = `<div style="padding: 2rem; border-bottom: 1px solid var(--glass-border); display: flex; justify-content: space-between; align-items: center;">
            <div>
                <h1 style="margin: 0; font-size: 2rem; display: flex; align-items: center; gap: 0.75rem;">
                    <i data-lucide="file-text" style="color: var(--color-primary);"></i> Quotations
                </h1>`;

const newQuoteHeader = `<div style="padding: 1.5rem 2rem 1.25rem; border-bottom: 1px solid var(--glass-border); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <div>
                <div style="display: flex; align-items: center; margin-bottom: 0.85rem; width: 100%;">
                    <button type="button" class="compact-back-btn" onclick="window.navigate('dashboard')" title="Back to Dashboard">
                        <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back
                    </button>
                </div>
                <h1 style="margin: 0; font-size: 1.85rem; display: flex; align-items: center; gap: 0.65rem; font-weight: 700; color: #f8fafc;">
                    <i data-lucide="file-text" class="module-title-icon" style="width: 26px; height: 26px; color: var(--color-primary); flex-shrink: 0;"></i> Quotations
                </h1>`;

if (quote.includes(oldQuoteHeader)) {
    quote = quote.replace(oldQuoteHeader, newQuoteHeader);
    console.log('✅ Added compact Back button and logo alignment in quotations.js');
}
fs.writeFileSync('js/modules/quotations.js', quote, 'utf8');

// D. Orders (orders.js)
let ord = fs.readFileSync('js/modules/orders.js', 'utf8');
const oldOrdHeaderMount = `container.innerHTML = \`
        <!-- Header -->`;

const newOrdHeaderMount = `container.innerHTML = \`
        <div style="display: flex; align-items: center; margin-bottom: 0.85rem; width: 100%;">
            <button type="button" class="compact-back-btn" onclick="window.navigate('dashboard')" title="Back to Dashboard">
                <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back
            </button>
        </div>
        <!-- Header -->`;

if (ord.includes(oldOrdHeaderMount)) {
    ord = ord.replace(oldOrdHeaderMount, newOrdHeaderMount);
    console.log('✅ Added compact Back button in orders.js');
}
// Ensure icon in orders title
ord = ord.replace('<h1 style="margin: 0; font-size: 1.85rem; font-weight: 800; color: #f8fafc; letter-spacing: -0.5px;">Orders (Dedicated Order List)</h1>', `<h1 style="margin: 0; font-size: 1.85rem; font-weight: 800; color: #f8fafc; letter-spacing: -0.5px; display: flex; align-items: center; gap: 0.65rem;">
                    <i data-lucide="clipboard-list" class="module-title-icon" style="width: 26px; height: 26px; color: var(--color-primary); flex-shrink: 0;"></i> Orders
                </h1>`);
fs.writeFileSync('js/modules/orders.js', ord, 'utf8');

console.log('--- Step 4 Back Navigation Standard Complete ---');

// ============================================================================
// 5. LEADS MODULE: CONFIRMATION MODAL & ASSIGN SALES EXEC (js/modules/leads.js)
// ============================================================================

let leadsCode = fs.readFileSync('js/modules/leads.js', 'utf8');

// Ensure compact back button at the top of renderLeadsList
const oldLeadsBack = `\${typeof window !== "undefined" && window.renderCompactBackButton ? window.renderCompactBackButton("dashboard") : ""}`;
const newLeadsBack = `<div style="display: flex; align-items: center; margin-bottom: 0.85rem; width: 100%;">
            <button type="button" class="compact-back-btn" onclick="window.navigate('dashboard')" title="Back to Dashboard">
                <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back
            </button>
        </div>`;

if (leadsCode.includes(oldLeadsBack)) {
    leadsCode = leadsCode.replace(oldLeadsBack, newLeadsBack);
    console.log('✅ Standardized compact Back button in leads.js list view');
}

// Ensure module icon alignment
leadsCode = leadsCode.replace(`<i data-lucide="users" class="module-title-icon" style="width: 26px; height: 26px; color: var(--color-primary);"></i>`, `<i data-lucide="users" class="module-title-icon" style="width: 26px; height: 26px; color: var(--color-primary); flex-shrink: 0;"></i>`);

// Replace Convert to Quotation button actions with window.openConvertLeadConfirmationModal
leadsCode = leadsCode.replace(/window\.convertLeadToQuotation\('\${leadId}'\)/g, "window.openConvertLeadConfirmationModal('${leadId}')");
leadsCode = leadsCode.replace(/window\.convertLeadToQuotation\('\${lead\.id}'\)/g, "window.openConvertLeadConfirmationModal('${lead.id}')");

// Replace hardcoded Rohit Sharma
leadsCode = leadsCode.replace(/'Rohit Sharma \(Sales\)'/g, "''");
leadsCode = leadsCode.replace(/"Rohit Sharma \(Sales\)"/g, "''");

// Replace salesExecs filter in renderFullPageLeadForm
const oldSalesExecBlock = `\${(() => {
    const staffList = (Store && Store.state && Store.state.staff) || [];
    const salesExecs = staffList.filter(s => {
        const role = (s.role || s.designation || '').toLowerCase();
        return role.includes('sales') || role.includes('executive') || role.includes('lead') || role.includes('marketing');
    });
    if (salesExecs.length === 0) return '';
    return \`
        <div style="margin-top: 1rem;">
            <label style="display: block; font-size: 0.85rem; font-weight: 600; color: #e2e8f0; margin-bottom: 0.4rem;">
                Assigned Sales Executive
            </label>
            <select id="lead_assigned" style="width: 100%; padding: 0.65rem 0.85rem; background: #0f172a; border: 1px solid var(--glass-border); border-radius: var(--radius-md, 8px); color: white; font-size: 0.9rem;">
                <option value="">-- Select Sales Executive --</option>
                \${salesExecs.map(s => \`<option value="\${s.name}" \${currentAssigned === s.name ? 'selected' : ''}>\${s.name} (\${s.role || 'Sales'})\</option>\`).join('')}
            </select>
        </div>
    \`;
})()}`;

const newSalesExecBlock = `\${(() => {
    const salesExecs = typeof window.getEligibleSalesExecutives === 'function' ? window.getEligibleSalesExecutives(Store && Store.state) : [];
    return \`
        <div style="margin-top: 1rem;">
            <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.4rem;">
                <label style="font-size: 0.85rem; font-weight: 600; color: #e2e8f0;">
                    Assign Sales Executive
                </label>
                <span style="font-size: 0.72rem; color: #38bdf8; font-weight: 500;">
                    HR Permission Filtered
                </span>
            </div>
            <select id="lead_assigned" style="width: 100%; padding: 0.65rem 0.85rem; background: #0f172a; border: 1px solid var(--glass-border); border-radius: var(--radius-md, 8px); color: white; font-size: 0.9rem;">
                <option value="">-- Select Sales Executive --</option>
                \${salesExecs.map(s => \`<option value="\${s.name}" \${currentAssigned === s.name ? 'selected' : ''}>\${s.name} (\${s.role || 'Sales'}\${s.department ? ' • ' + s.department : ''})\</option>\`).join('')}
            </select>
            <p style="margin: 4px 0 0; font-size: 0.72rem; color: #94a3b8;">
                Staff members added in HR module with active Sales module permissions.
            </p>
        </div>
    \`;
})()}`;

if (leadsCode.includes(oldSalesExecBlock)) {
    leadsCode = leadsCode.replace(oldSalesExecBlock, newSalesExecBlock);
    console.log('✅ Updated Assign Sales Executive dropdown with HR permissions filtering in leads.js');
} else {
    console.log('⚠️ oldSalesExecBlock not matched exactly, replacing by regex');
    leadsCode = leadsCode.replace(/const salesExecs = staffList\.filter[\s\S]*?<\/select>[\s\S]*?<\/div>/, `const salesExecs = typeof window.getEligibleSalesExecutives === 'function' ? window.getEligibleSalesExecutives(Store && Store.state) : [];
    return \`
        <div style="margin-top: 1rem;">
            <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.4rem;">
                <label style="font-size: 0.85rem; font-weight: 600; color: #e2e8f0;">
                    Assign Sales Executive
                </label>
                <span style="font-size: 0.72rem; color: #38bdf8; font-weight: 500;">
                    HR Permission Filtered
                </span>
            </div>
            <select id="lead_assigned" style="width: 100%; padding: 0.65rem 0.85rem; background: #0f172a; border: 1px solid var(--glass-border); border-radius: var(--radius-md, 8px); color: white; font-size: 0.9rem;">
                <option value="">-- Select Sales Executive --</option>
                \${salesExecs.map(s => \`<option value="\${s.name}" \${currentAssigned === s.name ? 'selected' : ''}>\${s.name} (\${s.role || 'Sales'}\${s.department ? ' • ' + s.department : ''})\</option>\`).join('')}
            </select>
            <p style="margin: 4px 0 0; font-size: 0.72rem; color: #94a3b8;">
                Staff members added in HR module with active Sales module permissions.
            </p>
        </div>\``);
}

// Append Leads Confirmation Modal and HR Filter Helpers
const leadsHelpersCode = `
// =========================================================================
// LEADS ENHANCEMENTS: HR PERMISSION FILTER & CENTERED CONVERT MODAL
// =========================================================================

window.getEligibleSalesExecutives = function(state) {
    const store = window.Store || Store;
    const staffList = (state && state.staff) || (store && store.state && store.state.staff) || [];
    return staffList.filter(s => {
        if (s.status === 'Resigned' || s.isResigned) return false;
        if (s.isSuperAdmin) return true;
        const role = (s.role || s.designation || '').toLowerCase();
        const dept = (s.department || '').toLowerCase();
        if (role.includes('sales') || dept.includes('sales') || dept.includes('crm')) return true;
        if (s.permissions) {
            if (typeof s.permissions === 'object' && !Array.isArray(s.permissions)) {
                if (s.permissions.sales || s.permissions.leads) return true;
            } else if (Array.isArray(s.permissions)) {
                if (s.permissions.includes('sales') || s.permissions.includes('leads') || s.permissions.includes('ALL_PERMISSIONS')) return true;
            }
        }
        return false;
    });
};

window.reassignLead = function(leadId, newAssigned) {
    const store = window.Store || Store;
    const leads = (store && store.state && store.state.leads) || [];
    const lead = leads.find(l => l.id === leadId);
    if (lead) {
        lead.assignedTo = newAssigned || '';
        store.notify();
        if (typeof showLeadToast === 'function') {
            showLeadToast(\`Lead \${lead.id} assigned to \${newAssigned || 'Unassigned'}\`);
        }
    }
};

window.openConvertLeadConfirmationModal = function(leadId) {
    const store = window.Store || Store;
    const leads = (store && store.state && store.state.leads) || [];
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;

    let modal = document.getElementById('convertLeadConfirmationModal');
    if (modal) modal.remove();

    modal = document.createElement('div');
    modal.id = 'convertLeadConfirmationModal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = 'position: fixed; inset: 0; background: rgba(0, 0, 0, 0.78); backdrop-filter: blur(6px); display: flex; align-items: center; justify-content: center; z-index: 100050; padding: 1.5rem;';

    modal.innerHTML = \`
        <div class="glass-panel" style="background: var(--color-bg-card, #0f172a); border: 1px solid rgba(52, 211, 153, 0.4); border-radius: var(--radius-lg, 12px); width: 100%; max-width: 480px; padding: 2rem; text-align: center; box-shadow: 0 25px 50px rgba(0,0,0,0.6); position: relative;">
            <div style="width: 52px; height: 52px; border-radius: 50%; background: rgba(16, 185, 129, 0.15); border: 1.5px solid rgba(16, 185, 129, 0.35); display: inline-flex; align-items: center; justify-content: center; color: #10b981; margin-bottom: 1.25rem; box-shadow: 0 0 20px rgba(16, 185, 129, 0.25);">
                <i data-lucide="file-text" style="width: 26px; height: 26px;"></i>
            </div>
            <h3 style="margin: 0 0 0.5rem 0; font-size: 1.35rem; font-weight: 700; color: #f8fafc;">Convert Lead to Quotation?</h3>
            <p style="margin: 0 0 1.5rem 0; font-size: 0.9rem; color: #94a3b8; line-height: 1.5;">
                Are you sure you want to convert lead <strong style="color: #f1f5f9;">"\${lead.name}"</strong> (<span style="color: #38bdf8; font-family: monospace;">#\${lead.id}</span>) into a formal Quotation?
                <br>This will transition the lead status to <span style="color: #10b981; font-weight: 600;">Converted</span> and advance directly to the Quotation Studio.
            </p>
            <div style="display: flex; justify-content: center; gap: 0.85rem;">
                <button type="button" class="btn btn-secondary" onclick="window.closeConvertLeadConfirmationModal()" style="padding: 0.65rem 1.35rem; font-size: 0.88rem;">
                    Cancel
                </button>
                <button type="button" id="confirmConvertLeadBtn" class="btn btn-primary" onclick="window.executeConvertLeadToQuotation('\${lead.id}')" style="background: linear-gradient(135deg, #10b981, #059669); border-color: #10b981; color: #fff; padding: 0.65rem 1.65rem; font-size: 0.88rem; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);">
                    <i data-lucide="check" style="width: 16px; height: 16px;"></i> OK
                </button>
            </div>
        </div>
    \`;

    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();

    const handleKeydown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            window.executeConvertLeadToQuotation(leadId);
        } else if (e.key === 'Escape') {
            window.closeConvertLeadConfirmationModal();
        }
    };
    modal._keyHandler = handleKeydown;
    document.addEventListener('keydown', handleKeydown);
};

window.closeConvertLeadConfirmationModal = function() {
    const modal = document.getElementById('convertLeadConfirmationModal');
    if (modal) {
        if (modal._keyHandler) document.removeEventListener('keydown', modal._keyHandler);
        modal.remove();
    }
};

window.executeConvertLeadToQuotation = async function(leadId) {
    window.closeConvertLeadConfirmationModal();
    await window.convertLeadToQuotation(leadId);
};
`;

if (!leadsCode.includes('window.openConvertLeadConfirmationModal =')) {
    leadsCode += '\n' + leadsHelpersCode;
    console.log('✅ Added convert modal and sales exec helper functions to leads.js');
}

fs.writeFileSync('js/modules/leads.js', leadsCode, 'utf8');
console.log('--- Step 5 Leads Complete ---');
