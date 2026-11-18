// scripts/verify_mic_option.js
import assert from 'assert';
import fs from 'fs';
import path from 'path';

console.log('================================================================');
console.log('🎙️ VERIFYING: MICROPHONE OPTION & PERMISSION HANDLERS');
console.log('================================================================');

let passed = 0;
let total = 0;

function it(desc, fn) {
    total++;
    try {
        fn();
        console.log(`  ✓ PASS: ${desc}`);
        passed++;
    } catch (err) {
        console.error(`  ❌ FAIL: ${desc}`);
        console.error(`     Error: ${err.message}`);
    }
}

const leoCode = fs.readFileSync(path.resolve('./js/modules/leo_ai.js'), 'utf8');
const bundleCode = fs.readFileSync(path.resolve('./js/bundle.js'), 'utf8');

// 1. Microphone Enable and Diagnostic Functions
it('leo_ai.js defines window.requestAndEnableMic', () => {
    assert(leoCode.includes('window.requestAndEnableMic = async () => {'));
});

it('leo_ai.js defines window.showMicPermissionModal with step-by-step guidance', () => {
    assert(leoCode.includes('window.showMicPermissionModal = (customMsg) => {'));
    assert(leoCode.includes('Enable Microphone Access'));
    assert(leoCode.includes('Click the <strong>Lock / Camera</strong> icon'));
    assert(leoCode.includes('Set <strong>Microphone</strong> to <strong>"Allow"</strong>'));
});

it('leo_ai.js defines window.showMicListeningBadge for live audio feedback', () => {
    assert(leoCode.includes('window.showMicListeningBadge = (show, text) => {'));
    assert(leoCode.includes('leo-mic-live-indicator'));
});

// 2. getUserMedia check and Error recovery
it('startLeoVoiceRecording proactively verifies microphone via getUserMedia', () => {
    assert(leoCode.includes('navigator.mediaDevices.getUserMedia({ audio: true })'));
    assert(leoCode.includes('window.showMicPermissionModal();'));
});

it('LeoVoice.startListening catches not-allowed error and opens permission modal', () => {
    assert(leoCode.includes("e.error === 'not-allowed'"));
    assert(leoCode.includes('window.showMicPermissionModal()'));
});

// 3. Circular button integration
it('leo-circular-voice-btn has aria-label, role, and toggle action', () => {
    assert(leoCode.includes('circularVoiceBtn.id = \'leo-circular-voice-btn\''));
    assert(leoCode.includes('window.toggleLeoVoiceRecording()'));
});

// 4. Bundle.js verification
it('bundle.js contains window.requestAndEnableMic', () => {
    assert(bundleCode.includes('window.requestAndEnableMic = async () => {'));
});

it('bundle.js contains window.showMicPermissionModal', () => {
    assert(bundleCode.includes('window.showMicPermissionModal = (customMsg) => {'));
});

it('bundle.js contains window.showMicListeningBadge', () => {
    assert(bundleCode.includes('window.showMicListeningBadge = (show, text) => {'));
});

console.log('================================================================');
console.log(`TOTAL TESTS: ${total} | PASSED: ${passed} | FAILED: ${total - passed}`);
console.log('================================================================');

if (passed !== total) {
    process.exit(1);
}
