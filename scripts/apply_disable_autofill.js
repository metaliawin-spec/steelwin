const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

console.log('=== APPLYING GLOBAL BROWSER AUTOFILL SUPPRESSION ===');

const SKIP_INPUT_TYPES = new Set([
    'checkbox', 'radio', 'file', 'hidden', 'submit', 'button', 'reset', 'image', 'range', 'color'
]);

function patchHtmlTagsInJs(src) {
    let out = '';
    let i = 0;
    let counts = { forms: 0, inputs: 0, textareas: 0 };

    while (i < src.length) {
        if (src[i] === '<') {
            const slice = src.slice(i, i + 12);
            const match = slice.match(/^<(form|input|textarea)(?=[\s>\/])/i);
            if (match) {
                const tagName = match[1].toLowerCase();
                // Scan forward to matching '>' respecting ${...} and quotes
                let j = i + match[0].length;
                let braceDepth = 0;
                let inDouble = false;
                let inSingle = false;
                let foundEnd = false;

                while (j < src.length && j - i < 4000) {
                    const ch = src[j];
                    const next = src[j + 1];

                    if (ch === '\\' && (inDouble || inSingle)) {
                        j += 2;
                        continue;
                    }
                    if (ch === '$' && next === '{') {
                        braceDepth++;
                        j += 2;
                        continue;
                    }
                    if (braceDepth > 0) {
                        if (ch === '{') braceDepth++;
                        else if (ch === '}') braceDepth--;
                        j++;
                        continue;
                    }
                    if (!inSingle && ch === '"') {
                        inDouble = !inDouble;
                        j++;
                        continue;
                    }
                    if (!inDouble && ch === "'") {
                        inSingle = !inSingle;
                        j++;
                        continue;
                    }
                    if (!inDouble && !inSingle && ch === '>') {
                        foundEnd = true;
                        j++;
                        break;
                    }
                    j++;
                }

                if (foundEnd) {
                    const origTag = src.slice(i, j);
                    let newTag = origTag;

                    const usesEscapedDouble = origTag.includes('\\"');
                    const q = usesEscapedDouble ? '\\"' : '"';

                    if (tagName === 'form') {
                        const targetAttr = `autocomplete=${q}off${q}`;
                        if (/\bautocomplete\s*=\s*(?:\\?"[^"]*\\?"|'[^']*')/i.test(newTag)) {
                            newTag = newTag.replace(/\bautocomplete\s*=\s*(?:\\?"[^"]*\\?"|'[^']*')/i, targetAttr);
                        } else {
                            newTag = newTag.replace(/^<form/i, `<form ${targetAttr}`);
                        }
                        counts.forms++;
                    } else if (tagName === 'input') {
                        const typeMatch = newTag.match(/\btype\s*=\s*(?:\\?"([^"\\]+)\\?"|'([^']+)')/i);
                        const inputType = typeMatch ? (typeMatch[1] || typeMatch[2] || '').toLowerCase().trim() : 'text';
                        if (!SKIP_INPUT_TYPES.has(inputType)) {
                            const targetAttr = `autocomplete=${q}new-password${q}`;
                            if (/\bautocomplete\s*=\s*(?:\\?"[^"]*\\?"|'[^']*')/i.test(newTag)) {
                                newTag = newTag.replace(/\bautocomplete\s*=\s*(?:\\?"[^"]*\\?"|'[^']*')/i, targetAttr);
                            } else {
                                newTag = newTag.replace(/^<input/i, `<input ${targetAttr}`);
                            }
                            counts.inputs++;
                        }
                    } else if (tagName === 'textarea') {
                        const targetAttr = `autocomplete=${q}new-password${q}`;
                        if (/\bautocomplete\s*=\s*(?:\\?"[^"]*\\?"|'[^']*')/i.test(newTag)) {
                            newTag = newTag.replace(/\bautocomplete\s*=\s*(?:\\?"[^"]*\\?"|'[^']*')/i, targetAttr);
                        } else {
                            newTag = newTag.replace(/^<textarea/i, `<textarea ${targetAttr}`);
                        }
                        counts.textareas++;
                    }

                    out += newTag;
                    i = j;
                    continue;
                }
            }
        }
        out += src[i];
        i++;
    }

    return { code: out, counts };
}

// 1. Patch js/app.js and all js/modules/*.js
const moduleFiles = fs.readdirSync('js/modules')
    .filter(f => f.endsWith('.js'))
    .map(f => path.join('js/modules', f));
const allFiles = ['js/app.js', ...moduleFiles];

let grandForms = 0, grandInputs = 0, grandTextareas = 0;

for (const filePath of allFiles) {
    const orig = fs.readFileSync(filePath, 'utf8');
    const { code, counts } = patchHtmlTagsInJs(orig);
    if (code !== orig) {
        fs.writeFileSync(filePath, code, 'utf8');
        console.log(`✅ Patched ${filePath}: forms=${counts.forms}, inputs=${counts.inputs}, textareas=${counts.textareas}`);
    }
    grandForms += counts.forms;
    grandInputs += counts.inputs;
    grandTextareas += counts.textareas;
}

console.log(`Total static tags enforced: forms=${grandForms}, inputs=${grandInputs}, textareas=${grandTextareas}`);

// 2. Inject Global Runtime Autofill Suppression Engine into js/app.js
let appCode = fs.readFileSync('js/app.js', 'utf8');
if (!appCode.includes('__globalAutofillGuardInitialized')) {
    const runtimeGuard = `
// ============================================================================
// GLOBAL BROWSER AUTOFILL ('SAVED INFO') SUPPRESSION ENGINE
// Reliably disables Chrome/Edge/Firefox Saved Info pop-ups on all forms & inputs
// ============================================================================
(function initGlobalAutofillSuppression() {
    if (typeof document === 'undefined' || window.__globalAutofillGuardInitialized) return;
    window.__globalAutofillGuardInitialized = true;

    const SKIP_INPUT_TYPES = new Set([
        'checkbox', 'radio', 'file', 'hidden', 'submit', 'button', 'reset', 'image', 'range', 'color'
    ]);

    function suppressElement(el) {
        if (!el || el.nodeType !== 1) return;
        const tag = el.tagName;
        if (tag === 'FORM') {
            if (el.getAttribute('autocomplete') !== 'off') {
                el.setAttribute('autocomplete', 'off');
            }
            el.setAttribute('data-form-type', 'other');
            el.setAttribute('data-lpignore', 'true');
            el.setAttribute('data-1p-ignore', 'true');
            return;
        }
        if (tag === 'INPUT' || tag === 'TEXTAREA') {
            if (tag === 'INPUT') {
                const t = (el.getAttribute('type') || 'text').toLowerCase();
                if (SKIP_INPUT_TYPES.has(t)) return;
            }
            if (el.getAttribute('autocomplete') !== 'new-password') {
                el.setAttribute('autocomplete', 'new-password');
            }
            el.setAttribute('aria-autocomplete', 'none');
            el.setAttribute('data-lpignore', 'true');
            el.setAttribute('data-1p-ignore', 'true');
            el.setAttribute('data-bwignore', 'true');
            el.setAttribute('data-form-type', 'other');
            el.setAttribute('autocorrect', 'off');
        }
    }

    function suppressTree(root) {
        if (!root || (root.nodeType !== 1 && root.nodeType !== 9)) return;
        if (root.nodeType === 1) suppressElement(root);
        if (typeof root.querySelectorAll === 'function') {
            const nodes = root.querySelectorAll('form, input, textarea');
            for (let i = 0; i < nodes.length; i++) {
                suppressElement(nodes[i]);
            }
        }
    }

    window.suppressBrowserAutofill = suppressTree;

    // Initial sweep
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => suppressTree(document));
    } else {
        suppressTree(document);
    }

    // Capture-phase focusin guard before browser displays Saved Info pop-up
    document.addEventListener('focusin', (e) => {
        if (e.target) suppressElement(e.target);
    }, true);

    // MutationObserver for all dynamically rendered views, modals, and rows
    const startObserver = () => {
        if (!document.body) return;
        const observer = new MutationObserver((mutations) => {
            for (let i = 0; i < mutations.length; i++) {
                const added = mutations[i].addedNodes;
                for (let j = 0; j < added.length; j++) {
                    if (added[j].nodeType === 1) {
                        suppressTree(added[j]);
                    }
                }
            }
        });
        observer.observe(document.body, { childList: true, subtree: true });
    };

    if (document.body) {
        startObserver();
    } else {
        document.addEventListener('DOMContentLoaded', startObserver);
    }
})();
`;
    appCode = appCode + '\n' + runtimeGuard;
    fs.writeFileSync('js/app.js', appCode, 'utf8');
    console.log('✅ Injected global runtime autofill suppression engine into js/app.js');
}

// 3. Add CSS Autofill Visual Reset in css/style.css
let cssCode = fs.readFileSync('css/style.css', 'utf8');
if (!cssCode.includes('Global Browser Autofill Background Reset')) {
    const autofillCss = `

/* ==========================================================================
   GLOBAL BROWSER AUTOFILL VISUAL RESET
   ========================================================================== */
input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
textarea:-webkit-autofill,
textarea:-webkit-autofill:hover,
textarea:-webkit-autofill:focus,
select:-webkit-autofill,
select:-webkit-autofill:hover,
select:-webkit-autofill:focus {
    -webkit-text-fill-color: var(--input-color, var(--color-text-main)) !important;
    transition: background-color 999999s ease-in-out 0s !important;
}
`;
    cssCode = cssCode + autofillCss;
    fs.writeFileSync('css/style.css', cssCode, 'utf8');
    console.log('✅ Added CSS autofill reset to css/style.css');
}

console.log('=== DONE ===');
