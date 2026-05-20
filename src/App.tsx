import { Routes, Route } from 'react-router-dom'
import Layout from '@/components/Layout'
import Login from '@/pages/Login'
import Dashboard from '@/pages/Dashboard'
import UserManagement from '@/pages/UserManagement'
import MenuPermission from '@/pages/MenuPermission'
import Profile from '@/pages/Profile'
import Settings from '@/pages/Settings'
import Forbidden from '@/pages/Forbidden'
import PrivateRoute from './components/PrivateRoute'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/forbidden" element={<Forbidden />} />

      <Route element={<PrivateRoute />}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="permission" element={<MenuPermission />} />
          <Route path="profile" element={<Profile />} />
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
