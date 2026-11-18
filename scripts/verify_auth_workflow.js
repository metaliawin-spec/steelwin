const fs = require('fs');
const path = require('path');
const { Readable } = require('stream');
const { EventEmitter } = require('events');
const bcrypt = require('bcryptjs');

// Import server
const { server } = require('../server.js');

function createMockReq(method, url, body = null, headers = {}) {
    const bodyStr = body ? (typeof body === 'string' ? body : JSON.stringify(body)) : null;
    const req = new Readable({
        read() {
            if (bodyStr) {
                this.push(bodyStr);
            }
            this.push(null);
        }
    });
    req.method = method;
    req.url = url;
    req.headers = {
        'content-type': 'application/json',
        'host': 'localhost:3000',
        ...headers
    };
    return req;
}

function createMockRes() {
    let statusCode = 200;
    let headers = {};
    let data = '';
    const res = new EventEmitter();
    res.writeHead = (code, hdrs) => {
        statusCode = code;
        if (hdrs) headers = { ...headers, ...hdrs };
    };
    res.setHeader = (k, v) => { headers[k.toLowerCase()] = v; };
    res.getHeader = (k) => headers[k.toLowerCase()];
    res.write = (chunk) => { data += chunk; };
    res.end = (chunk) => {
        if (chunk) data += chunk;
        res.emit('finish');
    };
    return {
        res,
        getResult: () => {
            let parsed = null;
            try {
                parsed = JSON.parse(data);
            } catch (e) {
                parsed = data;
            }
            return { statusCode, headers, data: parsed };
        }
    };
}

function invokeServer(method, url, body = null, headers = {}) {
    return new Promise((resolve) => {
        const req = createMockReq(method, url, body, headers);
        const { res, getResult } = createMockRes();
        res.on('finish', () => {
            resolve(getResult());
        });
        const requestListener = server.listeners('request')[0];
        requestListener(req, res);
    });
}

async function runTests() {
    console.log('================================================================');
    console.log('🧪 VERIFYING: FORGOT PASSWORD ROUTING, ADMIN APPROVAL & WHATSAPP');
    console.log('================================================================\n');

    let passedCount = 0;
    let failedCount = 0;

    function assertTest(condition, testName, detail = '') {
        if (condition) {
            console.log(`  ✓ PASS: ${testName}`);
            passedCount++;
        } else {
            console.error(`  ✗ FAIL: ${testName}${detail ? ` (${detail})` : ''}`);
            failedCount++;
        }
    }

    // Backup current requests file
    const reqFile = path.resolve(__dirname, '../data/password_reset_requests.json');
    let originalData = '[]';
    if (fs.existsSync(reqFile)) {
        originalData = fs.readFileSync(reqFile, 'utf8');
    }
    fs.writeFileSync(reqFile, '[]', 'utf8');

    try {
        // -------------------------------------------------------------
        // STEP 1: Request Routing (No auto OTP/link, routes to Admin)
        // -------------------------------------------------------------
        console.log('--- Step 1: User clicks "Forgot Password" & Submits Request ---');
        const req1 = await invokeServer('POST', '/api/auth/forgot-password', {
            identifier: 'snehanair3344',
            reason: 'Phone lost, requesting credential recovery'
        });

        assertTest(req1.statusCode === 200, 'Step 1 Status code 200');
        assertTest(req1.data && req1.data.success === true, 'Step 1 Success is true');
        assertTest(req1.data && req1.data.request && req1.data.request.status === 'pending', 'Step 1 Request status is strictly "pending"');
        assertTest(req1.data && !req1.data.resetLink && !req1.data.otp, 'Step 1 No auto-generated OTP or direct link returned to user');
        assertTest(req1.data && req1.data.message.includes('routed to System Admin'), 'Step 1 Message explicitly confirms request routed to System Admin');

        const requestId = req1.data.request.id;
        assertTest(typeof requestId === 'string' && requestId.startsWith('PWR-'), 'Step 1 Valid Request ID generated', requestId);

        // -------------------------------------------------------------
        // STEP 2: System Admin Queue & Dashboard Inspection
        // -------------------------------------------------------------
        console.log('\n--- Step 2: System Admin views Pending Requests in Dashboard ---');
        const req2 = await invokeServer('GET', '/api/auth/password-reset-requests');
        assertTest(req2.statusCode === 200, 'Step 2 Status code 200');
        assertTest(req2.data && Array.isArray(req2.data.requests), 'Step 2 Requests list returned as array');

        const matchedInDb = req2.data.requests.find(r => r.id === requestId);
        assertTest(!!matchedInDb, 'Step 2 Request exists in Admin queue');
        assertTest(matchedInDb && matchedInDb.userId === 'EMP-101', 'Step 2 Requester Employee ID correctly matched to EMP-101');
        assertTest(matchedInDb && matchedInDb.name === 'Sneha Nair', 'Step 2 Requester Name correctly matched to Sneha Nair');
        assertTest(matchedInDb && matchedInDb.status === 'pending', 'Step 2 Status in Admin queue is "pending"');

        // -------------------------------------------------------------
        // STEP 3: Admin Approval & UI Feedback ("Permission Accepted")
        // -------------------------------------------------------------
        console.log('\n--- Step 3: Admin Validates & Approves Request ---');
        const req3 = await invokeServer('POST', '/api/auth/approve-password-reset', {
            requestId: requestId,
            adminName: 'Shamsudheen V.K.',
            adminId: 'SB-9901'
        });

        assertTest(req3.statusCode === 200, 'Step 3 Status code 200');
        assertTest(req3.data && req3.data.success === true, 'Step 3 Success is true');
        assertTest(
            req3.data && (req3.data.confirmationMessage === 'Permission Accepted' || req3.data.message.includes('Request Approved')),
            'Step 3 UI Feedback explicitly displays "Permission Accepted" / "Request Approved"',
            req3.data.confirmationMessage
        );
        assertTest(req3.data && req3.data.request && req3.data.request.status === 'approved', 'Step 3 Request status updated to "approved"');
        assertTest(req3.data && req3.data.request.approvedBy.includes('Shamsudheen V.K.'), 'Step 3 Approver recorded as Shamsudheen V.K.');

        // -------------------------------------------------------------
        // STEP 4: WhatsApp Integration & Direct Reset Link Dispatch
        // -------------------------------------------------------------
        console.log('\n--- Step 4: WhatsApp Integration auto-sends link to registered WhatsApp number ---');
        const waUrl = req3.data && req3.data.whatsappUrl;
        const waPhone = req3.data && req3.data.whatsappPhone;
        const resetLink = req3.data && req3.data.resetLink;
        const waMessage = req3.data && req3.data.whatsappMessage;

        assertTest(!!waUrl && waUrl.startsWith('https://api.whatsapp.com/send?phone='), 'Step 4 WhatsApp Web API scheme generated', waUrl);
        assertTest(waPhone === '919846223344', 'Step 4 Target WhatsApp number formatted with country code (919846223344)', waPhone);
        assertTest(!!resetLink && resetLink.includes('#reset-password?token='), 'Step 4 Reset Link contains single-use token and reset route', resetLink);
        assertTest(!!waMessage && waMessage.includes('StyloBuild ERP — Password Reset Approved'), 'Step 4 WhatsApp message includes StyloBuild ERP branding');
        assertTest(!!waMessage && waMessage.includes('Sneha Nair'), 'Step 4 WhatsApp message addresses requester');
        assertTest(!!waMessage && waMessage.includes(resetLink), 'Step 4 WhatsApp message contains the exact Password Reset Link');

        // Extract reset token
        const resetToken = req3.data.request.resetToken;
        assertTest(!!resetToken && resetToken.length >= 20, 'Step 4 Cryptographically secure single-use token generated');

        // -------------------------------------------------------------
        // STEP 5: Completing Password Reset with Authorized Token
        // -------------------------------------------------------------
        console.log('\n--- Step 5: User accesses Reset Link and Updates Password ---');
        const newPassword = 'SnehaSecure@2026';
        const req5 = await invokeServer('POST', '/api/auth/reset-password', {
            token: resetToken,
            newPassword: newPassword
        });

        assertTest(req5.statusCode === 200, 'Step 5 Status code 200');
        assertTest(req5.data && req5.data.success === true, 'Step 5 Password successfully updated');

        // Check password hash updated in employees.json
        const employees = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/employees.json'), 'utf8'));
        const updatedEmp = employees.find(e => e.id === 'EMP-101');
        assertTest(!!updatedEmp && bcrypt.compareSync(newPassword, updatedEmp.passwordHash), 'Step 5 Employee password hash verified with bcrypt');

        // Single-use token security check: second attempt with same token must fail
        console.log('\n--- Step 5b: Re-use of Single-Use Token Rejected ---');
        const req5b = await invokeServer('POST', '/api/auth/reset-password', {
            token: resetToken,
            newPassword: 'AnotherPassword@999'
        });
        assertTest(req5b.statusCode === 400, 'Step 5b Single-use token cannot be re-used (HTTP 400)');
        assertTest(req5b.data && req5b.data.message.includes('already been used'), 'Step 5b Error message explains token already used');

        // -------------------------------------------------------------
        // STEP 6: UI & Bundle Contract Verification
        // -------------------------------------------------------------
        console.log('\n--- Step 6: Frontend Bundle & UI Modules Contract Verification ---');
        const bundle = fs.readFileSync(path.resolve(__dirname, '../js/bundle.js'), 'utf8');

        assertTest(bundle.includes('Forgot Password?'), 'Bundle contains "Forgot Password?" anchor');
        assertTest(bundle.includes('openForgotPasswordModal'), 'Bundle contains openForgotPasswordModal function');
        assertTest(bundle.includes('Security Protocol Notice:'), 'Bundle contains Security Protocol Notice explaining no direct OTP/link');
        assertTest(bundle.includes('Route Request to Admin'), 'Bundle contains "Route Request to Admin" submission action');
        assertTest(bundle.includes('openPasswordResetAdminModal'), 'Bundle contains openPasswordResetAdminModal');
        assertTest(bundle.includes('Approve & Dispatch WhatsApp Link') || bundle.includes('Approve &amp; Dispatch WhatsApp Link'), 'Bundle contains "Approve & Dispatch WhatsApp Link" button');
        assertTest(bundle.includes('Permission Accepted'), 'Bundle displays explicit "Permission Accepted" UI feedback');
        assertTest(bundle.includes('api.whatsapp.com/send?phone='), 'Bundle contains WhatsApp API integration URL generation');
        assertTest(bundle.includes('openWhatsAppDispatchModal'), 'Bundle contains openWhatsAppDispatchModal preview');
        assertTest(bundle.includes('renderResetPasswordScreen'), 'Bundle contains renderResetPasswordScreen for #reset-password route');
        assertTest(bundle.includes('adminResetBannerHtml'), 'Bundle contains Admin Security Notification Banner in dashboard');
        assertTest(bundle.includes('btnSettingsResetRequests'), 'Bundle contains "Reset Requests" pill button in Settings -> Employees & Roles');
        assertTest(bundle.includes('Pending Password Reset Requests') && bundle.includes('PENDING APPROVAL'), 'Bundle contains Password Reset Authorization section in Employees & Roles');

    } finally {
        // Restore original data
        fs.writeFileSync(reqFile, originalData, 'utf8');
    }

    console.log('\n================================================================');
    console.log(`TOTAL TESTS: ${passedCount + failedCount} | PASSED: ${passedCount} | FAILED: ${failedCount}`);
    console.log('================================================================\n');

    if (failedCount > 0) {
        process.exit(1);
    }
    process.exit(0);
}

runTests().catch(err => {
    console.error('Fatal error during test run:', err);
    process.exit(1);
});
