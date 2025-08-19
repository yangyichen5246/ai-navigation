import { supabase } from '../supabase';
import type { Database } from '../supabase';

type Category = Database['public']['Tables']['categories']['Row'];
type Website = Database['public']['Tables']['websites']['Row'];
type Setting = Database['public']['Tables']['settings']['Row'];

export class SupabaseService {
  // 分类相关
  static async getCategories(): Promise<Category[]> {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name');
    
    if (error) throw error;
    return data || [];
  }

  static async getCategoryById(id: string): Promise<Category | null> {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  }

  // 网站相关
  static async getApprovedWebsites(): Promise<Website[]> {
    const { data, error } = await supabase
      .from('websites')
      .select(`
        *,
        categories (
          id,
          name,
          color,
          icon
        )
      `)
      .eq('is_approved', true)
      .order('is_featured', { ascending: false })
      .order('name');
    
    if (error) throw error;
    return data || [];
  }

  static async getWebsitesByCategory(categoryId: string): Promise<Website[]> {
    const { data, error } = await supabase
      .from('websites')
      .select(`
        *,
        categories (
          id,
          name,
          color,
          icon
        )
      `)
      .eq('category_id', categoryId)
      .eq('is_approved', true)
      .order('is_featured', { ascending: false })
      .order('name');
    
    if (error) throw error;
    return data || [];
  }

  static async getFeaturedWebsites(): Promise<Website[]> {
    const { data, error } = await supabase
      .from('websites')
      .select(`
        *,
        categories (
          id,
          name,
          color,
          icon
        )
      `)
      .eq('is_featured', true)
      .eq('is_approved', true)
      .order('name');
    
    if (error) throw error;
    return data || [];
  }

  static async searchWebsites(query: string): Promise<Website[]> {
    const { data, error } = await supabase
      .from('websites')
      .select(`
        *,
        categories (
          id,
          name,
          color,
          icon
        )
      `)
      .or(`name.ilike.%${query}%,description.ilike.%${query}%,tags.cs.{${query}}`)
      .eq('is_approved', true)
      .order('name');
    
    if (error) throw error;
    return data || [];
  }

  static async submitWebsite(website: Omit<Website, 'id' | 'created_at' | 'updated_at'>): Promise<void> {
    const { error } = await supabase
      .from('websites')
      .insert({
        ...website,
        is_approved: false, // 新提交的网站需要审核
      });
    
    if (error) throw error;
  }

  // 设置相关
  static async getSetting(key: string): Promise<string | null> {
    const { data, error } = await supabase
      .from('settings')
      .select('value')
      .eq('key', key)
      .single();
    
    if (error) return null;
    return data?.value || null;
  }

  static async getSettings(keys: string[]): Promise<Record<string, string>> {
    const { data, error } = await supabase
      .from('settings')
      .select('key, value')
      .in('key', keys);
    
    if (error) throw error;
    
    const settings: Record<string, string> = {};
    data?.forEach(item => {
      settings[item.key] = item.value;
    });
    
    return settings;
  }

  // 统计相关
  static async getStats(): Promise<{
    totalWebsites: number;
    totalCategories: number;
    pendingWebsites: number;
  }> {
    const [websitesCount, categoriesCount, pendingCount] = await Promise.all([
      supabase.from('websites').select('*', { count: 'exact', head: true }),
      supabase.from('categories').select('*', { count: 'exact', head: true }),
      supabase.from('websites').select('*', { count: 'exact', head: true }).eq('is_approved', false),
    ]);

    return {
      totalWebsites: websitesCount.count || 0,
      totalCategories: categoriesCount.count || 0,
      pendingWebsites: pendingCount.count || 0,
    };
  }

  // 缓存相关
  static async getCachedData<T>(key: string, ttl: number = 3600): Promise<T | null> {
    const setting = await this.getSetting(`cache_${key}`);
    if (!setting) return null;

    try {
      const { data, timestamp } = JSON.parse(setting);
      const now = Date.now();
      
      if (now - timestamp > ttl * 1000) {
        return null; // 缓存过期
      }
      
      return data;
    } catch {
      return null;
    }
  }

  static async setCachedData<T>(key: string, data: T, ttl: number = 3600): Promise<void> {
    const cacheData = {
      data,
      timestamp: Date.now(),
      ttl: ttl * 1000,
    };

    await supabase
      .from('settings')
      .upsert({
        key: `cache_${key}`,
        value: JSON.stringify(cacheData),
      });
  }
} 