// utils/cart.js —— 购物车统一读写（存储格式：[{ id, num }]）
const { findDish } = require('../data/menu.js')

const STORAGE_KEY = 'cart'

// 读取原始购物车（只含 id、num），并兼容旧格式 [{id,name,price,num}]
function getRawCart() {
  const cart = wx.getStorageSync(STORAGE_KEY)
  if (!Array.isArray(cart)) return []
  return cart
    .filter(i => i && typeof i.id !== 'undefined' && typeof i.num === 'number')
    .map(i => ({ id: i.id, num: Math.max(0, Math.floor(i.num)) }))
    .filter(i => i.num > 0)
}

function saveCart(cart) {
  wx.setStorageSync(STORAGE_KEY, cart)
}

// 购物车明细（合并菜单完整信息，找不到的菜品自动忽略）
function getCart() {
  return getRawCart()
    .map(item => {
      const dish = findDish(item.id)
      if (!dish) return null
      return {
        id: dish.id,
        name: dish.name,
        price: dish.price,
        image: dish.image,
        num: item.num
      }
    })
    .filter(Boolean)
}

// 商品总件数（用于角标）
function getCartCount() {
  return getRawCart().reduce((sum, i) => sum + i.num, 0)
}

// 合计金额
function getTotalPrice() {
  return getCart().reduce((sum, i) => sum + i.price * i.num, 0)
}

// id -> num 映射，方便首页按菜品取数量
function getCartMap() {
  const map = {}
  getRawCart().forEach(i => { map[i.id] = i.num })
  return map
}

// 增加/减少数量（delta 为负数时减少；数量减到 0 自动移除）
function add(id, delta) {
  const cart = getRawCart()
  const found = cart.find(i => i.id === id)
  if (found) {
    found.num += delta
  } else if (delta > 0) {
    cart.push({ id, num: delta })
  }
  const next = cart.filter(i => i.num > 0)
  saveCart(next)
  return next
}

// 删除某一菜品
function remove(id) {
  const next = getRawCart().filter(i => i.id !== id)
  saveCart(next)
  return next
}

// 清空购物车
function clear() {
  saveCart([])
}

module.exports = {
  getRawCart,
  getCart,
  getCartCount,
  getTotalPrice,
  getCartMap,
  add,
  remove,
  clear
}
