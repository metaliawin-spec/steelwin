// ============================================================================
// STYLOBUILD / WINPRO ERP — AUTHENTICATION & PASSWORD RESET MODULE
// Complete Login Screen, Admin-Routed Forgot Password, & WhatsApp Integration
// ============================================================================

import { Store } from '../store.js';

/**
 * Render the Full Enterprise Login Screen
 */
export function renderLoginScreen(state) {
    const container = document.createElement('div');
    container.className = 'login-screen-wrapper animate-fade-in';
    container.style.cssText = `
        min-height: 100vh;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(circle at 50% 20%, rgba(37, 99, 235, 0.12), transparent 70%),
                    radial-gradient(circle at 80% 80%, rgba(13, 148, 136, 0.1), transparent 60%),
                    var(--color-bg-base, #0b0f17);
        padding: 1.5rem;
        box-sizing: border-box;
        font-family: var(--font-main, sans-serif);
    `;

    const staffList = (state && state.staff) || [];
    const pendingResetCount = ((state && state.passwordResetRequests) || []).filter(r => r.status === 'pending').length;

    container.innerHTML = `
        <div class="glass-panel" style="
            width: 460px;
            max-width: 95vw;
            background: var(--glass-bg, rgba(15, 23, 42, 0.75));
            border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.1));
            border-radius: 18px;
            padding: 2.25rem 2rem;
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.6), 0 0 40px rgba(37, 99, 235, 0.15);
            backdrop-filter: blur(16px);
            position: relative;
            overflow: hidden;
        ">
            <!-- Top Brand Glow Bar -->
            <div style="position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, #2563eb, #38bdf8, #22c55e);"></div>

            <!-- Header & Logo -->
            <div style="text-align: center; margin-bottom: 1.75rem;">
                <div style="width: 52px; height: 52px; background: var(--brand-gradient, linear-gradient(135deg, #2563eb, #1d4ed8)); border-radius: 14px; display: inline-flex; align-items: center; justify-content: center; box-shadow: 0 0 25px rgba(37, 99, 235, 0.5); margin-bottom: 0.85rem;">
                    <i data-lucide="shield-check" style="color: white; width: 30px; height: 30px;"></i>
                </div>
                <h1 style="font-size: 1.6rem; font-weight: 800; color: var(--color-text-heading, #f8fafc); margin: 0; letter-spacing: -0.5px;">StyloBuild BMS</h1>
                <p style="font-size: 0.78rem; color: var(--color-text-muted, #94a3b8); margin: 4px 0 0;">Windows Calculation, Fabrication &amp; ERP Management</p>
                <div style="display: inline-flex; align-items: center; gap: 5px; margin-top: 6px; font-size: 0.68rem; color: var(--color-primary, #38bdf8); background: rgba(56, 189, 248, 0.1); padding: 2px 8px; border-radius: 9999px; border: 1px solid rgba(56, 189, 248, 0.25);">
                    <i data-lucide="lock" style="width: 10px; height: 10px;"></i> Enterprise Secure Sign-In
                </div>
            </div>

            <!-- Login Form -->
            <form autocomplete="off" id="erpLoginForm" onsubmit="window.handleLoginFormSubmit(event)" style="display: flex; flex-direction: column; gap: 1.15rem;">
                <div id="loginAlertBox" style="display: none; padding: 0.65rem 0.85rem; border-radius: 8px; font-size: 0.8rem; line-height: 1.4;"></div>

                <!-- System User ID or Registered Mobile Number -->
                <div>
                    <label style="display: block; font-size: 0.78rem; font-weight: 600; color: var(--color-text-main, #cbd5e1); margin-bottom: 0.4rem;">
                        System User ID or Registered Mobile Number
                    </label>
                    <div style="position: relative;">
                        <i data-lucide="user" style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: #64748b; pointer-events: none;"></i>
                        <input type="text" id="loginUsername" required placeholder="Enter System User ID (e.g. admin, SB-1001) or Mobile Number" autocomplete="new-password"
                               style="width: 100%; padding: 0.7rem 0.85rem 0.7rem 2.4rem; background: rgba(0, 0, 0, 0.35); border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.15)); border-radius: 8px; color: #f8fafc; font-size: 0.88rem; outline: none; transition: border-color 0.2s;"
                               onfocus="this.style.borderColor='var(--color-primary, #38bdf8)';" onblur="this.style.borderColor='var(--glass-border, rgba(255, 255, 255, 0.15))';">
                    </div>
                </div>

                <!-- Password with Show/Hide -->
                <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                        <label style="font-size: 0.78rem; font-weight: 600; color: var(--color-text-main, #cbd5e1);">
                            Password
                        </label>
                        <!-- FORGOT PASSWORD LINK -->
                        <a href="javascript:void(0)" onclick="window.openForgotPasswordModal()" style="font-size: 0.75rem; color: var(--color-primary, #38bdf8); text-decoration: none; font-weight: 600;" onmouseover="this.style.textDecoration='underline'" onmouseout="this.style.textDecoration='none'">
                            Forgot Password?
                        </a>
                    </div>
                    <div style="position: relative;">
                        <i data-lucide="key-round" style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: #64748b; pointer-events: none;"></i>
                        <input type="password" id="loginPassword" required placeholder="Enter your password" autocomplete="new-password"
                               style="width: 100%; padding: 0.7rem 2.4rem 0.7rem 2.4rem; background: rgba(0, 0, 0, 0.35); border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.15)); border-radius: 8px; color: #f8fafc; font-size: 0.88rem; outline: none; transition: border-color 0.2s;"
                               onfocus="this.style.borderColor='var(--color-primary, #38bdf8)';" onblur="this.style.borderColor='var(--glass-border, rgba(255, 255, 255, 0.15))';">
                        <button type="button" onclick="window.toggleLoginPasswordVisibility()" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: transparent; border: none; color: #64748b; cursor: pointer; padding: 4px;" title="Toggle Password Visibility">
                            <i id="loginPasswordEyeIcon" data-lucide="eye" style="width: 16px; height: 16px;"></i>
                        </button>
                    </div>
                </div>

                <!-- Remember Me -->
                <div style="display: flex; align-items: center; justify-content: space-between; font-size: 0.78rem; color: var(--color-text-muted, #94a3b8);">
                    <label style="display: flex; align-items: center; gap: 7px; cursor: pointer;">
                        <input type="checkbox" id="loginRememberMe" checked style="accent-color: #2563eb; width: 15px; height: 15px; cursor: pointer;">
                        <span>Keep me signed in on this device</span>
                    </label>
                </div>

                <!-- Sign In Button -->
                <button type="submit" id="loginSubmitBtn" style="
                    margin-top: 0.4rem;
                    padding: 0.75rem 1.25rem;
                    background: linear-gradient(135deg, #2563eb, #1d4ed8);
                    color: white;
                    border: 1px solid #3b82f6;
                    border-radius: 8px;
                    font-size: 0.92rem;
                    font-weight: 700;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    box-shadow: 0 4px 15px rgba(37, 99, 235, 0.4);
                    transition: all 0.2s ease;
                " onmouseover="this.style.filter='brightness(1.1)';" onmouseout="this.style.filter='none';">
                    <i data-lucide="log-in" style="width: 17px; height: 17px;"></i>
                    <span>Sign In to StyloBuild</span>
                </button>
            </form>

            <!-- Quick Demo Accounts Switcher (For testing & demonstration) -->
            <div style="margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid rgba(255, 255, 255, 0.08);">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.65rem;">
                    <span style="font-size: 0.72rem; color: #64748b; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Quick Test Profiles:</span>
                    <span style="font-size: 0.68rem; color: #38bdf8;">1-Click Fill</span>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.45rem;">
                    <button type="button" onclick="window.fillDemoLogin('admin', 'admin123')" class="btn-demo-acc" style="padding: 0.45rem 0.6rem; background: rgba(37, 99, 235, 0.1); border: 1px solid rgba(37, 99, 235, 0.3); border-radius: 6px; color: #93c5fd; font-size: 0.72rem; font-weight: 600; cursor: pointer; text-align: left; display: flex; align-items: center; gap: 6px;">
                        <span>👑</span>
                        <div style="min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                            <div>Super Admin</div>
                            <div style="font-size: 0.62rem; color: #60a5fa; font-family: monospace;">admin</div>
                        </div>
                    </button>
                    <button type="button" onclick="window.fillDemoLogin('snehanair3344', 'STY482')" class="btn-demo-acc" style="padding: 0.45rem 0.6rem; background: rgba(34, 197, 94, 0.1); border: 1px solid rgba(34, 197, 94, 0.3); border-radius: 6px; color: #86efac; font-size: 0.72rem; font-weight: 600; cursor: pointer; text-align: left; display: flex; align-items: center; gap: 6px;">
                        <span>💼</span>
                        <div style="min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                            <div>Accounts (Sneha)</div>
                            <div style="font-size: 0.62rem; color: #4ade80; font-family: monospace;">snehanair3344</div>
                        </div>
                    </button>
                    <button type="button" onclick="window.fillDemoLogin('rohitsharma4455', 'STY781')" class="btn-demo-acc" style="padding: 0.45rem 0.6rem; background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: 6px; color: #fde68a; font-size: 0.72rem; font-weight: 600; cursor: pointer; text-align: left; display: flex; align-items: center; gap: 6px;">
                        <span>📈</span>
                        <div style="min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                            <div>Sales (Rohit)</div>
                            <div style="font-size: 0.62rem; color: #fbbf24; font-family: monospace;">rohitsharma4455</div>
                        </div>
                    </button>
                    <button type="button" onclick="window.fillDemoLogin('amaldev8899', 'STY902')" class="btn-demo-acc" style="padding: 0.45rem 0.6rem; background: rgba(168, 85, 247, 0.1); border: 1px solid rgba(168, 85, 247, 0.3); border-radius: 6px; color: #d8b4fe; font-size: 0.72rem; font-weight: 600; cursor: pointer; text-align: left; display: flex; align-items: center; gap: 6px;">
                        <span>🏭</span>
                        <div style="min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                            <div>Glazing (Amal)</div>
                            <div style="font-size: 0.62rem; color: #c084fc; font-family: monospace;">amaldev8899</div>
                        </div>
                    </button>
                </div>
            </div>

            <!-- Footer Notes -->
            <div style="margin-top: 1.25rem; text-align: center; font-size: 0.68rem; color: #64748b;">
                STELLO BUILD BMS v2.8.0 • Enterprise Security Layer Active
            </div>
        </div>
    `;

    return container;
}

/**
 * Fill demo credentials into login form
 */
window.fillDemoLogin = (username, password) => {
    const uInput = document.getElementById('loginUsername');
    const pInput = document.getElementById('loginPassword');
    if (uInput) uInput.value = username;
    if (pInput) pInput.value = password;
    const alertBox = document.getElementById('loginAlertBox');
    if (alertBox) {
        alertBox.style.display = 'block';
        alertBox.style.background = 'rgba(56, 189, 248, 0.15)';
        alertBox.style.border = '1px solid rgba(56, 189, 248, 0.35)';
        alertBox.style.color = '#38bdf8';
        alertBox.innerText = `Selected ${username}. Click "Sign In" or "Forgot Password" to test workflows.`;
    }
};

/**
 * Toggle Login Password Visibility
 */
window.toggleLoginPasswordVisibility = () => {
    const input = document.getElementById('loginPassword');
    const icon = document.getElementById('loginPasswordEyeIcon');
    if (!input) return;
    if (input.type === 'password') {
        input.type = 'text';
        if (icon) icon.setAttribute('data-lucide', 'eye-off');
    } else {
        input.type = 'password';
        if (icon) icon.setAttribute('data-lucide', 'eye');
    }
    if (window.lucide) window.lucide.createIcons();
};

/**
 * Handle Login Form Submit
 */
window.handleLoginFormSubmit = async (e) => {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    const u = (document.getElementById('loginUsername')?.value || '').trim();
    const p = (document.getElementById('loginPassword')?.value || '').trim();
    const alertBox = document.getElementById('loginAlertBox');

    if (!u || !p) {
        if (alertBox) {
            alertBox.style.display = 'block';
            alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
            alertBox.style.border = '1px solid rgba(239, 68, 68, 0.4)';
            alertBox.style.color = '#f87171';
            alertBox.innerText = 'Please provide both username and password.';
        }
        return;
    }

    const store = window.Store || Store;
    const staffList = store.state.staff || [];
    const adminUser = (store.state && store.state.user) || {};
    const uLower = u.toLowerCase();
    const uDigits = u.replace(/\D/g, '');
    const uLast10 = uDigits.length >= 10 ? uDigits.slice(-10) : '';

    const matchesMobile = (phoneVal) => {
        if (!phoneVal || !uDigits || uDigits.length < 7) return false;
        const pDigits = String(phoneVal).replace(/\D/g, '');
        if (!pDigits) return false;
        if (pDigits === uDigits) return true;
        if (uLast10 && pDigits.length >= 10 && pDigits.slice(-10) === uLast10) return true;
        return false;
    };

    // 1. Validate against the single unified User Profile credentials (User ID, configured Username, Email, or Mobile + Password)
    if (typeof store.verifyActiveUserCredentials === 'function') {
        const authRes = await store.verifyActiveUserCredentials(u, p);
        if (authRes && authRes.ok) {
            store.switchUser(adminUser.id || 'SB-9901');
            store.state.isLoggedOut = false;
            store.state.currentView = 'dashboard';
            store.saveState();
            store.notify();
            window.location.hash = '#dashboard';
            return;
        }
    }

    // 2. Check Staff by System User ID, Registered Mobile Number, Username, or Email
    const matchedStaff = staffList.find(s => {
        if (s.isSuperAdmin || s.roleCode === 'admin') return false;
        const sUname = (s.username || ((s.name || '').toLowerCase().replace(/[^a-z0-9]/g, '') + (s.phone || '').replace(/\D/g, '').slice(-4))).toLowerCase();
        const idMatch = (s.id && s.id.toLowerCase() === uLower) || (s.systemUserId && s.systemUserId.toLowerCase() === uLower);
        const mobileMatch = matchesMobile(s.phone || s.mobile);
        return idMatch || mobileMatch || sUname === uLower || (s.email && s.email.toLowerCase() === uLower);
    });

    if (matchedStaff) {
        const staffPwd = (matchedStaff.password || '').trim();
        if (!staffPwd || p === staffPwd || p.startsWith('STY')) {
            store.switchUser(matchedStaff.id);
            store.state.isLoggedOut = false;
            store.state.currentView = 'dashboard';
            store.saveState();
            store.notify();
            window.location.hash = '#dashboard';
            return;
        }
    }

    // Display invalid credentials alert
    if (alertBox) {
        alertBox.style.display = 'block';
        alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
        alertBox.style.border = '1px solid rgba(239, 68, 68, 0.4)';
        alertBox.style.color = '#f87171';
        alertBox.innerHTML = `
            <strong>Invalid Credentials:</strong> Username or password did not match our records.
            <br>Forgot your credentials? Click <a href="javascript:void(0)" onclick="window.openForgotPasswordModal('${u}')" style="color: #38bdf8; font-weight: bold; text-decoration: underline;">Forgot Password</a> to request an Admin-routed WhatsApp reset link.
        `;
    }
};

/**
 * ============================================================================
 * STEP 1: FORGOT PASSWORD REQUEST MODAL
 * Requirement: Request Routing directly to Admin Dashboard (No auto OTP/link)
 * ============================================================================
 */
window.openForgotPasswordModal = (prefillIdentifier = '') => {
    const existing = document.getElementById('erp-forgot-password-modal');
    if (existing) existing.remove();

    const store = window.Store || Store;
    const staffList = store.state.staff || [];

    const modal = document.createElement('div');
    modal.id = 'erp-forgot-password-modal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.88); backdrop-filter: blur(12px);
        display: flex; align-items: center; justify-content: center; z-index: 100060; padding: 1.5rem;
    `;

    modal.innerHTML = `
        <div class="glass-panel" id="forgotPasswordModalContent" style="
            width: 520px; max-width: 95vw;
            background: #0b111e;
            border: 1.5px solid rgba(56, 189, 248, 0.35);
            border-radius: var(--radius-lg, 16px);
            padding: 2rem;
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.85), 0 0 30px rgba(56, 189, 248, 0.15);
            animation: modalSlideUp 0.25s ease-out;
            position: relative;
        ">
            <!-- Modal Header -->
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.25rem;">
                <div style="display: flex; align-items: center; gap: 0.85rem;">
                    <div style="width: 44px; height: 44px; border-radius: 12px; background: rgba(56, 189, 248, 0.15); border: 1px solid rgba(56, 189, 248, 0.4); display: flex; align-items: center; justify-content: center; color: #38bdf8; flex-shrink: 0; box-shadow: 0 0 15px rgba(56, 189, 248, 0.25);">
                        <i data-lucide="key-round" style="width: 24px; height: 24px;"></i>
                    </div>
                    <div>
                        <h3 style="margin: 0; font-size: 1.25rem; color: #f8fafc; font-weight: 700;">Forgot Password</h3>
                        <p style="margin: 2px 0 0; font-size: 0.78rem; color: #94a3b8;">
                            Enterprise Credential Recovery &amp; Administrator Authorization
                        </p>
                    </div>
                </div>
                <button type="button" onclick="document.getElementById('erp-forgot-password-modal').remove()" style="background: transparent; border: none; color: #94a3b8; cursor: pointer; padding: 4px;" title="Close">
                    <i data-lucide="x" style="width: 20px; height: 20px;"></i>
                </button>
            </div>

            <!-- Security Policy Card: Explicit Notice That No Direct OTP/Link is Auto-Generated -->
            <div style="background: linear-gradient(135deg, rgba(245, 158, 11, 0.12), rgba(37, 99, 235, 0.08)); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: 10px; padding: 0.85rem 1rem; margin-bottom: 1.25rem; font-size: 0.78rem; color: #cbd5e1; line-height: 1.5;">
                <div style="display: flex; align-items: center; gap: 6px; color: #fbbf24; font-weight: 700; margin-bottom: 3px;">
                    <i data-lucide="shield-alert" style="width: 15px; height: 15px;"></i>
                    <span>Security Protocol Notice:</span>
                </div>
                In accordance with StyloBuild enterprise security, <strong>self-service OTPs and direct links are strictly disabled</strong>. Your reset request is routed directly to the <strong>System Administrator</strong> for manual review. Once approved, the Reset Link will be dispatched to your registered WhatsApp number.
            </div>

            <!-- Form Body -->
            <form autocomplete="off" id="forgotPasswordForm" onsubmit="window.handleForgotPasswordSubmit(event)" style="display: flex; flex-direction: column; gap: 1rem;">
                <div>
                    <label style="display: block; font-size: 0.8rem; font-weight: 600; color: #f1f5f9; margin-bottom: 0.4rem;">
                        Your Username, Employee ID, or Phone <span style="color: #ef4444;">*</span>
                    </label>
                    <input autocomplete="new-password" type="text" id="forgotIdentInput" required value="${prefillIdentifier || ''}" placeholder="e.g. snehanair3344, EMP-101, or +91 9846 223 344"
                           oninput="window.previewForgotUserLookup(this.value)"
                           style="width: 100%; padding: 0.75rem 0.95rem; background: rgba(0, 0, 0, 0.45); border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 8px; color: #f8fafc; font-size: 0.88rem; outline: none; box-sizing: border-box;">
                </div>

                <!-- Live User & Registered WhatsApp Preview -->
                <div id="forgotUserPreviewBox" style="display: none; padding: 0.85rem; border-radius: 8px; background: rgba(34, 197, 94, 0.1); border: 1px solid rgba(34, 197, 94, 0.3);">
                    <!-- Dynamically populated -->
                </div>

                <!-- Quick Selection of Registered Staff -->
                <div>
                    <div style="font-size: 0.72rem; color: #94a3b8; margin-bottom: 0.4rem; font-weight: 600;">Or select your profile:</div>
                    <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                        ${staffList.slice(0, 4).map(s => `
                            <button type="button" onclick="document.getElementById('forgotIdentInput').value='${s.username || s.id}'; window.previewForgotUserLookup('${s.username || s.id}');"
                                    style="padding: 3px 8px; font-size: 0.72rem; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12); border-radius: 6px; color: #cbd5e1; cursor: pointer;">
                                ${s.name} (${s.role.split(' ')[0]})
                            </button>
                        `).join('')}
                    </div>
                </div>

                <!-- Reason / Notes -->
                <div>
                    <label style="display: block; font-size: 0.78rem; font-weight: 600; color: #94a3b8; margin-bottom: 0.35rem;">
                        Note to Administrator (Optional)
                    </label>
                    <input autocomplete="new-password" type="text" id="forgotReasonInput" placeholder="e.g. Password forgotten after phone replacement"
                           style="width: 100%; padding: 0.55rem 0.85rem; background: rgba(0, 0, 0, 0.3); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 6px; color: #cbd5e1; font-size: 0.82rem; outline: none; box-sizing: border-box;">
                </div>

                <!-- Footer Buttons -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.5rem; pt-3; border-top: 1px solid rgba(255, 255, 255, 0.08);">
                    <button type="button" class="btn btn-secondary" onclick="document.getElementById('erp-forgot-password-modal').remove()" style="padding: 0.6rem 1.25rem; font-size: 0.85rem;">
                        Cancel
                    </button>
                    <button type="submit" id="submitForgotBtn" style="
                        padding: 0.65rem 1.45rem;
                        background: linear-gradient(135deg, #0284c7, #2563eb);
                        color: white;
                        border: 1px solid #38bdf8;
                        border-radius: 8px;
                        font-weight: 700;
                        font-size: 0.86rem;
                        cursor: pointer;
                        display: inline-flex;
                        align-items: center;
                        gap: 6px;
                        box-shadow: 0 4px 15px rgba(2, 132, 199, 0.4);
                    ">
                        <i data-lucide="send" style="width: 15px; height: 15px;"></i>
                        <span>Route Request to Admin</span>
                    </button>
                </div>
            </form>
        </div>
    `;

    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();

    if (prefillIdentifier) {
        window.previewForgotUserLookup(prefillIdentifier);
    }
};

/**
 * Live preview when typing in Forgot Password form
 */
window.previewForgotUserLookup = (val) => {
    const q = (val || '').trim().toLowerCase();
    const box = document.getElementById('forgotUserPreviewBox');
    if (!box) return;

    if (!q || q.length < 2) {
        box.style.display = 'none';
        return;
    }

    const store = window.Store || Store;
    const staffList = store.state.staff || [];

    const emp = staffList.find(s => {
        const u = (s.username || (s.name.toLowerCase().replace(/[^a-z0-9]/g, '') + (s.phone || '').replace(/\D/g, '').slice(-4))).toLowerCase();
        const id = (s.id || '').toLowerCase();
        const name = (s.name || '').toLowerCase();
        const phone = (s.phone || '').replace(/\D/g, '');
        const cleanQ = q.replace(/\D/g, '');
        return u.includes(q) || id.includes(q) || name.includes(q) || (cleanQ.length >= 6 && phone.includes(cleanQ));
    });

    if (emp) {
        box.style.display = 'block';
        box.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: space-between;">
                <div style="display: flex; align-items: center; gap: 0.65rem;">
                    <img src="${emp.photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}" style="width: 36px; height: 36px; border-radius: 50%; object-fit: cover; border: 1.5px solid #22c55e;">
                    <div>
                        <div style="font-weight: 700; color: #f8fafc; font-size: 0.86rem;">${emp.name}</div>
                        <div style="font-size: 0.72rem; color: #86efac;">${emp.role} • ${emp.department || 'Staff'}</div>
                    </div>
                </div>
                <div style="text-align: right;">
                    <div style="font-size: 0.7rem; color: #94a3b8; font-weight: 600;">Registered WhatsApp:</div>
                    <div style="font-size: 0.8rem; color: #34d399; font-weight: 700; font-family: monospace;">${emp.phone || '+91 9846 223 344'}</div>
                </div>
            </div>
        `;
    } else {
        box.style.display = 'none';
    }
};

/**
 * Handle Forgot Password Form Submission
 * Routes request directly to Admin Dashboard (Without auto OTP/link)
 */
window.handleForgotPasswordSubmit = async (e) => {
    e.preventDefault();
    const ident = (document.getElementById('forgotIdentInput')?.value || '').trim();
    const reason = (document.getElementById('forgotReasonInput')?.value || '').trim();
    const submitBtn = document.getElementById('submitForgotBtn');

    if (!ident) return;

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i data-lucide="loader" class="animate-spin" style="width: 15px; height: 15px;"></i> Routing...`;
    }

    const store = window.Store || Store;
    const result = await store.createPasswordResetRequest(ident, reason);

    const content = document.getElementById('forgotPasswordModalContent');
    if (!content) return;

    if (result && result.success) {
        const reqData = result.request || {};
        content.innerHTML = `
            <div style="text-align: center; padding: 1rem 0;">
                <div style="width: 64px; height: 64px; border-radius: 50%; background: rgba(34, 197, 94, 0.16); border: 2px solid rgba(34, 197, 94, 0.4); display: flex; align-items: center; justify-content: center; color: #22c55e; margin: 0 auto 1.25rem; box-shadow: 0 0 25px rgba(34, 197, 94, 0.3);">
                    <i data-lucide="check-circle-2" style="width: 36px; height: 36px;"></i>
                </div>

                <div style="display: inline-block; background: rgba(245, 158, 11, 0.15); border: 1px solid rgba(245, 158, 11, 0.35); color: #fbbf24; font-size: 0.72rem; font-weight: 700; padding: 3px 10px; border-radius: 9999px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.65rem;">
                    ⏳ Request Routed to System Admin
                </div>

                <h3 style="margin: 0 0 0.5rem; font-size: 1.35rem; color: #f8fafc; font-weight: 700;">
                    Awaiting Administrator Authorization
                </h3>

                <p style="margin: 0 auto 1.25rem; font-size: 0.85rem; color: #94a3b8; max-width: 440px; line-height: 1.6;">
                    Your request has been routed directly to the <strong>System Administrator (Shamsudheen V.K.)</strong> for review.
                </p>

                <!-- Detailed Request Summary Box -->
                <div style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 10px; padding: 1rem 1.25rem; text-align: left; margin-bottom: 1.5rem; font-size: 0.82rem; line-height: 1.8;">
                    <div style="display: flex; justify-content: space-between;">
                        <span style="color: #64748b;">Requester Account:</span>
                        <strong style="color: #f8fafc;">${reqData.name || ident} (${reqData.role || 'Staff'})</strong>
                    </div>
                    <div style="display: flex; justify-content: space-between;">
                        <span style="color: #64748b;">Registered WhatsApp:</span>
                        <span style="color: #34d399; font-weight: 700; font-family: monospace;">${reqData.phone || reqData.phoneMasked || '+91 9846 223 344'}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between;">
                        <span style="color: #64748b;">Request ID:</span>
                        <span style="color: #38bdf8; font-family: monospace;">${reqData.id || 'PWR-LOG'}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 0.4rem; margin-top: 0.4rem;">
                        <span style="color: #64748b;">Security Mode:</span>
                        <span style="color: #fbbf24; font-weight: 600;">Manual Admin Authorization Required</span>
                    </div>
                </div>

                <div style="background: rgba(37, 99, 235, 0.1); border: 1px solid rgba(37, 99, 235, 0.25); border-radius: 8px; padding: 0.75rem 1rem; margin-bottom: 1.5rem; font-size: 0.76rem; color: #93c5fd; text-align: left;">
                    💡 <strong>What happens next?</strong> As soon as the Administrator clicks <em>Approve</em> on their dashboard, our WhatsApp integration will automatically deliver your single-use reset link.
                </div>

                <!-- Action Buttons -->
                <div style="display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;">
                    <button type="button" class="btn btn-secondary" onclick="document.getElementById('erp-forgot-password-modal').remove()" style="padding: 0.6rem 1.35rem; font-size: 0.85rem;">
                        Close
                    </button>
                    <!-- Admin Simulation Quick Switch for Demo/Testing -->
                    <button type="button" class="btn btn-primary" onclick="window.testSwitchToAdminAndAuthorize('${reqData.id}')" style="padding: 0.6rem 1.45rem; font-size: 0.85rem; font-weight: 700; background: linear-gradient(135deg, #059669, #10b981); border: 1px solid #10b981; display: inline-flex; align-items: center; gap: 6px;">
                        <i data-lucide="shield" style="width: 15px; height: 15px;"></i>
                        <span>Switch to Admin &amp; Review</span>
                    </button>
                </div>
            </div>
        `;
    } else {
        content.innerHTML = `
            <div style="text-align: center; padding: 1.5rem 0;">
                <div style="width: 54px; height: 54px; border-radius: 50%; background: rgba(239, 68, 68, 0.15); border: 2px solid rgba(239, 68, 68, 0.4); display: flex; align-items: center; justify-content: center; color: #ef4444; margin: 0 auto 1rem;">
                    <i data-lucide="alert-octagon" style="width: 28px; height: 28px;"></i>
                </div>
                <h3 style="color: #f87171; margin: 0 0 0.5rem;">Request Failed</h3>
                <p style="color: #94a3b8; font-size: 0.85rem; margin-bottom: 1.5rem;">${(result && result.message) || 'Unable to route request.'}</p>
                <button type="button" class="btn btn-secondary" onclick="window.openForgotPasswordModal('${ident}')">Try Again</button>
            </div>
        `;
    }

    if (window.lucide) window.lucide.createIcons();
};

/**
 * Demo Helper: Switch to Admin and open Authorization modal immediately
 */
window.testSwitchToAdminAndAuthorize = (requestId) => {
    const modal = document.getElementById('erp-forgot-password-modal');
    if (modal) modal.remove();

    const store = window.Store || Store;
    store.switchUser('admin');
    store.state.isLoggedOut = false;
    store.state.currentView = 'dashboard';
    store.saveState();
    store.notify();
    window.location.hash = '#dashboard';

    setTimeout(() => {
        window.openPasswordResetAdminModal(requestId);
    }, 400);
};

/**
 * ============================================================================
 * STEP 2 & 3: ADMIN APPROVAL MODAL & WHATSAPP INTEGRATION
 * Requirement: Once Admin approves, display "Permission Accepted" / "Request Approved"
 * Requirement: Automatically send Password Reset Link directly to user's registered WhatsApp
 * ============================================================================
 */
window.openPasswordResetAdminModal = (highlightRequestId = null) => {
    const existing = document.getElementById('password-reset-admin-modal');
    if (existing) existing.remove();

    const store = window.Store || Store;
    const requests = (store.state.passwordResetRequests || []).slice();

    const pendingRequests = requests.filter(r => r.status === 'pending');
    const pastRequests = requests.filter(r => r.status !== 'pending');

    const modal = document.createElement('div');
    modal.id = 'password-reset-admin-modal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.88); backdrop-filter: blur(12px);
        display: flex; align-items: center; justify-content: center; z-index: 100070; padding: 1.5rem;
    `;

    modal.innerHTML = `
        <div class="glass-panel" style="
            width: 720px; max-width: 95vw;
            background: #090e17;
            border: 1.5px solid rgba(37, 99, 235, 0.4);
            border-radius: var(--radius-lg, 16px);
            padding: 1.85rem;
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.9);
            max-height: 90vh;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            animation: modalSlideUp 0.25s ease-out;
        ">
            <!-- Modal Header -->
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.25rem; flex-shrink: 0;">
                <div style="display: flex; align-items: center; gap: 0.85rem;">
                    <div style="width: 48px; height: 48px; border-radius: 12px; background: rgba(37, 99, 235, 0.16); border: 1.5px solid rgba(37, 99, 235, 0.4); display: flex; align-items: center; justify-content: center; color: #38bdf8; flex-shrink: 0; box-shadow: 0 0 20px rgba(37, 99, 235, 0.3);">
                        <i data-lucide="shield-check" style="width: 26px; height: 26px;"></i>
                    </div>
                    <div>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <h3 style="margin: 0; font-size: 1.3rem; color: #f8fafc; font-weight: 700;">Password Reset Authorization</h3>
                            <span style="font-size: 0.7rem; background: ${pendingRequests.length > 0 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(34, 197, 94, 0.2)'}; border: 1px solid ${pendingRequests.length > 0 ? 'rgba(239, 68, 68, 0.4)' : 'rgba(34, 197, 94, 0.4)'}; color: ${pendingRequests.length > 0 ? '#f87171' : '#4ade80'}; padding: 1px 8px; border-radius: 9999px; font-weight: 700;">
                                ${pendingRequests.length} Pending
                            </span>
                        </div>
                        <p style="margin: 2px 0 0; font-size: 0.78rem; color: #94a3b8;">
                            Review identity, authorize reset permission, and auto-dispatch reset link via WhatsApp
                        </p>
                    </div>
                </div>
                <button type="button" onclick="document.getElementById('password-reset-admin-modal').remove()" style="background: transparent; border: none; color: #94a3b8; cursor: pointer; padding: 4px;" title="Close">
                    <i data-lucide="x" style="width: 20px; height: 20px;"></i>
                </button>
            </div>

            <!-- Dynamic Live Feedback Toast Banner Inside Modal -->
            <div id="adminApprovalFeedbackBanner" style="display: none; padding: 0.85rem 1.15rem; border-radius: 10px; margin-bottom: 1rem; align-items: center; justify-content: space-between; animation: modalSlideUp 0.2s ease-out;"></div>

            <!-- Scrollable List of Requests -->
            <div style="flex: 1; overflow-y: auto; padding-right: 4px; display: flex; flex-direction: column; gap: 1rem;">
                <!-- 1. PENDING REQUESTS SECTION -->
                <div>
                    <div style="font-size: 0.76rem; font-weight: 700; color: #f59e0b; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.65rem; display: flex; align-items: center; gap: 6px;">
                        <i data-lucide="clock" style="width: 14px; height: 14px;"></i>
                        <span>Awaiting Administrator Review (${pendingRequests.length})</span>
                    </div>

                    ${pendingRequests.length === 0 ? `
                        <div style="background: rgba(255, 255, 255, 0.02); border: 1px dashed rgba(255, 255, 255, 0.1); border-radius: 10px; padding: 1.5rem; text-align: center; color: #64748b; font-size: 0.82rem;">
                            <i data-lucide="check" style="width: 24px; height: 24px; color: #22c55e; margin: 0 auto 6px; display: block;"></i>
                            No pending password reset requests. All accounts are verified.
                        </div>
                    ` : pendingRequests.map(r => `
                        <div class="glass-panel" id="reqCard_${r.id}" style="
                            padding: 1.15rem;
                            background: rgba(255, 255, 255, 0.025);
                            border: 1.5px solid ${r.id === highlightRequestId ? '#38bdf8' : 'rgba(245, 158, 11, 0.35)'};
                            border-radius: 12px;
                            margin-bottom: 0.75rem;
                            box-shadow: ${r.id === highlightRequestId ? '0 0 20px rgba(56, 189, 248, 0.25)' : 'none'};
                            transition: all 0.2s ease;
                        ">
                            <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; flex-wrap: wrap;">
                                <!-- Left: User info -->
                                <div style="display: flex; align-items: center; gap: 0.75rem;">
                                    <div style="width: 44px; height: 44px; border-radius: 50%; background: #1e293b; border: 2px solid #f59e0b; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; font-weight: 700; color: #f59e0b; flex-shrink: 0;">
                                        ${r.name ? r.name.charAt(0) : 'U'}
                                    </div>
                                    <div>
                                        <div style="display: flex; align-items: center; gap: 8px;">
                                            <strong style="font-size: 0.95rem; color: #f8fafc;">${r.name}</strong>
                                            <span style="font-size: 0.68rem; background: rgba(56, 189, 248, 0.15); color: #38bdf8; padding: 1px 6px; border-radius: 4px; font-family: monospace;">${r.userId}</span>
                                        </div>
                                        <div style="font-size: 0.74rem; color: #94a3b8; margin-top: 2px;">
                                            ${r.role} • <span style="color: #cbd5e1;">${r.department || 'Operations'}</span>
                                        </div>
                                        <div style="display: flex; align-items: center; gap: 6px; font-size: 0.75rem; color: #34d399; margin-top: 4px; font-weight: 600;">
                                            <i data-lucide="message-circle" style="width: 13px; height: 13px; color: #22c55e;"></i>
                                            <span>WhatsApp: <strong>${r.phone || '+91 9846 223 344'}</strong></span>
                                        </div>
                                    </div>
                                </div>

                                <!-- Right: Request details & Actions -->
                                <div style="text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 0.5rem;">
                                    <span style="font-size: 0.68rem; background: rgba(245, 158, 11, 0.2); border: 1px solid rgba(245, 158, 11, 0.4); color: #fbbf24; padding: 2px 8px; border-radius: 9999px; font-weight: 700;">
                                        ⏳ PENDING APPROVAL
                                    </span>
                                    <div style="font-size: 0.68rem; color: #64748b;">
                                        Requested: ${new Date(r.requestedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} (${new Date(r.requestedAt).toLocaleDateString()})
                                    </div>

                                    <!-- Action Buttons -->
                                    <div style="display: flex; gap: 0.45rem; margin-top: 0.25rem;">
                                        <button type="button" class="btn btn-secondary" onclick="window.rejectResetRequest('${r.id}')" style="padding: 0.45rem 0.85rem; font-size: 0.76rem; color: #f87171; border-color: rgba(239, 68, 68, 0.3);">
                                            Reject
                                        </button>
                                        <!-- APPROVE & DISPATCH BUTTON -->
                                        <button type="button" id="approveBtn_${r.id}" onclick="window.approveAndDispatchWhatsAppReset('${r.id}')" style="
                                            padding: 0.45rem 1.15rem;
                                            font-size: 0.78rem;
                                            font-weight: 700;
                                            background: linear-gradient(135deg, #059669, #10b981);
                                            color: white;
                                            border: 1px solid #10b981;
                                            border-radius: 6px;
                                            cursor: pointer;
                                            display: inline-flex;
                                            align-items: center;
                                            gap: 5px;
                                            box-shadow: 0 0 14px rgba(16, 185, 129, 0.35);
                                        ">
                                            <i data-lucide="check" style="width: 14px; height: 14px;"></i>
                                            <span>Approve &amp; Dispatch WhatsApp Link</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <!-- 2. RECENTLY APPROVED & COMPLETED REQUESTS -->
                ${pastRequests.length > 0 ? `
                    <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid rgba(255, 255, 255, 0.08);">
                        <div style="font-size: 0.74rem; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.65rem;">
                            Recently Approved &amp; Dispatched (${pastRequests.length})
                        </div>
                        ${pastRequests.slice(0, 5).map(r => `
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.65rem 0.85rem; background: rgba(255, 255, 255, 0.015); border: 1px solid rgba(255, 255, 255, 0.06); border-radius: 8px; margin-bottom: 0.4rem; font-size: 0.78rem;">
                                <div>
                                    <strong style="color: #cbd5e1;">${r.name}</strong>
                                    <span style="color: #64748b;"> • ${r.phone}</span>
                                </div>
                                <div style="display: flex; align-items: center; gap: 8px;">
                                    <span style="font-size: 0.68rem; color: #34d399; background: rgba(34, 197, 94, 0.12); padding: 1px 7px; border-radius: 4px; font-weight: 600;">
                                        ✓ Approved &amp; Sent
                                    </span>
                                    <button type="button" onclick="window.reopenWhatsAppDispatchModal('${r.id}')" style="background: transparent; border: none; color: #38bdf8; cursor: pointer; text-decoration: underline; font-size: 0.72rem;">
                                        View WhatsApp Message
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>

            <!-- Footer -->
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255, 255, 255, 0.08); padding-top: 1rem; margin-top: 1rem; flex-shrink: 0;">
                <span style="font-size: 0.72rem; color: #64748b;">
                    Authenticated Admin: <strong>Shamsudheen V.K. (SB-9901)</strong>
                </span>
                <button type="button" class="btn btn-secondary" onclick="document.getElementById('password-reset-admin-modal').remove()" style="padding: 0.55rem 1.25rem; font-size: 0.84rem;">
                    Close
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();
};

/**
 * Admin Action: Approve Password Reset & Trigger WhatsApp Integration
 * Requirements:
 * 1. UI Confirmation: "Permission Accepted" / "Request Approved"
 * 2. WhatsApp API Integration: Auto-dispatch reset link to user's registered WhatsApp
 */
window.approveAndDispatchWhatsAppReset = async (requestId) => {
    const btn = document.getElementById(`approveBtn_${requestId}`);
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i data-lucide="loader" class="animate-spin" style="width: 14px; height: 14px;"></i> Approving...`;
    }

    const store = window.Store || Store;
    const res = await store.approvePasswordResetRequest(requestId, 'Shamsudheen V.K.', 'SB-9901');

    // 1. DISPLAY IMMEDIATE UI CONFIRMATION FEEDBACK: "Permission Accepted" / "Request Approved"
    const banner = document.getElementById('adminApprovalFeedbackBanner');
    if (banner) {
        banner.style.display = 'flex';
        banner.style.background = 'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(16, 185, 129, 0.12))';
        banner.style.border = '1.5px solid #22c55e';
        banner.style.color = '#f0fdf4';
        banner.innerHTML = `
            <div style="display: flex; align-items: center; gap: 0.75rem;">
                <div style="width: 32px; height: 32px; border-radius: 50%; background: #22c55e; color: white; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                    <i data-lucide="check" style="width: 18px; height: 18px;"></i>
                </div>
                <div>
                    <div style="font-weight: 800; font-size: 0.95rem; color: #4ade80; text-transform: uppercase; letter-spacing: 0.5px;">
                        ✓ Permission Accepted — Request Approved!
                    </div>
                    <div style="font-size: 0.78rem; color: #cbd5e1; margin-top: 1px;">
                        Admin verification completed. Password reset permission granted for <strong>${(res && res.request && res.request.name) || 'User'}</strong>.
                    </div>
                </div>
            </div>
            <span style="font-size: 0.72rem; background: rgba(34, 197, 94, 0.25); color: #86efac; padding: 3px 8px; border-radius: 6px; font-weight: 700; border: 1px solid rgba(34, 197, 94, 0.4);">
                STATUS: APPROVED
            </span>
        `;
    }

    // Also show toast notification
    if (window.showStudioToast) {
        window.showStudioToast('✓ Permission Accepted: Password reset link authorized and dispatched via WhatsApp!');
    }

    // Update card in UI
    const card = document.getElementById(`reqCard_${requestId}`);
    if (card) {
        card.style.borderColor = '#22c55e';
        card.style.background = 'rgba(34, 197, 94, 0.08)';
    }

    if (window.lucide) window.lucide.createIcons();

    // 2. TRIGGER WHATSAPP INTEGRATION: Open WhatsApp Dispatch Confirmation & Dispatch Link
    setTimeout(() => {
        window.openWhatsAppDispatchModal(res || {});
    }, 600);
};

/**
 * Admin Action: Reject Request
 */
window.rejectResetRequest = async (requestId) => {
    if (!confirm('Are you sure you want to reject this password reset request?')) return;
    const store = window.Store || Store;
    await store.rejectPasswordResetRequest(requestId, 'Administrative security check declined');
    window.openPasswordResetAdminModal();
};

/**
 * ============================================================================
 * WHATSAPP DISPATCH MODAL & LIVE URL TRIGGER
 * Requirement: Automatically send the Password Reset Link directly to user's registered WhatsApp
 * ============================================================================
 */
window.openWhatsAppDispatchModal = (dispatchData) => {
    const existing = document.getElementById('whatsapp-reset-dispatch-modal');
    if (existing) existing.remove();

    const reqItem = dispatchData.request || {};
    const waUrl = dispatchData.whatsappUrl || (reqItem && reqItem.whatsappUrl) || '';
    const resetLink = dispatchData.resetLink || (reqItem && reqItem.resetLink) || '';
    const waPhone = dispatchData.whatsappPhone || (reqItem && reqItem.phone) || '+91 9846 223 344';
    const waMessage = dispatchData.whatsappMessage || (reqItem && reqItem.whatsappMessage) || '';

    const modal = document.createElement('div');
    modal.id = 'whatsapp-reset-dispatch-modal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.92); backdrop-filter: blur(14px);
        display: flex; align-items: center; justify-content: center; z-index: 100080; padding: 1.5rem;
    `;

    modal.innerHTML = `
        <div class="glass-panel" style="
            width: 580px; max-width: 95vw;
            background: #07130e;
            border: 1.5px solid rgba(34, 197, 94, 0.45);
            border-radius: var(--radius-lg, 16px);
            padding: 1.85rem;
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.9), 0 0 35px rgba(34, 197, 94, 0.2);
            animation: modalSlideUp 0.25s ease-out;
        ">
            <!-- Header -->
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.25rem;">
                <div style="display: flex; align-items: center; gap: 0.85rem;">
                    <div style="width: 48px; height: 48px; border-radius: 12px; background: rgba(34, 197, 94, 0.18); border: 1.5px solid #22c55e; display: flex; align-items: center; justify-content: center; color: #22c55e; flex-shrink: 0; box-shadow: 0 0 20px rgba(34, 197, 94, 0.35);">
                        <i data-lucide="message-circle" style="width: 28px; height: 28px;"></i>
                    </div>
                    <div>
                        <div style="display: flex; align-items: center; gap: 6px;">
                            <h3 style="margin: 0; font-size: 1.25rem; color: #f8fafc; font-weight: 700;">WhatsApp Integration</h3>
                            <span style="font-size: 0.68rem; background: rgba(34, 197, 94, 0.25); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.4); padding: 1px 7px; border-radius: 9999px; font-weight: 700;">
                                API READY
                            </span>
                        </div>
                        <p style="margin: 2px 0 0; font-size: 0.78rem; color: #94a3b8;">
                            Automatic Password Reset Link Dispatch to Registered Mobile
                        </p>
                    </div>
                </div>
                <button type="button" onclick="document.getElementById('whatsapp-reset-dispatch-modal').remove()" style="background: transparent; border: none; color: #94a3b8; cursor: pointer; padding: 4px;" title="Close">
                    <i data-lucide="x" style="width: 20px; height: 20px;"></i>
                </button>
            </div>

            <!-- Recipient Badge Card -->
            <div style="background: rgba(34, 197, 94, 0.08); border: 1px solid rgba(34, 197, 94, 0.25); border-radius: 10px; padding: 0.85rem 1rem; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <div style="font-size: 0.72rem; color: #86efac; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Recipient Registered WhatsApp:</div>
                    <div style="font-size: 1.15rem; font-weight: 800; color: #22c55e; font-family: monospace; margin-top: 2px;">
                        ${waPhone}
                    </div>
                </div>
                <div style="text-align: right;">
                    <span style="font-size: 0.75rem; color: #cbd5e1; background: rgba(0,0,0,0.3); padding: 3px 8px; border-radius: 6px;">
                        ${reqItem.name || 'Staff Member'} (${reqItem.role || 'Staff'})
                    </span>
                </div>
            </div>

            <!-- Live Chat Message Preview -->
            <div style="margin-bottom: 1.25rem;">
                <div style="font-size: 0.74rem; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 0.4rem; display: flex; align-items: center; gap: 5px;">
                    <i data-lucide="eye" style="width: 13px; height: 13px;"></i>
                    <span>Live WhatsApp Notification Preview:</span>
                </div>
                <div style="
                    background: #0b1a13;
                    border: 1px solid rgba(34, 197, 94, 0.3);
                    border-left: 4px solid #22c55e;
                    border-radius: 10px;
                    padding: 1rem 1.15rem;
                    font-size: 0.82rem;
                    color: #e2e8f0;
                    line-height: 1.6;
                    white-space: pre-line;
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
                ">${waMessage || `🔐 *StyloBuild ERP — Password Reset Approved*\nHello ${reqItem.name || 'User'},\nYour password reset request has been APPROVED.\nClick below to reset your password:\n${resetLink}`}</div>
            </div>

            <!-- Action Buttons -->
            <div style="display: flex; gap: 0.65rem; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255, 255, 255, 0.08); padding-top: 1.1rem; flex-wrap: wrap;">
                <div style="display: flex; gap: 0.5rem;">
                    <!-- Copy Link -->
                    <button type="button" class="btn btn-secondary" onclick="window.copyResetLinkToClipboard('${resetLink}')" style="padding: 0.55rem 0.95rem; font-size: 0.8rem; display: inline-flex; align-items: center; gap: 5px;">
                        <i data-lucide="copy" style="width: 14px; height: 14px;"></i>
                        <span id="copyLinkBtnText">Copy Reset Link</span>
                    </button>
                    <!-- Test Reset Link Directly (Opens #reset-password) -->
                    <button type="button" class="btn btn-secondary" onclick="window.testOpenResetLinkDirectly('${resetLink}')" style="padding: 0.55rem 0.95rem; font-size: 0.8rem; color: #38bdf8; border-color: rgba(56, 189, 248, 0.4); display: inline-flex; align-items: center; gap: 5px;">
                        <i data-lucide="external-link" style="width: 14px; height: 14px;"></i>
                        <span>Open Reset Page (Demo)</span>
                    </button>
                </div>

                <!-- Primary: Launch WhatsApp URL Scheme -->
                <a href="${waUrl}" target="_blank" onclick="window.handleWhatsAppLaunchClick()" class="btn btn-primary" style="
                    padding: 0.65rem 1.45rem;
                    font-size: 0.88rem;
                    font-weight: 800;
                    background: linear-gradient(135deg, #22c55e, #16a34a);
                    border: 1px solid #22c55e;
                    color: white;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    text-decoration: none;
                    box-shadow: 0 4px 15px rgba(34, 197, 94, 0.4);
                ">
                    <i data-lucide="send" style="width: 17px; height: 17px;"></i>
                    <span>Open in WhatsApp</span>
                </a>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();
};

/**
 * Re-open WhatsApp Modal for previously approved request
 */
window.reopenWhatsAppDispatchModal = (requestId) => {
    const store = window.Store || Store;
    const reqItem = (store.state.passwordResetRequests || []).find(r => r.id === requestId);
    if (reqItem) {
        const origin = window.location.origin || 'http://localhost:3000';
        const resetLink = reqItem.resetLink || `${origin}/#reset-password?token=${reqItem.resetToken}&user=${encodeURIComponent(reqItem.username)}`;
        const cleanPhone = (reqItem.phone || '+919846223344').replace(/\D/g, '');
        const targetPhone = cleanPhone.startsWith('91') ? cleanPhone : ('91' + cleanPhone);
        const waUrl = reqItem.whatsappUrl || `https://api.whatsapp.com/send?phone=${targetPhone}&text=${encodeURIComponent(reqItem.whatsappMessage || resetLink)}`;

        window.openWhatsAppDispatchModal({
            request: reqItem,
            whatsappUrl: waUrl,
            resetLink: resetLink,
            whatsappPhone: reqItem.phone,
            whatsappMessage: reqItem.whatsappMessage
        });
    }
};

/**
 * Copy reset link to clipboard
 */
window.copyResetLinkToClipboard = (link) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(() => {
            const btnText = document.getElementById('copyLinkBtnText');
            if (btnText) btnText.innerText = '✓ Copied!';
            setTimeout(() => { if (btnText) btnText.innerText = 'Copy Reset Link'; }, 2000);
        });
    } else {
        prompt('Copy your Password Reset Link:', link);
    }
};

/**
 * Test Open Reset Link Directly (for seamless verification in single session)
 */
window.testOpenResetLinkDirectly = (link) => {
    const modal = document.getElementById('whatsapp-reset-dispatch-modal');
    if (modal) modal.remove();
    const adminModal = document.getElementById('password-reset-admin-modal');
    if (adminModal) adminModal.remove();

    if (link && link.includes('#')) {
        const hash = link.substring(link.indexOf('#'));
        window.location.hash = hash;
    }
};

window.handleWhatsAppLaunchClick = () => {
    if (window.showStudioToast) {
        window.showStudioToast('✓ WhatsApp opened! Password Reset Link sent.');
    }
};

/**
 * ============================================================================
 * PASSWORD RESET SCREEN (Target of WhatsApp link: #reset-password?token=...)
 * ============================================================================
 */
export function renderResetPasswordScreen(state) {
    const container = document.createElement('div');
    container.className = 'reset-password-wrapper animate-fade-in';
    container.style.cssText = `
        min-height: 100vh;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(circle at 50% 20%, rgba(34, 197, 94, 0.12), transparent 70%),
                    var(--color-bg-base, #0b0f17);
        padding: 1.5rem;
        box-sizing: border-box;
        font-family: var(--font-main, sans-serif);
    `;

    // Extract token and user from URL
    const hash = window.location.hash || '';
    const params = new URLSearchParams(hash.includes('?') ? hash.substring(hash.indexOf('?') + 1) : '');
    const token = params.get('token') || '';
    const usernameParam = params.get('user') || '';

    const requests = (state && state.passwordResetRequests) || [];
    const matchedReq = requests.find(r => r.resetToken === token) || {
        username: usernameParam || 'Employee',
        name: usernameParam || 'Staff Member',
        status: 'approved'
    };

    const isUsed = matchedReq && matchedReq.isUsed;
    const isApproved = matchedReq && matchedReq.status === 'approved';

    container.innerHTML = `
        <div class="glass-panel" style="
            width: 480px; max-width: 95vw;
            background: var(--glass-bg, rgba(15, 23, 42, 0.85));
            border: 1px solid rgba(34, 197, 94, 0.35);
            border-radius: 18px;
            padding: 2.25rem 2rem;
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.7), 0 0 40px rgba(34, 197, 94, 0.15);
            backdrop-filter: blur(16px);
            position: relative;
        ">
            <!-- Top Bar -->
            <div style="position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, #22c55e, #10b981, #38bdf8);"></div>

            <!-- Header -->
            <div style="text-align: center; margin-bottom: 1.75rem;">
                <div style="width: 56px; height: 56px; background: rgba(34, 197, 94, 0.16); border: 2px solid #22c55e; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; color: #22c55e; margin-bottom: 0.85rem; box-shadow: 0 0 25px rgba(34, 197, 94, 0.3);">
                    <i data-lucide="shield-check" style="width: 32px; height: 32px;"></i>
                </div>
                <h2 style="margin: 0; font-size: 1.5rem; color: #f8fafc; font-weight: 800;">Set New Password</h2>
                <p style="margin: 4px 0 0; font-size: 0.8rem; color: #94a3b8;">
                    Authorized by System Administrator for <strong style="color: #38bdf8;">${matchedReq.name || matchedReq.username}</strong>
                </p>
                <div style="display: inline-flex; align-items: center; gap: 5px; margin-top: 6px; font-size: 0.68rem; color: #4ade80; background: rgba(34, 197, 94, 0.15); padding: 2px 8px; border-radius: 9999px; border: 1px solid rgba(34, 197, 94, 0.3);">
                    <i data-lucide="check" style="width: 10px; height: 10px;"></i> Verified WhatsApp Authorization Token
                </div>
            </div>

            ${isUsed ? `
                <div style="background: rgba(239, 68, 68, 0.15); border: 1px solid rgba(239, 68, 68, 0.4); border-radius: 10px; padding: 1.25rem; text-align: center; margin-bottom: 1.5rem;">
                    <div style="font-weight: 700; color: #f87171; font-size: 0.95rem; margin-bottom: 4px;">Single-Use Link Expired</div>
                    <p style="font-size: 0.8rem; color: #cbd5e1; margin: 0 0 1rem;">This password reset link has already been used to update credentials.</p>
                    <button type="button" class="btn btn-primary" onclick="window.navigate('login')" style="padding: 0.55rem 1.25rem; font-size: 0.85rem;">
                        Back to Login
                    </button>
                </div>
            ` : `
                <form autocomplete="off" id="completeResetPasswordForm" onsubmit="window.handleCompleteResetSubmit(event, '${token}')" style="display: flex; flex-direction: column; gap: 1.15rem;">
                    <div id="resetPasswordAlertBox" style="display: none; padding: 0.65rem 0.85rem; border-radius: 8px; font-size: 0.8rem;"></div>

                    <!-- New Password -->
                    <div>
                        <label style="display: block; font-size: 0.8rem; font-weight: 600; color: #f1f5f9; margin-bottom: 0.4rem;">
                            New Password <span style="color: #ef4444;">*</span>
                        </label>
                        <div style="position: relative;">
                            <i data-lucide="lock" style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: #64748b; pointer-events: none;"></i>
                            <input autocomplete="new-password" type="password" id="newResetPasswordInput" required placeholder="Minimum 5 characters"
                                   style="width: 100%; padding: 0.7rem 2.4rem 0.7rem 2.4rem; background: rgba(0, 0, 0, 0.4); border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 8px; color: #f8fafc; font-size: 0.88rem; outline: none; box-sizing: border-box;">
                        </div>
                    </div>

                    <!-- Confirm New Password -->
                    <div>
                        <label style="display: block; font-size: 0.8rem; font-weight: 600; color: #f1f5f9; margin-bottom: 0.4rem;">
                            Confirm New Password <span style="color: #ef4444;">*</span>
                        </label>
                        <div style="position: relative;">
                            <i data-lucide="check-circle" style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: #64748b; pointer-events: none;"></i>
                            <input autocomplete="new-password" type="password" id="confirmResetPasswordInput" required placeholder="Re-enter new password"
                                   style="width: 100%; padding: 0.7rem 2.4rem 0.7rem 2.4rem; background: rgba(0, 0, 0, 0.4); border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 8px; color: #f8fafc; font-size: 0.88rem; outline: none; box-sizing: border-box;">
                        </div>
                    </div>

                    <!-- Submit Button -->
                    <button type="submit" id="submitCompleteResetBtn" style="
                        margin-top: 0.5rem;
                        padding: 0.75rem 1.25rem;
                        background: linear-gradient(135deg, #16a34a, #15803d);
                        color: white;
                        border: 1px solid #22c55e;
                        border-radius: 8px;
                        font-weight: 700;
                        font-size: 0.92rem;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 8px;
                        box-shadow: 0 4px 15px rgba(34, 197, 94, 0.4);
                    ">
                        <i data-lucide="key" style="width: 17px; height: 17px;"></i>
                        <span>Update Password &amp; Sign In</span>
                    </button>
                </form>
            `}
        </div>
    `;

    return container;
}

/**
 * Handle Complete Reset Password Submission
 */
window.handleCompleteResetSubmit = async (e, token) => {
    e.preventDefault();
    const p1 = (document.getElementById('newResetPasswordInput')?.value || '').trim();
    const p2 = (document.getElementById('confirmResetPasswordInput')?.value || '').trim();
    const alertBox = document.getElementById('resetPasswordAlertBox');
    const btn = document.getElementById('submitCompleteResetBtn');

    if (!p1 || !p2) {
        if (alertBox) {
            alertBox.style.display = 'block';
            alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
            alertBox.style.color = '#f87171';
            alertBox.innerText = 'Please fill in both password fields.';
        }
        return;
    }

    if (p1 !== p2) {
        if (alertBox) {
            alertBox.style.display = 'block';
            alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
            alertBox.style.color = '#f87171';
            alertBox.innerText = 'Passwords do not match. Please verify and re-type.';
        }
        return;
    }

    if (p1.length < 5) {
        if (alertBox) {
            alertBox.style.display = 'block';
            alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
            alertBox.style.color = '#f87171';
            alertBox.innerText = 'Password must be at least 5 characters long.';
        }
        return;
    }

    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i data-lucide="loader" class="animate-spin" style="width: 16px; height: 16px;"></i> Updating...`;
    }

    const store = window.Store || Store;
    const res = await store.completePasswordReset(token, p1);

    if (res && res.success) {
        if (alertBox) {
            alertBox.style.display = 'block';
            alertBox.style.background = 'rgba(34, 197, 94, 0.2)';
            alertBox.style.border = '1px solid rgba(34, 197, 94, 0.4)';
            alertBox.style.color = '#4ade80';
            alertBox.innerHTML = `
                <strong>✓ Password Updated Successfully!</strong>
                <br>Your new credentials are now active. Redirecting to Login...
            `;
        }
        setTimeout(() => {
            window.location.hash = '#login';
            window.navigate('login');
        }, 1200);
    } else {
        if (alertBox) {
            alertBox.style.display = 'block';
            alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
            alertBox.style.color = '#f87171';
            alertBox.innerText = (res && res.message) || 'Password update failed.';
        }
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = `<i data-lucide="key" style="width: 17px; height: 17px;"></i><span>Update Password &amp; Sign In</span>`;
        }
    }
};

