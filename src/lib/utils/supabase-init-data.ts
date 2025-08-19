import { supabase } from '../supabase';

const defaultCategories = [
  { name: 'AI 聊天', description: '智能对话和聊天机器人工具', icon: 'message-circle', color: '#10B981' },
  { name: 'AI 绘画', description: 'AI 驱动的图像生成和编辑工具', icon: 'palette', color: '#8B5CF6' },
  { name: 'AI 编程', description: '代码生成、调试和编程助手', icon: 'code', color: '#3B82F6' },
  { name: 'AI 写作', description: '文本生成、编辑和写作辅助工具', icon: 'pen-tool', color: '#F59E0B' },
  { name: 'AI 音频', description: '语音合成、音频处理和音乐生成', icon: 'music', color: '#EF4444' },
  { name: 'AI 视频', description: '视频生成、编辑和处理工具', icon: 'video', color: '#EC4899' },
];

const defaultWebsites = [
  {
    name: 'ChatGPT',
    url: 'https://chat.openai.com',
    description: 'OpenAI 开发的强大对话 AI 模型',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',
    tags: ['对话', 'GPT', 'OpenAI'],
    is_featured: true,
    is_approved: true,
  },
  {
    name: 'Claude',
    url: 'https://claude.ai',
    description: 'Anthropic 开发的 AI 助手，擅长写作和分析',
    logo: 'https://claude.ai/favicon.ico',
    tags: ['对话', '写作', '分析'],
    is_featured: true,
    is_approved: true,
  },
  {
    name: 'Midjourney',
    url: 'https://www.midjourney.com',
    description: 'AI 驱动的图像生成工具，可创建高质量艺术作品',
    logo: 'https://www.midjourney.com/favicon.ico',
    tags: ['图像生成', '艺术', '创意'],
    is_featured: true,
    is_approved: true,
  },
  {
    name: 'GitHub Copilot',
    url: 'https://github.com/features/copilot',
    description: 'AI 代码助手，帮助开发者更快编写代码',
    logo: 'https://github.com/favicon.ico',
    tags: ['代码生成', '编程', '开发'],
    is_featured: true,
    is_approved: true,
  },
];

const defaultSettings = [
  { key: 'site_name', value: 'AI 导航' },
  { key: 'site_description', value: '发现最好的 AI 工具和资源' },
  { key: 'footer_links', value: '[{"name":"关于我们","url":"/about"},{"name":"联系我们","url":"/contact"},{"name":"提交工具","url":"/submit"}]' },
  { key: 'footer_settings', value: '{"show_social_links":true,"show_newsletter":true}' },
  { key: 'allow_submissions', value: 'true' },
  { key: 'require_approval', value: 'true' },
  { key: 'items_per_page', value: '12' },
];

export async function initializeData() {
  try {
    console.log('开始初始化数据...');

    // 初始化分类
    console.log('初始化分类...');
    for (const category of defaultCategories) {
      const { error } = await supabase
        .from('categories')
        .upsert(category, { onConflict: 'name' });
      
      if (error) {
        console.error('分类初始化失败:', error);
      }
    }

    // 获取所有分类的映射
    const { data: categories, error: categoriesError } = await supabase
      .from('categories')
      .select('id, name');
    
    if (categoriesError) {
      throw new Error(`获取分类失败: ${categoriesError.message}`);
    }

    const categoryMap = new Map(
      categories.map(c => [c.name, c.id])
    );

    // 初始化网站
    console.log('初始化网站...');
    for (const website of defaultWebsites) {
      const categoryName = website.name === 'ChatGPT' || website.name === 'Claude' ? 'AI 聊天' :
                          website.name === 'Midjourney' ? 'AI 绘画' : 'AI 编程';
      
      const categoryId = categoryMap.get(categoryName);
      
      if (categoryId) {
        const { error } = await supabase
          .from('websites')
          .upsert({
            ...website,
            category_id: categoryId,
          }, { onConflict: 'url' });
        
        if (error) {
          console.error(`网站 ${website.name} 初始化失败:`, error);
        }
      }
    }

    // 初始化设置
    console.log('初始化设置...');
    for (const setting of defaultSettings) {
      const { error } = await supabase
        .from('settings')
        .upsert(setting, { onConflict: 'key' });
      
      if (error) {
        console.error(`设置 ${setting.key} 初始化失败:`, error);
      }
    }

    console.log('数据初始化完成！');
  } catch (error) {
    console.error('数据初始化失败:', error);
    throw error;
  }
}

export async function checkDatabaseConnection() {
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('count')
      .limit(1);
    
    if (error) {
      console.error('数据库连接失败:', error);
      return false;
    }
    
    console.log('数据库连接成功！');
    return true;
  } catch (error) {
    console.error('数据库连接检查失败:', error);
    return false;
  }
} 