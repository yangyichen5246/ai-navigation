import { supabase } from "@/lib/supabase/client";
import { RankingsClient } from "@/components/website/rankings-client";

export default async function Rankings() {
  // 获取网站数据，按访问量排序
  const { data: websites } = await supabase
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
    .eq('status', 'approved')
    .order('visits', { ascending: false });

  return <RankingsClient websites={websites || []} />;
}
