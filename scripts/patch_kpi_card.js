const fs = require('fs');
let dash = fs.readFileSync('js/modules/dashboard.js', 'utf8');

const start = dash.indexOf('function createSparklineKpiCard(');
const end = dash.indexOf('// Helper: Stock Alert Mini Table Rows', start);

if (start === -1 || end === -1) {
    console.error('Could not find start or end:', start, end);
    process.exit(1);
}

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

dash = dash.substring(0, start) + newSparklineFunc + dash.substring(end);
fs.writeFileSync('js/modules/dashboard.js', dash, 'utf8');
console.log('✅ Updated createSparklineKpiCard successfully in dashboard.js');
