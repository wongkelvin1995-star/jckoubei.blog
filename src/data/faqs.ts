export interface FaqItem {
  question: string;
  answer: string;
  relatedUrl: string;
  relatedLabel: string;
}

export const homepageFaqs: FaqItem[] = [
  {
    question: '机场口碑和机场推荐有什么区别？',
    answer: '口碑侧重来源、真实体验与长期服务记录；推荐还需结合用户的预算、流量需求、设备与风险承受能力。',
    relatedUrl: '/recommendations/',
    relatedLabel: '查看口碑机场推荐原则',
  },
  {
    question: '机场评价如何判断真假？',
    answer: '检查来源、发布日期、具体使用情境、是否存在推广利益关系，以及多平台内容是否为同一稿件转载。',
    relatedUrl: '/reviews/guide/',
    relatedLabel: '阅读可信评价识别指南',
  },
  {
    question: '本站的品牌顺序是性能排行榜吗？',
    answer: '不是。资料中的展示顺序按档案编号顺排（#1–#34），仅用于目录管理，不能代表实测速度或服务质量排名。',
    relatedUrl: '/methodology/ranking/',
    relatedLabel: '了解信誉排行与样本限制',
  },
  {
    question: '价格越高是否越稳定？',
    answer: '不能仅凭价格推断稳定性，需要同条件下可追溯的晚高峰测试、故障公告及售后处理记录。',
    relatedUrl: '/service/stability/',
    relatedLabel: '查看稳定性评价方法',
  },
  {
    question: '机场靠谱吗怎么判断？',
    answer: '核对服务条款、入口可用性、联系方式、付款渠道、历史记录连续性以及近期可核验的用户反馈。',
    relatedUrl: '/risk/reliability/',
    relatedLabel: '阅读服务商信誉核验方法',
  },
  {
    question: '机场安全吗？',
    answer: '无法一概而论；购买前应核对隐私政策、官方客户端签名与来源、订阅链接及账号凭据保护机制。',
    relatedUrl: '/risk/security/',
    relatedLabel: '查看安全与隐私检查清单',
  },
  {
    question: '没有评价是不是说明品牌不好？',
    answer: '不是。缺少可核验反馈仅表示当前公开样本不足，不能直接等同于服务质量差或不可用。',
    relatedUrl: '/reviews/',
    relatedLabel: '查看用户评价与证据记录',
  },
  {
    question: '机场套餐价格是实时的吗？',
    answer: '本站展示的是 2026-11-27 整理的历史公开记录（含口径冲突版本），付款前务必以商家结算页为准。',
    relatedUrl: '/compare/plans/',
    relatedLabel: '对比历史套餐与价格口径',
  },
  {
    question: '年付套餐一定划算吗？',
    answer: '折合月费较低不代表总成本一定更低，还需考虑流量重置规则、退款限制以及长期服务中断风险。',
    relatedUrl: '/risk/annual/',
    relatedLabel: '了解年付与低价套餐风险',
  },
  {
    question: '机场连不上就是跑路了吗？',
    answer: '不能仅凭单次访问或节点连接失败就判断跑路，应核对多来源公告、域名线路检测状态与恢复时间。',
    relatedUrl: '/risk/continuity/',
    relatedLabel: '查看跑路与服务中断核验',
  },
  {
    question: '如何看客服售后评价？',
    answer: '关注具体问题类型、响应时长、回复是否实质解决问题以及退款执行情况，区分个案与普遍规律。',
    relatedUrl: '/service/support/',
    relatedLabel: '阅读客服与售后研究',
  },
  {
    question: '如何评价长期使用体验？',
    answer: '建议按日期记录设备系统、接入网络环境、故障频率、条款变更与客服回应，形成可追溯观察日志。',
    relatedUrl: '/experience/long-term/',
    relatedLabel: '查看长期订阅体验记录法',
  },
  {
    question: '推广链接会影响评价吗？',
    answer: '本站包含部分品牌推广链接并可能产生佣金，已在页面明确披露，绝不将佣金或排序作为质量指标。',
    relatedUrl: '/disclosure/',
    relatedLabel: '查看推广披露与利益关系',
  },
  {
    question: '怎样提交用户反馈？',
    answer: '请通过本站公开的反馈说明渠道提交，务必提前移除账号、订阅 token 与订单号等隐私凭据，经审核后才可公开。',
    relatedUrl: '/feedback/',
    relatedLabel: '前往用户反馈投稿说明',
  },
  {
    question: '怎样申请更正错误信息？',
    answer: '若发现历史价格、入口状态或条款描述有误，请通过纠错页面提交来源依据，编辑核验后将公开更正记录。',
    relatedUrl: '/corrections/',
    relatedLabel: '前往评价更正与资料纠错',
  },
];
