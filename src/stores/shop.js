import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { loadFoodDataWithFallback, setShopsCache } from '../utils/amap.js'
import { pickRandomShops } from '../utils/shop-helper.js'
import { getLastBatchIds } from '../utils/cache.js'

export const useShopStore = defineStore('shop', () => {
  const shops = ref([])
  const poiPool = ref([])
  const loading = ref(false)
  const locationText = ref('定位中…')
  const lat = ref(null)
  const lng = ref(null)
  const refreshCount = ref(0)
  const lastError = ref('')
  const sortBy = ref('random')

  const hasShops = computed(() => shops.value.length > 0)

  function applyRandomBatch(excludeIds = []) {
    if (!poiPool.value.length) return []
    const batch = pickRandomShops(poiPool.value, 10, excludeIds)
    shops.value = batch
    if (lat.value != null) {
      setShopsCache(batch, lat.value, lng.value)
    }
    return batch
  }

  async function init() {
    loading.value = true
    lastError.value = ''
    try {
      const result = await loadFoodDataWithFallback()
      poiPool.value = result.pois
      lat.value = result.lat
      lng.value = result.lng
      locationText.value = result.fromCache ? '已使用缓存数据' : '当前位置附近'
      applyRandomBatch()
      if (result.fromCache && result.error) {
        lastError.value = '网络不佳，已使用缓存'
      }
    } catch (e) {
      if (e.fallbackShops) {
        shops.value = e.fallbackShops
        locationText.value = '离线缓存'
        lastError.value = e.message
      } else {
        lastError.value = e.message || '加载失败'
        uni.showToast({ title: lastError.value, icon: 'none' })
      }
    } finally {
      loading.value = false
    }
  }

  async function refresh() {
    if (loading.value) return
    loading.value = true
    refreshCount.value += 1
    const prevIds = getLastBatchIds()
    try {
      if (poiPool.value.length < 15) {
        const result = await loadFoodDataWithFallback()
        poiPool.value = result.pois
        lat.value = result.lat
        lng.value = result.lng
      }
      applyRandomBatch(prevIds)
      uni.vibrateShort?.({ type: 'light' })
    } catch (e) {
      if (poiPool.value.length) {
        applyRandomBatch(prevIds)
      } else {
        uni.showToast({ title: '刷新失败', icon: 'none' })
      }
    } finally {
      loading.value = false
    }
  }

  return {
    shops,
    poiPool,
    loading,
    locationText,
    lat,
    lng,
    refreshCount,
    lastError,
    sortBy,
    hasShops,
    init,
    refresh,
    applyRandomBatch
  }
})
