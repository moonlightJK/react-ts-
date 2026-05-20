# Lightweight Admin

轻量化后台管理系统，React 18 + TypeScript + Ant Design + ECharts。

## 技术栈

| 类型 | 技术 |
|------|------|
| 框架 | React 18 + TypeScript |
| 构建 | Vite 5 |
| UI 组件 | Ant Design 6 |
| 样式 | Tailwind CSS 3 |
| 状态管理 | Redux Toolkit |
| 路由 | React Router 6 |
| HTTP | Axios |
| Mock | MSW (Mock Service Worker) |
| 图表 | ECharts |
| 测试 | Vitest + React Testing Library |

## 功能

- **登录/登出** — JWT Token 认证，路由守卫拦截未登录请求
- **RBAC 权限控制** — 管理员可访问全部页面，普通用户仅看板和个人中心
- **动态菜单** — 侧边栏和面包屑由 Redux 权限数据驱动，实时同步
- **数据看板** — 统计卡片、ECharts 柱状图（周趋势对比）、环形图（任务完成率）、最近订单
- **用户管理** — 增删改查、前端搜索过滤、状态切换
- **权限管理** — 菜单/权限项 CRUD，排序管理，状态开关
- **个人中心** — 头像上传、基本信息编辑、密码修改
- **系统设置** — 站点名称/描述/Logo、安全策略配置

## 项目结构

```
src/
├── API/            # API 接口层 (Axios + 拦截器)
├── components/     # Layout, PrivateRoute
├── mocks/          # MSW mock handlers
├── pages/          # 页面组件
├── store/slices/   # Redux Toolkit slices
├── test/           # 测试文件
├── types/          # TypeScript 类型定义
├── App.tsx         # 路由配置
└── main.tsx        # 入口 + MSW 启动
```

## 快速启动

```bash
npm install
npm run dev        # 开发服务器 (含 MSW)
npm run build      # 生产构建
npm test           # 运行测试
```

## 测试账号

| 用户名 | 角色 |
|--------|------|
| 张三 | 管理员 |
| 李四 | 普通用户 |
| 王五 | VIP用户 |

密码任意 6 位以上即可。

## 角色权限

| 路由 | 管理员 | 普通/VIP |
|------|:-----:|:-------:|
| / (看板) | OK | OK |
| /users (用户管理) | OK | 403 |
| /permission (权限管理) | OK | 403 |
| /profile (个人中心) | OK | OK |
| /settings (系统设置) | OK | 403 |

## API 层

开发环境使用 [MSW](https://mswjs.io/) 在 Service Worker 层拦截 `/api/*` 请求，返回 mock 数据。Redux 通过 `createAsyncThunk` 发起真实 HTTP 请求，将来切换后端只需关闭 MSW，前端代码无需改动。
