// pages/index/index.js —— 点餐首页
const menu = require('../../data/menu.js')
const cartUtil = require('../../utils/cart.js')

Page({
  data: {
    categories: menu.categories,
    activeCategory: menu.categories[0] ? menu.categories[0].id : 1,
    dishes: [],
    cartCount: 0,
    totalPrice: 0
  },

  // 每次回到首页都刷新，保证与购物车页数量一致
  onShow() {
    this.refresh()
  },

  refresh() {
    const cartMap = cartUtil.getCartMap()
    const dishes = menu.dishes
      .filter(d => d.categoryId === this.data.activeCategory)
      .map(d => Object.assign({}, d, { num: cartMap[d.id] || 0 }))
    this.setData({
      dishes,
      cartCount: cartUtil.getCartCount(),
      totalPrice: cartUtil.getTotalPrice()
    })
  },

  // 切换分类
  switchCategory(e) {
    const id = e.currentTarget.dataset.id
    if (id === this.data.activeCategory) return
    this.setData({ activeCategory: id }, () => this.refresh())
  },

  plus(e) {
    cartUtil.add(e.currentTarget.dataset.id, 1)
    this.refresh()
  },

  minus(e) {
    cartUtil.add(e.currentTarget.dataset.id, -1)
    this.refresh()
  },

  // 去结算（底部栏与按钮共用）
  goCart() {
    wx.switchTab({ url: '/pages/cart/cart' })
  }
})
