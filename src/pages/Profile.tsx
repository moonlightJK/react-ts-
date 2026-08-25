import { Card, Form, Input, Button, Avatar, message, Upload, Divider } from 'antd'
import { UserOutlined, CameraOutlined, SaveOutlined } from '@ant-design/icons'
import type { UploadProps } from 'antd'

// 个人中心页 - 纯UI展示，静态假数据，预留函数空壳
export default function Profile() {
  const [form] = Form.useForm()
  const [passwordForm] = Form.useForm()

  // 静态用户信息
  const userInfo = {
    name: '管理员',
    email: 'admin@example.com',
    phone: '13800138000',
    role: '超级管理员',
    department: '技术部',
    joinDate: '2023-01-01',
    avatar: ''
  }

  // 头像上传 - 仅占位函数
  const handleAvatarChange: UploadProps['onChange'] = (info) => {
    // TODO: 后续添加头像上传逻辑
    if (info.file.status === 'done') {
      message.success('头像上传成功')
    }
  }

  // 保存基本信息 - 仅占位函数
  const handleSaveProfile = () => {
    // TODO: 后续添加保存逻辑
    form.validateFields().then(() => {
      message.success('保存成功')
    })
  }

  // 修改密码 - 仅占位函数
  const handleChangePassword = () => {
    // TODO: 后续添加修改密码逻辑
    passwordForm.validateFields().then(() => {
      message.success('密码修改成功，请重新登录')
      passwordForm.resetFields()
    })
  }

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">个人中心</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧个人信息卡片 */}
        <div className="lg:col-span-1">
          <Card className="shadow-sm border-0">
            <div className="text-center">
              {/* 头像区域 */}
              <div className="relative inline-block">
                <Avatar size={120} icon={<UserOutlined />} className="bg-primary text-4xl" />
                <Upload
                  showUploadList={false}
                  onChange={handleAvatarChange}
                  className="absolute bottom-0 right-0"
                >
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-blue-600 transition-colors shadow-lg">
                    <CameraOutlined />
                  </div>
                </Upload>
              </div>

              {/* 用户信息 */}
              <div className="mt-6">
                <h3 className="text-xl font-bold text-gray-900">{userInfo.name}</h3>
                <p className="text-gray-500 mt-1">{userInfo.role}</p>
                <div className="flex justify-center gap-2 mt-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">{userInfo.department}</span>
                </div>
              </div>

              <Divider className="my-6" />

              {/* 基础信息列表 */}
              <div className="space-y-3 text-left">
                <div className="flex justify-between">
                  <span className="text-gray-500">邮箱</span>
                  <span className="text-gray-900">{userInfo.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">手机号</span>
                  <span className="text-gray-900">{userInfo.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">入职时间</span>
                  <span className="text-gray-900">{userInfo.joinDate}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* 右侧编辑表单 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 基本信息编辑 */}
          <Card title="基本信息" className="shadow-sm border-0">
            <Form
              form={form}
              layout="vertical"
              initialValues={userInfo}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  name="name"
                  label="姓名"
                  rules={[{ required: true, message: '请输入姓名' }]}
                >
                  <Input placeholder="请输入姓名" />
                </Form.Item>
                <Form.Item
                  name="email"
                  label="邮箱"
                  rules={[
                    { required: true, message: '请输入邮箱' },
                    { type: 'email', message: '请输入有效的邮箱地址' }
                  ]}
                >
                  <Input placeholder="请输入邮箱" />
                </Form.Item>
                <Form.Item
                  name="phone"
                  label="手机号"
                  rules={[
                    { required: true, message: '请输入手机号' },
                    { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' }
                  ]}
                >
                  <Input placeholder="请输入手机号" />
                </Form.Item>
                <Form.Item
                  name="department"
                  label="部门"
                >
                  <Input placeholder="请输入部门" />
                </Form.Item>
              </div>
              <Form.Item className="!mb-0">
                <Button
                  type="primary"
                  icon={<SaveOutlined />}
                  onClick={handleSaveProfile}
                  size="large"
                >
                  保存修改
                </Button>
              </Form.Item>
            </Form>
          </Card>

          {/* 修改密码 */}
          <Card title="修改密码" className="shadow-sm border-0">
            <Form
              form={passwordForm}
              layout="vertical"
            >
              <div className="max-w-md">
                <Form.Item
                  name="oldPassword"
                  label="当前密码"
                  rules={[{ required: true, message: '请输入当前密码' }]}
                >
                  <Input.Password placeholder="请输入当前密码" />
                </Form.Item>
                <Form.Item
                  name="newPassword"
                  label="新密码"
                  rules={[
                    { required: true, message: '请输入新密码' },
                    { min: 6, message: '密码至少6个字符' }
                  ]}
                >
                  <Input.Password placeholder="请输入新密码" />
                </Form.Item>
                <Form.Item
                  name="confirmPassword"
                  label="确认新密码"
                  dependencies={['newPassword']}
                  rules={[
                    { required: true, message: '请确认新密码' },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        if (!value || getFieldValue('newPassword') === value) {
                          return Promise.resolve()
                        }
                        return Promise.reject(new Error('两次输入的密码不一致'))
                      }
                    })
                  ]}
                >
                  <Input.Password placeholder="请确认新密码" />
                </Form.Item>
                <Form.Item className="!mb-0">
                  <Button
                    type="primary"
                    onClick={handleChangePassword}
                    size="large"
                  >
                    修改密码
                  </Button>
                </Form.Item>
              </div>
            </Form>
          </Card>
        </div>
      </div>
    </div>
  )
}
