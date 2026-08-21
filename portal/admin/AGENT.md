# AGENT.md

本文件为 Codex / Claude Code / Cursor 在 `portal/llmgp` 中工作时提供指导。

## 项目概述

`portal/llmgp` 是 **LLMG Proxy Service** 的管理端前端（Portal）。

| 角色 | 路径 | 说明 |
|------|------|------|
| **本仓库（前端）** | `portal/llmgp` | Vue 3 管理后台 |
| **对应后端** | `server/apps/llmgps` | 代理服务（Admin / Login / LLM 协议入口 / Portal 静态资源） |
| **接口契约** | `server/apps/llmgps/swag/` | Swag 生成的 Swagger 2.0 文档 |

本前端只对接 **管理端与登录** 接口（`/login`、`/admin/*`、`/health`）。  
`/llmg/openai/*`、`/llmg/anthropic/*` 是给 LLM 客户端走的协议代理，**不要**在 Portal 里封装或调用。

生产环境由 `llmgps` 嵌入前端构建产物并同域托管（History 模式 SPA）；开发环境通过 Vite 把 API 代理到后端。

## 主要技术栈

- **框架**：Vue 3 + TypeScript + Composition API（`<script setup>`）
- **UI**：Element Plus，图标 `@element-plus/icons-vue`
- **路由**：Vue Router 4，History 模式
- **状态**：Pinia（禁止 Vuex）
- **HTTP**：Axios（必须走统一封装客户端）
- **构建**：Vite（禁止 Webpack）
- **样式**：SCSS，页面样式使用 scoped SCSS
- **时间**：dayjs（禁止 moment.js）
- **图表**：Apache ECharts（按需）
- **国际化**：vue-i18n（`zh-CN` / `en-US`）

🚫 **禁止使用 Vue 2 Options API**

## 与后端的关系

```
portal/llmgp          ──build──►  dist/
                                      │
server/apps/llmgps                    │
  cmd/                 进程入口        │
  internal/module/
    login/             POST /login    │
    admin/             /admin/*       │
    heath/             GET /health    │
    llmg/              /llmg/*（非 Portal 接口）
    swag/              Swagger UI
    portal/            托管前端静态资源 ◄─┘
  swag/                swagger.yaml / swagger.json / docs.go
```

- 后端默认监听 `http://localhost:9080`（见 `cmd/main.go` 的 `@host` 与服务配置）。
- Admin 接口使用 JWT：请求头 `Authorization: Bearer {token}`。
- 统一响应体：`{ "code": number, "msg": string, "err": string, "data": any }`。
- 列表类接口约定：`POST /list`（分页）、`POST /query`（条件查询），另有标准 CRUD 与 `PUT /:id/enable|disable`。
- 后端 API 变更后，在 `server/apps/llmgps` 执行 `make swag` 重新生成文档，再同步前端客户端。

`swag/` 在仓库根 `.gitignore` 中被忽略；本地若缺失，先 `make swag` 再生成前端类型。

## API 接口契约

- **规范**：Swagger 2.0（swaggo），不是 OpenAPI 3.x。
- **源文件**（以后端生成为准，禁止手写 DTO 替代）：
  - `server/apps/llmgps/swag/swagger.yaml`
  - `server/apps/llmgps/swag/swagger.json`
- 使用 **openapi-typescript-codegen** 从上述文件生成 Axios 客户端与类型。
- 生成结果直接写入 `src/api/`（公共入口、core、models）与 `src/api/module/`（按后端模块 / Swagger tag 拆分的 service）。
- **`src/api/` 下全部是 Swagger 生成代码，禁止人工修改**；后端接口变更后重新生成并覆盖，不要在此目录加手写封装或拦截器。

生成示例（在 `portal/llmgp` 目录执行）：

```bash
npx openapi-typescript-codegen \
  --input ../../server/apps/llmgps/swag/swagger.json \
  --output ./src/api \
  --client axios
```

重新生成 Swagger（在 `server/apps/llmgps` 目录执行）：

```bash
make swag
```

### Portal 应对接的接口

| 模块 | 路径前缀 | Swagger Tag | 说明 |
|------|----------|-------------|------|
| 登录 | `POST /login` | `login` | 用户名/密码换 JWT；无需 Bearer |
| 健康检查 | `GET /health` | `health` | 可选 |
| 系统用户 | `/admin/system/user` | `system-users` | 用户 CRUD、改密、启停 |
| 网关 API | `/admin/gateway/api` | `gateway-apis` | |
| 网关 API 模型 | `/admin/gateway/api/model` | `gateway-api-models` | |
| 网关模型 | `/admin/gateway/model` | `gateway-models` | |
| 供应商 | `/admin/provider` | `providers` | |
| 供应商账号 | `/admin/provider/account` | `provider-accounts` | |
| 供应商 API | `/admin/provider/api` | `provider-apis` | |
| 供应商 API 模型 | `/admin/provider/api/model` | `provider-api-models` | |
| 供应商模型 | `/admin/provider/model` | `provider-models` | |
| API 模型路由 | `/admin/route/api/model` | `api-model-routes` | |
| 代理对象 | `/admin/proxy/api/object` | `proxy-api-objects` | 查询类 |
| 代理路由 | `/admin/proxy/api/route` | `proxy-api-routes` | 查询类 |

登录请求体为 `{ "user", "pwd" }`，成功 `data` 含 `{ token, expires_at, user }`。  
Axios 拦截器应在 `code === 200` 时取出 `data`，非 200 / HTTP 401 时统一提示并按需跳转登录。

## 项目结构

```text
portal/llmgp/
├── public/                 # 静态公共资源
├── src/
│   ├── api/                # Swagger 生成的 API 客户端（禁止手改）
│   │   └── module/         # 按后端模块生成的 service
│   ├── assets/             # 静态资源
│   │   ├── icon/
│   │   ├── image/
│   │   └── style/          # 全局样式入口
│   ├── components/         # 可复用组件
│   ├── config/             # 前端配置（环境、常量）
│   ├── directives/         # 自定义指令
│   ├── hooks/              # 组合式函数
│   ├── i18n/               # 国际化
│   │   └── locales/
│   │       ├── en-US/
│   │       └── zh-CN/
│   ├── layout/             # 布局壳
│   │   └── components/     # 侧栏 / 顶栏 / 面包屑等
│   ├── router/
│   │   ├── index.ts        # 路由实例
│   │   ├── guard.ts        # 导航守卫（登录态等）
│   │   └── module/         # 按业务拆分的路由表
│   ├── store/              # Pinia
│   │   └── module/         # 如 user
│   ├── types/              # 仅放非契约的前端类型；API DTO 用生成代码
│   ├── utils/              # 工具函数
│   ├── views/              # 页面视图（不含业务逻辑）
│   ├── App.vue
│   └── main.ts
└── AGENT.md
```

## 编码规范

- 使用严格的 **TypeScript**。
- 优先使用 **组合式函数**，禁止 mixins。
- 组件保持单一职责；页面组件（`views/`）只负责组装，不写业务逻辑。
- 接口调用只使用 `api/` 中的生成客户端；Axios 实例、拦截器等手写封装放在 `utils/`（或 `hooks/`），**不要**写进 `api/`。
- 可复用逻辑放 `hooks/`；跨页状态放 `store/`。
- 优先 **async/await**，避免链式 Promise。
- 优先使用 Element Plus 官方组件，避免重复造轮子。
- 文案走 i18n，不要在视图里写死中英文字符串（开发占位除外）。
- 文档（`.md`）正文用中文；代码注释用英文。

### 样式

- 页面样式必须使用 **scoped SCSS**。
- 布局与容器尺寸优先使用比例 / 弹性单位（`%`、`flex`、`fr`、`vh`/`vw`、`rem`/`em`）。
- 仅在语义明确且尺寸固定的场景使用像素（如 `1px` 边框、图标尺寸、阴影偏移）。
- 页面级容器应通过 flex 高度链或 `height: 100%` 撑满可用空间，避免 `calc(100vh - Npx)` 等魔法数字。
- 列表、卡片、表格等主内容区须随容器伸缩，少用内联固定 `width` / `height`。

### 路由与鉴权

- 未登录访问需鉴权页时，跳转登录并保留 redirect。
- Token 与用户信息由 `store/module/user` 管理；请求拦截器自动带 `Authorization`。
- 401 时清理登录态并跳转登录页。

## 开发约定

- Vite 开发服务器将 `/login`、`/admin`、`/health`、`/swagger` 代理到 `http://localhost:9080`。
- 前端 History 路由由后端 `portal` 模块做 SPA fallback；新增后端 API 前缀时需同步后端 `portal` 的 backend path 白名单。
- 构建产物供 `llmgps` 嵌入；在 `server/apps/llmgps` 下可通过 `make portal` 构建并拷贝 dist（前端根目录为 `portal/llmgp`）。
