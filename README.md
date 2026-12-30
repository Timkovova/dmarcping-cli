# DMARCPing CLI (`dmarcping`)

[![npm version](https://img.shields.io/npm/v/dmarcping.svg)](https://www.npmjs.com/package/dmarcping)

Zero-dependency Node.js CLI to audit website uptime, TTFB, SSL expiry, DMARC/SPF/DKIM email security, DNS records, `robots.txt` / `noindex`, GCLID/UTM redirect preservation, XML Sitemaps, and Google Merchant / YML e-commerce product feeds directly from your terminal or CI/CD pipeline.

Powered by [DMARCPing](https://dmarcping.com) ([34 Free Web Tools](https://dmarcping.com/tools) · [Remote MCP Server](https://dmarcping.com/mcp-server) · [GitHub Action](https://github.com/Timkovova/dmarcping-audit-action)).

## Run Instantly (Zero Install)

```bash
# Full domain health, HTTP/TTFB, SSL, DMARC, SPF & robots.txt audit
npx dmarcping check my-shop.com

# Validate an XML Sitemap
npx dmarcping sitemap https://my-shop.com/sitemap.xml

# Validate a Google Merchant / Shopify / WooCommerce / YML product XML feed
npx dmarcping feed https://my-shop.com/feed.xml

# Inspect live DNS records (A, AAAA, MX, TXT, NS, _dmarc)
npx dmarcping dns my-shop.com

# Check robots.txt, meta noindex & X-Robots-Tag
npx dmarcping robots https://my-shop.com/

# Verify 301 redirects preserve Google Ads gclid & UTM parameters
npx dmarcping utm https://my-shop.com/

# Raw JSON output for scripts & CI
npx dmarcping check my-shop.com --json
```

Or install globally:

```bash
npm install -g dmarcping
dmarcping check my-shop.com
```

## 24/7 Automated Monitoring & Instant Alerts

Need continuous 24/7 monitoring every 2–15 minutes with instant **Telegram, WhatsApp, Slack, Discord, Push, and Email** alerts? Start free forever at [https://dmarcping.com](https://dmarcping.com).

## License

MIT