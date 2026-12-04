export const DEFAULT_RBAC_CONFIG = {
    roles: [
        { id: 'admin', code: 'admin', name: 'Super Administrator', department: 'Executive Management', badgeColor: '#38bdf8', description: 'Full administrative visibility, business turnover, production pipeline, inventory, HR, audit logs, and configurations.' },
        { id: 'accounts', code: 'accounts', name: 'Accounts Executive', department: 'Finance & Billing', badgeColor: '#34d399', description: 'Financial & billing focus: payments received/pending, receivables & payables, purchase bills, cash flow, ledgers, and tax/GST summaries.' },
        { id: 'sales', code: 'sales', name: 'Sales Executive', department: 'Sales & CRM', badgeColor: '#fbbf24', description: 'Sales pipeline focus: active leads, assigned site visits, quotations pipeline, conversion rates, and order tracking.' },
        { id: 'production', code: 'production', name: 'Production & Staff Lead', department: 'Operations & Fabrication', badgeColor: '#a78bfa', description: 'Operations focus: assigned jobs, fabrication tasks, cutting & measurement sheets, production stages, and delivery schedules.' }
    ],
    modules: [
        { id: 'dashboard', name: 'Dashboard', category: 'Core', icon: 'layout-dashboard' },
        { id: 'customers', name: 'Customers', category: 'Commercial', icon: 'user-check' },
        { id: 'leads', name: 'Leads & CRM', category: 'Commercial', icon: 'users' },
        { id: 'calculation', name: 'Calculation', category: 'Operations', icon: 'calculator' },
        { id: 'quotations', name: 'Quotations', category: 'Commercial', icon: 'file-text' },
        { id: 'orders', name: 'Orders', category: 'Commercial', icon: 'clipboard-list' },
        { id: 'bom', name: 'BOM (Bill of Materials)', category: 'Operations', icon: 'layers' },
        { id: 'sales', name: 'Sales & Invoices', category: 'Finance', icon: 'shopping-cart' },
        { id: 'sales_return', name: 'Sales Return', category: 'Finance', icon: 'rotate-ccw' },
        { id: 'purchase', name: 'Purchase & Expense', category: 'Finance', icon: 'shopping-bag' },
        { id: 'purchase_return', name: 'Purchase Return', category: 'Finance', icon: 'rotate-ccw' },
        { id: 'payments', name: 'Payments', category: 'Finance', icon: 'credit-card' },
        { id: 'stock_manager', name: 'Inventory', category: 'Operations', icon: 'package' },
        { id: 'find', name: 'Find (DXF & Cutting List)', category: 'Operations', icon: 'search' },
        { id: 'production', name: 'Production', category: 'Operations', icon: 'hammer' },
        { id: 'site_visit', name: 'Site Visit', category: 'Operations', icon: 'map-pin' },
        { id: 'service_visit', name: 'Service Visit', category: 'Operations', icon: 'wrench' },
        { id: 'hr', name: 'HR & Team', category: 'Operations', icon: 'users' },
        { id: 'reports', name: 'Statements & Reports', category: 'Finance', icon: 'bar-chart-2' },
        { id: 'settings', name: 'Settings', category: 'System', icon: 'settings' },
        { id: 'accounts_config', name: 'Accounts Config', category: 'System', icon: 'sliders' }
    ],
    permissions: {
        admin: {
            dashboard: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            customers: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            leads: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            calculation: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            quotations: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            orders: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            bom: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            site_visit: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            service_visit: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            sales: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            sales_return: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            purchase: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            purchase_return: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            payments: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            stock_manager: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            find: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            production: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            hr: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            reports: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            settings: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' },
            accounts_config: { view: true, create: true, read: true, update: true, delete: true, scope: 'all' }
        },
        accounts: {
            dashboard: { view: true, create: false, read: true, update: false, delete: false, scope: 'department' },
            customers: { view: true, create: false, read: true, update: false, delete: false, scope: 'all' },
            leads: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            calculation: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            quotations: { view: true, create: false, read: true, update: false, delete: false, scope: 'all' },
            orders: { view: true, create: false, read: true, update: false, delete: false, scope: 'all' },
            bom: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            site_visit: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            service_visit: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            sales: { view: true, create: true, read: true, update: true, delete: false, scope: 'all' },
            sales_return: { view: true, create: true, read: true, update: true, delete: false, scope: 'all' },
            purchase: { view: true, create: true, read: true, update: true, delete: false, scope: 'all' },
            purchase_return: { view: true, create: true, read: true, update: true, delete: false, scope: 'all' },
            payments: { view: true, create: true, read: true, update: true, delete: false, scope: 'all' },
            stock_manager: { view: true, create: false, read: true, update: false, delete: false, scope: 'all' },
            find: { view: true, create: true, read: true, update: true, delete: false, scope: 'all' },
            production: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            hr: { view: true, create: false, read: true, update: false, delete: false, scope: 'own' },
            reports: { view: true, create: true, read: true, update: false, delete: false, scope: 'all' },
            settings: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            accounts_config: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' }
        },
        sales: {
            dashboard: { view: true, create: false, read: true, update: false, delete: false, scope: 'department' },
            customers: { view: true, create: true, read: true, update: true, delete: false, scope: 'all' },
            leads: { view: true, create: true, read: true, update: true, delete: false, scope: 'all' },
            calculation: { view: true, create: true, read: true, update: true, delete: false, scope: 'own' },
            quotations: { view: true, create: true, read: true, update: true, delete: false, scope: 'all' },
            orders: { view: true, create: true, read: true, update: true, delete: false, scope: 'all' },
            bom: { view: true, create: false, read: true, update: false, delete: false, scope: 'own' },
            site_visit: { view: true, create: true, read: true, update: true, delete: false, scope: 'all' },
            service_visit: { view: true, create: false, read: true, update: true, delete: false, scope: 'department' },
            sales: { view: true, create: false, read: true, update: false, delete: false, scope: 'department' },
            sales_return: { view: true, create: true, read: true, update: false, delete: false, scope: 'department' },
            purchase: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            purchase_return: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            payments: { view: true, create: false, read: true, update: false, delete: false, scope: 'own' },
            stock_manager: { view: true, create: false, read: true, update: false, delete: false, scope: 'all' },
            find: { view: true, create: true, read: true, update: true, delete: false, scope: 'all' },
            production: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            hr: { view: true, create: false, read: true, update: false, delete: false, scope: 'own' },
            reports: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            settings: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            accounts_config: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' }
        },
        production: {
            dashboard: { view: true, create: false, read: true, update: false, delete: false, scope: 'department' },
            customers: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            leads: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            calculation: { view: true, create: false, read: true, update: false, delete: false, scope: 'all' },
            quotations: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            orders: { view: true, create: false, read: true, update: true, delete: false, scope: 'all' },
            bom: { view: true, create: false, read: true, update: false, delete: false, scope: 'all' },
            site_visit: { view: true, create: false, read: true, update: true, delete: false, scope: 'own' },
            service_visit: { view: true, create: false, read: true, update: true, delete: false, scope: 'own' },
            sales: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            sales_return: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            purchase: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            purchase_return: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            payments: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            stock_manager: { view: true, create: false, read: true, update: false, delete: false, scope: 'all' },
            find: { view: true, create: true, read: true, update: true, delete: false, scope: 'all' },
            production: { view: true, create: false, read: true, update: true, delete: false, scope: 'all' },
            hr: { view: true, create: false, read: true, update: false, delete: false, scope: 'own' },
            reports: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            settings: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' },
            accounts_config: { view: false, create: false, read: false, update: false, delete: false, scope: 'none' }
        }
    },
    userOverrides: {}
};

export const DEFAULT_ACCOUNTS_CONFIGURATIONS = {
    dashboard: {
        id: 'dashboard',
        name: 'Dashboard & Executive Analytics',
        category: 'Core',
        icon: 'layout-dashboard',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: 'System overview, smart geographic sales corridor map, real-time metrics & delivery pipeline',
        general: {
            autoRefreshSeconds: 30,
            defaultMapView: 'smart_kerala',
            showRevenueMetrics: true,
            showLowStockScroller: true,
            showSiteServiceWidget: true,
            nationalOverviewEnabled: true
        },
        fieldRules: {
            highlightThresholdSales: 50000,
            pinPulseAnimation: true,
            defaultCurrency: '₹'
        },
        permissions: {
            minRoleRequired: 'Admin',
            allowExportReports: true,
            viewModeRestricted: false
        }
    },
    customers: {
        id: 'customers',
        name: 'Customer Relationship & Profiles',
        category: 'Commercial',
        icon: 'user-check',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: 'Client master directory, credit limits, GST validation, and ledger associations',
        general: {
            codePrefix: 'CUST-',
            startingSequence: 1001,
            defaultPaymentTerms: 'Net 30 Days',
            defaultCreditLimit: 100000,
            autoCreateLeadOnInquiry: false
        },
        fieldRules: {
            mandatoryPhone: true,
            mandatoryAddress: true,
            mandatoryGSTINForB2B: true,
            allowDuplicateNames: false,
            autoFormatPhone: true
        },
        permissions: {
            minRoleRequired: 'Sales',
            allowDeleteCustomer: false,
            restrictCreditLimitEdit: true
        }
    },
    calculation: {
        id: 'calculation',
        name: 'Window & Door Dimension Calculator',
        category: 'Operations',
        icon: 'calculator',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: 'Multi-pane window & door formulas, material cut-lists, weight factors, and hardware pricing',
        general: {
            defaultProfileGrade: 'Tata Steel MS 16G',
            standardWastageAllowancePercent: 5.0,
            standardMarkupMarginPercent: 25.0,
            minimumGrossMarginPercent: 18.0,
            measurementUnit: 'cm',
            fractionalPrecision: 2
        },
        fieldRules: {
            autoIncludeRubberGasket: true,
            defaultLockType: 'lock_multipoint',
            defaultHingeType: 'hinge_friction_12in',
            enforceMinDimensions: true,
            minWidthCm: 45,
            minHeightCm: 45
        },
        permissions: {
            minRoleRequired: 'Designer',
            allowCustomHardwareRates: false,
            lockFormulaModifications: true
        }
    },
    quotations: {
        id: 'quotations',
        name: 'Quotations & Commercial Proposals',
        category: 'Commercial',
        icon: 'file-text',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: 'Multi-item estimate builder, GST calculation, formal PDF quotation engine, and discounts',
        general: {
            quotePrefix: 'QT-2025-',
            startingSequence: 201,
            validityDurationDays: 15,
            defaultTaxRatePercent: 18.0,
            taxLabel: 'GST 18% (CGST 9% + SGST 9%)',
            discountCeilingPercent: 10.0
        },
        fieldRules: {
            autoCalculateInstallationCost: true,
            installationRatePerSqFt: 35,
            showMaterialBreakdownToClient: true,
            termsAndConditionsTemplate: '1. 50% Advance with Purchase Order. 2. Balance before dispatch. 3. Delivery within 14 working days.',
            footerSignatoryName: 'Shamsudheen V.K. (Managing Director)'
        },
        permissions: {
            minRoleRequired: 'Sales',
            requireSupervisorDiscountApproval: true,
            allowPriceOverride: false
        }
    },
    leads: {
        id: 'leads',
        name: 'Leads & Inquiries CRM',
        category: 'Commercial',
        icon: 'users',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: 'Sales lead capture, status pipelines, priority tags, and automated follow-up reminders',
        general: {
            leadPrefix: 'LD-',
            startingSequence: 501,
            defaultSource: 'Direct / Walk-In',
            followUpReminderDays: 3,
            autoAssignRepresentative: true
        },
        fieldRules: {
            mandatoryRequirementNotes: true,
            defaultPriority: 'Warm',
            stages: 'New, Contacted, Site Survey Scheduled, Quote Sent, Won, Lost'
        },
        permissions: {
            minRoleRequired: 'Sales',
            allowDirectLeadDeletion: false,
            restrictReassignment: true
        }
    },
    site_visit: {
        id: 'site_visit',
        name: 'Site Visits & Field Surveys',
        category: 'Operations',
        icon: 'map-pin',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: 'On-site measurement bookings, GPS coordinates, supervisor site photo uploads & checklists',
        general: {
            visitPrefix: 'SV-',
            startingSequence: 101,
            gpsRadiusMeters: 500,
            requireSurveyPhotos: true,
            defaultSurveyTechnician: 'Harish Menon'
        },
        fieldRules: {
            mandatoryCivilOpeningCheck: true,
            mandatoryLintelClearanceCheck: true,
            autoSyncDimensionsToCalc: true
        },
        permissions: {
            minRoleRequired: 'Supervisor',
            allowSurveyReschedule: true,
            lockCompletedSurvey: true
        }
    },
    service_visit: {
        id: 'service_visit',
        name: 'Service Visits & Warranty Support',
        category: 'Operations',
        icon: 'wrench',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: 'Post-installation maintenance, glass replacement, alignment check, warranty claims',
        general: {
            servicePrefix: 'SRV-',
            startingSequence: 101,
            standardWarrantyMonths: 12,
            standardServiceFee: 750,
            requireClientSignature: true
        },
        fieldRules: {
            autoCheckWarrantyExpiry: true,
            mandatoryFaultCategory: true,
            includeHardwareReplacement: true
        },
        permissions: {
            minRoleRequired: 'Supervisor',
            allowWarrantyWaiver: false,
            requireBillingReceipt: true
        }
    },
    sales: {
        id: 'sales',
        name: 'Sales & Invoices Engine',
        category: 'Financial',
        icon: 'shopping-cart',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: 'Tax invoices, ledger accounting debit/credit, due dates, advance reconciliation, and payment terms',
        general: {
            invoicePrefix: 'INV-2025-',
            startingSequence: 101,
            paymentDueBufferDays: 15,
            defaultPaymentMethod: 'Bank Transfer / NEFT',
            roundingRule: 'Nearest Rupee',
            autoGenerateEInvoice: true
        },
        fieldRules: {
            mandatoryBillToAddress: true,
            mandatoryPlaceOfSupply: true,
            autoReconcileCustomerAdvance: true,
            lockInvoiceAfterPayment: true
        },
        permissions: {
            minRoleRequired: 'Accounts',
            allowInvoiceCancellation: false,
            allowManualTaxAdjustment: false
        }
    },
    purchase: {
        id: 'purchase',
        name: 'Purchase Orders & Raw Material Procurement',
        category: 'Financial',
        icon: 'shopping-bag',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: 'Steel coil, glass sheets, hardware orders, supplier purchase bills, and vendor approval',
        general: {
            poPrefix: 'PO-2025-',
            startingSequence: 301,
            defaultDeliveryBufferDays: 7,
            minOrderValueWarning: 5000,
            autoUpdateStockOnGRN: true
        },
        fieldRules: {
            requireVendorApproval: true,
            mandatorySupplierInvoiceNumber: true,
            autoCalculateTDS: false,
            defaultPaymentTerms: 'Net 45 Days'
        },
        permissions: {
            minRoleRequired: 'Accounts',
            requireSupervisorSignoff: true,
            restrictVendorCreation: false
        }
    },
    payments: {
        id: 'payments',
        name: 'Payments & Treasury Reconciliation',
        category: 'Financial',
        icon: 'credit-card',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: 'Customer receipts, supplier payouts, advance credits, UPI / Bank reconciliation, and petty cash',
        general: {
            paymentPrefix: 'PAY-',
            startingSequence: 701,
            defaultDepositAccount: 'HDFC Bank Industrial A/c (Current)',
            allowPartialPayments: true,
            autoNotifyCustomerReceipt: true
        },
        fieldRules: {
            mandatoryBankReferenceNumber: true,
            autoAllocateToOldestInvoice: true,
            allowCashReceiptsOverLimit: false,
            maxCashReceiptLimit: 50000
        },
        permissions: {
            minRoleRequired: 'Accounts',
            allowPaymentDeletion: false,
            requireDoubleEntryAudit: true
        }
    },
    stock_manager: {
        id: 'stock_manager',
        name: 'Inventory & Material Stock Management',
        category: 'Operations',
        icon: 'package',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: 'Raw materials, locks, hinges, rubber gaskets, minimum stock threshold alerts, and valuation',
        general: {
            valuationMethod: 'FIFO (First-In First-Out)',
            reorderAlertThreshold: 10,
            preventNegativeStockTransactions: true,
            autoDeductStockOnFabrication: true
        },
        fieldRules: {
            mandatoryRackBinLocation: true,
            mandatoryBatchTracking: false,
            autoAlertSupplierOnLowStock: true
        },
        permissions: {
            minRoleRequired: 'Supervisor',
            allowDirectStockAdjustment: false,
            requireStockAuditReason: true
        }
    },
    production: {
        id: 'production',
        name: 'Production Floor & Manufacturing Workflow',
        category: 'Operations',
        icon: 'hammer',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: '6-stage fabrication lifecycle, cutting, welding, powder coating oven, QC testing, and dispatch',
        general: {
            orderPrefix: 'ORD-',
            startingSequence: 4401,
            stages: 'Order Placed, 3D CAD Drawing, Channel Cutting, Fabrication & Welding, Painting & Powder Coat, Quality Check & Fitting, Delivered',
            mandatoryQCChecklist: true,
            autoNotifyCustomerOnStageAdvance: true
        },
        fieldRules: {
            requireDrawingApprovalBeforeCutting: true,
            logTechnicianPerWorkstation: true,
            trackPowderCoatingOvenTemperature: true
        },
        permissions: {
            minRoleRequired: 'Production',
            allowStageBypass: false,
            lockCompletedOrders: true
        }
    },
    hr: {
        id: 'hr',
        name: 'HR, Attendance & Overtime (OT) Engine',
        category: 'HR',
        icon: 'users',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: 'Biometric & face check-in, late arrival detection, shift rules, overtime rate calculation, and payroll',
        general: {
            standardShiftHours: 8,
            standardReportingTime: '08:30 AM',
            lateArrivalGracePeriodMinutes: 15,
            defaultOvertimeHourlyRate: 150,
            standardWorkingDaysPerMonth: 26,
            autoCheckoutHourPM: 7
        },
        fieldRules: {
            mandatoryFaceKioskScan: true,
            gpsGeofencingActive: true,
            autoCalculateOTOnCheckout: true,
            trackMonthlyLateArrivalsCount: true
        },
        permissions: {
            minRoleRequired: 'Admin',
            allowManualAttendanceOverride: true,
            lockHistoricMonthPayroll: true
        }
    },
    reports: {
        id: 'reports',
        name: 'Statements, Audits & Financial Reports',
        category: 'Financial',
        icon: 'bar-chart-2',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: 'Profit & loss, stock valuation, GST summary ledger, pending deliveries, and custom analytics',
        general: {
            defaultDateFilterRange: 'This Month',
            defaultExportFormat: 'Excel / XLSX',
            includeCompanyLetterheadInPDF: true,
            financialYearStartingMonth: 'April (Indian FY)'
        },
        fieldRules: {
            displayTaxSummarySeparate: true,
            maskConfidentialPayrollNumbers: true,
            enableRealtimeGraphTrends: true
        },
        permissions: {
            minRoleRequired: 'Admin',
            allowRawDatabaseExport: false,
            restrictAccessToAccountsOnly: true
        }
    },
    warranty: {
        id: 'warranty',
        name: 'Warranty Card & Guarantee Automation',
        category: 'Commercial',
        icon: 'shield-check',
        status: 'Default',
        lastModified: null,
        modifiedBy: null,
        description: 'Auto-generates 159x102 mm PDF warranty certificates on invoice creation, maps customer & order data, embeds Authorized Sign & Seal, 3 customizable templates',
        general: {
            pageWidthMm: 159,
            pageHeightMm: 102,
            activeTemplateId: 'template-1',
            autoGenerateOnInvoice: true,
            activeBrandName: 'stylo Steel Doors & Windows',
            warrantyDurationText: '10 YEARS WARRANTY'
        },
        fieldRules: {
            requireAuthorizedSeal: true,
            maxTemplatesCount: 3,
            includeBilingualMalayalam: true,
            autoDownloadOnInvoiceSave: true
        },
        permissions: {
            minRoleRequired: 'Accounts',
            allowTemplateEditing: true,
            allowCustomSealUpload: true
        }
    }
};

export const Store = {
    state: {
        currentView: 'dashboard',
        accountsConfigurations: null,
        configurationAuditLogs: [],
        warrantyTemplates: null,
        warrantyCards: [],
        user: { 
            id: 'SB-9901',
            name: (typeof localStorage !== 'undefined' && localStorage.getItem('sb_user_name')) || 'Shamsudheen V.K.', 
            phone: (typeof localStorage !== 'undefined' && localStorage.getItem('sb_user_phone')) || '+91 9846 123 456',
            location: (typeof localStorage !== 'undefined' && localStorage.getItem('sb_user_location')) || 'Kozhikode, Kerala',
            pincode: (typeof localStorage !== 'undefined' && localStorage.getItem('sb_user_pincode')) || '673638',
            email: 'admin@stellobuild.com',
            role: 'Super Administrator', 
            department: 'Executive Management & Global Supply Chain',
            status: 'Active',
            permissions: ['ALL_PERMISSIONS'],
            photo: (typeof localStorage !== 'undefined' && localStorage.getItem('gl_admin_avatar')) || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' 
        },
        notifications: [],
        inventory: [],
        leads: [],
        quotations: [],
        currentQuoteItems: [], // Items currently being designed/added
        quotationParams: {
            profitMargin: 20, // percentage
            overheadMargin: 10, // percentage
            wasteFactor: 5, // percentage
        },
        // Global Settings (Company & Preferences)
        settings: {
            company: {
                name: 'Stylo Steel',
                subtitle: 'Windows & Doors',
                logo: '',
                address: 'STYLO TOWER\nKONDOTTY ROAD MUNDAKKULAM\nMalappuram, Kerala - 673638',
                phone: '8086888500',
                email: 'Buildstello@gmail.com',
                website: 'stylosteel.com',
                taxId: '895CFBPJ4043Q1ZE',
                pan: '895CFBPJ4043Q1ZE',
                printTheme: 'modern'
            },
            whatsapp: {
                allowStaffSharing: true,
                connected: true,
                phone: '+91 8086888500',
                senderName: 'Stylo Steel'
            },
            preferences: {
                currency: '₹',
                theme: 'dark'
            },
            quotationDefaults: {
                prefix: 'QT-',
                nextSequence: 1001,
                numberFormat: '{PREFIX}{YYYY}-{SEQ}',
                paddingDigits: 4,
                validity: '7 Days',
                paymentTerms: '50% Advance, Balance before delivery.',
                footerText: 'Authorized Signatory',
                defaultDescription: 'Hinges & Stainless Steel (Stainless Steel Hinges)\nPremium Quality Epoxy\nFully Locking System',
                termsRows: [
                    'Rates are valid for 30 days from quotation date.',
                    '50% Advance with purchase order confirmation, balance before delivery.',
                    'Delivery timeline: 14 to 21 working days after site measurement sign-off.',
                    'Site installation and transport extra as quoted unless specifically included.',
                    'All structural steel products carry a 5-year anti-rust structural warranty.',
                    '7 Days Validity'
                ]
            },
            bank: {
                bankName: 'HDFC Bank',
                accountName: 'WINPRO Systems',
                accountNumber: '50200098765432',
                ifsc: 'HDFC0001234',
                branch: 'Kakkanad, Kochi'
            }
        },
        // Leo Live Voice AI Configuration
        leoVoiceSettings: {
            activeVoiceId: (typeof localStorage !== 'undefined' && localStorage.getItem('leo_active_voice')) || 'malavika-expressive',
            language: (typeof localStorage !== 'undefined' && localStorage.getItem('leo_language')) || 'en-IN',
            speechRate: Number((typeof localStorage !== 'undefined' && localStorage.getItem('leo_speech_rate')) || 1.0),
            speechPitch: Number((typeof localStorage !== 'undefined' && localStorage.getItem('leo_speech_pitch')) || 1.0),
            autoSpeak: (typeof localStorage !== 'undefined' && localStorage.getItem('leo_auto_speak') !== 'false'),
            speechVolume: 1.0
        },
        // Admin Configurable Calculation Settings
        calcSettings: {
            pipe: { name: 'Sq Pipe 1"x1" (1.2mm)', unit: 'mtr', rate: 85, weight: 1.15 },
            sheet: { name: 'MS Sheet 16G', unit: 'sq.ft', rate: 65, weight: 1.25 },
            hinge: { name: 'Steel Hinge 4"', unit: 'nos', rate: 25, weight: 0.12 },
            towerbolt: { name: 'Towerbolt 6"', unit: 'nos', rate: 45, weight: 0.18 },
            paint: { name: 'Epoxy Paint', unit: 'ltr', rate: 450, coverage: 12 },
            primer: { name: 'Metal Primer', unit: 'ltr', rate: 220, coverage: 14 },
            labor: { name: 'Fabrication Labor', unit: 'sq.ft', rate: 15 },
            consumables: { name: 'Welding Rod/Disc', unit: 'lot', rate: 150, weight: 0 },
            glass_single: { name: 'Single Glazing (5mm)', unit: 'sq.ft', rate: 45, weight: 1.1 },
            glass_double: { name: 'Double Glazing (18mm)', unit: 'sq.ft', rate: 120, weight: 2.2 },
            glass_laminated: { name: 'Laminated Glass', unit: 'sq.ft', rate: 150, weight: 2.5 },
            glass_tempered: { name: 'Tempered Glass', unit: 'sq.ft', rate: 90, weight: 1.1 },
            lock: { name: 'Window Lock', unit: 'nos', rate: 150, weight: 0.2 },
            handle: { name: 'Handle', unit: 'nos', rate: 80, weight: 0.1 },
        },
        // Dedicated Fabrication Costing & Engineering Calculation Parameters
        fabricationRates: {
            unitWeightRatioKgPerMeter: 2.9167,
            profileKgRate: 180,
            pipeMeterRate: 95,
            grillPitchMm: 120,
            holePunchRate: 5,
            paintBaselineCost: 150,
            paintBaselineAreaSqM: 0.70,
            unitHingeRate: 85,
            labourTiers: {
                baseAssembly: 150,
                shutterFabrication: 150,
                partitionCharge: 50,
                cuttingHandlingSurcharge: 150
            }
        },
        savedCalculations: [],
        laborRates: {
            normalPaneRate: 500,
            partitionedPaneRate: 800
        },
        laborCharges: {
            baseColumn: 150,
            panelAddition: 150,
            partitionAddition: 50,
            additionalPanelInPartition: 150
        },
        materialGroups: ['Profile', 'Pipe', 'Panel', 'Hinges', 'Paint', 'Lock & Accessories', 'Hook', 'Rubber'],
        materialCatalog: [],
        currentQuoteDraft: {
            customer: '',
            customerId: '',
            customerPhone: '',
            customerAddress: '',
            items: []
        },
        productionOrders: [],
        customers: [],
        activeUserId: 'SB-9901',
        passwordResetRequests: [],
        customProfessions: ['Fabricator', 'Welder', 'Helper', 'Driver', 'Sales Executive', 'Accounts Executive', 'Site Supervisor', 'Architectural Designer', 'Powder Coating Lead'],
        staff: [
            {
                id: 'SB-9901',
                name: (typeof localStorage !== 'undefined' && localStorage.getItem('sb_user_name')) || 'Shamsudheen V.K.',
                phone: (typeof localStorage !== 'undefined' && localStorage.getItem('sb_user_phone')) || '+91 9846 123 456',
                email: 'admin@stellobuild.com',
                role: 'Super Administrator',
                roleCode: 'admin',
                department: 'Executive Management',
                status: 'Active',
                isSuperAdmin: true,
                photo: (typeof localStorage !== 'undefined' && localStorage.getItem('gl_admin_avatar')) || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
                permissions: { dashboard: 'functional', customers: 'functional', calculation: 'functional', quotations: 'functional', leads: 'functional', site_visit: 'functional', service_visit: 'functional', sales: 'functional', purchase: 'functional', payments: 'functional', stock_manager: 'functional', production: 'functional', hr: 'functional', reports: 'functional', settings: 'functional' }
            }
        ],
        sales: [],
        siteVisits: [],
        services: [],
        purchases: [],
        rawMaterialCategories: ['Sheet', 'Pipe', 'Hardware', 'Paint', 'Extrusions', 'Glass', 'Fasteners', 'Rubber Gasket', 'Other'],
        finishedGoods: [],
        orders: [],
        salesReturns: [],
        purchaseReturns: [],
        creditNotes: [],
        debitNotes: [],
        payments: []
    },
    listeners: [],

    initPersistence() {
        try {
            const saved = localStorage.getItem('gl_erp_state');
            if (saved) {
                const parsed = JSON.parse(saved);

                if (parsed.settings) this.state.settings = parsed.settings;
                if (Array.isArray(parsed.customers)) this.state.customers = parsed.customers;
                if (Array.isArray(parsed.leads)) this.state.leads = parsed.leads;
                if (Array.isArray(parsed.productionOrders)) this.state.productionOrders = parsed.productionOrders;
                if (Array.isArray(parsed.siteVisits)) this.state.siteVisits = parsed.siteVisits;
                if (Array.isArray(parsed.services)) this.state.services = parsed.services;
                if (Array.isArray(parsed.materialGroups)) this.state.materialGroups = parsed.materialGroups;
                if (Array.isArray(parsed.materialCatalog)) this.state.materialCatalog = parsed.materialCatalog;
                if (Array.isArray(parsed.quotations)) this.state.quotations = parsed.quotations;
                if (parsed.currentQuoteDraft) this.state.currentQuoteDraft = parsed.currentQuoteDraft;
                if (parsed.leoVoiceSettings) this.state.leoVoiceSettings = parsed.leoVoiceSettings;
                if (parsed.user && typeof parsed.user === 'object') this.state.user = Object.assign({}, this.state.user || {}, parsed.user);
                if (typeof parsed.isLoggedOut === 'boolean') this.state.isLoggedOut = parsed.isLoggedOut;
                if (parsed.isLoggedOut) this.state.currentView = 'login';
                if (Array.isArray(parsed.staff) && parsed.staff.length > 0) this.state.staff = parsed.staff;
                if (parsed.activeUserId) this.state.activeUserId = parsed.activeUserId;
                if (Array.isArray(parsed.passwordResetRequests)) this.state.passwordResetRequests = parsed.passwordResetRequests;
                if (parsed.warrantyTemplates) this.state.warrantyTemplates = parsed.warrantyTemplates;
                if (Array.isArray(parsed.warrantyCards)) this.state.warrantyCards = parsed.warrantyCards;
                if (parsed.laborRates) this.state.laborRates = parsed.laborRates;
                if (parsed.laborCharges) this.state.laborCharges = parsed.laborCharges;
                if (parsed.fabricationRates) this.state.fabricationRates = parsed.fabricationRates;
                if (Array.isArray(parsed.savedCalculations)) this.state.savedCalculations = parsed.savedCalculations;
                if (parsed.accountsConfigurations) this.state.accountsConfigurations = parsed.accountsConfigurations;
                if (parsed.configurationAuditLogs) this.state.configurationAuditLogs = parsed.configurationAuditLogs;
                if (parsed.rbac) this.state.rbac = parsed.rbac;
                if (Array.isArray(parsed.orders)) this.state.orders = parsed.orders;
                if (Array.isArray(parsed.sales)) this.state.sales = parsed.sales;
                if (Array.isArray(parsed.purchases)) this.state.purchases = parsed.purchases;
                if (Array.isArray(parsed.inventory)) this.state.inventory = parsed.inventory;
                if (Array.isArray(parsed.notifications)) this.state.notifications = parsed.notifications;
                if (Array.isArray(parsed.rawMaterialCategories)) this.state.rawMaterialCategories = parsed.rawMaterialCategories;
                if (Array.isArray(parsed.finishedGoods)) this.state.finishedGoods = parsed.finishedGoods;
                if (Array.isArray(parsed.salesReturns)) this.state.salesReturns = parsed.salesReturns;
                if (Array.isArray(parsed.purchaseReturns)) this.state.purchaseReturns = parsed.purchaseReturns;
                if (Array.isArray(parsed.creditNotes)) this.state.creditNotes = parsed.creditNotes;
                if (Array.isArray(parsed.debitNotes)) this.state.debitNotes = parsed.debitNotes;
                if (Array.isArray(parsed.payments)) this.state.payments = parsed.payments;
            }

            // Ensure Super Administrator is always protected and available in staff
            if (!this.state.staff || !Array.isArray(this.state.staff) || this.state.staff.length === 0) {
                this.state.staff = [{
                    id: 'SB-9901',
                    name: (typeof localStorage !== 'undefined' && localStorage.getItem('sb_user_name')) || 'Shamsudheen V.K.',
                    phone: (typeof localStorage !== 'undefined' && localStorage.getItem('sb_user_phone')) || '+91 9846 123 456',
                    email: 'admin@stellobuild.com',
                    role: 'Super Administrator',
                    roleCode: 'admin',
                    department: 'Executive Management',
                    status: 'Active',
                    isSuperAdmin: true,
                    photo: (typeof localStorage !== 'undefined' && localStorage.getItem('gl_admin_avatar')) || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
                    permissions: { dashboard: 'functional', customers: 'functional', calculation: 'functional', quotations: 'functional', leads: 'functional', site_visit: 'functional', service_visit: 'functional', sales: 'functional', purchase: 'functional', payments: 'functional', stock_manager: 'functional', production: 'functional', hr: 'functional', reports: 'functional', settings: 'functional' }
                }];
            } else if (!this.state.staff.some(e => e.id === 'SB-9901' || e.isSuperAdmin || e.roleCode === 'admin')) {
                this.state.staff.unshift({
                    id: 'SB-9901',
                    name: (typeof localStorage !== 'undefined' && localStorage.getItem('sb_user_name')) || 'Shamsudheen V.K.',
                    phone: (typeof localStorage !== 'undefined' && localStorage.getItem('sb_user_phone')) || '+91 9846 123 456',
                    email: 'admin@stellobuild.com',
                    role: 'Super Administrator',
                    roleCode: 'admin',
                    department: 'Executive Management',
                    status: 'Active',
                    isSuperAdmin: true,
                    photo: (typeof localStorage !== 'undefined' && localStorage.getItem('gl_admin_avatar')) || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
                    permissions: { dashboard: 'functional', customers: 'functional', calculation: 'functional', quotations: 'functional', leads: 'functional', site_visit: 'functional', service_visit: 'functional', sales: 'functional', purchase: 'functional', payments: 'functional', stock_manager: 'functional', production: 'functional', hr: 'functional', reports: 'functional', settings: 'functional' }
                });
            }

            if (!this.state.materialGroups || !Array.isArray(this.state.materialGroups) || this.state.materialGroups.length === 0) {
                this.state.materialGroups = ['Profile', 'Pipe', 'Panel', 'Hinges', 'Paint', 'Lock & Accessories', 'Hook', 'Rubber'];
            } else {
                // Ensure Hook & Rubber is migrated to Hook, Rubber if legacy array exists
                if (this.state.materialGroups.includes('Hook & Rubber')) {
                    this.state.materialGroups = this.state.materialGroups.filter(g => g !== 'Hook & Rubber');
                    if (!this.state.materialGroups.includes('Hook')) this.state.materialGroups.push('Hook');
                    if (!this.state.materialGroups.includes('Rubber')) this.state.materialGroups.push('Rubber');
                }
            }
            if (!this.state.laborCharges) {
                this.state.laborCharges = {
                    baseColumn: 150,
                    panelAddition: 150,
                    partitionAddition: 50,
                    additionalPanelInPartition: 150
                };
            }

            if (!this.state.rbac) {
                this.state.rbac = JSON.parse(JSON.stringify(DEFAULT_RBAC_CONFIG));
            }

            if (typeof localStorage !== 'undefined') {
                const savedPhoto = localStorage.getItem('gl_admin_avatar');
                if (savedPhoto && this.state.user) this.state.user.photo = savedPhoto;
                const savedName = localStorage.getItem('sb_user_name');
                if (savedName && this.state.user) this.state.user.name = savedName;
                const savedPhone = localStorage.getItem('sb_user_phone');
                if (savedPhone && this.state.user) this.state.user.phone = savedPhone;
                const savedLoc = localStorage.getItem('sb_user_location');
                if (savedLoc && this.state.user) this.state.user.location = savedLoc;
                const savedPin = localStorage.getItem('sb_user_pincode');
                if (savedPin && this.state.user) this.state.user.pincode = savedPin;

                const savedVoice = localStorage.getItem('leo_active_voice');
                if (savedVoice && this.state.leoVoiceSettings) this.state.leoVoiceSettings.activeVoiceId = savedVoice;
                const savedLang = localStorage.getItem('leo_language');
                if (savedLang && this.state.leoVoiceSettings) this.state.leoVoiceSettings.language = savedLang;
            }

            // Trigger server-side REST API sync for Configurations, RBAC, Leads & Employees
            this.syncAccountsConfigurationsWithServer();
            this.syncRbacWithServer();
            this.syncLeads();
            this.syncEmployeesWithServer();
        } catch (e) {
            console.error('Failed to load state', e);
        }
    },

    updateLeoVoiceSettings(newSettings) {
        if (!this.state.leoVoiceSettings) {
            this.state.leoVoiceSettings = {
                activeVoiceId: 'malavika-expressive',
                language: 'en-IN',
                speechRate: 1.0,
                speechPitch: 1.0,
                autoSpeak: true,
                speechVolume: 1.0
            };
        }
        this.state.leoVoiceSettings = {
            ...this.state.leoVoiceSettings,
            ...newSettings
        };
        try {
            if (typeof localStorage !== 'undefined') {
                if (newSettings.activeVoiceId) localStorage.setItem('leo_active_voice', newSettings.activeVoiceId);
                if (newSettings.language) localStorage.setItem('leo_language', newSettings.language);
                if (newSettings.speechRate) localStorage.setItem('leo_speech_rate', String(newSettings.speechRate));
                if (newSettings.speechPitch) localStorage.setItem('leo_speech_pitch', String(newSettings.speechPitch));
                if (newSettings.autoSpeak !== undefined) localStorage.setItem('leo_auto_speak', String(newSettings.autoSpeak));
            }
        } catch (e) {}
        this.notify();
    },

    updateUserPhoto(photoDataUrl) {
        if (!this.state.user) this.state.user = {};
        this.state.user.photo = photoDataUrl;
        try {
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem('gl_admin_avatar', photoDataUrl);
            }
        } catch (e) {}
        document.querySelectorAll('.admin-profile-avatar').forEach(img => {
            img.src = photoDataUrl;
        });
        this.notify();
    },

    updateUserProfile(data) {
        if (!this.state.user) this.state.user = {};
        const normalized = { ...(data || {}) };
        if (normalized.name && !normalized.username) {
            normalized.username = normalized.name;
        } else if (normalized.username && !normalized.name) {
            normalized.name = normalized.username;
        }
        Object.assign(this.state.user, normalized);
        if (normalized.name || normalized.username || normalized.password) {
            this.state.user.isDemoProfile = false;
        }
        // Keep the Super Admin entry in state.staff synchronized
        if (Array.isArray(this.state.staff)) {
            const adminStaff = this.state.staff.find(s => s.isSuperAdmin || s.roleCode === 'admin' || s.id === this.state.user.id);
            if (adminStaff) {
                if (normalized.name) adminStaff.name = normalized.name;
                if (normalized.username) adminStaff.username = normalized.username;
                if (normalized.phone !== undefined) adminStaff.phone = normalized.phone;
                if (normalized.email !== undefined) adminStaff.email = normalized.email;
                if (normalized.password) adminStaff.password = normalized.password;
            }
        }
        try {
            if (typeof localStorage !== 'undefined') {
                if (normalized.name) localStorage.setItem('sb_user_name', normalized.name);
                if (normalized.phone !== undefined) localStorage.setItem('sb_user_phone', normalized.phone);
                if (normalized.location !== undefined) localStorage.setItem('sb_user_location', normalized.location);
                if (normalized.pincode !== undefined) localStorage.setItem('sb_user_pincode', normalized.pincode);
                if (normalized.password) localStorage.setItem('sb_admin_password', normalized.password);
            }
        } catch (e) {}
        this.saveState();
        this.notify();
    },

    // Single Unified Credential Validator across Login, User Profile, Accounts Configuration,
    // Factory Reset, Backups, and all protected admin dialogs.
    // Validates strictly against the currently configured 'User Profile' Username/User ID & Password.
    async verifyActiveUserCredentials(identifier, password, options = {}) {
        const requireIdentifier = options.requireIdentifier !== false;
        const uRaw = String(identifier ?? '').trim();
        const uLower = uRaw.toLowerCase();
        const p = String(password ?? '').trim();

        const user = (this.state && typeof this.state.user === 'object' && this.state.user) ? this.state.user : {};
        const configuredUserId = String(user?.id || user?.user_id || user?.systemUserId || '').trim();
        const configuredUsername = String(user?.username || user?.name || '').trim();
        const configuredName = String(user?.name || '').trim();
        const configuredEmail = String(user?.email || '').trim();
        const configuredPhone = String(user?.phone || '').trim();

        if (requireIdentifier) {
            if (!uRaw) {
                return { ok: false, message: 'Please enter your User Profile Username or User ID.' };
            }
            const validIdentifiers = new Set([
                configuredUserId.toLowerCase(),
                configuredUsername.toLowerCase(),
                configuredName.toLowerCase(),
                configuredEmail.toLowerCase()
            ].filter(Boolean));

            const uDigits = uRaw.replace(/\D/g, '');
            const phoneDigits = configuredPhone.replace(/\D/g, '');
            const matchesPhone = uDigits.length >= 7 && phoneDigits && (
                phoneDigits === uDigits ||
                (uDigits.length >= 10 && phoneDigits.length >= 10 && phoneDigits.slice(-10) === uDigits.slice(-10))
            );

            if (!validIdentifiers.has(uLower) && !matchesPhone) {
                return { ok: false, message: 'Invalid Username or User ID. Please use your configured User Profile credentials.' };
            }
        }

        if (!p) {
            return { ok: false, message: 'Please enter your User Profile password.' };
        }

        let localStoredPwd = '';
        try {
            if (typeof localStorage !== 'undefined') {
                localStoredPwd = String(localStorage.getItem('sb_admin_password') || '').trim();
            }
        } catch (e) {}

        const configuredPwd = String(user?.password || localStoredPwd || '').trim();
        if (configuredPwd) {
            if (p === configuredPwd) {
                return { ok: true, user };
            }
            return { ok: false, message: 'Invalid Password. Please enter your configured User Profile password.' };
        }

        // No locally cached password yet: validate strictly against backend auth store
        try {
            const res = await fetch('/api/admin/verify-access', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    adminId: configuredUserId || 'SB-9901',
                    username: uRaw || configuredUsername || configuredUserId || 'SB-9901',
                    password: p
                })
            });
            if (res && res.ok) {
                const data = await res.json().catch(() => null);
                if (data && data.success) {
                    return { ok: true, user };
                }
            } else if (res && (res.status === 401 || res.status === 403)) {
                const data = await res.json().catch(() => null);
                return { ok: false, message: data?.message || 'Invalid Password. Please verify your User Profile credentials.' };
            }
        } catch (err) {
            return { ok: false, message: 'Unable to verify credentials with server. Please check your connection and try again.' };
        }

        return { ok: false, message: 'Invalid Password. Please verify your User Profile credentials.' };
    },

    async verifyActiveUserPasswordOnly(password) {
        return this.verifyActiveUserCredentials('', password, { requireIdentifier: false });
    },

    saveState() {
        try {
            // Persist all operational records permanently
            const toSave = {
                settings: this.state.settings,
                customers: this.state.customers,
                leads: this.state.leads,
                productionOrders: this.state.productionOrders,
                orders: this.state.orders,
                sales: this.state.sales,
                purchases: this.state.purchases,
                inventory: this.state.inventory,
                notifications: this.state.notifications,
                creditNotes: this.state.creditNotes,
                debitNotes: this.state.debitNotes,
                payments: this.state.payments,
                siteVisits: this.state.siteVisits,
                services: this.state.services,
                materialCatalog: this.state.materialCatalog,
                materialGroups: this.state.materialGroups,
                laborRates: this.state.laborRates,
                laborCharges: this.state.laborCharges,
                fabricationRates: this.state.fabricationRates,
                savedCalculations: this.state.savedCalculations,
                quotations: this.state.quotations,
                currentQuoteDraft: this.state.currentQuoteDraft,
                leoVoiceSettings: this.state.leoVoiceSettings,
                user: this.state.user,
                isLoggedOut: !!this.state.isLoggedOut,
                staff: this.state.staff,
                customProfessions: this.state.customProfessions,
                activeUserId: this.state.activeUserId,
                accountsConfigurations: this.state.accountsConfigurations,
                configurationAuditLogs: this.state.configurationAuditLogs,
                rbac: this.state.rbac,
                rawMaterialCategories: this.state.rawMaterialCategories,
                finishedGoods: this.state.finishedGoods,
                salesReturns: this.state.salesReturns,
                purchaseReturns: this.state.purchaseReturns,
                passwordResetRequests: this.state.passwordResetRequests,
                warrantyTemplates: this.state.warrantyTemplates,
                warrantyCards: this.state.warrantyCards
            };
            localStorage.setItem('gl_erp_state', JSON.stringify(toSave));
        } catch (e) {
            console.error('Failed to save state', e);
        }
    },

    getActiveUser() {
        if (!this.state.rbac) {
            this.state.rbac = JSON.parse(JSON.stringify(DEFAULT_RBAC_CONFIG));
        }
        const rbac = this.state.rbac || {};
        const defaultPerms = rbac.permissions || {};
        const overrides = rbac.userOverrides || {};

        if (this.state.activeUserOverride) {
            return this.state.activeUserOverride;
        }

        if (!this.state.activeUserId || this.state.activeUserId === 'SB-9901' || this.state.activeUserId === 'admin') {
            const rolePerms = defaultPerms['admin'] || {};
            const userOvr = overrides['SB-9901'] || overrides['admin'] || {};
            return {
                id: 'SB-9901',
                name: (this.state.user && this.state.user.name) || 'Shamsudheen V.K.',
                role: 'Super Administrator',
                roleCode: 'admin',
                department: 'Executive Management',
                isSuperAdmin: true,
                photo: (this.state.user && this.state.user.photo) || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
                permissions: { ...rolePerms, ...userOvr }
            };
        }
        const emp = (this.state.staff || []).find(s => s.id === this.state.activeUserId);
        if (emp) {
            let roleCode = 'production';
            if (emp.id === 'EMP-101' || (emp.department && emp.department.toLowerCase().includes('account'))) {
                roleCode = 'accounts';
            } else if (emp.id === 'EMP-102' || (emp.department && emp.department.toLowerCase().includes('sales'))) {
                roleCode = 'sales';
            } else {
                roleCode = 'production';
            }

            const rolePerms = defaultPerms[roleCode] || {};
            const userOvr = overrides[emp.id] || {};
            const effectivePerms = { ...rolePerms, ...userOvr };

            return {
                ...emp,
                roleCode: roleCode,
                department: emp.department || 'Operations',
                isSuperAdmin: false,
                photo: emp.photo,
                shiftHours: emp.shiftHours || 8,
                reportingTime: emp.reportingTime || '08:30 AM',
                overtimeRate: emp.overtimeRate || 150,
                overtimeHours: emp.overtimeHours || 0,
                overtime: emp.overtime || 0,
                lateDays: emp.lateDays || 0,
                presentDays: emp.presentDays !== undefined ? emp.presentDays : 22,
                absentDays: emp.absentDays !== undefined ? emp.absentDays : 0,
                permissions: effectivePerms
            };
        }
        return {
            id: 'SB-9901',
            name: 'Shamsudheen V.K.',
            role: 'Super Administrator',
            roleCode: 'admin',
            department: 'Executive Management',
            isSuperAdmin: true,
            permissions: defaultPerms['admin'] || {}
        };
    },

    can(module, action = 'view') {
        const user = this.getActiveUser();
        if (user.isSuperAdmin || user.roleCode === 'admin') return true;

        // HR module is self-service for personal attendance and OT records
        if (module === 'hr' && (action === 'view' || action === 'read')) return true;

        // Find module (Find DXF & Cutting List) is accessible across all operations
        if (module === 'find') return true;

        const perm = user.permissions && user.permissions[module];
        if (!perm) return false;

        if (typeof perm === 'string') {
            if (perm === 'none') return false;
            if (action === 'view' || action === 'read') return perm === 'view' || perm === 'functional';
            if (action === 'create' || action === 'update' || action === 'delete') return perm === 'functional';
            return false;
        }

        if (typeof perm === 'object') {
            if (action === 'view') return !!perm.view;
            if (action === 'read') return !!(perm.read || perm.view);
            if (action === 'create') return !!perm.create;
            if (action === 'update') return !!perm.update;
            if (action === 'delete') return !!perm.delete;
        }

        return false;
    },

    getRoleCode() {
        const u = this.getActiveUser();
        return u.roleCode || (u.isSuperAdmin ? 'admin' : 'production');
    },

    async syncRbacWithServer() {
        try {
            if (typeof fetch !== 'undefined') {
                const res = await fetch('/api/rbac/permissions');
                if (res.ok) {
                    const data = await res.json();
                    if (data && data.permissions) {
                        if (!this.state.rbac) this.state.rbac = {};
                        this.state.rbac.roles = data.roles || this.state.rbac.roles;
                        this.state.rbac.modules = data.modules || this.state.rbac.modules;
                        this.state.rbac.permissions = data.permissions;
                        this.state.rbac.userOverrides = data.userOverrides || {};
                        this.saveState();
                        this.notify();
                    }
                }
            }
        } catch (e) {}
    },

    async updateRolePermissions(roleId, permissions) {
        if (!this.state.rbac) this.state.rbac = JSON.parse(JSON.stringify(DEFAULT_RBAC_CONFIG));
        if (!this.state.rbac.permissions) this.state.rbac.permissions = {};
        this.state.rbac.permissions[roleId] = {
            ...(this.state.rbac.permissions[roleId] || {}),
            ...permissions
        };
        this.saveState();
        this.notify();

        try {
            if (typeof fetch !== 'undefined') {
                const active = this.getActiveUser();
                await fetch(`/api/rbac/permissions/${roleId}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'x-user-id': active.id,
                        'x-user-role': active.roleCode
                    },
                    body: JSON.stringify({ permissions: this.state.rbac.permissions[roleId] })
                });
            }
        } catch (e) {}
        return { success: true, permissions: this.state.rbac.permissions[roleId] };
    },

    async updateUserPermissionOverrides(userId, permissions) {
        if (!this.state.rbac) this.state.rbac = JSON.parse(JSON.stringify(DEFAULT_RBAC_CONFIG));
        if (!this.state.rbac.userOverrides) this.state.rbac.userOverrides = {};
        this.state.rbac.userOverrides[userId] = permissions;
        this.saveState();
        this.notify();

        try {
            if (typeof fetch !== 'undefined') {
                const active = this.getActiveUser();
                await fetch(`/api/rbac/users/${userId}/permissions`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'x-user-id': active.id,
                        'x-user-role': active.roleCode
                    },
                    body: JSON.stringify({ permissions })
                });
            }
        } catch (e) {}
        return { success: true, overrides: permissions };
    },

    resetRolePermissions(roleId) {
        const fresh = DEFAULT_RBAC_CONFIG.permissions[roleId];
        if (fresh) {
            return this.updateRolePermissions(roleId, fresh);
        }
    },

    switchUser(userId) {
        this.state.activeUserId = userId;
        this.saveState();
        this.notify();
    },

    generateUniqueSystemUserId() {
        const existingIds = new Set((this.state.staff || []).map(s => String(s.id || '').toUpperCase()));
        let seq = 1001;
        while (existingIds.has('SB-' + seq)) seq++;
        return 'SB-' + seq;
    },

    addStaff(staffMember) {
        if (!this.state.staff) this.state.staff = [];
        if (staffMember && typeof staffMember === 'object') {
            if (!staffMember.id || String(staffMember.id).trim() === '') {
                staffMember.id = this.generateUniqueSystemUserId();
            }
            staffMember.systemUserId = staffMember.id;
        }
        this.state.staff.push(staffMember);
        this.saveState();
        this.notify();
    },

    addCustomProfession(professionName) {
        if (!professionName || typeof professionName !== 'string') return;
        const trimmed = professionName.trim();
        if (!this.state.customProfessions) {
            this.state.customProfessions = ['Fabricator', 'Welder', 'Helper', 'Driver', 'Sales Executive', 'Accounts Executive', 'Site Supervisor', 'Architectural Designer', 'Powder Coating Lead'];
        }
        if (!this.state.customProfessions.some(p => p.toLowerCase() === trimmed.toLowerCase())) {
            this.state.customProfessions.push(trimmed);
            this.saveState();
            this.notify();
        }
    },

    async createEmployee(employeeData) {
        if (!this.state.staff) this.state.staff = [];
        
        let newEmp = null;
        try {
            const res = await fetch('/api/hr/employees', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(employeeData)
            });
            const data = await res.json();
            if (data.success && data.employee) {
                newEmp = data.employee;
            }
        } catch (e) {
            console.warn('Backend /api/hr/employees unavailable, using local store:', e);
        }

        if (!newEmp) {
            const maxId = this.state.staff.reduce((max, s) => {
                const num = parseInt((s.id || '').replace(/\D/g, ''), 10);
                return isNaN(num) ? max : Math.max(max, num);
            }, 100);
            newEmp = {
                id: 'EMP-' + (maxId + 1),
                ...employeeData,
                status: 'pending_provisioning',
                provisioningStatus: 'pending_provisioning',
                needsRoleSetup: true,
                isNewJoining: true,
                hasLogin: false,
                username: null,
                createdAt: new Date().toISOString()
            };
        } else {
            newEmp.needsRoleSetup = true;
            newEmp.isNewJoining = true;
            if (!newEmp.createdAt) newEmp.createdAt = new Date().toISOString();
        }

        const existingIdx = this.state.staff.findIndex(s => s.id === newEmp.id);
        if (existingIdx !== -1) {
            this.state.staff[existingIdx] = newEmp;
        } else {
            this.state.staff.push(newEmp);
        }

        this.saveState();
        this.notify();
        return newEmp;
    },

    async provisionEmployeeAccess(employeeId, permissions, adminId, role) {
        if (!this.state.staff) this.state.staff = [];
        const emp = this.state.staff.find(s => s.id === employeeId);
        if (!emp) throw new Error(`Employee ${employeeId} not found.`);

        let result = null;
        try {
            const res = await fetch('/api/admin/provision-access', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    employeeId,
                    permissions,
                    adminId: adminId || 'SB-9901',
                    role: role || emp.role || 'Staff'
                })
            });
            const data = await res.json();
            if (data.success) {
                result = data;
                result.username = data.username || (data.credentials && data.credentials.username);
                result.tempPassword = data.tempPassword || (data.credentials && (data.credentials.tempPassword || data.credentials.password));
                if (!result.credentials) {
                    result.credentials = {
                        username: result.username,
                        password: result.tempPassword,
                        tempPassword: result.tempPassword
                    };
                }
            } else {
                throw new Error(data.message || 'Provisioning failed on server.');
            }
        } catch (e) {
            console.warn('Backend /api/admin/provision-access failed or offline, generating locally:', e);
            const cleanName = (emp.name || 'user').toLowerCase().replace(/[^a-z0-9]/g, '');
            const phoneDigits = (emp.phone || '').replace(/\D/g, '');
            const last4Phone = phoneDigits.length >= 4 
                ? phoneDigits.slice(-4) 
                : (String(emp.id).replace(/\D/g, '').padStart(4, '0'));
            const username = cleanName + last4Phone;
            const random3Digits = Math.floor(100 + Math.random() * 900);
            const plainPassword = `STY${random3Digits}`;

            result = {
                success: true,
                username: username,
                tempPassword: plainPassword,
                credentials: {
                    username: username,
                    password: plainPassword,
                    tempPassword: plainPassword
                },
                employee: {
                    ...emp,
                    status: 'provisioned',
                    provisioningStatus: 'provisioned',
                    hasLogin: true,
                    username: username,
                    provisionedAt: new Date().toISOString()
                }
            };
        }

        // Update local state
        emp.status = 'provisioned';
        emp.provisioningStatus = 'provisioned';
        emp.hasLogin = true;
        emp.username = result.username;
        emp.permissions = permissions;
        emp.provisionedAt = new Date().toISOString();

        if (this.state.rbac) {
            if (!this.state.rbac.userOverrides) this.state.rbac.userOverrides = {};
            this.state.rbac.userOverrides[employeeId] = permissions;
            if (!this.state.rbac.auditLogs) this.state.rbac.auditLogs = [];
            this.state.rbac.auditLogs.unshift({
                id: 'AUD-PRV-' + Date.now().toString().slice(-6),
                timestamp: new Date().toISOString(),
                action: 'EMPLOYEE_CREDENTIAL_PROVISIONED',
                targetUser: result.username,
                targetEmployee: employeeId,
                details: `Generated credentials (${result.username}) and RBAC permissions for ${emp.name} (#${employeeId})`,
                adminId: adminId || 'SB-9901'
            });
        }

        this.saveState();
        this.notify();

        return result;
    },

    async syncEmployeesWithServer() {
        try {
            if (typeof fetch === 'undefined') return;
            const res = await fetch('/api/hr/employees');
            if (!res.ok) return;
            const data = await res.json();
            if (data && Array.isArray(data.employees)) {
                const superAdmin = (this.state.staff || []).find(s => s.id === 'SB-9901' || s.isSuperAdmin || s.roleCode === 'admin') || {
                    id: 'SB-9901',
                    name: (typeof localStorage !== 'undefined' && localStorage.getItem('sb_user_name')) || 'Shamsudheen V.K.',
                    phone: (typeof localStorage !== 'undefined' && localStorage.getItem('sb_user_phone')) || '+91 9846 123 456',
                    email: 'admin@stellobuild.com',
                    role: 'Super Administrator',
                    roleCode: 'admin',
                    department: 'Executive Management',
                    status: 'Active',
                    isSuperAdmin: true,
                    photo: (typeof localStorage !== 'undefined' && localStorage.getItem('gl_admin_avatar')) || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
                    permissions: { dashboard: 'functional', customers: 'functional', calculation: 'functional', quotations: 'functional', leads: 'functional', site_visit: 'functional', service_visit: 'functional', sales: 'functional', purchase: 'functional', payments: 'functional', stock_manager: 'functional', production: 'functional', hr: 'functional', reports: 'functional', settings: 'functional' }
                };
                let configuredOverlay = {};
                let rejectedIds = [];
                if (typeof localStorage !== 'undefined') {
                    try { configuredOverlay = JSON.parse(localStorage.getItem('sb_configured_employees_v1') || '{}') || {}; } catch (e) {}
                    try { rejectedIds = JSON.parse(localStorage.getItem('sb_rejected_employees_v1') || '[]') || []; } catch (e) {}
                }
                const rejectedSet = new Set(rejectedIds);

                const nonAdmin = data.employees
                    .filter(e => e.id !== 'SB-9901' && !e.isSuperAdmin && e.role !== 'Super Administrator' && e.roleCode !== 'admin' && !rejectedSet.has(e.id))
                    .map(rawEmp => {
                        const localCfg = configuredOverlay[rawEmp.id];
                        const e = localCfg ? { ...rawEmp, ...localCfg } : { ...rawEmp };
                        const statusLower = String(e.status || '').toLowerCase();
                        const provLower = String(e.provisioningStatus || '').toLowerCase();
                        const isConfigured = e.permissionsConfigured === true ||
                            e.is_approved === true ||
                            provLower === 'provisioned' ||
                            statusLower === 'provisioned' ||
                            statusLower === 'active' ||
                            e.needsRoleSetup === false ||
                            e.isNewJoining === false;
                        if (isConfigured) {
                            e.needsRoleSetup = false;
                            e.isNewJoining = false;
                            e.is_approved = true;
                            e.permissionsConfigured = true;
                            e.provisioningStatus = 'provisioned';
                            if (statusLower === 'pending_provisioning' || statusLower === 'provisioned') e.status = 'Active';
                        }
                        const granularPerms = (e.rbacPermissions && typeof e.rbacPermissions === 'object' && Object.keys(e.rbacPermissions).length > 0)
                            ? e.rbacPermissions
                            : (e.permissions && typeof e.permissions === 'object' && Object.values(e.permissions).some(v => v && typeof v === 'object') ? e.permissions : null);
                        if (granularPerms) {
                            if (!this.state.rbac) this.state.rbac = { userOverrides: {}, auditLogs: [] };
                            if (!this.state.rbac.userOverrides) this.state.rbac.userOverrides = {};
                            this.state.rbac.userOverrides[e.id] = granularPerms;
                        }
                        return e;
                    });
                this.state.staff = [superAdmin, ...nonAdmin];
                this.saveState();
                this.notify();
            }
        } catch (e) {
            console.warn('Error syncing employees with server:', e);
        }
    },

    updateStaff(staffId, updates) {
        if (!this.state.staff) return;
        const s = this.state.staff.find(item => item.id === staffId);
        if (s) {
            Object.assign(s, updates);
            this.saveState();
            this.notify();
        }
    },

    deleteStaff(staffId) {
        if (!this.state.staff) return;
        const index = this.state.staff.findIndex(s => s.id === staffId);
        if (index !== -1) {
            this.state.staff.splice(index, 1);
            if (this.state.activeUserId === staffId) {
                this.state.activeUserId = 'SB-9901';
            }
            this.saveState();
            this.notify();
        }
    },

    logStaffCheckIn(staffId, timeStr, method = 'Standard') {
        const staff = (this.state.staff || []).find(s => s.id === staffId);
        if (!staff) return;
        
        const now = new Date();
        const checkInTime = timeStr || now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        staff.status = 'Present';
        staff.checkIn = checkInTime;
        staff.checkOut = '-';
        
        // 9:10 AM factory shift grace period rule
        // Shift start 9:00 AM, Grace period threshold is strictly 09:10 AM
        let isLate = false;
        let latePenalty = 0;
        try {
            const [curHours, curMinutes] = checkInTime.replace(/[^0-9:]/g, '').split(':').map(Number);
            const curIsPM = checkInTime.toLowerCase().includes('pm');
            const actualHours = (curIsPM && curHours < 12) ? curHours + 12 : (curHours === 12 && !curIsPM ? 0 : curHours);
            
            // Check past 9:10 AM (09:10 = 9 * 60 + 10 = 550 minutes)
            const actualMinutesTotal = actualHours * 60 + (curMinutes || 0);
            const graceThresholdMinutes = 9 * 60 + 10; // 09:10 AM
            
            if (actualMinutesTotal > graceThresholdMinutes) {
                isLate = true;
                staff.lateDays = (staff.lateDays || 0) + 1;
                // 1-hour wage penalty: Monthly Salary / (26 days * 8 hours)
                const hourlyWage = Math.round((staff.monthlySalary || 0) / (26 * 8));
                latePenalty = hourlyWage > 0 ? hourlyWage : 120;
                staff.latePenaltyDeduction = (staff.latePenaltyDeduction || 0) + latePenalty;
            }
        } catch (e) {}

        if (!staff.attendanceHistory) staff.attendanceHistory = [];
        staff.attendanceHistory.unshift({
            date: now.toISOString().split('T')[0],
            checkIn: checkInTime,
            checkOut: '-',
            status: 'Present',
            method: method,
            isLate: isLate,
            latePenalty: latePenalty,
            overtimeHours: 0
        });

        this.saveState();
        this.notify();
        return { isLate, checkInTime, latePenalty };
    },

    logStaffCheckOut(staffId, timeStr) {
        const staff = (this.state.staff || []).find(s => s.id === staffId);
        if (!staff) return;

        const now = new Date();
        const checkOutTime = timeStr || now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        staff.checkOut = checkOutTime;

        const shiftDuration = staff.shiftHours || 8;
        const otRate = staff.overtimeRate || 150;
        let hoursWorked = 8;
        let otHours = 0;

        try {
            if (staff.checkIn && staff.checkIn !== '-') {
                const parseTime = (str) => {
                    const [h, m] = str.replace(/[^0-9:]/g, '').split(':').map(Number);
                    const isPM = str.toLowerCase().includes('pm');
                    return ((isPM && h < 12) ? h + 12 : (h === 12 && !isPM ? 0 : h)) * 60 + (m || 0);
                };
                const inMins = parseTime(staff.checkIn);
                const outMins = parseTime(checkOutTime);
                const diffMins = Math.max(0, outMins - inMins);
                hoursWorked = Math.round((diffMins / 60) * 10) / 10;
                if (hoursWorked > shiftDuration) {
                    otHours = Math.round((hoursWorked - shiftDuration) * 10) / 10;
                }
            }
        } catch (e) {}

        if (otHours > 0) {
            staff.overtimeHours = Math.round(((staff.overtimeHours || 0) + otHours) * 10) / 10;
            const otPay = Math.round(otHours * otRate);
            staff.overtime = (staff.overtime || 0) + otPay;
        }

        if (staff.attendanceHistory && staff.attendanceHistory.length > 0) {
            const todayEntry = staff.attendanceHistory[0];
            todayEntry.checkOut = checkOutTime;
            todayEntry.hoursWorked = hoursWorked;
            todayEntry.overtimeHours = otHours;
        }

        this.saveState();
        this.notify();
        return { hoursWorked, otHours, otPay: Math.round(otHours * otRate) };
    },

    logStaffOvertime(staffId, otHours, reason = 'Special Shift / Production Overtime') {
        const staff = (this.state.staff || []).find(s => s.id === staffId);
        if (!staff) return;

        const otRate = staff.overtimeRate || 150;
        const addedHours = parseFloat(otHours) || 0;
        const addedPay = Math.round(addedHours * otRate);

        staff.overtimeHours = Math.round(((staff.overtimeHours || 0) + addedHours) * 10) / 10;
        staff.overtime = (staff.overtime || 0) + addedPay;

        if (!staff.otLogs) staff.otLogs = [];
        staff.otLogs.unshift({
            date: new Date().toISOString().split('T')[0],
            hours: addedHours,
            rate: otRate,
            amount: addedPay,
            reason: reason
        });

        this.saveState();
        this.notify();
        return { addedHours, addedPay };
    },

    async createEmployee(employeeData) {
        if (!this.state.staff) this.state.staff = [];
        
        const nextIdNum = this.state.staff.reduce((max, e) => {
            const m = (e.id || '').match(/(\d+)$/);
            return m ? Math.max(max, parseInt(m[1], 10)) : max;
        }, 108) + 1;

        const role = (employeeData.role || employeeData.profession || 'Fabricator').trim();
        const department = employeeData.department || (
            role.toLowerCase().includes('account') ? 'Accounts' :
            role.toLowerCase().includes('sale') ? 'Sales & CRM' :
            role.toLowerCase().includes('design') ? 'Designing' :
            role.toLowerCase().includes('sup') ? 'Operations' :
            role.toLowerCase().includes('paint') ? 'Painting Section' :
            role.toLowerCase().includes('weld') || role.toLowerCase().includes('fab') ? 'Fabrication' : 'Operations & Fabrication'
        );

        const newEmp = {
            id: employeeData.id || `EMP-${nextIdNum}`,
            name: (employeeData.name || '').trim(),
            phone: (employeeData.phone || '').trim(),
            email: (employeeData.email || '').trim(),
            place: (employeeData.place || employeeData.address || employeeData.location || '').trim(),
            location: (employeeData.place || employeeData.address || employeeData.location || '').trim(),
            address: (employeeData.address || employeeData.place || employeeData.location || '').trim(),
            monthlySalary: parseFloat(employeeData.monthlySalary || employeeData.salary) || 25000,
            shift: employeeData.shift || '08:30 AM - 05:30 PM (8 hrs)',
            shiftHours: parseFloat(employeeData.shiftHours) || 8,
            reportingTime: employeeData.reportingTime || '08:30 AM',
            overtimeRate: parseFloat(employeeData.overtimeRate) || 150,
            role: role,
            department: department,
            photo: employeeData.photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
            // Requirement: Saving stores record without granting system login access yet
            status: 'pending_provisioning',
            provisioningStatus: 'pending_provisioning',
            hasLogin: false,
            permissions: {},
            createdAt: new Date().toISOString()
        };

        this.state.staff.push(newEmp);
        this.saveState();
        this.notify();

        try {
            if (typeof fetch !== 'undefined') {
                const res = await fetch('/api/hr/employees', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(newEmp)
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data && data.employee) {
                        const idx = this.state.staff.findIndex(s => s.id === newEmp.id || s.phone === newEmp.phone);
                        if (idx !== -1) {
                            this.state.staff[idx] = { ...newEmp, ...data.employee };
                            this.saveState();
                            this.notify();
                        }
                        return data.employee;
                    }
                }
            }
        } catch (e) {
            console.error('Error creating employee on server:', e);
        }

        return newEmp;
    },

    addCustomProfession(professionName) {
        const name = (professionName || '').trim();
        if (!name) return false;
        if (!this.state.customProfessions) {
            this.state.customProfessions = ['Fabricator', 'Welder', 'Helper', 'Driver', 'Sales Executive', 'Accounts Executive', 'Site Supervisor', 'Architectural Designer', 'Powder Coating Lead'];
        }
        if (!this.state.customProfessions.includes(name)) {
            this.state.customProfessions.push(name);
            this.saveState();
            this.notify();
        }
        return true;
    },


    updateOrderStatus(orderId, newStatus, newProgress) {
        const order = this.state.productionOrders.find(o => o.id === orderId);
        if (order) {
            order.status = newStatus;
            if (typeof newProgress === 'number') order.progress = newProgress;
            this.notify();
        }
    },

    addCustomerService(serviceData) {
        if (!this.state.services) this.state.services = [];
        this.state.services.unshift(serviceData);
        this.notify();
    },

    deductCustomerAdvance(customerNameOrId, amount) {
        if (!customerNameOrId || amount <= 0) return;
        const q = String(customerNameOrId).trim().toLowerCase();
        const cust = this.state.customers.find(c => c.name.toLowerCase() === q || c.id.toLowerCase() === q);
        if (cust) {
            cust.advanceBalance = Math.max(0, (cust.advanceBalance || 0) - amount);
            this.saveState();
            this.notify();
        }
    },

    addCustomerAdvance(customerNameOrId, amount, reference = '') {
        if (!customerNameOrId || amount <= 0) return;
        const q = String(customerNameOrId).trim().toLowerCase();
        const cust = this.state.customers.find(c => c.name.toLowerCase() === q || c.id.toLowerCase() === q);
        if (cust) {
            cust.advanceBalance = (Number(cust.advanceBalance) || 0) + amount;
            this.saveState();
            this.notify();
        }
    },

    updateCustomerOutstanding(customerNameOrId, amount) {
        if (!customerNameOrId) return;
        const q = String(customerNameOrId).trim().toLowerCase();
        const cust = this.state.customers.find(c => c.name.toLowerCase() === q || c.id.toLowerCase() === q);
        if (cust) {
            cust.outstandingBalance = Math.max(0, (Number(cust.outstandingBalance) || 0) + amount);
            this.saveState();
            this.notify();
        }
    },

    recordLedgerTransaction(entry) {
        if (!this.state.customerLedger) this.state.customerLedger = [];
        this.state.customerLedger.unshift(entry);
        this.saveState();
        this.notify();
    },

    addCustomer(customerData) {
        if (!this.state.customers) this.state.customers = [];
        const name = (customerData.name || '').trim();
        if (!name) return null;
        const norm = name.toLowerCase();
        let existing = this.state.customers.find(c => (c.name && c.name.trim().toLowerCase() === norm) || (customerData.id && c.id === customerData.id));
        if (existing) {
            if (customerData.mobile && !existing.mobile) existing.mobile = customerData.mobile;
            if (customerData.address && !existing.address) existing.address = customerData.address;
            if (customerData.advanceBalance && !existing.advanceBalance) existing.advanceBalance = customerData.advanceBalance;
            this.saveState();
            this.notify();
            return existing;
        }

        const newCustomer = {
            id: customerData.id || `C-${Math.floor(100 + Math.random() * 900)}`,
            name: name,
            mobile: customerData.mobile || customerData.phone || '',
            address: customerData.address || customerData.location || '',
            orders: customerData.orders || 0,
            totalValue: customerData.totalValue || customerData.amount || 0,
            advanceBalance: parseFloat(customerData.advanceBalance) || 0,
            source: customerData.source || 'Verified Client',
            isVerified: customerData.source !== 'Price Calculation' && customerData.source !== 'Lead',
            createdAt: new Date().toISOString()
        };
        this.state.customers.push(newCustomer);
        this.saveState();
        this.notify();
        return newCustomer;
    },

    ensureCustomerFromCalculation(customerData) {
        if (!customerData || !customerData.name) return null;
        const name = customerData.name.trim();
        if (!name) return null;
        return this.addCustomer({
            ...customerData,
            name,
            source: 'Price Calculation'
        });
    },

    getUniversalCustomers() {
        const list = [];
        const seen = new Set();

        // 1. Primary Customers Database (Verified Clients)
        (this.state.customers || []).forEach(c => {
            if (!c || !c.name) return;
            const name = c.name.trim();
            const key = name.toLowerCase();
            seen.add(key);
            list.push({
                id: c.id || `C-${Math.floor(100 + Math.random() * 900)}`,
                name: name,
                mobile: c.mobile || c.phone || '',
                address: c.address || c.location || '',
                advanceBalance: parseFloat(c.advanceBalance) || 0,
                source: c.source || 'Verified Client',
                sourceType: c.source === 'Price Calculation' ? 'calculation' : 'customer',
                isVerified: c.source !== 'Price Calculation',
                raw: c
            });
        });

        // 2. Leads Database (Prospective Clients)
        (this.state.leads || []).forEach(l => {
            if (!l || !l.name) return;
            const name = l.name.trim();
            const key = name.toLowerCase();
            if (seen.has(key)) return;
            seen.add(key);
            list.push({
                id: l.id || `L-${Math.floor(100 + Math.random() * 900)}`,
                name: name,
                mobile: l.phone || l.mobile || '',
                address: l.address || l.location || l.interest || '',
                advanceBalance: 0,
                source: 'Lead',
                sourceType: 'lead',
                isVerified: false,
                raw: l
            });
        });

        // 3. Customers generated from Price Calculation drafts & Quotations
        if (this.state.calcStudio && this.state.calcStudio.customerName) {
            const name = this.state.calcStudio.customerName.trim();
            const key = name.toLowerCase();
            if (name && !seen.has(key)) {
                seen.add(key);
                list.push({
                    id: this.state.calcStudio.customerId || `CALC-${Math.floor(100 + Math.random() * 900)}`,
                    name: name,
                    mobile: this.state.calcStudio.customerPhone || '',
                    address: this.state.calcStudio.customerLocation || '',
                    advanceBalance: 0,
                    source: 'Price Calculation',
                    sourceType: 'calculation',
                    isVerified: false,
                    raw: this.state.calcStudio
                });
            }
        }

        if (this.state.currentQuoteDraft && this.state.currentQuoteDraft.customer) {
            const name = this.state.currentQuoteDraft.customer.trim();
            const key = name.toLowerCase();
            if (name && !seen.has(key)) {
                seen.add(key);
                list.push({
                    id: this.state.currentQuoteDraft.customerId || `DRAFT-${Math.floor(100 + Math.random() * 900)}`,
                    name: name,
                    mobile: this.state.currentQuoteDraft.customerPhone || '',
                    address: this.state.currentQuoteDraft.customerAddress || '',
                    advanceBalance: 0,
                    source: 'Price Calculation',
                    sourceType: 'calculation',
                    isVerified: false,
                    raw: this.state.currentQuoteDraft
                });
            }
        }

        (this.state.quotations || []).forEach(q => {
            if (!q || !q.customer) return;
            const name = q.customer.trim();
            const key = name.toLowerCase();
            if (!seen.has(key)) {
                seen.add(key);
                list.push({
                    id: q.customerId || q.id,
                    name: name,
                    mobile: q.customerPhone || '',
                    address: q.customerAddress || '',
                    advanceBalance: parseFloat(q.advancePayment) || 0,
                    source: 'Price Calculation',
                    sourceType: 'calculation',
                    isVerified: false,
                    raw: q
                });
            }
        });

        return list;
    },

    generateNextQuotationNumber(increment = false) {
        const qDefs = (this.state.settings && this.state.settings.quotationDefaults) || {};
        const prefix = qDefs.prefix !== undefined ? qDefs.prefix : 'QT-';
        const nextSeq = Number(qDefs.nextSequence) || 1001;
        const format = qDefs.numberFormat || '{PREFIX}{YYYY}-{SEQ}';
        const padding = Number(qDefs.paddingDigits) || 4;

        const now = new Date();
        const yyyy = String(now.getFullYear());
        const yy = yyyy.slice(-2);
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const seqStr = String(nextSeq).padStart(padding, '0');

        let generated = format
            .replace('{PREFIX}', prefix)
            .replace('{YYYY}', yyyy)
            .replace('{YY}', yy)
            .replace('{MM}', mm)
            .replace('{SEQ}', seqStr);

        const existing = this.state.quotations || [];
        if (existing.some(q => q && q.id === generated)) {
            let candidateSeq = nextSeq;
            while (existing.some(q => q && q.id === generated)) {
                candidateSeq++;
                const cSeqStr = String(candidateSeq).padStart(padding, '0');
                generated = format
                    .replace('{PREFIX}', prefix)
                    .replace('{YYYY}', yyyy)
                    .replace('{YY}', yy)
                    .replace('{MM}', mm)
                    .replace('{SEQ}', cSeqStr);
            }
            if (increment) {
                if (!this.state.settings) this.state.settings = {};
                if (!this.state.settings.quotationDefaults) this.state.settings.quotationDefaults = {};
                this.state.settings.quotationDefaults.nextSequence = candidateSeq + 1;
                this.saveState();
            }
        } else if (increment) {
            if (!this.state.settings) this.state.settings = {};
            if (!this.state.settings.quotationDefaults) this.state.settings.quotationDefaults = {};
            this.state.settings.quotationDefaults.nextSequence = nextSeq + 1;
            this.saveState();
        }

        return generated;
    },

    // Material Catalog Mutators
    addMaterial(material) {
        if (!this.state.materialCatalog) this.state.materialCatalog = [];
        if (!material.id) material.id = 'mat_' + Date.now();
        this.state.materialCatalog.push(material);
        this.saveState();
        this.notify();
    },

    updateMaterial(id, fieldOrUpdates, value) {
        if (!this.state.materialCatalog) return;
        const mat = this.state.materialCatalog.find(m => m.id === id);
        if (mat) {
            if (typeof fieldOrUpdates === 'object' && fieldOrUpdates !== null) {
                Object.assign(mat, fieldOrUpdates);
            } else {
                mat[fieldOrUpdates] = (fieldOrUpdates === 'rate' || fieldOrUpdates === 'weightFactor' || fieldOrUpdates === 'coverage') ? (parseFloat(value) || 0) : value;
            }
            this.saveState();
            this.notify();
        }
    },

    deleteMaterial(id) {
        if (!this.state.materialCatalog) return;
        this.state.materialCatalog = this.state.materialCatalog.filter(m => m.id !== id);
        this.saveState();
        this.notify();
    },

    addMaterialGroup(groupName) {
        if (!this.state.materialGroups) this.state.materialGroups = ['Profile', 'Pipe', 'Panel', 'Hinges', 'Paint', 'Lock & Accessories', 'Hook & Rubber'];
        const trimmed = (groupName || '').trim();
        if (trimmed && !this.state.materialGroups.some(g => g.toLowerCase() === trimmed.toLowerCase())) {
            this.state.materialGroups.push(trimmed);
            this.saveState();
            this.notify();
        }
    },

    deleteMaterialGroup(groupName) {
        if (!this.state.materialGroups) return;
        this.state.materialGroups = this.state.materialGroups.filter(g => g.toLowerCase() !== groupName.toLowerCase());
        this.saveState();
        this.notify();
    },

    // Quotation Multi-Product Draft Mutators
    addDraftQuoteItem(item) {
        if (!this.state.currentQuoteDraft) {
            this.state.currentQuoteDraft = { customer: '', customerId: '', customerPhone: '', customerAddress: '', items: [] };
        }
        this.state.currentQuoteDraft.items.push(item);
        this.saveState();
        this.notify();
    },

    clearDraftQuote() {
        this.state.currentQuoteDraft = { customer: '', customerId: '', customerPhone: '', customerAddress: '', items: [] };
        this.saveState();
        this.notify();
    },

    // Fabrication Calculation Engine Mutators
    updateFabricationRate(key, value) {
        if (!this.state.fabricationRates) {
            this.state.fabricationRates = {
                unitWeightRatioKgPerMeter: 2.9167,
                profileKgRate: 180,
                pipeMeterRate: 95,
                grillPitchMm: 120,
                holePunchRate: 5,
                paintBaselineCost: 150,
                paintBaselineAreaSqM: 0.70,
                unitHingeRate: 85,
                labourTiers: {
                    baseAssembly: 150,
                    shutterFabrication: 150,
                    partitionCharge: 50,
                    cuttingHandlingSurcharge: 150
                }
            };
        }
        this.state.fabricationRates[key] = parseFloat(value) || 0;
        this.saveState();
        this.notify();
    },

    updateLabourTier(key, value) {
        if (!this.state.fabricationRates) this.state.fabricationRates = {};
        if (!this.state.fabricationRates.labourTiers) {
            this.state.fabricationRates.labourTiers = {
                baseAssembly: 150,
                shutterFabrication: 150,
                partitionCharge: 50,
                cuttingHandlingSurcharge: 150
            };
        }
        this.state.fabricationRates.labourTiers[key] = parseFloat(value) || 0;
        this.saveState();
        this.notify();
    },

    saveFabricationCalculation(calculation) {
        if (!this.state.savedCalculations) this.state.savedCalculations = [];
        this.state.savedCalculations.unshift(calculation);
        this.saveState();
        this.notify();
    },

    // Site Visit Mutators
    addSiteVisit(visit) {
        if (!this.state.siteVisits) this.state.siteVisits = [];
        this.state.siteVisits.unshift(visit);
        this.saveState();
        this.notify();
    },

    updateSiteVisit(id, updates) {
        if (!this.state.siteVisits) return;
        const v = this.state.siteVisits.find(item => item.id === id);
        if (v) {
            Object.assign(v, updates);
            this.saveState();
            this.notify();
        }
    },

    addSiteVisitStaffUpdate(visitId, updateData) {
        if (!this.state.siteVisits) return;
        const v = this.state.siteVisits.find(item => item.id === visitId);
        if (v) {
            if (!v.staffUpdates) v.staffUpdates = [];
            v.staffUpdates.unshift(updateData);
            if (updateData.status) v.status = updateData.status;
            this.saveState();
            this.notify();
        }
    },

    // Service Visit Mutators & Verification Workflow
    addServiceVisit(service) {
        if (!this.state.services) this.state.services = [];
        this.state.services.unshift(service);
        this.saveState();
        this.notify();
    },

    updateServiceVisit(id, updates) {
        if (!this.state.services) return;
        const s = this.state.services.find(item => item.id === id);
        if (s) {
            Object.assign(s, updates);
            this.saveState();
            this.notify();
        }
    },

    completeServiceByTech(serviceId, resolutionData) {
        if (!this.state.services) return;
        const s = this.state.services.find(item => item.id === serviceId);
        if (s) {
            s.resolutionDetails = resolutionData;
            s.status = 'Completed by Tech'; // Moves to Sales Verification stage
            this.saveState();
            this.notify();
        }
    },

    approveServiceBySales(serviceId, approvalData) {
        if (!this.state.services) return;
        const s = this.state.services.find(item => item.id === serviceId);
        if (s) {
            s.approvalDetails = approvalData;
            s.status = approvalData.status || 'Approved'; // 'Approved' or 'Ready'
            this.saveState();
            this.notify();
        }
    },

    // --- LEADS MANAGEMENT & CRM WORKFLOW ---
    async syncLeads() {
        try {
            if (typeof fetch !== 'undefined') {
                const res = await fetch('/api/leads');
                if (res.ok) {
                    const data = await res.json();
                    if (data && Array.isArray(data.leads)) {
                        this.state.leads = data.leads;
                        this.saveState();
                        this.notify();
                        return this.state.leads;
                    }
                }
            }
        } catch (e) {
            console.error('Failed to sync leads from server:', e);
        }
        return this.state.leads || [];
    },

    getLeads() {
        return this.state.leads || [];
    },

    async addLead(leadData) {
        if (!this.state.leads) this.state.leads = [];
        try {
            if (typeof fetch !== 'undefined') {
                const res = await fetch('/api/leads', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(leadData)
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data && data.lead) {
                        this.state.leads.unshift(data.lead);
                        this.saveState();
                        this.notify();
                        return { success: true, lead: data.lead };
                    }
                }
            }
        } catch (e) {
            console.error('Error creating lead via API:', e);
        }

        // Fallback local creation
        const newLead = {
            id: 'LD-' + (1000 + this.state.leads.length + 1),
            ...leadData,
            status: leadData.status || 'New Lead',
            date: leadData.date || new Date().toISOString().split('T')[0],
            timeline: [
                {
                    timestamp: new Date().toISOString(),
                    action: 'LEAD_CREATED',
                    notes: 'Lead created in offline mode.',
                    user: (this.state.user && this.state.user.name) || 'Admin'
                }
            ]
        };
        this.state.leads.unshift(newLead);
        this.saveState();
        this.notify();
        return { success: true, lead: newLead };
    },

    async updateLead(id, updates) {
        if (!this.state.leads) return null;
        const idx = this.state.leads.findIndex(l => l.id === id);
        if (idx !== -1) {
            this.state.leads[idx] = { ...this.state.leads[idx], ...updates };
            this.saveState();
            this.notify();
        }

        try {
            if (typeof fetch !== 'undefined') {
                const res = await fetch(`/api/leads/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(updates)
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data && data.lead && idx !== -1) {
                        this.state.leads[idx] = data.lead;
                        this.saveState();
                        this.notify();
                        return data.lead;
                    }
                }
            }
        } catch (e) {
            console.error('Error updating lead via API:', e);
        }
        return idx !== -1 ? this.state.leads[idx] : null;
    },

    async updateLeadStatus(id, newStatus, reason = '') {
        return await this.updateLead(id, {
            status: newStatus,
            reason: reason,
            transitionNotes: `Moved to ${newStatus}${reason ? ' (' + reason + ')' : ''}`
        });
    },

    async deleteLead(id) {
        if (!this.state.leads) return;
        this.state.leads = this.state.leads.filter(l => l.id !== id);
        this.saveState();
        this.notify();

        try {
            if (typeof fetch !== 'undefined') {
                await fetch(`/api/leads/${id}`, { method: 'DELETE' });
            }
        } catch (e) {}
    },

    subscribe(callback) {
        this.listeners.push(callback);
    },

    notify() {
        this.saveState(); // Auto-save on every update
        this.listeners.forEach(cb => cb(this.state));
    },

    // =========================================================================
    // ACCOUNTS CONFIGURATION & ADMIN MODIFICATION ENGINE
    // =========================================================================
    getAccountsConfigurations() {
        if (!this.state.accountsConfigurations) {
            this.state.accountsConfigurations = JSON.parse(JSON.stringify(DEFAULT_ACCOUNTS_CONFIGURATIONS));
        }
        return this.state.accountsConfigurations;
    },

    getModuleConfig(moduleId) {
        const configs = this.getAccountsConfigurations();
        return configs[moduleId] || null;
    },

    async syncAccountsConfigurationsWithServer() {
        try {
            if (typeof fetch !== 'undefined') {
                const res = await fetch('/api/configurations');
                if (res.ok) {
                    const data = await res.json();
                    if (data && data.success && data.configurations) {
                        this.state.accountsConfigurations = data.configurations;
                        if (data.auditLogs && Array.isArray(data.auditLogs)) {
                            this.state.configurationAuditLogs = data.auditLogs;
                        }
                        this.saveState();
                        this.notify();
                    }
                }
            }
        } catch (e) {
            // Local fallback
        }
    },

    async updateModuleConfig(moduleId, newConfig, adminId, adminName) {
        const admin = this.getActiveUser();
        const aId = adminId || admin.id || 'SB-9901';
        const aName = adminName || admin.name || 'Shamsudheen V.K.';

        if (!this.state.accountsConfigurations) {
            this.getAccountsConfigurations();
        }
        const current = this.state.accountsConfigurations[moduleId] || {};
        const diff = [];
        const checkDiff = (prefix, o1, o2) => {
            if (!o2) return;
            Object.keys(o2).forEach(k => {
                const fullKey = prefix ? `${prefix}.${k}` : k;
                if (typeof o2[k] === 'object' && o2[k] !== null && !Array.isArray(o2[k])) {
                    checkDiff(fullKey, o1 ? o1[k] : {}, o2[k]);
                } else if (o1 && o1[k] !== undefined && JSON.stringify(o1[k]) !== JSON.stringify(o2[k])) {
                    diff.push({ param: fullKey, oldVal: o1[k], newVal: o2[k] });
                }
            });
        };
        checkDiff('', current, newConfig);

        const updated = {
            ...current,
            ...newConfig,
            general: { ...(current.general || {}), ...(newConfig.general || {}) },
            fieldRules: { ...(current.fieldRules || {}), ...(newConfig.fieldRules || {}) },
            permissions: { ...(current.permissions || {}), ...(newConfig.permissions || {}) },
            status: 'Customized',
            lastModified: new Date().toISOString(),
            modifiedBy: `${aName} (${aId})`
        };

        this.state.accountsConfigurations[moduleId] = updated;

        const logEntry = {
            id: 'LOG-' + Date.now(),
            timestamp: new Date().toISOString(),
            adminId: aId,
            adminName: aName,
            action: 'UPDATE',
            moduleId,
            moduleName: updated.name,
            details: `Updated ${diff.length} configuration parameter(s) for ${updated.name}.`,
            diff
        };
        if (!this.state.configurationAuditLogs) this.state.configurationAuditLogs = [];
        this.state.configurationAuditLogs.unshift(logEntry);

        this.saveState();
        this.notify();

        try {
            if (typeof fetch !== 'undefined') {
                const res = await fetch(`/api/configurations/${moduleId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ config: newConfig, adminId: aId, adminName: aName })
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data && data.configuration) {
                        this.state.accountsConfigurations[moduleId] = data.configuration;
                        if (data.log) this.state.configurationAuditLogs[0] = data.log;
                    }
                }
            }
        } catch (e) {}

        return { success: true, configuration: updated, log: logEntry };
    },

    async resetModuleConfig(moduleId, adminId, adminName, password) {
        const admin = this.getActiveUser();
        const aId = adminId || admin.id || 'SB-9901';
        const aName = adminName || admin.name || 'Shamsudheen V.K.';

        if (!DEFAULT_ACCOUNTS_CONFIGURATIONS[moduleId]) {
            return { success: false, message: 'Module defaults not found.' };
        }

        const oldConfig = (this.state.accountsConfigurations && this.state.accountsConfigurations[moduleId]) || {};
        const restored = JSON.parse(JSON.stringify(DEFAULT_ACCOUNTS_CONFIGURATIONS[moduleId]));
        restored.status = 'Default';
        restored.lastModified = new Date().toISOString();
        restored.modifiedBy = `${aName} (${aId})`;

        if (!this.state.accountsConfigurations) this.getAccountsConfigurations();
        this.state.accountsConfigurations[moduleId] = restored;

        const logEntry = {
            id: 'LOG-' + Date.now(),
            timestamp: new Date().toISOString(),
            adminId: aId,
            adminName: aName,
            action: 'MODULE_RESET',
            moduleId,
            moduleName: restored.name,
            details: `Reset configuration for ${restored.name} to original factory default settings.`,
            diff: [{ param: 'Module State', oldVal: oldConfig.status || 'Customized', newVal: 'Default' }]
        };
        if (!this.state.configurationAuditLogs) this.state.configurationAuditLogs = [];
        this.state.configurationAuditLogs.unshift(logEntry);

        this.saveState();
        this.notify();

        try {
            if (typeof fetch !== 'undefined') {
                const res = await fetch(`/api/admin/reset-configurations`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ moduleId, adminId: aId, password })
                });
                const data = await res.json();
                if (data && data.configurations) {
                    this.state.accountsConfigurations = data.configurations;
                    this.saveState();
                    this.notify();
                }
            }
        } catch (e) {}

        return { success: true, configuration: restored, log: logEntry };
    },

    async resetAllConfigurations(adminId, adminName, confirmToken, password) {
        const admin = this.getActiveUser();
        const aId = adminId || admin.id || 'SB-9901';
        const aName = adminName || admin.name || 'Shamsudheen V.K.';

        const freshDefaults = JSON.parse(JSON.stringify(DEFAULT_ACCOUNTS_CONFIGURATIONS));
        Object.keys(freshDefaults).forEach(k => {
            freshDefaults[k].status = 'Default';
            freshDefaults[k].lastModified = new Date().toISOString();
            freshDefaults[k].modifiedBy = `${aName} (${aId})`;
        });

        this.state.accountsConfigurations = freshDefaults;

        const logEntry = {
            id: 'LOG-' + Date.now(),
            timestamp: new Date().toISOString(),
            adminId: aId,
            adminName: aName,
            action: 'GLOBAL_RESET',
            moduleId: 'all',
            moduleName: 'All 14 ERP Modules',
            details: 'Master Admin Global Reset executed. Restored all 14 module configurations to factory baseline defaults.',
            diff: [{ param: 'All Modules', oldVal: 'Custom Configuration State', newVal: 'Baseline Factory Defaults' }]
        };
        if (!this.state.configurationAuditLogs) this.state.configurationAuditLogs = [];
        this.state.configurationAuditLogs.unshift(logEntry);

        this.saveState();
        this.notify();

        try {
            if (typeof fetch !== 'undefined') {
                const res = await fetch('/api/admin/reset-configurations', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ moduleId: 'all', confirmToken, adminId: aId, password })
                });
                const data = await res.json();
                if (data && data.configurations) {
                    this.state.accountsConfigurations = data.configurations;
                    this.saveState();
                    this.notify();
                }
            }
        } catch (e) {}

        return { success: true, configurations: freshDefaults, log: logEntry };
    },

    getAuditLogs() {
        return this.state.configurationAuditLogs || [];
    },

    async getPasswordResetRequests() {
        try {
            const res = await fetch('/api/auth/password-reset-requests');
            if (res.ok) {
                const data = await res.json();
                if (data && data.requests) {
                    this.state.passwordResetRequests = data.requests;
                    this.saveState();
                    this.notify();
                    return data.requests;
                }
            }
        } catch (e) {
            console.warn('[Store] Offline or error fetching password reset requests, using local state:', e);
        }
        return this.state.passwordResetRequests || [];
    },

    async createPasswordResetRequest(identifier, reason = '') {
        const ident = (identifier || '').trim();
        if (!ident) return { success: false, message: 'Please provide your Username, Employee ID, or Phone.' };

        try {
            const res = await fetch('/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ identifier: ident, reason })
            });
            const data = await res.json();
            if (data.success && data.request) {
                if (!this.state.passwordResetRequests) this.state.passwordResetRequests = [];
                const existingIdx = this.state.passwordResetRequests.findIndex(r => r.id === data.request.id);
                if (existingIdx >= 0) {
                    this.state.passwordResetRequests[existingIdx] = data.request;
                } else {
                    this.state.passwordResetRequests.unshift(data.request);
                }
                this.saveState();
                this.notify();
            }
            return data;
        } catch (e) {
            console.warn('[Store] Network request failed, generating local reset request:', e);
            // Standalone fallback: find matching staff locally
            const staffList = this.state.staff || [];
            const emp = staffList.find(s => {
                const sId = (s.id || '').toLowerCase();
                const sName = (s.name || '').toLowerCase();
                const sPhone = (s.phone || '').replace(/\D/g, '');
                const clean = ident.toLowerCase().replace(/\D/g, '');
                return sId === ident.toLowerCase() || sName.includes(ident.toLowerCase()) || (clean.length >= 7 && sPhone.includes(clean));
            }) || {
                id: 'EMP-REQ',
                name: ident,
                role: 'Staff Member',
                phone: '+91 9846 223 344'
            };

            const localReq = {
                id: 'PWR-' + Date.now(),
                userId: emp.id,
                username: emp.username || emp.id,
                name: emp.name,
                role: emp.role || 'Staff Member',
                phone: emp.phone || '+91 9846 223 344',
                status: 'pending', // Strictly pending Admin Authorization
                requestedAt: new Date().toISOString(),
                resetToken: 'rst_local_' + Math.random().toString(36).substring(2, 10),
                reason: reason || 'Forgot password'
            };

            if (!this.state.passwordResetRequests) this.state.passwordResetRequests = [];
            this.state.passwordResetRequests.unshift(localReq);
            this.saveState();
            this.notify();

            return {
                success: true,
                message: 'Password reset request successfully routed to System Admin for review. In accordance with enterprise security protocol, no OTP or direct link has been issued.',
                request: localReq
            };
        }
    },

    async approvePasswordResetRequest(requestId, adminName = 'Shamsudheen V.K.', adminId = 'SB-9901') {
        try {
            const res = await fetch('/api/auth/approve-password-reset', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ requestId, adminName, adminId })
            });
            const data = await res.json();
            if (data.success && data.request) {
                const list = this.state.passwordResetRequests || [];
                const idx = list.findIndex(r => r.id === requestId);
                if (idx >= 0) {
                    list[idx] = data.request;
                }
                this.saveState();
                this.notify();
            }
            return data;
        } catch (e) {
            console.warn('[Store] Server offline, approving reset request locally:', e);
            const list = this.state.passwordResetRequests || [];
            const reqItem = list.find(r => r.id === requestId);
            if (!reqItem) return { success: false, message: 'Request not found.' };

            reqItem.status = 'approved';
            reqItem.approvedBy = `${adminName} (${adminId})`;
            reqItem.approvedAt = new Date().toISOString();
            reqItem.approvalMessage = 'Permission Accepted';

            const origin = window.location.origin || 'http://localhost:3000';
            const resetLink = `${origin}/#reset-password?token=${reqItem.resetToken}&user=${encodeURIComponent(reqItem.username || reqItem.userId)}`;
            const cleanPhone = (reqItem.phone || '+919846223344').replace(/\D/g, '');
            const targetPhone = cleanPhone.startsWith('91') ? cleanPhone : ('91' + cleanPhone);

            const waMsg = `🔐 *StyloBuild ERP — Password Reset Approved*\n\n` +
                `Hello *${reqItem.name}*,\n` +
                `Your password reset request has been validated and *APPROVED* by System Administrator *${adminName}*.\n\n` +
                `Click the secure link below to set your new password:\n` +
                `🔗 ${resetLink}\n\n` +
                `_Note: Single-use link authorized by Management. Valid for 24 hours._`;

            const waUrl = `https://api.whatsapp.com/send?phone=${targetPhone}&text=${encodeURIComponent(waMsg)}`;
            reqItem.whatsappUrl = waUrl;
            reqItem.whatsappMessage = waMsg;
            reqItem.resetLink = resetLink;

            this.saveState();
            this.notify();

            return {
                success: true,
                confirmationMessage: 'Permission Accepted',
                message: 'Request Approved. WhatsApp Reset Link prepared.',
                request: reqItem,
                whatsappUrl: waUrl,
                whatsappPhone: targetPhone,
                whatsappMessage: waMsg,
                resetLink: resetLink
            };
        }
    },

    async rejectPasswordResetRequest(requestId, reason = 'Administrative verification failed') {
        try {
            const res = await fetch('/api/auth/reject-password-reset', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ requestId, reason })
            });
            const data = await res.json();
            if (data.success) {
                const list = this.state.passwordResetRequests || [];
                const idx = list.findIndex(r => r.id === requestId);
                if (idx >= 0) list[idx].status = 'rejected';
                this.saveState();
                this.notify();
            }
            return data;
        } catch (e) {
            const list = this.state.passwordResetRequests || [];
            const reqItem = list.find(r => r.id === requestId);
            if (reqItem) {
                reqItem.status = 'rejected';
                reqItem.rejectionReason = reason;
                this.saveState();
                this.notify();
            }
            return { success: true, message: 'Request rejected locally.' };
        }
    },

    async completePasswordReset(token, newPassword) {
        try {
            const res = await fetch('/api/auth/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, newPassword })
            });
            const data = await res.json();
            if (data.success) {
                const list = this.state.passwordResetRequests || [];
                const reqItem = list.find(r => r.resetToken === token);
                if (reqItem) {
                    reqItem.isUsed = true;
                    reqItem.usedAt = new Date().toISOString();
                }
                this.saveState();
                this.notify();
            }
            return data;
        } catch (e) {
            const list = this.state.passwordResetRequests || [];
            const reqItem = list.find(r => r.resetToken === token);
            if (reqItem && reqItem.status === 'approved' && !reqItem.isUsed) {
                reqItem.isUsed = true;
                reqItem.usedAt = new Date().toISOString();
                this.saveState();
                this.notify();
                return { success: true, message: 'Password reset successfully!' };
            }
            return { success: false, message: 'Invalid or already used token.' };
        }
    },

    async getWarrantyTemplates() {
        if (this.state.warrantyTemplates && this.state.warrantyTemplates.templates) {
            return this.state.warrantyTemplates;
        }
        try {
            const res = await fetch('/api/warranty/templates');
            if (res.ok) {
                const data = await res.json();
                if (data && data.templates) {
                    this.state.warrantyTemplates = data;
                    this.saveState();
                    this.notify();
                    return data;
                }
            }
        } catch (e) {
            console.warn('[Store] Offline or error fetching warranty templates:', e);
        }
        return this.state.warrantyTemplates || { activeTemplateId: 'template-1', templates: [] };
    },

    async saveWarrantyTemplates(data) {
        this.state.warrantyTemplates = data;
        this.saveState();
        this.notify();
        try {
            await fetch('/api/warranty/templates', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
        } catch (e) {
            console.warn('[Store] Error saving warranty templates to server:', e);
        }
        return { success: true };
    },

    getActiveWarrantyTemplate() {
        const wt = this.state.warrantyTemplates;
        if (!wt || !wt.templates || wt.templates.length === 0) return null;
        return wt.templates.find(t => t.id === wt.activeTemplateId) || wt.templates[0];
    },

    navigate(view) {
        this.state.currentView = view;
        this.notify();
    },

    getModuleRecordCounts() {
        const s = this.state || {};
        const totalMaterials = s.materialCatalog?.length || 0;
        const totalOrders = (s.orders?.length || 0) + (s.productionOrders?.length || 0);
        const totalCredit = (s.creditNotes?.length || 0) + (s.salesReturns?.length || 0);
        const totalDebit = (s.debitNotes?.length || 0) + (s.purchaseReturns?.length || 0);
        const nonAdminStaff = (s.staff || []).filter(e => e.id !== 'SB-9901' && !e.isSuperAdmin && e.roleCode !== 'admin').length;

        return {
            dashboard: {
                count: (s.notifications?.length || 0) + (s.recentActivities?.length || 0),
                label: `${s.notifications?.length || 0} Alerts, ${s.recentActivities?.length || 0} Activities`
            },
            customers_leads: {
                count: (s.customers?.length || 0) + (s.leads?.length || 0),
                label: `${s.customers?.length || 0} Customers, ${s.leads?.length || 0} Leads`
            },
            calculations_materials: {
                count: (s.savedCalculations?.length || 0) + totalMaterials,
                label: `${s.savedCalculations?.length || 0} Saved Quotes, ${totalMaterials} Materials`
            },
            quotations_orders: {
                count: (s.quotations?.length || 0) + totalOrders,
                label: `${s.quotations?.length || 0} Quotations, ${totalOrders} Orders`
            },
            sales_credit_notes: {
                count: (s.sales?.length || 0) + totalCredit,
                label: `${s.sales?.length || 0} Invoices, ${totalCredit} Credit Notes`
            },
            purchases_debit_notes_payments: {
                count: (s.purchases?.length || 0) + totalDebit + (s.payments?.length || 0),
                label: `${s.purchases?.length || 0} Purchases, ${totalDebit} Debits, ${s.payments?.length || 0} Payments`
            },
            inventory_production: {
                count: (s.inventory?.length || 0) + (s.productionOrders?.length || 0),
                label: `${s.inventory?.length || 0} Stock Items, ${s.productionOrders?.length || 0} Batches`
            },
            site_visits_services: {
                count: (s.siteVisits?.length || 0) + (s.services?.length || 0),
                label: `${s.siteVisits?.length || 0} Site Visits, ${s.services?.length || 0} Services`
            },
            hr_team: {
                count: nonAdminStaff,
                label: `${nonAdminStaff} Staff Members (Super Admin Protected)`
            },
            statements: {
                count: (s.customerLedger?.length || 0) + (s.financialStatements?.length || 0),
                label: `${s.customerLedger?.length || 0} Ledger Entries`
            }
        };
    },

    async clearModuleData(moduleKey) {
        const s = this.state;

        const doClear = (key) => {
            switch(key) {
                case 'dashboard':
                    s.notifications = [];
                    s.recentActivities = [];
                    s.deliveryPins = [];
                    s.deliveryOrders = [];
                    try {
                        localStorage.removeItem('winpro_dashboard_stats');
                        localStorage.removeItem('dashboard_map_placement');
                    } catch(e){}
                    break;
                case 'customers_leads':
                    s.customers = [];
                    s.leads = [];
                    try {
                        localStorage.removeItem('winpro_customers');
                        localStorage.removeItem('winpro_leads');
                    } catch(e){}
                    break;
                case 'calculations_materials':
                    s.savedCalculations = [];
                    s.currentQuoteDraft = null;
                    s.currentQuoteItems = [];
                    s.materialCatalog = [];
                    s.fabricationRates = {
                        profileKgRate: 0,
                        unitWeightRatioKgPerMeter: 0,
                        pipeMeterRate: 0,
                        grillPitchMm: 0,
                        holePunchRate: 0,
                        paintBaselineCost: 0,
                        paintBaselineAreaSqM: 0,
                        unitHingeRate: 0,
                        labourTiers: {
                            baseAssembly: 0,
                            shutterFabrication: 0,
                            partitionCharge: 0,
                            cuttingHandlingSurcharge: 0
                        }
                    };
                    s.rateCalc = {
                        grid: { cols: 1, unit: 'cm', totalW: 50, totalH: 140, paneWidths: [50], panePartitions: [0], partitionPos: ['top'], activePaneIndex: 0 },
                        materials: { frame: 'none', pipe: 'none', panel: 'none', hinge: 'none', paint: 'none', hook: 'none', lock: 'none' },
                        params: { laborCharge: 0, profitMarginPercent: 0, frameWeightPerFt: 0, frameRatePerKg: 0, hingeCost: 0, panelRate: 0, partitionRate: 0 },
                        includePanel: false,
                        paintComplexity: 'standard'
                    };
                    try {
                        localStorage.removeItem('winpro_saved_calculations');
                        localStorage.removeItem('winpro_quote_draft');
                        localStorage.removeItem('winpro_material_catalog');
                    } catch(e){}
                    break;
                case 'quotations_orders':
                    s.quotations = [];
                    s.orders = [];
                    s.productionOrders = [];
                    s.currentQuoteDraft = null;
                    try {
                        localStorage.removeItem('winpro_quotations');
                        localStorage.removeItem('winpro_orders');
                        localStorage.removeItem('winpro_production_orders');
                        localStorage.removeItem('gl_erp_quotes');
                    } catch(e){}
                    break;
                case 'sales_credit_notes':
                    s.sales = [];
                    s.creditNotes = [];
                    s.salesReturns = [];
                    try {
                        localStorage.removeItem('winpro_sales');
                        localStorage.removeItem('winpro_credit_notes');
                        localStorage.removeItem('winpro_sales_returns');
                        localStorage.removeItem('gl_erp_sales');
                    } catch(e){}
                    break;
                case 'purchases_debit_notes_payments':
                    s.purchases = [];
                    s.debitNotes = [];
                    s.purchaseReturns = [];
                    s.payments = [];
                    try {
                        localStorage.removeItem('winpro_purchases');
                        localStorage.removeItem('winpro_debit_notes');
                        localStorage.removeItem('winpro_purchase_returns');
                        localStorage.removeItem('winpro_payments');
                    } catch(e){}
                    break;
                case 'inventory_production':
                    s.inventory = [];
                    s.stockTransactions = [];
                    s.finishedGoods = [];
                    s.productionOrders = [];
                    try {
                        localStorage.removeItem('winpro_inventory');
                        localStorage.removeItem('winpro_stock_transactions');
                    } catch(e){}
                    break;
                case 'site_visits_services':
                    s.siteVisits = [];
                    s.services = [];
                    try {
                        localStorage.removeItem('winpro_site_visits');
                        localStorage.removeItem('winpro_services');
                    } catch(e){}
                    break;
                case 'hr_team':
                    const superAdmin = (s.staff || []).find(e => e.id === 'SB-9901' || e.isSuperAdmin || e.roleCode === 'admin');
                    s.staff = superAdmin ? [superAdmin] : [{
                        id: 'SB-9901',
                        name: (typeof localStorage !== 'undefined' && localStorage.getItem('sb_user_name')) || 'Shamsudheen V.K.',
                        phone: (typeof localStorage !== 'undefined' && localStorage.getItem('sb_user_phone')) || '+91 9846 123 456',
                        email: 'admin@stellobuild.com',
                        role: 'Super Administrator',
                        roleCode: 'admin',
                        department: 'Executive Management',
                        isSuperAdmin: true,
                        status: 'Active'
                    }];
                    s.passwordResetRequests = [];
                    s.attendance = [];
                    s.payroll = [];
                    try {
                        localStorage.removeItem('winpro_staff');
                    } catch(e){}
                    break;
                case 'statements':
                    s.customerLedger = [];
                    s.vendorLedger = [];
                    s.financialStatements = [];
                    s.reportsData = [];
                    break;
            }
        };

        if (moduleKey === 'all') {
            ['dashboard', 'customers_leads', 'calculations_materials', 'quotations_orders', 
             'sales_credit_notes', 'purchases_debit_notes_payments', 'inventory_production', 
             'site_visits_services', 'hr_team', 'statements'].forEach(k => doClear(k));
        } else {
            doClear(moduleKey);
        }

        this.saveState();
        if (typeof this.notify === 'function') this.notify();

        // Backend server API sync
        try {
            await fetch('/api/data-reset', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ module: moduleKey })
            });
        } catch(e) {
            console.warn('[Store] Offline or server sync skipped for data reset:', e);
        }

        return { success: true };
    }};

// Initialize persistence on load
Store.initPersistence();

// Expose globally for debugging and Action handlers
if (typeof window !== 'undefined') {
    window.Store = Store;
}
