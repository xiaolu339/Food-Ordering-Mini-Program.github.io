// utils/order.js —— 订单统一读写（存储格式：orderList 数组）
const util = require('./util.js')

const STORAGE_KEY = 'orderList'

function getOrders() {
  const list = wx.getStorageSync(STORAGE_KEY)
  return Array.isArray(list) ? list : []
}

function saveOrders(list) {
  wx.setStorageSync(STORAGE_KEY, list)
}

// 生成可读订单号：时间戳 + 3 位随机数
function createOrderNo() {
  return `${Date.now()}${Math.floor(Math.random() * 900 + 100)}`
}

// 新建订单（items 为购物车明细快照），新订单放最前面
function createOrder(items, totalPrice) {
  const order = {
    orderNo: createOrderNo(),
    createTime: Date.now(),
    items,
    totalPrice,
    status: '待取餐'
  }
  const list = getOrders()
  list.unshift(order)
  saveOrders(list)
  return order
}

// 更新订单状态（待取餐 / 已完成）
function updateStatus(orderNo, status) {
  const list = getOrders().map(o => (o.orderNo === orderNo ? Object.assign({}, o, { status }) : o))
  saveOrders(list)
}

// 删除单条订单
function removeOrder(orderNo) {
  saveOrders(getOrders().filter(o => o.orderNo !== orderNo))
}

// 清空全部订单
function clearOrders() {
  saveOrders([])
}

// 读取订单并补充展示字段
function getOrdersWithText() {
  return getOrders().map(o => Object.assign({}, o, {
    timeText: util.formatTime(new Date(o.createTime))
  }))
}

module.exports = {
  getOrders,
  createOrder,
  updateStatus,
  removeOrder,
  clearOrders,
  getOrdersWithText
}
