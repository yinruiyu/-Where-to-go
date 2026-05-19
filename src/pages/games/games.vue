<template>
  <view class="page">
    <text class="title">聚会玩什么</text>
    <text class="sub">野炊、露营、聚餐必备 · 离线可玩</text>

    <view class="game-grid">
      <view class="game-card wolf" @click="goWerewolf">
        <text class="icon">🐺</text>
        <text class="name">狼人杀</text>
        <text class="desc">4~12 人 · 自动发身份 · 主持人引导</text>
      </view>
      <view class="game-card truth" @click="goTruth">
        <text class="icon">🎭</text>
        <text class="name">真心话大冒险</text>
        <text class="desc">情侣 / 闺蜜 / 好友专属题库</text>
      </view>
    </view>

    <view class="tips card">
      <text class="tips-title">小提示</text>
      <text class="tips-item">· 狼人杀建议面对面传阅手机查看身份</text>
      <text class="tips-item">· 真心话题库已过滤过激内容</text>
      <text class="tips-item">· 游戏模块为分包，不占用主包体积</text>
    </view>
  </view>
</template>

<script setup>
function goWerewolf() {
  uni.navigateTo({ url: '/subpkg-werewolf/pages/index/index' })
}

function goTruth() {
  uni.navigateTo({ url: '/subpkg-truth/pages/index/index' })
}
</script>

<style lang="scss" scoped>
.page {
  padding: 40rpx 32rpx;
  min-height: 100vh;
}

.title {
  display: block;
  font-size: 44rpx;
  font-weight: 700;
}

.sub {
  display: block;
  font-size: 28rpx;
  color: $text-muted;
  margin: 12rpx 0 40rpx;
}

.game-grid {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.game-card {
  @include card;
  padding: 40rpx 32rpx;

  .icon {
    font-size: 64rpx;
    display: block;
    margin-bottom: 12rpx;
  }

  .name {
    display: block;
    font-size: 36rpx;
    font-weight: 700;
    margin-bottom: 8rpx;
  }

  .desc {
    font-size: 26rpx;
    color: $text-muted;
  }

  &.wolf {
    border-left: 8rpx solid #1a1a2e;
  }

  &.truth {
    border-left: 8rpx solid $accent;
  }
}

.tips {
  @include card;
  margin-top: 40rpx;
  padding: 28rpx;

  .tips-title {
    font-weight: 600;
    display: block;
    margin-bottom: 16rpx;
  }

  .tips-item {
    display: block;
    font-size: 26rpx;
    color: $text-muted;
    line-height: 1.8;
  }
}
</style>
