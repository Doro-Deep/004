const app = getApp()
const { showToast, showModal } = require('../../utils/util.js')

Page({
  data: {
    orderId: null,
    order: {}
  },

  onLoad(options) {
    const id = options.id
    this.setData({
      orderId: id
    })
    this.loadOrder(id)
  },

  onShow() {
    this.loadOrder(this.data.orderId)
  },

  loadOrder(id) {
    const orders = app.globalData.orders
    const order = orders.find(item => item.id === id)
    
    if (order) {
      const orderWithFormat = {
        ...order,
        goodsAmountText: order.goodsAmount.toFixed(2),
        deliveryFeeText: order.deliveryFee.toFixed(2),
        totalAmountText: order.totalAmount.toFixed(2)
      }
      this.setData({
        order: orderWithFormat
      })
    }
  },

  async cancelOrder() {
    const confirmed = await showModal('确定要取消订单吗？')
    
    if (confirmed) {
      const orders = app.globalData.orders
      const index = orders.findIndex(item => item.id === this.data.orderId)
      
      if (index > -1) {
        orders.splice(index, 1)
        app.globalData.orders = orders
        app.saveOrders()
        
        showToast('订单已取消', 'success')
        
        setTimeout(() => {
          wx.navigateBack()
        }, 1500)
      }
    }
  },

  contactShop() {
    wx.makePhoneCall({
      phoneNumber: this.data.order.shopInfo.phone
    })
  },

  goToOrderList() {
    wx.switchTab({
      url: '/pages/order/order'
    })
  },

  onShareAppMessage() {
    return {
      title: '订单详情',
      path: `/pages/order-detail/order-detail?id=${this.data.orderId}`
    }
  }
})
