# 风影捕手 —— 项目 Mock 数据改造说明

## 项目概述

**风影捕手**（Wind Shadow Catcher）是一个**多模态谣言/虚假信息检测与监测系统**，为全国大学生设计大赛大数据赛道开发。

### 核心功能
- **谣言识别**：支持 URL 链接或手动输入文本+图片，AI 分析真实性
- **谣言监测**：关键词 + 时间范围 + 平台，持续监控谣言动态
- **数据大屏**：3D 中国地图、词云、类别统计、热榜等可视化
- **个人中心**：识别记录、收藏、监测记录管理

### 技术栈
Vue 3 + Vite + Pinia + Element Plus + ECharts 5 + echarts-gl + Axios + SCSS

---

## 改造背景

项目原本对接后端 API（`https://fazhu.icu/api/`），但服务器已停用，项目无法正常运行。本次改造将所有后端接口请求替换为前端 Mock 假数据，使项目可以独立运行和演示。

---

## 改造方案

### 核心思路

通过 Axios 的 `adapter` 机制，在请求发出之前拦截所有 HTTP 调用，直接返回本地假数据，**无需修改任何页面组件和业务逻辑代码**。

### 新增文件

| 文件 | 作用 |
|------|------|
| `src/mock/data.js` | 所有假数据定义（词云、热榜、识别结果、监测列表等） |
| `src/mock/index.js` | Mock 路由器，根据 method + URL 匹配并返回对应假数据 |

### 修改文件

| 文件 | 改动 |
|------|------|
| `src/utils/request.js` | 添加 `USE_MOCK = true` 开关 + 自定义 Axios adapter |

### Mock 开关

在 [src/utils/request.js](src/utils/request.js) 中：

```js
const USE_MOCK = true   // true = 使用假数据，false = 使用真实后端
```

---

## 所有 Mock 接口

### 登录/注册
| 接口 | 方法 | 说明 |
|------|------|------|
| `/login` | GET | 登录（测试账号：`admin` / `123456`） |
| `/register` | POST | 注册（任意数据均可成功） |

### 数据大屏
| 接口 | 方法 | 说明 |
|------|------|------|
| `/nationwide/rumor/WCD` | GET | 全国谣言词云数据 |
| `/nationwide/rumor/category` | GET | 谣言类别统计（12 类） |
| `/nationwide/rumor/list` | GET | 谣言热榜（分页，每页 12 条） |
| `/user/history/monitoring` | GET | 用户监测历史 |

### 谣言识别
| 接口 | 方法 | 说明 |
|------|------|------|
| `/rumor/upload_text` | POST | 手动输入识别（文本+图片） |
| `/rumor/upload_url` | POST | URL 链接识别 |
| `/rumor/crawler_bad/result` | GET | 监测事件库结果 |
| `/rumor/outcome` | GET | 个人识别历史结果 |
| `/collection/insert` | POST | 收藏 |
| `/collection/delete` | POST | 取消收藏 |
| `/browse/:name` | GET | 浏览图片（返回透明占位图） |

### 谣言监测
| 接口 | 方法 | 说明 |
|------|------|------|
| `/rumor/monitoring` | POST | 创建监测任务 |
| `/rumor/crawler_bad` | GET | 监测列表（支持分类/关键词筛选） |
| `/rumor/monitoring/delete` | GET | 删除监测任务 |
| `/rumor/monitoring/data_delete` | GET | 删除监测数据 |

### 个人中心
| 接口 | 方法 | 说明 |
|------|------|------|
| `/user/history/identify` | GET | 识别历史记录 |
| `/user/collection` | GET | 收藏列表 |
| `/user/history/delete` | GET | 删除历史记录 |
| `/user/info` | GET | 个人信息 |

---

## 登录测试账号

- **账号**：`admin`
- **密码**：`123456`

其他任意账号密码会提示"账号或密码错误"。

---

## 遇到并解决的问题

### Bug：登录无响应

**现象**：输入 admin/123456 点击登录后，页面卡在 loading 状态无反应。

**原因**：`mockAdapter` 将原始路径 `/login` 拼接 baseURL 后变成 `https://fazhu.icu/api//login`（双斜杠），导致 mock 路由中的路径匹配 `path === '/login'` 失败，所有请求返回 404，`userLogin()` 中 `res.code` 既不等于 200 也不等于 500，页面一直 loading。

**修复**：
1. `mockAdapter` 直接传递原始路径（`config.url`），不再拼接 baseURL
2. Mock 路由的路径解析兼容完整 URL 和纯路径两种格式，并规范化双斜杠

---

## 启动方式

```bash
cd fengying
pnpm install    # 如未安装依赖
pnpm dev        # 启动开发服务器
```

如需恢复真实后端，将 `src/utils/request.js` 中的 `USE_MOCK` 改为 `false` 即可。

---

## 组件优化记录

### square.vue — TypeScript 类型修复 & ECharts 5 API 适配

**日期**：2026-07-06

**问题**：IDE 中多处红色波浪线标注，涉及类型错误和 ECharts API 不兼容。

#### 修复清单

| # | 问题 | 严重程度 | 修复方式 |
|---|------|----------|----------|
| 1 | `itemStyle.normal` — ECharts 4 写法，ECharts 5 类型定义中 `normal` 已移除 | 🔴 类型错误 | 移除 `normal` 包裹，属性直接写在 `itemStyle` 下 |
| 2 | `emphasis` 嵌套在 `itemStyle` 内部 — ECharts 5 中 `emphasis` 是 series 顶级属性 | 🔴 类型错误 | `emphasis` 提升为 series 顶级属性，内含独立的 `itemStyle` |
| 3 | `let myChart = null` → TS 推断为 `null` 类型 | 🔴 类型错误 | 导入 `ECharts` 类型，声明 `let myChart: ECharts \| null` |
| 4 | `ref(null)` → TS 推断为 `Ref<null>` | 🔴 类型错误 | 改为 `ref<HTMLElement \| null>(null)` |
| 5 | `getOption(data)` 参数隐式 `any` | 🟡 TS 警告 | 定义 `DataItem` 接口，参数声明为 `DataItem[]` |
| 6 | `xAxis.emphasis.axisLabel` — ECharts 5 不支持此嵌套属性 | 🟡 类型警告 | 移除无效的 `emphasis` 配置 |
| 7 | 模板使用 `id="regional"` + 内联 style | 🟢 代码规范 | 改用 class `.regional-chart`，避免多实例重复 ID |
| 8 | `onMounted` 中 `initChart()` 前多余调用 `updateChart()` | 🟢 逻辑冗余 | 移除无效调用（此时 chart 未初始化，调用必走空 return） |

#### ECharts 4 → 5 API 对照

```js
// ❌ ECharts 4 写法（当前版本报类型错误）
itemStyle: {
  normal: {
    color: function (params) { ... },
    borderRadius: 5,
  },
  emphasis: {
    shadowColor: 'rgba(85, 169, 224, 1)',
    shadowBlur: 20,
  },
}

// ✅ ECharts 5 写法
itemStyle: {
  color: function (params) { ... },
  borderRadius: 5,
},
emphasis: {
  itemStyle: {
    shadowColor: 'rgba(85, 169, 224, 1)',
    shadowBlur: 20,
  },
},
```

#### 类型声明要点

```ts
import type { ECharts } from 'echarts'

interface DataItem {
  name: string
  value: number
}

const chartRef = ref<HTMLElement | null>(null)   // 替代 ref(null)
let myChart: ECharts | null = null                 // 替代 let myChart = null
```

> **注**：项目中另有 4 个 `.vue` 文件也使用 `lang="ts"`（words.vue、titles.vue、fileContent.vue、my.vue），如果 IDE 中出现同类红色波浪线，可参照上述方式修复。
