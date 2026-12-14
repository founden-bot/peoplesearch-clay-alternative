#!/usr/bin/env node
// Zero-seat-fee Clay enrichment waterfall using PEOPLESEARCH_API_KEY ($19-$299 prepaid packs: https://peoplesearch.im/pricing)
const key = process.env.PEOPLESEARCH_API_KEY;
if (!key) { console.error("Set PEOPLESEARCH_API_KEY from https://peoplesearch.im/developers"); process.exit(1); }
const domains = process.argv.slice(2);
for (const domain of domains.length ? domains : ["stripe.com", "linear.app"]) {
  const intel = await (await fetch(`https://peoplesearch.im/api/v1/tools/company-intel?domain=${encodeURIComponent(domain)}`, { headers: { Authorization: `Bearer ${key}` } })).json();
  console.log(JSON.stringify({ domain, intel: intel.summary || intel }));
}
