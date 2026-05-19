# 周末去哪玩 · Where-to-go

> 仓库地址：https://github.com/yinruiyu/-Where-to-go

不知道周末去哪吃、去哪玩？打开微信小程序，获取附近 3 公里内的美食推荐，转盘帮你做决定；聚会还可玩狼人杀、真心话大冒险。

## 功能

- **附近美食推荐**：基于高德地图 POI，默认 3km，不足时自动扩圈
- **转盘决策**：从候选店中随机抽取，避免「选择困难」
- **一键导航**：跳转微信地图导航到选中店铺
- **聚会娱乐**：狼人杀、真心话大冒险子包

## 技术栈

- uni-app + Vue 3 + Pinia
- 微信小程序
- 高德地图 Web 服务 API

## 本地开发

```bash
npm install
npm run dev:mp-weixin
```

用微信开发者工具打开 `dist/dev/mp-weixin` 目录预览。

```bash
npm run build:mp-weixin
```

## 目录说明

| 路径 | 说明 |
|------|------|
| `src/` | uni-app 源码（主工程） |
| `吃喝玩乐/` | 早期原生小程序版本（归档） |

## 配置

在 `src/config/amap.js` 中配置你的高德地图 Key。

## License

MIT
