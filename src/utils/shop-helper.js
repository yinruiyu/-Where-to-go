import { WHEEL_COUNT } from '../config/amap.js'
import { getLastBatchIds, saveLastBatchIds } from './cache.js'

/** POI → 转盘店铺结构 */
export function poiToShop(poi) {
  const [lng, lat] = (poi.location || '0,0').split(',').map(Number)
  let score = '--'
  if (poi.biz_ext) {
    try {
      const ext = typeof poi.biz_ext === 'string' ? JSON.parse(poi.biz_ext) : poi.biz_ext
      if (ext.rating) score = parseFloat(ext.rating) || ext.rating
    } catch (_) {
      /* ignore */
    }
  }
  return {
    shopId: poi.id,
    shopName: poi.name,
    distance: parseInt(poi.distance, 10) || 0,
    score,
    address: poi.address || [poi.pname, poi.cityname, poi.adname].filter(Boolean).join(''),
    source: '高德地图',
    latitude: lat,
    longitude: lng,
    typecode: poi.typecode || ''
  }
}

/** 过滤无效、非餐饮 POI */
export function filterFoodPois(pois) {
  const seen = new Set()
  return (pois || []).filter((p) => {
    if (!p?.id || !p?.name) return false
    const code = p.typecode || ''
    if (code && !code.startsWith('05')) return false
    if (seen.has(p.id)) return false
    seen.add(p.id)
    return true
  })
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * 从 POI 池随机抽 10 家，尽量避免与上一批重复
 */
export function pickRandomShops(pois, count = WHEEL_COUNT, excludeIds = []) {
  const exclude = new Set([...excludeIds, ...getLastBatchIds()])
  let pool = filterFoodPois(pois).map(poiToShop)
  let candidates = pool.filter((s) => !exclude.has(s.shopId))
  if (candidates.length < count) {
    candidates = pool.filter((s) => !excludeIds.includes(s.shopId))
  }
  if (candidates.length < count) {
    candidates = pool
  }
  const picked = shuffle(candidates).slice(0, count)
  saveLastBatchIds(picked.map((s) => s.shopId))
  return picked
}

export function formatDistance(m) {
  if (m < 1000) return `${m}m`
  return `${(m / 1000).toFixed(1)}km`
}
