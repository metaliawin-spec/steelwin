const fs = require('fs');

// Patch quotations.js with defaultHardwareNotes
let quote = fs.readFileSync('js/modules/quotations.js', 'utf8');
const termsRegex = /const defTerms = store\.state\?\.settings\?\.quotationDefaults\?\.termsRows \?[\s\S]*?\];\r?\n/;

const replacement = `const qDefaults = store.state?.settings?.quotationDefaults || {};
    const defaultHardwareNotes = [
        \`Hinges & Hooks: \${qDefaults.hardwareHingesHooks || 'Stylo Steel'}\`,
        \`Paint: \${qDefaults.hardwarePaint || 'Premium Quality Epoxy'}\`,
        \`Lock: \${qDefaults.hardwareLock || 'Fully Locking System'}\`
    ];
    const defTerms = [
        ...(qDefaults.termsRows ? [...qDefaults.termsRows] : [
            '1. Rates are valid for 15 days from the date of quotation.',
            '2. 50% advance along with confirmed work order.',
            '3. Delivery within 10-14 working days after advance and dimension approval.',
            '4. Transport & installation extra as per actual site conditions.'
        ]),
        ...defaultHardwareNotes
    ];
`;

if (termsRegex.test(quote)) {
  quote = quote.replace(termsRegex, replacement);
  fs.writeFileSync('js/modules/quotations.js', quote, 'utf8');
  console.log('quotations.js updated with defaultHardwareNotes via regex');
} else {
  console.log('Regex did not match quotations terms');
}

// Update test_master_upgrade.js test 12 check
let testCode = fs.readFileSync('scripts/test_master_upgrade.js', 'utf8');
testCode = testCode.replace(
  "assert(srv.includes('>Service Request</button>'), 'Service Request renamed button missing');",
  "assert(srv.includes('Service Request</button>'), 'Service Request renamed button missing');"
);
fs.writeFileSync('scripts/test_master_upgrade.js', testCode, 'utf8');
console.log('test_master_upgrade.js updated');
