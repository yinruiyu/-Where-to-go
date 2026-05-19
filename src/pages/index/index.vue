<template>
  <view class="page">
    <view class="header">
      <text class="title">今天吃什么？</text>
      <text class="sub">{{ shopStore.locationText }}</text>
      <text v-if="shopStore.lastError" class="warn">{{ shopStore.lastError }}</text>
    </view>

    <view v-if="shopStore.loading && !shopStore.hasShops" class="loading-box">
      <view class="spinner" />
      <text>正在获取附近美食…</text>
    </view>

    <template v-else>
      <spin-wheel
        ref="wheelRef"
        :items="shopStore.shops"
        :size-rpx="560"
        @result="onWheelResult"
      />

      <view class="actions">
        <button
          class="btn-spin"
          :disabled="shopStore.loading || spinning"
          @click="handleSpin"
        >
          {{ spinning ? '转动中…' : '转一转，听天由命' }}
        </button>
        <button
          class="btn-refresh"
          :loading="shopStore.loading"
          :disabled="spinning"
          @click="shopStore.refresh"
        >
          刷新推荐
        </button>
      </view>

      <view v-if="resultShop" class="result-card">
        <text class="result-label">就去这里</text>
        <text class="result-name">{{ resultShop.shopName }}</text>
        <text class="result-meta">
          {{ formatDistance(resultShop.distance) }}
          <text v-if="resultShop.score !== '--'"> · {{ resultShop.score }}分</text>
        </text>
        <text class="result-addr">{{ resultShop.address }}</text>
        <button class="btn-nav" @click="goNavigate">导航去这里</button>
        <button class="btn-share" open-type="share">分享给朋友</button>
      </view>

      <view class="shop-list card">
        <text class="list-title">本轮推荐（{{ shopStore.shops.length }}）</text>
        <view
          v-for="(s, i) in shopStore.shops"
          :key="s.shopId"
          class="shop-row"
        >
          <text class="rank" :class="{ top: i < 3 }">{{ i + 1 }}</text>
          <view class="shop-info">
            <text class="name">{{ s.shopName }}</text>
            <text class="meta">{{ formatDistance(s.distance) }}</text>
          </view>
        </view>
      </view>
    </template>

    <view class="footer-link" @click="goGames">
      <text>野炊聚会？去玩狼人杀 / 真心话 →</text>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { onShareAppMessage } from '@dcloudio/uni-app'
import { useShopStore } from '../../stores/shop.js'
import { navigateToShop } from '../../utils/amap.js'
import { formatDistance } from '../../utils/shop-helper.js'

const shopStore = useShopStore()
const wheelRef = ref(null)
const spinning = ref(false)
const resultShop = ref(null)
onMounted(() => {
  shopStore.init()
})

async function handleSpin() {
  if (!shopStore.hasShops) return
  spinning.value = true
  resultShop.value = null
  try {
    await wheelRef.value?.spin()
    uni.vibrateShort?.({ type: 'medium' })
  } finally {
    spinning.value = false
  }
}

function onWheelResult({ item }) {
  resultShop.value = item
}

function goNavigate() {
  if (resultShop.value) navigateToShop(resultShop.value)
}

function goGames() {
  uni.navigateTo({ url: '/pages/games/games' })
}

onShareAppMessage(() => {
  const name = resultShop.value?.shopName || '一家神秘好店'
  return {
    title: `转盘决定去：${name}，一起来吃！`,
    path: '/pages/index/index'
  }
})
</script>

<style lang="scss" scoped>
.page {
  padding: 32rpx 32rpx 120rpx;
  min-height: 100vh;
}

.header {
  text-align: center;
  margin-bottom: 24rpx;

  .title {
    display: block;
    font-size: 40rpx;
    font-weight: 700;
  }

  .sub {
    display: block;
    font-size: 26rpx;
    color: $text-muted;
    margin-top: 8rpx;
  }

  .warn {
    display: block;
    font-size: 24rpx;
    color: #b8860b;
    margin-top: 8rpx;
  }
}

.loading-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 120rpx 0;
  color: $text-muted;
  font-size: 28rpx;

  .spinner {
    width: 64rpx;
    height: 64rpx;
    border: 4rpx solid $border;
    border-top-color: $accent;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
    margin-bottom: 24rpx;
  }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20rpx;
  margin-top: 32rpx;
}

.btn-spin {
  @include btn-primary;
  width: 480rpx;
}

.btn-refresh {
  @include btn-secondary;
}

.result-card {
  @include card;
  margin-top: 32rpx;
  padding: 32rpx;
  text-align: center;

  .result-label {
    font-size: 24rpx;
    color: $accent;
  }

  .result-name {
    display: block;
    font-size: 40rpx;
    font-weight: 700;
    margin: 12rpx 0;
  }

  .result-meta, .result-addr {
    display: block;
    font-size: 26rpx;
    color: $text-muted;
  }

  .result-addr {
    margin-top: 8rpx;
    margin-bottom: 24rpx;
  }

  .btn-nav {
    @include btn-primary;
    width: 100%;
    margin-bottom: 16rpx;
  }

  .btn-share {
    @include btn-secondary;
    width: 100%;
  }
}

.card {
  @include card;
  margin-top: 32rpx;
  padding: 24rpx;
}

.list-title {
  font-weight: 600;
  font-size: 28rpx;
  margin-bottom: 16rpx;
  display: block;
}

.shop-row {
  display: flex;
  align-items: center;
  padding: 16rpx 0;
  border-bottom: 1rpx solid $border;

  &:last-child {
    border-bottom: none;
  }

  .rank {
    width: 44rpx;
    height: 44rpx;
    border-radius: 8rpx;
    background: $accent-soft;
    color: $accent;
    font-size: 24rpx;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 16rpx;
    flex-shrink: 0;

    &.top {
      background: $accent;
      color: #fff;
    }
  }

  .shop-info {
    flex: 1;
    min-width: 0;

    .name {
      display: block;
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .meta {
      font-size: 24rpx;
      color: $text-muted;
    }
  }
}

.footer-link {
  margin-top: 48rpx;
  text-align: center;
  color: $secondary;
  font-size: 28rpx;
  padding: 24rpx;
}
</style>
