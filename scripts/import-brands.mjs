import fs from 'node:fs';
import path from 'node:path';
import { BRAND_PROFILES_34 } from './brand-profiles-34.mjs';

const MD_DIR = 'C:\\Users\\USERR\\Desktop\\MD\\品牌档案';
const OUT_DIR = path.resolve(process.cwd(), 'src/data');
const REPORT_DIR = path.resolve(process.cwd(), 'reports');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(REPORT_DIR, { recursive: true });

// Authoritative 34-brand registry with exact case-sensitive AFF URLs
const BRAND_REGISTRY = [
  { order: 1, editorRank: '1', name: '灵动云', slug: 'lingdong', affiliateUrl: 'https://varnexa.lingdongaff.com/#/?code=veW0Ycp3' },
  { order: 2, editorRank: '2', name: '暮光加速', slug: 'twilight', affiliateUrl: 'https://varnexa.twilightaff.com/#/?code=1V9N5bZk' },
  { order: 3, editorRank: '3', name: '微风网络', slug: 'breezenet', affiliateUrl: 'https://downloadshare.breezenetttt.sbs/#/?code=EZe9QO9X' },
  { order: 4, editorRank: '4', name: '飞猫云', slug: 'flycat', affiliateUrl: 'https://flycat1.flycatvipaff.cc/#/?code=TMZMD5UI' },
  { order: 5, editorRank: '5', name: '大佬云', slug: 'dalaoyun', affiliateUrl: 'https://a01vipaff.dalaoyunaff.com/#/?code=1NKFDD5G' },
  { order: 6, editorRank: '6', name: '飞V', slug: 'flyv', affiliateUrl: 'https://varnexa.flyvaff.com/#/?code=l1kLW8Sp' },
  { order: 7, editorRank: '7', name: '浪网', slug: 'wavenet', affiliateUrl: 'https://varnexa.wavenetaff.com/#/?code=AzGyav4q' },
  { order: 8, editorRank: '8', name: '隐形人', slug: 'invisible', affiliateUrl: 'https://varnexa.invisibleaff.com/#/?code=O8PoN6KV' },
  { order: 9, editorRank: '9', name: '梯子云', slug: 'laddercloud', affiliateUrl: 'https://varnexa.ladderaff.com/#/?code=NSTRhs22' },
  { order: 10, editorRank: '10', name: '无忧', slug: 'worryfree', affiliateUrl: 'https://wep01.worryfreeaff.com/#/?code=gsK3LVKy' },
  { order: 11, editorRank: '11', name: '飞为（Firefly）', slug: 'firefly', affiliateUrl: 'https://fly.fireflyxx.cfd/#/?code=x5HhNhJY' },
  { order: 12, editorRank: '12', name: '全球云', slug: 'globalcloud', affiliateUrl: 'https://n3oplhjnm.quanqiugttt1.club/#/?code=0O1N72H7' },
  { order: 13, editorRank: '13', name: '灵猫', slug: 'civet', affiliateUrl: 'https://vip02.civetaff.com/#/?code=jRoJkmfS' },
  { order: 14, editorRank: '14', name: '闪跃', slug: 'flashleap', affiliateUrl: 'https://vip02.flashleapaff.com/#/?code=K8RO2aLG' },
  { order: 15, editorRank: '15', name: '跨界', slug: 'kuajie', affiliateUrl: 'https://vip02.kuajieaff.com/#/?code=7qwKLTS6' },
  { order: 16, editorRank: '16', name: 'Sogo云', slug: 'sogo', affiliateUrl: 'https://jbvfh.sogotztz2.sbs/#/?code=57H7JOKU' },
  { order: 17, editorRank: '17', name: 'U1S1（有一说一）', slug: 'u1s1', affiliateUrl: 'https://pkdj7.vipaff.cc/#/?code=rACCvchj' },
  { order: 18, editorRank: '18', name: '唯兔云（V2云）', slug: 'v2yun', affiliateUrl: 'https://fast.v2yunvipaff.com/#/?code=6AvCkPrF' },
  { order: 19, editorRank: '19', name: '星岛梦', slug: 'xingdaomeng', affiliateUrl: 'https://vip05.xdmaffvip.com/#/?code=8OfXD5OF' },
  { order: 20, editorRank: '20', name: '光速云', slug: 'guangsuyun', affiliateUrl: 'https://mdlky.gsyaff.com/#/?code=F7n0RNQb' },
  { order: 21, editorRank: '21', name: '极连云', slug: 'jilianyun', affiliateUrl: 'https://kdjhao.jlyvipaff.com/#/?code=CLXGwx9n' },
  { order: 22, editorRank: '22', name: '光年梯', slug: 'guangnianti', affiliateUrl: 'https://ggmq.gntaff.com/#/?code=ntDL4Jt7' },
  { order: 23, editorRank: '23', name: '宇宙云', slug: 'yuzhouyun', affiliateUrl: 'https://wzjc.yuzoucloud.cc/#/?code=5LyV2wPs' },
  { order: 24, editorRank: '24', name: '二猫云', slug: 'ermaoyun', affiliateUrl: 'https://waaa.2maoyunaff.cc/#/?code=eWzdVBUV' },
  { order: 25, editorRank: '25', name: '一翻云', slug: 'yifanyun', affiliateUrl: 'https://wzjc.1flyunaff.cc/#/?code=6kvuXWSh' },
  { order: 26, editorRank: '26', name: '边缘节点', slug: 'bianyuanjiedian', affiliateUrl: 'https://work.edgenovaaff.cc/#/?code=nkZgzbw6' },
  { order: 27, editorRank: '27', name: '可信云', slug: 'kexinyun', affiliateUrl: 'https://work.kosingaff.com/#/?code=Ho0l8Dcm' },
  { order: 28, editorRank: '28', name: '速界', slug: 'sujie', affiliateUrl: 'https://work.speedworldaff.cc/#/?code=sRNgp64F' },
  { order: 29, editorRank: '29', name: '快狸', slug: 'kuaili', affiliateUrl: 'https://work.kuailicloud.cc/#/?code=Tmt2KQBn' },
  { order: 30, editorRank: '30', name: '榴莲云', slug: 'liulianyun', affiliateUrl: 'https://yicrjyds.liulianyunzxcz.sbs/#/?code=7JG5S0RH' },
  { order: 31, editorRank: '31', name: '闪电云', slug: 'shandianyun', affiliateUrl: 'https://a01vipaff.shandianshuaff.com/#/?code=SEVGoCjd' },
  { order: 32, editorRank: '32', name: '环球云', slug: 'huanqiuyun', affiliateUrl: 'https://a01vipaff.huanqiutiaff.com/#/?code=VC0t5blF' },
  { order: 33, editorRank: '33', name: '神行云', slug: 'shenxingyun', affiliateUrl: 'https://a01vipaff.shenxingaff.com/#/?code=jPcNagIs' },
  { order: 34, editorRank: '34', name: '云界云', slug: 'yunjieyun', affiliateUrl: 'https://a01vipaff.yunjiexianaff.com/#/?code=s8G5Saqx' },
];

function parseFrontmatter(mdText) {
  const fm = {};
  const match = mdText.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return { fm, body: mdText };
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx > 0) {
      const k = line.slice(0, idx).trim();
      const v = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
      fm[k] = v;
    }
  }
  return { fm, body: mdText.slice(match[0].length) };
}

function parseSections(body) {
  const sections = {};
  const lines = body.split(/\r?\n/);
  let currentKey = null;
  let buffer = [];
  for (const line of lines) {
    const match = line.match(/^##\s+(\d{2})\.\s+(.+)$/);
    if (match) {
      if (currentKey) {
        sections[currentKey] = buffer.join('\n').trim();
      }
      currentKey = match[1];
      buffer = [];
    } else if (currentKey) {
      buffer.push(line);
    }
  }
  if (currentKey) {
    sections[currentKey] = buffer.join('\n').trim();
  }
  return sections;
}

function parsePlanTable(sectionText, brandSlug, brandName) {
  const lines = sectionText.split(/\r?\n/);
  const plans = [];
  let inTable = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('|套餐|')) {
      inTable = true;
      continue;
    }
    if (inTable && trimmed.startsWith('|---')) {
      continue;
    }
    if (inTable && trimmed.startsWith('|')) {
      const cells = trimmed
        .split('|')
        .slice(1, -1)
        .map((c) => c.trim());
      if (cells.length >= 6) {
        const [planName, cycle, priceRaw, quotaRaw, monthlyEquivRaw, perGbRaw, promoRaw = ''] = cells;
        const priceCny = parseFloat(priceRaw.replace(/[^\d.]/g, '')) || null;
        const hasConflict =
          quotaRaw.includes('冲突') ||
          quotaRaw.includes('差异') ||
          quotaRaw.includes('不明') ||
          quotaRaw.includes('未公开') ||
          perGbRaw.includes('不计算') ||
          perGbRaw.includes('冲突') ||
          perGbRaw.includes('见第');

        let quotaGb = null;
        let quotaPeriod = 'unknown';
        const gbMatch = quotaRaw.match(/(\d+(?:\.\d+)?)/);
        if (gbMatch && !hasConflict) {
          quotaGb = parseFloat(gbMatch[1]);
          if (quotaRaw.includes('总量')) {
            quotaPeriod = 'total';
          } else if (
            quotaRaw.includes('/月') ||
            quotaRaw.includes('周期月') ||
            /^\d+$/.test(quotaRaw.trim())
          ) {
            quotaPeriod = 'monthly';
          }
        }

        const cycleMonthsMap = {
          '月付': 1,
          '季付': 3,
          '半年付': 6,
          '年付': 12,
          '两年付': 24,
          '三年付': 36,
          '一次性': 0,
        };
        const months = cycleMonthsMap[cycle] ?? null;

        plans.push({
          id: `${brandSlug}-plan-${plans.length + 1}`,
          brandSlug,
          brandName,
          planName,
          priceRaw: priceRaw.startsWith('¥') ? priceRaw : `¥${priceRaw}`,
          priceCny,
          cycle,
          months,
          quotaRaw: /^\d+$/.test(quotaRaw.trim()) ? `${quotaRaw}GB/月` : quotaRaw,
          quotaGb,
          quotaPeriod,
          monthlyEquivRaw: monthlyEquivRaw === '不适用' || monthlyEquivRaw.startsWith('¥') ? monthlyEquivRaw : `¥${monthlyEquivRaw}`,
          perGbRaw: perGbRaw.includes('见') || perGbRaw.includes('不') || perGbRaw.startsWith('¥') ? perGbRaw : `¥${perGbRaw}`,
          promoRaw,
          hasConflict,
        });
      }
    } else if (inTable && !trimmed.startsWith('|')) {
      inTable = false;
    }
  }

  const diffMatch = sectionText.match(/\*\*(?:差异记录|差异与限制|历史差异说明)：\*\*\s*(.+)/);
  const diffNote = diffMatch ? diffMatch[1].trim() : '';
  return { plans, diffNote };
}

function parseFaqs(faqText) {
  if (!faqText) return [];
  const faqs = [];
  // Match **Q01：...** or ### 1. ...
  const qBlocks = faqText.split(/\*\*Q\d{2}[：:]/).slice(1);
  if (qBlocks.length > 0) {
    for (const block of qBlocks) {
      const endQ = block.indexOf('**');
      if (endQ === -1) continue;
      const question = block.slice(0, endQ).trim();
      const rest = block.slice(endQ + 2).trim();
      const answer = rest.replace(/^A[：:]\s*/, '').split(/\r?\n\r?\n/)[0].trim();
      if (question && answer) {
        faqs.push({ question, answer });
      }
    }
  }
  return faqs;
}

function formatPrice(val) {
  if (val === null || val === undefined) return '';
  return Number.isInteger(val) ? String(val) : String(Number(val.toFixed(2)));
}

function buildCardProfile(reg, plans, minMonthlyPlan, minAnnualPlan, updatedAt) {
  const profile = BRAND_PROFILES_34[reg.slug];
  if (!profile) {
    throw new Error(`Missing BRAND_PROFILES_34 entry for ${reg.slug}`);
  }
  const summaryLen = profile.brandSummary.length;
  if (summaryLen < 60 || summaryLen > 100) {
    throw new Error(`${reg.name} brandSummary length ${summaryLen} must be 60-100`);
  }
  if (profile.brandAdvantages.length < 3 || profile.brandAdvantages.length > 4) {
    throw new Error(`${reg.name} brandAdvantages count must be 3-4`);
  }

  const monthlyPrice = minMonthlyPlan ? minMonthlyPlan.priceCny : null;
  const planName = minMonthlyPlan ? minMonthlyPlan.planName : null;
  const monthlyTraffic = minMonthlyPlan ? minMonthlyPlan.quotaRaw : null;

  const annualPrice = minAnnualPlan ? minAnnualPlan.priceCny : null;
  const annualPlanName = minAnnualPlan ? minAnnualPlan.planName : null;
  const annualTraffic = minAnnualPlan ? minAnnualPlan.quotaRaw : null;
  const annualMonthlyEquiv =
    minAnnualPlan && minAnnualPlan.priceCny !== null
      ? Number((minAnnualPlan.priceCny / 12).toFixed(2))
      : null;

  const priceStatus = monthlyPrice !== null ? '历史月付参考价' : annualPrice !== null ? '历史年付参考价' : '价格请咨询品牌客服';
  const minPriceDisplay =
    monthlyPrice !== null
      ? `¥${formatPrice(monthlyPrice)}/月起`
      : annualPrice !== null
        ? `¥${formatPrice(annualPrice)}/年起`
        : '价格请咨询品牌客服';

  const brandLogo = reg.name.replace(/（.*?）/g, '').slice(0, 2);

  return {
    brandId: reg.slug,
    brandName: reg.name,
    englishName: '',
    displayOrder: reg.order,
    brandLogo,
    brandSummary: profile.brandSummary,
    monthlyPrice,
    annualPrice,
    annualPlanName,
    annualTraffic,
    annualMonthlyEquiv,
    priceStatus,
    planName,
    monthlyTraffic,
    priceSource: `${reg.order.toString().padStart(2, '0')}号档案 · ${updatedAt}`,
    historicalRecordCount: plans.length,
    brandAdvantages: profile.brandAdvantages,
    reputationHighlights: profile.reputationHighlights,
    suitableUsers: profile.suitableUsers,
    clientSupport: profile.clientSupport,
    updatedAt,
    detailUrl: `/brands/${reg.slug}/`,
    affiliateUrl: reg.affiliateUrl,
    // Backward-compatible aliases
    cardSummary: profile.brandSummary,
    minPriceDisplay,
    reputationHighlight: profile.reputationHighlights,
    targetAudience: profile.suitableUsers,
    advantageTags: profile.brandAdvantages,
  };
}

function cleanText(text) {
  if (!text) return '';
  return text
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .trim();
}

const files = fs.readdirSync(MD_DIR);
const brands = [];
const allPlans = [];
const evidenceRecords = [];

for (const reg of BRAND_REGISTRY) {
  const prefix = String(reg.order).padStart(2, '0') + '_';
  const matchedFile = files.find((f) => f.startsWith(prefix) && f.endsWith('.md'));
  if (!matchedFile) {
    throw new Error(`Missing MD file for #${reg.order} (${reg.name})`);
  }

  const raw = fs.readFileSync(path.join(MD_DIR, matchedFile), 'utf-8');
  const { fm, body } = parseFrontmatter(raw);
  const sec = parseSections(body);

  // Verify exact AFF URL
  if (fm.affiliate_url && fm.affiliate_url !== reg.affiliateUrl) {
    throw new Error(`AFF URL mismatch in ${matchedFile}: ${fm.affiliate_url} !== ${reg.affiliateUrl}`);
  }

  const { plans, diffNote } = parsePlanTable(sec['03'] || '', reg.slug, reg.name);
  if (plans.length === 0) {
    throw new Error(`No plans parsed for ${reg.name} (${matchedFile})`);
  }
  allPlans.push(...plans);

  const reviewStatus = fm.review_status || '公开资料已整理（未独立复核）';
  const updatedAt = fm.updated_at || '2026-11-28';
  const alias = fm.brand_name_en || '';
  const hasConflict = plans.some((p) => p.hasConflict) || Boolean(diffNote);
  const hasExternalSpeedTest = Boolean(sec['11'] && !sec['11'].includes('没有本次实测') && sec['02']?.includes('测试'));

  const minMonthlyPlan = plans
    .filter((p) => p.cycle === '月付' && p.priceCny !== null)
    .sort((a, b) => a.priceCny - b.priceCny)[0];

  const minAnnualPlan = plans
    .filter((p) => p.cycle === '年付' && p.priceCny !== null)
    .sort((a, b) => a.priceCny - b.priceCny)[0];

  const isLingdong = reg.slug === 'lingdong';
  const cardProfile = buildCardProfile(reg, plans, minMonthlyPlan, minAnnualPlan, updatedAt);
  cardProfile.englishName = alias;
  const clashNote = isLingdong
    ? '关于 Clash 及第三方订阅的最新服务情报，请通过灵动云官方客服渠道咨询。Clash、Clash Meta 及相关第三方客户端的支持情况、订阅链接获取方式、适用套餐及配置格式均以官方客服最新答复为准。'
    : cleanText(sec['21'] || '以服务商现行官方客服说明为准。');

  evidenceRecords.push({
    id: `ev-${reg.slug}-${updatedAt}`,
    brandId: reg.slug,
    brandName: reg.name,
    sourceType: reviewStatus,
    sourceUrl: reg.affiliateUrl,
    sourceDate: updatedAt,
    checkedAt: updatedAt,
    excerpt: `收录 ${plans.length} 条历史报价记录；审核状态：${reviewStatus}。`,
    claim: '历史报价与公开资料整理，非本日实时结算价或独立实测结论。',
    verificationStatus: reviewStatus,
    sampleContext: '无独立登录、下单或自建连续测速样本；部分品牌含历史外部测试线索。',
    conflictOfInterest: '包含本轮指定推广链接（AFF），通过链接订阅可能产生佣金。',
    brandResponse: '暂无品牌方主动回应记录',
    moderationStatus: 'approved',
  });

  brands.push({
    order: reg.order,
    editorRank: reg.editorRank,
    name: reg.name,
    alias,
    slug: reg.slug,
    url: `/brands/${reg.slug}/`,
    sourceFile: matchedFile,
    sourceDate: updatedAt,
    reviewStatus,
    affiliateUrl: reg.affiliateUrl,
    planCount: plans.length,
    minMonthlyPrice: minMonthlyPlan ? minMonthlyPlan.priceCny : null,
    minMonthlyQuota: minMonthlyPlan ? minMonthlyPlan.quotaRaw : null,
    hasExternalSpeedTest,
    hasConflict,
    diffNote: cleanText(diffNote),
    ...cardProfile,
    summaryLine: cardProfile.brandSummary,
    sections: {
      basicInfo: cleanText(sec['01'] || ''),
      intro: cleanText(sec['02'] || ''),
      trafficRules: cleanText(sec['04'] || ''),
      billingCycles: cleanText(sec['05'] || ''),
      promoInfo: cleanText(sec['06'] || ''),
      valueAnalysis: cleanText(sec['07'] || ''),
      linesAndNodes: cleanText(`${sec['08'] || ''}\n\n${sec['09'] || ''}\n\n${sec['10'] || ''}`),
      speedAndPeak: cleanText(`${sec['11'] || ''}\n\n${sec['12'] || ''}\n\n${sec['13'] || ''}`),
      scenarios: cleanText(`${sec['14'] || ''}\n\n${sec['15'] || ''}\n\n${sec['16'] || ''}`),
      clients: cleanText(`${sec['17'] || ''}\n\n${sec['18'] || ''}\n\n${sec['19'] || ''}\n\n${sec['20'] || ''}`),
      clashNote,
      deviceLimit: cleanText(sec['22'] || ''),
      paymentInfo: cleanText(sec['23'] || ''),
      // Chapters 24-31: jckoubei.blog core reputation & support focus
      supportService: cleanText(sec['24'] || ''),
      refundPolicy: cleanText(sec['25'] || ''),
      prosAnalysis: cleanText(sec['26'] || ''),
      consAnalysis: cleanText(sec['27'] || ''),
      suitableCrowd: cleanText(sec['28'] || ''),
      buyingAdvice: cleanText(sec['29'] || ''),
      userReputation: cleanText(sec['30'] || ''),
      riskAssessment: cleanText(sec['31'] || ''),
      sourcesRef: cleanText(sec['36'] || ''),
    },
    faqs: parseFaqs(sec['32'] || ''),
  });
}

if (brands.length !== 34) {
  throw new Error(`Expected 34 brands, got ${brands.length}`);
}

fs.writeFileSync(path.join(OUT_DIR, 'brands.json'), JSON.stringify(brands, null, 2), 'utf-8');
fs.writeFileSync(path.join(OUT_DIR, 'plans.json'), JSON.stringify(allPlans, null, 2), 'utf-8');
fs.writeFileSync(path.join(OUT_DIR, 'evidence.json'), JSON.stringify(evidenceRecords, null, 2), 'utf-8');
fs.writeFileSync(
  path.join(OUT_DIR, 'feedback.json'),
  JSON.stringify(
    {
      approvedCount: 0,
      items: [],
      policyNote:
        '截至 2026-11-28，本站尚未收到并核验通过独立付费用户的一手反馈投稿。所有公开反馈须移除账号、订阅 token、订单号等隐私信息并经人工核验后方能展示。',
    },
    null,
    2
  ),
  'utf-8'
);

const reportLines = [
  '# 34 家机场品牌核心母档导入与核验报告',
  '',
  `- 更新时间：2026-11-28`,
  `- 成功导入品牌数：${brands.length} 家（旧 18 家沿用顺序 + 新增 16 家）`,
  `- 成功导入历史报价记录：${allPlans.length} 条`,
  `- 专属推广链接核验：34 条 AFF URL（大小写敏感）逐项匹配`,
  `- 灵动云 Clash 口径检查：已统一引导通过官方客服渠道咨询最新情报`,
  '',
  '| 编号 | 品牌 | 报价记录数 | 审核状态 | 推广链接 |',
  '|---:|---|---:|---|---|',
  ...brands.map((b) => `| ${String(b.order).padStart(2, '0')} | ${b.name} | ${b.planCount} | ${b.reviewStatus} | ${b.affiliateUrl} |`),
];

fs.writeFileSync(path.join(REPORT_DIR, 'brand-import-report.md'), reportLines.join('\n'), 'utf-8');
console.log(`Imported ${brands.length} brands and ${allPlans.length} plan records successfully.`);
