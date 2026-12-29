#!/usr/bin/env node

const ENDPOINT = 'https://dmarcping.com/mcp';
const args = process.argv.slice(2);
const cmd = (args[0] || 'help').toLowerCase();
const target = (args[1] || '').trim();
const wantJson = args.includes('--json');

function usage() {
  console.log(`
DMARCPing CLI v1.0.0 — Website, DMARC/SPF, SSL, SEO & XML Feed Auditor
https://dmarcping.com/tools

Usage:
  npx github:Timkovova/dmarcping-cli check <domain>       Full HTTP, TTFB, SSL, DMARC/SPF & robots.txt audit
  npx github:Timkovova/dmarcping-cli dns <domain>         Inspect live A, AAAA, MX, TXT, NS & _dmarc records
  npx github:Timkovova/dmarcping-cli sitemap <url>        Validate XML Sitemap or Sitemap Index
  npx github:Timkovova/dmarcping-cli feed <url>           Validate Google Merchant / YML / Product XML Feed
  npx github:Timkovova/dmarcping-cli robots <url>         Check robots.txt, meta noindex & X-Robots-Tag
  npx github:Timkovova/dmarcping-cli utm <url>            Verify 301 redirects preserve gclid & UTM tags

Flags:
  --json    Output raw JSON for CI/CD scripts
`);
}

async function callTool(name, toolArgs) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'User-Agent': 'dmarcping-cli/1.0.0' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: toolArgs } })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const rpc = await res.json();
  const data = JSON.parse(rpc?.result?.content?.[0]?.text || '{}');
  if (rpc?.result?.isError) throw new Error(data.error || 'Audit failed');
  return data;
}

if (!target || cmd === 'help' || cmd === '--help' || cmd === '-h') {
  usage();
  process.exit(target ? 0 : 1);
}

const map = {
  check: ['audit_domain', { domain: target }],
  audit: ['audit_domain', { domain: target }],
  dns: ['check_dns_records', { domain: target }],
  sitemap: ['check_sitemap', { url: target }],
  feed: ['check_xml_feed', { url: target }],
  xml: ['check_xml_feed', { url: target }],
  robots: ['check_robots_noindex', { url: target }],
  utm: ['check_utm_redirects', { url: target }]
};

if (!map[cmd]) {
  console.error(`Unknown command: ${cmd}`);
  usage();
  process.exit(1);
}

try {
  const [toolName, toolArgs] = map[cmd];
  const d = await callTool(toolName, toolArgs);
  if (wantJson) {
    console.log(JSON.stringify(d, null, 2));
    process.exit(0);
  }
  if (toolName === 'audit_domain') {
    console.log(`\n🛡️  DMARCPing Audit: ${d.domain}`);
    console.log(`   Score:      ${d.score}/100 (${d.grade})`);
    console.log(`   HTTP/TTFB:  ${d.http_code} (${d.ttfb_ms} ms)`);
    console.log(`   SSL Left:   ${d.ssl_days_left ?? 'N/A'} days`);
    console.log(`   DMARC:      ${d.dmarc_status} ${d.dmarc_record ? `(${d.dmarc_record})` : ''}`);
    console.log(`   SPF:        ${d.spf_status} ${d.spf_record ? `(${d.spf_record})` : ''}`);
    console.log(`   Robots.txt: ${d.robots_disallow_all ? 'ALERT Disallow: /' : 'OK (crawl allowed)'}`);
    console.log(`   Report:     ${d.full_report_url}`);
    console.log(`   24/7 Watch: https://dmarcping.com/register?domain=${encodeURIComponent(d.domain)}\n`);
  } else {
    console.log(JSON.stringify(d, null, 2));
  }
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
