const app = getApp()
const { shopInfo } = require('../../data/mock-data.js')
const { showToast, showModal } = require('../../utils/util.js')

Page({
  data: {
    cartList: [],
    selectedItems: [],
    allSelected: false,
    totalPrice: 0,
    totalCount: 0,
    shopInfo: {}
  },

  onLoad(options) {
    this.setData({
      shopInfo: shopInfo
    })
  },

  onShow() {
    this.loadCart()
  },

  loadCart() {
    const cartList = app.globalData.cart
    const selectedItems = cartList.map(item => item.id)
    
    this.setData({
      cartList: cartList,
      selectedItems: selectedItems,
      allSelected: cartList.length > 0
    })
    
    this.calculateTotal()
  },

  calculateTotal() {
    const { cartList, selectedItems } = this.data
    let totalPrice = 0
    let totalCount = 0

    cartList.forEach(item => {
      if (selectedItems.includes(item.id)) {
        totalPrice += item.price * item.quantity
        totalCount += item.quantity
      }
    })

    this.setData({
      totalPrice: totalPrice,
      totalCount: totalCount
    })
  },

  toggleSelectAll() {
    const { cartList, allSelected } = this.data
    
    if (allSelected) {
      this.setData({
        selectedItems: [],
        allSelected: false
      })
    } else {
      const selectedItems = cartList.map(item => item.id)
      this.setData({
        selectedItems: selectedItems,
        allSelected: cartList.length > 0
      })
    }

    this.calculateTotal()
  },

  toggleItemSelect(e) {
    const itemId = e.currentTarget.dataset.id
    const { selectedItems } = this.data
    const index = selectedItems.indexOf(itemId)

    if (index > -1) {
      selectedItems.splice(index, 1)
    } else {
      selectedItems.push(itemId)
    }

    const allSelected = this.data.cartList.length === selectedItems.length
    this.setData({
      selectedItems: selectedItems,
      allSelected: allSelected
    })

    this.calculateTotal()
  },

  decreaseQuantity(e) {
    const itemId = e.currentTarget.dataset.id
    const cartList = this.data.cartList
    const index = cartList.findIndex(item => item.id === itemId)

    if (index > -1) {
      const item = cartList[index]
      if (item.quantity > 1) {
        app.updateCartQuantity(itemId, item.quantity - 1)
        cartList[index].quantity -= 1
      } else {
        app.removeFromCart(itemId)
        cartList.splice(index, 1)
        
        const selectedItems = this.data.selectedItems.filter(id => id !== itemId)
        this.setData({
          selectedItems: selectedItems,
          allSelected: cartList.length > 0 && cartList.length === selectedItems.length
        })
      }

      this.setData({
        cartList: cartList
      })

      this.calculateTotal()
    }
  },

  increaseQuantity(e) {
    const itemId = e.currentTarget.dataset.id
    const cartList = this.data.cartList
    const index = cartList.findIndex(item => item.id === itemId)

    if (index > -1) {
      const item = cartList[index]
      if (item.quantity < item.stock) {
        app.updateCartQuantity(itemId, item.quantity + 1)
        cartList[index].quantity += 1
        this.setData({
          cartList: cartList
        })
        this.calculateTotal()
      } else {
        showToast('已达到库存上限')
      }
    }
  },

  async deleteSelected() {
    const { selectedItems } = this.data
    
    if (selectedItems.length === 0) {
      showToast('请选择要删除的商品')
      return
    }

    const confirmed = await showModal(`确定要删除选中的 ${selectedItems.length} 件商品吗？`)
    
    if (confirmed) {
      selectedItems.forEach(id => {
        app.removeFromCart(id)
      })
      
      this.loadCart()
      showToast('删除成功', 'success')
    }
  },

  goToCheckout() {
    const { selectedItems, totalPrice, cartList } = this.data
    
    if (selectedItems.length === 0) {
      showToast('请选择要购买的商品')
      return
    }

    if (totalPrice < this.data.shopInfo.minOrderAmount) {
      showToast(`起送价 ¥${this.data.shopInfo.minOrderAmount}`)
      return
    }

    const selectedProducts = cartList.filter(item => selectedItems.includes(item.id))
    const orderItems = JSON.stringify(selectedProducts)

    wx.navigateTo({
      url: `/pages/order-checkout/order-checkout?items=${encodeURIComponent(orderItems)}`
    })
  },

  goToShop() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  }
})
