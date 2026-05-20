import { Card, Row, Col, Statistic, Table, Progress } from 'antd'
import {
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  CheckCircleOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined
} from '@ant-design/icons'
import type { StatCardData } from '@/types'

// 首页数据看板 - 纯UI展示，静态假数据
export default function Dashboard() {
  // 统计卡片静态数据
  const statCards: StatCardData[] = [
    {
      title: '总用户数',
      value: 12345,
      icon: <UserOutlined />,
      color: 'bg-blue-500',
      trend: '+12.5%'
    },
    {
      title: '订单总数',
      value: 8956,
      icon: <ShoppingCartOutlined />,
      color: 'bg-green-500',
      trend: '+8.3%'
    },
    {
      title: '总收入',
      value: '¥2,568,900',
      icon: <DollarOutlined />,
      color: 'bg-purple-500',
      trend: '+15.2%'
    },
    {
      title: '完成率',
      value: '92.5%',
      icon: <CheckCircleOutlined />,
      color: 'bg-orange-500',
      trend: '-2.1%'
    }
  ]

  // 最近订单静态数据
  const recentOrders = [
    {
      key: '1',
      orderNo: 'ORD20240401001',
      userName: '张三',
      amount: 2899,
      status: '已完成',
      createTime: '2024-04-01 09:30:00'
    },
    {
      key: '2',
      orderNo: 'ORD20240401002',
      userName: '李四',
      amount: 1599,
      status: '进行中',
      createTime: '2024-04-01 10:15:00'
    },
    {
      key: '3',
      orderNo: 'ORD20240401003',
      userName: '王五',
      amount: 3299,
      status: '待支付',
      createTime: '2024-04-01 11:00:00'
    },
    {
      key: '4',
      orderNo: 'ORD20240401004',
      userName: '赵六',
      amount: 899,
      status: '已取消',
      createTime: '2024-04-01 11:30:00'
    },
    {
      key: '5',
      orderNo: 'ORD20240401005',
      userName: '钱七',
      amount: 4599,
      status: '已完成',
      createTime: '2024-04-01 12:00:00'
    }
  ]

  // 表格列配置
  const columns = [
    {
      title: '订单号',
      dataIndex: 'orderNo',
      key: 'orderNo'
    },
    {
      title: '用户',
      dataIndex: 'userName',
      key: 'userName'
    },
    {
      title: '金额',
      dataIndex: 'amount',
      key: 'amount',
      render: (text: number) => `¥${text}`
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusMap: Record<string, string> = {
          '已完成': 'text-green-600 bg-green-50',
          '进行中': 'text-blue-600 bg-blue-50',
          '待支付': 'text-orange-600 bg-orange-50',
          '已取消': 'text-red-600 bg-red-50'
        }
        return (
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusMap[status]}`}>
            {status}
          </span>
        )
      }
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime'
    }
  ]

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">首页数据看板</h1>
      </div>

      {/* 统计卡片区域 */}
      <Row gutter={[16, 16]}>
        {statCards.map((card, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card className="shadow-sm hover:shadow-md transition-shadow border-0">
              <div className="flex items-center justify-between">
                <div>
                  <Statistic
                    title={<span className="text-gray-500 text-sm">{card.title}</span>}
                    value={card.value}
                    valueStyle={{ color: '#1f2937', fontWeight: 600 }}
                  />
                  {card.trend && (
                    <div className={`mt-2 flex items-center text-sm ${card.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {card.trend.startsWith('+') ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                      <span className="ml-1">{card.trend}</span>
                    </div>
                  )}
                </div>
                <div className={`${card.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg`}>
                  {card.icon}
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 图表和数据区域 */}
      <Row gutter={[16, 16]}>
        {/* 简易图表容器 - 左侧 */}
        <Col xs={24} lg={12}>
          <Card title="数据趋势" className="shadow-sm border-0" extra={
            <div className="flex gap-2">
              <span className="inline-block w-3 h-3 bg-blue-500 rounded-full"></span>
              <span className="text-sm text-gray-600">本周</span>
              <span className="inline-block w-3 h-3 bg-green-500 rounded-full ml-4"></span>
              <span className="text-sm text-gray-600">上周</span>
            </div>
          }>
            {/* 图表占位容器 - 后续可替换为真实图表 */}
            <div className="h-64 flex items-end justify-around gap-2 bg-gray-50 rounded-lg p-4">
              {[65, 45, 75, 55, 85, 70, 90].map((height, i) => (
                <div key={i} className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-full bg-blue-200 rounded-t-lg transition-all hover:bg-blue-300" style={{ height: `${height}%` }}></div>
                  <span className="text-xs text-gray-500">周{i + 1}</span>
                </div>
              ))}
            </div>
          </Card>
        </Col>

        {/* 进度统计 - 右侧 */}
        <Col xs={24} lg={12}>
          <Card title="任务进度" className="shadow-sm border-0">
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700 font-medium">用户增长</span>
                  <span className="text-gray-500">75%</span>
                </div>
                <Progress percent={75} status="active" strokeColor="#1890ff" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700 font-medium">订单完成</span>
                  <span className="text-gray-500">85%</span>
                </div>
                <Progress percent={85} status="active" strokeColor="#52c41a" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700 font-medium">系统优化</span>
                  <span className="text-gray-500">60%</span>
                </div>
                <Progress percent={60} status="active" strokeColor="#faad14" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700 font-medium">功能开发</span>
                  <span className="text-gray-500">90%</span>
                </div>
                <Progress percent={90} status="active" strokeColor="#722ed1" />
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* 最近订单表格 */}
      <Card title="最近订单" className="shadow-sm border-0">
        <Table
          dataSource={recentOrders}
          columns={columns}
          pagination={false}
          size="middle"
        />
      </Card>
    </div>
  )
}
