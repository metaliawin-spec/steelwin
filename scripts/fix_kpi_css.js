const fs = require('fs');
let css = fs.readFileSync('css/style.css', 'utf8');

css = css.replace(
    /\.dashboard-kpi-unified-row \.kpi-metric-card\s*\{[\s\S]*?@media\s*\(max-width:\s*1100px\)\s*\{[\s\S]*?\}\s*\}/,
    `.dashboard-kpi-unified-row .kpi-metric-card {
    height: 100% !important;
    min-height: 140px !important;
    box-sizing: border-box !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: space-between !important;
    align-items: stretch !important;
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
}`
);

fs.writeFileSync('css/style.css', css, 'utf8');
console.log('✅ Regex replacement for KPI CSS succeeded');
