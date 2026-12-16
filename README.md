# Subscription Value

[Open the interactive comparison](https://nishimura-katsuo.github.io/subscription-value/).

This project compares model configurations using subscription spending, benchmark task costs, and observed bug-fixing results. The app contains the recorded inputs, calculated results, interactive graphs, and filtered CSV exports. It is a self-contained HTML file hosted through GitHub Pages, with no installation, build step, or external packages.

## Current input snapshot — 16 December 2026

The comparison contains **64 configurations** from OpenAI, Anthropic, Google, Meta, xAI and Amazon subscriptions, each with an **AA Intelligence Index v5.0.2** score and **AA Engineering Index** score matched to its model, effort, and route or fallback. The 29 November refresh rechecks every AA input after AA moved to v5.0.2, which replaced Terminal-Bench 4.0 with 4.1 and regraded FrontierCode-AA 2.0. Most scores moved by under 0.3 points; ten rounded scores and six task costs changed. It also values Antigravity at all four paid tiers, adds Gemini 4 Hydrogen at four efforts, and adds GPT-6.2 Bug Hunt evidence. Muse Wonder Full is excluded because it still has no API task cost. On 30 November the Kimi and OpenCode Go routes (Kimi K3.1 Pro, DeepSeek, GLM, MiMo, Qwen, MiniMax and Step) were dropped from the comparison, and Gemini 4 Argon was retired with its Antigravity retirement the same day. Bug difficulty is now calibrated on every current Bug Hunt result, not only the compared models (see Bugs mode).

**60 configurations have complete Bug Hunt evidence in this snapshot and 4 are tasks-only:** Muse Wonder High (both modes) and Muse Ember 1.0 Max/XHigh. The inputs use the 16 December check of Bug Hunt's 14 December update. GPT-6.3 Astra uses Codex CLI 0.177.1 means of three, run on launch day, judged by Grok 4.7 at Max and XHigh and by Gemini 4 Neon (High) at High, Medium and Low. GPT-6.2 Sol uses Codex CLI 0.166.0 means of three, judged by Grok 4.7. GPT-6 Luna's September runs were superseded on 8 December by Codex CLI 0.174.0 means of three (Low, Medium) or five (High, XHigh, Max): planted fixes moved from 4 / 4 / 9 / 14 / 18.3 to 4.7 / 3.7 / 8.6 / 19 / 18.6. Neon uses the 1–2 December Antigravity CLI 1.5.20 reruns (means of five at High and XHigh), which supersede the 25 November 1.5.16 and 19 November rows; Medium fell from 48.3 to 44.0 planted fixes and High's run cost rose from $20.33 to $31.71. Ergo and MiniMax M4 joined the calibration evidence on 5 December, and Muse Ember 1.1's six efforts and the removed GPT-6.2 Astra's five means joined it on 12 December. Hydrogen uses means of three judged by Codex gpt-6.1-sol. GPT-6.3 Astra Max has the highest bug-fix rating, 38.0, ahead of Astra 6.3 XHigh (36.6), Astra 6.3 High (34.1) and Neon XHigh (33.2). Every other recorded row still matches. AA input-check dates and original Bug Hunt run dates are stored separately. [Bug Hunt source data](https://bughunt.productcompass.pm/data/benchmark.json)

**16 December 2026 · Daily review.** AA scores and task costs held steady across all 64 configurations. Updated rolling speed and first-token data for Drain Illusion. Bug Hunt added three DeepSeek V4.1 Flash 1214 results for calibration. [Astra 6.3](#gpt-63-astra) now uses a pooled Pro multiplier of 48.10× across all Pro tiers and 24.05× on Plus. [Grok Build](https://docs.grok.com/build/agents-window/help/account-and-billing/pricing) is the new name for [Cursor](https://forum.cursor.com/t/cursor-is-now-grok-build/179623). Plus requires Medium, which lacks an AA Grok 4.7 result. [Muse Wonder Full](https://dev.meta.ai/docs/muse-wonder) remains subscription-only with no API cost.

**13 December 2026 · AA costs.** Refreshed all 15 task costs for GPT-6 Luna, Claude Haiku 5.5, Grok 4.7 and Muse Ember 1.0 from their AA model pages. The matched General and Engineering scores are unchanged. AA marks [Spark 1.3](https://dev.meta.ai/docs/muse-spark) and [Ember 1.0](https://dev.meta.ai/docs/muse-ember) as deprecated, but Meta still lists them on Muse Code subscriptions, so both remain in the comparison.

**13 December 2026 · Muse Ember 1.1 Max.** [AA](https://artificialanalysis.ai/models/muse-ember-1-1) now reports 41 General, 43.9 Engineering volume and $0.07727 per task at list rates. [Meta](https://dev.meta.ai/docs/muse-ember) confirms Standard access on every Muse Code plan and no long-context premium for 1.1. We carry forward the Spark Standard estimates below, assuming API-price weighting. Direct quota measurements could change those values. Bug Hunt’s five Muse Code runs averaged 34.8 planted fixes and 71.2 extras at a list cost of $0.54 during a free API period. The Max result moves from calibration into the comparison, keeping all 164 evidence sets. Other efforts lack matching AA inputs.

**Subscription checks on 13 December.** [Grok](https://grok.com/pricing) still lists 1 / 4 / 15 / 50 relative usage and [Kiro](https://kiro.dev/pricing/) includes 50 credits per dollar across its paid individual plans. [Claude](https://claude.com/pricing) advertises 5× and 10× weekly usage relative to Pro. Those ratios and [Codex message ranges](https://learn.chatgpt.com/docs/pricing) alone do not measure API dollars per subscription dollar. No change to the existing estimates. We could not verify first-party coding subscription access for [Glimmer](https://dev.meta.ai/docs/muse-glimmer), [Spark Open](https://dev.meta.ai/docs/muse-spark-open), Gemini 3.5 Flash-Lite on [Antigravity](https://antigravity.google/pricing), or the exact non-reasoning Luna and Terra configurations in Codex.

**12 December 2026: GPT-6.3 Astra replaces GPT-6.2 Astra.** OpenAI released GPT-6.3 Astra on 11 December, and AA now lists GPT-6.2 Astra as deprecated in its favour. By user direction GPT-6.2 Astra's five configurations leave both charts, and their Bug Hunt means move to the calibration evidence. GPT-6.3 Astra is added at Low, Medium, High, XHigh and Max. Its new Persistent mode is left out (see [GPT-6.3 Astra](#gpt-63-astra)). Its plan values remain provisional (see [GPT-6.3 Astra](#gpt-63-astra)). The default task floors also moved to **48 General** and **53 Engineering**, the lowest Medium-effort scores among GPT-6.2 Sol, Claude Opus 5.5 and Gemini 4 Neon.

**5 December 2026: GPT-6.1 Sol and GPT-6 Astra removed.** GPT-6.2 supersedes both, so by user direction their ten configurations no longer appear on either chart. Their Bug Hunt means moved to the calibration evidence, so bug weights and the remaining ratings are unchanged.

**2 December 2026: multipliers from SemiAnalysis's limit tests.** [SemiAnalysis published a per-plan, per-model grid](https://x.com/SemiAnalysis_/status/2128294233232585031) ([thread](https://x.com/SemiAnalysis_/status/2128294227326926985)) from its own limit testing. Its [methodology](https://newsletter.semianalysis.com/p/anthropic-subscriptions-offer-5x) runs prompts that isolate one token type at a time and records how far each provider's usage meter moves. It then prices a typical agentic coding token mix at API list prices, assuming the full weekly limit is used every week. Every Claude model, GPT-6.2 Sol and Astra, and Muse Wonder now use these first-party measurements, which replace Theo's 10 November Claude estimates, the Opus-derived Sonnet/Haiku inference, the community GPT-6.2 Plus estimate and Spark's inherited Wonder values. The full dashboard is paywalled; the public figures are the thread's chart. Its Google AI rows match this project's own Antigravity values, including the interpolated Ultra 20x, so they are not used as independent evidence. Kimi rows are no longer compared. New-plan X Subscription research still supplies no independently measured API-dollar allowance, so its provisional multipliers remain unchanged. Models or tiers without an exact benchmark match, recorded subscription-route assumption, or usable cost/multiplier basis remain unranked.

### GPT-6.3 Astra

OpenAI released GPT-6.3 Astra on 11 December in ChatGPT Work, Codex and the API at GPT-6.2 Astra's prices, **$8 / $0.40 / $40** per million input, cached input and output tokens. It adds native audio and video input and a **Persistent** mode in Codex and the Responses API that works on one task for up to 24 hours. [OpenAI launch announcement](https://openai.com/index/introducing-gpt-6-3-astra/) · [Astra benchmark results](https://artificialanalysis.ai/models/gpt-6-3-astra)

| Effort | General | Engineering (volume) | AA cost / task | Tasks per $20 on Pro $100 | Bug Hunt planted fixes |
| --- | ---: | ---: | ---: | ---: | ---: |
| Low | 43 | 47.4 | $0.39 | 2,466 | 50.3 |
| Medium | 57 | 59.2 | $1.01 | 952 | 52.0 |
| High | 61 | 64.5 | $1.95 | 494 | 59.7 |
| XHigh | 62 | 65.5 | $2.74 | 352 | 63.3 |
| Max | 64 | 68.0 | $6.13 | 156 | 64.7 |

**Persistent is excluded for now.** It replaces the effort budget with a deadline of up to 24 hours: the model checks a clock, makes repeated attempts and verifies its own progress until it succeeds or time runs out ([OpenAI guide](https://developers.openai.com/api/docs/guides/persistent-reasoning)). Given more time it can keep improving, so a single per-task score and cost do not describe it; it needs a way to measure results against time or spend first. For reference, AA measured it at 63 General and 66.4 Engineering volume for $18.53 a task (Max: 64, 68.0, $6.13), while OpenAI reports gains on hard tasks it can check itself, such as 67.3% to 78.5% on open maths problems at about 18 times Max's wall-clock time. Codex also offers an Ultra setting (automatic task delegation) that AA has not benchmarked.

**Astra 6.3 plan values.** All three Pro tiers use **48.10×** per subscription dollar. Plus uses **24.05×**, half the Pro rate. Best selects Pro $100 as the cheapest tied tier. Drain Illusion uses the selected plan’s full monthly price to estimate its weekly allowance.

We pooled four Astra-only samples from local Codex logs on 12–16 December 2026. Each sample covers a single weekly allowance. We priced uncached input, cached input and output at [Standard API rates](https://learn.chatgpt.com/docs/pricing) of $8, $0.40 and $40 per million tokens respectively. Cached input is subtracted from total input before pricing fresh input. Output already includes reasoning.

| Pro plan | Weekly meter | All tokens at API prices | Sample multiplier | Non-Persistent tokens at API prices (weight) |
| --- | --- | ---: | ---: | ---: |
| $100 | 10–90% | $892.3996 | 48.5043× | $92.0864 |
| $100 | 10–90% | $881.5049 | 47.9122× | $32.4606 |
| $100 | 10–30% | $220.9694 | 48.0411× | $1.5778 |
| $200 | 0–11% | $208.3252 | 41.1747× | $4.4788 |

Each sample multiplier equals `API value / fraction of week’s quota used × (30.4375 / 7) / monthly fee`. We averaged those multipliers using the API value of **non-Persistent** tokens as weights. Equivalently, one fresh input token counts as 1, a cached input token as 0.05 and an output token as 5. The weighted result is 48.1002× before rounding.

**Limitations.** The weekly meter combines efforts, so each sample’s cost includes Persistent to match the meter. Weighting reduces the influence of Persistent-heavy samples but cannot isolate Low through Max. Most input was cached. The short Pro $200 sample is sensitive to meter rounding and other shared usage. We assume the same rate across Pro tiers, including the unmeasured $500 tier. The Plus rate follows the half-rate assumption. Neither Plus nor Pro $500 contributed to the pooled estimate. These assumptions apply only to Astra 6.3.

[On 13 December SemiAnalysis](https://x.com/SemiAnalysis_/status/2132309660434571639) reported $10,474 per month on Pro $200, or **52.37×**. A [14 December Codex CLI test](https://github.com/openai/codex/issues/67942) at Standard speed and Low effort found similar consumption per weighted token for 6.2 and 6.3 on Pro $500. On Pro $200, four full percentage steps averaged 1.37 million weighted tokens per point. At $8 per million, that implies `1.37 × 100 × 8 × 30.4375 / 7 / 200 ≈ 23.8×`. This short, input-heavy sample differs from a coding workload. [Another account](https://github.com/openai/codex/issues/68496) reported 55.4% less Standard-equivalent usage at the halfway mark after the Chat/Work change, with different workloads and incomplete speed records. The cause is unresolved. With [shared usage](https://learn.chatgpt.com/docs/pricing), higher reasoning, Voice, images and Codex can consume the same allowance. The chart assigns it all to Codex. Plus also has a five-hour cap.

**Engineering categories.** AA's Engineering Index page publishes exact categories for Max only. For the other efforts, Science, Reasoning and Agentic Coding are rebuilt exactly from AA's benchmark scores (this reproduces GPT-6.2 Astra's published categories to the last digit). Agentic Knowledge Work is estimated from AA-Briefcase Elo with `0.050876 × Elo − 26.105`, fitted on the 20 models whose categories AA published on 12 December (within about 1.1 points), and Engineering Knowledge is the remainder of AA's exact linear Engineering score. Splitting a point differently moves the weighted volume by about 0.01; the same method reproduces Max's published 67.95.

### GPT-6.2 Sol, and the removed GPT-6.2 Astra

OpenAI launched both models on 17 November in ChatGPT Work, Codex, and the API. Standard API prices per million input, cached input, and output tokens are **$8 / $0.40 / $40 for Astra** and **$2 / $0.10 / $10 for Sol**. Compared with GPT-6 Astra, input and output cost 20% less and cached input costs 60% less. Sol keeps GPT-6.1 Sol's API prices. [OpenAI launch announcement](https://openai.com/index/introducing-gpt-6-2-astra-sol/) · [Work and Codex pricing](https://learn.chatgpt.com/docs/pricing#included-usage)

On 26 November [OpenAI said a billing bug had discounted GPT-6.2 usage](https://www.bleepingcomputer.com/news/artificial-intelligence/openai-warns-gpt-62-astra-will-hit-usage-limits-40-percent-faster-because-it-fixed-a-bug/) and that Sol and Astra would now reach limits 25% and 40% faster. SemiAnalysis's grid is measured after the fix. It puts a month of Pro $200 at $4,484 of Sol (down from $5,980) and $3,538 of Astra (down from $5,998).

GPT-6.2 Sol uses **9.3× on Plus, 21.8× on Pro $100 and 22.4× on Pro $200 and Pro $500**, so Best selects Pro $200. These replace the community Plus estimate of 12.85 / 1.25 = 10.28× and its 2× Pro scaling. Transfer across efforts is an assumption. [Sol benchmark results](https://artificialanalysis.ai/models/gpt-6-2-sol/)

GPT-6.2 Astra, removed on 12 December, was measured at **17.6× on Pro $100, 17.7× on Pro $200 and 16.7× on Pro $500**. SemiAnalysis reported no Plus value, so Plus was estimated at **7.51×**: Astra's Pro $100 value times GPT-6.2 Sol's measured Plus-to-Pro $100 ratio, `17.6 × 9.3 / 21.8`. ChatGPT models share one plan allowance, so the ratio is assumed to carry across models (see [Plus and Pro tier scaling](#plus-and-pro-tier-scaling)). That replaced the earlier 9.15× message-proxy estimate, which scaled GPT-6 Astra's community figure. [GPT-6.2 Astra benchmark results](https://artificialanalysis.ai/models/gpt-6-2-astra/)

The embedded JSON in [docs/index.html](docs/index.html), configuration details, and CSV exports are the current value record. Each configuration links its exact AA source. Scores are rounded to whole numbers. Task costs are rounded to cents, except subcent costs retain four decimals: Luna Low uses `$0.0056` from AA's exact `$0.005570110…`. Exact source scores and task costs are retained separately for provenance.

## General and Engineering intelligence

The **General / Engineering** selector (**Score type** under **More options**) chooses the score used for task comparisons. General uses `intelligence` (AA Intelligence Index v5.0.2); Engineering uses `engineeringVolume`, a weighted volume (weighted geometric mean, `∏ axis^w`, rounded to one decimal) across AA's five Engineering Index categories — Engineering Knowledge (30%), Science (20%), Reasoning (20%), Agentic Coding (15%), and Agentic Knowledge Work (15%) — so weak categories act as bottlenecks rather than being offset linearly by strong ones. AA's published linear Engineering Index (`engineering` / `aaEngineeringExact`) and exact category scores (`aaEngineeringSubScores`) are retained for provenance and CSV exports. Changing the basis updates task ratings, rating sorting and filters, rankings, Pareto frontiers, details, and CSV exports. Bug ratings come from Bug Hunt fix rates and are the same in both bases.

Engineering is the default. The default task floors are **48 General** and **53 Engineering**: the lowest Medium-effort score among GPT-6.2 Sol, Claude Opus 5.5 and Gemini 4 Neon. Opus 5.5 Medium sets both (48 General, 53.3 Engineering floored). Each metric/basis combination remembers its own floor. Bugs mode defaults to **No floor** in both bases. Reset all restores the Tasks per $1 tab, Engineering, the default floors, the full Low-to-Max effort range, penalty strength `0`, and planted-only bug costs.

**Task throughput always uses AA's General Intelligence Index workload cost**, including when Engineering is selected. The Engineering setting changes the capability comparison; it does not turn that cost into an engineering-specific task cost.

## Best-plan cards

The three cards below the chart rate **plans** (provider, tier and monthly fee), not single settings. A model counts if any of its settings is on the current best-tradeoff line. It then counts at every effort level that passes the filters, on every plan that offers it, valued at that plan's multiplier. Score is scaled linearly to 0–1 across the rated plans, and value is scaled to 0–1 on a log scale. Each plan's own best tradeoffs form a step curve, f(s) = the best value reached at a score of at least s. **Overall** is the area under that curve, **throughput** weights it by 2 − 2s, and **intelligence** by 2s. In bug mode the lenses are named cost efficiency, bug-fixing and overall. The cards show three distinct plans. A lens whose leader already has a card shows the next plan. A pricier tier with an identical curve is grouped with the cheaper one. Ratings are relative to the plans compared under the current filters.

Searching a plan name, such as `chatgpt pro $200` or `claude max $100`, values that provider's settings on the named tier. **Show only this plan** pins a tier until it is removed. The status line under the filters appears only when nothing matches, a plan is pinned or named in the search, or a filter under **More options** hides results. It offers a fix only when it changes the results, with exact counts. **Reset all** is under **More options**.

## Effort range and price verdicts

**Effort**, under **More options**, keeps only configurations from one effort level to another, such as Medium to High. The levels run Low, Medium, High, XHigh and Max; Ergo's Default always passes. It applies before everything else, so the chart, the best-tradeoff line, the cards, the verdicts and the CSV all use only efforts inside the range. Moving one end past the other moves both. The status line offers **Show all efforts** when the range hides results.

**Best plan by price** names, for each price band, the plan the Overall card would name if that band were selected, under every other current filter. Selecting a verdict selects its price band, and selecting it again returns to any price. Plan names drop parenthetical notes such as "(interpolated)"; the tooltip shows the full name and price.

## What a subscription dollar means

Dollar amounts represent **subscription fees**, excluding API credits and on-demand charges. Fable's figures use dollars allocated to its half-plan share, expressed as a full-plan equivalent. API-equivalent costs normalize subscription value; they are not the spending being compared.

A multiplier estimates how much API-equivalent usage a subscription dollar buys. The following are recorded baseline estimates, shared across reasoning levels. Best (the app's **Any price** setting) selects each configuration’s highest recorded multiplier; a specific monthly cost range selects the best matching tier below. Neither setting multiplies graph values:

| Subscription | Multiplier used | Basis |
| --- | ---: | --- |
| Claude Opus 5.5 | 58.9× / 57.3× / 58.6× | [SemiAnalysis 2 December](https://x.com/SemiAnalysis_/status/2128294233232585031) measurement on Pro / Max / Ultra; Ultra is $11,726 a month |
| Claude Sonnet 5.5 | 41.9× / 42.1× / 42.7× | [SemiAnalysis 2 December](https://x.com/SemiAnalysis_/status/2128294233232585031) measurement on Pro / Max / Ultra |
| Claude Haiku 5.5 | 46.7× / 38.4× / 38.4× | [SemiAnalysis 2 December](https://x.com/SemiAnalysis_/status/2128294233232585031) measurement on Pro / Max; no Ultra value was reported, so Ultra carries Max's 38.4× (unmeasured) |
| Claude Fable 5.2 | 24.6× on Max and Ultra | [SemiAnalysis 2 December](https://x.com/SemiAnalysis_/status/2128294233232585031): $2,460 a month on Ultra, 12.3× the full fee, / ($200 × 50% allocated fee); Max measured the same 12.3×. Not offered on Pro |
| GPT-6.2 Sol | 9.3× / 21.8× / 22.4× / 22.4× | [SemiAnalysis 2 December](https://x.com/SemiAnalysis_/status/2128294233232585031) measurement on Plus / Pro $100 / Pro $200 / Pro $500, after OpenAI's 26 November billing fix |
| GPT-6.3 Astra | 24.05× on Plus / 48.10× on all Pro tiers | [Pooled Codex observations](#gpt-63-astra) from Pro $100 and $200, with Plus inferred at half the Pro rate. |
| GPT-6.1 Terra | 6.85× / 16.06× / 16.5× / 16.5× | Community Plus estimate; Pro tiers scaled by GPT-6.2 Sol's measured per-dollar ratios |
| GPT-6 Luna | 8.35× / 19.57× / 20.11× / 20.11× | Community Plus estimate; Pro tiers scaled by GPT-6.2 Sol's measured per-dollar ratios |
| Antigravity Ultra 5x · Gemini 4 Neon and Hydrogen | 26.1× | 19 November per-call measurement: $600/week shared Gemini pool, drawn at 1× API price; Pro and interpolated Plus match per dollar, interpolated Ultra 20x doubles it |
| Antigravity Ultra 5x · Carbon | 8.7× | Same $600/week pool drawn at 3× Carbon's API price, or $200/week; measured at launch prices in November and at the new standard prices on Pro on 3 December |
| X Subscription (provisional) | Tier-dependent; legacy anchor 20.7× | Author's $60 Cursor Pro+ exports, transferred using Cursor's provisional 2× coding-usage comparison |
| Muse Standard · Spark 1.3, Ember | 11.1× ±0.5 | Derived Spark Power Usage value at Standard API prices; transferred to Ember by inference |
| Muse Standard · Wonder | 10.1× | [SemiAnalysis 2 December](https://x.com/SemiAnalysis_/status/2128294233232585031) measurement on Power Usage (5.1× Everyday, 8.1× High Usage); Maximum carries Power by quota ratio |
| Muse Contributor · Spark 1.3 | 137× ±39 | Same plan and derivation, valued at Standard API prices |
| Muse Contributor · Wonder | 125× | Measured Wonder Standard × Spark's Contributor uplift at each tier (assumption) |
| Kiro · Amazon Ergo | 0.63× | Unmeasured; 1.2× (Ergo's posted multiplier) the per-1× credit rates that one user [measured on other Kiro models](https://github.com/kirodotdev/Kiro/issues/12082), at $0.02 a credit on every tier, against Bedrock's $1 / $3 |
| Muse Wonder Full | 6.6× (future lead) | Preliminary user estimate; not applied in the app |

### Plus and Pro tier scaling

GPT-6.2 Sol is the only ChatGPT model measured on every tier. Per subscription dollar, SemiAnalysis found Pro $100 worth **21.8 / 9.3 = 2.34×** Plus and Pro $200 and $500 worth **22.4 / 9.3 = 2.41×**. [OpenAI says](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-plans) local and cloud work share one plan allowance, Plus usage is unchanged, and Pro $100 and $500 doubled their previous allowance while Pro $200's lower allowance doubled. So on 5 December, by user direction, these measured ratios replaced the earlier rule that Pro doubles Plus, scaling Terra and Luna up from Plus. They remain estimates, since the ratio could differ by model.

Terra and Luna use the 10 November [community Plus estimates](https://www.reddit.com/r/codex/comments/1xhhrxs/allowance_table_update_for_gpt_competitors_and/), **6.85× and 8.35×**, giving **16.06× and 19.57×** on Pro $100 and **16.5× and 20.11×** on Pro $200 and $500. Best and $199–$500 select Pro $200 for every ChatGPT model; $99–$100 selects Pro $100 and $19–$30 selects Plus. Other specific ranges exclude ChatGPT. These community estimates use one account’s five-hour tests, extrapolated to six windows per week and a 30-day month; Luna was carried forward without a fresh retest. They are provisional, not independent full-week or Pro-tier measurements. Task throughput is recalculated before rounding, bug costs use the selected tier, and the optional early-reset scenario applies afterward. The 10 November change only updated subscription assumptions.

Outside the SemiAnalysis rows, these remain **supplied assumptions**, not separate current measurements for every model. SemiAnalysis's [method article](https://newsletter.semianalysis.com/p/anthropic-subscriptions-offer-5x) and dashboard are paywalled, so the repository records its published per-plan figures, not their raw meter data. It does not contain the private Cursor exports either. The X Subscription allowance is inferred below rather than independently measured; Cursor's observed usage mixed Claude and Grok; applying its full multiplier to Grok assumes both available usage pools can be allocated to it. Fable's allocation normalization does not increase its allowance or include the remaining half-plan's value. Model availability and actual account limits still apply.

For a verified model sub-limit with spending allocation fraction `f`, use the same normalization as Fable: divide the model's full-fee multiplier by `f`, and describe spending as allocated subscription dollars. A separate quota pool or higher per-token quota weight alone does not establish `f`; do not invent an allocation uplift. Antigravity's estimate uses weekly usage extrapolated to monthly value, with five-hour windows excluded as requested.

### Gemini on Antigravity tiers

All four paid Antigravity tiers draw one shared weekly Gemini pool. Neon and Hydrogen draw it at their API price, Carbon at three times its API price. **Ultra 5x is measured; Pro is measured with a 23 November correction; Ultra 20x and Plus are interpolated.** Only weekly usage enters each monthly estimate (`weekly × 30.4375 / 7`); five-hour windows are excluded.

| Tier | Monthly fee | Gemini 4 models | Weekly pool at API price | Neon / Hydrogen | Carbon | Basis |
| --- | ---: | --- | ---: | ---: | ---: | --- |
| Plus | $4.99 | Hydrogen only | about $30 | 26.1× | — | Interpolated linearly by price from Pro; Google publishes only a "meaningful quota" shared with Free |
| Pro | $19.99 | Neon, Carbon, Hydrogen | about $120 | 26.1× | 8.7× | 19 November measurement ($105 Gemini + $15 Argon) merged on 23 November; a 27 November A/B agrees; Carbon's 3× rate measured 3 December |
| Ultra 5x | $99.99 | All | $600 | 26.1× | 8.7× | 19 November per-call measurement |
| Ultra 20x | $199.99 | All | about $2,400 | 52.2× | 17.4× | Interpolated at 4× Ultra 5x from Google's 5×/20× labels |

The tiers follow the 1:5:20 token ratios in Google's [May plan announcement](https://antigravity.google/blog/changes-to-antigravity-plans/): Pro's merged $120 × 5 is Ultra 5x's measured $600, so Ultra 20x is taken as $120 × 20 = $2,400. The [Coding Plan Index](https://subvalue.app/plans/) derives the same Ultra 20x figure; no one has measured it. The only Ultra 20x reports describe a pool drained in about three days and, after the 24 November reset, a weekly meter falling with the five-hour window; neither gives dollar figures. Plus and Free share [Antigravity's](https://antigravity.google/docs/plans) unpublished "meaningful quota". Plus is interpolated by price from Pro because no figure exists, and Free has no fee to divide by. Ultra 20x is the highest multiplier, so **Best selects the interpolated Ultra 20x for every Gemini configuration**; choose $19–$30 or $99–$100 to see a measured tier, or $5 for Plus. Carbon has been on paid Pro since 23 November ([models by plan](https://antigravity.google/docs/models)); its 3× rate there was measured on 3 December (below). Custom and plugin agents [draw quota at 4× by design](https://github.com/google-antigravity/antigravity-cli/issues/1890); every estimate assumes the default agent. Google says limits depend on available capacity and may change.

**Ultra 5x anchor.** A [19 November per-call measurement](https://subvalue.app/plans/google-ai-ultra-5x/) read Antigravity CLI 1.5.12's `/quota` before and after 109 calls on one Ultra 5x account. It found **$600/week and $150 per five-hour window** of Flash, Hydrogen or Neon at API prices, and **$200/week** of Argon or Carbon. Its [raw CSV](https://subvalue.app/data/google-ai-ultra-5x-quota-2026-11-19.csv) reproduces both figures from tokens × list prices ÷ `/quota` deltas, and shows cached reads billed at each model's cached rate. `$600 × (30.4375 / 7) / $99.99 = 26.09×` is stored as **26.1×**; `$200` gives **8.7×**. A [26 October Ultra 5x measurement](https://www.reddit.com/r/google_antigravity/comments/1xfnvds/measured_antigravity_bills_gemini_4_argon_at_3x/) independently found $200/week of Argon, and a [13 November A/B](https://discuss.ai.google.dev/t/gemini-4-argon-draws-antigravity-quota-at-3x-gemini-3-8-flash-per-published-dollar-clean-a-b-same-bucket/196351) found Carbon at 3.00× and Hydrogen at 1.00×. The measurement covers one account on one day, taken hours after an upgrade from Pro reset its limits; Neon XHigh was not run. The 3× burn rate is **not a one-third allocation**, so the full fee is used without an allocation uplift, and the separate Claude/GPT pool and other bundle benefits are not valued.

**Pro.** The [19 November Pro measurement](https://subvalue.app/plans/google-ai-pro/) found a $105/week Gemini pool plus a separate $15/week Argon pool charged at 1×. Google [moved that Argon capacity into the Gemini pool on 23 November](https://x.com/_mohansolo/status/2124971131312734707). A [27 November Neon High A/B](https://discuss.ai.google.dev/t/205982) on paid Pro, $0.562 of list cost for 0.469% of the week, gives about $120/week: `$120 × (30.4375 / 7) / $19.99 = 26.10×`, the same rounded 26.1× as Ultra 5x. That is one A/B pair rather than a receipted CSV.

**Carbon at standard prices since 1 December.** Carbon's `$2 / $10 / $0.10` launch price [ended on 30 November 2026](https://aistudio.google.com/docs/changelog); it now costs `$4 / $20 / $0.20`. A [3 December A/B on paid Pro](https://github.com/google-antigravity/antigravity-cli/issues/2199) (Antigravity CLI 1.5.23, one account, 6 Neon High, 6 Carbon Low and 3 Carbon High turns read against `/usage`) found Neon still drawing the pool at 1× its API price, about $0.30 per five-hour point, and Carbon at about 2.7–3× its *new* price, about $0.10–0.11 per point; weekly points gave exactly 3×. That rules out Google keeping November's absolute draw (1.5× the new price). An [Ultra 20x user](https://discuss.ai.google.dev/t/209093), mostly on Carbon, hit the weekly cap at about 21M tokens in the first days of December against 40M with no cap the week before, which agrees. So the 8.7× / 17.4× multipliers are kept at standard prices: Carbon task costs use AA's standard cost (`taskPriceFactor = 1`), Bug Hunt's launch-price run costs are doubled (`price_factor = 2`), and Carbon's throughput per subscription dollar halves. This rests on one account on Pro, with Ultra assumed to match; Google has not confirmed it, and forum reports of smaller December pools are unmeasured and confounded by background safety-monitor calls, so pool sizes are unchanged. Updated 5 December 2026. Neon (`$3 / $15 / $0.15`) and Hydrogen (`$1.50 / $7.50 / $0.075`) have no launch discount, so `taskPriceFactor = 1`. Antigravity [retired Argon on 30 November](https://antigravity.google/docs/models), so its rows were removed; its Bug Hunt runs remain calibration evidence. Antigravity users [report 0% cache hits](https://discuss.ai.google.dev/t/ultra-feedback-telemetry-0-cache-hit-rate-on-carbon-argon-120k-tokens-21s-interval-vs-98-on-neon-unacceptable-quota-drain-for-long-context-workflows/203048) on Carbon (and formerly Argon) at 120K+ token contexts; AA task costs assume normal API caching, so Carbon's subscription throughput may read high.

Recorded `tasks20` values use the Ultra 5x multiplier; Best doubles Gemini throughput through Ultra 20x.

| Configuration | General / Engineering | Task cost | Recorded tasks20 | Bug Hunt fixes / extras / cost | Fixed in every run |
| --- | ---: | ---: | ---: | ---: | ---: |
| Carbon Low | 54 / 60 | $7.19 | 24 | 46 / 18 / $7.67 | 35 |
| Carbon Medium | 58 / 64 | $6.59 | 26 | 56 / 46.7 / $24.95 | 48 |
| Carbon High | 60 / 65 | $7.76 | 22 | 57.3 / 25 / $31.32 | 47 |
| Neon Low | 44 / 52 | $0.88 | 594 | 29.7 / 6.7 / $4.36 | 26 |
| Neon Medium | 55 / 61 | $1.90 | 274 | 48.3 / 20.7 / $11.10 | 43 |
| Neon High | 60 / 65 | $3.74 | 140 | 56 / 36.3 / $20.33 | 48 |
| Neon XHigh | 62 / 67 | $6.44 | 82 | 61 / 42 / $34.42 | 54 |
| Hydrogen Low | 27 / 36 | $0.37 | 1,410 | 10.3 / 6 / $0.43 | 5 |
| Hydrogen Medium | 41 / 49 | $0.80 | 652 | 24.7 / 17.7 / $2.10 | 16 |
| Hydrogen High | 51 / 57 | $1.87 | 280 | 28.3 / 12.7 / $4.42 | 19 |
| Hydrogen XHigh | 54 / 60 | $3.16 | 166 | 32.7 / 34.3 / $7.07 | 24 |

Neon Low's AA task cost rose from `$0.75` to `$0.88` in v5.0.2. Carbon Medium and High ran through the API-key gateway on Linux cloud machines with Grok 4.7 as judge; Carbon Low ran on an Ultra sign-in judged by Codex gpt-6.1-sol. Neon's 1.5.20 reruns ran on an Ultra sign-in on Linux cloud machines, judged by Grok 4.7; XHigh's run 3 was cancelled early and rerun from scratch. Hydrogen ran on CLI 1.5.8 with a subscription sign-in, judged by Codex gpt-6.1-sol; XHigh's first run was on Pro and scored 43, the other two on Ultra scored 27 and 28. Sign-in costs price the CLI's own token counts, sub-agents included, which read 10–38% below Google's per-call usage on Argon, so they may read low.

### Amazon Kiro — added 5 December 2026

[Kiro](https://kiro.dev/pricing/) sells credits: Pro $20 for 1,000, Pro+ $40 for 2,000, Pro Max $100 for 5,000 and Power $200 for 10,000. Every tier is $0.02 a credit, so every tier carries the same multiplier and Best picks Pro. Add-on credits ($0.04) and the team plan ($20 a seat for 500 credits) are excluded.

**Only Amazon Ergo is compared.** Models that have their own first-party subscription (Claude, GPT, Grok) are shown on those plans, not on Kiro, by user direction; Kiro's other models are not compared. [Ergo](https://kiro.dev/blog/ergo/) (released 1 December, open weights, $1 / $3 on Bedrock) is a preview on Kiro's paid plans at a posted 1.2× credit multiplier ([models page](https://kiro.dev/docs/models/available-models/)).

**Credit rates.** Kiro bills "by request, not by token" and publishes no conversion. A Pro+ user [measured per-token rates](https://github.com/kirodotdev/Kiro/issues/12082) on 20 October 2026 from balance changes across single requests, fitting fresh input, cache reads and output as separate slopes, so any flat per-request charge drops out. In credits per million tokens: Opus 5.5 19.64 / 5.31 / 593 and Sonnet 5.5 12.76 / 3.45 / 465. Kiro has not responded, and no raw data or sample size is published. A [proxy log](https://github.com/lidge-jun/opencodex/issues/8309) shows one whole Sonnet 5.5 request billed at 0.017 credits, so any per-request charge is small.

**Ergo's estimate.** Ergo itself is unmeasured. In the measured data, cache reads cost 2.655 credits per million per 1× of posted multiplier on all five models measured after Opus 4.6 (Opus 4.7, 4.8 and 5.5, Sonnet 5 and 5.5), fresh input 9.82 on both 5.5 models, and output 297 on four of the five (Sonnet 5.5 measured 358). Ergo is taken at 1.2× those rates (11.784 / 3.186 / 356.4) and applied to AA's Ergo token-cost breakdown, with cache writes at 1.25× input list price billed as input credits. Multiplier = API dollars ÷ (credits × $0.02) = **0.63×**, or 0.57× at Sonnet 5.5's output rate, so Ergo costs more through Kiro than on Bedrock. Task cost stays AA's $1.67, and AA scores Ergo 38 General / 43 Engineering. Its Bug Hunt evidence is the 3 December mean of three through OpenCode 2.4.4 on Bedrock (41.0 planted fixes, 38.3 extras, $9.63 list), the best of four harnesses tested; Kiro itself was not tested. Ergo has no effort setting, so its row is labelled Default and shows at every effort range.

### Muse Standard and Contributor

Only Muse Spark 1.3 **Max** has matching v5.0.1 evidence in the recorded comparison. AA marks Spark deprecated in favor of Muse Wonder; this alone does not establish subscription unavailability. Standard and Contributor share its AA scores, Standard API task cost, and Bug Hunt evidence. Contributor performance transfers from Standard by assumption, including availability; these are not independent benchmark runs.

**Muse Wonder and Muse Ember 1.0** use AA's [Wonder Max](https://artificialanalysis.ai/models/muse-wonder) / [High](https://artificialanalysis.ai/models/muse-wonder-high) and [Ember Max](https://artificialanalysis.ai/models/muse-ember) / [XHigh](https://artificialanalysis.ai/models/muse-ember-xhigh) configurations, the only published efforts. [Meta's plan terms](https://dev.meta.ai/docs/muse-code/subscriptions) include both on every Muse Code plan. **Wonder** uses [SemiAnalysis’s 2 December limit tests](https://x.com/SemiAnalysis_/status/2128294233232585031) in Standard mode: **5.1× / 8.1× / 10.1×** on Everyday / High / Power, with Maximum carrying Power’s 10.1× under Meta’s quota ratios. **Ember** has no measured multiplier, so Spark's tier values transfer to it **by inference**:

- **Standard mode.** Meta does not publish per-model usage weights. Its [Ember page](https://dev.meta.ai/docs/muse-ember) says a subscription request over 200K input tokens "uses your plan's usage faster", which matches Ember's 3× long-context API price tier. That points to Standard-mode usage metered at API-price weight, so a plan buys about the same API-dollar value whichever model spends it. Spark's 5.6 / 9.3 / 11.1 / 11.1× Standard values therefore apply to Ember. Wonder's measured 10.1× on Power sits about 9% below Spark's 11.1×, close to price-weighted metering. If Meta meters requests or tokens without price weighting, Ember may be overstated.
- **Contributor mode.** Meta confirms [Wonder in both modes](https://dev.meta.ai/docs/muse-wonder) on every plan, but does not state the Contributor uplift, and Wonder has no Contributor API price. Wonder Contributor applies Spark's measured uplift at each tier (`137 / 11.1 ≈ 12.3×` on Power) to Wonder's measured Standard values, giving 62.3 / 99.3 / 125 / 125×. The uplift is an assumption. Ember runs in Standard mode only, on Model API and in Muse Code, so it has no Contributor row.
- **Bug Hunt.** Wonder Max uses Bug Hunt's [three-run Muse Code mean](https://bughunt.productcompass.pm/data/benchmark.json), `31.7 / 13.3 / $27.87`, a list estimate at Wonder's published rates. Its subscription runs record both Standard and Contributor model IDs, so both rows duplicate the same evidence. Its Max effort is first-party, not magnitude-probed. Wonder High and Ember 1.0 have no runs and are tasks-only.

Ember 1.0 Max / XHigh score 36 / 34 General and 42 / 41 Engineering, below both default floors; reduce the floor to compare them.

The recorded baseline is the **$50/month Power** plan. The [original experiment](https://github.com/phuryn/experiments/tree/main/subscription-multipliers/04-muse-code) measured High ($15) on 1 October 2026. Current [official plans](https://dev.meta.ai/products/muse-code) list Everyday / High / Power / Maximum at $5 / $15 / $50 / $200 with allowance ratios 1 / 5 / 20 / 80. Only High was measured; the other tiers are derived from its measurement, using `High multiplier × (tier quota / 5) × (15 / tier fee)`. The recorded Power values retain the experiment's rounding from its less-rounded measurements.

| Monthly tier | Spark/Ember Standard | Spark Contributor | Wonder Standard (measured) | Wonder Contributor |
| --- | ---: | ---: | ---: | ---: |
| Everyday $5 | 5.6× | 68.4× | 5.1× | 62.3× |
| High $15 | 9.3× | 114× | 8.1× | 99.3× |
| Power $50 | 11.1× | 137× | 10.1× | 125× |
| Maximum $200 | 11.1× | 137× | 10.1× (by quota ratio) | 125× |

High's original uncertainties are ±0.4 / ±33; Power's are approximately ±0.5 / ±39. Derived ratios do not eliminate measurement uncertainty. Weekly measurements are extrapolated to monthly value, and five-hour limits can bind sooner. Wonder Full is a **different model**, available on Power/Maximum with no API endpoint; Spark's tier ratios do not establish its API-dollar multiplier. The preliminary 6.6× Wonder Full estimate remains unapplied. [Model availability](https://dev.meta.ai/docs/models).

The input basis remains Standard API prices. Do not additionally apply Contributor's discounted API rates: that counts the discount twice. The experiment's multipliers against Contributor API prices use a different price basis. **Contributor allows Meta to train on submitted content.** Muse Max's five-run Bug Hunt mean spans different Muse Code builds, including split-version runs; replication configuration is explicitly unverified.

### Optional ChatGPT early-reset scenario

**Assume ChatGPT limits reset every 3 days** is off by default. It uses the supplied assumption that limits reset every 3 days on average instead of 7. Enabling it multiplies ChatGPT subscription costs by `3/7`, throughput by `7/3` after task rounding, and effective multipliers by `7/3`. Charts, sorting, frontiers, details, and CSVs reflect it; benchmark ratings do not change. Reset turns it off. This is a scenario assumption, not a verified reset schedule.

## Tasks mode

Inputs are the selected AA intelligence score and the General Intelligence Index cost per task for the exact model/effort configuration:

```text
Tasks / subscription $ = multiplier / benchmarkCost
Displayed tasks / subscription $ = round(selected multiplier / benchmarkCost, 1 decimal)
tasks20 = 20 × round(recorded baseline multiplier / benchmarkCost, 1 decimal)
```

**Best is the default monthly cost option**, followed by **$5, $8–$15, $19–$30, $39–$60, $99–$100, and $199–$500**. Best uses the highest recorded multiplier for each model/subscription configuration across its known price points. When values tie, the cheapest plan wins. Muse uses Power $50; ChatGPT uses Pro $200 for GPT-6.2 and Pro $100 for earlier models; Claude uses Pro $20 for Opus and Haiku, Ultra $200 for Sonnet and Max $100 for Fable; Antigravity uses the interpolated Ultra 20x $199.99; Kiro uses Pro $20, since its tiers tie.

A specific range shows **only configurations with a recorded plan price inside that range**, using the highest multiplier among matching price points. Thus $19–$30 includes Claude Pro $20, ChatGPT Plus $20, and X Premium $30; $39–$60 includes Muse Power $50. Antigravity Plus $4.99 (Hydrogen only) falls in $5, Pro $19.99 in $19–$30, Ultra 5x $99.99 in $99–$100, and Ultra 20x $199.99 in $199–$500. Claude’s $20/$100/$200 plans use SemiAnalysis's per-plan values for each model, including Fable’s separate allocation-normalized value on Max/Ultra only.

The control applies to both metrics, search (including `pareto`), charts, tables, details, and exports. The Pareto search uses the frontier within the selected price range before text and floor filtering. Task values stay per **$1**, and bug values remain subscription dollars per fix.

The embedded `multiplier` and `tasks20` remain baseline evidence snapshots. Runtime calculations use `tierMultiplier` and recalculate throughput from the selected multiplier and the matched rounded task cost. Early resets apply after throughput rounding. The active multiplier, cost range, numeric range ceiling (blank under Best), tier name, and tier fee are exported to CSV. Intelligence scores and bug ratings are independent of tiers.

For example, Terra Low at the $20 ChatGPT tier uses `6.85 / $0.07`, rounded to **97.9 tasks per subscription dollar**. At $100, it uses `16.06 / $0.07`, rounded to **229.4**; at $200 it uses `16.5 / $0.07`, rounded to **235.7**.

### Other researched tiers and limits

[Official OpenAI pricing](https://learn.chatgpt.com/docs/pricing) confirms Plus $20 and Pro $100/$200/$500. [OpenAI's Pro plan article](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-plans) confirms the Pro allowance doubling and that Plus is unchanged, but publishes no per-tier quotas; the tier ratios come from SemiAnalysis's GPT-6.2 Sol measurements. Both lower and higher tier estimates transfer across the recorded model configurations; this does not verify every model's availability on each tier.

Claude’s **Pro $20, Max $100, and Ultra $200** plans use [SemiAnalysis’s 2 December limit tests](https://x.com/SemiAnalysis_/status/2128294233232585031) per plan and model: Opus **58.9× / 57.3× / 58.6×**, Sonnet **41.9× / 42.1× / 42.7×**, Haiku **46.7× / 38.4×** with Ultra carrying Max’s 38.4×, and Fable **24.6×** per allocated dollar on Max and Ultra. Best therefore selects Pro $20 for Opus and Haiku, Ultra $200 for Sonnet, and Max $100 for Fable, because equal multipliers prefer the cheapest eligible plan. Fable on Pro requires paid usage credits, excluded from this subscription-fee comparison. Each value transfers across effort levels by assumption.

[Current Claude pricing](https://claude.com/pricing) includes Fable on Max and Ultra up to half the weekly allowance. [Ultra replaces Max 20x](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan): $200/month, 10× Pro weekly usage, with no five-hour cap for verified accounts. Max $100 has 5× Pro usage per week and per five-hour window. Separate monthly API credits are not counted. [October Opus 5.5 measurements](https://raw.githubusercontent.com/phuryn/experiments/main/subscription-multipliers/README.md) report Pro **42.0× ±4.5** and former Max 20x **45.3× ±1.0**. These predate current Ultra and are superseded by SemiAnalysis’s per-plan measurements, as are Theo’s 10 November Ultra estimates (73.3× Opus, 30.2× Fable) and the [27 November MulletIQ estimate](https://mulletiq.com/blog/claude-fable-5-2-usage-limits) (about 54× Opus, 27.8× Fable).

**Antigravity:** Plus $4.99, Pro $19.99, Ultra 5x $99.99 and Ultra 20x $199.99 are valued in [Gemini on Antigravity tiers](#gemini-on-antigravity-tiers). Enterprise seats ($30+) come with $10–$15 of pooled monthly credits plus pay-as-you-go, which is a different product and is not ranked. Workspace plans do not include Antigravity quotas.


### Provisional X Subscription value — researched 4 November 2026

[Cursor's current legacy-plan comparison](https://prod.cursor.com/docs/account/pricing/legacy-cursor-plans) maps **Pro+ $60 → Super $100**, and says each comparable new paid plan includes **at least twice the coding usage with Cursor models**. An [October 14 staff clarification](https://forum.cursor.com/t/introducing-the-x-subscription/174450/191) describes twice the coding usage over a comparable period, distributed into weekly shares; it does not promise twice a legacy monthly grant every week. The comparison does not establish identical model pricing, cache treatment, or consumption across products.

Using **exactly 2× as the provisional scenario anchor**, Super's multiplier is `20.7 × 60 × 2 / 100 = 24.84`. Other tiers follow [xAI's official quota ratios](https://docs.x.ai/x-subscription/pricing), 1 / 4 / 15 / 50:

| Monthly tier | Quota relative to Plus | Provisional API-dollar multiplier |
| --- | ---: | ---: |
| Plus $8 | 1 | 20.7× |
| Premium $30 | 4 | 22.08× |
| Super $100 | 15 | 24.84× |
| Ultra $200 | 50 | 41.4× |

For tier fee `P` and relative quota `q`, `M = 20.7 × 60 × 2 × (q / 15) / P`. The app uses the full values before normal task rounding, across all recorded Grok efforts. These are **provisional estimates, not measured new-plan allowances or guaranteed lower bounds**. The coding-usage comparison does not make the historical API-dollar allocation assumption a guaranteed floor.

The old 20.7× combined Claude and Grok API-equivalent usage. The scenario retains the existing assumption that this entire value can be assigned to the first-party pool. If fraction `f` of that old dollar value belonged to first-party usage, **multiply every new multiplier by `f`**. The repository preserves the aggregate multiplier, not the raw exports needed to establish `f`; dividing by the $60 fee alone cannot recover it. Claude and other third-party usage are excluded from the new included pool and billed separately. [Cursor’s plan-specific model settings](https://cursor.com/docs/models-and-pricing) fix Plus at Medium effort, Fast off and 256k context for Grok 4.7. No matching current AA Medium configuration is published, so the app excludes its Low/High/XHigh rows from Plus; Premium and higher allow effort selection. The Plus multiplier in the table is an unranked scenario value.

[Usage terms](https://docs.x.ai/x-subscription/usage-limits) say the pool is shared across Grok Build, Grok and eligible Grok Bot usage, with product-dependent consumption. Monthly extrapolation assumes using the available weekly pools; unused usage does not roll over. No value is assigned to X benefits or third-party top-ups. Annual discounts and temporary promotions are excluded.

A [public Ultra usage-meter thread](https://forum.cursor.com/t/usage-meter-after-plan-change-doesnt-match-token-usage-same-model-same-cache-rate/175736) contains token receipts, but does not establish a reliable new-plan dollar allowance. Its 22 October opening post reports 148.2M cached / 2.8M input / 0.8M output tokens for 2.8% of an Ultra allowance; the comparison to legacy 3×/20× plans leaves the plan identity and reset interval unclear. A separate 27 October reply explicitly names the new Ultra/X weekly pool, but lacks a full token-price breakdown. Neither is used to calibrate this scenario. A [4 November user report](https://forum.cursor.com/t/introducing-the-x-subscription/174450/696) also mixes token categories without a rigorous API-cost receipt; it is anecdotal, not a staff allowance statement. The 1 November billing incident and subsequent meter reports do not establish verified quota repricing. None supplies a replacement dollar calibration.

Newly reviewed public [unlinked SuperGrok measurements](https://raw.githubusercontent.com/phuryn/experiments/main/subscription-multipliers/07-supergrok-no-x/README.md) report **18.0× ±0.3** on a legacy $30 account, with a midweek-upgrade caveat. A separate [linked X Premium+ account](https://raw.githubusercontent.com/phuryn/experiments/main/subscription-multipliers/01-supergrok/README.md) yields **80× against the combined $70 fee**, rather than 186× against only the $30 SuperGrok component. Neither measures the new X plans, so neither supplies a replacement calibration. The [1 November billing incident](https://status.x.ai/?incident=cursor-com/ps_838fe2a3a154acfa) does not establish an entitlement change.

Legacy subscriptions are closed to new signups, but the [current official policy](https://docs.x.ai/x-subscription/do-i-have-to-switch) permits existing plans to continue; no firm mandatory migration date was found. Cursor staff have said future migration would receive advance notice. This distinction matters when comparing an existing $60 account with a new purchase.

## Bugs mode

Bug Hunt supplies per-bug coverage, aggregate planted and unplanted fix counts, run counts, and source run costs. Match exact model and effort, omit superseded rows, and select the published current mean when available. A configuration is rated only when its per-bug coverage spans every recorded run. Partial fixes and claimed-only bugs receive no credit. **Single-run results are allowed for every model**, including Haiku Low/Medium, but a single run does not establish repeatability.

### 1. Measure each configuration's fix rate per bug

```text
Fix rate = runs that fixed the bug / recorded runs
```

A bug fixed in two of three runs earns two-thirds credit. Single and repeated runs are scored on the same footing, and a configuration is not penalized for having been run more often.

### 2. Weight bugs by how rarely the field fixes them

```text
Field fix rate = mean fix rate across Bug Hunt evidence sets
Bug weight = 1 − field fix rate
```

Every configuration with complete per-bug coverage contributes one evidence set; rows that share the same Bug Hunt result, such as Muse Standard and Contributor, count once. Calibration is not limited to the compared configurations: the page's `calibration-evidence` block holds every other current Bug Hunt result with complete per-bug coverage (superseded rows skipped; the two gpt-oss means lack per-bug data), plus two DeepSeek OpenCode harness-comparison means. This snapshot has **167 evidence sets**, including the three DeepSeek V4.1 Flash 1214 means, Muse Ember 1.1's 9 December runs and the removed GPT-6.2 Astra's means. A bug no configuration fixes is worth up to 1, and a bug every configuration fixes is worth 0. The 19 bugs nobody has fixed, matching Bug Hunt's published survivor count, earn nothing and cost nothing. Calibration is global and independent of search, floors, cost range, penalty strength, and the intelligence basis.

This is an empirical difficulty proxy, not a proven difficulty scale or an official Bug Hunt score. Adding models or updating evidence can change weights and existing ratings, but one new evidence set moves any bug's weight by less than two percentage points.

### 3. Calculate the bug-fix rating

```text
Difficulty credit = sum(fix rate × bug weight)
Miss penalty = strength × sum((1 − fix rate) × field fix rate)
Bug-fix rating = difficulty credit − miss penalty
```

**Miss penalty (×)** defaults to `0`, so the default rating is difficulty-weighted planted fixes. At strength `1`, the difficulty bonus cancels and the rating equals mean planted fixes minus the field's mean planted fixes (30.8). Strengths above `1` increasingly favor easy-bug coverage. Fractional nonnegative values are valid; invalid or overflowing values retain the last valid setting. Every additional fix improves the rating at every strength. Ratings can be negative when penalties apply. Unplanted extras never affect the rating, because they have no withheld answer key.

For a fictional three-bug field with field fix rates `5/6`, `1/3`, and `0`, a configuration that fixes bug 2 in one of two runs earns `1/2 × 2/3 = 1/3` credit. At strength `1`, its penalty is `5/6 + 1/2 × 1/3 = 1`, giving a rating of `−2/3`.

### 4. Estimate subscription cost per planted bug fixed

```text
Subscription $ / bug fixed
  = source run cost × supported token-price conversion factor
    / subscription multiplier / planted fixes (+ extra fixes when counted)
```

Cost counts the source's mean planted fixes by default. **Count extras in cost** adds the source's genuine unplanted fixes to the denominator. Extras are judged by Bug Hunt's blind AI judge without an answer key; Bug Hunt reports zero false-positive fixes, but treats extras as its least reliable column and never adds them to its score. Repeated-run results use the published mean fixes and mean cost: a ratio of means, not a mean of per-run ratios. Costs have no intermediate rounding.

For example, Terra Max's source mean has `40.7` planted fixes, `48` extras, and `$3.88` run cost. At `16.5×`, cost per planted fix is `3.88 / 16.5 / 40.7 ≈ $0.00578`; counting extras gives `3.88 / 16.5 / 88.7 ≈ $0.00265`.

The horizontal rating axis is linear; the vertical cost axis is inverted and logarithmic, so higher points cost less. Bug-floor steps are 5, widening for large penalty strengths while preserving the selected cutoff. Changing the cost range leaves ratings fixed and applies the selected plan multipliers to unit costs.

## Drain Illusion mode

**Drain Illusion** sits beside the default **Tasks per $1** tab and **Cost per bug fix**. It shows why a fast-draining usage meter does not mean a stingy plan: it plots each plan's total weekly benchmark tasks against how many continuous single-thread hours it takes to empty that weekly quota. A dashed 45° diagonal marks the median speed among visible configurations: models below-right drain quickly only because they run fast while delivering huge weekly work, whereas models above-left last a long time only because they run slowly while delivering less work. A secondary **Slopegraph** toggle ranks the same visible configurations side by side by longest-lasting meter (perception) vs. most weekly tasks delivered (reality). The detail pane includes a rank-shift summary and **40h workweek** / **7d nonstop** quota gauges, and the table adds **Min / task**, **Weekly tasks**, and **Perception vs. reality**.

```text
Seconds per task  = aaOutputTokensPerTask / aaOutputSpeed
Weekly allowance  = plan multiplier × plan fee × share × 7 / 30.4375      (API dollars; Fable's share is 0.5)
Weekly tasks      = weekly allowance / benchmarkCost
Drain time (hrs)  = weekly tasks × seconds per task / 3,600
```

- **Speed inputs.** AA's output tokens per task (thinking plus answer) and median output speed on the provider's own API, checked 16 December 2026. They reproduce AA's own `intelligenceIndexTimePerTask`. AA's speed is a rolling median, so it drifts more than scores do.
- **Time to first token is shown but not added.** For reasoning models AA's figure is mostly hidden thinking: Opus 5.5 waits 4.5 s at Low and 330 s at Max. Those thinking tokens are already in the token count, so adding it would count them twice.
- **Generation time only.** Tool runs, prompt processing, queueing, harness overhead and any slower subscription serving are left out, so real tasks take longer and drain times stretch further than shown.
- **Plan choice across tier bands.** Because weekly quota and drain time are total plan values (not divided by fee), **Any price (~$200)** compares each provider's flagship ~$200 tier (highest eligible tier ≤ $200) apples-to-apples so a $20 plan is not compared directly against a $200 plan. Drain Illusion splits the top band into separate `$199–$200` and `$500` bands (`$5`, `$8–$15`, `$19–$30`, `$39–$60`, `$99–$100`, `$199–$200`, `$500`) so ChatGPT Pro $500 is never mixed into $200 plans.
- **Five-hour windows** can delay the day an allowance runs out, but a window allows far more than a week's share, so they do not change the weekly total. The early-reset scenario multiplies ChatGPT's weekly allowance by 7/3.

## Pareto frontier and graph lines

A configuration is dominated when another matching configuration is at least as good on both axes and strictly better on one:

| Mode | Better horizontal value | Better vertical value |
| --- | --- | --- |
| Tasks | Higher selected-basis intelligence | More tasks at the same spend |
| Drain Illusion | More total weekly tasks in plan | Longer single-thread drain time |
| Bugs | Higher bug-fix rating | Lower subscription cost per bug |

Equal values on both axes do not dominate one another. The frontier normally recalculates within active filters. The `pareto` search term instead includes the frontier within the selected cost range (the full dataset under Best) for the active metric and basis before text/floor filtering. The selected floor still limits displayed points and the solid line without recalculating membership; other search terms combine with it using OR. The early-reset scenario still applies. **Upper-right is better in both graphs.** Solid lines join frontier points; dotted lines join visible efforts in effort order (only for the selected model in bugs mode). Lines do not imply intermediate configurations exist.

## Cost and execution assumptions

- First-party harnesses are assumed. Grok Build includes the former Cursor desktop app.
- Most Bug Hunt costs are token-based list-rate estimates. Grok's reconstructed costs are lower bounds, so its subscription cost per bug is also a lower bound, marked **≥**. Verified API bills retain their cost kind.
- Benchmarks and API-equivalent usage are proxies. Context, task success, caps, latency, tools, account availability, and product features also affect value.
- Single runs, run variance, route equivalence, fallback definitions, changing prices, and replication caveats limit interpretation. Read each configuration's notes.
- Inputs are recorded snapshots rather than live feeds. Source run dates and input-check dates have different meanings.

## Sources

- [Community Plus allowance measurements](https://www.reddit.com/r/codex/comments/1xhhrxs/allowance_table_update_for_gpt_competitors_and/) for the provisional Terra and Luna Plus estimates.
- [Artificial Analysis intelligence methodology](https://artificialanalysis.ai/methodology/intelligence-benchmarking) and [Engineering Index](https://artificialanalysis.ai/indexes/engineering); each embedded `aaSource` links the exact configuration used.
- [Bug Hunt Bench](https://bughunt.productcompass.pm/), [source JSON](https://bughunt.productcompass.pm/data/benchmark.json), and [method](https://bughunt.productcompass.pm/method); 14 December source update checked on 16 December 2026. It adds three DeepSeek Harness means to calibration. The 11 December update added GPT-6.3 Astra, Muse Ember 1.1 and GPT-6 Luna's 8 December means (the 4 December update added Neon 1.5.20 reruns, Amazon Ergo and MiniMax M4; the 25 November update added Hydrogen and GPT-6.2).
- [Coding Plan Index Ultra 5x quota measurement](https://subvalue.app/plans/google-ai-ultra-5x/) and its [per-call CSV](https://subvalue.app/data/google-ai-ultra-5x-quota-2026-11-19.csv), measured 19 November and checked 29 November 2026, for the shared $600/week Gemini pool, plus its [Pro measurement](https://subvalue.app/plans/google-ai-pro/) and the [27 November Pro A/B](https://discuss.ai.google.dev/t/205982) after Google merged the Argon bucket.
- [Meta Muse subscriptions](https://dev.meta.ai/docs/muse-code/subscriptions).
- [Kiro pricing](https://kiro.dev/pricing/), [models and multipliers](https://kiro.dev/docs/models/available-models/), [Ergo announcement](https://kiro.dev/blog/ergo/), [measured credit rates](https://github.com/kirodotdev/Kiro/issues/12082) and [Ergo AA evidence](https://artificialanalysis.ai/models/amazon-ergo), checked 5 December 2026.
- [SemiAnalysis 2 December per-plan grid](https://x.com/SemiAnalysis_/status/2128294233232585031) and [methodology](https://newsletter.semianalysis.com/p/anthropic-subscriptions-offer-5x) for Claude, GPT-6.2 and Muse Wonder.
- [Muse multiplier experiment](https://github.com/phuryn/experiments/tree/main/subscription-multipliers/04-muse-code), and author's private Cursor exports for the supplied multiplier assumptions.

The **2 December 2026** multiplier update adopts [SemiAnalysis’s per-plan limit tests](https://x.com/SemiAnalysis_/status/2128294227326926985) for every Claude model, GPT-6.2 Sol and Astra, and Muse Wonder. SemiAnalysis runs the tests itself on its own accounts, so they are first-party measurements, published as the thread's chart; the per-plan [dashboard](https://newsletter.semianalysis.com/p/anthropic-subscriptions-offer-5x) is for paying subscribers. They supersede the [community Opus-derived method](https://github.com/Fei2411/real-api-pricing/blob/main/data/research/claude-haiku55-round1-2026-10-08.json) for Sonnet and Haiku and the 10 November [Theo Ultra estimates](https://x.com/theo/status/2119960608816988596) for Opus and Fable. SemiAnalysis's values assume the full weekly limit is used every week on a typical agentic coding token mix, so they are a ceiling on what a subscriber gets. Their transfer across efforts is a comparison assumption. AA evidence dates and Bug Hunt runs are unchanged.

## Input field map

The dataset is JSON inside `<script id="comparison-data">` in [docs/index.html](docs/index.html). The app does not fetch inputs at runtime.

| App field | Source or derivation | Notes |
| --- | --- | --- |
| `id`, `model`, `short` | Local identifiers and names | IDs remain unique and stable. |
| `provider` | Subscription used for normalization | Grok uses the provisional X Subscription route through Grok Build (formerly Cursor); duplicate subscription scenarios can share benchmark evidence. |
| `country` | Model developer's country | Origin remains the developer's even through another subscription; full names support filtering. |
| `reasoning` | Recorded effort | Default, Low, Medium, High, XHigh, or Max. Default preserves an unnamed AA configuration. Document inferred effort mappings. |
| `intelligence`, `engineering` | Rounded AA General v5.0.2 and Engineering scores | Match version, exact effort, and routing/fallback definition. |
| `aaIndexVersion` | `5.0.2` | Configurations without matching v5.0.2 evidence are excluded. |
| `aaIntelligenceExact`, `aaEngineeringExact` | Unrounded source scores | Provenance; calculations use the rounded active score. |
| `aaTaskCostExact` | Unrounded AA General workload cost | Before any launch-price conversion. |
| `aaOutputSpeed`, `aaTimeToFirstToken`, `aaOutputTokensPerTask` | AA headline output speed (tokens/s), time to first token (s) and General workload output tokens per task | Drain Illusion only, checked 16 December 2026; first token is shown, not used. |
| `taskPriceFactor` | General workload token-price conversion | Provenance; `benchmarkCost` already includes it. Defaults to 1. |
| `benchmarkCost` | Rounded matched General workload cost per task | USD per task, not token price or total index cost; cents except four decimals below one cent. |
| `multiplier` | Recorded baseline assumption above | Apply across reasoning levels; Fable is per allocated subscription dollar. |
| `tasks20` | `20 × round(multiplier / benchmarkCost, 1 decimal)` | Recompute when either input changes. |
| `aaSource`, `sourceDate`, `sourceNote` | Exact AA URL, input-check date, caveats | Preserve route, inferred mapping, pricing, and subscription assumptions. |
| `bugHunt.id` | Selected source `runs[].id` | Preserve exact row identity. |
| `bugHunt.fixed`, `extras` | Source planted and genuine unplanted fixes | May be published means with decimals. Missing extras is not automatically zero. |
| `bugHunt.cost_usd`, `cost_kind` | Raw source cost and type | Preserve bills, list estimates, and lower bounds without silently repricing. |
| `bugHunt.price_factor` | Optional supported token-price conversion | Defaults to 1; separate from task-price conversion. |
| `bugHunt.n_runs`, `date` | Source run count and recorded date | Do not replace run date with input-check date. |
| `bugHunt.coverage_runs`, `bug_hits` | Coverage count and per-bug run hits | Complete coverage must equal `n_runs`; each hit count divided by `n_runs` is that bug's fix rate. |
| `bugHunt.source_effort` | Original effort when mapping is inferred | Preserve the source label and explain the inference. |

## Selecting and validating source rows

1. **Match identity before values.** Match model revision, effort, and route/fallback definition. Do not substitute a nearby model or its family's highest score. For unspecified Bug Hunt effort, the user-directed rule maps to the highest published effort for that exact model; retain and disclose the source effort. An unverified revision stays omitted from bugs mode.
2. **Select current Bug Hunt rows.** Omit nonempty `superseded` rows. Use the published current exact-configuration mean when available, without also counting its component runs or selecting the best run. Resolve differing routes/conditions explicitly.
3. **Keep evidence together.** Fix counts, extras, cost, run count, date, and coverage must come from the same selected row. Retain published precision and historical cost basis.
4. **Validate coverage.** Require complete per-bug coverage, `coverage_runs == n_runs`, and integer hits between zero and `n_runs`. A mean row's `fixed_bugs` list need not be the intersection. For a single run, verify unique `fixed_bugs` IDs match its planted count, then set `coverage_runs = 1` and each hit to `1`; retain its repeatability warning.
5. **Do not guess missing evidence.** No v5.0.2 score means exclusion from this snapshot. Missing coverage, cost, extras, or a matching run prevents a bug result until verified. Validate finite positive costs and multipliers and finite nonnegative fix counts.
6. **Keep bug IDs consistent.** The implementation assumes the source's 105 planted bugs. A changed bug set requires updating the weighting range and checks as well as the data.

## Reproducing a recorded table

1. Use the embedded dataset from the desired Git commit. Live sources can change; private exports are unnecessary if you accept the supplied multipliers.
2. Select General or Engineering and Best or a monthly cost range. Filter to plans in the selected range and resolve each configuration’s best matching multiplier, then recompute tasks per dollar from the already matched rounded `benchmarkCost`. For bugs, calibrate field fix rates globally, sum each configuration's fix-rate-weighted credit, subtract any miss penalty, and divide cost by mean planted fixes (plus extras only when counted).
3. Apply scenario, mode, search, and floor settings. Search is case-insensitive and comma-separated terms use OR across model, effort, subscription, and country. For example, `claude,chatgpt` or `gemini,haiku`; a plan name such as `chatgpt pro $200` values that provider on the named tier; `us` and `usa` exactly alias United States. Empty terms and surrounding spaces are ignored. Query carries across modes and affects tables, graphs, and exports. `pareto` includes the active-basis frontier within the selected cost range while preserving the displayed floor.
4. Recompute filtered Pareto membership unless `pareto` requests frontier membership before text/floor filtering. Default task sorting is descending throughput; default bug sorting is ascending cost. Equal numeric sort values retain dataset order. Best tradeoffs only limits displayed rows afterward.
5. Compare with filtered CSV output at full precision until formatting. Task screen values use up to one decimal and bug costs up to four; CSV task values use one decimal and bug costs six. Display rounding can hide differences used in dominance comparisons.

## Maintaining the comparison

The [daily review guide](checks/DAILY.md) covers source collection, subscription research and publication. Run `python3 checks/daily-sources.py "$(mktemp -d)"` for a read-only benchmark comparison.

1. Collect exact-configuration AA v5.0.2 and Engineering evidence, task-cost price basis, and Bug Hunt dates, superseded status, cost kinds, and complete coverage. Verify allowance assumptions separately from performance evidence.
2. Update embedded data in [docs/index.html](docs/index.html). Its `calibration-evidence` block holds every other current Bug Hunt result with complete per-bug coverage; rebuild it from the source JSON on each Bug Hunt refresh, skipping superseded rows and rows already compared. Update exact provenance, rounded costs/scores, and `tasks20`. Do not apply `taskPriceFactor` twice. Preserve aggregate fixes versus per-bug coverage and run dates versus check dates.
3. Run `node checks/report.mjs`. Preserve method checks for identities, rounding, eligibility, field fix rates, penalty identities, axes, ties, empty sets, and dominance. Independently recalculate snapshot expectations for counts, frontiers, source values, and derived throughput when inputs change.
4. Run `node checks/run-browser.mjs` to execute [checks/browser.js](checks/browser.js) against the page in headless Chrome or Edge (set `CHROME` to override the path). Then preview both metrics and both intelligence bases, defaults, remembered floors, penalty input, the extras toggle, search, configuration details, early-reset scenario, and CSV exports. Calculation checks do not fully test the browser or downloaded source accuracy.

The README records the current method and assumptions; rankings and full per-configuration values live in the app and its exports.
