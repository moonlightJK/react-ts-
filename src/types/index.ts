// 菜单类型定义
export interface MenuItem {
  key: string
  label: string
  icon?: React.ReactNode
  children?: MenuItem[]
}

// 用户数据类型定义
export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: string
  status: 'active' | 'inactive'
  createTime: string
}

// 菜单权限数据类型定义
export interface MenuPermissionItem {
  id: string
  name: string
  path: string
  icon: string
  parentId: string | null
  sort: number
  status: 'active' | 'inactive'
}

// 统计卡片数据类型定义
export interface StatCardData {
  title: string
  value: string | number
  icon: React.ReactNode
  color: string
  trend?: string
}
