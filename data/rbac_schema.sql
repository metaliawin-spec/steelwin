-- ============================================================================
-- STELLO BUILD BMS — ENTERPRISE ROLE-BASED ACCESS CONTROL (RBAC) SCHEMA
-- PostgreSQL / MySQL / SQLite Compatible DDL Specification
-- Version: 3.0.0
-- ============================================================================

-- 1. ROLES DEFINITION TABLE
CREATE TABLE IF NOT EXISTS erp_roles (
    role_id VARCHAR(50) PRIMARY KEY,
    role_code VARCHAR(50) UNIQUE NOT NULL,      -- 'admin', 'accounts', 'sales', 'production', 'custom'
    role_name VARCHAR(100) NOT NULL,            -- e.g. 'Super Administrator', 'Accounts Executive', etc.
    department VARCHAR(100) NOT NULL,           -- 'Executive Management', 'Finance & Accounts', 'Sales & CRM', 'Operations & Fabrication'
    description TEXT,
    hierarchy_level INT DEFAULT 1,              -- 1 (Master Admin), 2 (Manager/Accounts), 3 (Sales/Supervisor), 4 (Staff/Production)
    is_system_role BOOLEAN DEFAULT TRUE,        -- System roles cannot be deleted
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. ERP MODULES DIRECTORY
CREATE TABLE IF NOT EXISTS erp_modules (
    module_id VARCHAR(50) PRIMARY KEY,          -- 'dashboard', 'quotations', 'bom', 'stock_manager', 'production', 'payments', etc.
    module_name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,              -- 'Core', 'Commercial', 'Operations', 'Finance', 'System'
    icon VARCHAR(50) NOT NULL,
    route_path VARCHAR(100) NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE
);

-- 3. ROLE-LEVEL GRANULAR PERMISSIONS MATRIX (CRUD + Visibility)
CREATE TABLE IF NOT EXISTS erp_role_permissions (
    permission_id VARCHAR(64) PRIMARY KEY,      -- Format: ROLE_ID + ':' + MODULE_ID
    role_id VARCHAR(50) NOT NULL,
    module_id VARCHAR(50) NOT NULL,
    can_view BOOLEAN DEFAULT FALSE,             -- Visibility in navigation & dashboard
    can_create BOOLEAN DEFAULT FALSE,           -- Permission to insert/create records
    can_read BOOLEAN DEFAULT FALSE,             -- Permission to view detail records
    can_update BOOLEAN DEFAULT FALSE,           -- Permission to edit records
    can_delete BOOLEAN DEFAULT FALSE,           -- Permission to delete records
    data_scope VARCHAR(50) DEFAULT 'own',       -- 'all' (company-wide), 'department', 'own' (assigned only)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES erp_roles(role_id) ON DELETE CASCADE,
    FOREIGN KEY (module_id) REFERENCES erp_modules(module_id) ON DELETE CASCADE,
    CONSTRAINT uq_role_module UNIQUE (role_id, module_id)
);

-- 4. USERS AND CREDENTIALS
CREATE TABLE IF NOT EXISTS erp_users (
    user_id VARCHAR(50) PRIMARY KEY,            -- e.g. 'SB-9901', 'EMP-101'
    role_id VARCHAR(50) NOT NULL,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(50),
    avatar_url VARCHAR(255),
    department VARCHAR(100),
    status VARCHAR(20) DEFAULT 'Active',        -- 'Active', 'Suspended', 'On Leave'
    password_hash VARCHAR(255) NOT NULL,
    shift_hours DECIMAL(4, 2) DEFAULT 8.0,
    reporting_time VARCHAR(20) DEFAULT '08:30 AM',
    overtime_rate DECIMAL(10, 2) DEFAULT 150.0,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES erp_roles(role_id)
);

-- 5. USER-SPECIFIC GRANULAR OVERRIDES (Custom Privileges Per Staff Member)
CREATE TABLE IF NOT EXISTS erp_user_permission_overrides (
    override_id VARCHAR(64) PRIMARY KEY,        -- Format: USER_ID + ':' + MODULE_ID
    user_id VARCHAR(50) NOT NULL,
    module_id VARCHAR(50) NOT NULL,
    can_view BOOLEAN,                           -- NULL inherits role permission; TRUE/FALSE overrides
    can_create BOOLEAN,
    can_read BOOLEAN,
    can_update BOOLEAN,
    can_delete BOOLEAN,
    data_scope VARCHAR(50),
    granted_by VARCHAR(50),                     -- Admin user ID who authorized override
    reason TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES erp_users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (module_id) REFERENCES erp_modules(module_id) ON DELETE CASCADE,
    CONSTRAINT uq_user_module UNIQUE (user_id, module_id)
);

-- 6. SECURITY & PERMISSION AUDIT TRAIL
CREATE TABLE IF NOT EXISTS erp_rbac_audit_logs (
    log_id VARCHAR(64) PRIMARY KEY,
    admin_id VARCHAR(50) NOT NULL,
    admin_name VARCHAR(150) NOT NULL,
    action_type VARCHAR(50) NOT NULL,           -- 'ROLE_PERM_UPDATE', 'USER_OVERRIDE_SET', 'ROLE_ASSIGN'
    target_role VARCHAR(50),
    target_user VARCHAR(50),
    module_id VARCHAR(50),
    changes_json TEXT NOT NULL,                 -- Old vs new CRUD state
    ip_address VARCHAR(50),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- SEED DATA: CORE ROLES
-- ============================================================================
INSERT INTO erp_roles (role_id, role_code, role_name, department, description, hierarchy_level, is_system_role) VALUES
('ROLE-ADMIN', 'admin', 'Super Administrator', 'Executive Management', 'Unrestricted administrative visibility, system configurations, master analytics, financial audit, and role delegation.', 1, TRUE),
('ROLE-ACCOUNTS', 'accounts', 'Accounts Executive', 'Finance & Billing', 'Financial & billing governance: payments, receivables, payables, purchase bills, cash flow, tax/GST ledger.', 2, TRUE),
('ROLE-SALES', 'sales', 'Sales Executive', 'Sales & CRM', 'Sales pipeline governance: leads, assigned site visits, quotations, conversion analytics, order tracking.', 3, TRUE),
('ROLE-PROD', 'production', 'Production & Staff Lead', 'Operations & Fabrication', 'Workshop fabrication governance: cutting lists, assembly stages, machine job cards, delivery timelines, self-attendance.', 4, TRUE)
ON CONFLICT (role_id) DO NOTHING;

-- SEED DATA: ERP MODULES
INSERT INTO erp_modules (module_id, module_name, category, icon, route_path, description) VALUES
('dashboard', 'Dashboard', 'Core', 'layout-dashboard', 'dashboard', 'Role-specific business KPIs, widgets, and live metrics'),
('customers', 'Customers', 'Commercial', 'user-check', 'customers', 'Client master directory, GST details, and contact profiles'),
('calculation', 'Calculation & Designer', 'Operations', 'calculator', 'Window/door dimension calculators and cutting algorithms'),
('quotations', 'Quotations', 'Commercial', 'file-text', 'Formal estimates, price proposals, and PDF generators'),
('bom', 'Bill of Materials (BOM)', 'Operations', 'layers', 'Consolidated material aggregation & product-wise cut-lists'),
('leads', 'Leads & CRM', 'Commercial', 'users', 'leads', 'Client inquiry tracking, lead status, and follow-ups'),
('site_visit', 'Site Visit', 'Operations', 'map-pin', 'site_visit', 'Site inspections, aperture measurements, and technician logs'),
('service_visit', 'Service Visit', 'Operations', 'wrench', 'service_visit', 'Customer service tickets, maintenance, and warranty repairs'),
('sales', 'Sales & Invoices', 'Finance', 'shopping-cart', 'sales', 'Tax invoices, delivery notes, and billing history'),
('purchase', 'Purchase & Expense', 'Finance', 'shopping-bag', 'purchase', 'Vendor procurement, purchase bills, and raw material expenses'),
('payments', 'Payments', 'Finance', 'credit-card', 'payments', 'Cash flow, received client payments, and pending dues'),
('stock_manager', 'Inventory', 'Operations', 'package', 'stock_manager', 'Raw materials, stock valuations, and inventory alerts'),
('production', 'Production', 'Operations', 'hammer', 'production', 'Fabrication order pipelines, job cards, and stage tracking'),
('hr', 'HR & Team', 'Operations', 'users', 'hr', 'Team directory, biometric attendance, overtime, and shift records'),
('reports', 'Statements & Reports', 'Finance', 'bar-chart-2', 'reports', 'Financial P&L statements, order summaries, and audit exports'),
('settings', 'Settings', 'System', 'settings', 'settings', 'Company profile, calculation formulas, and theme aesthetics'),
('accounts_config', 'Accounts Config', 'System', 'sliders', 'accounts_config', 'Master module configurations and factory reset controls')
ON CONFLICT (module_id) DO NOTHING;
