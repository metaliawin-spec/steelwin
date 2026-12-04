const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'js', 'modules', 'leads.js');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Clean Header in renderLeadsList
const oldHeaderRegex = /<!-- Header -->\s*<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1\.5rem; flex-wrap: wrap; gap: 1rem;">\s*<div>\s*<div style="display: flex; align-items: center; gap: 0\.5rem; margin-bottom: 0\.25rem;">[\s\S]*?<\/div>\s*<h1 style="margin: 0; font-size: 1\.75rem; font-weight: 700; color: #f8fafc;">Leads & CRM Pipeline<\/h1>\s*<p style="margin: 0\.25rem 0 0; color: var\(--color-text-muted\); font-size: 0\.88rem;">\s*Capture, qualify, and convert potential customers into Quotations & Confirmed Fabrication Orders\.\s*<\/p>\s*<\/div>/;

const newHeader = [
    '${typeof window !== "undefined" && window.renderCompactBackButton ? window.renderCompactBackButton("dashboard") : ""}',
    '        <!-- Header -->',
    '        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">',
    '            <div>',
    '                <h1 style="margin: 0; font-size: 1.75rem; font-weight: 700; color: #f8fafc; display: flex; align-items: center; gap: 0.65rem;">',
    '                    <i data-lucide="users" class="module-title-icon" style="width: 26px; height: 26px; color: var(--color-primary);"></i>',
    '                    Leads',
    '                </h1>',
    '                <p style="margin: 0.25rem 0 0; color: var(--color-text-muted); font-size: 0.88rem;">',
    '                    Manage potential client leads and conversions into Quotations & Orders.',
    '                </p>',
    '            </div>'
].join('\n');

if (oldHeaderRegex.test(content)) {
    content = content.replace(oldHeaderRegex, newHeader);
    console.log('✓ Updated Leads Header & removed CRM badge');
}

// 2. Hide 'Assign Sales Executive' when no sales executives exist in staff
const oldExecRegex = /<div style="margin-top: 1rem;">\s*<label style="display: block; font-size: 0\.85rem; font-weight: 600; color: #e2e8f0; margin-bottom: 0\.4rem;">\s*Assigned Sales Executive\s*<\/label>\s*<select id="lead_assigned"[\s\S]*?<\/select>\s*<\/div>/;

const newExecBlock = `\${(() => {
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
                \${salesExecs.map(s => \`<option value="\${s.name}" \${currentAssigned === s.name ? 'selected' : ''}>\${s.name} (\${s.role || 'Sales'})</option>\`).join('')}
            </select>
        </div>
    \`;
})()}`;

if (oldExecRegex.test(content)) {
    content = content.replace(oldExecRegex, newExecBlock);
    console.log('✓ Updated Assigned Sales Executive container to hide when no sales executives exist');
}

// 3. Update convertLeadToQuotation to navigate directly to calc_detailed Step 2
const oldConvertRegex = /window\.convertLeadToQuotation = async \(leadId\) => {[\s\S]*?showLeadToast\(`Lead \${lead\.id} successfully converted! Customer & requirements loaded into Quotation builder\.\`\);\s*};/;

const newConvertFunc = `window.convertLeadToQuotation = async (leadId) => {
    const store = window.Store || Store;
    const leads = (store && store.state && store.state.leads) || [];
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;

    // Automatically transition status to 'Converted'
    if (lead.status !== 'Converted') {
        await store.updateLeadStatus(leadId, 'Converted', 'Lead converted to formal Quotation');
    }

    // Direct navigation to Calculation Quotation (calc_detailed) with prefilled customer and advance to Step 2
    store.state.currentView = 'calc_detailed';
    store.state.calcTab = 'quotation';
    if (!store.state.quoteStudio) store.state.quoteStudio = { step: 'info', currentWindow: null, items: [] };
    store.state.quoteStudio.customer = lead.name;
    store.state.quoteStudio.step = 'editor';
    store.notify();

    if (typeof showLeadToast === 'function') {
        showLeadToast(\`Lead \${lead.id} converted! Customer \${lead.name} loaded into Quotation Window Studio.\`);
    }
};`;

if (oldConvertRegex.test(content)) {
    content = content.replace(oldConvertRegex, newConvertFunc);
    console.log('✓ Updated convertLeadToQuotation to directly navigate to calc_detailed Step 2');
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Finished patching leads.js');
