---
title: Cloudflare Open Registry: Product Proposal
company: Course project — Digital PM Lab
---
*Helping independent merchants get found by AI shopping agents*

A course project for Digital PM Lab, written with Carolina Tovar Fuentes, Nawaz Nayab Mohammed, Nori Maeda and Vibha Talwar, in partnership with a Cloudflare product manager and Prof. Chris LaSala.

[View the interactive prototype](https://sasank-gurajapu.github.io/cloudflare_registry_simulator/)

---

## The problem

AI is changing how people shop. Assistants now research, compare and recommend products, and agents are starting to buy on a shopper's behalf. A search engine returns a page of links. An assistant usually suggests only two or three options. A brand that isn't among them never gets a chance to compete.

The shift is already underway. Most internet traffic is now non-human, AI agent requests are growing fast, and human visits to heavily crawled categories such as retail are falling. Large retailers and platforms are already building their own paths into AI assistants.

Independent merchants are being left behind. Small DTC brands on their own websites usually have no engineer and no SEO team. They aren't part of the feeds and deals that agents rely on. They can't see whether AI assistants send them customers, because the moment an assistant picks a product never shows up in their analytics. And even when someone gives them advice, they have no one to act on it.

## Why Cloudflare

Cloudflare is well placed to solve this:

- It sits in front of a large share of the web and sees agent traffic at the network level.
- It has no marketplace or ad business to protect, so it can run a truly neutral index.
- Keeping independent websites competitive supports its goal of an open web.

## The solution: UCP Open Registry

The Open Registry is a neutral, open index where AI shopping agents can answer "who sells X?" across independent merchants. It is built on UCP, Google's open standard for agent commerce, so agents can use it without custom work.

**How it works**

1. **Opt in with one toggle.** The merchant turns the registry on from their existing Cloudflare account. Their public product pages are converted to UCP with no coding. The merchant previews how an agent sees each product and approves the listing before it goes live.
2. **Stay fresh.** The registry keeps a searchable, regularly refreshed copy of the catalog. The merchant's own site remains the source of truth.
3. **Get found.** Agents search the registry through the standard UCP interface. They get ranked products, a short explanation of each ranking, and a link to the merchant's own store. Checkout happens directly between the agent and the merchant.

**Insights dashboard**

Because the registry sees which products come up in agent searches, merchants can finally see the part of the funnel their analytics miss. The dashboard shows which agents look for them, which products appear and which never do, and the top three things to fix first, in plain language. Insights only suggest changes. Nothing changes unless the merchant accepts it.

## Product principles

- **Opt-in only.** Nothing is listed without consent, and merchants can leave at any time.
- **The merchant's site is the source of truth.** The registry is a copy, never the authority.
- **Built on an open standard.** We reuse UCP as is, with no custom fields.
- **Neutral ranking.** Ranking factors are published, nobody pays to rank, and small merchants get no default penalty.
- **No automatic changes.** Insights recommend; the merchant decides.

## How we prioritized

We sorted every feature into Now, Next and Later based on merchant impact, development effort and urgency.

- **Now:** bot access guidance, automatic UCP conversion, preview and approval, registry listing, the Insights dashboard, and transparent search for agents.
- **Next:** faster refresh, safeguards for out-of-date listings, and smarter search and ranking.
- **Later:** more listing controls, peer benchmarks and category trends.

## Rollout and business model

We proposed a phased rollout: internal testing first, then a free closed beta with a small group of independent stores, then general availability.

Listing in the registry stays free for typical small stores. Revenue comes from the Insights dashboard as part of existing paid plans, and from usage fees for very large catalogs. We deliberately left out paid placement, because it would break the neutrality the product depends on.

## Measuring success

Our North Star is **Weekly Discovered Merchants**: the number of listed small businesses whose products appeared in at least one AI agent's search results that week. It counts merchants rather than product appearances, so one large catalog can't inflate it, and it measures the core problem directly: are small stores being found?

## Key risks

- **Agent adoption.** The registry only works if agents search it. Building on an open standard keeps integration cheap.
- **Being found is not being chosen.** Assistants also weigh reviews and other sources. We can make merchants findable, but we can't guarantee a sale.
- **Listing accuracy.** Agents stop trusting a registry that shows wrong prices.
- **Merchant trust.** Merchants need full control, which is why the registry is opt-in, requires approval, and allows removal at any time.

---

*Built for Digital PM Lab with guidance from Cloudflare's product team and Prof. Chris LaSala. This is a student proposal, not an official Cloudflare product or roadmap.*
