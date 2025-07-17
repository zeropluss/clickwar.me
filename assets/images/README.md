# 图片资源文件夹

此文件夹用于存放网站的图片资源。

## 建议的图片规格

### 主要图片
- **Logo**: 建议使用SVG格式，或PNG格式（至少256x256px）
- **Hero图片**: 1920x1080px或更高分辨率
- **特色图片**: 800x600px或1200x800px
- **团队照片**: 400x400px（正方形）
- **产品图片**: 600x600px（正方形）或800x600px（横向）

### 图标和小图片
- **Favicon**: 32x32px, 16x16px（ICO格式）
- **Apple Touch图标**: 180x180px
- **社交媒体图标**: 48x48px或64x64px

## 图片优化建议

1. **格式选择**：
   - 照片：JPEG（质量80-90%）
   - 图标/插图：PNG或SVG
   - 动画：WebP或GIF

2. **响应式图片**：
   - 准备多种尺寸：@1x, @2x, @3x
   - 使用WebP格式提供更好的压缩

3. **文件命名**：
   - 使用描述性名称
   - 避免空格和特殊字符
   - 示例：`hero-banner.jpg`, `team-member-01.jpg`

## 文件结构建议

```
images/
├── logo/
│   ├── logo.svg
│   ├── logo.png
│   └── logo-white.svg
├── hero/
│   ├── hero-banner.jpg
│   └── hero-banner-mobile.jpg
├── features/
│   ├── feature-01.jpg
│   ├── feature-02.jpg
│   └── feature-03.jpg
├── team/
│   ├── team-member-01.jpg
│   ├── team-member-02.jpg
│   └── team-member-03.jpg
├── gallery/
│   └── (产品或项目图片)
└── placeholders/
    ├── placeholder-16x9.svg
    ├── placeholder-4x3.svg
    └── placeholder-1x1.svg
```

## 占位符图片

可以使用以下服务生成占位符图片：
- https://via.placeholder.com/
- https://picsum.photos/
- https://source.unsplash.com/

## 图片优化工具

- **在线工具**：TinyPNG, Squoosh
- **命令行工具**：ImageOptim, mozjpeg
- **构建工具**：imagemin, sharp 