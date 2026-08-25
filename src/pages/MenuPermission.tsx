import { useState } from 'react'
import { Table, Button, Space, Modal, Form, Input, Select, Switch, message, Card } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '@/store'
import {
  addPermission,
  updatePermission,
  deletePermission,
  togglePermissionStatus
} from '@/store/slices/permissionSlice'
import type { MenuPermissionItem } from '@/types'

export default function MenuPermission() {
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuPermissionItem | null>(null)
  const [form] = Form.useForm()
  const dispatch = useDispatch<AppDispatch>()
  
  // 从 Redux 获取权限数据
  const permissions = useSelector((state: RootState) => state.permissions.permissions)
  const loading = useSelector((state: RootState) => state.permissions.loading)

  // 表格列配置
  const columns = [
    {
      title: '菜单名称',
      dataIndex: 'name',
      key: 'name'
    },
    {
      title: '路径',
      dataIndex: 'path',
      key: 'path'
    },
    {
      title: '图标',
      dataIndex: 'icon',
      key: 'icon'
    },
    {
      title: '排序',
      dataIndex: 'sort',
      key: 'sort'
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string, record: MenuPermissionItem) => (
        <Switch
          checked={status === 'active'}
          onChange={() => handleStatusChange(record.id)}
          disabled={loading}
        />
      )
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: MenuPermissionItem) => (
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
  const showModal = (item?: MenuPermissionItem) => {
    setEditingItem(item || null)
    if (item) {
      form.setFieldsValue(item)
    } else {
      form.resetFields()
    }
    setIsModalVisible(true)
  }

  // 关闭弹窗
  const handleCancel = () => {
    setIsModalVisible(false)
    setEditingItem(null)
    form.resetFields()
  }

  // 提交表单
  const handleOk = async () => {
    try {
      const values = await form.validateFields()
      
      if (editingItem) {
        // 编辑模式
        await dispatch(updatePermission({
          id: editingItem.id,
          updates: values
        }))
        message.success('编辑成功')
      } else {
        // 新增模式
        await dispatch(addPermission({
          ...values,
          parentId: values.parentId || null,
          status: 'active'
        }))
        message.success('新增成功')
      }
      
      setIsModalVisible(false)
      setEditingItem(null)
      form.resetFields()
    } catch (error) {
      console.error('表单验证失败:', error)
    }
  }

  // 编辑菜单
  const handleEdit = (item: MenuPermissionItem) => {
    showModal(item)
  }

  // 删除菜单
  const handleDelete = (item: MenuPermissionItem) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除菜单"${item.name}"吗？`,
      okText: '确定',
      cancelText: '取消',
      onOk: async () => {
        try {
          await dispatch(deletePermission(item.id))
          message.success('删除成功')
        } catch (error) {
          message.error('删除失败')
        }
      }
    })
  }

  // 状态切换
  const handleStatusChange = (id: string) => {
    dispatch(togglePermissionStatus(id))
    message.success('状态更新成功')
  }

  return (
    <div className="space-y-6">
      {/* 页面标题和操作区 */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">菜单/权限管理</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => showModal()}
          size="large"
          disabled={loading}
        >
          新增菜单
        </Button>
      </div>

      {/* 表格区域 */}
      <Card className="shadow-sm border-0">
        <Table
          dataSource={permissions}
          columns={columns}
          rowKey="id"
          pagination={false}
          size="middle"
          loading={loading}
        />
      </Card>

      {/* 新增/编辑弹窗 */}
      <Modal
        title={editingItem ? '编辑菜单' : '新增菜单'}
        open={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="确定"
        cancelText="取消"
        width={600}
        confirmLoading={loading}
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{ sort: 1, status: 'active' }}
        >
          <Form.Item
            name="name"
            label="菜单名称"
            rules={[{ required: true, message: '请输入菜单名称' }]}
          >
            <Input placeholder="请输入菜单名称" />
          </Form.Item>
          <Form.Item
            name="path"
            label="路由路径"
            rules={[{ required: true, message: '请输入路由路径' }]}
          >
            <Input placeholder="例如：/users" />
          </Form.Item>
          <Form.Item
            name="icon"
            label="图标"
          >
            <Input placeholder="例如:UserOutlined" />
          </Form.Item>
          <Form.Item
            name="parentId"
            label="上级菜单"
          >
            <Select placeholder="请选择上级菜单" allowClear>
              {permissions.map(item => (
                <Select.Option key={item.id} value={item.id}>
                  {item.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="sort"
            label="排序"
            rules={[{ required: true, message: '请输入排序' }]}
          >
            <Input type="number" placeholder="请输入排序" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
