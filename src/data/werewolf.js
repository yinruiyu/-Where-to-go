export const ROLE_META = {
  wolf: { name: '狼人', camp: '狼', desc: '夜晚与同伴共同选择击杀目标', color: '#c44569' },
  villager: { name: '平民', camp: '好人', desc: '白天参与讨论并投票', color: '#2d6a6a' },
  seer: { name: '预言家', camp: '好人', desc: '每晚可查验一名玩家身份', color: '#457b9d' },
  witch: { name: '女巫', camp: '好人', desc: '拥有一瓶解药和一瓶毒药（各用一次）', color: '#8e44ad' },
  hunter: { name: '猎人', camp: '好人', desc: '死亡时可开枪带走一人', color: '#e67e22' }
}

/** 按人数生成角色配置 */
export function buildRoles(playerCount) {
  const roles = []
  if (playerCount < 4 || playerCount > 12) {
    throw new Error('人数需在 4~12 人之间')
  }

  if (playerCount <= 5) {
    roles.push('wolf', 'seer')
  } else if (playerCount <= 8) {
    roles.push('wolf', 'wolf', 'seer', 'witch')
  } else {
    roles.push('wolf', 'wolf', 'wolf', 'seer', 'witch', 'hunter')
  }

  while (roles.length < playerCount) {
    roles.push('villager')
  }

  return shuffle(roles)
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export const NIGHT_PROMPTS = [
  '【夜晚】所有人请闭眼',
  '【狼人】请睁眼，互相确认同伴，选择击杀目标后闭眼',
  '【女巫】请睁眼，是否使用解药/毒药？完成后闭眼',
  '【预言家】请睁眼，选择一名玩家查验，完成后闭眼',
  '【天亮】所有人请睁眼，主持人宣布昨夜信息'
]

export const DAY_PROMPTS = [
  '【白天】从昨夜出局玩家左手边开始发言',
  '【投票】讨论结束后，同时指向要投票出局的玩家',
  '【平票】若平票则 PK 发言，再次平票则无人出局'
]
