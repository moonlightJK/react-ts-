import { Card, Form, Input, Button, Switch, Select, message, Divider, Space } from 'antd'
import { SaveOutlined } from '@ant-design/icons'

// 系统设置页 - 纯UI展示，静态假数据，预留函数空壳
export default function Settings() {
  const [basicForm] = Form.useForm()
  const [securityForm] = Form.useForm()

  // 静态系统设置数据
  const basicSettings = {
    siteName: '后台管理系统',
    siteDescription: '轻量化后台管理系统',
    siteLogo: '',
    copyright: '© 2024 Admin System. All rights reserved.'
  }

  const securitySettings = {
    enableRegister: true,
    enableCaptcha: true,
    sessionTimeout: 30,
    passwordMinLength: 6
  }

  // 保存基本设置 - 仅占位函数
  const handleSaveBasic = () => {
    // TODO: 后续添加保存逻辑
    basicForm.validateFields().then(() => {
      message.success('保存成功')
    })
  }

  // 保存安全设置 - 仅占位函数
  const handleSaveSecurity = () => {
    // TODO: 后续添加保存逻辑
    securityForm.validateFields().then(() => {
      message.success('保存成功')
    })
  }

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">系统设置</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 基本设置 */}
        <Card title="基本设置" className="shadow-sm border-0">
          <Form
            form={basicForm}
            layout="vertical"
            initialValues={basicSettings}
          >
            <Form.Item
              name="siteName"
              label="站点名称"
              rules={[{ required: true, message: '请输入站点名称' }]}
            >
              <Input placeholder="请输入站点名称" />
            </Form.Item>
            <Form.Item
              name="siteDescription"
              label="站点描述"
            >
              <Input.TextArea placeholder="请输入站点描述" rows={3} />
            </Form.Item>
            <Form.Item
              name="siteLogo"
              label="站点Logo"
            >
              <Input placeholder="Logo URL" />
            </Form.Item>
            <Form.Item
              name="copyright"
              label="版权信息"
            >
              <Input placeholder="请输入版权信息" />
            </Form.Item>
            <Divider className="my-4" />
            <Form.Item className="!mb-0">
              <Button
                type="primary"
                icon={<SaveOutlined />}
                onClick={handleSaveBasic}
                size="large"
              >
                保存设置
              </Button>
            </Form.Item>
          </Form>
        </Card>

        {/* 安全设置 */}
        <Card title="安全设置" className="shadow-sm border-0">
          <Form
            form={securityForm}
            layout="vertical"
            initialValues={securitySettings}
          >
            <Form.Item
              name="enableRegister"
              label="开启注册"
              valuePropName="checked"
            >
              <Switch />
            </Form.Item>
            <Form.Item
              name="enableCaptcha"
              label="开启验证码"
              valuePropName="checked"
            >
              <Switch />
            </Form.Item>
            <Form.Item
              name="sessionTimeout"
              label="会话超时(分钟)"
              rules={[{ required: true, message: '请输入会话超时时间' }]}
            >
              <Input type="number" placeholder="请输入会话超时时间" />
            </Form.Item>
            <Form.Item
              name="passwordMinLength"
              label="密码最小长度"
              rules={[{ required: true, message: '请输入密码最小长度' }]}
            >
              <Select placeholder="请选择密码最小长度">
                <Select.Option value={6}>6位</Select.Option>
                <Select.Option value={8}>8位</Select.Option>
                <Select.Option value={10}>10位</Select.Option>
                <Select.Option value={12}>12位</Select.Option>
              </Select>
            </Form.Item>
            <Divider className="my-4" />
            <Form.Item className="!mb-0">
              <Space>
                <Button
                  type="primary"
                  icon={<SaveOutlined />}
                  onClick={handleSaveSecurity}
                  size="large"
                >
                  保存设置
                </Button>
              </Space>
            </Form.Item>
          </Form>
        </Card>
      </div>

      {/* 其他设置 */}
      <Card title="其他设置" className="shadow-sm border-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-4 border rounded-lg hover:border-primary transition-colors cursor-pointer">
            <div className="text-lg font-medium text-gray-900 mb-2">邮件设置</div>
            <p className="text-gray-500 text-sm">配置SMTP邮件服务</p>
          </div>
          <div className="p-4 border rounded-lg hover:border-primary transition-colors cursor-pointer">
            <div className="text-lg font-medium text-gray-900 mb-2">存储设置</div>
            <p className="text-gray-500 text-sm">配置文件存储服务</p>
          </div>
          <div className="p-4 border rounded-lg hover:border-primary transition-colors cursor-pointer">
            <div className="text-lg font-medium text-gray-900 mb-2">日志管理</div>
            <p className="text-gray-500 text-sm">查看系统操作日志</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
