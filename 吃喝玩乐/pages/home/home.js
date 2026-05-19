const app = getApp()

Page({
  data: {
    location: '获取位置中...',
    shops: [],
    colors: [],
    selectedShop: null,
    eatCount: 0,
    drinkCount: 0,
    playCount: 0
  },

  onLoad: function () {
    this.getLocation()
  },

  getLocation: function () {
    const that = this
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        const latitude = res.latitude
        const longitude = res.longitude
        app.globalData.userLocation = { latitude, longitude }
        that.reverseGeocode(latitude, longitude)
        that.fetchAllShops()
      },
      fail: (err) => {
        console.error('获取位置失败:', err)
        that.setData({
          location: '点击转盘开始使用'
        })
        that.useMockData()
      }
    })
  },

  reverseGeocode: function (latitude, longitude) {
    const key = app.globalData.amapKey
    const that = this
    wx.request({
      url: `https://restapi.amap.com/v3/geocode/regeo?key=${key}&location=${longitude},${latitude}`,
      success: (res) => {
        if (res.data.status === '1') {
          const regeo = res.data.regeocode
          const addressComponent = regeo.addressComponent
          
          const city = addressComponent.city || ''
          const district = addressComponent.district || ''
          const township = addressComponent.township || ''
          
          let street = ''
          if (regeo.roads && regeo.roads.length > 0) {
            street = regeo.roads[0].name || ''
          }
          
          let locationText = city + district
          if (township) locationText += township
          if (street) locationText += street
          
          that.setData({ location: locationText })
        } else {
          that.setData({ location: '定位成功' })
        }
      },
      fail: () => {
        that.setData({ location: '定位成功' })
      }
    })
  },

  fetchAllShops: function () {
    const location = app.globalData.userLocation
    if (!location) {
      this.useMockData()
      return
    }

    const key = app.globalData.amapKey
    const that = this
    
    const categories = [
      { types: '050000', category: '吃', prefix: '🍔 ' },
      { types: '050100', category: '喝', prefix: '🥤 ' },
      { types: '050300', category: '玩', prefix: '🎮 ' }
    ]

    let allShops = []
    let completed = 0

    categories.forEach(cat => {
      wx.request({
        url: `https://restapi.amap.com/v3/place/around?key=${key}&location=${location.longitude},${location.latitude}&radius=3000&types=${cat.types}&output=json`,
        success: (res) => {
          if (res.data.status === '1' && res.data.pois && res.data.pois.length > 0) {
            const shops = res.data.pois.map(item => ({
              name: cat.prefix + item.name,
              address: item.address || '地址未知',
              category: cat.category,
              location: item.location ? {
                longitude: parseFloat(item.location.split(',')[0]),
                latitude: parseFloat(item.location.split(',')[1])
              } : null
            }))
            allShops = allShops.concat(shops)
          }
        },
        fail: () => {
          console.error('获取' + cat.category + '类店铺失败')
        },
        complete: () => {
          completed++
          if (completed === categories.length) {
            if (allShops.length === 0) {
              that.useMockData()
            } else {
              that.setData({
                shops: allShops,
                eatCount: allShops.filter(s => s.category === '吃').length,
                drinkCount: allShops.filter(s => s.category === '喝').length,
                playCount: allShops.filter(s => s.category === '玩').length
              })
              that.generateColors(allShops.length)
            }
          }
        }
      })
    })
  },

  useMockData: function () {
    const mockData = [
      { name: '🍔 麦当劳', address: '购物中心', category: '吃', location: null },
      { name: '🍔 肯德基', address: '步行街', category: '吃', location: null },
      { name: '🍔 沙县小吃', address: '街边', category: '吃', location: null },
      { name: '🥤 星巴克', address: '写字楼', category: '喝', location: null },
      { name: '🥤 喜茶', address: '商场', category: '喝', location: null },
      { name: '🥤 瑞幸咖啡', address: '地铁站', category: '喝', location: null },
      { name: '🎮 电影院', address: '商场', category: '玩', location: null },
      { name: '🎮 KTV', address: '娱乐城', category: '玩', location: null },
      { name: '🎮 桌游吧', address: '创意园', category: '玩', location: null }
    ]
    
    this.setData({
      shops: mockData,
      eatCount: 3,
      drinkCount: 3,
      playCount: 3
    })
    this.generateColors(mockData.length)
  },

  generateColors: function (count) {
    const allColors = [
      '#ff6b6b', '#ff8e53', '#ffd93d', '#ffaa00',
      '#4ecdc4', '#45b7d1', '#96ceb4', '#81ecec',
      '#a29bfe', '#6c5ce7', '#fd79a8', '#e84393'
    ]
    const colors = []
    for (let i = 0; i < count; i++) {
      colors.push(allColors[i % allColors.length])
    }
    this.setData({ colors })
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

  refreshLocation: function () {
    this.setData({ location: '获取位置中...', shops: [] })
    this.getLocation()
  }
})