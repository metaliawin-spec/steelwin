const fs = require('fs');

// 1. Fix customers.js overflow: visible on table panel
let cust = fs.readFileSync('js/modules/customers.js', 'utf8');
cust = cust.replace(
    '<div class="glass-panel" style="overflow: hidden; border-radius: var(--radius-lg); border: 1px solid var(--glass-border);">\n            <table style="width: 100%; border-collapse: separate; border-spacing: 0;">',
    '<div class="glass-panel" style="overflow: visible; border-radius: var(--radius-lg); border: 1px solid var(--glass-border);">\n            <table style="width: 100%; border-collapse: separate; border-spacing: 0;">'
);
// Also ensure any other hidden overflow around the main customers table is visible
cust = cust.replace('class="glass-panel" style="overflow: hidden; border-radius: var(--radius-lg); border: 1px solid var(--glass-border);"', 'class="glass-panel" style="overflow: visible; border-radius: var(--radius-lg); border: 1px solid var(--glass-border);"');

fs.writeFileSync('js/modules/customers.js', cust, 'utf8');
console.log('✅ Updated customers.js table container to overflow: visible');

// 2. Fix quotations.js compact back button and title icon
let quote = fs.readFileSync('js/modules/quotations.js', 'utf8');

const targetQuoteHeaderRegex = /<div style="padding:\s*2rem;\s*border-bottom:\s*1px solid var\(--glass-border\);\s*display:\s*flex;\s*justify-content:\s*space-between;\s*align-items:\s*center;">[\s\S]*?<i data-lucide="file-text"[^>]*><\/i>\s*Quotations[\s\S]*?<\/div>[\s\S]*?<\/button>\s*<\/div>/;

const replacementQuoteHeader = `<div style="padding: 1.5rem 2rem 1.25rem; border-bottom: 1px solid var(--glass-border); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
            <div>
                <div style="display: flex; align-items: center; margin-bottom: 0.85rem; width: 100%;">
                    <button type="button" class="compact-back-btn" onclick="window.navigate('dashboard')" title="Back to Dashboard">
                        <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back
                    </button>
                </div>
                <h1 style="margin: 0; font-size: 1.85rem; display: flex; align-items: center; gap: 0.65rem; font-weight: 700; color: #f8fafc;">
                    <i data-lucide="file-text" class="module-title-icon" style="width: 26px; height: 26px; color: var(--color-primary); flex-shrink: 0;"></i> Quotations
                </h1>
                <p style="color: var(--color-text-muted); margin: 0.25rem 0 0; font-size: 0.88rem;">Manage, customize and print client quotations.</p>
            </div>
             <button class="btn btn-primary" onclick="window.initCreateQuotation()" style="display: inline-flex; align-items: center; gap: 6px; padding: 0.6rem 1.35rem; font-weight: 600;">
                <i data-lucide="plus" style="width: 16px; height: 16px;"></i> Create Quotation
            </button>
        </div>`;

quote = quote.replace(targetQuoteHeaderRegex, replacementQuoteHeader);
fs.writeFileSync('js/modules/quotations.js', quote, 'utf8');
console.log('✅ Updated quotations.js header with compact Back button and title icon');
