import { Card, Row, Col, Statistic, Table } from 'antd'
import {
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  CheckCircleOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined
} from '@ant-design/icons'
import type { StatCardData } from '@/types'
import ReactECharts from 'echarts-for-react'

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

      {/* 图表区域 */}
      <Row gutter={[16, 16]}>
        {/* 周数据趋势 — ECharts 柱状图 */}
        <Col xs={24} lg={12}>
          <Card title="数据趋势" className="shadow-sm border-0">
            <ReactECharts
              style={{ height: 280 }}
              option={{
                tooltip: { trigger: 'axis' },
                legend: { data: ['本周', '上周'], bottom: 0 },
                grid: { left: 16, right: 16, top: 8, bottom: 40 },
                xAxis: {
                  type: 'category',
                  data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
                },
                yAxis: { type: 'value', min: 0, max: 100 },
                series: [
                  {
                    name: '本周',
                    type: 'bar',
                    data: [65, 45, 75, 55, 85, 70, 90],
                    itemStyle: { color: '#1890ff', borderRadius: [4, 4, 0, 0] },
                    barWidth: 16,
                  },
                  {
                    name: '上周',
                    type: 'bar',
                    data: [55, 60, 50, 65, 70, 55, 80],
                    itemStyle: { color: '#52c41a', borderRadius: [4, 4, 0, 0] },
                    barWidth: 16,
                  },
                ],
              }}
            />
          </Card>
        </Col>

        {/* 任务完成情况 — ECharts 环形图 */}
        <Col xs={24} lg={12}>
          <Card title="任务进度" className="shadow-sm border-0">
            <ReactECharts
              style={{ height: 280 }}
              option={{
                tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
                legend: { orient: 'vertical', right: 0, top: 'center' },
                series: [
                  {
                    type: 'pie',
                    radius: ['55%', '80%'],
                    center: ['40%', '50%'],
                    avoidLabelOverlap: false,
                    label: { show: false },
                    emphasis: { scale: false },
                    data: [
                      { value: 75, name: '用户增长', itemStyle: { color: '#1890ff' } },
                      { value: 85, name: '订单完成', itemStyle: { color: '#52c41a' } },
                      { value: 60, name: '系统优化', itemStyle: { color: '#faad14' } },
                      { value: 90, name: '功能开发', itemStyle: { color: '#722ed1' } },
                    ],
                  },
                ],
              }}
            />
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
