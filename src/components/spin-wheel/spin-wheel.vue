<template>
  <view class="wheel-wrap">
    <view class="wheel-box" :style="{ width: sizeRpx + 'rpx', height: sizeRpx + 'rpx' }">
      <view class="pointer" />
      <canvas
        canvas-id="spinWheel"
        class="wheel-canvas"
        :style="{ width: sizeRpx + 'rpx', height: sizeRpx + 'rpx' }"
      />
      <view class="wheel-hub">GO</view>
    </view>
  </view>
</template>

<script setup>
import { ref, watch, onMounted, getCurrentInstance } from 'vue'

const props = defineProps({
  items: { type: Array, default: () => [] },
  sizeRpx: { type: Number, default: 560 }
})

const emit = defineEmits(['result'])

const rotation = ref(0)
const spinning = ref(false)
let ctx = null

const COLORS = [
  '#e85d4c', '#2d6a6a', '#f4a261', '#264653', '#e9c46a',
  '#8ab17d', '#bc6c25', '#6d6875', '#ff8fab', '#a8dadc'
]

function getLabels() {
  return props.items.map((it) =>
    typeof it === 'string' ? it : it.shopName || '未知'
  )
}

function getCtx() {
  if (!ctx) {
    const inst = getCurrentInstance()
    ctx = uni.createCanvasContext('spinWheel', inst.proxy)
  }
  return ctx
}

function drawWheel(rot = rotation.value) {
  const c = getCtx()
  if (!c) return

  const labels = getLabels()
  const display = labels.length ? labels : ['暂无']
  const count = display.length
  const size = uni.upx2px(props.sizeRpx)
  const cx = size / 2
  const cy = size / 2
  const r = cx - 6

  c.clearRect(0, 0, size, size)
  c.save()
  c.translate(cx, cy)
  c.rotate(rot)
  const slice = (2 * Math.PI) / count

  for (let i = 0; i < count; i++) {
    c.beginPath()
    c.moveTo(0, 0)
    c.arc(0, 0, r, i * slice, (i + 1) * slice)
    c.closePath()
    c.setFillStyle(COLORS[i % COLORS.length])
    c.fill()
    c.setStrokeStyle('#ffffff')
    c.setLineWidth(2)
    c.stroke()

    c.save()
    c.rotate(i * slice + slice / 2)
    c.setFillStyle('#ffffff')
    c.setFontSize(11)
    c.setTextAlign('right')
    const text = display[i].length > 5 ? display[i].slice(0, 4) + '…' : display[i]
    c.fillText(text, r - 14, 5)
    c.restore()
  }
  c.restore()
  c.draw()
}

function easeOut(t) {
  return 1 - Math.pow(1 - t, 3)
}

function spin() {
  const labels = getLabels()
  if (spinning.value || labels.length < 2) {
    if (labels.length < 2) {
      uni.showToast({ title: '店铺不足，请先刷新', icon: 'none' })
    }
    return Promise.resolve(null)
  }

  return new Promise((resolve) => {
    spinning.value = true
    const n = labels.length
    const idx = Math.floor(Math.random() * n)
    const slice = (2 * Math.PI) / n
    const target =
      rotation.value + 4 * Math.PI + (2 * Math.PI - idx * slice - slice / 2)
    const start = rotation.value
    const duration = 4000
    const t0 = Date.now()

    const tick = () => {
      const p = Math.min((Date.now() - t0) / duration, 1)
      rotation.value = start + (target - start) * easeOut(p)
      drawWheel(rotation.value)
      if (p < 1) {
        setTimeout(tick, 16)
      } else {
        spinning.value = false
        const item = props.items[idx]
        emit('result', { index: idx, item })
        resolve({ index: idx, item })
      }
    }
    tick()
  })
}

watch(
  () => props.items,
  () => {
    rotation.value = 0
    setTimeout(() => drawWheel(0), 50)
  },
  { deep: true }
)

onMounted(() => {
  setTimeout(() => drawWheel(0), 150)
})

defineExpose({ spin, spinning })
</script>

<style lang="scss" scoped>
.wheel-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.wheel-box {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.wheel-canvas {
  border-radius: 50%;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
}

.pointer {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 16rpx solid transparent;
  border-right: 16rpx solid transparent;
  border-top: 28rpx solid $accent;
  z-index: 2;
}

.wheel-hub {
  position: absolute;
  width: 88rpx;
  height: 88rpx;
  background: #fff;
  border-radius: 50%;
  border: 4rpx solid $accent;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22rpx;
  font-weight: 700;
  color: $accent;
  z-index: 3;
}
</style>
