import { supabase } from "@/lib/supabase/client";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  // 获取网站设置
  const { data: settings } = await supabase
    .from('settings')
    .select('*')
    .in('key', ['site_title', 'site_description']);

  const title = settings?.find(s => s.key === 'site_title')?.value || "AI 导航";
  const description = settings?.find(s => s.key === 'site_description')?.value || "发现最好的 AI 工具";

  return {
    title: `排行榜 - ${title}`,
    description: `${description} - 查看最受欢迎的 AI 工具排行榜`,
  };
}

export default function RankingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
