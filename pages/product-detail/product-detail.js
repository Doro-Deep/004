const app = getApp()
const { productList } = require('../../data/mock-data.js')
const { showToast } = require('../../utils/util.js')

Page({
  data: {
    productId: null,
    product: {},
    quantity: 1,
    cartCount: 0
  },

  onLoad(options) {
    const id = parseInt(options.id)
    this.setData({
      productId: id
    })
    this.loadProduct(id)
  },

  onShow() {
    this.updateCartCount()
  },

  loadProduct(id) {
    const product = productList.find(item => item.id === id)
    if (product) {
      this.setData({
        product: product
      })
    }
  },

  updateCartCount() {
    const count = app.getCartCount()
    this.setData({
      cartCount: count
    })
  },

  decreaseQuantity() {
    if (this.data.quantity > 1) {
      this.setData({
        quantity: this.data.quantity - 1
      })
    }
  },

  increaseQuantity() {
    const product = this.data.product
    if (this.data.quantity < product.stock) {
      this.setData({
        quantity: this.data.quantity + 1
      })
    } else {
      showToast('已达到库存上限')
    }
  },

  addToCart() {
    const product = this.data.product
    const quantity = this.data.quantity

    if (product.stock < quantity) {
      showToast('库存不足')
      return
    }

    app.addToCart(product, quantity)
    this.updateCartCount()
    showToast('已加入购物车', 'success')
  },

  goToCart() {
    wx.switchTab({
      url: '/pages/cart/cart'
    })
  },

  onShareAppMessage() {
    return {
      title: this.data.product.name,
      path: `/pages/product-detail/product-detail?id=${this.data.productId}`
    }
  }
})
