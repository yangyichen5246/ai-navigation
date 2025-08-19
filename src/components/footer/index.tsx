import { supabase } from "@/lib/supabase/client";
import { WebsiteSettings } from "@/lib/constraint";
import FooterContent from "./footer-content";
import type { FooterSettings } from "@/lib/types";

export default async function Footer() {
  // 获取页脚链接
  const { data: footerLinks } = await supabase
    .from('footer_links')
    .select('*')
    .order('order_index');

  // 获取页脚设置
  const { data: footerSettings } = await supabase
    .from('settings')
    .select('*')
    .in('key', [
      WebsiteSettings.FOOTER_TITLE,
      WebsiteSettings.FOOTER_DESCRIPTION,
      WebsiteSettings.FOOTER_COPYRIGHT,
      WebsiteSettings.FOOTER_ICP,
      WebsiteSettings.FOOTER_POLICY_LINK,
      WebsiteSettings.FOOTER_TERMS_LINK
    ]);

  // 转换为 FooterSettings 格式
  const settings: FooterSettings = {
    title: footerSettings?.find(s => s.key === WebsiteSettings.FOOTER_TITLE)?.value || "AI 导航",
    description: footerSettings?.find(s => s.key === WebsiteSettings.FOOTER_DESCRIPTION)?.value || "发现最好的 AI 工具",
    copyright: footerSettings?.find(s => s.key === WebsiteSettings.FOOTER_COPYRIGHT)?.value || "© 2024 AI 导航. All rights reserved.",
    icp: footerSettings?.find(s => s.key === WebsiteSettings.FOOTER_ICP)?.value || "",
    policyLink: footerSettings?.find(s => s.key === WebsiteSettings.FOOTER_POLICY_LINK)?.value || "",
    termsLink: footerSettings?.find(s => s.key === WebsiteSettings.FOOTER_TERMS_LINK)?.value || ""
  };

  return (
    <FooterContent 
      links={footerLinks || []} 
      settings={settings}
    />
  );
}
