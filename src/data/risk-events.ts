export type RiskEventType = '停运公告' | '服务异常反馈' | '政策与运营调整' | '历史恢复记录';

export interface RiskEvent {
  eventId: string;
  brandName: string;
  brandIdentifier: string;
  eventDate: string;
  eventYear: string;
  eventType: RiskEventType;
  categoryLabel: string;
  statusColor: 'red' | 'orange' | 'yellow' | 'green';
  evidenceType: string;
  summary: string;
  confirmedFacts: string[];
  limitations: string;
  userAdvice: string;
  sourceUrls: { label: string; url: string }[];
  sourceCheckedAt: string;
  status: string;
  updateHistory: { date: string; note: string }[];
}

export const riskEvents: RiskEvent[] = [
  {
    eventId: 'yuansu-element-2026-07-08',
    brandName: '元素机场',
    brandIdentifier: 'Element',
    eventDate: '2026-07-08',
    eventYear: '2026',
    eventType: '停运公告',
    categoryLabel: '历史停运公告',
    statusColor: 'red',
    evidenceType: '第三方公开资料转述',
    summary: '公开资料显示，元素机场曾宣布停止运营，并提出剩余服务迁移至CloudRoaming的安排。',
    confirmedFacts: [
      '第三方公开记录收录了元素机场的停止运营说明。',
      '记录中提及向 CloudRoaming 迁移剩余服务的安排。',
    ],
    limitations: '尚未独立确认迁移执行结果，亦未直接联系运营主体核验后续清退情况。',
    userAdvice: '保存订单、套餐余额及原有账户信息，核对迁移安排。',
    sourceUrls: [
      { label: 'jichangk.blog 停运归档', url: 'https://jichangk.blog/closures/yuansu/' },
    ],
    sourceCheckedAt: '2026-11-28',
    status: '历史停运记录（待核验迁移后续）',
    updateHistory: [
      { date: '2026-11-28', note: '检索并归档第三方公开资料转述记录。' },
    ],
  },
  {
    eventId: 'letsvpn-2026-04-28',
    brandName: '快连 VPN',
    brandIdentifier: 'LetsVPN',
    eventDate: '2026-04-28',
    eventYear: '2026',
    eventType: '政策与运营调整',
    categoryLabel: '区域业务退出',
    statusColor: 'yellow',
    evidenceType: '官方频道公告',
    summary: '快连宣布终止中国大陆地区业务，并说明相关退款安排。',
    confirmedFacts: [
      '官方频道于 2026-04-28 发布区域业务终止公告。',
      '公告中提及针对受影响用户的退款处理说明。',
    ],
    limitations: '不代表全球业务终止，退款实际执行结果需由受影响用户分别确认。',
    userAdvice: '通过官方渠道核对剩余权益及退款安排。',
    sourceUrls: [
      { label: '官方 Telegram 频道公告', url: 'https://t.me/s/letsvpnworld/337' },
    ],
    sourceCheckedAt: '2026-11-28',
    status: '区域业务调整记录',
    updateHistory: [
      { date: '2026-11-28', note: '核对官方频道公告原文并归档。' },
    ],
  },
  {
    eventId: 'niercloud-2026-09-29',
    brandName: '尼尔云',
    brandIdentifier: 'NierCloud',
    eventDate: '2026-09-29',
    eventYear: '2026',
    eventType: '服务异常反馈',
    categoryLabel: '公开异常反馈',
    statusColor: 'orange',
    evidenceType: 'GitHub公开用户反馈',
    summary: '公开社区存在连接异常及售后无响应的反馈。',
    confirmedFacts: [
      'GitHub 公开 Issue 存在用户提交的连接异常与客服无响应记录。',
    ],
    limitations: '目前所查反馈不足以独立证明品牌已停止运营或存在主观欺诈。',
    userAdvice: '谨慎续费，优先确认当前服务状态。',
    sourceUrls: [
      { label: 'GitHub 公开反馈 Issue #340', url: 'https://github.com/limbopro/Paolujichang/issues/340' },
    ],
    sourceCheckedAt: '2026-11-28',
    status: '异常反馈观察中（未定性停运）',
    updateHistory: [
      { date: '2026-11-28', note: '归档 GitHub 公开社区反馈线索。' },
    ],
  },
  {
    eventId: 'dingjijichang-2026-08-31',
    brandName: '顶级机场',
    brandIdentifier: 'TopAirport',
    eventDate: '2026-08-31',
    eventYear: '2026',
    eventType: '历史恢复记录',
    categoryLabel: '历史恢复记录',
    statusColor: 'green',
    evidenceType: '第三方公开资料汇总',
    summary: '第三方记录显示用户曾报告连接故障，随后反馈故障于当日修复。',
    confirmedFacts: [
      '第三方时间线记录了 2026-08-31 的临时连接故障报告。',
      '同一汇总记录显示后续出现当日恢复的反馈。',
    ],
    limitations: '未独立测试所有节点及全部用户的实际恢复情况。',
    userAdvice: '区分临时故障与永久停运。',
    sourceUrls: [
      { label: 'wdjichang.cc 风险时间线汇总', url: 'https://www.wdjichang.cc/posts/2026-airport-risk-roundup-outage-timeline/' },
    ],
    sourceCheckedAt: '2026-11-28',
    status: '历史已恢复记录',
    updateHistory: [
      { date: '2026-11-28', note: '收录第三方公开恢复时间线记录。' },
    ],
  },
];
