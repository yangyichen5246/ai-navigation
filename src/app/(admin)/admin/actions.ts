import { createServerClient } from "@/lib/supabase/client";

export async function getWebsites() {
  try {
    const supabase = createServerClient();
    
    const { data: websites, error } = await supabase
      .from('websites')
      .select(`
        id,
        title,
        url,
        description,
        category_id,
        thumbnail,
        thumbnail_base64,
        status,
        visits,
        likes,
        active,
        created_at
      `)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching websites:', error);
      return [];
    }
    
    return websites || [];
  } catch (error) {
    console.error('Error in getWebsites:', error);
    return [];
  }
}

export async function getCategories() {
  try {
    const supabase = createServerClient();
    
    const { data: categories, error } = await supabase
      .from('categories')
      .select('id, name, slug')
      .order('name');
    
    if (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
    
    return categories || [];
  } catch (error) {
    console.error('Error in getCategories:', error);
    return [];
  }
}

export async function getSettings() {
  try {
    const supabase = createServerClient();
    
    const { data: settings, error } = await supabase
      .from('settings')
      .select('*')
      .order('key');
    
    if (error) {
      console.error('Error fetching settings:', error);
      return [];
    }
    
    return settings || [];
  } catch (error) {
    console.error('Error in getSettings:', error);
    return [];
  }
}
