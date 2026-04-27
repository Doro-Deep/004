const app = getApp()
const { categoryList, productList, bannerList, shopInfo } = require('../../data/mock-data.js')
const { showToast } = require('../../utils/util.js')

Page({
  data: {
    bannerList: [],
    categoryList: [],
    productList: [],
    filteredProducts: [],
    currentCategoryId: 0,
    cartCount: 0,
    shopInfo: {},
    scrollTop: 0
  },

  onLoad(options) {
    this.initData()
  },

  onShow() {
    this.updateCartCount()
  },

  onPullDownRefresh() {
    this.initData()
    wx.stopPullDownRefresh()
  },

  initData() {
    this.setData({
      bannerList: bannerList,
      categoryList: categoryList,
      productList: productList,
      filteredProducts: productList,
      shopInfo: shopInfo
    })
    this.updateCartCount()
  },

  updateCartCount() {
    const count = app.getCartCount()
    this.setData({
      cartCount: count
    })
  },

  onCategoryTap(e) {
    const categoryId = e.currentTarget.dataset.id
    
    if (categoryId === this.data.currentCategoryId) {
      return
    }

    let filteredProducts = []
    if (categoryId === 0) {
      filteredProducts = this.data.productList
    } else {
      filteredProducts = this.data.productList.filter(item => item.categoryId === categoryId)
    }

    this.setData({
      currentCategoryId: categoryId,
      filteredProducts: filteredProducts,
      scrollTop: 0
    })
  },

  goToProductDetail(e) {
    const productId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/product-detail/product-detail?id=${productId}`
    })
  },

  addToCart(e) {
    const productId = e.currentTarget.dataset.id
    const product = this.data.productList.find(item => item.id === productId)
    
    if (!product) {
      showToast('商品不存在')
      return
    }

    if (product.stock <= 0) {
      showToast('库存不足')
      return
    }

    app.addToCart(product, 1)
    this.updateCartCount()
    showToast('已加入购物车', 'success')
  },

  goToCart() {
    wx.switchTab({
      url: '/pages/cart/cart'
    })
  },

  onBannerTap(e) {
    const link = e.currentTarget.dataset.link
    if (link) {
      wx.navigateTo({
        url: link
      })
    }
  }
})
