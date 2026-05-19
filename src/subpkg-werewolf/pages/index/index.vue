<template>
  <view class="page dark">
    <text class="title">狼人杀 · 发身份</text>
    <text class="sub">4~12 人 · 离线运行 · 传阅手机查看</text>

    <view class="card">
      <text class="label">玩家人数</text>
      <slider
        :min="4"
        :max="12"
        :value="count"
        show-value
        activeColor="#e85d4c"
        @change="onCountChange"
      />

      <text class="label">玩家昵称（每行一个，或用逗号分隔）</text>
      <textarea
        v-model="namesText"
        class="input-area"
        placeholder="玩家1&#10;玩家2&#10;玩家3&#10;…"
        :maxlength="200"
      />
    </view>

    <button class="btn-start" @click="startGame">开始发牌</button>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useWerewolfStore } from '../../../stores/werewolf.js'

const store = useWerewolfStore()
const count = ref(6)
const namesText = ref('玩家1\n玩家2\n玩家3\n玩家4\n玩家5\n玩家6')

const parsedNames = computed(() => {
  const raw = namesText.value
    .split(/[\n,，、]/)
    .map((s) => s.trim())
    .filter(Boolean)
  return raw
})

function onCountChange(e) {
  count.value = e.detail.value
}

function startGame() {
  let names = parsedNames.value
  if (names.length < count.value) {
    for (let i = names.length; i < count.value; i++) {
      names.push(`玩家${i + 1}`)
    }
  }
  names = names.slice(0, count.value)
  if (names.length < 4) {
    uni.showToast({ title: '至少 4 人', icon: 'none' })
    return
  }
  try {
    store.setup(names.length, names)
    uni.navigateTo({ url: '/subpkg-werewolf/pages/play/play' })
  } catch (e) {
    uni.showToast({ title: e.message, icon: 'none' })
  }
}
</script>

<style lang="scss" scoped>
.page.dark {
  min-height: 100vh;
  background: #1a1a2e;
  color: #eee;
  padding: 40rpx 32rpx;
}

.title {
  display: block;
  font-size: 44rpx;
  font-weight: 700;
}

.sub {
  display: block;
  font-size: 26rpx;
  color: #999;
  margin: 12rpx 0 40rpx;
}

.card {
  background: #252540;
  border-radius: 24rpx;
  padding: 28rpx;
  margin-bottom: 40rpx;

  .label {
    display: block;
    font-size: 28rpx;
    margin: 24rpx 0 12rpx;
    color: #ccc;

    &:first-child {
      margin-top: 0;
    }
  }
}

.input-area {
  width: 100%;
  min-height: 240rpx;
  background: #1a1a2e;
  border-radius: 12rpx;
  padding: 20rpx;
  color: #fff;
  font-size: 28rpx;
}

.btn-start {
  background: #e85d4c;
  color: #fff;
  border-radius: 48rpx;
  font-size: 32rpx;
  font-weight: 600;
  line-height: 96rpx;
  border: none;

  &::after {
    border: none;
  }
}
</style>
