const fs = require('fs');
let code = fs.readFileSync('js/modules/production.js', 'utf8');

// 1. Add compact back button & module title icon
const oldHeader = `<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
            <div>
                <h1>Production Floor</h1>
                <p style="color: var(--color-text-muted);">Track real-time status of manufacturing orders type</p>
            </div>`;

const newHeader = `${'${window.renderCompactBackButton ? window.renderCompactBackButton(\'dashboard\') : \'\'}'}
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; margin-top: 0.5rem;">
            <div>
                <h1 style="display: flex; align-items: center; gap: 0.65rem;">
                    <span class="module-title-icon" style="display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 10px; background: rgba(56, 189, 248, 0.16); color: #38bdf8;">
                        <i data-lucide="factory" style="width: 20px; height: 20px;"></i>
                    </span>
                    Production Floor
                </h1>
                <p style="color: var(--color-text-muted); margin: 3px 0 0;">Track real-time status of manufacturing orders</p>
            </div>`;

code = code.replace(oldHeader, newHeader);

// 2. Wrap window.updateStatus with centered confirmation modal
const oldUpdateStatusHead = `    window.updateStatus = (orderId, newStepIndex) => {
        const store = window.Store || Store;
        const activeUser = (typeof store.getActiveUser === 'function') ? store.getActiveUser() : { isSuperAdmin: true, name: 'Admin' };
        const order = store.state.productionOrders.find(o => o.id === orderId);

        if (order && newStepIndex < stages.length) {
            const nextStageLabel = stages[newStepIndex].label;`;

const newUpdateStatusHead = `    window.updateStatus = (orderId, newStepIndex, confirmed = false) => {
        const store = window.Store || Store;
        const order = store.state.productionOrders.find(o => o.id === orderId);
        if (!order || newStepIndex >= stages.length) return;
        const nextStageLabel = stages[newStepIndex].label;

        if (!confirmed) {
            window.openStageTransitionConfirmModal(order, nextStageLabel, () => {
                window.updateStatus(orderId, newStepIndex, true);
            });
            return;
        }

        const activeUser = (typeof store.getActiveUser === 'function') ? store.getActiveUser() : { isSuperAdmin: true, name: 'Admin' };
        if (order && newStepIndex < stages.length) {`;

code = code.replace(oldUpdateStatusHead, newUpdateStatusHead);

// 3. Add window.openStageTransitionConfirmModal
if (!code.includes('window.openStageTransitionConfirmModal')) {
  const modalHelper = [
    "",
    "window.openStageTransitionConfirmModal = (order, targetStage, onConfirm) => {",
    "    const existing = document.getElementById('stage-confirm-modal');",
    "    if (existing) existing.remove();",
    "    const modal = document.createElement('div');",
    "    modal.id = 'stage-confirm-modal';",
    "    modal.className = 'modal-backdrop animate-fade-in';",
    "    modal.style.cssText = 'position: fixed; inset: 0; background: rgba(0, 0, 0, 0.82); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 100098; padding: 1.5rem;';",
    "    modal.innerHTML = `",
    "        <div class=\"glass-panel\" style=\"width: 440px; max-width: 95vw; background: #0f172a; border: 1.5px solid rgba(56, 189, 248, 0.45); border-radius: 14px; padding: 1.75rem; text-align: center; color: #f8fafc; box-shadow: 0 25px 70px rgba(0,0,0,0.9);\">",
    "            <div style=\"width: 52px; height: 52px; border-radius: 50%; background: rgba(56, 189, 248, 0.16); border: 1.5px solid #38bdf8; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.25rem; color: #38bdf8;\">",
    "                <i data-lucide=\"arrow-right-circle\" style=\"width: 26px; height: 26px;\"></i>",
    "            </div>",
    "            <h3 style=\"margin: 0 0 0.5rem; font-size: 1.25rem; font-weight: 800;\">Advance Order Stage?</h3>",
    "            <p style=\"color: #94a3b8; font-size: 0.86rem; margin: 0 0 1.25rem; line-height: 1.5;\">",
    "                Move order to <strong><span style=\"color: #38bdf8;\">${targetStage}</span></strong>?",
    "            </p>",
    "            <div style=\"background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 0.85rem; margin-bottom: 1.5rem; text-align: left; font-size: 0.82rem;\">",
    "                <div style=\"display: flex; justify-content: space-between; margin-bottom: 6px;\">",
    "                    <span style=\"color: #94a3b8;\">Order ID:</span>",
    "                    <strong style=\"color: #f8fafc;\">${order.id}</strong>",
    "                </div>",
    "                <div style=\"display: flex; justify-content: space-between;\">",
    "                    <span style=\"color: #94a3b8;\">Customer:</span>",
    "                    <strong style=\"color: #34d399;\">${order.client || 'Valued Customer'}</strong>",
    "                </div>",
    "            </div>",
    "            <div style=\"display: flex; justify-content: center; gap: 1rem;\">",
    "                <button type=\"button\" class=\"btn btn-secondary\" id=\"stage-confirm-cancel-btn\" style=\"padding: 0.6rem 1.4rem;\">Cancel</button>",
    "                <button type=\"button\" class=\"btn btn-primary\" id=\"stage-confirm-ok-btn\" style=\"padding: 0.6rem 1.8rem; font-weight: 700; background: linear-gradient(135deg, #0284c7, #2563eb); border: 1px solid #38bdf8;\">OK</button>",
    "            </div>",
    "        </div>",
    "    `;",
    "    document.body.appendChild(modal);",
    "    if (window.lucide) window.lucide.createIcons();",
    "    const close = () => {",
    "        document.removeEventListener('keydown', handleKey);",
    "        modal.remove();",
    "    };",
    "    const confirmAction = () => {",
    "        close();",
    "        if (onConfirm) onConfirm();",
    "    };",
    "    const handleKey = (e) => {",
    "        if (e.key === 'Enter') {",
    "            e.preventDefault();",
    "            confirmAction();",
    "        } else if (e.key === 'Escape') {",
    "            close();",
    "        }",
    "    };",
    "    document.addEventListener('keydown', handleKey);",
    "    document.getElementById('stage-confirm-ok-btn').onclick = confirmAction;",
    "    document.getElementById('stage-confirm-cancel-btn').onclick = close;",
    "};"
  ].join('\n');
  code += modalHelper;
}

fs.writeFileSync('js/modules/production.js', code, 'utf8');
console.log('production.js updated successfully');
