const { shopInfo } = require('./data/mock-data.js')
const { formatTime } = require('./utils/util.js')

const ORDER_STATUS = {
  PENDING: 0,
  ACCEPTED: 1,
  DELIVERING: 2,
  COMPLETED: 3
}

const ORDER_STATUS_TEXT = {
  0: '待接单',
  1: '已接单',
  2: '配送中',
  3: '已完成'
}

const isValidOrderStatus = (status) => {
  return Object.values(ORDER_STATUS).includes(status)
}

const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') {
    return obj
  }
  try {
    return JSON.parse(JSON.stringify(obj))
  } catch (e) {
    console.error('深拷贝失败:', e)
    return obj
  }
}

const isValidQuantity = (quantity) => {
  if (typeof quantity !== 'number' || isNaN(quantity)) {
    return false
  }
  if (!Number.isInteger(quantity) && !Number.isFinite(quantity)) {
    return false
  }
  return quantity > 0
}

App({
  globalData: {
    userInfo: null,
    cart: [],
    orders: [],
    shopInfo: shopInfo
  },

  onLaunch: function () {
    try {
      this.loadCart()
      this.loadOrders()
    } catch (e) {
      console.error('初始化数据失败:', e)
      this.globalData.cart = []
      this.globalData.orders = []
    }
  },

  loadCart() {
    try {
      const cartData = wx.getStorageSync('cart')
      if (Array.isArray(cartData)) {
        this.globalData.cart = deepClone(cartData)
      } else {
        this.globalData.cart = []
      }
    } catch (e) {
      console.error('加载购物车失败:', e)
      this.globalData.cart = []
    }
  },

  saveCart() {
    try {
      const cartToSave = deepClone(this.globalData.cart)
      wx.setStorageSync('cart', cartToSave)
      return true
    } catch (e) {
      console.error('保存购物车失败:', e)
      return false
    }
  },

  loadOrders() {
    try {
      const ordersData = wx.getStorageSync('orders')
      if (Array.isArray(ordersData)) {
        this.globalData.orders = deepClone(ordersData)
      } else {
        this.globalData.orders = []
      }
    } catch (e) {
      console.error('加载订单失败:', e)
      this.globalData.orders = []
    }
  },

  saveOrders() {
    try {
      const ordersToSave = deepClone(this.globalData.orders)
      wx.setStorageSync('orders', ordersToSave)
      return true
    } catch (e) {
      console.error('保存订单失败:', e)
      return false
    }
  },

  addToCart(product, quantity = 1) {
    if (!product || typeof product !== 'object') {
      console.error('商品数据无效:', product)
      return null
    }

    if (!product.id) {
      console.error('商品缺少 ID')
      return null
    }

    if (!isValidQuantity(quantity)) {
      console.error('数量无效:', quantity)
      return null
    }

    try {
      const cart = this.globalData.cart
      const index = cart.findIndex(item => item.id === product.id)
      
      if (index > -1) {
        cart[index].quantity += quantity
      } else {
        const newProduct = deepClone(product)
        newProduct.quantity = quantity
        cart.push(newProduct)
      }
      
      if (this.saveCart()) {
        return deepClone(cart)
      }
      return null
    } catch (e) {
      console.error('添加商品到购物车失败:', e)
      return null
    }
  },

  removeFromCart(productId) {
    if (!productId) {
      console.error('商品 ID 无效')
      return false
    }

    try {
      this.globalData.cart = this.globalData.cart.filter(item => item.id !== productId)
      return this.saveCart()
    } catch (e) {
      console.error('从购物车移除商品失败:', e)
      return false
    }
  },

  updateCartQuantity(productId, quantity) {
    if (!productId) {
      console.error('商品 ID 无效')
      return false
    }

    if (typeof quantity !== 'number' || isNaN(quantity)) {
      console.error('数量无效:', quantity)
      return false
    }

    try {
      const cart = this.globalData.cart
      const index = cart.findIndex(item => item.id === productId)
      
      if (index > -1) {
        if (quantity <= 0) {
          cart.splice(index, 1)
        } else if (isValidQuantity(quantity)) {
          cart[index].quantity = quantity
        } else {
          console.error('数量超出有效范围:', quantity)
          return false
        }
        return this.saveCart()
      }
      return false
    } catch (e) {
      console.error('更新购物车数量失败:', e)
      return false
    }
  },

  getCartTotal() {
    try {
      const cart = this.globalData.cart
      let total = 0
      cart.forEach(item => {
        const price = typeof item.price === 'number' ? item.price : 0
        const quantity = typeof item.quantity === 'number' ? item.quantity : 0
        total += price * quantity
      })
      return total
    } catch (e) {
      console.error('计算购物车总价失败:', e)
      return 0
    }
  },

  getCartCount() {
    try {
      const cart = this.globalData.cart
      let count = 0
      cart.forEach(item => {
        const quantity = typeof item.quantity === 'number' ? item.quantity : 0
        count += quantity
      })
      return count
    } catch (e) {
      console.error('计算购物车数量失败:', e)
      return 0
    }
  },

  clearCart() {
    try {
      this.globalData.cart = []
      return this.saveCart()
    } catch (e) {
      console.error('清空购物车失败:', e)
      return false
    }
  },

  createOrder(orderData) {
    if (!orderData || typeof orderData !== 'object') {
      console.error('订单数据无效')
      return null
    }

    try {
      const now = new Date()
      let createTime = ''
      try {
        createTime = formatTime(now)
      } catch (e) {
        console.error('格式化时间失败:', e)
        createTime = now.toLocaleString()
      }

      const order = {
        id: 'ORD' + Date.now(),
        ...deepClone(orderData),
        status: ORDER_STATUS.PENDING,
        statusText: ORDER_STATUS_TEXT[ORDER_STATUS.PENDING],
        createTime: createTime
      }
      
      this.globalData.orders.unshift(order)
      
      const saveSuccess = this.saveOrders()
      if (!saveSuccess) {
        console.error('保存订单失败')
      }
      
      const clearSuccess = this.clearCart()
      if (!clearSuccess) {
        console.error('清空购物车失败')
      }
      
      return deepClone(order)
    } catch (e) {
      console.error('创建订单失败:', e)
      return null
    }
  },

  updateOrderStatus(orderId, status) {
    if (!orderId) {
      console.error('订单 ID 无效')
      return false
    }

    if (!isValidOrderStatus(status)) {
      console.error('订单状态无效:', status)
      return false
    }

    try {
      const orders = this.globalData.orders
      const index = orders.findIndex(item => item.id === orderId)
      
      if (index > -1) {
        orders[index].status = status
        orders[index].statusText = ORDER_STATUS_TEXT[status]
        return this.saveOrders()
      }
      return false
    } catch (e) {
      console.error('更新订单状态失败:', e)
      return false
    }
  }
})
