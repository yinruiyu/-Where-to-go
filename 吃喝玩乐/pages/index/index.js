const app = getApp()

Page({
  data: {
    location: '获取位置中...',
    loading: true,
    foodShops: [],
    drinkShops: [],
    playShops: [],
    foodColors: ['#ff6b6b', '#ff8e53', '#ffd93d', '#ffaa00', '#ff6b6b', '#ff8e53'],
    drinkColors: ['#4ecdc4', '#45b7d1', '#96ceb4', '#81ecec', '#4ecdc4', '#45b7d1'],
    playColors: ['#45b7d1', '#a29bfe', '#6c5ce7', '#fd79a8', '#45b7d1', '#a29bfe']
  },

  onLoad: function () {
    this.getLocation()
  },

  getLocation: function () {
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        const latitude = res.latitude
        const longitude = res.longitude
        app.globalData.userLocation = { latitude, longitude }
        this.reverseGeocode(latitude, longitude)
        this.fetchShops(latitude, longitude)
      },
      fail: (err) => {
        console.error('获取位置失败:', err)
        this.setData({
          location: '获取位置失败',
          loading: false
        })
        this.showMockData()
      }
    })
  },

  reverseGeocode: function (latitude, longitude) {
    const key = app.globalData.amapKey
    wx.request({
      url: `https://restapi.amap.com/v3/geocode/regeo?key=${key}&location=${longitude},${latitude}`,
      success: (res) => {
        if (res.data.status === '1') {
          const address = res.data.regeocode.addressComponent
          const locationText = `${address.city}${address.district}${address.streetNumber.street || ''}`
          this.setData({ location: locationText })
        }
      }
    })
  },

  fetchShops: function (latitude, longitude) {
    const key = app.globalData.amapKey
    
    const types = {
      food: '050000',
      drink: '050100',
      play: '050300'
    }

    let completed = 0
    
    Object.keys(types).forEach((type) => {
      wx.request({
        url: `https://restapi.amap.com/v3/place/around?key=${key}&location=${longitude},${latitude}&radius=2000&types=${types[type]}&output=json`,
        success: (res) => {
          if (res.data.status === '1') {
            const shops = res.data.pois.map(item => ({
              name: item.name,
              address: item.address,
              distance: item.distance
            }))
            this.setData({
              [`${type}Shops`]: shops.length > 0 ? shops : this.getMockShops(type)
            })
          } else {
            this.setData({
              [`${type}Shops`]: this.getMockShops(type)
            })
          }
        },
        fail: () => {
          this.setData({
            [`${type}Shops`]: this.getMockShops(type)
          })
        },
        complete: () => {
          completed++
          if (completed === 3) {
            this.setData({ loading: false })
          }
        }
      })
    })
  },

  getMockShops: function (type) {
    const mockData = {
      food: [
        { name: '麦当劳', address: '附近商业街', distance: '500' },
        { name: '肯德基', address: '购物中心', distance: '800' },
        { name: '沙县小吃', address: '小区门口', distance: '300' },
        { name: '兰州拉面', address: '街边', distance: '450' },
        { name: '重庆火锅', address: '美食街', distance: '1200' },
        { name: '川菜馆', address: '步行街', distance: '600' }
      ],
      drink: [
        { name: '星巴克', address: '写字楼', distance: '400' },
        { name: '喜茶', address: '商场', distance: '700' },
        { name: '奈雪的茶', address: '商业街', distance: '900' },
        { name: '瑞幸咖啡', address: '地铁站', distance: '350' },
        { name: '蜜雪冰城', address: '学校门口', distance: '550' },
        { name: 'CoCo都可', address: '步行街', distance: '850' }
      ],
      play: [
        { name: '电影院', address: '商场顶层', distance: '600' },
        { name: 'KTV', address: '娱乐城', distance: '1000' },
        { name: '桌游吧', address: '创意园', distance: '800' },
        { name: '网咖', address: '商业街', distance: '400' },
        { name: '健身房', address: '小区会所', distance: '300' },
        { name: '密室逃脱', address: '步行街', distance: '750' }
      ]
    }
    return mockData[type] || []
  },

  showMockData: function () {
    this.setData({
      foodShops: this.getMockShops('food'),
      drinkShops: this.getMockShops('drink'),
      playShops: this.getMockShops('play'),
      loading: false
    })
  },

  refreshLocation: function () {
    this.setData({
      loading: true,
      location: '获取位置中...'
    })
    this.getLocation()
  },

  onFoodResult: function (e) {
    const item = e.detail.item
    wx.showToast({
      title: `抽到：${item.name}`,
      icon: 'none',
      duration: 2000
    })
  },

  onDrinkResult: function (e) {
    const item = e.detail.item
    wx.showToast({
      title: `抽到：${item.name}`,
      icon: 'none',
      duration: 2000
    })
  },

  onPlayResult: function (e) {
    const item = e.detail.item
    wx.showToast({
      title: `抽到：${item.name}`,
      icon: 'none',
      duration: 2000
    })
  }
})