// pages/order/order.js —— 订单历史
const orderUtil = require('../../utils/order.js')
const cartUtil = require('../../utils/cart.js')

Page({
  data: {
    orderList: []
  },

  onShow() {
    this.loadOrders()
  },

  loadOrders() {
    this.setData({ orderList: orderUtil.getOrdersWithText() })
  },

  // 标记订单完成
  markDone(e) {
    const orderNo = e.currentTarget.dataset.id
    orderUtil.updateStatus(orderNo, '已完成')
    this.loadOrders()
  },

  // 删除单条订单
  removeOrder(e) {
    const orderNo = e.currentTarget.dataset.id
    wx.showModal({
      title: '提示',
      content: '确定删除这条订单？',
      confirmColor: '#ff6a00',
      success: res => {
        if (res.confirm) {
          orderUtil.removeOrder(orderNo)
          this.loadOrders()
        }
      }
    })
  },

  // 清空全部订单
  clearAll() {
    if (!this.data.orderList.length) return
    wx.showModal({
      title: '提示',
      content: '确定清空全部历史订单？',
      confirmColor: '#ff6a00',
      success: res => {
        if (res.confirm) {
          orderUtil.clearOrders()
          this.loadOrders()
        }
      }
    })
  },

  // 再来一单：把订单商品重新加入购物车
  reorder(e) {
    const orderNo = e.currentTarget.dataset.id
    const order = orderUtil.getOrders().find(o => o.orderNo === orderNo)
    if (!order || !order.items || !order.items.length) return
    order.items.forEach(it => cartUtil.add(it.id, it.num))
    wx.showToast({ title: '已加入购物车', icon: 'success' })
    setTimeout(() => {
      wx.switchTab({ url: '/pages/cart/cart' })
    }, 500)
  },

  goHome() {
    wx.switchTab({ url: '/pages/index/index' })
  }
})
