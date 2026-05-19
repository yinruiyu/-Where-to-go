<script setup>
import { onLaunch } from '@dcloudio/uni-app'

onLaunch(() => {
  console.log('结伴玩 启动')
})
</script>

<style lang="scss">
page {
  background-color: $bg-color;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Helvetica Neue', sans-serif;
  color: $text-color;
  font-size: 28rpx;
  box-sizing: border-box;
}

view, text, button {
  box-sizing: border-box;
}
</style>
