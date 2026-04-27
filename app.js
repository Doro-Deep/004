App({
  globalData: {
    userInfo: null,
    cart: [],
    orders: [],
    shopInfo: {
      name: '校园美食',
      logo: '/images/logo.png',
      phone: '13800138000',
      address: '学生餐厅一楼'
    }
  },

  onLaunch: function () {
    this.loadCart()
    this.loadOrders()
  },

  loadCart() {
    const cart = wx.getStorageSync('cart') || []
    this.globalData.cart = cart
  },

  saveCart() {
    wx.setStorageSync('cart', this.globalData.cart)
  },

  loadOrders() {
    const orders = wx.getStorageSync('orders') || []
    this.globalData.orders = orders
  },

  saveOrders() {
    wx.setStorageSync('orders', this.globalData.orders)
  },

  addToCart(product, quantity = 1) {
    const cart = this.globalData.cart
    const index = cart.findIndex(item => item.id === product.id)
    
    if (index > -1) {
      cart[index].quantity += quantity
    } else {
      cart.push({
        ...product,
        quantity: quantity
      })
    }
    
    this.saveCart()
    return cart
  },

  removeFromCart(productId) {
    this.globalData.cart = this.globalData.cart.filter(item => item.id !== productId)
    this.saveCart()
  },

  updateCartQuantity(productId, quantity) {
    const cart = this.globalData.cart
    const index = cart.findIndex(item => item.id === productId)
    
    if (index > -1) {
      if (quantity <= 0) {
        cart.splice(index, 1)
      } else {
        cart[index].quantity = quantity
      }
      this.saveCart()
    }
  },

  getCartTotal() {
    const cart = this.globalData.cart
    let total = 0
    cart.forEach(item => {
      total += item.price * item.quantity
    })
    return total
  },

  getCartCount() {
    const cart = this.globalData.cart
    let count = 0
    cart.forEach(item => {
      count += item.quantity
    })
    return count
  },

  clearCart() {
    this.globalData.cart = []
    this.saveCart()
  },

  createOrder(orderData) {
    const order = {
      id: 'ORD' + Date.now(),
      ...orderData,
      status: 0,
      statusText: '待接单',
      createTime: this.formatTime(new Date())
    }
    
    this.globalData.orders.unshift(order)
    this.saveOrders()
    this.clearCart()
    
    return order
  },

  updateOrderStatus(orderId, status) {
    const orders = this.globalData.orders
    const statusMap = {
      0: '待接单',
      1: '已接单',
      2: '配送中',
      3: '已完成'
    }
    
    const index = orders.findIndex(item => item.id === orderId)
    if (index > -1) {
      orders[index].status = status
      orders[index].statusText = statusMap[status] || '待接单'
      this.saveOrders()
    }
  },

  formatTime(date) {
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    const hour = date.getHours()
    const minute = date.getMinutes()

    return [year, month, day].map(this.formatNumber).join('-') + ' ' + [hour, minute].map(this.formatNumber).join(':')
  },

  formatNumber(n) {
    n = n.toString()
    return n[1] ? n : '0' + n
  }
})
