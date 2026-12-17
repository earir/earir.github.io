import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 文章集合：src/content/posts/ 下每个 .md 是一篇文章，文件名即网址 slug。
// 例如 src/content/posts/nas-3-apps.md -> /posts/nas-3-apps.html
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    // 栏目：life 生活 / tools 开源工具 / nas 飞牛 NAS / ai 本地 AI / notes 折腾笔记
    category: z.enum(['life', 'tools', 'nas', 'ai', 'notes']),
    // 头图（可选，外链 URL，会显示在文章开头和栏目卡片上）
    image: z.string().url().optional(),
    // 来源链接（可选，转载/整理自网络时填，文末会标注）
    source: z.string().url().optional(),
  }),
});

export const collections = { posts };
