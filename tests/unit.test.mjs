import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const brands = JSON.parse(fs.readFileSync(path.resolve('src/data/brands.json'), 'utf-8'));
const plans = JSON.parse(fs.readFileSync(path.resolve('src/data/plans.json'), 'utf-8'));
const csvLines = fs.readFileSync(path.resolve('data/keywords-100.csv'), 'utf-8').trim().split(/\r?\n/).slice(1);

function computePlanCost(plan) {
  if (plan.hasConflict || plan.priceCny === null) {
    return {
      monthlyEquivCny:
        plan.months && plan.months > 0 && plan.priceCny !== null
          ? Number((plan.priceCny / plan.months).toFixed(2))
          : null,
      perGbCny: null,
    };
  }
  const monthlyEquivCny =
    plan.months !== null && plan.months > 0
      ? Number((plan.priceCny / plan.months).toFixed(2))
      : null;

  let perGbCny = null;
  if (plan.quotaGb !== null && plan.quotaGb > 0) {
    if (plan.quotaPeriod === 'monthly' && plan.months !== null && plan.months > 0) {
      perGbCny = Number((plan.priceCny / (plan.quotaGb * plan.months)).toFixed(3));
    } else if (plan.quotaPeriod === 'total' && plan.cycle === '一次性') {
      perGbCny = Number((plan.priceCny / plan.quotaGb).toFixed(3));
    }
  }
  return { monthlyEquivCny, perGbCny };
}

test('exactly 34 brands and 491 historical plans are imported', () => {
  assert.equal(brands.length, 34);
  assert.equal(plans.length, 491);
});

test('brands are sequentially numbered 1..34 with unique orders, flyv #6 and wavenet #7, and lingdong has 29 plans', () => {
  const orders = brands.map((b) => b.displayOrder);
  assert.equal(new Set(orders).size, 34);
  for (let i = 1; i <= 34; i++) {
    assert.equal(brands[i - 1].displayOrder, i, `Index ${i - 1} should have displayOrder ${i}`);
  }
  const flyv = brands.find((b) => b.slug === 'flyv');
  const wavenet = brands.find((b) => b.slug === 'wavenet');
  const lingdong = brands.find((b) => b.slug === 'lingdong');
  assert.equal(flyv.displayOrder, 6);
  assert.equal(wavenet.displayOrder, 7);
  assert.equal(flyv.editorRank, '6');
  assert.equal(wavenet.editorRank, '7');
  assert.equal(lingdong.planCount, 29);
  assert.ok(lingdong.reviewStatus.includes('已核实'));
});

test('lingdong Clash note guides users to official customer service without old threshold rules', () => {
  const lingdong = brands.find((b) => b.slug === 'lingdong');
  assert.ok(lingdong.sections.clashNote.includes('官方客服'));
  assert.ok(!lingdong.sections.clashNote.includes('200元'));
});

test('100 SEO keywords exist in keywords-100.csv', () => {
  assert.equal(csvLines.length, 100);
});

test('computePlanCost calculates monthly and annual recurring plans accurately', () => {
  const monthlyPlan = plans.find((p) => p.brandSlug === 'lingdong' && p.planName === '拂风' && p.cycle === '月付');
  const res1 = computePlanCost(monthlyPlan);
  assert.equal(res1.monthlyEquivCny, 20);
  assert.equal(res1.perGbCny, 0.2);

  const annualFlash = plans.find((p) => p.brandSlug === 'flashleap' && p.planName === '年付轻量版');
  const res2 = computePlanCost(annualFlash);
  assert.equal(res2.monthlyEquivCny, 8);
  assert.equal(res2.perGbCny, 0.133);
});

test('computePlanCost does not fabricate per-GB cost on conflicted quota plans', () => {
  const conflictPlan = plans.find((p) => p.brandSlug === 'lingdong' && p.planName === '穿云');
  const res = computePlanCost(conflictPlan);
  assert.equal(res.monthlyEquivCny, 8.25);
  assert.equal(res.perGbCny, null);
});

test('all 34 brands have complete Brand Profile PRO fields and lingdong matches spec', () => {
  const lingdong = brands.find((b) => b.slug === 'lingdong');
  assert.equal(lingdong.displayOrder, 1);
  assert.equal(lingdong.monthlyPrice, 20);
  assert.equal(lingdong.planName, '拂风');
  assert.equal(lingdong.monthlyTraffic, '100GB/月');
  assert.equal(lingdong.annualPrice, 99);
  assert.equal(lingdong.annualPlanName, '穿云');
  assert.equal(lingdong.minPriceDisplay, '¥20/月起');
  assert.ok(lingdong.clientSupport.includes('官方客服'));

  const requiredKeys = [
    'brandId',
    'brandName',
    'englishName',
    'displayOrder',
    'brandLogo',
    'brandSummary',
    'monthlyPrice',
    'annualPrice',
    'priceStatus',
    'planName',
    'monthlyTraffic',
    'historicalRecordCount',
    'brandAdvantages',
    'reputationHighlights',
    'suitableUsers',
    'clientSupport',
    'updatedAt',
    'detailUrl',
    'affiliateUrl',
  ];

  const summaries = new Set();
  for (const b of brands) {
    for (const k of requiredKeys) {
      assert.ok(k in b, `${b.name} missing key ${k}`);
    }
    assert.ok(b.brandSummary.length >= 60 && b.brandSummary.length <= 100, `${b.name} summary len ${b.brandSummary.length}`);
    assert.ok(!summaries.has(b.brandSummary), `${b.name} duplicate summary`);
    summaries.add(b.brandSummary);
    assert.ok(b.brandAdvantages.length >= 3 && b.brandAdvantages.length <= 4, `${b.name} tags count`);
    assert.ok(b.affiliateUrl.startsWith('https://'), `${b.name} missing affiliateUrl`);
    assert.equal(b.detailUrl, `/brands/${b.brandId}/`);
  }
});

test('risk-events.ts and risk-articles.ts contain 4 events and 12 articles', () => {
  const evSrc = fs.readFileSync(path.resolve('src/data/risk-events.ts'), 'utf-8');
  const artSrc = fs.readFileSync(path.resolve('src/data/risk-articles.ts'), 'utf-8');
  const evMatches = evSrc.match(/eventId:\s*'/g) || [];
  const artMatches = artSrc.match(/seoTitle:\s*'/g) || [];
  assert.equal(evMatches.length, 4);
  assert.equal(artMatches.length, 12);
});

test('speed-tests.json keeps apiConfigured=false and lingdong has 4 historical nodes', () => {
  const speed = JSON.parse(fs.readFileSync(path.resolve('src/data/speed-tests.json'), 'utf-8'));
  assert.equal(speed.apiConfigured, false);
  assert.equal(speed.cacheTtlSeconds, 300);
  assert.equal(speed.brands.lingdong.isHistorical, true);
  assert.equal(speed.brands.lingdong.nodes.length, 4);
});

test('airport-status.json and /api/status endpoints have unified 13-field schema for all 34 brands', () => {
  const statusPayload = JSON.parse(fs.readFileSync(path.resolve('src/data/airport-status.json'), 'utf-8'));
  assert.equal(statusPayload.airports.length, 34);
  assert.equal(statusPayload.summary.total_airports, 34);

  const requiredFields = [
    'brand_id',
    'brand_name',
    'official_site_status',
    'official_site_response_ms',
    'node_monitor_enabled',
    'node_name',
    'download_speed_mbps',
    'latency_ms',
    'connection_status',
    'test_time',
    'data_source',
    'last_success_time',
    'note',
  ];

  for (const item of statusPayload.airports) {
    for (const key of requiredFields) {
      assert.ok(key in item, `${item.brand_id} missing field ${key}`);
    }
    if (!item.node_monitor_enabled) {
      assert.equal(item.node_name, '未配置授权测试节点');
      assert.equal(item.download_speed_mbps, '暂无检测记录');
      assert.equal(item.latency_ms, '暂无检测记录');
      assert.equal(item.connection_status, '暂无检测记录');
      assert.equal(item.test_time, '暂无检测记录');
    }
    assert.ok(fs.existsSync(path.resolve(`public/api/status/airports/${item.brand_id}/index.json`)));
    assert.ok(fs.existsSync(path.resolve(`public/api/status/nodes/${item.brand_id}/index.json`)));
  }

  assert.ok(fs.existsSync(path.resolve('public/api/status/summary/index.json')));
  assert.ok(fs.existsSync(path.resolve('public/api/status/airports/index.json')));
});
