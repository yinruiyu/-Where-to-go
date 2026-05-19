<template>
  <view class="page dark">
    <!-- 查看身份 -->
    <template v-if="store.phase === 'reveal'">
      <text class="phase-title">传阅手机 · 点击查看身份</text>
      <text class="phase-hint">看完后点击「隐藏」再传给下一位</text>
      <view
        v-for="p in store.assignments"
        :key="p.id"
        class="player-card"
        @click="toggleReveal(p.id)"
      >
        <text class="p-name">{{ p.name }}</text>
        <view v-if="store.revealed[p.id]" class="role-box" :style="{ borderColor: p.meta.color }">
          <text class="role-name" :style="{ color: p.meta.color }">{{ p.meta.name }}</text>
          <text class="role-camp">{{ p.meta.camp }}</text>
          <text class="role-desc">{{ p.meta.desc }}</text>
        </view>
        <text v-else class="tap-hint">点击查看身份</text>
      </view>
      <button class="btn-primary" @click="store.hideAllRoles">身份已确认 · 开始游戏</button>
    </template>

    <!-- 夜晚 -->
    <template v-else-if="store.phase === 'night'">
      <text class="phase-title">夜晚阶段</text>
      <view class="prompt-card">
        <text class="prompt-text">{{ currentNightPrompt }}</text>
      </view>
      <view class="step-ind">{{ store.nightStep }} / {{ nightPrompts.length }}</view>
      <button v-if="hasNextNight" class="btn-primary" @click="store.nextNightPrompt">下一条</button>
      <button v-else class="btn-primary" @click="store.startDay">天亮了</button>
    </template>

    <!-- 白天 -->
    <template v-else-if="store.phase === 'day'">
      <text class="phase-title">白天阶段</text>
      <view class="prompt-card">
        <text class="prompt-text">{{ currentDayPrompt }}</text>
      </view>
      <view class="step-ind">{{ store.dayStep }} / {{ dayPrompts.length }}</view>
      <button v-if="hasNextDay" class="btn-primary" @click="store.nextDayPrompt">下一条</button>
      <button v-else class="btn-secondary" @click="store.hideAllRoles">进入下一夜</button>
    </template>

    <button class="btn-reset" @click="resetGame">结束并重开</button>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { useWerewolfStore } from '../../../stores/werewolf.js'
import { NIGHT_PROMPTS, DAY_PROMPTS } from '../../../data/werewolf.js'

const store = useWerewolfStore()
const nightPrompts = NIGHT_PROMPTS
const dayPrompts = DAY_PROMPTS

const currentNightPrompt = computed(() =>
  nightPrompts[Math.min(store.nightStep, nightPrompts.length - 1)] || ''
)
const currentDayPrompt = computed(() =>
  dayPrompts[Math.min(store.dayStep, dayPrompts.length - 1)] || ''
)
const hasNextNight = computed(() => store.nightStep < nightPrompts.length - 1)
const hasNextDay = computed(() => store.dayStep < dayPrompts.length - 1)

function toggleReveal(id) {
  if (store.revealed[id]) {
    store.hideReveal(id)
  } else {
    store.revealPlayer(id)
    setTimeout(() => store.hideReveal(id), 8000)
  }
}

function resetGame() {
  uni.showModal({
    title: '结束本局？',
    success(res) {
      if (res.confirm) {
        store.reset()
        uni.navigateBack()
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.page.dark {
  min-height: 100vh;
  background: #1a1a2e;
  color: #eee;
  padding: 32rpx;
  padding-bottom: 120rpx;
}

.phase-title {
  display: block;
  font-size: 36rpx;
  font-weight: 700;
  margin-bottom: 8rpx;
}

.phase-hint {
  display: block;
  font-size: 26rpx;
  color: #888;
  margin-bottom: 32rpx;
}

.player-card {
  background: #252540;
  border-radius: 16rpx;
  padding: 28rpx;
  margin-bottom: 16rpx;

  .p-name {
    font-size: 32rpx;
    font-weight: 600;
  }

  .tap-hint {
    display: block;
    margin-top: 12rpx;
    color: #888;
    font-size: 26rpx;
  }

  .role-box {
    margin-top: 16rpx;
    padding: 20rpx;
    border-left: 6rpx solid;
    background: #1a1a2e;
    border-radius: 8rpx;

    .role-name {
      font-size: 36rpx;
      font-weight: 700;
      display: block;
    }

    .role-camp, .role-desc {
      display: block;
      font-size: 26rpx;
      color: #aaa;
      margin-top: 8rpx;
    }
  }
}

.prompt-card {
  background: #252540;
  border-radius: 24rpx;
  padding: 48rpx 32rpx;
  margin: 32rpx 0;

  .prompt-text {
    font-size: 34rpx;
    line-height: 1.6;
    text-align: center;
  }
}

.step-ind {
  text-align: center;
  color: #666;
  margin-bottom: 24rpx;
}

.btn-primary {
  background: #e85d4c;
  color: #fff;
  border-radius: 48rpx;
  margin-bottom: 16rpx;
  border: none;

  &::after { border: none; }
}

.btn-secondary {
  background: #2d6a6a;
  color: #fff;
  border-radius: 48rpx;
  margin-bottom: 16rpx;
  border: none;

  &::after { border: none; }
}

.btn-reset {
  margin-top: 48rpx;
  background: transparent;
  color: #666;
  font-size: 28rpx;
  border: none;

  &::after { border: none; }
}
</style>
