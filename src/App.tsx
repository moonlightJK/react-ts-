import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/Layout'
import Login from '@/pages/Login'
import Dashboard from '@/pages/Dashboard'
import UserManagement from '@/pages/UserManagement'
import MenuPermission from '@/pages/MenuPermission'
import Profile from '@/pages/Profile'
import Settings from '@/pages/Settings'
import PrivateRoute from './components/PrivateRoute'

// 路由配置 - 仅配置页面路由结构，不做路由守卫、权限逻辑
function App() {
  return (
    <Routes>
      
      {/* 登录页 */}
      <Route path="/login" element={<Login />} />

      <Route element={<PrivateRoute />}>
      
      {/* 后台布局路由 */}
      <Route path="/" element={<Layout />}>
        {/* 首页数据看板 */}
        <Route index element={<Dashboard />} />
        {/* 用户管理页 */}
        <Route path="users" element={<UserManagement />} />
        {/* 菜单/权限管理页 */}
        <Route path="permission" element={<MenuPermission />} />
        {/* 个人中心页 */}
        <Route path="profile" element={<Profile />} />
        {/* 系统设置页 */}
        <Route path="settings" element={<Settings />} />
      </Route>
      </Route>
    </Routes>
  )
}
// //路由守卫
// const navigate = useNavigate()
// const token = localStorage.getItem('token')
// if(!localStorage.getItem('token')){
//  navigate('/login')
// }






export default App
