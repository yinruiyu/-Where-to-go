import { CACHE_TTL_MS } from '../config/amap.js'

const SHOP_CACHE_KEY = 'banju_shop_cache'
const POI_POOL_KEY = 'banju_poi_pool'

export function setShopCache(shops, lat, lng) {
  uni.setStorageSync(SHOP_CACHE_KEY, {
    shops,
    lat,
    lng,
    ts: Date.now()
  })
}

export function getShopCache() {
  const raw = uni.getStorageSync(SHOP_CACHE_KEY)
  if (!raw || !raw.ts) return null
  if (Date.now() - raw.ts > CACHE_TTL_MS) return null
  return raw
}

export function setPoiPool(pois) {
  uni.setStorageSync(POI_POOL_KEY, { pois, ts: Date.now() })
}

export function getPoiPool() {
  const raw = uni.getStorageSync(POI_POOL_KEY)
  if (!raw || !raw.ts) return null
  if (Date.now() - raw.ts > CACHE_TTL_MS) return null
  return raw.pois || []
}

export function saveLastBatchIds(ids) {
  uni.setStorageSync('banju_last_batch_ids', ids)
}

export function getLastBatchIds() {
  return uni.getStorageSync('banju_last_batch_ids') || []
}
