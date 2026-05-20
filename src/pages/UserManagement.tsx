import { useState, useMemo } from 'react'
import { Table, Button, Space, Modal, Form, Input, Select, Switch, Tag, message, Card } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '@/store'
import type { User } from '@/types'
import { addUser, deleteUser, updateusers, toggleUserStatus } from '@/store/slices/user'

// 用户管理页
export default function UserManagement() {
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [searchKeyword, setSearchKeyword] = useState('')
  const [form] = Form.useForm()
  const [searchForm] = Form.useForm()
  const dispatch = useDispatch<AppDispatch>()

  // 从 Redux 获取用户数据
  const users = useSelector((state: RootState) => state.user.permissions)
  const loading = useSelector((state: RootState) => state.user.loading)

  // 按关键词过滤用户
  const filteredUsers = useMemo(() => {
    if (!searchKeyword.trim()) return users
    const kw = searchKeyword.trim().toLowerCase()
    return users.filter(
      u => u.name.includes(kw) || u.email.includes(kw) || u.phone.includes(kw)
    )
  }, [users, searchKeyword])

  // 表格列配置
  const columns = [
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name'
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email'
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      key: 'phone'
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => {
        const roleMap: Record<string, string> = {
          '管理员': 'bg-red-100 text-red-600',
          'VIP用户': 'bg-purple-100 text-purple-600',
          '普通用户': 'bg-blue-100 text-blue-600'
        }
        return (
          <Tag className={roleMap[role] || 'bg-gray-100 text-gray-600'}>
            {role}
          </Tag>
        )
      }
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string, record: User) => (
        <Switch
          checked={status === 'active'}
          onChange={() => handleStatusChange(record)}
        />
      )
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime'
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: User) => (
        <Space size="middle">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record)}
          >
            删除
          </Button>
        </Space>
      )
    }
  ]

  // 打开新增/编辑弹窗
  const showModal = (user?: User) => {
    setEditingUser(user || null)
    if (user) {
      form.setFieldsValue(user)
    } else {
      form.resetFields()
    }
    setIsModalVisible(true)
  }

  // 关闭弹窗
  const handleCancel = () => {
    setIsModalVisible(false)
    setEditingUser(null)
    form.resetFields()
  }

  // 提交表单 - 新增或编辑
  const handleOk = async () => {
    try {
      const values = await form.validateFields()

      if (editingUser) {
        // 编辑用户
        await dispatch(updateusers({
          id: editingUser.id,
          update: values
        }))
        message.success('编辑成功')
      } else {
        // 新增用户
        await dispatch(addUser({
          ...values,
          status: 'active',
          createTime: new Date().toLocaleString()
        }))
        message.success('新增成功')
      }

      setIsModalVisible(false)
      setEditingUser(null)
      form.resetFields()
    } catch (error) {
      console.error('表单验证失败:', error)
    }
  }

  // 编辑用户
  const handleEdit = (user: User) => {
    showModal(user)
  }

  // 删除用户
  const handleDelete = (user: User) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除用户"${user.name}"吗？`,
      onOk: async () => {
        try {
          await dispatch(deleteUser( user.id ))
          message.success('删除成功')
        } catch (error) {
          message.error('删除失败')
        }
      }
    })
  }

  // 状态切换
  const handleStatusChange = (user: User) => {
    dispatch(toggleUserStatus(user.id))
    message.success('状态更新成功')
  }

  // 搜索
  const handleSearch = () => {
    const keyword = searchForm.getFieldValue('keyword')
    if (!keyword) {
      setSearchKeyword('')
      return
    }
    setSearchKeyword(keyword)
  }

  // 重置搜索
  const handleReset = () => {
    searchForm.resetFields()
    setSearchKeyword('')
  }

  return (
    <div className="p-6">
      <Card title="用户管理" extra={
        <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
          新增用户
        </Button>
      }>
        {/* 搜索区域 */}
        <Form form={searchForm} layout="inline" className="mb-4">
          <Form.Item name="keyword">
            <Input placeholder="请输入姓名、邮箱或手机号搜索" prefix={<SearchOutlined />} style={{ width: 300 }} />
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" onClick={handleSearch}>搜索</Button>
              <Button onClick={handleReset}>重置</Button>
            </Space>
          </Form.Item>
        </Form>

        {/* 表格 */}
        <Table
          dataSource={filteredUsers}
          columns={columns}
          rowKey="id"
          loading={loading}
        />

        {/* 新增/编辑弹窗 */}
        <Modal
          title={editingUser ? '编辑用户' : '新增用户'}
          open={isModalVisible}
          onOk={handleOk}
          onCancel={handleCancel}
          okText="确定"
          cancelText="取消"
        >
          <Form form={form} layout="vertical">
            <Form.Item label="姓名" name="name" rules={[{ required: true, message: '请输入姓名' }]}>
              <Input />
            </Form.Item>
            <Form.Item label="邮箱" name="email" rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '请输入有效的邮箱地址' }
            ]}>
              <Input />
            </Form.Item>
            <Form.Item label="手机号" name="phone" rules={[{ required: true, message: '请输入手机号' }]}>
              <Input />
            </Form.Item>
            <Form.Item label="角色" name="role" rules={[{ required: true, message: '请选择角色' }]}>
              <Select>
                <Select.Option value="管理员">管理员</Select.Option>
                <Select.Option value="普通用户">普通用户</Select.Option>
                <Select.Option value="VIP用户">VIP用户</Select.Option>
              </Select>
            </Form.Item>
          </Form>
        </Modal>
      </Card>
    </div>
  )
}