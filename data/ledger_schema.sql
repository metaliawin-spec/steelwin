-- ============================================================================
-- STYLOBUILD ERP - FINANCIAL LEDGER & ADVANCE ADJUSTMENT SCHEMA
-- Module: Sales, Customer Ledger, Advance Wallets & Sales Returns
-- Standard: Double-Entry Bookkeeping & Indian GST Accounting Standard
-- ============================================================================

-- 1. Chart of Accounts Core
CREATE TABLE IF NOT EXISTS chart_of_accounts (
    account_code VARCHAR(20) PRIMARY KEY,
    account_name VARCHAR(100) NOT NULL,
    account_type VARCHAR(30) NOT NULL CHECK (account_type IN ('ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE')),
    parent_code VARCHAR(20) REFERENCES chart_of_accounts(account_code),
    is_reconciliation BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Baseline Accounts
INSERT INTO chart_of_accounts (account_code, account_name, account_type) VALUES
('1100', 'Cash in Hand', 'ASSET'),
('1110', 'HDFC Operating Bank Account', 'ASSET'),
('1120', 'State Bank of India Account', 'ASSET'),
('1200', 'Accounts Receivable (Trade Debtors)', 'ASSET'),
('2100', 'Customer Advance Wallet Pool (Prepaid Liability)', 'LIABILITY'),
('2200', 'Accounts Payable (Trade Creditors)', 'LIABILITY'),
('2310', 'Output CGST Payable (9%)', 'LIABILITY'),
('2320', 'Output SGST Payable (9%)', 'LIABILITY'),
('4100', 'Sales Revenue - Architectural Windows & Doors', 'REVENUE'),
('4200', 'Sales Returns & Allowances (Contra-Revenue)', 'REVENUE')
ON CONFLICT (account_code) DO NOTHING;

-- 2. Customer Advance Wallet / Unallocated Ledger Pool
CREATE TABLE IF NOT EXISTS customer_advance_wallets (
    wallet_id VARCHAR(50) PRIMARY KEY,
    customer_id VARCHAR(50) NOT NULL,
    customer_name VARCHAR(150) NOT NULL,
    total_advance_deposited NUMERIC(15,2) DEFAULT 0.00 CHECK (total_advance_deposited >= 0),
    total_advance_utilized NUMERIC(15,2) DEFAULT 0.00 CHECK (total_advance_utilized >= 0),
    available_advance_balance NUMERIC(15,2) GENERATED ALWAYS AS (total_advance_deposited - total_advance_utilized) STORED,
    currency VARCHAR(5) DEFAULT 'INR',
    last_reconciled_at TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Sales Invoices Master
CREATE TABLE IF NOT EXISTS sales_invoices (
    invoice_id VARCHAR(50) PRIMARY KEY,
    customer_id VARCHAR(50) NOT NULL,
    customer_name VARCHAR(150) NOT NULL,
    customer_address TEXT,
    customer_mobile VARCHAR(20),
    invoice_date DATE NOT NULL,
    due_date DATE NOT NULL,
    
    -- Monetary Summary
    gross_items_total NUMERIC(15,2) NOT NULL DEFAULT 0.00,
    consolidated_discount_amount NUMERIC(15,2) DEFAULT 0.00,
    subtotal_taxable_base NUMERIC(15,2) NOT NULL DEFAULT 0.00,
    cgst_amount NUMERIC(15,2) NOT NULL DEFAULT 0.00,
    sgst_amount NUMERIC(15,2) NOT NULL DEFAULT 0.00,
    total_gst_amount NUMERIC(15,2) NOT NULL DEFAULT 0.00,
    grand_invoice_total NUMERIC(15,2) NOT NULL DEFAULT 0.00,
    
    -- Advance Adjustment & Balance Due
    advance_applied NUMERIC(15,2) DEFAULT 0.00 CHECK (advance_applied >= 0),
    residual_wallet_balance NUMERIC(15,2) DEFAULT 0.00 CHECK (residual_wallet_balance >= 0),
    net_balance_due NUMERIC(15,2) NOT NULL DEFAULT 0.00,
    
    -- Settlement & Routing
    payment_mode VARCHAR(30) NOT NULL CHECK (payment_mode IN ('CREDIT', 'CASH', 'BANK_TRANSFER', 'CHEQUE', 'ONLINE')),
    is_routed_to_ar BOOLEAN DEFAULT FALSE,
    payment_status VARCHAR(30) NOT NULL CHECK (payment_status IN ('PAID', 'PARTIALLY_PAID', 'CREDIT_OUTSTANDING', 'OVERDUE')),
    
    notes TEXT,
    created_by VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Customer Ledger & Double-Entry Journal
CREATE TABLE IF NOT EXISTS customer_ledger_entries (
    entry_id VARCHAR(50) PRIMARY KEY,
    transaction_date DATE NOT NULL,
    customer_id VARCHAR(50) NOT NULL,
    customer_name VARCHAR(150) NOT NULL,
    voucher_type VARCHAR(30) NOT NULL CHECK (voucher_type IN ('INVOICE_BILLING', 'ADVANCE_RECEIPT', 'ADVANCE_ADJUSTMENT', 'SALES_RETURN', 'CREDIT_NOTE', 'PAYMENT_SETTLEMENT')),
    voucher_reference VARCHAR(50) NOT NULL,
    debit_amount NUMERIC(15,2) DEFAULT 0.00,   -- Increases Accounts Receivable / Customer Debt
    credit_amount NUMERIC(15,2) DEFAULT 0.00,  -- Decreases Customer Debt or Records Advance
    running_outstanding_balance NUMERIC(15,2) NOT NULL,
    payment_mode VARCHAR(30),
    particulars TEXT NOT NULL,
    recorded_by VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Dedicated Sales Returns & Restocking
CREATE TABLE IF NOT EXISTS sales_returns (
    return_id VARCHAR(50) PRIMARY KEY,
    invoice_reference VARCHAR(50) NOT NULL,
    customer_id VARCHAR(50) NOT NULL,
    customer_name VARCHAR(150) NOT NULL,
    return_date DATE NOT NULL,
    reason VARCHAR(100) NOT NULL CHECK (reason IN ('Defective Finish', 'Wrong Dimension', 'Client Scope Modification', 'Damaged in Transit', 'Other')),
    status VARCHAR(30) NOT NULL DEFAULT 'Approved' CHECK (status IN ('Pending', 'Approved', 'Restocked', 'Rejected')),
    
    -- Financial Impact
    return_subtotal NUMERIC(15,2) NOT NULL DEFAULT 0.00,
    tax_adjustment NUMERIC(15,2) NOT NULL DEFAULT 0.00,
    total_credit_amount NUMERIC(15,2) NOT NULL DEFAULT 0.00,
    credit_destination VARCHAR(30) NOT NULL DEFAULT 'CUSTOMER_ADVANCE_WALLET' CHECK (credit_destination IN ('CUSTOMER_ADVANCE_WALLET', 'BANK_REFUND', 'AR_OFFSET')),
    
    -- Stock Recovery
    items_json JSONB NOT NULL,
    restock_to_inventory BOOLEAN DEFAULT TRUE,
    
    approved_by VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Credit Notes Generated from Sales Returns
CREATE TABLE IF NOT EXISTS credit_notes (
    credit_note_id VARCHAR(50) PRIMARY KEY,
    return_id VARCHAR(50) NOT NULL REFERENCES sales_returns(return_id),
    customer_id VARCHAR(50) NOT NULL,
    customer_name VARCHAR(150) NOT NULL,
    issue_date DATE NOT NULL,
    credit_amount NUMERIC(15,2) NOT NULL,
    allocated_to_advance_pool NUMERIC(15,2) DEFAULT 0.00,
    is_redeemed BOOLEAN DEFAULT FALSE,
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- AUDIT & REPORTING VIEWS
-- ============================================================================

-- View: Unallocated Customer Advance Pools
CREATE OR REPLACE VIEW vw_unallocated_advance_pools AS
SELECT 
    w.customer_id,
    w.customer_name,
    w.total_advance_deposited,
    w.total_advance_utilized,
    w.available_advance_balance,
    COALESCE(c.outstanding_balance, 0.00) AS accounts_receivable_due,
    (w.available_advance_balance - COALESCE(c.outstanding_balance, 0.00)) AS net_customer_equity
FROM customer_advance_wallets w
LEFT JOIN (
    SELECT customer_id, SUM(debit_amount - credit_amount) AS outstanding_balance
    FROM customer_ledger_entries
    GROUP BY customer_id
) c ON w.customer_id = c.customer_id
WHERE w.available_advance_balance > 0;

-- View: Sales Return & Credit Note Settlement Register
CREATE OR REPLACE VIEW vw_sales_returns_register AS
SELECT 
    sr.return_id,
    sr.return_date,
    sr.customer_name,
    sr.invoice_reference,
    sr.reason,
    sr.total_credit_amount,
    sr.credit_destination,
    cn.credit_note_id,
    cn.is_redeemed,
    sr.status AS inspection_status
FROM sales_returns sr
LEFT JOIN credit_notes cn ON sr.return_id = cn.return_id
ORDER BY sr.return_date DESC;
