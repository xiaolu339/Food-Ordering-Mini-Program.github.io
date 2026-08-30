// pages/cart/cart.js —— 购物车
const cartUtil = require('../../utils/cart.js')
const orderUtil = require('../../utils/order.js')

Page({
  data: {
    cartList: [],
    totalPrice: 0
  },

  onShow() {
    this.loadCart()
  },

  loadCart() {
    this.setData({
      cartList: cartUtil.getCart(),
      totalPrice: cartUtil.getTotalPrice()
    })
  },

  plus(e) {
    cartUtil.add(e.currentTarget.dataset.id, 1)
    this.loadCart()
  },

  minus(e) {
    cartUtil.add(e.currentTarget.dataset.id, -1)
    this.loadCart()
  },

  removeItem(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '提示',
      content: '确定删除该菜品吗？',
      confirmColor: '#ff6a00',
      success: res => {
        if (res.confirm) {
          cartUtil.remove(id)
          this.loadCart()
        }
      }
    })
  },

  clearCart() {
    if (!this.data.cartList.length) return
    wx.showModal({
      title: '提示',
      content: '确定清空购物车？',
      confirmColor: '#ff6a00',
      success: res => {
        if (res.confirm) {
          cartUtil.clear()
          this.loadCart()
        }
      }
    })
  },

  // 提交订单：写入订单列表并清空购物车
  submit() {
    const list = this.data.cartList
    if (!list.length) {
      wx.showToast({ title: '购物车是空的', icon: 'none' })
      return
    }
    const count = list.reduce((sum, i) => sum + i.num, 0)
    wx.showModal({
      title: '确认下单',
      content: `共 ${count} 件商品，合计 ¥${this.data.totalPrice}，确认提交？`,
      confirmText: '提交订单',
      confirmColor: '#ff6a00',
      success: res => {
        if (res.confirm) {
          const items = list.map(i => ({
            id: i.id,
            name: i.name,
            price: i.price,
            num: i.num,
            image: i.image
          }))
          orderUtil.createOrder(items, this.data.totalPrice)
          cartUtil.clear()
          this.loadCart()
          wx.showToast({ title: '下单成功', icon: 'success' })
        }
      }
    })
  },

  goHome() {
    wx.switchTab({ url: '/pages/index/index' })
  }
})
