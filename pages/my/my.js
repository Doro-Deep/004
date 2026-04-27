const app = getApp()
const { shopInfo } = require('../../data/mock-data.js')

Page({
  data: {
    userInfo: {
      avatar: '',
      nickName: '微信用户'
    },
    orderStats: {
      all: 0,
      pending: 0,
      accepted: 0,
      delivering: 0,
      completed: 0
    },
    menuList: [
      {
        icon: '📦',
        name: '我的收藏',
        badge: 0
      },
      {
        icon: '📍',
        name: '收货地址',
        badge: 0
      },
      {
        icon: '📞',
        name: '联系客服',
        badge: 0
      },
      {
        icon: '⚙️',
        name: '设置',
        badge: 0
      }
    ],
    shopInfo: {}
  },

  onLoad(options) {
    this.setData({
      shopInfo: shopInfo
    })
  },

  onShow() {
    this.loadOrderStats()
  },

  loadOrderStats() {
    const orders = app.globalData.orders
    const stats = {
      all: orders.length,
      pending: 0,
      accepted: 0,
      delivering: 0,
      completed: 0
    }

    orders.forEach(order => {
      switch (order.status) {
        case 0:
          stats.pending++
          break
        case 1:
          stats.accepted++
          break
        case 2:
          stats.delivering++
          break
        case 3:
          stats.completed++
          break
      }
    })

    this.setData({
      orderStats: stats
    })
  },

  getUserInfo(e) {
    if (e.detail.userInfo) {
      this.setData({
        userInfo: {
          avatar: e.detail.userInfo.avatarUrl,
          nickName: e.detail.userInfo.nickName
        }
      })
    }
  },

  goToOrder(e) {
    const tab = e.currentTarget.dataset.tab
    wx.switchTab({
      url: '/pages/order/order'
    })
  },

  goToAllOrders() {
    wx.switchTab({
      url: '/pages/order/order'
    })
  },

  onMenuTap(e) {
    const index = e.currentTarget.dataset.index
    const menu = this.data.menuList[index]
    
    switch (menu.name) {
      case '联系客服':
        wx.makePhoneCall({
          phoneNumber: this.data.shopInfo.phone
        })
        break
      default:
        wx.showToast({
          title: '功能开发中',
          icon: 'none'
        })
    }
  },

  onShareAppMessage() {
    return {
      title: '校园美食 - 校园外卖点餐',
      path: '/pages/index/index'
    }
  }
})
