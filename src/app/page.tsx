import { supabase } from "@/lib/supabase/client";
import HomePage from "@/app/home-page";

export const dynamic = "force-dynamic";

export default async function Home() {
  const startTime = Date.now();

  // 在服务端获取初始数据
  const [websitesData, categoriesData] = await Promise.all([
    // 获取已批准的网站
    (async () => {
      const { data, error } = await supabase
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
          active
        `)
        .eq('status', 'approved');
      
      if (error) {
        console.error('Error fetching websites:', error);
        return [];
      }
      
      return data || [];
    })(),
    
    // 获取所有分类
    (async () => {
      const { data, error } = await supabase
        .from('categories')
        .select('id, name, slug');
      
      if (error) {
        console.error('Error fetching categories:', error);
        return [];
      }
      
      return data || [];
    })()
  ]);

  const endTime = Date.now();
  console.log(`数据加载耗时: ${endTime - startTime}ms`);

  // 预处理数据，减少客户端计算
  const preFilteredWebsites = websitesData.map((website) => ({
    ...website,
    searchText: `${website.title.toLowerCase()} ${website.description.toLowerCase()}`,
  }));

  return (
    <HomePage
      initialWebsites={preFilteredWebsites}
      initialCategories={categoriesData}
    />
  );
}
