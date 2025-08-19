-- 插入初始分类数据
INSERT INTO categories (name, description, icon, color) VALUES
  ('AI 聊天', '智能对话和聊天机器人工具', 'message-circle', '#10B981'),
  ('AI 绘画', 'AI 驱动的图像生成和编辑工具', 'palette', '#8B5CF6'),
  ('AI 编程', '代码生成、调试和编程助手', 'code', '#3B82F6'),
  ('AI 写作', '文本生成、编辑和写作辅助工具', 'pen-tool', '#F59E0B'),
  ('AI 音频', '语音合成、音频处理和音乐生成', 'music', '#EF4444'),
  ('AI 视频', '视频生成、编辑和处理工具', 'video', '#EC4899');

-- 插入初始网站数据
INSERT INTO websites (name, url, description, category_id, logo, tags, is_featured, is_approved) VALUES
  ('ChatGPT', 'https://chat.openai.com', 'OpenAI 开发的强大对话 AI 模型', 
   (SELECT id FROM categories WHERE name = 'AI 聊天'), 
   'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg', 
   ARRAY['对话', 'GPT', 'OpenAI'], true, true),
   
  ('Claude', 'https://claude.ai', 'Anthropic 开发的 AI 助手，擅长写作和分析', 
   (SELECT id FROM categories WHERE name = 'AI 聊天'), 
   'https://claude.ai/favicon.ico', 
   ARRAY['对话', '写作', '分析'], true, true),
   
  ('Midjourney', 'https://www.midjourney.com', 'AI 驱动的图像生成工具，可创建高质量艺术作品', 
   (SELECT id FROM categories WHERE name = 'AI 绘画'), 
   'https://www.midjourney.com/favicon.ico', 
   ARRAY['图像生成', '艺术', '创意'], true, true),
   
  ('GitHub Copilot', 'https://github.com/features/copilot', 'AI 代码助手，帮助开发者更快编写代码', 
   (SELECT id FROM categories WHERE name = 'AI 编程'), 
   'https://github.com/favicon.ico', 
   ARRAY['代码生成', '编程', '开发'], true, true);

-- 插入初始设置数据
INSERT INTO settings (key, value) VALUES
  ('site_name', 'AI 导航'),
  ('site_description', '发现最好的 AI 工具和资源'),
  ('footer_links', '[{"name":"关于我们","url":"/about"},{"name":"联系我们","url":"/contact"},{"name":"提交工具","url":"/submit"}]'),
  ('footer_settings', '{"show_social_links":true,"show_newsletter":true}'); 