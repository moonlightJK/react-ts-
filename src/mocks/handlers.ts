import { http, HttpResponse } from 'msw'
import type { User, MenuPermissionItem } from '@/types'

// 内存中的 mock 数据仓库
let users: User[] = [
  { id: '1', name: '张三', email: 'zhangsan@example.com', phone: '13800138000', role: '管理员', status: 'active', createTime: '2024-01-01 10:00:00' },
  { id: '2', name: '李四', email: 'lisi@example.com', phone: '13800138001', role: '普通用户', status: 'inactive', createTime: '2024-01-02 11:00:00' },
  { id: '3', name: '王五', email: 'wangwu@example.com', phone: '13800138002', role: 'VIP用户', status: 'active', createTime: '2024-01-03 12:00:00' },
  { id: '4', name: '赵六', email: 'zhaoliu@example.com', phone: '13800138003', role: '普通用户', status: 'active', createTime: '2024-01-04 13:00:00' },
]

let permissions: MenuPermissionItem[] = [
  { id: '1', name: '首页数据看板', path: '/', icon: 'DashboardOutlined', parentId: null, sort: 1, status: 'active' },
  { id: '2', name: '用户管理', path: '/users', icon: 'UserOutlined', parentId: null, sort: 2, status: 'active' },
  { id: '3', name: '菜单/权限管理', path: '/permission', icon: 'SafetyCertificateOutlined', parentId: null, sort: 3, status: 'active' },
  { id: '4', name: '个人中心', path: '/profile', icon: 'UserOutlined', parentId: null, sort: 4, status: 'active' },
  { id: '5', name: '系统设置', path: '/settings', icon: 'SettingOutlined', parentId: null, sort: 5, status: 'active' },
]

const delay = () => new Promise(r => setTimeout(r, 300))

export const handlers = [
  // ======================== 登录 ========================
  http.post('/api/login', async ({ request }) => {
    await delay()
    const body = await request.json() as { username: string; password: string }
    if (body.username && body.password && body.password.length >= 6) {
      // 根据用户名查找用户，返回其角色
      const user = users.find(u => u.name === body.username)
      const role = user?.role || '普通用户'
      return HttpResponse.json({
        code: 0,
        msg: 'success',
        data: { token: `token-${Date.now()}`, role },
      })
    }
    return HttpResponse.json({ code: 401, msg: '账号或密码错误' }, { status: 401 })
  }),

  // ======================== 用户 CRUD ========================
  http.get('/api/users', async () => {
    await delay()
    return HttpResponse.json({ code: 0, data: users })
  }),

  http.post('/api/users', async ({ request }) => {
    await delay()
    const body = await request.json() as Omit<User, 'id'>
    const newUser: User = { ...body, id: Date.now().toString() }
    users.push(newUser)
    return HttpResponse.json({ code: 0, data: newUser })
  }),

  http.put('/api/users/:id', async ({ request, params }) => {
    await delay()
    const body = await request.json() as Partial<User>
    const index = users.findIndex(u => u.id === params.id)
    if (index === -1) return HttpResponse.json({ code: 404, msg: '用户不存在' }, { status: 404 })
    users[index] = { ...users[index], ...body }
    return HttpResponse.json({ code: 0, data: users[index] })
  }),

  http.delete('/api/users/:id', async ({ params }) => {
    await delay()
    users = users.filter(u => u.id !== params.id)
    return HttpResponse.json({ code: 0, msg: '删除成功' })
  }),

  // ======================== 权限/菜单 CRUD ========================
  http.get('/api/permissions', async () => {
    await delay()
    return HttpResponse.json({ code: 0, data: permissions })
  }),

  http.post('/api/permissions', async ({ request }) => {
    await delay()
    const body = await request.json() as Omit<MenuPermissionItem, 'id'>
    const maxId = Math.max(...permissions.map(p => parseInt(p.id)), 0)
    const newItem: MenuPermissionItem = { ...body, id: String(maxId + 1) }
    permissions.push(newItem)
    permissions.sort((a, b) => a.sort - b.sort)
    return HttpResponse.json({ code: 0, data: newItem })
  }),

  http.put('/api/permissions/:id', async ({ request, params }) => {
    await delay()
    const body = await request.json() as Partial<MenuPermissionItem>
    const index = permissions.findIndex(p => p.id === params.id)
    if (index === -1) return HttpResponse.json({ code: 404, msg: '权限不存在' }, { status: 404 })
    permissions[index] = { ...permissions[index], ...body }
    permissions.sort((a, b) => a.sort - b.sort)
    return HttpResponse.json({ code: 0, data: permissions[index] })
  }),

  http.delete('/api/permissions/:id', async ({ params }) => {
    await delay()
    permissions = permissions.filter(p => p.id !== params.id)
    return HttpResponse.json({ code: 0, msg: '删除成功' })
  }),
]
