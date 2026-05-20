import { useState, useEffect } from 'react'
import { Form, Input, Button, Card, Typography, message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { useDispatch } from 'react-redux'
import { getLoginAPI } from '@/API/aois'
import { setAuth } from '@/store/slices/authSlice'

const { Title } = Typography

const Login = () => {
  const [loading, setLoading] = useState(false)
  const [form] = Form.useForm()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) navigate('/')
  }, [navigate])

  const handleSubmit = async (values: { username: string; password: string }) => {
    setLoading(true)
    try {
      const res = await getLoginAPI(values)
      const token = res?.data?.token
      const role = res?.data?.role

      if (token) {
        message.success(`登录成功，当前角色：${role}`)
        dispatch(setAuth({ token, role: role || '普通用户' }))
        localStorage.setItem('username', values.username)
        setTimeout(() => navigate('/'), 300)
      } else {
        message.error('登录失败：账号或密码错误')
      }
    } catch {
      message.error('网络异常，请稍后重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md shadow-lg">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-500 rounded-xl mb-4">
            <UserOutlined className="text-xl text-white" />
          </div>
          <Title level={3}>后台管理系统</Title>
        </div>

        <Form form={form} onFinish={handleSubmit} layout="vertical" size="large">
          <Form.Item
            name="username"
            label="用户名"
            rules={[{ required: true }, { min: 3 }]}
          >
            <Input prefix={<UserOutlined />} placeholder="请输入用户名" />
          </Form.Item>

          <Form.Item
            name="password"
            label="密码"
            rules={[{ required: true }, { min: 6 }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="请输入密码" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block>
              登录
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Login