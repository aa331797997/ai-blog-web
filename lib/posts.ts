export interface Post {
  id: string
  title: string
  excerpt: string
  content: string
  category: string
  date: string
  readTime: string
  author: string
}

export const categories = [
  { id: "all", name: "全部", count: 5 },
  { id: "writing", name: "AI写作", count: 2 },
  { id: "image", name: "AI绘图", count: 1 },
  { id: "productivity", name: "效率工具", count: 1 },
  { id: "coding", name: "AI编程", count: 1 },
]

export const posts: Post[] = [
  {
    id: "chatgpt-alternatives",
    title: "2024年最值得尝试的5款免费ChatGPT替代品",
    excerpt: "除了ChatGPT，还有很多优秀的免费AI聊天工具值得一试。本文为你精选5款功能强大、完全免费的AI助手。",
    content: `
## 为什么需要ChatGPT替代品？

虽然ChatGPT是目前最知名的AI聊天工具，但它有使用限制且高级功能需要付费。幸运的是，市面上有很多免费的替代品同样出色。

## 1. Claude by Anthropic

Claude是由Anthropic开发的AI助手，以其出色的对话能力和安全性著称。

**优势：**
- 免费版本功能强大
- 支持超长文本处理（最高100K tokens）
- 回答更加细致、有深度

**适用场景：** 长文档分析、学术研究、创意写作

## 2. Google Gemini

Google推出的Gemini整合了强大的搜索能力和AI对话功能。

**优势：**
- 与Google生态深度整合
- 实时联网搜索
- 多模态能力（图片理解）

**适用场景：** 信息查询、图片分析、日常问答

## 3. Microsoft Copilot

基于GPT-4的微软AI助手，完全免费使用。

**优势：**
- 使用GPT-4模型
- 支持图片生成
- 与Edge浏览器深度整合

**适用场景：** 网页浏览辅助、内容创作、图片生成

## 4. Perplexity AI

专注于信息搜索和研究的AI助手。

**优势：**
- 实时引用来源
- 学术搜索功能
- 回答附带引用链接

**适用场景：** 学术研究、事实核查、深度调研

## 5. DeepSeek

中国团队开发的开源AI模型，性能接近GPT-4。

**优势：**
- 完全免费
- 中文理解能力强
- 代码能力出色

**适用场景：** 中文对话、编程辅助、日常使用

## 总结

这5款工具各有特色，建议根据你的实际需求选择。如果需要长文处理选Claude，信息搜索选Perplexity，中文场景选DeepSeek。
    `,
    category: "writing",
    date: "2024-03-15",
    readTime: "5分钟",
    author: "AI工具箱",
  },
  {
    id: "midjourney-free-alternatives",
    title: "免费AI绘图工具大盘点：Midjourney的平替方案",
    excerpt: "Midjourney效果惊艳但需要付费。本文介绍几款完全免费的AI绘图工具，让你零成本创作精美图片。",
    content: `
## AI绘图工具的崛起

AI绘图技术日新月异，但优质工具往往价格不菲。好消息是，现在有很多免费替代方案可以帮你实现创意。

## 1. Leonardo.ai

每日免费150积分，图片质量接近Midjourney。

**特点：**
- 多种预设模型
- 支持图片编辑
- 社区共享功能

## 2. Playground AI

每天1000张免费图片配额，非常慷慨。

**特点：**
- 简洁易用的界面
- 多种艺术风格
- 支持批量生成

## 3. 通义万相

阿里巴巴出品，中文提示词支持极佳。

**特点：**
- 中文原生支持
- 生成速度快
- 风格多样化

## 4. 文心一格

百度AI绘图产品，每日免费次数充足。

**特点：**
- 中国风格擅长
- 生成质量稳定
- 提供API接入

## 使用建议

初学者推荐从Leonardo.ai开始，它的界面友好，效果稳定。如果你主要用中文描述需求，通义万相是更好的选择。
    `,
    category: "image",
    date: "2024-03-10",
    readTime: "4分钟",
    author: "AI工具箱",
  },
  {
    id: "notion-ai-alternatives",
    title: "提升工作效率：5款免费AI写作和笔记工具",
    excerpt: "Notion AI很好用但要付费？这里有5款免费替代品，同样能让你的工作效率翻倍。",
    content: `
## 为什么需要AI写作辅助？

AI工具能帮助我们快速整理思路、优化文案、生成大纲，大幅提升工作效率。

## 1. 飞书文档 + AI

字节跳动的飞书内置了强大的AI功能。

**功能：**
- 智能续写
- 内容润色
- 翻译功能
- 会议纪要生成

## 2. Notion (免费版)

虽然AI功能需付费，但免费版本身就很强大。

**功能：**
- 强大的知识库管理
- 丰富的模板
- 团队协作

## 3. FlowUs

国产Notion替代品，部分AI功能免费。

**功能：**
- 双向链接
- AI写作助手
- 多维表格

## 4. 语雀

阿里巴巴的知识管理工具。

**功能：**
- AI智能摘要
- 团队知识库
- 文档协作

## 5. Obsidian + 插件

通过免费插件实现AI功能。

**功能：**
- 本地存储安全
- 插件生态丰富
- 高度可定制

## 选择建议

团队协作推荐飞书，个人笔记推荐Obsidian，全能型选FlowUs。
    `,
    category: "productivity",
    date: "2024-03-05",
    readTime: "4分钟",
    author: "AI工具箱",
  },
  {
    id: "ai-coding-assistants",
    title: "程序员必备：免费AI编程助手完全指南",
    excerpt: "GitHub Copilot太贵？这些免费的AI编程助手同样能让你的编码效率提升50%以上。",
    content: `
## AI改变编程方式

AI编程助手能够理解上下文、补全代码、解释错误，是现代程序员的必备工具。

## 1. Cursor

免费版每月500次补全，编辑器体验出色。

**优势：**
- 基于VS Code
- 代码对话功能
- 多文件理解

## 2. Codeium

完全免费的Copilot替代品。

**优势：**
- 支持70+语言
- IDE插件丰富
- 无使用限制

## 3. Amazon CodeWhisperer

AWS推出，对个人开发者免费。

**优势：**
- 安全扫描功能
- AWS集成
- 企业级质量

## 4. Tabnine

基于本地模型，隐私保护好。

**优势：**
- 本地运行选项
- 团队学习能力
- 快速响应

## 5. Continue

开源AI编程助手。

**优势：**
- 完全开源
- 可接入任意模型
- 社区活跃

## 实践建议

日常开发推荐Codeium，它免费且功能全面。如果你重视隐私，Tabnine的本地模式是好选择。
    `,
    category: "coding",
    date: "2024-02-28",
    readTime: "5分钟",
    author: "AI工具箱",
  },
  {
    id: "ai-translation-tools",
    title: "告别词不达意：最好用的免费AI翻译工具对比",
    excerpt: "Google翻译不够准？试试这些AI驱动的翻译工具，让你的翻译更加地道自然。",
    content: `
## AI翻译的进化

传统机器翻译常常「直译」，AI翻译能理解语境，给出更自然的结果。

## 1. DeepL

被誉为「最懂语言的AI翻译」。

**优势：**
- 翻译质量极高
- 文档翻译功能
- 写作改进建议

**免费版：** 每月50万字符

## 2. 沉浸式翻译

浏览器插件，支持双语对照。

**优势：**
- 保留原文对照
- 支持多个翻译源
- 完全免费

## 3. 彩云小译

实时网页翻译，体验流畅。

**优势：**
- 实时翻译
- 视频字幕翻译
- 中文优化

## 4. 有道翻译

老牌翻译工具，AI升级后质量大幅提升。

**优势：**
- 词典功能强大
- 文档翻译
- 屏幕取词

## 5. 通义千问翻译

直接用AI对话进行翻译。

**优势：**
- 可解释翻译理由
- 支持多轮对话
- 专业领域适应

## 使用场景推荐

| 场景 | 推荐工具 |
|------|----------|
| 网页阅读 | 沉浸式翻译 |
| 文档翻译 | DeepL |
| 专业术语 | 有道翻译 |
| 需要解释 | 通义千问 |

## 总结

不同工具各有所长。日常阅读英文网页，沉浸式翻译最方便；正式文档翻译，DeepL质量最高。
    `,
    category: "writing",
    date: "2024-02-20",
    readTime: "4分钟",
    author: "AI工具箱",
  },
]

export function getPostById(id: string): Post | undefined {
  return posts.find((post) => post.id === id)
}

export function getPostsByCategory(categoryId: string): Post[] {
  if (categoryId === "all") return posts
  return posts.filter((post) => post.category === categoryId)
}

export function getCategoryName(categoryId: string): string {
  return categories.find((cat) => cat.id === categoryId)?.name || categoryId
}
