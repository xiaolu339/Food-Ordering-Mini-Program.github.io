// data/menu.js —— 菜品菜单数据（纯本地模拟，可在此处增删改菜）
const categories = [
  { id: 1, name: '招牌热菜', icon: '🔥' },
  { id: 2, name: '家常小炒', icon: '🥗' },
  { id: 3, name: '主食米饭', icon: '🍚' },
  { id: 4, name: '汤羹饮品', icon: '🥤' }
]

const dishes = [
  { id: 1,  categoryId: 1, name: '辣椒炒肉', desc: '经典湘味，微辣下饭',   price: 22, tag: '招牌', image: '/images/food/food-1.png' },
  { id: 2,  categoryId: 1, name: '红烧鱼块', desc: '酱香浓郁，外酥里嫩',   price: 28, tag: '',     image: '/images/food/food-2.png' },
  { id: 3,  categoryId: 1, name: '麻婆豆腐', desc: '麻辣鲜香，入口嫩滑',   price: 14, tag: '辣',   image: '/images/food/food-3.png' },
  { id: 4,  categoryId: 1, name: '可乐鸡翅', desc: '甜咸适口，孩子最爱',   price: 26, tag: '',     image: '/images/food/food-4.png' },
  { id: 5,  categoryId: 1, name: '红烧肉',   desc: '肥而不腻，入口即化',   price: 32, tag: '招牌', image: '/images/food/food-5.png' },
  { id: 6,  categoryId: 2, name: '番茄炒蛋', desc: '酸甜开胃，家常经典',   price: 16, tag: '',     image: '/images/food/food-6.png' },
  { id: 7,  categoryId: 2, name: '青椒土豆丝', desc: '脆爽酸辣，下饭神器', price: 12, tag: '',     image: '/images/food/food-7.png' },
  { id: 8,  categoryId: 2, name: '蒜蓉西兰花', desc: '清淡健康，蒜香十足', price: 14, tag: '',     image: '/images/food/food-8.png' },
  { id: 9,  categoryId: 2, name: '鱼香肉丝', desc: '咸甜酸辣，川味经典',   price: 20, tag: '',     image: '/images/food/food-9.png' },
  { id: 10, categoryId: 2, name: '宫保鸡丁', desc: '花生香脆，微辣回甜',   price: 22, tag: '辣',   image: '/images/food/food-10.png' },
  { id: 11, categoryId: 3, name: '蛋炒饭',   desc: '粒粒分明，蛋香四溢',   price: 12, tag: '',     image: '/images/food/food-11.png' },
  { id: 12, categoryId: 3, name: '扬州炒饭', desc: '配料丰富，鲜香可口',   price: 16, tag: '',     image: '/images/food/food-12.png' },
  { id: 13, categoryId: 3, name: '牛肉面',   desc: '汤浓肉香，面条劲道',   price: 18, tag: '招牌', image: '/images/food/food-13.png' },
  { id: 14, categoryId: 3, name: '香菇滑鸡饭', desc: '鸡肉嫩滑，米饭软糯', price: 20, tag: '',     image: '/images/food/food-14.png' },
  { id: 15, categoryId: 3, name: '葱油拌面', desc: '葱香浓郁，简单美味',   price: 10, tag: '新品', image: '/images/food/food-15.png' },
  { id: 16, categoryId: 4, name: '紫菜蛋花汤', desc: '清爽解腻，饭后必备', price: 8,  tag: '',     image: '/images/food/food-16.png' },
  { id: 17, categoryId: 4, name: '番茄蛋花汤', desc: '酸甜暖胃，鲜香可口', price: 10, tag: '',     image: '/images/food/food-17.png' },
  { id: 18, categoryId: 4, name: '酸梅汤',   desc: '冰镇解暑，酸甜开胃',   price: 6,  tag: '新品', image: '/images/food/food-18.png' },
  { id: 19, categoryId: 4, name: '柠檬蜂蜜水', desc: '清新滋润，酸甜爽口', price: 8,  tag: '',     image: '/images/food/food-19.png' },
  { id: 20, categoryId: 4, name: '玉米排骨汤', desc: '清甜滋补，暖心暖胃', price: 16, tag: '',     image: '/images/food/food-20.png' }
]

function findDish(id) {
  return dishes.find(d => d.id === id) || null
}

module.exports = {
  categories,
  dishes,
  findDish
}
