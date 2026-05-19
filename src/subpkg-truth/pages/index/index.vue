<template>
  <view class="page">
    <text class="title">真心话大冒险</text>

    <view class="relation-tabs">
      <view
        v-for="(item, key) in banks"
        :key="key"
        class="tab"
        :class="{ active: relation === key }"
        @click="relation = key"
      >
        {{ item.label }}
      </view>
    </view>

    <view class="type-tabs">
      <view class="tab" :class="{ active: qType === 'truth' }" @click="qType = 'truth'">真心话</view>
      <view class="tab" :class="{ active: qType === 'dare' }" @click="qType = 'dare'">大冒险</view>
    </view>

    <view class="card question-card">
      <text class="q-label">{{ qType === 'truth' ? '真心话' : '大冒险' }}</text>
      <text class="q-text">{{ currentQ }}</text>
    </view>

    <button class="btn-primary" @click="nextQuestion">换一个</button>
    <button class="btn-secondary" @click="copyQuestion">复制题目</button>

    <text class="hint">已过滤敏感词 · 情侣/闺蜜/好友题库独立</text>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { TRUTH_BANK, pickQuestion } from '../../../data/truth.js'

const banks = TRUTH_BANK
const relation = ref('couple')
const qType = ref('truth')
const currentQ = ref('')

function nextQuestion() {
  currentQ.value = pickQuestion(relation.value, qType.value)
  uni.vibrateShort?.({ type: 'light' })
}

function copyQuestion() {
  uni.setClipboardData({
    data: currentQ.value,
    success() {
      uni.showToast({ title: '已复制', icon: 'success' })
    }
  })
}

onMounted(nextQuestion)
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
  margin-bottom: 32rpx;
}

.relation-tabs, .type-tabs {
  display: flex;
  gap: 16rpx;
  margin-bottom: 24rpx;
}

.tab {
  flex: 1;
  text-align: center;
  padding: 20rpx;
  border-radius: 16rpx;
  background: $surface;
  border: 1rpx solid $border;
  font-size: 28rpx;

  &.active {
    background: $accent-soft;
    border-color: $accent;
    color: $accent;
    font-weight: 600;
  }
}

.question-card {
  @include card;
  min-height: 320rpx;
  padding: 48rpx 32rpx;
  margin: 32rpx 0;
  display: flex;
  flex-direction: column;
  justify-content: center;

  .q-label {
    font-size: 24rpx;
    color: $accent;
    margin-bottom: 16rpx;
  }

  .q-text {
    font-size: 36rpx;
    line-height: 1.6;
    font-weight: 500;
  }
}

.btn-primary {
  @include btn-primary;
  width: 100%;
  margin-bottom: 20rpx;
}

.btn-secondary {
  @include btn-secondary;
  width: 100%;
}

.hint {
  display: block;
  text-align: center;
  font-size: 24rpx;
  color: $text-muted;
  margin-top: 40rpx;
}
</style>
