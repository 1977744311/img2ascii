# 漫画转 ASCII - Rokid AR 眼镜版

专为 Rokid AR 眼镜提词器设计的漫画转 ASCII 工具，支持一键优化和多种字符集。

## 功能特点

- ⚡ **一键优化** - 自动应用 AR 眼镜最佳参数
- 🎯 **10种字符集** - 包含 AR 专用超简化字符集
- ✨ **对比度增强** - 5种模式适配不同漫画
- 🔪 **边缘锐化** - 让线条更清晰
- 🖼️ **对比预览** - 原图与结果实时对比
- 💾 **多种导出** - TXT/HTML/分页下载/复制
- 🔒 **隐私保护** - 所有处理都在浏览器本地完成

## 快速开始

### 本地运行

```bash
npm install
npm run dev
# 访问 http://localhost:3000
```

### Vercel 部署

1. 推送到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. 自动部署完成

## 使用方法

1. **上传图片** - 拖拽或点击上传漫画图片
2. **一键优化** - 点击"⚡ 一键优化"按钮（推荐）
3. **预览效果** - 查看对比视图或全屏视图
4. **下载导出** - 下载 TXT 文件导入 AR 眼镜提词器

## 技术栈

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS + shadcn/ui
- Canvas API

## 项目结构

```
img2ascii/
├── app/              # Next.js 应用
├── components/       # React 组件
├── lib/              # 核心算法（图片处理、ASCII转换）
├── hooks/            # React Hooks
└── types/            # TypeScript 类型
```

## 许可证

MIT License

---

💡 **提示**: 图片建议裁剪成竖版分格后转换，效果最佳！
