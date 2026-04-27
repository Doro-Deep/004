const app = getApp()
const { shopInfo } = require('../../data/mock-data.js')
const { showToast, showLoading, hideLoading } = require('../../utils/util.js')

Page({
  data: {
    cartItems: [],
    shopInfo: {},
    address: {
      name: '',
      phone: '',
      address: ''
    },
    remark: '',
    goodsAmount: 0,
    deliveryFee: 0,
    totalAmount: 0,
    totalCount: 0
  },

  onLoad(options) {
    if (options.items) {
      try {
        const items = JSON.parse(decodeURIComponent(options.items))
        this.setData({
          cartItems: items,
          shopInfo: shopInfo,
          deliveryFee: shopInfo.deliveryFee
        })
        this.calculateTotal()
      } catch (e) {
        console.error('解析商品数据失败', e)
        wx.navigateBack()
      }
    } else {
      wx.navigateBack()
    }
  },

  calculateTotal() {
    const { cartItems, deliveryFee } = this.data
    let goodsAmount = 0
    let totalCount = 0

    cartItems.forEach(item => {
      goodsAmount += item.price * item.quantity
      totalCount += item.quantity
    })

    const totalAmount = goodsAmount + deliveryFee

    this.setData({
      goodsAmount: goodsAmount,
      goodsAmountText: goodsAmount.toFixed(2),
      deliveryFeeText: deliveryFee.toFixed(2),
      totalAmount: totalAmount,
      totalAmountText: totalAmount.toFixed(2),
      totalCount: totalCount
    })
  },

  onNameInput(e) {
    this.setData({
      'address.name': e.detail.value
    })
  },

  onPhoneInput(e) {
    this.setData({
      'address.phone': e.detail.value
    })
  },

  onAddressInput(e) {
    this.setData({
      'address.address': e.detail.value
    })
  },

  onRemarkInput(e) {
    this.setData({
      remark: e.detail.value
    })
  },

  validateForm() {
    const { address } = this.data

    if (!address.name.trim()) {
      showToast('请输入收货人姓名')
      return false
    }

    if (!address.phone.trim()) {
      showToast('请输入联系电话')
      return false
    }

    const phoneReg = /^1[3-9]\d{9}$/
    if (!phoneReg.test(address.phone)) {
      showToast('请输入正确的手机号')
      return false
    }

    if (!address.address.trim()) {
      showToast('请输入收货地址')
      return false
    }

    return true
  },

  submitOrder() {
    if (!this.validateForm()) {
      return
    }

    showLoading('提交中...')

    setTimeout(() => {
      hideLoading()
      this.createOrder()
    }, 1000)
  },

  createOrder() {
    const { cartItems, address, remark, goodsAmount, deliveryFee, totalAmount } = this.data

    const orderData = {
      items: cartItems,
      address: address,
      remark: remark,
      goodsAmount: goodsAmount,
      deliveryFee: deliveryFee,
      totalAmount: totalAmount,
      shopInfo: this.data.shopInfo
    }

    const order = app.createOrder(orderData)

    showToast('下单成功', 'success')

    setTimeout(() => {
      wx.redirectTo({
        url: `/pages/order-detail/order-detail?id=${order.id}`
      })
    }, 1500)
  }
})
