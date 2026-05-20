# Lightweight Admin

轻量化后台管理系统，基于 React 18 + TypeScript + Ant Design 构建。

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

## 功能

- **登录/登出** — JWT Token 认证，路由守卫拦截未登录请求
- **数据看板** — 统计卡片、趋势图表、任务进度、最近订单
- **用户管理** — 增删改查、前端搜索过滤、状态切换
- **权限管理** — 菜单/权限项 CRUD，排序管理，状态开关
- **权限控制** — 侧边栏菜单根据权限动态生成，面包屑自动同步
- **个人中心** — 头像上传、基本信息编辑、密码修改
- **系统设置** — 站点名称/描述/Logo、安全策略配置

## 项目结构

```
src/
├── API/            # API 接口层 (Axios 实例 + 拦截器)
├── components/     # 公共组件 (Layout, PrivateRoute)
├── pages/          # 页面组件
├── store/          # Redux Store (slices)
│   └── slices/     # authSlice, user, permissionSlice
├── types/          # TypeScript 类型定义
├── App.tsx         # 路由配置
└── main.tsx        # 入口文件
```

## 快速启动

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 权限系统

菜单和面包屑由 `permissionSlice` 中的数据驱动：

- 在 `MenuPermission` 页面新增菜单后，侧边栏自动同步
- 关闭菜单项的 `status` 开关会隐藏对应路由入口

权限数据结构见 `src/types/index.ts` 中的 `MenuPermissionItem` 定义。
