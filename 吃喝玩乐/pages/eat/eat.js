const app = getApp()

Page({
  data: {
    shops: [],
    colors: ['#ff6b6b', '#ff8e53', '#ffd93d', '#ffaa00', '#ff6b6b', '#ff8e53', '#ffd93d', '#ffaa00'],
    selectedShop: null
  },

  onLoad: function () {
    this.fetchShops()
  },

  fetchShops: function () {
    const location = app.globalData.userLocation
    if (!location) {
      this.setData({ shops: this.getMockShops() })
      return
    }

    const key = app.globalData.amapKey
    const that = this
    wx.request({
      url: `https://restapi.amap.com/v3/place/around?key=${key}&location=${location.longitude},${location.latitude}&radius=3000&types=050000&output=json`,
      success: (res) => {
        if (res.data.status === '1' && res.data.pois && res.data.pois.length > 0) {
          const shops = res.data.pois.map(item => ({
            name: item.name,
            address: item.address || '地址未知',
            location: item.location ? {
              longitude: parseFloat(item.location.split(',')[0]),
              latitude: parseFloat(item.location.split(',')[1])
            } : null
          }))
          that.setData({ shops })
        } else {
          that.setData({ shops: that.getMockShops() })
        }
      },
      fail: () => {
        that.setData({ shops: that.getMockShops() })
      }
    })
  },

  getMockShops: function () {
    return [
      { name: '麦当劳' },
      { name: '肯德基' },
      { name: '沙县小吃' },
      { name: '兰州拉面' },
      { name: '重庆火锅' },
      { name: '川菜馆' },
      { name: '粤菜馆' },
      { name: '湘菜馆' }
    ]
  },

  onResult: function (e) {
    const item = e.detail.item
    this.setData({ selectedShop: item })
    wx.showToast({
      title: `抽到：${item.name}`,
      icon: 'none',
      duration: 2000
    })
  },

  openNavigation: function () {
    const shop = this.data.selectedShop
    if (!shop) return

    if (shop.location && shop.location.longitude && shop.location.latitude) {
      wx.openLocation({
        latitude: shop.location.latitude,
        longitude: shop.location.longitude,
        name: shop.name,
        address: shop.address,
        scale: 18
      })
    } else {
      wx.showToast({
        title: '该店铺无定位信息',
        icon: 'none'
      })
    }
  },

  goBack: function () {
    wx.navigateBack()
  }
})