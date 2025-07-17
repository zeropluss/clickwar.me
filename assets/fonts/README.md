# 字体资源文件夹

此文件夹用于存放网站的字体文件。

## 推荐的字体格式

### 现代浏览器支持
1. **WOFF2** - 最佳压缩率，现代浏览器首选
2. **WOFF** - 广泛支持的Web字体格式
3. **TTF/OTF** - 传统字体格式，作为后备选项

### 字体加载顺序
```css
@font-face {
    font-family: 'CustomFont';
    src: url('fonts/custom-font.woff2') format('woff2'),
         url('fonts/custom-font.woff') format('woff'),
         url('fonts/custom-font.ttf') format('truetype');
    font-display: swap;
}
```

## 字体选择建议

### 中文字体
- **思源黑体** (Source Han Sans) - 开源，支持多种字重
- **思源宋体** (Source Han Serif) - 开源，适合正文阅读
- **阿里巴巴普惠体** - 免费商用，现代化设计
- **站酷字体系列** - 多种风格，免费商用

### 英文字体
- **Inter** - 现代化，可读性强
- **Roboto** - Google字体，广泛使用
- **Open Sans** - 友好，适合各种场景
- **Montserrat** - 几何风格，适合标题

### 等宽字体
- **JetBrains Mono** - 编程字体，支持连字
- **Fira Code** - 编程字体，连字支持
- **Source Code Pro** - Adobe开源编程字体

## 字体优化策略

### 1. 字体子集化
只包含实际使用的字符，减少文件大小：
```bash
# 使用pyftsubset工具
pyftsubset font.ttf --unicodes="U+4E00-U+9FFF" --output-file=font-subset.ttf
```

### 2. 字体预加载
在HTML头部预加载关键字体：
```html
<link rel="preload" href="/assets/fonts/main-font.woff2" as="font" type="font/woff2" crossorigin>
```

### 3. 字体显示策略
使用`font-display`属性控制字体加载行为：
- `swap` - 立即显示后备字体，字体加载完成后替换
- `fallback` - 短暂阻塞，然后显示后备字体
- `optional` - 仅在快速加载时使用自定义字体

## 字体文件结构

```
fonts/
├── inter/
│   ├── inter-regular.woff2
│   ├── inter-regular.woff
│   ├── inter-medium.woff2
│   ├── inter-medium.woff
│   ├── inter-semibold.woff2
│   ├── inter-semibold.woff
│   ├── inter-bold.woff2
│   └── inter-bold.woff
├── source-han-sans/
│   ├── source-han-sans-regular.woff2
│   ├── source-han-sans-regular.woff
│   ├── source-han-sans-medium.woff2
│   ├── source-han-sans-medium.woff
│   ├── source-han-sans-bold.woff2
│   └── source-han-sans-bold.woff
└── icons/
    ├── icons.woff2
    ├── icons.woff
    └── icons.ttf
```

## CSS字体定义示例

```css
/* 英文字体 */
@font-face {
    font-family: 'Inter';
    src: url('/assets/fonts/inter/inter-regular.woff2') format('woff2'),
         url('/assets/fonts/inter/inter-regular.woff') format('woff');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
}

@font-face {
    font-family: 'Inter';
    src: url('/assets/fonts/inter/inter-medium.woff2') format('woff2'),
         url('/assets/fonts/inter/inter-medium.woff') format('woff');
    font-weight: 500;
    font-style: normal;
    font-display: swap;
}

/* 中文字体 */
@font-face {
    font-family: 'Source Han Sans';
    src: url('/assets/fonts/source-han-sans/source-han-sans-regular.woff2') format('woff2'),
         url('/assets/fonts/source-han-sans/source-han-sans-regular.woff') format('woff');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
}

/* 字体栈定义 */
:root {
    --font-family-sans: 'Inter', 'Source Han Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    --font-family-serif: 'Source Han Serif', Georgia, serif;
    --font-family-mono: 'JetBrains Mono', 'Fira Code', Consolas, monospace;
}
```

## 字体许可证

### 免费商用字体
- **Google Fonts** - 全部免费商用
- **Adobe开源字体** - 思源黑体、思源宋体等
- **站酷字体** - 多种免费商用字体

### 付费字体
使用付费字体前请确认许可证条款：
- 网页使用权限
- 用户数量限制
- 域名绑定要求

## 字体加载性能

### 最佳实践
1. 限制字体数量（建议不超过3个字体家族）
2. 只加载需要的字重和样式
3. 使用字体子集化减少文件大小
4. 合理使用字体预加载
5. 设置合适的`font-display`值

### 性能监控
```javascript
// 监控字体加载性能
if ('fonts' in document) {
    document.fonts.ready.then(() => {
        console.log('所有字体加载完成');
    });
}
```

## 字体获取资源

### 免费资源
- [Google Fonts](https://fonts.google.com/)
- [Adobe Fonts](https://fonts.adobe.com/)
- [站酷字体](https://www.zcool.com.cn/special/zcoolfonts/)

### 字体工具
- [Font Squirrel Webfont Generator](https://www.fontsquirrel.com/tools/webfont-generator)
- [Fontmin](https://github.com/ecomfe/fontmin) - 字体子集化工具
- [Glyphhanger](https://github.com/filamentgroup/glyphhanger) - 字体优化工具 