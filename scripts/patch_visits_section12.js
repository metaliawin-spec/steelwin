const fs = require('fs');

// 1. Patch site_visits.js
let svCode = fs.readFileSync('js/modules/site_visits.js', 'utf8');

// Full screen layout for Schedule Site Visit
const oldSvModalStyle = `<div class="glass-panel visit-modal-content" style="width: 100%; max-width: 620px; max-height: 90vh; overflow-y: auto; padding: 2rem; border: 1px solid var(--glass-border); border-radius: var(--radius-lg); box-shadow: var(--shadow-xl);">`;
const newSvModalStyle = `<div class="glass-panel visit-modal-content" style="width: 960px; max-width: 96vw; max-height: 92vh; overflow-y: auto; padding: 2.2rem; border: 1.5px solid rgba(56, 189, 248, 0.4); border-radius: 16px; box-shadow: 0 25px 80px rgba(0,0,0,0.95); background: #0b1120;">`;

svCode = svCode.replace(oldSvModalStyle, newSvModalStyle);

// Widen customer name input row
const oldSvNameRow = `<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div style="position: relative;" id="sv-cust-wrapper">
                        <label style="display: block; font-size: 0.8rem; color: var(--color-text-main); margin-bottom: 0.35rem; font-weight: 600;">
                            Customer Name <span style="color: #ef4444;">*</span>
                        </label>
                        <div style="position: relative;">
                            <input type="text" id="sv-cust-name" required placeholder="Type or select customer..." class="glass-input" style="width: 100%; padding-right: 32px;" autocomplete="off">
                            <i data-lucide="chevron-down" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); width: 14px; height: 14px; color: var(--color-text-muted); pointer-events: none;"></i>
                        </div>
                        <div id="sv-cust-suggestions" class="custom-autocomplete-dropdown" style="display: none; position: absolute; top: calc(100% + 4px); left: 0; right: 0; max-height: 220px; overflow-y: auto; z-index: 10005;"></div>
                    </div>

                    <div>
                        <label style="display: block; font-size: 0.8rem; color: var(--color-text-main); margin-bottom: 0.35rem; font-weight: 600;">
                            Phone Number <span style="color: #ef4444;">*</span>
                        </label>
                        <input type="text" id="sv-cust-phone" required placeholder="e.g. 9846112233" class="glass-input" style="width: 100%;">
                    </div>
                </div>`;

const newSvNameRow = `<div style="display: grid; grid-template-columns: 2fr 1fr; gap: 1.25rem;">
                    <div style="position: relative;" id="sv-cust-wrapper">
                        <label style="display: block; font-size: 0.82rem; color: var(--color-text-main); margin-bottom: 0.4rem; font-weight: 700;">
                            Customer Name (Direct Inline Search) <span style="color: #ef4444;">*</span>
                        </label>
                        <div style="position: relative;">
                            <input type="text" id="sv-cust-name" required placeholder="Type customer name to search or enter directly..." class="glass-input" style="width: 100%; padding: 0.75rem 36px 0.75rem 12px; font-size: 0.95rem; font-weight: 600;" autocomplete="off">
                            <i data-lucide="search" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: #38bdf8; pointer-events: none;"></i>
                        </div>
                        <div id="sv-cust-suggestions" class="custom-autocomplete-dropdown" style="display: none; position: absolute; top: calc(100% + 4px); left: 0; right: 0; max-height: 240px; overflow-y: auto; z-index: 10005; background: #0f172a; border: 1.5px solid #38bdf8; border-radius: 8px;"></div>
                    </div>

                    <div>
                        <label style="display: block; font-size: 0.82rem; color: var(--color-text-main); margin-bottom: 0.4rem; font-weight: 700;">
                            Phone Number <span style="color: #ef4444;">*</span>
                        </label>
                        <input type="text" id="sv-cust-phone" required placeholder="e.g. 98436543210" class="glass-input" style="width: 100%; padding: 0.75rem; font-size: 0.95rem;">
                    </div>
                </div>`;

svCode = svCode.replace(oldSvNameRow, newSvNameRow);

fs.writeFileSync('js/modules/site_visits.js', svCode, 'utf8');
console.log('site_visits.js updated successfully');

// 2. Patch service_visits.js
let srvCode = fs.readFileSync('js/modules/service_visits.js', 'utf8');

// Rename Log Service Request to Service Request
srvCode = srvCode.replace(
  '>Log Service Request</button>',
  '>Service Request</button>'
);
srvCode = srvCode.replace(
  'Log Service Request\n                </h3>',
  'Service Request\n                </h3>'
);

// Full screen layout for Service Request modal
const oldSrvModalStyle = `<div class="glass-panel visit-modal-content" style="width: 100%; max-width: 620px; max-height: 90vh; overflow-y: auto; padding: 2rem; border: 1px solid var(--glass-border); border-radius: var(--radius-lg); box-shadow: var(--shadow-xl);">`;
const newSrvModalStyle = `<div class="glass-panel visit-modal-content" style="width: 960px; max-width: 96vw; max-height: 92vh; overflow-y: auto; padding: 2.2rem; border: 1.5px solid rgba(245, 158, 11, 0.4); border-radius: 16px; box-shadow: 0 25px 80px rgba(0,0,0,0.95); background: #0b1120;">`;

srvCode = srvCode.replace(oldSrvModalStyle, newSrvModalStyle);

fs.writeFileSync('js/modules/service_visits.js', srvCode, 'utf8');
console.log('service_visits.js updated successfully');
