const fs = require('fs');

// 1. Update js/modules/orders.js
let ordersCode = fs.readFileSync('js/modules/orders.js', 'utf8');

// A. Remove standalone Customer Portal header
ordersCode = ordersCode.replace(
  `<th style="padding: 0.85rem 1rem; text-align: center; width: 140px;">Customer Portal</th>\n                                    <th style="padding: 0.85rem 1rem; text-align: right; width: 220px;">Actions</th>`,
  `<th style="padding: 0.85rem 1rem; text-align: right; width: 80px;">Actions</th>`
);

// B. Replace the Portal column and Actions cell in order rows
const oldPortalAndActions = `                                    <!-- Customer Portal Status -->
                                    <td style="padding: 0.9rem 1rem; text-align: center;">
                                        \${isPortalActive ? \`
                                            <div style="display: inline-flex; flex-direction: column; align-items: center; gap: 3px;">
                                                <span style="font-size: 0.72rem; padding: 2px 8px; border-radius: 6px; background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.3); font-weight: 700; display: inline-flex; align-items: center; gap: 4px;">
                                                    <i data-lucide="shield-check" style="width: 12px; height: 12px;"></i> Active
                                                </span>
                                                <button type="button" onclick="window.dispatchOrderWhatsApp('\${order.id}')" style="background: transparent; border: none; color: #38bdf8; font-size: 0.7rem; cursor: pointer; text-decoration: underline;" title="Dispatch credentials via WhatsApp">
                                                    Resend Credentials
                                                </button>
                                            </div>
                                        \` : \`
                                            <span style="font-size: 0.72rem; padding: 2px 8px; border-radius: 6px; background: rgba(239, 68, 68, 0.15); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.3); font-weight: 700; display: inline-flex; align-items: center; gap: 4px;" title="Credentials automatically disabled upon delivery">
                                                <i data-lucide="shield-x" style="width: 12px; height: 12px;"></i> Revoked
                                            </span>
                                        \`}
                                    </td>

                                    <!-- Actions -->
                                    <td style="padding: 0.9rem 1rem; text-align: right;">
                                        <div style="display: inline-flex; gap: 0.4rem; align-items: center;">
                                            <!-- Item Sticker Print Button (100x50 mm) -->
                                            <button type="button" class="btn btn-secondary" onclick="window.openItemStickerModal('\${order.id}')" style="padding: 0.35rem 0.65rem; font-size: 0.78rem; display: inline-flex; align-items: center; gap: 4px; color: #f59e0b; border-color: rgba(245, 158, 11, 0.4);" title="Generate & Print Item Sticker (100mm x 50mm)">
                                                <i data-lucide="tag" style="width: 13px; height: 13px;"></i> Sticker
                                            </button>

                                            <!-- Customer Portal Button -->
                                            <button type="button" class="btn btn-secondary" onclick="window.openCustomerPortal('\${order.id}')" style="padding: 0.35rem 0.65rem; font-size: 0.78rem; display: inline-flex; align-items: center; gap: 4px; color: #38bdf8; border-color: rgba(56, 189, 248, 0.4);" title="Launch Customer Tracking Portal View">
                                                <i data-lucide="external-link" style="width: 13px; height: 13px;"></i> Portal
                                            </button>

                                            <!-- WhatsApp Button -->
                                            <button type="button" class="btn btn-secondary" onclick="window.dispatchOrderWhatsApp('\${order.id}')" style="padding: 0.35rem 0.65rem; font-size: 0.78rem; display: inline-flex; align-items: center; gap: 4px; color: #22c55e; border-color: rgba(34, 197, 94, 0.4);" title="Auto-dispatch WhatsApp Notification with credentials">
                                                <i data-lucide="message-circle" style="width: 13px; height: 13px;"></i> WhatsApp
                                            </button>

                                            <!-- Advance Stage Button -->
                                            <button type="button" class="btn btn-primary" onclick="window.openAdvanceStageModal('\${order.id}')" style="padding: 0.35rem 0.65rem; font-size: 0.78rem; display: inline-flex; align-items: center; gap: 4px;" title="Advance Order Production Stage">
                                                <i data-lucide="step-forward" style="width: 13px; height: 13px;"></i> Stage
                                            </button>
                                        </div>
                                    </td>`;

const newVerticalActions = `                                    <!-- Actions (Compact 3-Dot Vertical Menu) -->
                                    <td style="padding: 0.9rem 1rem; text-align: right; position: relative;" onclick="event.stopPropagation();">
                                        <div style="position: relative; display: inline-block;">
                                            <button type="button" class="btn btn-secondary" onclick="window.toggleOrderRowMenu('\${order.id}')" style="padding: 0.35rem 0.55rem; font-size: 1rem; line-height: 1; border-radius: 6px;" title="Order Actions">
                                                ⋮
                                            </button>
                                            <div id="order-row-menu-\${order.id}" class="order-action-dropdown" style="display: none; position: absolute; right: 0; top: calc(100% + 4px); background: #0f172a; border: 1.5px solid #334155; border-radius: 8px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); z-index: 1000; min-width: 200px; text-align: left; padding: 4px 0; font-size: 0.82rem;">
                                                <button type="button" onclick="window.openAdvanceStageModal('\${order.id}'); window.closeAllOrderRowMenus();" style="width: 100%; text-align: left; padding: 8px 12px; background: transparent; border: none; color: #38bdf8; cursor: pointer; display: flex; align-items: center; gap: 8px; font-weight: 600;">
                                                    <i data-lucide="step-forward" style="width: 14px; height: 14px;"></i> Advance Stage
                                                </button>
                                                <button type="button" onclick="window.openCustomerPortal('\${order.id}'); window.closeAllOrderRowMenus();" style="width: 100%; text-align: left; padding: 8px 12px; background: transparent; border: none; color: \${isPortalActive ? '#4ade80' : '#94a3b8'}; cursor: pointer; display: flex; align-items: center; justify-content: space-between; font-weight: 600;">
                                                    <span style="display: flex; align-items: center; gap: 8px;">
                                                        <i data-lucide="external-link" style="width: 14px; height: 14px;"></i> Customer Portal
                                                    </span>
                                                    <span style="font-size: 0.65rem; padding: 1px 6px; border-radius: 4px; background: \${isPortalActive ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}; color: \${isPortalActive ? '#4ade80' : '#f87171'};">\${isPortalActive ? 'Active' : 'Disabled'}</span>
                                                </button>
                                                <button type="button" onclick="window.openItemStickerModal('\${order.id}'); window.closeAllOrderRowMenus();" style="width: 100%; text-align: left; padding: 8px 12px; background: transparent; border: none; color: #f59e0b; cursor: pointer; display: flex; align-items: center; gap: 8px; font-weight: 600;">
                                                    <i data-lucide="tag" style="width: 14px; height: 14px;"></i> Print Stickers (8/A4)
                                                </button>
                                                <button type="button" onclick="window.openUniversalShareModal({ type: 'order', id: '\${order.id}', title: 'Order \${order.orderNumber || order.id}' }); window.closeAllOrderRowMenus();" style="width: 100%; text-align: left; padding: 8px 12px; background: transparent; border: none; color: #a855f7; cursor: pointer; display: flex; align-items: center; gap: 8px; font-weight: 600;">
                                                    <i data-lucide="share-2" style="width: 14px; height: 14px;"></i> Universal Share
                                                </button>
                                                <div style="border-top: 1px solid #1e293b; margin: 4px 0;"></div>
                                                <button type="button" onclick="window.deleteOrder('\${order.id}'); window.closeAllOrderRowMenus();" style="width: 100%; text-align: left; padding: 8px 12px; background: transparent; border: none; color: #ef4444; cursor: pointer; display: flex; align-items: center; gap: 8px; font-weight: 600;">
                                                    <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i> Delete Order
                                                </button>
                                            </div>
                                        </div>
                                    </td>`;

if (ordersCode.includes(oldPortalAndActions)) {
  ordersCode = ordersCode.replace(oldPortalAndActions, newVerticalActions);
  console.log('Orders table row actions replaced with 3-dot vertical menu!');
} else {
  console.log('Warning: oldPortalAndActions not found');
}

// C. Make Create Manual Order Full-Screen layout
const oldManualModal = `<div class="glass-panel" style="width: 520px; max-width: 95vw; background: #090e17; border: 1.5px solid var(--glass-border); border-radius: 14px; padding: 1.75rem; color: #f8fafc;">`;
const newManualModal = `<div class="glass-panel" style="width: 960px; max-width: 96vw; max-height: 92vh; overflow-y: auto; background: #090e17; border: 1.5px solid rgba(56, 189, 248, 0.4); border-radius: 16px; padding: 2.2rem; color: #f8fafc; box-shadow: 0 25px 80px rgba(0,0,0,0.95);">`;

ordersCode = ordersCode.replace(oldManualModal, newManualModal);

fs.writeFileSync('js/modules/orders.js', ordersCode, 'utf8');
console.log('orders.js saved successfully');

// 2. Update js/modules/find.js for Item Sticker modal Preview button
let findCode = fs.readFileSync('js/modules/find.js', 'utf8');

const oldStickerFooter = `<button type="button" class="btn btn-secondary" onclick="window.downloadItemStickerPDF('\${order.id}')" style="font-size: 0.8rem; padding: 0.55rem 1rem; color: #38bdf8; border-color: rgba(56, 189, 248, 0.4);">
                        <i data-lucide="download" style="width: 14px; height: 14px;"></i> Download PDF (100x50mm)
                    </button>`;

const newStickerFooter = `<button type="button" class="btn btn-secondary" onclick="window.toggleStickerSheetPreview('\${order.id}')" style="font-size: 0.8rem; padding: 0.55rem 0.85rem; color: #a855f7; border-color: rgba(168, 85, 247, 0.4);" title="8 Stickers per A4 Page Paginated Preview">
                        <i data-lucide="layout-grid" style="width: 14px; height: 14px;"></i> Preview (8/Sheet)
                    </button>
                    <button type="button" class="btn btn-secondary" onclick="window.downloadItemStickerPDF('\${order.id}')" style="font-size: 0.8rem; padding: 0.55rem 0.85rem; color: #38bdf8; border-color: rgba(56, 189, 248, 0.4);">
                        <i data-lucide="download" style="width: 14px; height: 14px;"></i> Download PDF
                    </button>`;

if (findCode.includes(oldStickerFooter)) {
  findCode = findCode.replace(oldStickerFooter, newStickerFooter);
  console.log('Item sticker modal footer updated with Preview (8/Sheet)!');
} else {
  console.log('Warning: oldStickerFooter not found in find.js');
}

// Add window.toggleStickerSheetPreview helper to find.js if not present
if (!findCode.includes('window.toggleStickerSheetPreview')) {
  findCode += `\n
window.toggleStickerSheetPreview = (orderId) => {
    const host = document.getElementById('itemStickerPreviewHost');
    if (!host) return;
    if (host.getAttribute('data-view') === 'sheet') {
        host.setAttribute('data-view', 'single');
        const store = window.Store || Store;
        const order = (store.state.orders || []).find(o => o.id === orderId) || { id: orderId, customer: 'Customer', items: 'Sliding Window' };
        host.innerHTML = renderItemStickerHTML({
            customer: order.customer,
            item: order.items,
            size: '1800 mm × 1200 mm',
            orderId: order.id,
            date: order.date
        });
    } else {
        host.setAttribute('data-view', 'sheet');
        host.innerHTML = '<div id=\"sticker-sheet-container\"></div>';
        if (window.renderPaginatedStickerSheet) {
            window.renderPaginatedStickerSheet(orderId, 0);
        }
    }
    if (window.lucide) window.lucide.createIcons();
};
`;
}

fs.writeFileSync('js/modules/find.js', findCode, 'utf8');
console.log('find.js saved successfully');
