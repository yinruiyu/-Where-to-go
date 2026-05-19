import {
  AMAP_KEY,
  AMAP_AROUND_URL,
  DEFAULT_RADIUS,
  FOOD_TYPES
} from '../config/amap.js'
import { filterFoodPois } from './shop-helper.js'
import { getPoiPool, setPoiPool, getShopCache, setShopCache } from './cache.js'

function requestAround(lat, lng, radius, page = 1) {
  return new Promise((resolve, reject) => {
    uni.request({
      url: AMAP_AROUND_URL,
      method: 'GET',
      timeout: 8000,
      data: {
        key: AMAP_KEY,
        location: `${lng},${lat}`,
        radius,
        types: FOOD_TYPES,
        offset: 25,
        page,
        extensions: 'all'
      },
      success(res) {
        const data = res.data
        if (data?.status === '1' && Array.isArray(data.pois)) {
          resolve(data.pois)
        } else {
          reject(new Error(data?.info || '高德接口返回异常'))
        }
      },
      fail(err) {
        reject(err)
      }
    })
  })
}

/** 拉取多页 POI，半径不足时扩大 */
export async function fetchNearbyFoodPois(lat, lng, minCount = 30) {
  let radius = DEFAULT_RADIUS
  let all = []

  for (let attempt = 0; attempt < 3; attempt++) {
    all = []
    for (let page = 1; page <= 3; page++) {
      try {
        const pois = await requestAround(lat, lng, radius, page)
        all.push(...pois)
        if (pois.length < 25) break
      } catch (e) {
        if (page === 1) throw e
        break
      }
    }
    all = filterFoodPois(all)
    if (all.length >= minCount) break
    radius = Math.min(radius + 3000, 10000)
  }

  if (all.length) {
    setPoiPool(all)
  }
  return all
}

/** 获取定位（gcj02 供高德/微信地图） */
export function getUserLocation() {
  return new Promise((resolve, reject) => {
    uni.getLocation({
      type: 'gcj02',
      isHighAccuracy: true,
      success: resolve,
      fail: (err) => {
        uni.showModal({
          title: '需要位置权限',
          content: '请在设置中开启位置权限，以便推荐附近美食',
          confirmText: '去设置',
          success(m) {
            if (m.confirm) {
              uni.openSetting({
                success(setting) {
                  if (setting.authSetting['scope.userLocation']) {
                    getUserLocation().then(resolve).catch(reject)
                  } else {
                    reject(err)
                  }
                }
              })
            } else {
              reject(err)
            }
          }
        })
      }
    })
  })
}

/** 带缓存兜底的完整拉取流程 */
export async function loadFoodDataWithFallback() {
  try {
    const loc = await getUserLocation()
    const pois = await fetchNearbyFoodPois(loc.latitude, loc.longitude)
    return {
      pois,
      lat: loc.latitude,
      lng: loc.longitude,
      fromCache: false
    }
  } catch (e) {
    const cached = getShopCache()
    const pool = getPoiPool()
    if (pool?.length) {
      return {
        pois: pool,
        lat: cached?.lat,
        lng: cached?.lng,
        fromCache: true,
        error: e
      }
    }
    if (cached?.shops?.length) {
      throw Object.assign(new Error('网络异常，仅显示上次缓存'), {
        fallbackShops: cached.shops
      })
    }
    throw e
  }
}

export function navigateToShop(shop) {
  if (!shop?.latitude || !shop?.longitude) {
    uni.showToast({ title: '缺少坐标，无法导航', icon: 'none' })
    return
  }
  uni.openLocation({
    latitude: shop.latitude,
    longitude: shop.longitude,
    name: shop.shopName,
    address: shop.address || '',
    scale: 16
  })
}

export function setShopsCache(shops, lat, lng) {
  setShopCache(shops, lat, lng)
}
