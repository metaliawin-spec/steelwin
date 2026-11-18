const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

console.log('--- Verifying Flicker-Free / No-Blinking Fixes ---');

let sidebarInnerHTMLSetCount = 0;
let mainReplaceChildrenCount = 0;

const mockNavButtons = [];

const navContainer = {
    id: 'main-nav',
    children: [],
    attributes: {},
    setAttribute(k, v) { this.attributes[k] = v; },
    getAttribute(k) { return this.attributes[k] || null; },
    _innerHTML: '',
    get innerHTML() { return this._innerHTML; },
    set innerHTML(val) {
        sidebarInnerHTMLSetCount++;
        this._innerHTML = val;
        // Parse buttons out of HTML
        const regex = /data-nav-id="([^"]+)"/g;
        let match;
        this.children = [];
        mockNavButtons.length = 0;
        while ((match = regex.exec(val)) !== null) {
            const btn = {
                className: 'nav-item',
                classList: {
                    _classes: new Set(['nav-item']),
                    add(c) { this._classes.add(c); },
                    remove(c) { this._classes.delete(c); },
                    contains(c) { return this._classes.has(c); }
                },
                style: {},
                attributes: { 'data-nav-id': match[1] },
                getAttribute(k) { return this.attributes[k]; },
                querySelector() { return { style: {} }; }
            };
            this.children.push(btn);
            mockNavButtons.push(btn);
        }
    },
    querySelectorAll(selector) {
        if (selector === '.nav-item') return this.children;
        return [];
    }
};

let mainContentChild = null;
const mainView = {
    id: 'main-view',
    scrollTop: 0,
    style: {},
    get firstElementChild() { return mainContentChild; },
    replaceChildren(node) {
        mainReplaceChildrenCount++;
        mainContentChild = node;
    },
    querySelector(sel) {
        if (sel === '#main-view > .calculation-view' || sel === '.calculation-view') {
            if (mainContentChild && mainContentChild.classList && mainContentChild.classList.contains('calculation-view')) {
                return mainContentChild;
            }
        }
        return null;
    }
};

let innerMountEl = null;
let headerTitleEl = null;
let calcScrollEl = null;

function createMockElement(tag) {
    const el = {
        tagName: tag ? tag.toUpperCase() : 'DIV',
        id: '',
        className: '',
        style: {},
        attributes: {},
        setAttribute(k, v) { this.attributes[k] = v; },
        getAttribute(k) { return this.attributes[k] || null; },
        classList: {
            _classes: new Set(),
            add(c) { this._classes.add(c); },
            remove(c) { this._classes.delete(c); },
            contains(c) { return this._classes.has(c); }
        },
        _innerHTML: '',
        get innerHTML() { return this._innerHTML; },
        set innerHTML(val) {
            this._innerHTML = val;
            if (this.id === 'calc-inner-mount') {
                innerMountEl = this;
            }
        },
        querySelector(sel) {
            if (sel === '#calc-inner-mount') return innerMountEl;
            if (sel === '#calc-header-title') return headerTitleEl;
            if (sel === '#calc-content-scroll') return calcScrollEl;
            return null;
        },
        querySelectorAll() { return []; },
        remove() {},
        appendChild(child) { return child; }
    };
    return el;
}

const domContext = {
    window: {},
    location: { hash: '#dashboard', search: '', pathname: '/' },
    document: {
        readyState: 'complete',
        getElementById(id) {
            if (id === 'main-nav') return navContainer;
            if (id === 'main-view') return mainView;
            if (id === 'sidebar') return createMockElement('aside');
            if (id === 'calc-inner-mount') return innerMountEl;
            if (id === 'calc-header-title') return headerTitleEl;
            if (id === 'calc-content-scroll') return calcScrollEl;
            if (id === 'tab-quick-calc') return { className: '', id: 'tab-quick-calc' };
            if (id === 'tab-quote-calc') return { className: '', id: 'tab-quote-calc' };
            if (id === 'tab-material-catalog') return { className: '', id: 'tab-material-catalog' };
            return createMockElement('div');
        },
        querySelector(sel) {
            if (sel === '#main-view > .calculation-view') {
                return mainView.querySelector(sel);
            }
            return null;
        },
        querySelectorAll() { return []; },
        createElement(tag) {
            const el = createMockElement(tag);
            return el;
        },
        documentElement: { getAttribute: () => 'dark', setAttribute: () => {} },
        body: { appendChild: () => {}, querySelectorAll: () => [] },
        addEventListener: () => {},
        removeEventListener: () => {}
    },
    navigator: { mediaDevices: null },
    localStorage: { getItem: () => null, setItem: () => {} },
    setTimeout: () => {},
    clearTimeout: () => {},
    console: {
        log: () => {},
        warn: () => {},
        error: () => {}
    }
};

domContext.window = domContext;
domContext.window.addEventListener = () => {};
domContext.window.removeEventListener = () => {};
domContext.window.document = domContext.document;
domContext.window.lucide = { createIcons: () => {} };

const ctx = vm.createContext(domContext);
const bundleCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'bundle.js'), 'utf8');

vm.runInContext(bundleCode, ctx);

console.log('✓ Bundle loaded successfully in runtime');

// 1. Initial State: renderSidebar()
ctx.renderSidebar();
assert.strictEqual(sidebarInnerHTMLSetCount, 1, 'Initial sidebar render must set innerHTML once');
assert.ok(navContainer.children.length > 5, 'Sidebar should contain navigation items');
console.log('✓ Initial sidebar rendered with', navContainer.children.length, 'items');

// 2. Intra-view state updates: calling renderSidebar() again
ctx.renderSidebar();
assert.strictEqual(sidebarInnerHTMLSetCount, 1, 'Subsequent renderSidebar calls must NOT rebuild innerHTML (0 extra rewrites)');
console.log('✓ renderSidebar() is flicker-free: 0 DOM rewrites on repeated state calls');

// 3. Navigate to Calculation module
const calcContainer = ctx.renderCalculation(ctx.Store.state);
assert.strictEqual(calcContainer.className, 'calculation-view', 'Calculation view must NOT have animate-fade-in');
assert.ok(!calcContainer.className.includes('animate-fade-in'), 'No fadeIn animation on calculation view');
console.log('✓ Calculation view created without animate-fade-in');

// Mount calculation container
mainView.replaceChildren(calcContainer);
calcContainer.classList.add('calculation-view');
// Set up mock child elements
innerMountEl = createMockElement('div');
innerMountEl.id = 'calc-inner-mount';
headerTitleEl = createMockElement('h2');
headerTitleEl.id = 'calc-header-title';
calcScrollEl = createMockElement('div');
calcScrollEl.id = 'calc-content-scroll';

const initialReplaceCount = mainReplaceChildrenCount;

// 4. Switch Calculation Tab to 'quotes'
ctx.calcSwitchTab('quotes');
assert.strictEqual(ctx.Store.state.calcTab, 'quotes', 'Active calculation tab should be quotes');

// Re-render Calculation view
const updatedCalcContainer = ctx.renderCalculation(ctx.Store.state);
assert.strictEqual(updatedCalcContainer, calcContainer, 'renderCalculation must return the existing container reference for in-place update');
console.log('✓ Calculation tab switch updated in-place on existing DOM container');

// 5. Verify updateView does not tear down main-view
ctx.updateView(ctx.Store.state);
assert.strictEqual(mainReplaceChildrenCount, initialReplaceCount, 'updateView must NOT call replaceChildren when container reference is identical');
console.log('✓ updateView skipped DOM teardown (zero blinking)');

// 6. Test CSS style.css animate-fade-in properties
const cssContent = fs.readFileSync(path.join(__dirname, '..', 'css', 'style.css'), 'utf8');
assert.ok(cssContent.includes('.animate-fade-in {'), 'CSS must define .animate-fade-in');
assert.ok(cssContent.includes('opacity: 0.94'), 'Keyframes fadeIn must start at 0.94 opacity (no black flash)');
assert.ok(!cssContent.includes('transform: translateY(10px);'), 'No vertical jump in fadeIn animation');
assert.ok(cssContent.includes('.calculation-view') && cssContent.includes('animation: none !important;'), 'Calculation view has animation: none !important');
console.log('✓ CSS fadeIn keyframes verified: 0.94 start opacity, no translateY jump, no layout blink');

console.log('\n======================================================');
console.log('🎉 ALL FLICKER-FREE & NO-BLINKING VERIFICATIONS PASSED!');
console.log('======================================================');
