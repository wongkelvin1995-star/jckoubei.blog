import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const brandsPath = path.join(ROOT, 'src', 'data', 'brands.json');
const speedTestsPath = path.join(ROOT, 'src', 'data', 'speed-tests.json');
const statusOutPath = path.join(ROOT, 'src', 'data', 'airport-status.json');
const publicApiDir = path.join(ROOT, 'public', 'api', 'status');

const brands = JSON.parse(fs.readFileSync(brandsPath, 'utf8'));
const speedTests = JSON.parse(fs.readFileSync(speedTestsPath, 'utf8'));

function formatNow() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

async function probeOfficialSite(url) {
  const targetUrl = new URL(url).origin + '/';
  const started = performance.now();
  try {
    const res = await fetch(targetUrl, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
      headers: {
        'User-Agent': 'jckoubei-status-monitor/1.0 (+https://jckoubei.blog)',
        Accept: 'text/html,application/xhtml+xml,*/*',
      },
    });
    const elapsedMs = Math.round(performance.now() - started);
    if (res.status === 503) {
      return {
        status: '官方维护中',
        color: 'blue',
        responseMs: elapsedMs,
        httpCode: res.status,
      };
    }
    if (res.status >= 200 && res.status < 400) {
      if (elapsedMs > 2500) {
        return {
          status: '响应偏慢',
          color: 'yellow',
          responseMs: elapsedMs,
          httpCode: res.status,
        };
      }
      return {
        status: '官网正常',
        color: 'green',
        responseMs: elapsedMs,
        httpCode: res.status,
      };
    }
    return {
      status: '官网异常',
      color: 'red',
      responseMs: elapsedMs,
      httpCode: res.status,
    };
  } catch (err) {
    return {
      status: '官网异常',
      color: 'red',
      responseMs: null,
      httpCode: null,
      error: err?.name || 'FETCH_ERROR',
    };
  }
}

function mapConnectionColor(nodeStatus) {
  if (nodeStatus === 'normal') return 'green';
  if (nodeStatus === 'high_latency') return 'yellow';
  if (nodeStatus === 'failed') return 'red';
  if (nodeStatus === 'testing') return 'blue';
  return 'gray';
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

async function main() {
  const checkedAt = formatNow();
  const results = [];

  // Probe in batches of 6 so we finish fast without flooding sockets
  for (let i = 0; i < brands.length; i += 6) {
    const batch = brands.slice(i, i + 6);
    const batchResults = await Promise.all(
      batch.map(async (brand) => {
        const probe = await probeOfficialSite(brand.affiliateUrl);
        const brandSpeed = speedTests.brands?.[brand.slug] || null;
        const nodes = brandSpeed?.nodes || [];
        const firstNode = nodes[0] || null;

        const hasHistoricalNodes = nodes.length > 0;
        const connectionStatus = firstNode
          ? firstNode.status === 'high_latency'
            ? '部分波动'
            : firstNode.status === 'failed'
              ? '持续异常'
              : '连接正常'
          : '暂无检测记录';

        const record = {
          brand_id: brand.slug,
          brand_name: brand.name,
          official_site_status: probe.status,
          official_site_color: probe.color,
          official_site_response_ms: probe.responseMs,
          official_http_code: probe.httpCode,
          node_monitor_enabled: hasHistoricalNodes,
          node_name: firstNode ? firstNode.nodeName : '未配置授权测试节点',
          download_speed_mbps: firstNode ? firstNode.downloadMbps : '暂无检测记录',
          latency_ms: firstNode ? firstNode.latencyMs : '暂无检测记录',
          connection_status: connectionStatus,
          connection_color: firstNode ? mapConnectionColor(firstNode.status) : 'gray',
          test_time: firstNode ? '2026-10-23（历史记录）' : '暂无检测记录',
          data_source: hasHistoricalNodes
            ? 'official_http_probe+historical_node_record'
            : 'official_http_probe',
          last_success_time: probe.color === 'green' || probe.color === 'yellow' ? checkedAt : null,
          note: hasHistoricalNodes
            ? '官网状态来自真实 HTTPS 请求耗时检测；节点测速来自 2026-10-23 历史外部记录，未接入实时节点测速接口。'
            : '官网状态来自真实 HTTPS 请求耗时检测；尚未配置授权测试节点，节点字段如实显示「暂无检测记录」。',
          nodes: nodes.map((n) => ({
            region: n.region,
            flag: n.flag,
            node_name: n.nodeName,
            download_speed_mbps: n.downloadMbps,
            latency_ms: n.latencyMs,
            connection_status:
              n.status === 'high_latency'
                ? '部分波动'
                : n.status === 'failed'
                  ? '持续异常'
                  : '连接正常',
            connection_color: mapConnectionColor(n.status),
            test_time: '2026-10-23（历史记录）',
          })),
        };

        console.log(
          `[${brand.order}] ${brand.name} (${brand.slug}): ${probe.status} (${probe.responseMs ?? 'N/A'} ms, HTTP ${probe.httpCode ?? 'ERR'}) | node: ${record.node_name}`
        );
        return record;
      })
    );
    results.push(...batchResults);
  }

  // Sort by original brand order
  const orderMap = new Map(brands.map((b) => [b.slug, b.order]));
  results.sort((a, b) => (orderMap.get(a.brand_id) ?? 999) - (orderMap.get(b.brand_id) ?? 999));

  const summary = {
    checked_at: checkedAt,
    total_airports: results.length,
    official_normal: results.filter((r) => r.official_site_color === 'green').length,
    official_slow: results.filter((r) => r.official_site_color === 'yellow').length,
    official_maintenance: results.filter((r) => r.official_site_color === 'blue').length,
    official_error: results.filter((r) => r.official_site_color === 'red').length,
    node_monitor_enabled_count: results.filter((r) => r.node_monitor_enabled).length,
    endpoints: {
      summary: '/api/status/summary',
      airports: '/api/status/airports',
      airport_detail: '/api/status/airports/:id',
      node_detail: '/api/status/nodes/:id',
    },
  };

  const payload = {
    summary,
    airports: results,
  };

  writeJson(statusOutPath, payload);
  writeJson(path.join(publicApiDir, 'summary', 'index.json'), summary);
  writeJson(path.join(publicApiDir, 'airports', 'index.json'), { summary, airports: results });

  for (const item of results) {
    writeJson(path.join(publicApiDir, 'airports', item.brand_id, 'index.json'), item);
    writeJson(path.join(publicApiDir, 'nodes', item.brand_id, 'index.json'), {
      brand_id: item.brand_id,
      brand_name: item.brand_name,
      node_monitor_enabled: item.node_monitor_enabled,
      data_source: item.data_source,
      nodes: item.nodes,
    });
  }

  console.log('\nSummary:', JSON.stringify(summary));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
