const app = getApp()
const { showToast } = require('../../utils/util.js')

Page({
  data: {
    orderList: [],
    currentTab: 0,
    tabs: [
      { id: 0, name: '全部' },
      { id: 1, name: '待接单' },
      { id: 2, name: '已接单' },
      { id: 3, name: '配送中' },
      { id: 4, name: '已完成' }
    ],
    filteredOrders: []
  },

  onLoad(options) {
    if (options.tab) {
      this.setData({
        currentTab: parseInt(options.tab)
      })
    }
  },

  onShow() {
    this.loadOrders()
  },

  onPullDownRefresh() {
    this.loadOrders()
    wx.stopPullDownRefresh()
  },

  loadOrders() {
    const orders = app.globalData.orders
    this.setData({
      orderList: orders
    })
    this.filterOrders()
  },

  filterOrders() {
    const { orderList, currentTab } = this.data
    let filteredOrders = []

    if (currentTab === 0) {
      filteredOrders = orderList
    } else {
      const statusMap = {
        1: 0,
        2: 1,
        3: 2,
        4: 3
      }
      filteredOrders = orderList.filter(item => item.status === statusMap[currentTab])
    }

    this.setData({
      filteredOrders: filteredOrders
    })
  },

  onTabTap(e) {
    const tabId = e.currentTarget.dataset.id
    this.setData({
      currentTab: tabId
    })
    this.filterOrders()
  },

  goToOrderDetail(e) {
    const orderId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/order-detail/order-detail?id=${orderId}`
    })
  },

  cancelOrder(e) {
    const orderId = e.currentTarget.dataset.id
    wx.showModal({
      title: '提示',
      content: '确定要取消订单吗？',
      success: (res) => {
        if (res.confirm) {
          const orders = this.data.orderList
          const index = orders.findIndex(item => item.id === orderId)
          if (index > -1) {
            orders.splice(index, 1)
            app.globalData.orders = orders
            app.saveOrders()
            this.loadOrders()
            showToast('订单已取消', 'success')
          }
        }
      }
    })
  },

  goToShop() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  }
})
