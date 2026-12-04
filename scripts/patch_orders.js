const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'js', 'modules', 'orders.js');
let content = fs.readFileSync(filePath, 'utf8');

console.log('Patching orders.js for Section 6...');

// 1. Replace scattered action buttons with Compact Vertical Action Menu (⋮)
const oldActionsCellRegex = /<td style="padding: 0\.9rem 1rem; text-align: right;">\s*<div style="display: flex; gap: 6px; justify-content: flex-end; align-items: center;">[\s\S]*?<\/div>\s*<\/td>/;

const newActionsCell = `<td style="padding: 0.75rem 1rem; text-align: center; position: relative;" onclick="event.stopPropagation()">
                                        <div class="dropdown" style="display: inline-block; position: relative;">
                                            <button type="button" class="btn btn-secondary" onclick="event.stopPropagation(); window.toggleOrderRowMenu('\${order.id}')" style="padding: 0.4rem 0.65rem; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center;" title="Order Actions">
                                                <i data-lucide="more-vertical" style="width: 15px; height: 15px;"></i>
                                            </button>
                                            <div id="order-row-menu-\${order.id}" class="glass-panel" style="display: none; position: absolute; right: 0; top: 100%; margin-top: 4px; z-index: 1000; min-width: 210px; padding: 4px; border-radius: 8px; box-shadow: 0 10px 25px rgba(0,0,0,0.6); background: #0f172a; border: 1px solid var(--glass-border); text-align: left;">
                                                <button onclick="event.stopPropagation(); window.openCustomerPortal('\${order.id}'); window.closeAllOrderRowMenus();" class="btn" style="width: 100%; justify-content: flex-start; padding: 6px 10px; font-size: 0.82rem; background: transparent; border: none; color: #f8fafc; display: flex; align-items: center; gap: 8px;">
                                                    <i data-lucide="eye" style="width: 14px; height: 14px; color: #38bdf8;"></i> View Order
                                                </button>
                                                <button onclick="event.stopPropagation(); window.openAdvanceStageModal('\${order.id}'); window.closeAllOrderRowMenus();" class="btn" style="width: 100%; justify-content: flex-start; padding: 6px 10px; font-size: 0.82rem; background: transparent; border: none; color: #f8fafc; display: flex; align-items: center; gap: 8px;">
                                                    <i data-lucide="step-forward" style="width: 14px; height: 14px; color: #a855f7;"></i> Milestones / Live Status
                                                </button>
                                                <button onclick="event.stopPropagation(); window.openCustomerPortal('\${order.id}'); window.closeAllOrderRowMenus();" class="btn" style="width: 100%; justify-content: flex-start; padding: 6px 10px; font-size: 0.82rem; background: transparent; border: none; color: \${isPortalActive ? '#f8fafc' : '#94a3b8'}; display: flex; align-items: center; gap: 8px;">
                                                    <i data-lucide="external-link" style="width: 14px; height: 14px; color: \${isPortalActive ? '#22c55e' : '#64748b'};"></i> Customer Portal (\${isPortalActive ? 'Active' : 'Disabled'})
                                                </button>
                                                <button onclick="event.stopPropagation(); window.openItemStickerModal('\${order.id}'); window.closeAllOrderRowMenus();" class="btn" style="width: 100%; justify-content: flex-start; padding: 6px 10px; font-size: 0.82rem; background: transparent; border: none; color: #f8fafc; display: flex; align-items: center; gap: 8px;">
                                                    <i data-lucide="tag" style="width: 14px; height: 14px; color: #f59e0b;"></i> Print Sticker / Barcode
                                                </button>
                                                <button onclick="event.stopPropagation(); window.dispatchOrderWhatsApp('\${order.id}'); window.closeAllOrderRowMenus();" class="btn" style="width: 100%; justify-content: flex-start; padding: 6px 10px; font-size: 0.82rem; background: transparent; border: none; color: #22c55e; display: flex; align-items: center; gap: 8px;">
                                                    <i data-lucide="message-circle" style="width: 14px; height: 14px; color: #22c55e;"></i> WhatsApp Notify
                                                </button>
                                            </div>
                                        </div>
                                    </td>`;

if (oldActionsCellRegex.test(content)) {
    content = content.replace(oldActionsCellRegex, newActionsCell);
    console.log('✓ Replaced horizontal action buttons with Compact Vertical 3-Dot Action Menu (⋮)');
}

// 2. Add Row Menu Helpers
const orderMenuHelpers = `
// Order Row Action Handlers
window.toggleOrderRowMenu = (orderId) => {
    const el = document.getElementById('order-row-menu-' + orderId);
    const isOpen = el && el.style.display === 'block';
    window.closeAllOrderRowMenus();
    if (el && !isOpen) el.style.display = 'block';
};

window.closeAllOrderRowMenus = () => {
    document.querySelectorAll('[id^="order-row-menu-"]').forEach(m => m.style.display = 'none');
};
document.addEventListener('click', () => { if (window.closeAllOrderRowMenus) window.closeAllOrderRowMenus(); });

// 8 Stickers per A4 Sheet Paginated Preview & Navigation
window.currentStickerPage = 0;
window.renderPaginatedStickerSheet = (orderId, pageIndex = 0) => {
    const store = window.Store || Store;
    const order = (store.state.orders || []).find(o => o.id === orderId) || { id: orderId, customer: 'Customer', items: 'Window' };
    const itemsList = order.itemsList || Array(12).fill(null).map((_, i) => ({
        name: \`Window W\${i+1} (\${order.items || 'Standard 3-Kalli'})\`,
        dims: '1500 x 1400 mm',
        unitNo: i + 1
    }));

    const totalStickers = itemsList.length;
    const perPage = 8;
    const totalPages = Math.ceil(totalStickers / perPage);
    const page = Math.max(0, Math.min(totalPages - 1, pageIndex));
    window.currentStickerPage = page;

    const pageItems = itemsList.slice(page * perPage, (page + 1) * perPage);

    const sheetContainer = document.getElementById('sticker-sheet-container');
    if (!sheetContainer) return;

    sheetContainer.innerHTML = \`
        <!-- A4 Page Container: 2 Columns x 4 Rows (8 Stickers) -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: repeat(4, 1fr); gap: 10px; width: 100%; max-width: 680px; margin: 0 auto; background: white; padding: 15px; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.3); border: 1px solid #cbd5e1;">
            \${pageItems.map((it, idx) => \`
                <div style="border: 1.5px dashed #0284c7; border-radius: 6px; padding: 8px 10px; background: #f8fafc; color: #0f172a; display: flex; flex-direction: column; justify-content: space-between; height: 110px;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <div>
                            <div style="font-size: 0.72rem; font-weight: 800; color: #0284c7; text-transform: uppercase;">\${order.id} • Unit #\${it.unitNo || (page * perPage + idx + 1)}</div>
                            <div style="font-size: 0.85rem; font-weight: 700; color: #0f172a; margin-top: 2px;">\${it.name}</div>
                        </div>
                        <span style="font-size: 0.65rem; background: #e0f2fe; color: #0369a1; padding: 2px 6px; border-radius: 4px; font-weight: 700;">100x50mm</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: flex-end; font-size: 0.75rem; border-top: 1px solid #e2e8f0; padding-top: 4px;">
                        <div>
                            <span style="color: #64748b;">Client:</span> <strong>\${order.customer}</strong>
                        </div>
                        <div style="text-align: right;">
                            <span style="font-family: monospace; font-weight: 700; color: #16a34a;">||||||||||||||||</span>
                        </div>
                    </div>
                </div>
            \`).join('')}
        </div>
        \${totalPages > 1 ? \`
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px; padding: 0 10px;">
                <button type="button" class="btn btn-secondary" onclick="window.renderPaginatedStickerSheet('\${orderId}', \${page - 1})" \${page === 0 ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''}>
                    ← Previous Page
                </button>
                <span style="font-size: 0.82rem; font-weight: 700; color: #f8fafc;">Sheet \${page + 1} of \${totalPages} (\${totalStickers} stickers total)</span>
                <button type="button" class="btn btn-secondary" onclick="window.renderPaginatedStickerSheet('\${orderId}', \${page + 1})" \${page >= totalPages - 1 ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''}>
                    Next Page →
                </button>
            </div>
        \` : ''}
    \`;
};
`;

if (!content.includes('window.renderPaginatedStickerSheet')) {
    content += orderMenuHelpers;
    console.log('✓ Added 8-stickers-per-A4 paginated preview & navigation helpers');
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('Finished patching orders.js');
