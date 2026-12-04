// ============================================================================
// STYLOBUILD / WINPRO ERP — AUTO WARRANTY CARD GENERATION & TEMPLATES MODULE
// Custom 159 mm x 102 mm PDF Layout, Dynamic Data Mapping & Settings Engine
// Exactly Mapping Reference File: adopic_stylo10wc_1.pdf
// ============================================================================

import { Store } from '../store.js';

/**
 * Default Built-In Templates (3 Customizable Templates)
 */
export const DEFAULT_WARRANTY_TEMPLATES = [
    {
        id: 'template-1',
        name: 'Stylo Classic 10-Year Certificate (Official Reference)',
        isDefault: true,
        brandName: 'stylo Steel Doors & Windows',
        brandLogoText: 'Style',
        brandLogoAccent: 'steel',
        brandLogoSubtext: 'WINDOWS & DOORS',
        socialHandle: '@stylosteel',
        warrantyHeading: '10 YEARS WARRANTY',
        warrantySubtitle: 'Life Time SERVICE',
        regionalTagline: '“വിശ്വസിക്കാം സ്റ്റൈലോ നൽകുന്ന ഉറപ്പ് ”',
        cardTitle: 'WARRANTY CARD',
        heroImageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186156f?w=600&auto=format&fit=crop&q=80',
        signSealPngUrl: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 80'><g fill='none' stroke='%230f2b5c' stroke-width='1.5'><circle cx='40' cy='40' r='36' stroke-dasharray='3 2'/><circle cx='40' cy='40' r='32'/><text x='40' y='22' font-size='6.5' font-family='sans-serif' font-weight='bold' text-anchor='middle' fill='%230f2b5c' stroke='none'>STYLOBUILD BMS</text><text x='40' y='63' font-size='6' font-family='sans-serif' font-weight='bold' text-anchor='middle' fill='%230f2b5c' stroke='none'>★ SEAL OF AUTHENTICITY ★</text><path d='M25 40 L55 40 M40 28 L40 52' stroke-width='0.5'/><text x='40' y='43' font-size='8' font-weight='bold' text-anchor='middle' fill='%23c026d3' stroke='none'>VERIFIED</text></g><path d='M75 52 C 90 20, 95 65, 115 35 C 125 15, 130 50, 150 38' fill='none' stroke='%231e3a8a' stroke-width='2.2' stroke-linecap='round'/><text x='115' y='65' font-size='7' font-family='sans-serif' font-weight='bold' fill='%231e293b'>Shamsudheen V.K.</text><text x='115' y='73' font-size='5.5' font-family='sans-serif' fill='%2364748b'>Managing Director</text></svg>",
        termsAndConditions: [
            'This warranty applies to products that is manufactured by stylo Steel Doors & Windows. For the period of 10 years service warranty for the products from the date of completion',
            'A coat of Epoxy paint must be applied within five months from the proven date of purchase.',
            'At the time of delivery, the customer must inspect the product.',
            'Submission of warranty card is essential to claim warranty',
            'പത്ത് വർഷത്തേക്ക് വാറന്റി കാലാവധി ഉണ്ടായിരിക്കുന്നതാണ് (ഉത്പന്നത്തിന്റെ നിർമ്മാണ വ്യത്യാസം മൂലം ഉണ്ടാകുന്നത്)',
            'പ്രൈമർ പ്രൊട്ടക്ഷൻ നഷ്ടപ്പെടുന്ന രീതിയിൽ കൈകാര്യം ചെയ്യപ്പെടുവുന്ന വാങ്ങലുകൾക്ക് സർവീസ് നൽകുന്നതല്ല.',
            'ഡെലിവറി സമയത്തുതന്നെ ഉത്പന്നത്തിന്റെ ക്വാളിറ്റി ഉപഭോക്താവ് ഉറപ്പുവരുത്തേണ്ടതാണ്'
        ],
        warrantyNotCovered: [
            'The warranty does not cover damages due to improper maintenance/Tampering/accident and other casualties beyond over control',
            'The warranty does not cover defects and damages due to normal wear and tear and aging (eg: minor scratches on the case and/or crystal, alteration of the strap and peeling of the plating, etc.)',
            'The warranty does not cover for Accessories ie hooks and stopper, hinges.',
            'The warranty does not cover for Improper installations',
            'വാറന്റി അന്യചിതമായ അറ്റകുറ്റപ്പണികൾ / കൃത്രിമം / അപകടം എന്നിവ മൂലമുള്ള ഡാമേജുകൾക്കു പരിരക്ഷ നൽകുന്നില്ല',
            'ആക്സസറികൾക്ക് വാറന്റി പരിരക്ഷ നൽകുന്നില്ല',
            'അശാസ്ത്രീയമായ ഇൻസ്റ്റാളേഷൻ രീതികൾക്ക് വാറന്റി നൽകുന്നതല്ല'
        ],
        footerPhones: '+91 8086888600 / +91 8086888500',
        footerTagline: 'Steel Windows & Door Manufacturers',
        footerAddress: 'Kondotty Road, Mundakkulam'
    },
    {
        id: 'template-2',
        name: 'Commercial Heavy-Duty 5-Year Warranty',
        isDefault: false,
        brandName: 'Stylo Commercial Glazing & Steel',
        brandLogoText: 'Stylo',
        brandLogoAccent: 'PRO',
        brandLogoSubtext: 'COMMERCIAL SYSTEMS',
        socialHandle: '@stylopro',
        warrantyHeading: '5 YEARS WARRANTY',
        warrantySubtitle: 'Commercial Structural Grade',
        regionalTagline: '“കമർഷ്യൽ ക്വാളിറ്റിയിൽ വിശ്വസിക്കാം”',
        cardTitle: 'COMMERCIAL WARRANTY CARD',
        heroImageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80',
        signSealPngUrl: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 80'><g fill='none' stroke='%23059669' stroke-width='1.5'><circle cx='40' cy='40' r='36' stroke-dasharray='4 2'/><circle cx='40' cy='40' r='32'/><text x='40' y='22' font-size='6.5' font-family='sans-serif' font-weight='bold' text-anchor='middle' fill='%23059669' stroke='none'>STYLO COMMERCIAL</text><text x='40' y='63' font-size='6' font-family='sans-serif' font-weight='bold' text-anchor='middle' fill='%23059669' stroke='none'>★ QUALITY ASSURED ★</text><path d='M25 40 L55 40 M40 28 L40 52' stroke-width='0.5'/><text x='40' y='43' font-size='8' font-weight='bold' text-anchor='middle' fill='%23059669' stroke='none'>APPROVED</text></g><path d='M75 52 C 90 20, 95 65, 115 35 C 125 15, 130 50, 150 38' fill='none' stroke='%23047857' stroke-width='2.2' stroke-linecap='round'/><text x='115' y='65' font-size='7' font-family='sans-serif' font-weight='bold' fill='%23064e3b'>Shamsudheen V.K.</text><text x='115' y='73' font-size='5.5' font-family='sans-serif' fill='%2364748b'>Managing Director</text></svg>",
        termsAndConditions: [
            'This warranty covers heavy-duty structural frames manufactured by Stylo Commercial Glazing & Steel for a period of 5 years from delivery date.',
            'Epoxy or primer paint application must be documented within 6 months of installation.',
            'Annual structural inspection must be logged with authorized technicians.',
            'Original tax invoice and warranty card must be produced during claim.',
            'അഞ്ച് വർഷത്തെ കൊമേർഷ്യൽ വാറന്റി നൽകുന്നതാണ്.',
            'നിശ്ചിത കാലയളവിൽ അറ്റകുറ്റപ്പണി പരിശോധന നടത്തേണ്ടതാണ്.',
            'വാറന്റി ക്ലെയിം ചെയ്യുന്നതിന് ഇൻവോയ്‌സും വാറന്റി കാർഡും അനിവാര്യമാണ്.'
        ],
        warrantyNotCovered: [
            'Damage due to structural foundation settlement or natural disasters.',
            'Unauthorized alterations, third-party accessories, or chemical spillage.',
            'Normal wear of weather seals and consumables after 12 months.',
            'ആക്സസറികൾക്കും മൂവിങ് പാർട്സുകൾക്കും ബാധകമല്ല.',
            'അനധികൃതമായി വരുത്തിയ മാറ്റങ്ങൾക്ക് കമ്പനി ഉത്തരവാദിയല്ല.'
        ],
        footerPhones: '+91 8086888600 / +91 8086888500',
        footerTagline: 'High-Performance Commercial Glazing',
        footerAddress: 'Industrial Park, Kondotty Road, Mundakkulam'
    },
    {
        id: 'template-3',
        name: 'Lifetime Architectural Master Guarantee',
        isDefault: false,
        brandName: 'Stylo Premium Architectural',
        brandLogoText: 'Stylo',
        brandLogoAccent: 'LUXE',
        brandLogoSubtext: 'ARCHITECTURAL DOORS',
        socialHandle: '@styloluxe',
        warrantyHeading: 'LIFETIME GUARANTEE',
        warrantySubtitle: 'Powder Coat & Frame Integrity',
        regionalTagline: '“തലമുറകൾക്കായി സ്റ്റൈലോ നൽകുന്ന ലൈഫ് ടൈം ഗ്യാരണ്ടി”',
        cardTitle: 'ARCHITECTURAL GUARANTEE',
        heroImageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop&q=80',
        signSealPngUrl: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 80'><g fill='none' stroke='%23b45309' stroke-width='1.5'><circle cx='40' cy='40' r='36' stroke-dasharray='2 2'/><circle cx='40' cy='40' r='32'/><text x='40' y='22' font-size='6.5' font-family='sans-serif' font-weight='bold' text-anchor='middle' fill='%23b45309' stroke='none'>ARCHITECTURAL LUXE</text><text x='40' y='63' font-size='6' font-family='sans-serif' font-weight='bold' text-anchor='middle' fill='%23b45309' stroke='none'>★ GOLD CERTIFIED ★</text><path d='M25 40 L55 40 M40 28 L40 52' stroke-width='0.5'/><text x='40' y='43' font-size='7.5' font-weight='bold' text-anchor='middle' fill='%23b45309' stroke='none'>LIFETIME</text></g><path d='M75 52 C 90 20, 95 65, 115 35 C 125 15, 130 50, 150 38' fill='none' stroke='%2392400e' stroke-width='2.2' stroke-linecap='round'/><text x='115' y='65' font-size='7' font-family='sans-serif' font-weight='bold' fill='%2378350f'>Shamsudheen V.K.</text><text x='115' y='73' font-size='5.5' font-family='sans-serif' fill='%2364748b'>Executive Signatory</text></svg>",
        termsAndConditions: [
            'Lifetime frame integrity guarantee against manufacturing and weld defects by Stylo Premium Architectural.',
            '10-Year comprehensive coverage on AkzoNobel architectural powder coating.',
            'Free biennial health check by certified Stylo service engineers.',
            'Priority 24-hour service visit dispatch for registered guarantee holders.',
            'ലൈഫ് ടൈം ഫ്രെയിം ഗ്യാരണ്ടി നൽകുന്നതാണ്.',
            'പൗഡർ കോട്ടിംഗിന് 10 വർഷത്തെ പരിരക്ഷ ലഭ്യമാണ്.',
            'രണ്ട് വർഷത്തിലൊരിക്കൽ സൗജന്യ പരിശോധന ഉണ്ടായിരിക്കും.'
        ],
        warrantyNotCovered: [
            'Vandalism, mechanical impact, or unauthorized paint touch-ups.',
            'Extreme marine salt exposure without prescribed bi-monthly rinsing.',
            'Non-certified locks or hardware retrofitted post-installation.',
            'ബാഹ്യ ആഘാതങ്ങൾ മൂലമുള്ള തകരാറുകൾ ഉൾപ്പെടുന്നതല്ല.',
            'അനധികൃത മാറ്റങ്ങൾക്കോ തേയ്മാനങ്ങൾക്കോ ബാധകമല്ല.'
        ],
        footerPhones: '+91 8086888500',
        footerTagline: 'Premium Architectural Windows & Luxury Doors',
        footerAddress: 'Signature Studio, Kondotty Road, Mundakkulam'
    }
];

/**
 * Get the currently active warranty templates data from store or server
 */
export async function getWarrantyTemplatesData() {
    const store = window.Store || Store;
    if (store.state && store.state.warrantyTemplates && store.state.warrantyTemplates.templates) {
        return store.state.warrantyTemplates;
    }

    try {
        const res = await fetch('/api/warranty/templates');
        if (res.ok) {
            const data = await res.json();
            if (data && data.templates) {
                store.state.warrantyTemplates = data;
                store.saveState();
                return data;
            }
        }
    } catch (e) {
        console.warn('[Warranty] Using local templates fallback:', e);
    }

    const fallback = {
        activeTemplateId: 'template-1',
        templates: JSON.parse(JSON.stringify(DEFAULT_WARRANTY_TEMPLATES))
    };
    store.state.warrantyTemplates = fallback;
    return fallback;
}

/**
 * Get specific template by ID or active template
 */
export function getActiveWarrantyTemplate(templateId = null) {
    const store = window.Store || Store;
    const wtData = (store.state && store.state.warrantyTemplates) || {
        activeTemplateId: 'template-1',
        templates: DEFAULT_WARRANTY_TEMPLATES
    };

    const targetId = templateId || wtData.activeTemplateId || 'template-1';
    const found = (wtData.templates || []).find(t => t.id === targetId);
    return found || wtData.templates[0] || DEFAULT_WARRANTY_TEMPLATES[0];
}

/**
 * ============================================================================
 * EXACT 159 mm x 102 mm WARRANTY CARD HTML GENERATOR
 * Strictly maps reference file: adopic_stylo10wc_1.pdf
 * ============================================================================
 */
export function renderWarrantyCardHTML(invoiceData = {}, template = null, options = {}) {
    const t = template || getActiveWarrantyTemplate();

    // 1. Dynamic Data Mapping from Invoice
    const customerObj = invoiceData.customer || {};
    const customerName = (typeof invoiceData.customer === 'string' ? invoiceData.customer : customerObj.name) || 'Arun Kumar';
    
    // Address extraction
    let customerAddress = customerObj.address || invoiceData.address || '';
    if (!customerAddress && window.Store && window.Store.state.customers) {
        const matched = window.Store.state.customers.find(c => c.name && c.name.toLowerCase() === customerName.toLowerCase());
        if (matched && matched.address) customerAddress = matched.address;
    }
    if (!customerAddress) customerAddress = 'Kozhikode, Kerala, India';

    // Phone extraction
    let customerPhone = customerObj.phone || invoiceData.phone || '';
    if (!customerPhone && window.Store && window.Store.state.customers) {
        const matched = window.Store.state.customers.find(c => c.name && c.name.toLowerCase() === customerName.toLowerCase());
        if (matched && (matched.mobile || matched.phone)) customerPhone = matched.mobile || matched.phone;
    }
    if (!customerPhone) customerPhone = '+91 9846 112 233';

    // Invoice & Order No
    const invoiceNo = invoiceData.id || invoiceData.invNo || 'INV-2025-101';
    const orderNo = invoiceData.orderNo || (invoiceData.fullData && invoiceData.fullData.details && invoiceData.fullData.details.orderNo) || `ORD-${invoiceNo.replace(/\D/g, '') || '4401'}`;
    const invoiceDate = invoiceData.date || (invoiceData.details && invoiceData.details.date) || new Date().toLocaleDateString('en-GB');

    // Dynamically replace any brand reference in terms with active brand name
    const activeBrand = t.brandName || 'stylo Steel Doors & Windows';
    const cleanTerms = (t.termsAndConditions || []).map(term => {
        return term.replace(/stylo Steel Doors & Windows/gi, activeBrand)
                   .replace(/style Steel Doors & Windows/gi, activeBrand);
    });

    const isPreview = options.isPreview || false;

    return `
        <div class="warranty-card-document" id="printable-warranty-card" style="
            width: 159mm;
            min-width: 159mm;
            max-width: 159mm;
            height: 102mm;
            min-height: 102mm;
            max-height: 102mm;
            box-sizing: border-box;
            overflow: hidden;
            background: #ffffff;
            color: #0f172a;
            position: relative;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 0;
            margin: 0 auto;
            box-shadow: ${isPreview ? '0 15px 45px rgba(0,0,0,0.5)' : 'none'};
            border-radius: ${isPreview ? '4px' : '0'};
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        ">
            <!-- ================= TOP HERO SECTION ================= -->
            <div style="position: relative; height: 26mm; width: 100%; background: #ffffff; overflow: hidden; display: flex; align-items: stretch; border-bottom: 1.5px solid #e2e8f0;">
                <!-- Decorative Red Angled Polygons in Top Left -->
                <div style="position: absolute; top: 0; left: 0; width: 32mm; height: 10mm; background: #dc2626; clip-path: polygon(0 0, 100% 0, 75% 100%, 0 100%); z-index: 2;"></div>
                <div style="position: absolute; top: 0; left: 0; width: 44mm; height: 5mm; background: #b91c1c; clip-path: polygon(0 0, 100% 0, 85% 100%, 0 100%); z-index: 1;"></div>
                
                <!-- Left: Brand Logo & Identity -->
                <div style="width: 58mm; padding: 2mm 3mm 2mm 4mm; display: flex; flex-direction: column; justify-content: center; position: relative; z-index: 3;">
                    <div style="display: flex; align-items: center; gap: 2.5mm;">
                        <!-- Geometric 4-Diamond Icon -->
                        <svg viewBox="0 0 40 40" style="width: 6.5mm; height: 6.5mm; flex-shrink: 0;">
                            <polygon points="20,2 26,10 20,18 14,10" fill="#0284c7" />
                            <polygon points="32,14 38,22 32,30 26,22" fill="#0f2b5c" />
                            <polygon points="8,14 14,22 8,30 2,22" fill="#0f2b5c" />
                            <polygon points="20,26 26,34 20,42 14,34" fill="#dc2626" />
                        </svg>
                        <div>
                            <div style="font-size: 13pt; font-weight: 900; line-height: 1; color: #0f2b5c; letter-spacing: -0.5px;">
                                ${t.brandLogoText || 'Style'} <span style="font-weight: 700; color: #475569; font-size: 11pt;">${t.brandLogoAccent || 'steel'}</span>
                            </div>
                            <div style="font-size: 4.8pt; font-weight: 800; color: #0284c7; letter-spacing: 1.2px; text-transform: uppercase; margin-top: 0.5mm;">
                                ${t.brandLogoSubtext || 'WINDOWS & DOORS'}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Center: Hero Graphic / Fabricator & House Visual -->
                <div style="flex: 1; position: relative; overflow: hidden; background: #f1f5f9;">
                    <img src="${t.heroImageUrl || 'https://images.unsplash.com/photo-1541888946425-d0fbb186156f?w=600&auto=format&fit=crop&q=80'}" 
                         style="width: 100%; height: 100%; object-fit: cover; object-position: center 25%;" 
                         alt="Hero Visual">
                    <!-- Subtle Dark Gradient Overlay for Contrast -->
                    <div style="position: absolute; inset: 0; background: linear-gradient(90deg, rgba(255,255,255,0.4) 0%, rgba(15,23,42,0.1) 40%, rgba(15,23,42,0.85) 75%, rgba(15,23,42,0.95) 100%);"></div>
                </div>

                <!-- Right: "10 YEARS WARRANTY" / Life Time SERVICE Hero Badge -->
                <div style="position: absolute; right: 0; top: 0; bottom: 0; width: 62mm; background: rgba(10, 25, 47, 0.92); backdrop-filter: blur(4px); padding: 2mm 3.5mm; display: flex; flex-direction: column; justify-content: center; z-index: 4; border-left: 2px solid #f59e0b;">
                    <!-- Social media handle -->
                    <div style="position: absolute; top: 1.5mm; right: 3mm; font-size: 4.2pt; color: #94a3b8; display: flex; align-items: center; gap: 1mm;">
                        <span style="display: inline-block; width: 2.2mm; height: 2.2mm; border-radius: 50%; background: #38bdf8; text-align: center; line-height: 2.2mm; font-size: 3pt; color: white;">f</span>
                        <span>${t.socialHandle || '@stylosteel'}</span>
                    </div>

                    <div style="font-size: 10pt; font-weight: 900; color: #ffffff; letter-spacing: 0.2px; line-height: 1.05; text-transform: uppercase;">
                        ${t.warrantyHeading || '10 YEARS WARRANTY'}
                    </div>
                    <div style="font-size: 8.5pt; font-weight: 800; line-height: 1.1; margin-top: 0.5mm;">
                        <span style="color: #fbbf24;">${(t.warrantySubtitle || 'Life Time SERVICE').split(' ')[0]}</span> 
                        <span style="color: #ffffff;">${(t.warrantySubtitle || 'Life Time SERVICE').split(' ').slice(1).join(' ')}</span>
                    </div>
                    <div style="font-size: 5.5pt; font-weight: 700; color: #f8fafc; margin-top: 0.8mm; line-height: 1.2; font-family: 'Anek Malayalam', 'Manjari', sans-serif;">
                        ${t.regionalTagline || '“വിശ്വസിക്കാം സ്റ്റൈലോ നൽകുന്ന ഉറപ്പ് ”'}
                    </div>
                </div>
            </div>

            <!-- ================= MIDDLE WARRANTY CARD DETAILS BOX ================= -->
            <div style="height: 21mm; padding: 1mm 3.5mm 0.5mm 3.5mm; display: flex; flex-direction: column; justify-content: space-between;">
                <!-- Header Pill & Date -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.8mm;">
                    <!-- Red Badge "WARRANTY CARD" -->
                    <div style="background: #b91c1c; color: #ffffff; font-size: 6.2pt; font-weight: 800; letter-spacing: 0.5px; padding: 1mm 3.5mm; border-radius: 9999px; text-transform: uppercase; box-shadow: 0 1px 3px rgba(185, 28, 28, 0.4);">
                        ${t.cardTitle || 'WARRANTY CARD'}
                    </div>
                    <!-- Date -->
                    <div style="font-size: 5.8pt; font-weight: 700; color: #334155;">
                        Date: <span style="font-family: monospace; font-size: 6.2pt; color: #0f172a; border-bottom: 1px dotted #94a3b8; padding: 0 1mm;">${invoiceDate}</span>
                    </div>
                </div>

                <!-- Two-Column Form Container with Dotted Lines -->
                <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 2mm; padding: 1.5mm 2.5mm; display: flex; justify-content: space-between; gap: 3mm; height: 14mm; box-sizing: border-box;">
                    <!-- Left Column: Customer Name, Address, Phone -->
                    <div style="flex: 1.15; display: flex; flex-direction: column; justify-content: space-between; font-size: 5.2pt; color: #1e293b;">
                        <!-- Customer Name -->
                        <div style="display: flex; align-items: baseline; white-space: nowrap; overflow: hidden;">
                            <span style="font-weight: 700; color: #334155; width: 19mm; flex-shrink: 0;">Customer Name :</span>
                            <span style="font-weight: 800; color: #0f172a; border-bottom: 1px dotted #94a3b8; flex: 1; padding-left: 1mm; overflow: hidden; text-overflow: ellipsis;">
                                ${customerName}
                            </span>
                        </div>
                        <!-- Address -->
                        <div style="display: flex; align-items: baseline; white-space: nowrap; overflow: hidden;">
                            <span style="font-weight: 700; color: #334155; width: 19mm; flex-shrink: 0;">Address :</span>
                            <span style="font-weight: 600; color: #1e293b; border-bottom: 1px dotted #94a3b8; flex: 1; padding-left: 1mm; overflow: hidden; text-overflow: ellipsis;">
                                ${customerAddress}
                            </span>
                        </div>
                        <!-- Phone Number -->
                        <div style="display: flex; align-items: baseline; white-space: nowrap; overflow: hidden;">
                            <span style="font-weight: 700; color: #334155; width: 19mm; flex-shrink: 0;">Phone Number :</span>
                            <span style="font-weight: 800; font-family: monospace; color: #0284c7; border-bottom: 1px dotted #94a3b8; flex: 1; padding-left: 1mm;">
                                ${customerPhone}
                            </span>
                        </div>
                    </div>

                    <!-- Right Column: Invoice No, Order No, Authorized Sign & Seal Placeholder -->
                    <div style="flex: 0.95; display: flex; justify-content: space-between; gap: 2mm;">
                        <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-between; font-size: 5.2pt; color: #1e293b;">
                            <div style="display: flex; align-items: baseline; white-space: nowrap; overflow: hidden;">
                                <span style="font-weight: 700; color: #334155; width: 15mm; flex-shrink: 0;">Invoice No :</span>
                                <span style="font-weight: 800; font-family: monospace; color: #0f172a; border-bottom: 1px dotted #94a3b8; flex: 1; padding-left: 1mm;">
                                    ${invoiceNo}
                                </span>
                            </div>
                            <div style="display: flex; align-items: baseline; white-space: nowrap; overflow: hidden;">
                                <span style="font-weight: 700; color: #334155; width: 15mm; flex-shrink: 0;">Order No :</span>
                                <span style="font-weight: 800; font-family: monospace; color: #0f172a; border-bottom: 1px dotted #94a3b8; flex: 1; padding-left: 1mm;">
                                    ${orderNo}
                                </span>
                            </div>
                            <div style="font-size: 4.6pt; font-weight: 700; color: #475569;">
                                Authorized Sign &amp; Seal:
                            </div>
                        </div>

                        <!-- Dynamic Placeholder: Fetch & Display Authorized Sign & Seal as PNG Image -->
                        <div id="authorizedSignSealPlaceholder" style="width: 28mm; height: 11mm; display: flex; align-items: center; justify-content: center; position: relative;">
                            ${t.signSealPngUrl ? `
                                <img src="${t.signSealPngUrl}" alt="Authorized Sign & Seal" 
                                     style="max-width: 100%; max-height: 100%; object-fit: contain; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.15));" />
                            ` : `
                                <div style="border: 1px dashed #94a3b8; border-radius: 1mm; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 4pt; color: #94a3b8;">
                                    Sign &amp; Seal
                                </div>
                            `}
                        </div>
                    </div>
                </div>
            </div>

            <!-- ================= LOWER SECTION: TERMS & CONDITIONS ================= -->
            <div style="height: 44mm; padding: 0.5mm 3.5mm 0 3.5mm; display: flex; justify-content: space-between; gap: 3.5mm; overflow: hidden;">
                <!-- Column 1: Terms & Conditions -->
                <div style="flex: 1; display: flex; flex-direction: column;">
                    <!-- Navy Pill Header -->
                    <div style="background: #0f2b5c; color: #ffffff; font-size: 5.5pt; font-weight: 800; padding: 0.8mm 2.5mm; border-radius: 9999px; display: inline-block; width: fit-content; text-transform: uppercase; margin-bottom: 0.8mm; letter-spacing: 0.3px;">
                        Terms &amp; Conditions
                    </div>
                    <!-- Bullets List with Diamond Bullets -->
                    <div style="flex: 1; font-size: 4.1pt; line-height: 1.25; color: #1e293b; overflow: hidden; display: flex; flex-direction: column; gap: 0.5mm;">
                        ${cleanTerms.map(pt => `
                            <div style="display: flex; align-items: flex-start; gap: 1mm;">
                                <span style="color: #0284c7; font-size: 4.5pt; line-height: 1; flex-shrink: 0; margin-top: 0.2mm;">◆</span>
                                <span style="flex: 1;">${pt}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Column 2: Warranty Does Not Cover The Following -->
                <div style="flex: 1; display: flex; flex-direction: column;">
                    <!-- Navy Pill Header -->
                    <div style="background: #0f2b5c; color: #ffffff; font-size: 5.5pt; font-weight: 800; padding: 0.8mm 2.5mm; border-radius: 9999px; display: inline-block; width: fit-content; text-transform: uppercase; margin-bottom: 0.8mm; letter-spacing: 0.3px;">
                        Warranty Does Not Cover The Following
                    </div>
                    <!-- Bullets List with Diamond Bullets -->
                    <div style="flex: 1; font-size: 4.1pt; line-height: 1.25; color: #1e293b; overflow: hidden; display: flex; flex-direction: column; gap: 0.5mm;">
                        ${(t.warrantyNotCovered || []).map(pt => `
                            <div style="display: flex; align-items: flex-start; gap: 1mm;">
                                <span style="color: #0284c7; font-size: 4.5pt; line-height: 1; flex-shrink: 0; margin-top: 0.2mm;">◆</span>
                                <span style="flex: 1;">${pt}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- ================= FOOTER CONTACT RIBBON ================= -->
            <div style="
                height: 8.5mm;
                background: #0f2b5c;
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 0 4mm;
                clip-path: polygon(0 0, 100% 0, 98.5% 100%, 1.5% 100%);
                font-size: 5.2pt;
                font-weight: 700;
                letter-spacing: 0.2px;
            ">
                <!-- Left: Phones -->
                <div style="display: flex; align-items: center; gap: 1.5mm;">
                    <span style="display: inline-flex; align-items: center; justify-content: center; width: 3.5mm; height: 3.5mm; border-radius: 50%; background: #0284c7; color: white; font-size: 3pt;">📞</span>
                    <span style="font-family: monospace; font-size: 5.5pt; font-weight: 800; letter-spacing: 0.3px;">
                        ${t.footerPhones || '+91 8086888600 / +91 8086888500'}
                    </span>
                </div>

                <!-- Center: Tagline -->
                <div style="font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; color: #f8fafc; font-size: 5.2pt; border-left: 1px solid rgba(255,255,255,0.25); border-right: 1px solid rgba(255,255,255,0.25); padding: 0 3mm;">
                    ${t.footerTagline || 'Steel Windows & Door Manufacturers'}
                </div>

                <!-- Right: Location Address -->
                <div style="display: flex; align-items: center; gap: 1.5mm;">
                    <span style="display: inline-flex; align-items: center; justify-content: center; width: 3.5mm; height: 3.5mm; border-radius: 50%; background: #0284c7; color: white; font-size: 3pt;">📍</span>
                    <span style="color: #e2e8f0; font-size: 5.2pt;">
                        ${t.footerAddress || 'Kondotty Road, Mundakkulam'}
                    </span>
                </div>
            </div>
        </div>
    `;
}

/**
 * ============================================================================
 * AUTO PDF GENERATOR WITH SPECIFIC CUSTOM PAGE SIZE: 159 mm x 102 mm
 * Requirement: Page Dimensions: 159 mm (Width) x 102 mm (Height)
 * ============================================================================
 */
export async function generateWarrantyCardPDF(invoiceData, options = {}) {
    const store = window.Store || Store;
    await getWarrantyTemplatesData();
    const template = getActiveWarrantyTemplate(options.templateId);

    const safeInvNo = (invoiceData.id || invoiceData.invNo || 'INV-101').replace(/[^a-zA-Z0-9_-]/g, '_');
    const custRaw = typeof invoiceData.customer === 'string' ? invoiceData.customer : (invoiceData.customer?.name || 'Customer');
    const safeCust = custRaw.replace(/[^a-zA-Z0-9_-]/g, '_');
    const filename = `Warranty_Card_${safeInvNo}_${safeCust}.pdf`;

    // 1. Create off-screen container with exact 159 mm x 102 mm dimensions
    const tempContainer = document.createElement('div');
    tempContainer.style.cssText = `
        position: fixed;
        left: -9999px;
        top: 0;
        width: 159mm;
        height: 102mm;
        background: #ffffff;
        z-index: -100;
        overflow: hidden;
    `;
    tempContainer.innerHTML = renderWarrantyCardHTML(invoiceData, template, { isPreview: false });
    document.body.appendChild(tempContainer);

    const cardEl = tempContainer.querySelector('#printable-warranty-card') || tempContainer;

    try {
        // Ensure images and fonts are loaded
        if (window.ensureImagesLoaded) {
            await window.ensureImagesLoaded(cardEl);
        } else {
            // Short grace period for image rasterization
            await new Promise(r => setTimeout(r, 200));
        }

        if (window.html2pdf) {
            // STRICT PAGE DIMENSIONS CONFIGURATION: 159 mm (Width) x 102 mm (Height)
            const opt = {
                margin: 0,
                filename: filename,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: {
                    scale: 3, // Ultra-high-density 300+ DPI print quality
                    useCORS: true,
                    logging: false,
                    letterRendering: true
                },
                jsPDF: {
                    unit: 'mm',
                    format: [159, 102], // Specific Custom Size: 159 mm (Width) x 102 mm (Height)
                    orientation: 'landscape'
                }
            };

            if (options.returnBlobOnly) {
                const pdfBlob = await window.html2pdf().set(opt).from(cardEl).outputPdf('blob');
                return pdfBlob;
            }

            if (window.showStudioToast) {
                window.showStudioToast(`Auto-generating Warranty Card PDF (159 x 102 mm)...`);
            }

            await window.html2pdf().set(opt).from(cardEl).save();

            if (window.showStudioToast) {
                window.showStudioToast(`✓ Downloaded ${filename} (159 x 102 mm)!`);
            }

            // Record in Store state
            if (!store.state.warrantyCards) store.state.warrantyCards = [];
            store.state.warrantyCards.unshift({
                id: `WC-${Date.now()}`,
                invoiceId: invoiceData.id || invoiceNo,
                customer: custRaw,
                templateId: template.id,
                templateName: template.name,
                generatedAt: new Date().toISOString()
            });
            store.saveState();

            return { success: true, filename };
        } else {
            console.warn('[Warranty] html2pdf not available, falling back to window.print');
            window.print();
            return { success: true, fallbackPrint: true };
        }
    } catch (err) {
        console.error('Warranty Card PDF Generation error:', err);
        if (window.showStudioToast) {
            window.showStudioToast(`Failed to generate PDF: ${err.message}`);
        }
        return { success: false, error: err.message };
    } finally {
        tempContainer.remove();
    }
}

/**
 * Triggered automatically when an invoice is saved / generated
 */
window.autoGenerateWarrantyCardOnInvoice = async (invoice) => {
    console.log(`[WARRANTY AUTO-GENERATION] Invoice ${invoice.id} created -> Automatically generating 159x102 mm Warranty Card PDF...`);
    
    // Automatically trigger PDF download
    setTimeout(async () => {
        try {
            await generateWarrantyCardPDF(invoice, { autoDownload: true });
        } catch (e) {
            console.error('Auto warranty card trigger error:', e);
        }
    }, 450);
};

/**
 * ============================================================================
 * INTERACTIVE PREVIEW & ACTION MODAL
 * ============================================================================
 */
window.openWarrantyCardModal = async (invoiceOrId) => {
    const existing = document.getElementById('warranty-card-modal');
    if (existing) existing.remove();

    const store = window.Store || Store;
    let invoice = invoiceOrId;
    if (typeof invoiceOrId === 'string') {
        invoice = (store.state.sales || []).find(s => s.id === invoiceOrId) || { id: invoiceOrId };
    }

    const wtData = await getWarrantyTemplatesData();
    const templates = wtData.templates || DEFAULT_WARRANTY_TEMPLATES;
    let selectedTemplateId = wtData.activeTemplateId || 'template-1';

    const modal = document.createElement('div');
    modal.id = 'warranty-card-modal';
    modal.className = 'modal-backdrop animate-fade-in';
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.88); backdrop-filter: blur(12px);
        display: flex; align-items: center; justify-content: center; z-index: 100090; padding: 1rem;
    `;

    const renderModalContent = () => {
        const curTemplate = templates.find(t => t.id === selectedTemplateId) || templates[0];

        return `
            <div class="glass-panel" style="
                width: 900px; max-width: 96vw; max-height: 94vh;
                background: #090e17;
                border: 1.5px solid rgba(2, 132, 199, 0.4);
                border-radius: var(--radius-lg, 16px);
                padding: 1.5rem;
                display: flex; flex-direction: column;
                box-shadow: 0 25px 70px rgba(0, 0, 0, 0.9), 0 0 40px rgba(2, 132, 199, 0.2);
                overflow: hidden;
            ">
                <!-- Header -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-shrink: 0; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.85rem;">
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div style="width: 42px; height: 42px; border-radius: 10px; background: rgba(2, 132, 199, 0.16); border: 1px solid #38bdf8; display: flex; align-items: center; justify-content: center; color: #38bdf8;">
                            <i data-lucide="shield-check" style="width: 24px; height: 24px;"></i>
                        </div>
                        <div>
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <h3 style="margin: 0; font-size: 1.2rem; color: #f8fafc; font-weight: 700;">Warranty Certificate</h3>
                                <span style="font-size: 0.68rem; background: rgba(56, 189, 248, 0.2); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.35); padding: 1px 7px; border-radius: 9999px; font-weight: 700;">
                                    159 x 102 mm PDF
                                </span>
                            </div>
                            <p style="margin: 2px 0 0; font-size: 0.76rem; color: #94a3b8;">
                                Auto-generated for <strong>${invoice.customer || 'Customer'}</strong> • Invoice <strong>${invoice.id || 'INV-101'}</strong>
                            </p>
                        </div>
                    </div>

                    <!-- Template Switcher Pills -->
                    <div style="display: flex; align-items: center; gap: 6px;">
                        <span style="font-size: 0.72rem; color: #94a3b8; font-weight: 600;">Template:</span>
                        <select id="modalTemplateSelector" onchange="window.switchModalWarrantyTemplate(this.value)" class="glass-input" style="padding: 4px 8px; font-size: 0.78rem; background: rgba(0,0,0,0.5); color: #f8fafc; border: 1px solid rgba(255,255,255,0.2);">
                            ${templates.map(t => `
                                <option value="${t.id}" ${t.id === selectedTemplateId ? 'selected' : ''}>
                                    ${t.name} ${t.id === wtData.activeTemplateId ? '(Active)' : ''}
                                </option>
                            `).join('')}
                        </select>
                        <button type="button" onclick="document.getElementById('warranty-card-modal').remove()" style="background: transparent; border: none; color: #94a3b8; cursor: pointer; padding: 4px; margin-left: 8px;" title="Close">
                            <i data-lucide="x" style="width: 20px; height: 20px;"></i>
                        </button>
                    </div>
                </div>

                <!-- Preview Area -->
                <div style="flex: 1; overflow-y: auto; display: flex; align-items: center; justify-content: center; padding: 1rem; background: rgba(0, 0, 0, 0.4); border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.05);">
                    <div id="warrantyCardModalPreviewHost" style="transform: scale(0.95); transform-origin: center center;">
                        ${renderWarrantyCardHTML(invoice, curTemplate, { isPreview: true })}
                    </div>
                </div>

                <!-- Footer Actions -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem; pt-3; border-top: 1px solid rgba(255, 255, 255, 0.08); flex-shrink: 0; flex-wrap: wrap; gap: 0.75rem;">
                    <div style="display: flex; gap: 6px; align-items: center;">
                        <button type="button" class="btn btn-secondary" onclick="window.switchSettingsTab('accounts_config'); setTimeout(() => { window.switchAccountsConfigSubTab && window.switchAccountsConfigSubTab('warranty'); document.getElementById('warranty-card-modal')?.remove(); }, 150);" style="font-size: 0.78rem; padding: 0.5rem 0.85rem; display: inline-flex; align-items: center; gap: 5px;">
                            <i data-lucide="settings" style="width: 14px; height: 14px;"></i>
                            <span>Customize in Settings</span>
                        </button>
                        <button type="button" class="btn btn-secondary" onclick="window.setActiveWarrantyTemplateGlobal('${curTemplate.id}')" style="font-size: 0.78rem; padding: 0.5rem 0.85rem; color: #38bdf8; border-color: rgba(56, 189, 248, 0.35);">
                            Set as Default for Auto-Invoices
                        </button>
                    </div>

                    <div style="display: flex; gap: 8px; align-items: center;">
                        <button type="button" class="btn btn-secondary" onclick="document.getElementById('warranty-card-modal').remove()" style="padding: 0.55rem 1.15rem; font-size: 0.84rem;">
                            Close
                        </button>
                        <button type="button" class="btn btn-primary" onclick="window.downloadWarrantyCardFromModal()" style="
                            padding: 0.6rem 1.45rem;
                            font-size: 0.86rem;
                            font-weight: 700;
                            background: linear-gradient(135deg, #0284c7, #2563eb);
                            color: white;
                            border: 1px solid #38bdf8;
                            border-radius: 8px;
                            display: inline-flex;
                            align-items: center;
                            gap: 6px;
                            box-shadow: 0 4px 15px rgba(2, 132, 199, 0.4);
                        ">
                            <i data-lucide="download" style="width: 16px; height: 16px;"></i>
                            <span>Download PDF (159 x 102 mm)</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    };

    modal.innerHTML = renderModalContent();
    document.body.appendChild(modal);
    if (window.lucide) window.lucide.createIcons();

    // Modal helpers
    window.switchModalWarrantyTemplate = (tId) => {
        selectedTemplateId = tId;
        const cur = templates.find(t => t.id === tId) || templates[0];
        const host = document.getElementById('warrantyCardModalPreviewHost');
        if (host) host.innerHTML = renderWarrantyCardHTML(invoice, cur, { isPreview: true });
    };

    window.downloadWarrantyCardFromModal = async () => {
        const cur = templates.find(t => t.id === selectedTemplateId) || templates[0];
        await generateWarrantyCardPDF(invoice, { templateId: cur.id, autoDownload: true });
    };

    window.setActiveWarrantyTemplateGlobal = async (tId) => {
        const store = window.Store || Store;
        wtData.activeTemplateId = tId;
        store.state.warrantyTemplates = wtData;
        try {
            await fetch('/api/warranty/templates', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ activeTemplateId: tId })
            });
        } catch (e) {
            console.warn('Saved active template locally:', e);
        }
        if (window.showStudioToast) window.showStudioToast(`Template "${tId}" set as active for auto-invoice generation!`);
        modal.innerHTML = renderModalContent();
        if (window.lucide) window.lucide.createIcons();
    };
};

/**
 * Shorthand helper for sales list / invoice table
 */
window.generateAndOpenWarrantyCard = (invoiceId) => {
    window.openWarrantyCardModal(invoiceId);
};

/**
 * ============================================================================
 * SETTINGS BACKEND CUSTOMIZATION INTERFACE
 * Route: Settings -> Accounts Configuration -> Warranty
 * Allows editing all elements:
 * - Company Name (replacing 'style Steel Doors & Windows')
 * - '10 YEARS WARRANTY' text
 * - Terms & Conditions (English + Malayalam)
 * - 'Warranty Does Not Cover' clauses (English + Malayalam)
 * - Layout images (Hero URL & Authorized Sign & Seal PNG)
 * - Footer contact details (Phones, Tagline, Location)
 * - Create, edit, and save up to 3 customizable templates
 * ============================================================================
 */
export function renderWarrantySettingsHTML(state) {
    const store = window.Store || Store;
    const wtData = (store.state && store.state.warrantyTemplates) || {
        activeTemplateId: 'template-1',
        templates: JSON.parse(JSON.stringify(DEFAULT_WARRANTY_TEMPLATES))
    };

    const templates = wtData.templates || DEFAULT_WARRANTY_TEMPLATES;
    if (!window.currentWarrantyEditTemplateId) {
        window.currentWarrantyEditTemplateId = wtData.activeTemplateId || 'template-1';
    }

    const curTemplate = templates.find(t => t.id === window.currentWarrantyEditTemplateId) || templates[0];

    const sampleInvoice = {
        id: 'INV-2025-101',
        orderNo: 'ORD-4401',
        date: new Date().toLocaleDateString('en-GB'),
        customer: {
            name: 'Arun Kumar',
            address: 'Rose Villa, Calicut, Kerala',
            phone: '+91 9846 112 233'
        }
    };

    return `
        <div class="warranty-settings-container animate-fade-in" style="display: flex; flex-direction: column; gap: 1.25rem;">
            
            <!-- Executive Banner -->
            <div style="background: linear-gradient(135deg, rgba(2, 132, 199, 0.12), rgba(37, 99, 235, 0.08)); border: 1.5px solid rgba(2, 132, 199, 0.35); border-radius: var(--radius-lg, 16px); padding: 1.5rem 1.85rem;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem;">
                    <div style="display: flex; align-items: center; gap: 0.85rem;">
                        <div style="width: 48px; height: 48px; border-radius: 12px; background: rgba(2, 132, 199, 0.2); border: 1.5px solid #38bdf8; display: flex; align-items: center; justify-content: center; color: #38bdf8; box-shadow: 0 0 20px rgba(56, 189, 248, 0.35);">
                            <i data-lucide="shield-check" style="width: 26px; height: 26px;"></i>
                        </div>
                        <div>
                            <div style="display: flex; align-items: center; gap: 0.6rem;">
                                <h2 style="margin: 0; font-size: 1.4rem; color: #f8fafc; font-weight: 700;">Warranty Card Engine &amp; Templates</h2>
                                <span style="font-size: 0.7rem; background: rgba(34, 197, 94, 0.2); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.4); padding: 2px 8px; border-radius: 9999px; font-weight: 700;">
                                    Auto-Generation Active
                                </span>
                                <span style="font-size: 0.7rem; background: rgba(56, 189, 248, 0.2); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.4); padding: 2px 8px; border-radius: 9999px; font-weight: 700;">
                                    159 x 102 mm PDF
                                </span>
                            </div>
                            <p style="margin: 3px 0 0; color: #94a3b8; font-size: 0.84rem;">
                                Configure multi-template warranty certificates, dynamic brand mapping, custom clauses, and PNG authorized sign &amp; seal.
                            </p>
                        </div>
                    </div>

                    <div style="display: flex; gap: 8px; align-items: center;">
                        <button type="button" class="btn btn-secondary" onclick="window.testDownloadWarrantyPDF('${curTemplate.id}')" style="display: inline-flex; align-items: center; gap: 6px; padding: 0.55rem 1.15rem; font-size: 0.84rem; font-weight: 700; color: #38bdf8; border-color: rgba(56, 189, 248, 0.4);">
                            <i data-lucide="file-down" style="width: 15px; height: 15px;"></i>
                            <span>Test Download (159 x 102 mm)</span>
                        </button>
                        <button type="button" class="btn btn-secondary" onclick="window.resetWarrantyTemplatesToDefaults()" style="display: inline-flex; align-items: center; gap: 6px; padding: 0.55rem 1.15rem; font-size: 0.84rem; color: #f87171; border-color: rgba(239, 68, 68, 0.35);">
                            <i data-lucide="rotate-ccw" style="width: 15px; height: 15px;"></i>
                            <span>Reset Defaults</span>
                        </button>
                    </div>
                </div>

                <!-- 3 Template Switcher Bar -->
                <div style="margin-top: 1.25rem; pt-3; border-top: 1px solid rgba(255,255,255,0.08); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.85rem;">
                    <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                        ${templates.map((tpl, idx) => {
                            const isCurrent = tpl.id === curTemplate.id;
                            const isActiveForInvoices = tpl.id === wtData.activeTemplateId;
                            return `
                                <button type="button" onclick="window.selectWarrantyEditTemplate('${tpl.id}')" style="
                                    padding: 0.5rem 1.15rem;
                                    font-size: 0.82rem;
                                    font-weight: ${isCurrent ? '700' : '500'};
                                    background: ${isCurrent ? 'linear-gradient(135deg, #0284c7, #2563eb)' : 'rgba(255,255,255,0.05)'};
                                    color: ${isCurrent ? 'white' : '#cbd5e1'};
                                    border: 1px solid ${isCurrent ? '#38bdf8' : 'rgba(255,255,255,0.12)'};
                                    border-radius: 8px;
                                    cursor: pointer;
                                    display: inline-flex;
                                    align-items: center;
                                    gap: 6px;
                                    transition: all 0.2s;
                                ">
                                    <span>${idx + 1}. ${tpl.name}</span>
                                    ${isActiveForInvoices ? `
                                        <span style="font-size: 0.65rem; background: #22c55e; color: white; padding: 1px 6px; border-radius: 9999px; font-weight: 800;">
                                            ACTIVE
                                        </span>
                                    ` : ''}
                                </button>
                            `;
                        }).join('')}
                    </div>

                    <!-- Set as active button -->
                    <div>
                        ${curTemplate.id !== wtData.activeTemplateId ? `
                            <button type="button" class="btn btn-secondary" onclick="window.setAsActiveInvoiceTemplate('${curTemplate.id}')" style="padding: 0.45rem 1rem; font-size: 0.78rem; color: #4ade80; border-color: rgba(34, 197, 94, 0.4);">
                                ✓ Use This Template for Auto-Invoice Generation
                            </button>
                        ` : `
                            <span style="font-size: 0.78rem; color: #4ade80; font-weight: 700; display: inline-flex; align-items: center; gap: 5px;">
                                <i data-lucide="check" style="width: 14px; height: 14px;"></i> Currently Active for Auto-Invoices
                            </span>
                        `}
                    </div>
                </div>
            </div>

            <!-- Main Layout: Editor on Left, Live 159x102 mm Preview on Right -->
            <div style="display: grid; grid-template-columns: minmax(420px, 1.1fr) minmax(380px, 0.9fr); gap: 1.25rem; align-items: start;">
                
                <!-- LEFT COLUMN: EDITABLE FIELDS FORM -->
                <form autocomplete="off" id="warrantyTemplateForm" onsubmit="window.saveWarrantyTemplateForm(event, '${curTemplate.id}')" style="background: var(--color-bg-card, #0f172a); border: 1px solid var(--glass-border, rgba(255,255,255,0.1)); border-radius: var(--radius-lg, 16px); padding: 1.5rem; display: flex; flex-direction: column; gap: 1.1rem;">
                    
                    <div style="font-size: 0.88rem; font-weight: 700; color: #f8fafc; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.5rem; display: flex; justify-content: space-between; align-items: center;">
                        <span>Template Specifications (${curTemplate.name})</span>
                        <span style="font-size: 0.72rem; color: #38bdf8;">Template ID: ${curTemplate.id}</span>
                    </div>

                    <!-- Template Display Name -->
                    <div>
                        <label style="display: block; font-size: 0.76rem; font-weight: 600; color: #cbd5e1; margin-bottom: 0.35rem;">
                            Template Name
                        </label>
                        <input autocomplete="new-password" type="text" id="tplNameInput" required value="${curTemplate.name || ''}" 
                               class="glass-input" style="width: 100%; font-size: 0.84rem;">
                    </div>

                    <!-- Brand / Company Name in Terms -->
                    <div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
                            <label style="font-size: 0.76rem; font-weight: 600; color: #cbd5e1;">
                                Active Brand / Company Name in Terms
                            </label>
                            <span style="font-size: 0.68rem; color: #38bdf8;">(Dynamically replaces "style Steel Doors &amp; Windows")</span>
                        </div>
                        <input autocomplete="new-password" type="text" id="tplBrandInput" required value="${curTemplate.brandName || ''}" 
                               oninput="window.liveUpdateWarrantyPreview()" 
                               class="glass-input" style="width: 100%; font-size: 0.84rem;">
                    </div>

                    <!-- Warranty Heading & Subtitle -->
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                        <div>
                            <label style="display: block; font-size: 0.76rem; font-weight: 600; color: #cbd5e1; margin-bottom: 0.35rem;">
                                Warranty Heading
                            </label>
                            <input autocomplete="new-password" type="text" id="tplHeadingInput" required value="${curTemplate.warrantyHeading || '10 YEARS WARRANTY'}" 
                                   oninput="window.liveUpdateWarrantyPreview()" 
                                   class="glass-input" style="width: 100%; font-size: 0.84rem;">
                        </div>
                        <div>
                            <label style="display: block; font-size: 0.76rem; font-weight: 600; color: #cbd5e1; margin-bottom: 0.35rem;">
                                Warranty Subtitle
                            </label>
                            <input autocomplete="new-password" type="text" id="tplSubtitleInput" required value="${curTemplate.warrantySubtitle || 'Life Time SERVICE'}" 
                                   oninput="window.liveUpdateWarrantyPreview()" 
                                   class="glass-input" style="width: 100%; font-size: 0.84rem;">
                        </div>
                    </div>

                    <!-- Regional Tagline & Card Title Badge -->
                    <div style="display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 0.75rem;">
                        <div>
                            <label style="display: block; font-size: 0.76rem; font-weight: 600; color: #cbd5e1; margin-bottom: 0.35rem;">
                                Regional Malayalam Tagline
                            </label>
                            <input autocomplete="new-password" type="text" id="tplRegionalTaglineInput" value="${curTemplate.regionalTagline || '“വിശ്വസിക്കാം സ്റ്റൈലോ നൽകുന്ന ഉറപ്പ് ”'}" 
                                   oninput="window.liveUpdateWarrantyPreview()" 
                                   class="glass-input" style="width: 100%; font-size: 0.84rem;">
                        </div>
                        <div>
                            <label style="display: block; font-size: 0.76rem; font-weight: 600; color: #cbd5e1; margin-bottom: 0.35rem;">
                                Card Badge Label
                            </label>
                            <input autocomplete="new-password" type="text" id="tplCardTitleInput" value="${curTemplate.cardTitle || 'WARRANTY CARD'}" 
                                   oninput="window.liveUpdateWarrantyPreview()" 
                                   class="glass-input" style="width: 100%; font-size: 0.84rem;">
                        </div>
                    </div>

                    <!-- Layout Images & Authorized Sign & Seal -->
                    <div style="background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 10px; padding: 0.85rem;">
                        <div style="font-size: 0.78rem; font-weight: 700; color: #38bdf8; margin-bottom: 0.65rem; text-transform: uppercase; letter-spacing: 0.5px;">
                            Layout Visuals &amp; Authorized Sign / Seal
                        </div>

                        <!-- Hero Image URL -->
                        <div style="margin-bottom: 0.75rem;">
                            <label style="display: block; font-size: 0.74rem; font-weight: 600; color: #cbd5e1; margin-bottom: 0.3rem;">
                                Hero Banner Image URL (Fabricator &amp; House Photo)
                            </label>
                            <input autocomplete="new-password" type="text" id="tplHeroImgInput" value="${curTemplate.heroImageUrl || ''}" 
                                   oninput="window.liveUpdateWarrantyPreview()" 
                                   class="glass-input" style="width: 100%; font-size: 0.82rem;" placeholder="https://...">
                        </div>

                        <!-- Authorized Sign & Seal (PNG) Dynamic Placeholder -->
                        <div>
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.3rem;">
                                <label style="font-size: 0.74rem; font-weight: 600; color: #cbd5e1;">
                                    Authorized Sign &amp; Seal (PNG Image / Transparent Stamp)
                                </label>
                                <span style="font-size: 0.68rem; color: #22c55e;">PNG / SVG format</span>
                            </div>
                            <div style="display: flex; gap: 0.5rem; align-items: center;">
                                <input autocomplete="new-password" type="text" id="tplSignSealInput" value="${curTemplate.signSealPngUrl || ''}" 
                                       oninput="window.liveUpdateWarrantyPreview()" 
                                       class="glass-input" style="flex: 1; font-size: 0.82rem;" placeholder="PNG data URI or image URL">
                                <label style="background: rgba(56, 189, 248, 0.15); border: 1px solid #38bdf8; color: #38bdf8; padding: 0.45rem 0.85rem; border-radius: 6px; font-size: 0.78rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;">
                                    <i data-lucide="upload" style="width: 14px; height: 14px;"></i>
                                    <span>Upload PNG</span>
                                    <input type="file" accept="image/png,image/svg+xml" onchange="window.handleSignSealUpload(event)" style="display: none;">
                                </label>
                            </div>
                        </div>
                    </div>

                    <!-- Terms & Conditions Clauses (English & Malayalam) -->
                    <div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
                            <label style="font-size: 0.76rem; font-weight: 600; color: #cbd5e1;">
                                Terms &amp; Conditions (One clause per line)
                            </label>
                            <span style="font-size: 0.68rem; color: #94a3b8;">Bilingual English + Malayalam</span>
                        </div>
                        <textarea autocomplete="new-password" id="tplTermsInput" oninput="window.liveUpdateWarrantyPreview()" rows="5" class="glass-input" style="width: 100%; font-size: 0.78rem; line-height: 1.4; resize: vertical;">${(curTemplate.termsAndConditions || []).join('\n')}</textarea>
                    </div>

                    <!-- Warranty Does Not Cover Clauses -->
                    <div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
                            <label style="font-size: 0.76rem; font-weight: 600; color: #cbd5e1;">
                                Warranty Does Not Cover The Following (One clause per line)
                            </label>
                            <span style="font-size: 0.68rem; color: #94a3b8;">Bilingual English + Malayalam</span>
                        </div>
                        <textarea autocomplete="new-password" id="tplNotCoveredInput" oninput="window.liveUpdateWarrantyPreview()" rows="5" class="glass-input" style="width: 100%; font-size: 0.78rem; line-height: 1.4; resize: vertical;">${(curTemplate.warrantyNotCovered || []).join('\n')}</textarea>
                    </div>

                    <!-- Footer Contact Details -->
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                        <div>
                            <label style="display: block; font-size: 0.76rem; font-weight: 600; color: #cbd5e1; margin-bottom: 0.35rem;">
                                Footer Contact Numbers
                            </label>
                            <input autocomplete="new-password" type="text" id="tplFooterPhonesInput" value="${curTemplate.footerPhones || '+91 8086888600 / +91 8086888500'}" 
                                   oninput="window.liveUpdateWarrantyPreview()" 
                                   class="glass-input" style="width: 100%; font-size: 0.84rem;">
                        </div>
                        <div>
                            <label style="display: block; font-size: 0.76rem; font-weight: 600; color: #cbd5e1; margin-bottom: 0.35rem;">
                                Footer Tagline
                            </label>
                            <input autocomplete="new-password" type="text" id="tplFooterTaglineInput" value="${curTemplate.footerTagline || 'Steel Windows & Door Manufacturers'}" 
                                   oninput="window.liveUpdateWarrantyPreview()" 
                                   class="glass-input" style="width: 100%; font-size: 0.84rem;">
                        </div>
                    </div>

                    <div>
                        <label style="display: block; font-size: 0.76rem; font-weight: 600; color: #cbd5e1; margin-bottom: 0.35rem;">
                            Footer Factory Location / Address
                        </label>
                        <input autocomplete="new-password" type="text" id="tplFooterAddressInput" value="${curTemplate.footerAddress || 'Kondotty Road, Mundakkulam'}" 
                               oninput="window.liveUpdateWarrantyPreview()" 
                               class="glass-input" style="width: 100%; font-size: 0.84rem;">
                    </div>

                    <!-- Submit & Save Actions -->
                    <div style="display: flex; justify-content: space-between; align-items: center; pt-3; border-top: 1px solid rgba(255,255,255,0.08); margin-top: 0.5rem;">
                        <button type="button" class="btn btn-secondary" onclick="window.testDownloadWarrantyPDF('${curTemplate.id}')" style="font-size: 0.82rem; padding: 0.6rem 1rem;">
                            Download PDF Sample
                        </button>
                        <button type="submit" id="saveWarrantyTplBtn" style="
                            padding: 0.65rem 1.6rem;
                            background: linear-gradient(135deg, #059669, #10b981);
                            border: 1px solid #10b981;
                            color: white;
                            border-radius: 8px;
                            font-weight: 700;
                            font-size: 0.88rem;
                            cursor: pointer;
                            display: inline-flex;
                            align-items: center;
                            gap: 6px;
                            box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);
                        ">
                            <i data-lucide="check" style="width: 16px; height: 16px;"></i>
                            <span>Save Template Changes</span>
                        </button>
                    </div>
                </form>

                <!-- RIGHT COLUMN: REAL-TIME LIVE 159 mm x 102 mm PREVIEW -->
                <div style="position: sticky; top: 1rem; display: flex; flex-direction: column; gap: 0.75rem;">
                    <div style="background: rgba(15, 23, 42, 0.75); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: var(--radius-lg, 16px); padding: 1.25rem; display: flex; flex-direction: column; align-items: center;">
                        <div style="width: 100%; display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem;">
                            <span style="font-size: 0.8rem; font-weight: 700; color: #f8fafc; display: flex; align-items: center; gap: 6px;">
                                <i data-lucide="eye" style="width: 14px; height: 14px; color: #38bdf8;"></i>
                                Real-Time Live Preview (Exact 159 x 102 mm Output)
                            </span>
                            <span style="font-size: 0.68rem; color: #94a3b8; font-family: monospace;">Scale: 100% Postcard</span>
                        </div>

                        <!-- Live Card Container -->
                        <div id="warrantyLivePreviewContainer" style="box-shadow: 0 15px 40px rgba(0,0,0,0.6); border-radius: 3px; overflow: hidden;">
                            ${renderWarrantyCardHTML(sampleInvoice, curTemplate, { isPreview: true })}
                        </div>

                        <div style="font-size: 0.72rem; color: #64748b; margin-top: 0.85rem; text-align: center;">
                            This preview exactly mirrors the final high-resolution vector PDF downloaded upon invoice creation.
                        </div>
                    </div>
                </div>

            </div>
        </div>
    `;
}

/**
 * Switch which template is being edited in Settings
 */
window.selectWarrantyEditTemplate = (templateId) => {
    window.currentWarrantyEditTemplateId = templateId;
    const store = window.Store || Store;
    if (typeof window.renderSettingsTabContent === 'function') {
        window.renderSettingsTabContent('accounts_config');
    }
};

/**
 * Handle Sign & Seal PNG file upload
 */
window.handleSignSealUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        const base64Png = event.target.result;
        const input = document.getElementById('tplSignSealInput');
        if (input) input.value = base64Png;
        window.liveUpdateWarrantyPreview();
        if (window.showStudioToast) window.showStudioToast('Authorized Sign & Seal PNG uploaded successfully!');
    };
    reader.readAsDataURL(file);
};

/**
 * Real-time Live Preview Updater in Settings
 */
window.liveUpdateWarrantyPreview = () => {
    const brand = document.getElementById('tplBrandInput')?.value || 'stylo Steel Doors & Windows';
    const heading = document.getElementById('tplHeadingInput')?.value || '10 YEARS WARRANTY';
    const subtitle = document.getElementById('tplSubtitleInput')?.value || 'Life Time SERVICE';
    const regionalTagline = document.getElementById('tplRegionalTaglineInput')?.value || '“വിശ്വസിക്കാം സ്റ്റൈലോ നൽകുന്ന ഉറപ്പ് ”';
    const cardTitle = document.getElementById('tplCardTitleInput')?.value || 'WARRANTY CARD';
    const heroImageUrl = document.getElementById('tplHeroImgInput')?.value || '';
    const signSealPngUrl = document.getElementById('tplSignSealInput')?.value || '';
    const termsRaw = document.getElementById('tplTermsInput')?.value || '';
    const notCoveredRaw = document.getElementById('tplNotCoveredInput')?.value || '';
    const footerPhones = document.getElementById('tplFooterPhonesInput')?.value || '+91 8086888600 / +91 8086888500';
    const footerTagline = document.getElementById('tplFooterTaglineInput')?.value || 'Steel Windows & Door Manufacturers';
    const footerAddress = document.getElementById('tplFooterAddressInput')?.value || 'Kondotty Road, Mundakkulam';

    const tempTemplate = {
        id: window.currentWarrantyEditTemplateId || 'template-1',
        brandName: brand,
        brandLogoText: brand.split(' ')[0] || 'Style',
        brandLogoAccent: 'steel',
        brandLogoSubtext: 'WINDOWS & DOORS',
        warrantyHeading: heading,
        warrantySubtitle: subtitle,
        regionalTagline: regionalTagline,
        cardTitle: cardTitle,
        heroImageUrl: heroImageUrl,
        signSealPngUrl: signSealPngUrl,
        termsAndConditions: termsRaw.split('\n').map(s => s.trim()).filter(Boolean),
        warrantyNotCovered: notCoveredRaw.split('\n').map(s => s.trim()).filter(Boolean),
        footerPhones: footerPhones,
        footerTagline: footerTagline,
        footerAddress: footerAddress
    };

    const host = document.getElementById('warrantyLivePreviewContainer');
    if (host) {
        host.innerHTML = renderWarrantyCardHTML({
            id: 'INV-2025-101',
            orderNo: 'ORD-4401',
            date: new Date().toLocaleDateString('en-GB'),
            customer: { name: 'Arun Kumar', address: 'Rose Villa, Calicut, Kerala', phone: '+91 9846 112 233' }
        }, tempTemplate, { isPreview: true });
    }
};

/**
 * Save template modifications
 */
window.saveWarrantyTemplateForm = async (e, templateId) => {
    e.preventDefault();
    const btn = document.getElementById('saveWarrantyTplBtn');
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i data-lucide="loader" class="animate-spin" style="width: 16px; height: 16px;"></i> Saving...`;
    }

    const brand = (document.getElementById('tplBrandInput')?.value || '').trim();
    const heading = (document.getElementById('tplHeadingInput')?.value || '').trim();
    const subtitle = (document.getElementById('tplSubtitleInput')?.value || '').trim();
    const regionalTagline = (document.getElementById('tplRegionalTaglineInput')?.value || '').trim();
    const cardTitle = (document.getElementById('tplCardTitleInput')?.value || '').trim();
    const heroImageUrl = (document.getElementById('tplHeroImgInput')?.value || '').trim();
    const signSealPngUrl = (document.getElementById('tplSignSealInput')?.value || '').trim();
    const name = (document.getElementById('tplNameInput')?.value || '').trim();
    const terms = (document.getElementById('tplTermsInput')?.value || '').split('\n').map(s => s.trim()).filter(Boolean);
    const notCovered = (document.getElementById('tplNotCoveredInput')?.value || '').split('\n').map(s => s.trim()).filter(Boolean);
    const footerPhones = (document.getElementById('tplFooterPhonesInput')?.value || '').trim();
    const footerTagline = (document.getElementById('tplFooterTaglineInput')?.value || '').trim();
    const footerAddress = (document.getElementById('tplFooterAddressInput')?.value || '').trim();

    const store = window.Store || Store;
    const wtData = await getWarrantyTemplatesData();
    const templates = wtData.templates || DEFAULT_WARRANTY_TEMPLATES;

    const tIdx = templates.findIndex(t => t.id === templateId);
    const updatedTemplate = {
        ...(templates[tIdx] || {}),
        id: templateId,
        name: name || (templates[tIdx] ? templates[tIdx].name : 'Custom Template'),
        brandName: brand,
        brandLogoText: brand.split(' ')[0] || 'Style',
        warrantyHeading: heading,
        warrantySubtitle: subtitle,
        regionalTagline: regionalTagline,
        cardTitle: cardTitle,
        heroImageUrl: heroImageUrl,
        signSealPngUrl: signSealPngUrl,
        termsAndConditions: terms,
        warrantyNotCovered: notCovered,
        footerPhones: footerPhones,
        footerTagline: footerTagline,
        footerAddress: footerAddress
    };

    if (tIdx >= 0) {
        templates[tIdx] = updatedTemplate;
    } else {
        templates.push(updatedTemplate);
    }

    wtData.templates = templates;
    store.state.warrantyTemplates = wtData;
    store.saveState();

    try {
        await fetch('/api/warranty/templates', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ templates: templates })
        });
    } catch (err) {
        console.warn('Saved warranty template locally:', err);
    }

    if (window.showStudioToast) {
        window.showStudioToast(`✓ Template "${updatedTemplate.name}" saved successfully!`);
    }

    if (btn) {
        btn.disabled = false;
        btn.innerHTML = `<i data-lucide="check" style="width: 16px; height: 16px;"></i><span>Save Template Changes</span>`;
    }

    if (typeof window.renderSettingsTabContent === 'function') {
        window.renderSettingsTabContent('accounts_config');
    }
};

/**
 * Set active invoice template
 */
window.setAsActiveInvoiceTemplate = async (templateId) => {
    const store = window.Store || Store;
    const wtData = await getWarrantyTemplatesData();
    wtData.activeTemplateId = templateId;
    store.state.warrantyTemplates = wtData;
    store.saveState();

    try {
        await fetch('/api/warranty/templates', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ activeTemplateId: templateId })
        });
    } catch (e) {
        console.warn('Saved active template locally:', e);
    }

    if (window.showStudioToast) {
        window.showStudioToast(`✓ Template "${templateId}" set as active for auto-invoice generation!`);
    }

    if (typeof window.renderSettingsTabContent === 'function') {
        window.renderSettingsTabContent('accounts_config');
    }
};

/**
 * Test PDF download button in settings
 */
window.testDownloadWarrantyPDF = async (templateId) => {
    const sampleInv = {
        id: 'INV-2025-101',
        orderNo: 'ORD-4401',
        date: new Date().toLocaleDateString('en-GB'),
        customer: {
            name: 'Arun Kumar',
            address: 'Rose Villa, Calicut, Kerala',
            phone: '+91 9846 112 233'
        }
    };
    await generateWarrantyCardPDF(sampleInv, { templateId: templateId, autoDownload: true });
};

/**
 * Reset warranty templates back to factory default
 */
window.resetWarrantyTemplatesToDefaults = async () => {
    if (!confirm('Are you sure you want to restore all 3 warranty templates to factory baseline defaults?')) return;

    const store = window.Store || Store;
    const def = {
        activeTemplateId: 'template-1',
        templates: JSON.parse(JSON.stringify(DEFAULT_WARRANTY_TEMPLATES))
    };
    store.state.warrantyTemplates = def;
    store.saveState();

    try {
        await fetch('/api/warranty/templates/reset', { method: 'POST' });
    } catch (e) {
        console.warn('Reset locally:', e);
    }

    if (window.showStudioToast) {
        window.showStudioToast('Restored all 3 Warranty Card templates to factory defaults.');
    }

    if (typeof window.renderSettingsTabContent === 'function') {
        window.renderSettingsTabContent('accounts_config');
    }
};

