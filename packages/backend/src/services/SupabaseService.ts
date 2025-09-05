import { createClient, SupabaseClient } from '@supabase/supabase-js';

export class SupabaseService {
  private static instance: SupabaseService;
  private supabase!: SupabaseClient;

  private constructor() {
    // Don't initialize here - wait for first use
  }

  private initialize() {
    if (this.supabase) return; // Already initialized
    
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error('❌ Supabase not configured. Missing SUPABASE_URL or keys');
      return;
    }

    // Use service role key with proper auth configuration
    this.supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
      global: {
        headers: {
          // Ensure service role key is used for all requests
          Authorization: `Bearer ${supabaseKey}`
        }
      }
    });
    
    console.log('✅ Supabase connected successfully');
    console.log('🔑 Using key type:', process.env.SUPABASE_SERVICE_ROLE_KEY ? 'SERVICE_ROLE' : 'ANON');
    
    // Verify storage access
    this.verifyStorageAccess();
  }

  private async verifyStorageAccess() {
    try {
      const { data, error } = await this.supabase.storage
        .from('documents')
        .list('', { limit: 1 });
      
      if (error) {
        console.error('❌ Storage access verification failed:', error);
      } else {
        console.log('✅ Storage access verified');
      }
    } catch (error) {
      console.error('❌ Storage verification error:', error);
    }
  }

  public static getInstance(): SupabaseService {
    if (!SupabaseService.instance) {
      SupabaseService.instance = new SupabaseService();
    }
    return SupabaseService.instance;
  }

  public getClient(): SupabaseClient {
    // Try to initialize again if not already done
    if (!this.supabase) {
      this.initialize();
    }
    
    if (!this.supabase) {
      throw new Error('Supabase not configured. Please set SUPABASE_URL and SUPABASE_ANON_KEY environment variables.');
    }
    return this.supabase;
  }

  public isConfigured(): boolean {
    // Try to initialize if not already done
    if (!this.supabase) {
      this.initialize();
    }
    return !!this.supabase;
  }

  // Organization methods
  public async createOrganization(data: {
    name: string;
    email: string;
    website?: string;
    type?: string;
  }) {
    const { data: org, error } = await this.supabase
      .from('organizations')
      .insert(data)
      .select()
      .single();

    if (error) throw error;
    return org;
  }

  public async getOrganization(id: string) {
    const { data, error } = await this.supabase
      .from('organizations')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  // User methods
  public async createPortalUser(data: {
    email: string;
    full_name: string;
    organization_id: string;
    auth_user_id?: string;
  }) {
    const { data: user, error } = await this.supabase
      .from('portal_users')
      .insert(data)
      .select()
      .single();

    if (error) throw error;
    return user;
  }

  // API Key methods
  public async createApiKey(organizationId: string) {
    const apiKey = `ak_org_${organizationId}_${this.generateRandomString(20)}`;
    
    const { data, error } = await this.supabase
      .from('api_keys')
      .insert({
        organization_id: organizationId,
        key_hash: apiKey, // In production, this should be hashed
        name: 'Default API Key'
      })
      .select()
      .single();

    if (error) throw error;
    return { ...data, key: apiKey };
  }

  // Document methods
  public async uploadDocument(data: {
    organization_id: string;
    name: string;
    content: string;
    file_size: number;
    file_type: string;
    file_path?: string;
    storage_url?: string;
    status?: string;
    page_count?: number;
    metadata?: any;
  }) {
    console.log('💾 Inserting document into sources table:', { 
      organization_id: data.organization_id, 
      name: data.name, 
      file_type: data.file_type 
    });
    
    const { data: doc, error } = await this.supabase
      .from('sources')
      .insert(data)
      .select()
      .single();

    if (error) {
      console.error('❌ Sources table insert error:', error);
      console.error('Error details:', { 
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code 
      });
      throw error;
    }
    
    console.log('✅ Document inserted successfully:', doc.id);
    return doc;
  }

  public async getDocuments(organizationId: string) {
    try {
      // Ensure client is initialized
      const client = this.getClient();
      
      const { data, error } = await client
        .from('sources')
        .select('*')
        .eq('organization_id', organizationId)
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }
      
      return data || [];
    } catch (error) {
      throw error;
    }
  }

  // Usage tracking
  public async logUsage(data: {
    organization_id: string;
    query: string;
    response: string;
    tokens_used?: number;
  }) {
    const { error } = await this.supabase
      .from('usage_logs')
      .insert(data);

    if (error) throw error;
  }

  public async getUsageStats(organizationId: string, days: number = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const { data, error } = await this.supabase
      .from('usage_logs')
      .select('*')
      .eq('organization_id', organizationId)
      .gte('created_at', startDate.toISOString());

    if (error) throw error;
    return data;
  }

  private generateRandomString(length: number): string {
    const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    return result;
  }
}

export default SupabaseService;