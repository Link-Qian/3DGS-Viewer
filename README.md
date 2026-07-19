# 3DGS Viewer

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License">
  <img src="https://img.shields.io/badge/Three.js-r170-049ef4.svg" alt="Three.js">
  <img src="https://img.shields.io/badge/3DGS-WebGL-8b5cf6.svg" alt="3DGS">
</p>

<p align="center">
  <strong>通用的 3D Gaussian Splatting 模型展示平台</strong><br>
  地图导航 · 多模型切换 · 交互式浏览 · AI 对话助手
</p>

---

[English](./README_EN.md) | 中文

---

## 简介

3DGS Viewer 是一个轻量级的 Web 端 3D Gaussian Splatting 模型查看器。无需后端、无需数据库，只需启动一个静态文件服务器，即可在浏览器中交互式地浏览和展示您的 3DGS 模型。

无论是文化遗产数字化、场景重建展示，还是技术 demo，都能快速部署使用。

## 特性

- **地图导航** — 首页集成 Leaflet 地图，标记模型地理位置，一键飞入查看详情
- **交互式 3D 浏览** — 鼠标拖拽旋转、右键平移、滚轮缩放，支持自动旋转与重置视角
- **多模型管理** — 同时托管多个 PLY 模型，地图卡片自由切换
- **AI 对话助手** — 兼容 OpenAI / Kimi / DeepSeek 等接口，可配置系统提示词
- **角色助手** — 页面左下角动漫角色欢迎动画，打字机气泡引导
- **响应式布局** — 适配桌面端与移动端，毛玻璃 UI 风格
- **零依赖后端** — 纯静态资源，Node.js 一行命令即可启动

## 快速开始

### 环境要求

- [Node.js](https://nodejs.org/) >= 18
- 现代浏览器（Chrome / Edge / Firefox，需支持 WebGL）

### 1. 克隆仓库

```bash
git clone https://github.com/Link-Qian/3dgs.github.io.git
cd 3dgs.github.io
```

### 2. 放置模型文件

将 `.ply` 格式的 Gaussian Splatting 模型文件放到项目目录下，参考结构：

```
├── my-model/
│   └── 3DGS.ply       # 模型文件
├── another-model/
│   └── 3DGS.ply
```

### 3. 放置角色图片（可选）

页面左下角有一个角色助手，需要在 `images/` 目录下放置角色图片。支持 PNG 格式，可自行替换为任意图片。图片文件名在 `index.html` 的 `characterImages` 数组中配置。

### 4. 配置 AI 对话（可选）

在 `index.html`、`model1.html`、`model2.html` 中设置：

```javascript
const OPENAI_API_KEY = 'sk-your-api-key';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const OPENAI_MODEL = 'gpt-3.5-turbo';
```

支持任何 OpenAI 兼容的 API 服务。

### 5. 启动

```bash
node server.js
```

浏览器打开 `http://localhost:8080`。

## 项目结构

```
3dgs.github.io/
├── index.html                       
├── model1.html                        
├── model2.html                     
├── api_server.py                       # Flask API 服务（语音合成等扩展功能）
├── server.js                           # Node.js 静态服务器
├── README.md                         
├── README_EN.md                    
├── css/
│   ├── home.css                   
│   ├── index.css                 
│   ├── leaflet.css                 
│   └── model.css                     
├── js/
│   ├── gaussian-splats-3d.module.js    # 3DGS 渲染引擎
│   ├── three.module.js                 # Three.js 核心
│   ├── OrbitControls.js                # 轨道控制器
│   ├── PLYLoader.js                    # PLY 加载器
│   ├── home.js                     
│   ├── model1.js                     
│   └── model2.js                    
└── images/                          
```

## 操作指南

### 地图页

| 操作      | 效果            |
| ------- | ------------- |
| 点击地图标记  | 飞入模型位置，弹出详情卡片 |
| 点击右侧卡片  | 进入对应模型展示页     |
| 点击左下角角色 | 打开 AI 对话面板    |
| `Esc`   | 取消选中 / 重置视图   |

### 模型页

| 操作          | 效果         |
| ----------- | ---------- |
| 左键拖拽        | 旋转视角       |
| 右键拖拽        | 平移视角       |
| 滚轮 / +/- 按钮 | 缩放         |
| ⟲ 按钮        | 重置视角       |
| ↻ 按钮        | 自动旋转开关     |
| ↔ 按钮        | 切换到另一模型    |
| 💬 按钮       | 打开 AI 对话面板 |

## 进阶配置

### 添加新模型

1. 将 `.ply` 文件放入新建目录
2. 复制 `model1.html` 为 `model3.html`，修改模型路径与页面标题
3. 在 `index.html` 的模型列表区域和 `js/home.js` 中添加新条目
4. 在导航栏 Dock 中添加对应链接

### 修改默认视角

编辑对应模型页中的 Viewer 配置：

```javascript
const viewer = new GaussianSplats3D.Viewer({
  initialCameraPosition: [0, 0, -2],
  initialCameraLookAt: [0, 0, 0],
  // ...
});
```

### 调整渲染性能

在 Viewer 配置中修改：

```javascript
splatRenderQuality: 0.8,    // 0.1–1.0，值越低越流畅
useWorkers: true,
workerConfig: {
  numWorkers: 4              // 根据 CPU 核心数调整
}
```

### 更换地图瓦片

编辑 `js/home.js` 中的 `L.tileLayer` URL，使用其他地图服务商（OSM、Mapbox 等）。

### Flask API 扩展（可选）

```bash
pip install flask flask-cors edge-tts
python api_server.py
```

提供 `/api/chat`、`/api/chat-with-voice`、`/api/models` 等接口，支持语音合成。

## 常见问题

### 端口被占用

```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# macOS / Linux
lsof -i :8080
kill -9 <PID>
```

### 页面黑屏 / 模型不显示

- 打开浏览器开发者工具查看控制台报错
- 确认 `.ply` 文件路径正确且文件存在
- 确认浏览器支持 WebGL（访问 `chrome://gpu` 或 `about:support` 查看）
- 尝试 `Ctrl + F5` 强制刷新

### 模型加载卡顿

- 降低 `splatRenderQuality`（如 0.3–0.5）
- 减少 `numWorkers` 数量
- 关闭 `dynamicResolution`
- 考虑使用更小的模型文件或降低 PLY 点云密度

### AI 对话无响应

- 确认已正确设置 `OPENAI_API_KEY`
- 检查浏览器控制台是否有 CORS 或网络错误
- 如使用代理/镜像 API，确认 URL 正确且模型名匹配

## 许可证

本项目代码基于 MIT 许可证开源。
