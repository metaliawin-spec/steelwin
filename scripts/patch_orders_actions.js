const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'js', 'modules', 'orders.js');
let content = fs.readFileSync(filePath, 'utf8');

const targetBlock = `<td style="padding: 0.9rem 1rem; text-align: right;">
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

const replacement = `<td style="padding: 0.75rem 1rem; text-align: center; position: relative;" onclick="event.stopPropagation()">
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

if (content.includes(targetBlock)) {
    content = content.replace(targetBlock, replacement);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('✓ Successfully replaced order actions with Vertical 3-Dot Action Menu');
} else {
    console.log('Target block not matched directly, inspecting...');
}
