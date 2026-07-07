# 风影捕手 (Wind Shadow Catcher)

**多模态谣言/虚假信息检测与监测系统**

为全国大学生设计大赛大数据赛道开发。系统支持谣言智能识别、关键词监测追踪以及数据可视化大屏，帮助用户快速甄别网络信息真伪。

## 核心功能

- **谣言识别** — 支持 URL 链接分析或手动输入文本+图片，AI 多模态分析真实性
- **谣言监测** — 按关键词 + 时间范围 + 平台持续监控谣言动态
- **数据大屏** — 3D 中国地图、词云、类别统计、热榜等全屏可视化
- **个人中心** — 识别记录、收藏、监测记录统一管理

## 技术栈

| 层级 | 技术 |
|------|------|
| 框架 | Vue 3 (Composition API) |
| 构建 | Vite |
| 状态管理 | Pinia |
| UI 组件 | Element Plus |
| 可视化 | ECharts 5 + echarts-gl + echarts-liquidfill |
| 网络请求 | Axios |
| 样式 | SCSS |
| 语言 | JavaScript / TypeScript |

## 快速开始

```bash
pnpm install
pnpm dev
```

开发服务器默认运行在 `http://localhost:5173`。

登录测试账号：**admin** / **123456**

## 项目结构

```
src/
├── api/          # HTTP 接口封装
├── assets/       # 静态资源（图片、字体、地图 JSON）
├── components/   # 通用组件
├── composable/   # 组合式函数
├── mock/         # 前端 Mock 数据（开发/演示用）
├── router/       # 路由配置
├── stores/       # Pinia 状态管理
├── utils/        # 工具函数
└── views/        # 页面视图
```

## Mock 数据

项目默认使用前端 Mock 数据运行，无需后端服务。如需对接真实后端，修改 `src/utils/request.js` 中的 `USE_MOCK` 为 `false` 即可。

详细 Mock 接口文档见 [MOCK_README.md](./MOCK_README.md)。

## License

MIT
