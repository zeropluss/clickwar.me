# HTML网站模板使用指南

本指南将帮助您快速上手使用这个HTML网站模板，并根据您的需求进行定制。

## 📋 目录

1. [快速开始](#快速开始)
2. [文件结构说明](#文件结构说明)
3. [页面定制](#页面定制)
4. [样式定制](#样式定制)
5. [功能配置](#功能配置)
6. [内容管理](#内容管理)
7. [SEO设置](#seo设置)
8. [部署指南](#部署指南)
9. [常见问题](#常见问题)

## 🚀 快速开始

### 步骤1：获取模板

下载或克隆模板文件到您的本地环境：

```bash
# 如果是Git仓库
git clone [repository-url]

# 或直接下载ZIP文件并解压
```

### 步骤2：基本配置

1. **编辑配置文件**

打开 `config.json` 文件，修改基本信息：

```json
{
  "site": {
    "name": "您的公司名称",
    "title": "您的网站标题",
    "description": "简短描述您的网站",
    "url": "https://yourdomain.com",
    "author": "您的姓名"
  },
  "contact": {
    "email": "your-email@example.com",
    "phone": "+86 123 4567 8900",
    "address": {
      "street": "您的地址",
      "city": "您的城市",
      "country": "中国"
    }
  }
}
```

2. **更新网站地图**

编辑 `sitemap.xml`，将 `example.com` 替换为您的域名：

```xml
<loc>https://yourdomain.com/</loc>
<loc>https://yourdomain.com/about.html</loc>
<!-- 更多页面... -->
```

3. **配置robots.txt**

编辑 `robots.txt`，更新网站地图URL：

```
Sitemap: https://yourdomain.com/sitemap.xml
```

### 步骤3：内容替换

按照以下顺序替换内容：

1. **首页 (index.html)**
   - 更新页面标题和描述
   - 替换英雄区域的标题和副标题
   - 修改特色功能描述
   - 更新调用行动按钮

2. **关于页面 (about.html)**
   - 编写公司介绍
   - 更新使命和愿景
   - 添加团队成员信息

3. **联系页面 (contact.html)**
   - 更新联系信息
   - 修改地址和营业时间
   - 自定义常见问题

4. **政策页面**
   - 根据您的业务调整隐私政策
   - 更新服务条款

## 📁 文件结构说明

### 核心文件

| 文件 | 作用 | 是否必需 |
|------|------|----------|
| `index.html` | 网站首页 | ✅ 必需 |
| `config.json` | 网站配置 | ✅ 必需 |
| `manifest.json` | PWA清单 | 🔄 可选 |
| `robots.txt` | 搜索引擎配置 | ✅ 必需 |
| `sitemap.xml` | 网站地图 | ✅ 必需 |

### 样式文件

| 文件 | 作用 | 修改频率 |
|------|------|----------|
| `css/main.css` | 基础样式和工具类 | 🔄 中等 |
| `css/components.css` | 组件样式 | 🔄 中等 |

### JavaScript文件

| 文件 | 作用 | 修改频率 |
|------|------|----------|
| `js/main.js` | 核心功能 | 🔄 低 |
| `js/components.js` | UI组件 | 🔄 低 |

### 资源文件

| 目录 | 作用 | 需要替换 |
|------|------|----------|
| `assets/images/` | 图片资源 | ✅ 是 |
| `assets/icons/` | 图标文件 | ✅ 是 |
| `assets/fonts/` | 字体文件 | 🔄 可选 |

## 🎨 页面定制

### 1. 首页定制

**英雄区域**
```html
<div class="hero-content">
    <div class="hero-text">
        <h1 class="hero-title">您的标题</h1>
        <p class="hero-subtitle">您的副标题</p>
        <div class="hero-actions">
            <a href="#contact" class="btn btn-primary">联系我们</a>
            <a href="#about" class="btn btn-secondary">了解更多</a>
        </div>
    </div>
</div>
```

**特色功能**
```html
<div class="feature-card">
    <div class="feature-icon">🎯</div>
    <h3 class="feature-title">功能标题</h3>
    <p class="feature-description">功能描述</p>
</div>
```

### 2. 关于页面定制

**公司介绍**
```html
<div class="content-text">
    <h2>关于我们</h2>
    <p>公司介绍内容...</p>
</div>
```

**团队成员**
```html
<div class="team-member">
    <div class="member-image">
        <img src="assets/images/team/member.jpg" alt="成员姓名">
    </div>
    <h4 class="member-name">成员姓名</h4>
    <p class="member-role">职位</p>
    <p class="member-description">简介</p>
</div>
```

### 3. 联系页面定制

**联系信息**
```html
<div class="contact-item">
    <div class="contact-icon">📧</div>
    <div class="contact-details">
        <h4>邮箱</h4>
        <p>your-email@example.com</p>
    </div>
</div>
```

## 🎨 样式定制

### 1. 颜色定制

在 `css/main.css` 中修改颜色变量：

```css
:root {
    /* 主要颜色 */
    --primary-color: #2563eb;        /* 主色调 */
    --primary-hover: #1d4ed8;        /* 主色调悬停 */
    --secondary-color: #64748b;      /* 次要色调 */
    --accent-color: #f59e0b;         /* 强调色 */
    
    /* 状态颜色 */
    --success-color: #10b981;        /* 成功 */
    --warning-color: #f59e0b;        /* 警告 */
    --error-color: #ef4444;          /* 错误 */
    
    /* 中性色 */
    --gray-50: #f8fafc;
    --gray-100: #f1f5f9;
    /* ... 更多灰色 */
}
```

### 2. 字体定制

**步骤1：添加字体文件**
将字体文件放置在 `assets/fonts/` 目录中。

**步骤2：定义字体**
```css
@font-face {
    font-family: 'YourFont';
    src: url('/assets/fonts/your-font.woff2') format('woff2'),
         url('/assets/fonts/your-font.woff') format('woff');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
}
```

**步骤3：应用字体**
```css
:root {
    --font-family-sans: 'YourFont', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

### 3. 布局定制

**容器宽度**
```css
:root {
    --container-xl: 1280px;  /* 最大宽度 */
}
```

**间距系统**
```css
:root {
    --spacing-1: 0.25rem;    /* 4px */
    --spacing-2: 0.5rem;     /* 8px */
    --spacing-4: 1rem;       /* 16px */
    /* ... 更多间距 */
}
```

## ⚙️ 功能配置

### 1. 导航菜单

在HTML文件中修改导航结构：

```html
<nav class="navbar-nav">
    <li class="nav-item">
        <a href="index.html" class="nav-link">首页</a>
    </li>
    <li class="nav-item">
        <a href="about.html" class="nav-link">关于我们</a>
    </li>
    <li class="nav-item">
        <a href="services.html" class="nav-link">服务</a>
    </li>
    <li class="nav-item">
        <a href="contact.html" class="nav-link">联系我们</a>
    </li>
</nav>
```

### 2. 联系表单

**表单字段定制**
```html
<div class="form-group">
    <label for="name">姓名 *</label>
    <input type="text" id="name" name="name" required>
</div>

<div class="form-group">
    <label for="email">邮箱 *</label>
    <input type="email" id="email" name="email" required>
</div>

<div class="form-group">
    <label for="subject">主题</label>
    <select id="subject" name="subject">
        <option value="">请选择主题</option>
        <option value="general">一般咨询</option>
        <option value="support">技术支持</option>
        <option value="sales">销售咨询</option>
    </select>
</div>
```

**表单验证**
JavaScript验证已内置，您可以在 `js/main.js` 中自定义验证规则。

### 3. PWA功能

**启用PWA**
1. 确保 `manifest.json` 配置正确
2. 添加服务工作者（可选）
3. 配置图标文件

**manifest.json配置**
```json
{
    "name": "您的应用名称",
    "short_name": "短名称",
    "description": "应用描述",
    "start_url": "/",
    "display": "standalone",
    "background_color": "#ffffff",
    "theme_color": "#2563eb"
}
```

## 📝 内容管理

### 1. 图片管理

**图片规格建议**
- Logo: SVG格式或PNG (256x256px)
- 英雄图片: 1920x1080px
- 特色图片: 800x600px
- 团队照片: 400x400px

**图片优化**
1. 使用适当的格式（JPEG用于照片，PNG用于图标）
2. 压缩图片文件大小
3. 提供多种尺寸（响应式）

### 2. 文本内容

**SEO友好的内容**
- 使用描述性的标题
- 包含相关关键词
- 保持内容原创性
- 定期更新内容

**内容结构**
- 使用适当的标题层级(H1-H6)
- 分段清晰
- 使用列表和要点
- 添加内部链接

## 🔍 SEO设置

### 1. 页面SEO

**每个页面都需要**
```html
<title>页面标题 - 网站名称</title>
<meta name="description" content="页面描述">
<meta name="keywords" content="关键词1,关键词2,关键词3">
<link rel="canonical" href="https://yourdomain.com/page.html">
```

**Open Graph标签**
```html
<meta property="og:title" content="页面标题">
<meta property="og:description" content="页面描述">
<meta property="og:image" content="https://yourdomain.com/assets/images/og-image.jpg">
<meta property="og:url" content="https://yourdomain.com/page.html">
```

### 2. 结构化数据

模板已包含基本的结构化数据，您可以根据业务类型添加更多：

```html
<script type="application/ld+json">
{
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "您的公司名称",
    "url": "https://yourdomain.com",
    "logo": "https://yourdomain.com/assets/images/logo.png"
}
</script>
```

### 3. 网站地图更新

添加新页面时，记得更新 `sitemap.xml`：

```xml
<url>
    <loc>https://yourdomain.com/new-page.html</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
</url>
```

## 🚀 部署指南

### 1. 部署前检查

- [ ] 所有占位符文本已替换
- [ ] 图片文件已优化
- [ ] 配置文件已更新
- [ ] 链接测试正常
- [ ] 表单功能测试
- [ ] 响应式设计测试

### 2. 静态网站托管

**推荐的托管服务**
- Netlify
- Vercel
- GitHub Pages
- Firebase Hosting

**部署步骤**
1. 将所有文件上传到托管服务
2. 配置自定义域名
3. 启用HTTPS
4. 配置重定向规则（如需要）

### 3. 传统Web服务器

**Apache配置**
```apache
# .htaccess文件
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

**Nginx配置**
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}
```

## ❓ 常见问题

### Q1: 如何更改网站颜色主题？

**A:** 编辑 `css/main.css` 文件中的CSS变量：

```css
:root {
    --primary-color: #your-color;
    --secondary-color: #your-secondary-color;
}
```

### Q2: 如何添加新的页面？

**A:** 
1. 复制现有HTML文件
2. 修改内容和meta信息
3. 更新导航菜单
4. 在sitemap.xml中添加新页面

### Q3: 联系表单如何工作？

**A:** 模板包含前端验证，需要配置后端服务来处理表单提交。可以使用：
- PHP脚本
- Node.js服务
- 第三方服务（如Formspree）

### Q4: 如何优化网站速度？

**A:** 
1. 压缩图片
2. 启用浏览器缓存
3. 使用CDN
4. 压缩CSS和JavaScript

### Q5: 如何添加Google Analytics？

**A:** 在 `config.json` 中添加跟踪ID，然后在HTML页面中添加跟踪代码：

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

## 📞 获取帮助

如果您在使用过程中遇到问题：

1. 查看本指南的常见问题部分
2. 检查浏览器控制台的错误信息
3. 验证HTML和CSS语法
4. 查看项目的Issues页面

---

**祝您使用愉快！如果模板对您有帮助，请考虑给项目点个星⭐** 