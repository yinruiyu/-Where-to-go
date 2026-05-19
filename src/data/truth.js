/** 题库：按关系分类，已做基础敏感过滤 */
export const TRUTH_BANK = {
  couple: {
    label: '情侣',
    truths: [
      '你觉得我们之间最浪漫的瞬间是什么？',
      '说一件你偷偷为我做过的事。',
      '如果可以改变我一个习惯，你会选什么？',
      '你第一次对我心动是什么时候？',
      '我们之间你最感谢的一件事是什么？'
    ],
    dares: [
      '对视 30 秒不许笑。',
      '用三种语气对我说「我喜欢你」。',
      '学我的某个习惯动作给大家看。',
      '牵着手绕营地走一圈。',
      '给我发一条仅我能看到的甜蜜语音（可现场录）。'
    ]
  },
  bestie: {
    label: '闺蜜',
    truths: [
      '说一个你只会告诉我、不会告诉别人的秘密。',
      '现场点评在场每个人的穿搭打分。',
      '你最近一次吃醋是因为什么？',
      '如果我们互换身份一天，你第一件事做什么？',
      '说出一个你对在场某人的第一印象。'
    ],
    dares: [
      '模仿在场一位闺蜜的经典表情。',
      '用方言念一段绕口令。',
      '和右边的人十指相扣 20 秒。',
      '发一条朋友圈夸在场所有人（可设分组）。',
      '即兴表演「见偶像」的激动样子。'
    ]
  },
  friend: {
    label: '好朋友',
    truths: [
      '说一个你童年最糗的事。',
      '你觉得自己最大的优点和缺点是什么？',
      '如果中奖 100 万，你会怎么花？',
      '说一个你对在场某人第一印象和现在的反差。',
      '你最近一次撒谎是什么时候？'
    ],
    dares: [
      '做 10 个俯卧撑或 20 个深蹲。',
      '用唱歌的调子说：「我爱野炊」。',
      '抽签决定的人请你喝饮料。',
      '和离你最远的人击掌三次。',
      '即兴编一句押韵口号喊三遍。'
    ]
  }
}

const BLOCKED = ['色情', '赌博', '违法', '毒品']

export function filterQuestion(text) {
  return !BLOCKED.some((w) => text.includes(w))
}

export function pickQuestion(relation, type) {
  const bank = TRUTH_BANK[relation] || TRUTH_BANK.friend
  const list = type === 'dare' ? bank.dares : bank.truths
  const safe = list.filter(filterQuestion)
  if (!safe.length) return '换一题试试吧～'
  return safe[Math.floor(Math.random() * safe.length)]
}
