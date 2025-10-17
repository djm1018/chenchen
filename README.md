# 创意动画展示 | Creative Animation Showcase

一个包含多种创意动画效果的互动展示网页，使用 HTML5 Canvas、Three.js 和原生 JavaScript 打造令人惊艳的视觉体验。

An interactive animation showcase webpage featuring multiple creative visual effects, built with HTML5 Canvas, Three.js, and vanilla JavaScript.

## ✨ 特性 | Features

### 🎨 五大动画场景

1. **粒子星空效果**
   - 互动式粒子系统，随鼠标移动响应
   - 粒子之间的动态连接线
   - 点击产生粒子爆发效果
   - 闪烁和发光效果

2. **几何万花筒**
   - 动态旋转的几何图形
   - 多层次万花筒对称效果
   - 多边形、星形、圆形组合
   - 渐变色彩和平滑动画

3. **3D 立方体动画**
   - Three.js 驱动的 3D 场景
   - 可拖拽旋转的立方体和球体
   - 动态光照和材质效果
   - 环绕粒子系统
   - 触摸设备支持

4. **流体波浪效果**
   - 多层次正弦波动画
   - 流动的渐变色彩
   - 动态圆形粒子
   - 平滑的液体般运动

5. **文字特效动画**
   - 粒子化文字效果
   - 鼠标互动排斥力
   - 点击触发爆炸效果
   - 动态发光和大小变化

### 🎯 交互功能

- ✅ 场景切换导航菜单
- ✅ 鼠标移动/点击触发特效
- ✅ 平滑的场景过渡动画
- ✅ 响应式设计，支持移动端
- ✅ 触摸设备手势支持
- ✅ 性能优化的动画循环

## 🚀 快速开始 | Quick Start

### 方式 1：直接打开

1. 克隆或下载本项目
2. 直接用浏览器打开 `index.html` 文件
3. 即可开始体验动画效果

```bash
git clone <your-repo-url>
cd <project-folder>
# 直接在浏览器中打开 index.html
```

### 方式 2：本地服务器（推荐）

为了获得最佳体验，建议使用本地服务器：

```bash
# 使用 Python
python -m http.server 8000

# 使用 Node.js (http-server)
npx http-server

# 使用 PHP
php -S localhost:8000
```

然后访问 `http://localhost:8000`

## 📁 项目结构 | Project Structure

```
.
├── index.html              # 主 HTML 文件
├── style.css               # 全局样式
├── app.js                  # 主应用逻辑和场景管理
├── scenes/                 # 动画场景模块
│   ├── particles.js        # 粒子星空场景
│   ├── geometry.js         # 几何万花筒场景
│   ├── cube3d.js          # 3D 立方体场景
│   ├── waves.js           # 流体波浪场景
│   └── text.js            # 文字特效场景
└── README.md              # 项目说明文档
```

## 🛠️ 技术栈 | Tech Stack

- **HTML5** - 页面结构
- **CSS3** - 样式和过渡动画
- **JavaScript (ES6+)** - 核心逻辑和交互
- **Canvas API** - 2D 图形渲染
- **Three.js** - 3D 图形库 (r128)

## 🎮 使用说明 | Usage

### 导航

- 点击顶部导航栏切换不同场景
- 移动端可点击菜单按钮展开导航

### 交互操作

**粒子星空场景：**
- 移动鼠标查看粒子排斥效果
- 点击屏幕产生粒子爆发

**几何万花筒场景：**
- 自动播放，观赏几何图形的变换

**3D 立方体场景：**
- 拖拽鼠标旋转 3D 物体
- 移动端可使用触摸手势旋转

**流体波浪场景：**
- 自动播放，观赏波浪的流动效果

**文字特效场景：**
- 移动鼠标推动文字粒子
- 点击屏幕产生文字爆炸效果

## 🎨 自定义配置 | Customization

### 修改粒子数量

编辑 `scenes/particles.js`:

```javascript
this.particleCount = 220; // 修改粒子数量
```

### 调整波浪参数

编辑 `scenes/waves.js`:

```javascript
{
    amplitude: 80,        // 波浪高度
    wavelength: 0.006,   // 波长
    speed: 0.03,         // 速度
    yOffset: this.height * 0.3, // 垂直位置
    color: 'rgba(0, 229, 255, 0.4)', // 颜色
}
```

### 更改配色方案

编辑 `style.css` 中的 CSS 变量:

```css
:root {
    --bg-color: #0a0f1f;
    --primary-color: #00e5ff;
    --secondary-color: #ff4dff;
    --accent-color: #ffc107;
}
```

### 修改文字内容

编辑 `scenes/text.js`:

```javascript
const lines = ['Creative', 'Animations']; // 修改显示的文字
```

## 📱 浏览器兼容性 | Browser Compatibility

- ✅ Chrome / Edge (推荐)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ⚠️ IE 不支持

建议使用最新版本的现代浏览器以获得最佳性能。

## ⚡ 性能优化 | Performance

项目已进行以下优化：

- RequestAnimationFrame 动画循环
- 场景切换时暂停未激活的动画
- Canvas 渲染优化
- 响应式 Canvas 尺寸调整
- 移动端触摸事件优化

## 📄 许可证 | License

MIT License - 可自由使用和修改

## 🤝 贡献 | Contributing

欢迎提交 Issue 和 Pull Request！

## 📧 联系方式 | Contact

如有问题或建议，请通过以下方式联系：

- 提交 GitHub Issue
- 发送邮件

## 🌟 致谢 | Acknowledgments

- [Three.js](https://threejs.org/) - 强大的 3D 图形库
- 灵感来源于各种创意编程社区

---

**享受创意动画的视觉盛宴！ | Enjoy the Visual Feast of Creative Animations!** 🎉
