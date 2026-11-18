-- ============================================================================
-- STELLO BUILD BMS - ENTERPRISE LEADS & META ADS CRM SCHEMA
-- Database Compatibility: PostgreSQL 14+ / MySQL 8.0+ / SQLite 3
-- ============================================================================

-- 1. Main Leads Table
CREATE TABLE erp_leads (
    lead_id VARCHAR(50) PRIMARY KEY,
    lead_code VARCHAR(30) UNIQUE NOT NULL,
    customer_name VARCHAR(150) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    email VARCHAR(150),
    site_address TEXT,
    city VARCHAR(100) DEFAULT 'Kozhikode',
    expected_timeline VARCHAR(100),
    estimated_budget DECIMAL(12, 2) DEFAULT 0.00,
    source VARCHAR(50) NOT NULL DEFAULT 'Meta Ads',
    status VARCHAR(50) NOT NULL DEFAULT 'New Lead',
    assigned_to VARCHAR(100) DEFAULT 'Rohit Sharma (Sales)',
    notes TEXT,
    meta_leadgen_id VARCHAR(100),
    meta_form_id VARCHAR(100),
    meta_ad_id VARCHAR(100),
    meta_campaign_name VARCHAR(150),
    converted_quote_id VARCHAR(50),
    lost_reason VARCHAR(200),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Products / Requirements Checklist
CREATE TABLE erp_lead_products (
    id VARCHAR(64) PRIMARY KEY,
    lead_id VARCHAR(50) NOT NULL REFERENCES erp_leads(lead_id) ON DELETE CASCADE,
    product_name VARCHAR(150) NOT NULL,
    category VARCHAR(50) DEFAULT 'Fabrication',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Lead File Attachments (Floor plans, sketches, photos)
CREATE TABLE erp_lead_attachments (
    attachment_id VARCHAR(64) PRIMARY KEY,
    lead_id VARCHAR(50) NOT NULL REFERENCES erp_leads(lead_id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    file_type VARCHAR(50) NOT NULL,
    file_size_bytes BIGINT NOT NULL,
    file_size_formatted VARCHAR(30),
    file_url TEXT,
    uploaded_by VARCHAR(100) DEFAULT 'Sales Team',
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Lead Activity & Audit History
CREATE TABLE erp_lead_activities (
    activity_id VARCHAR(64) PRIMARY KEY,
    lead_id VARCHAR(50) NOT NULL REFERENCES erp_leads(lead_id) ON DELETE CASCADE,
    action_type VARCHAR(50) NOT NULL,
    from_status VARCHAR(50),
    to_status VARCHAR(50),
    notes TEXT,
    performed_by VARCHAR(100) NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Meta (Facebook & Instagram) Lead Ads Webhook Configuration
CREATE TABLE erp_meta_webhook_config (
    config_id VARCHAR(50) PRIMARY KEY DEFAULT 'meta_config_default',
    page_id VARCHAR(100) NOT NULL,
    form_id VARCHAR(100),
    verify_token VARCHAR(200) NOT NULL,
    access_token TEXT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    auto_notify_sales BOOLEAN DEFAULT TRUE,
    webhook_url TEXT,
    last_synced_at TIMESTAMP,
    total_leads_captured INT DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Initial Meta Config
INSERT INTO erp_meta_webhook_config (config_id, page_id, form_id, verify_token, access_token, is_active, webhook_url, total_leads_captured)
VALUES (
    'meta_config_default',
    '108429188410294',
    '892340192841029',
    'stello_meta_verify_token_2026',
    'EAAGNO4...Meta_Permanent_System_Page_Access_Token...',
    TRUE,
    'https://erp.stellobuild.com/api/webhooks/meta',
    18
);

-- Seed Initial Realistic Fabrication Leads
INSERT INTO erp_leads (lead_id, lead_code, customer_name, phone, email, site_address, city, expected_timeline, estimated_budget, source, status, assigned_to, notes)
VALUES 
(
    'LEAD-2026-001',
    'LD-1001',
    'Dr. Faizal Rahman',
    '+91 9847 112 233',
    'faizal.rahman@gmail.com',
    'Villa 14, Hilltop Enclave, Wayanad Road',
    'Kozhikode',
    'Immediate (1-2 Weeks)',
    350000.00,
    'Meta Ads',
    'New Lead',
    'Rohit Sharma (Sales)',
    'Inquired through Instagram Lead Ad for soundproof double-glazed casement windows and patio French doors.'
),
(
    'LEAD-2026-002',
    'LD-1002',
    'Skyline Developers & Builders',
    '+91 9447 556 677',
    'procurement@skylinekerala.com',
    'Skyline Heights Tower B, Kakkanad Bypass',
    'Kochi',
    'Within 1 Month',
    1250000.00,
    'Website',
    'Contacted',
    'Rohit Sharma (Sales)',
    'Bulk requirement for 48 balcony sliding windows and toughened glass balustrades. Telecon completed; site visit pending.'
),
(
    'LEAD-2026-003',
    'LD-1003',
    'Anjali Menon',
    '+91 9895 334 455',
    'anjali.interiors@outlook.com',
    'Menon Nilayam, Beach Road',
    'Malappuram',
    'Immediate (1-3 Days)',
    180000.00,
    'Direct Walk-in',
    'Qualified',
    'Rohit Sharma (Sales)',
    'Verified structural steel frame openings. Client visited Calicut showroom and approved 5x3 MS box frame profile sample.'
),
(
    'LEAD-2026-004',
    'LD-1004',
    'Arun Kumar',
    '+91 9846 112 233',
    'arun.kumar@gmail.com',
    'Thamarassery, Calicut',
    'Kozhikode',
    'Completed',
    45000.00,
    'Referral',
    'Converted',
    'Rohit Sharma (Sales)',
    'Successfully converted to Quotation Q-2025-001 and confirmed production order ORD-4390.'
);
