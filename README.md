# 星驰二手车 - 企业官网

一个简洁科技风的二手车企业官网，支持响应式布局、产品展示和表单留资功能。

## 项目结构

```
used-car-website/
├── index.html          # 首页
├── products.html       # 产品页
├── contact.html        # 联系页
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── main.js         # 交互脚本
├── images/             # 图片目录
├── .gitignore          # Git 忽略配置
└── README.md           # 项目说明
```

## 功能特性

### 页面结构
- **首页**：Banner、卖点展示、产品入口、CTA按钮
- **产品页**：车辆列表展示（支持筛选）、产品详情
- **联系页**：留资表单（姓名、电话、公司）、联系方式展示

### 设计要求
- 科技感、简洁风格
- 响应式设计（PC + Mobile）
- 蓝色主色 + 卡片式布局

### 核心功能
- 全站CTA按钮（试用/咨询）
- 留资表单提交（本地存储）
- 固定导航栏
- 产品筛选功能
- 滚动动画效果

## 本地运行

### 方式一：直接打开
直接用浏览器打开 `index.html` 文件即可查看。

### 方式二：本地服务器（推荐）
使用 Python 启动本地服务器：

```bash
# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

然后访问 http://localhost:8080

### 方式三：VS Code Live Server
安装 VS Code 的 Live Server 插件，右键点击 HTML 文件选择 "Open with Live Server"。

## GitLab 推送配置

### 1. 在 GitLab 创建仓库
在 GitLab 上创建一个新的空仓库。

### 2. 配置远程仓库
```bash
# 添加远程仓库（替换为你的 GitLab 仓库地址）
git remote add origin https://gitlab.com/yourusername/used-car-website.git

# 或者使用 SSH
git remote add origin git@gitlab.com:yourusername/used-car-website.git
```

### 3. 提交并推送代码
```bash
# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: 二手车企业官网"

# 推送到 GitLab
git push -u origin main
```

## 技术栈

- HTML5
- CSS3（CSS Variables、Flexbox、Grid、Media Queries）
- JavaScript（ES6+）
- 响应式设计

## 浏览器兼容

- Chrome（推荐）
- Firefox
- Safari
- Edge

## 自定义配置

### 修改联系信息
编辑 `contact.html` 中的联系信息：
- 电话：搜索 `400-888-8888` 替换为实际电话
- 地址：搜索 `XX市XX区XX路XX号` 替换为实际地址
- 邮箱：搜索 `contact@xingchi.com` 替换为实际邮箱

### 修改产品信息
编辑 `products.html` 中的产品卡片，修改车辆信息和图片。

### 表单数据存储
目前表单数据存储在浏览器本地存储（LocalStorage）中。如需接入后端 API，请修改 `js/main.js` 中的 `saveFormData` 函数。

## 许可证

MIT License
