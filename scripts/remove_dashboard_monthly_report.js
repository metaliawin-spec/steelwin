const fs = require('fs');

console.log('=== REMOVING MONTHLY PERFORMANCE REPORT & BILL STATEMENT FROM DASHBOARD ===');

let dashCode = fs.readFileSync('js/modules/dashboard.js', 'utf8');

// 1. Remove the prepended Monthly Report Engine (everything before "// INTERACTIVE MAP PAN AND DRAG ENGINE")
const mapPanMarker = '// ============================================================================\n// INTERACTIVE MAP PAN AND DRAG ENGINE';
const mapPanMarkerCRLF = '// ============================================================================\r\n// INTERACTIVE MAP PAN AND DRAG ENGINE';

let mapPanIdx = dashCode.indexOf(mapPanMarker);
if (mapPanIdx === -1) {
    mapPanIdx = dashCode.indexOf(mapPanMarkerCRLF);
}

if (mapPanIdx > 0) {
    dashCode = dashCode.substring(mapPanIdx);
    console.log('✅ Removed prepended Monthly Report Engine from dashboard.js');
} else {
    console.log('ℹ️ Map pan engine already at top or marker not found at > 0');
}

// 2. Remove monthlyReportSectionHtml from renderDashboard
const targetAssemblyWithReportRegex = /const metricsGridHtml = topHorizontalMetricsHtml;\s*const monthlyReportSectionHtml = renderDashboardMonthlyReportSection\(state\);\s*container\.innerHTML = `\s*\$\{topHeaderHtml\}\s*\$\{adminResetBannerHtml\}\s*\$\{topHorizontalMetricsHtml\}\s*\$\{monthlyReportSectionHtml\}\s*\$\{middleTwoColumnSectionHtml\}\s*\$\{deliveryMapSectionHtml\}\s*`;/;

const cleanAssembly = `container.innerHTML = \`
        \${topHeaderHtml}
        \${adminResetBannerHtml}
        \${topHorizontalMetricsHtml}
        \${middleTwoColumnSectionHtml}
        \${deliveryMapSectionHtml}
    \`;`;

if (targetAssemblyWithReportRegex.test(dashCode)) {
    dashCode = dashCode.replace(targetAssemblyWithReportRegex, cleanAssembly);
    console.log('✅ Removed monthlyReportSectionHtml from container.innerHTML');
} else {
    // Fallback: direct string replace
    dashCode = dashCode.replace('const metricsGridHtml = topHorizontalMetricsHtml;\n', '');
    dashCode = dashCode.replace('const metricsGridHtml = topHorizontalMetricsHtml;\r\n', '');
    dashCode = dashCode.replace('const monthlyReportSectionHtml = renderDashboardMonthlyReportSection(state);\n', '');
    dashCode = dashCode.replace('const monthlyReportSectionHtml = renderDashboardMonthlyReportSection(state);\r\n', '');
    dashCode = dashCode.replace('${monthlyReportSectionHtml}\n', '');
    dashCode = dashCode.replace('${monthlyReportSectionHtml}\r\n', '');
    console.log('✅ Cleaned monthlyReportSectionHtml references via fallback string replacement');
}

// 3. Restore createSparklineKpiCard to standard navigation
const oldSparklineRegex = /function createSparklineKpiCard\(title, value, change, color, icon, sparklinePath, subtitle = '', yearlyText = '', route = ''\) \{[\s\S]*?const tabMapping = \{[\s\S]*?const clickHandler = `window\.switchDashboardReportView[\s\S]*?return `[\s\S]*?<div class="glass-panel kpi-metric-card"[\s\S]*?<\/div>\s*`;\s*\}/;

const restoredSparklineFuncCode = `function createSparklineKpiCard(title, value, change, color, icon, sparklinePath, subtitle = '', yearlyText = '', route = '') {
    return \`
        <div class="glass-panel kpi-metric-card" 
             onclick="\${route ? \`window.navigate('\${route}')\` : ''}"
             title="\${route ? \`Navigate to \${title} (\${route})\` : title}"
             style="
                 padding: 0.85rem 1rem; border-radius: var(--radius-md); display: flex; flex-direction: column; justify-content: space-between; 
                 position: relative; overflow: hidden; background: var(--color-bg-card); border: 1px solid var(--glass-border); 
                 cursor: \${route ? 'pointer' : 'default'}; transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
                 height: 100%; min-height: 140px; box-sizing: border-box;
             ">
            
            <!-- Top Row: Icon + Full-Width Title + Status Badge -->
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.45rem; width: 100%; margin-bottom: 0.45rem;">
                <div style="display: flex; align-items: center; gap: 0.45rem; min-width: 0; flex: 1;">
                    <div style="
                        width: 28px; height: 28px; border-radius: 6px; 
                        background: \${color}20; border: 1px solid \${color}40; 
                        display: flex; align-items: center; justify-content: center; 
                        color: \${color}; flex-shrink: 0;
                    ">
                        <i data-lucide="\${icon}" style="width: 15px; height: 15px;"></i>
                    </div>
                    <span class="kpi-card-title-text" style="
                        font-size: 0.85rem; font-weight: 700; color: var(--color-text-main); 
                        line-height: 1.2; word-break: break-word; overflow-wrap: break-word; hyphens: auto; min-width: 0;
                    ">\${title}</span>
                </div>
                <span style="
                    font-size: 0.7rem; font-weight: 700; color: \${color}; 
                    background: \${color}18; border: 1px solid \${color}35;
                    padding: 2px 7px; border-radius: 9999px; white-space: nowrap; flex-shrink: 0;
                ">\${change}</span>
            </div>

            <!-- Middle Row: Value & Subtitle (Left) + Sparkline SVG (Right) -->
            <div style="margin: 0.35rem 0 0.5rem 0;">
                <div style="font-size: 1.45rem; font-weight: 800; color: var(--color-text-heading); letter-spacing: -0.5px; line-height: 1.15;">
                    \${value}
                </div>
                \${subtitle ? \`<div style="font-size: 0.7rem; color: var(--color-text-muted); margin-top: 3px; font-weight: 500;">\${subtitle}</div>\` : ''}
            </div>

            <!-- Bottom Row: Sparkline Curve + Dynamic Yearly Label -->
            <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 0.5rem; margin-top: auto; padding-top: 0.35rem; border-top: 1px solid rgba(255,255,255,0.05);">
                <div style="font-size: 0.68rem; color: var(--color-text-muted); font-weight: 500; display: flex; align-items: center; gap: 4px;">
                    <i data-lucide="bar-chart-2" style="width: 11px; height: 11px; color: \${color};"></i>
                    <span>\${yearlyText || 'View statement'}</span>
                </div>
                <svg width="70" height="24" viewBox="0 0 100 30" style="overflow: visible; flex-shrink: 0;">
                    <path d="\${sparklinePath}" fill="none" stroke="\${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </div>
        </div>
    \`;
}`;

if (oldSparklineRegex.test(dashCode)) {
    dashCode = dashCode.replace(oldSparklineRegex, restoredSparklineFuncCode);
    console.log('✅ Restored createSparklineKpiCard to standard navigation');
} else {
    console.log('ℹ️ createSparklineKpiCard regex did not match, checking contents...');
}

fs.writeFileSync('js/modules/dashboard.js', dashCode, 'utf8');
console.log('✅ Successfully wrote clean js/modules/dashboard.js');
