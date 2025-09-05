-- Arya Chatbot SaaS Database Schema
-- Run this in Supabase SQL Editor to create all tables

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Organizations table
CREATE TABLE organizations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    website VARCHAR(255),
    type VARCHAR(20) DEFAULT 'personal',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Portal users table
CREATE TABLE portal_users (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    full_name VARCHAR(255) NOT NULL,
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    auth_user_id UUID, -- References auth.users.id
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- API keys table
CREATE TABLE api_keys (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    key_hash VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL DEFAULT 'Default API Key',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_used_at TIMESTAMP WITH TIME ZONE
);

-- Sources/Documents table
CREATE TABLE sources (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    file_size INTEGER NOT NULL,
    file_type VARCHAR(50) NOT NULL,
    status VARCHAR(20) DEFAULT 'processing',
    file_path VARCHAR(500),
    storage_url TEXT,
    page_count INTEGER,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Usage logs table
CREATE TABLE usage_logs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    query TEXT NOT NULL,
    response TEXT NOT NULL,
    tokens_used INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE portal_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage_logs ENABLE ROW LEVEL SECURITY;

-- Organizations policies
CREATE POLICY "Users can view their own organization" ON organizations
    FOR SELECT USING (id IN (
        SELECT organization_id FROM portal_users 
        WHERE auth_user_id = auth.uid()
    ));

CREATE POLICY "Users can update their own organization" ON organizations
    FOR UPDATE USING (id IN (
        SELECT organization_id FROM portal_users 
        WHERE auth_user_id = auth.uid()
    ));

-- Portal users policies
CREATE POLICY "Users can view users in their organization" ON portal_users
    FOR SELECT USING (organization_id IN (
        SELECT organization_id FROM portal_users 
        WHERE auth_user_id = auth.uid()
    ));

CREATE POLICY "Users can update their own profile" ON portal_users
    FOR UPDATE USING (auth_user_id = auth.uid());

-- API keys policies
CREATE POLICY "Users can view API keys for their organization" ON api_keys
    FOR SELECT USING (organization_id IN (
        SELECT organization_id FROM portal_users 
        WHERE auth_user_id = auth.uid()
    ));

CREATE POLICY "Users can create API keys for their organization" ON api_keys
    FOR INSERT WITH CHECK (organization_id IN (
        SELECT organization_id FROM portal_users 
        WHERE auth_user_id = auth.uid()
    ));

CREATE POLICY "Users can update API keys for their organization" ON api_keys
    FOR UPDATE USING (organization_id IN (
        SELECT organization_id FROM portal_users 
        WHERE auth_user_id = auth.uid()
    ));

-- Sources policies
CREATE POLICY "Users can view sources for their organization" ON sources
    FOR SELECT USING (organization_id IN (
        SELECT organization_id FROM portal_users 
        WHERE auth_user_id = auth.uid()
    ));

CREATE POLICY "Users can create sources for their organization" ON sources
    FOR INSERT WITH CHECK (organization_id IN (
        SELECT organization_id FROM portal_users 
        WHERE auth_user_id = auth.uid()
    ));

CREATE POLICY "Users can update sources for their organization" ON sources
    FOR UPDATE USING (organization_id IN (
        SELECT organization_id FROM portal_users 
        WHERE auth_user_id = auth.uid()
    ));

CREATE POLICY "Users can delete sources for their organization" ON sources
    FOR DELETE USING (organization_id IN (
        SELECT organization_id FROM portal_users 
        WHERE auth_user_id = auth.uid()
    ));

-- Usage logs policies
CREATE POLICY "Users can view usage logs for their organization" ON usage_logs
    FOR SELECT USING (organization_id IN (
        SELECT organization_id FROM portal_users 
        WHERE auth_user_id = auth.uid()
    ));

CREATE POLICY "System can insert usage logs" ON usage_logs
    FOR INSERT WITH CHECK (true);

-- Functions to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON organizations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_portal_users_updated_at BEFORE UPDATE ON portal_users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sources_updated_at BEFORE UPDATE ON sources
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Indexes for better performance
CREATE INDEX idx_portal_users_organization_id ON portal_users(organization_id);
CREATE INDEX idx_portal_users_auth_user_id ON portal_users(auth_user_id);
CREATE INDEX idx_api_keys_organization_id ON api_keys(organization_id);
CREATE INDEX idx_api_keys_key_hash ON api_keys(key_hash);
CREATE INDEX idx_sources_organization_id ON sources(organization_id);
CREATE INDEX idx_usage_logs_organization_id ON usage_logs(organization_id);
CREATE INDEX idx_usage_logs_created_at ON usage_logs(created_at);

-- Insert some sample data (optional - remove in production)
-- This creates a test organization and user for development
-- INSERT INTO organizations (id, name, email) 
-- VALUES ('00000000-0000-0000-0000-000000000001', 'Test Company', 'admin@testcompany.com');