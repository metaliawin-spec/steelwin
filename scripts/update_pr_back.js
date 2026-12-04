const fs = require('fs');
let pr = fs.readFileSync('js/modules/purchase_return.js', 'utf8');

// Replace the back button div with the wrapper containing window.renderCompactBackButton('purchase')
const oldDiv = `<div style="display: flex; align-items: center; margin-bottom: 0.85rem; width: 100%;">
            <button type="button" class="compact-back-btn" onclick="window.navigate('dashboard')" title="Back to Dashboard">
                <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back
            </button>
        </div>`;

const newDiv = `<div style="display: flex; align-items: center; margin-bottom: 0.85rem; width: 100%;">
            \${window.renderCompactBackButton ? window.renderCompactBackButton('purchase') : ''}
        </div>`;

if (pr.includes(oldDiv)) {
    pr = pr.replace(oldDiv, newDiv);
    fs.writeFileSync('js/modules/purchase_return.js', pr, 'utf8');
    console.log('✅ Updated purchase_return.js to use wrapped renderCompactBackButton');
} else {
    console.log('oldDiv not found in purchase_return.js');
}
