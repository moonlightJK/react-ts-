import React, { useState, useMemo } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu, Avatar, Dropdown, Badge, Breadcrumb, message } from 'antd'
import {
  DashboardOutlined,
  UserOutlined,
  SettingOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  BellOutlined,
  SafetyCertificateOutlined,
  LogoutOutlined
} from '@ant-design/icons'
import type { MenuProps } from 'antd'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '@/store'
import { logout } from '@/store/slices/authSlice'

const { Header, Sider, Content } = Layout

// 字符串到图标组件的映射
const iconMap: Record<string, React.ReactNode> = {
  DashboardOutlined: <DashboardOutlined />,
  UserOutlined: <UserOutlined />,
  SafetyCertificateOutlined: <SafetyCertificateOutlined />,
  SettingOutlined: <SettingOutlined />,
}

export default function LayoutComponent() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()

  // 从 Redux 获取权限数据，动态生成菜单和面包屑
  const permissions = useSelector((state: RootState) => state.permissions.permissions)

  const { menuItems, breadcrumbMap } = useMemo(() => {
    const activePermissions = permissions
      .filter(p => p.status === 'active')
      .sort((a, b) => a.sort - b.sort)

    const items: MenuProps['items'] = activePermissions.map(p => ({
      key: p.path,
      icon: iconMap[p.icon] || <SettingOutlined />,
      label: p.name,
    }))

    const map: Record<string, string> = {}
    activePermissions.forEach(p => {
      map[p.path] = p.name
    })

    return { menuItems: items, breadcrumbMap: map }
  }, [permissions])

  // 菜单点击事件
  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    navigate(key)
  }

  // 头像下拉菜单配置
  const userDropdownItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人中心',
      onClick: () => {
        navigate('/profile')
      },
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '系统设置',
      onClick: () => {
        navigate('/settings')
      },
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: () => {
        dispatch(logout())
        message.success('退出成功！')
        navigate('/login')
      },
    },
  ]

  return (
    <Layout className="min-h-screen">
      {/* 左侧侧边栏 */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        className="bg-dark-800"
        width={240}
      >
        {/* Logo区域 */}
        <div className="h-16 flex items-center justify-center bg-dark-800 border-b border-gray-700">
          <h1 className={`text-white font-bold transition-all duration-300 ${collapsed ? 'text-lg' : 'text-xl'}`}>
            {collapsed ? 'Admin' : '后台管理系统'}
          </h1>
        </div>

        {/* 菜单区域 */}
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
          className="border-none bg-dark-800"
        />
      </Sider>

      <Layout>
        {/* 顶部导航 */}
        <Header className="flex items-center justify-between px-6 bg-white shadow-sm h-16">
          {/* 左侧折叠按钮 */}
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-600 hover:text-primary transition-colors text-xl"
          >
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </button>

          {/* 右侧操作区 */}
          <div className="flex items-center gap-4">
            {/* 消息通知 */}
            <Badge count={5} size="small">
              <BellOutlined className="text-xl text-gray-600 hover:text-primary cursor-pointer transition-colors" />
            </Badge>

            {/* 用户头像下拉 */}
            <Dropdown menu={{ items: userDropdownItems }} placement="bottomRight">
              <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors">
                <Avatar size={36} icon={<UserOutlined />} className="bg-primary" />
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900">管理员</p>
                  <p className="text-xs text-gray-500">admin@example.com</p>
                </div>
              </div>
            </Dropdown>
          </div>
        </Header>

        {/* 面包屑导航 */}
        <div className="px-6 py-4 bg-white border-b">
          <Breadcrumb>
            <Breadcrumb.Item>首页</Breadcrumb.Item>
            <Breadcrumb.Item>{breadcrumbMap[location.pathname] || '页面'}</Breadcrumb.Item>
          </Breadcrumb>
        </div>

        {/* 主内容区 */}
        <Content className="p-6 bg-gray-50">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
