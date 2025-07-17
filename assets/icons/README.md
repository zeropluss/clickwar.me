# 图标资源文件夹

此文件夹用于存放网站的图标资源。

## 必需的图标文件

### Favicon
- `favicon.ico` - 32x32px和16x16px的ICO文件
- `favicon-16x16.png` - 16x16px PNG
- `favicon-32x32.png` - 32x32px PNG

### Apple Touch图标
- `apple-touch-icon.png` - 180x180px
- `apple-touch-icon-57x57.png` - 57x57px
- `apple-touch-icon-60x60.png` - 60x60px
- `apple-touch-icon-72x72.png` - 72x72px
- `apple-touch-icon-76x76.png` - 76x76px
- `apple-touch-icon-114x114.png` - 114x114px
- `apple-touch-icon-120x120.png` - 120x120px
- `apple-touch-icon-144x144.png` - 144x144px
- `apple-touch-icon-152x152.png` - 152x152px
- `apple-touch-icon-180x180.png` - 180x180px

### PWA图标
- `icon-72x72.png` - 72x72px
- `icon-96x96.png` - 96x96px
- `icon-128x128.png` - 128x128px
- `icon-144x144.png` - 144x144px
- `icon-152x152.png` - 152x152px
- `icon-192x192.png` - 192x192px
- `icon-384x384.png` - 384x384px
- `icon-512x512.png` - 512x512px

### Android图标
- `android-chrome-192x192.png` - 192x192px
- `android-chrome-512x512.png` - 512x512px

### Windows图标
- `mstile-70x70.png` - 70x70px
- `mstile-144x144.png` - 144x144px
- `mstile-150x150.png` - 150x150px
- `mstile-310x150.png` - 310x150px
- `mstile-310x310.png` - 310x310px

### Safari图标
- `safari-pinned-tab.svg` - 单色SVG图标

## 图标生成工具

可以使用以下工具从单个图标生成所有尺寸：

1. **在线工具**：
   - https://realfavicongenerator.net/
   - https://favicon.io/
   - https://www.favicon-generator.org/

2. **命令行工具**：
   - `favicon-generator`
   - `pwa-asset-generator`

## 图标设计建议

1. **设计原则**：
   - 保持简洁，避免过多细节
   - 使用高对比度的颜色
   - 确保在小尺寸下清晰可见

2. **格式选择**：
   - 主图标：PNG格式，透明背景
   - Favicon：ICO格式（包含多种尺寸）
   - Safari图标：SVG格式，单色

3. **颜色考虑**：
   - 提供浅色和深色版本
   - 考虑系统主题适配

## HTML引用示例

```html
<!-- 基础Favicon -->
<link rel="icon" type="image/x-icon" href="/assets/icons/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/assets/icons/favicon-16x16.png">

<!-- Apple Touch图标 -->
<link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png">

<!-- Android图标 -->
<link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/android-chrome-192x192.png">
<link rel="icon" type="image/png" sizes="512x512" href="/assets/icons/android-chrome-512x512.png">

<!-- Safari图标 -->
<link rel="mask-icon" href="/assets/icons/safari-pinned-tab.svg" color="#2563eb">

<!-- Windows图标 -->
<meta name="msapplication-TileColor" content="#2563eb">
<meta name="msapplication-TileImage" content="/assets/icons/mstile-144x144.png">
```

## 文件结构

```
icons/
├── favicon.ico
├── favicon-16x16.png
├── favicon-32x32.png
├── apple-touch-icon.png
├── apple-touch-icon-*.png
├── android-chrome-*.png
├── icon-*.png (PWA图标)
├── mstile-*.png
├── safari-pinned-tab.svg
└── browserconfig.xml
```

## 占位符图标

在开发阶段，可以使用以下占位符：
- 使用单色背景 + 文字标识
- 使用几何图形（圆形、方形、三角形）
- 使用品牌首字母 