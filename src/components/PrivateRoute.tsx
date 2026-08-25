import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from '@/store'

// 路由所需角色配置：只有数组中指定的角色才能访问
const routeRoles: Record<string, string[]> = {
  '/users': ['管理员'],
  '/permission': ['管理员'],
  '/settings': ['管理员'],
}

export default function PrivateRoute() {
  const token = localStorage.getItem('token')
  const role = useSelector((state: RootState) => state.auth.role)
  const location = useLocation()

  if (!token) {
    return <Navigate to="/login" replace />
  }

  // 检查当前路径是否需要特定角色
  const requiredRoles = routeRoles[location.pathname]
  if (requiredRoles && role && !requiredRoles.includes(role)) {
    return <Navigate to="/forbidden" replace />
  }

  return <Outlet />
}
