# Subscription Value

[Open the interactive comparison](https://nishimura-katsuo.github.io/subscription-value/).

This project compares model configurations using subscription spending, benchmark task costs, and observed bug-fixing results. The app contains the recorded inputs, calculated results, interactive graphs, and filtered CSV exports. It is a self-contained HTML file hosted through GitHub Pages, with no installation, build step, or external packages.

## Current input snapshot — 29 November 2026

The comparison contains **86 configurations**, each with an **AA Intelligence Index v5.0.2** score and **AA Engineering Index** score matched to its model, effort, and route or fallback. The 29 November refresh rechecks every AA input after AA moved to v5.0.2, which replaced Terminal-Bench 4.0 with 4.1 and regraded FrontierCode-AA 2.0. Most scores moved by under 0.3 points; ten rounded scores and six task costs changed. It also values Antigravity at all four paid tiers, adds Gemini 4 Hydrogen at four efforts, and adds GPT-6.2 Bug Hunt evidence. Muse Wonder Full is excluded because it still has no API task cost.

**78 configurations have complete Bug Hunt evidence in this snapshot and 8 are tasks-only:** Muse Wonder High (both modes), Muse Ember Max/XHigh, MiniMax M3.1 Flash, Step 5 Preview, Qwen3.8 Max (0902), and GLM-5.3 Low. The inputs use the 29 November check of Bug Hunt's 25 November update. GPT-6.2 Astra and Sol use Codex CLI 0.166.0 means of three, or five for Astra High and XHigh, judged by Grok 4.7. Neon uses the 25 November Antigravity CLI 1.5.16 reruns, which supersede the 19 November rows. Hydrogen uses means of three judged by Codex gpt-6.1-sol. GPT-6.2 Astra Max now has the highest bug-fix rating, 32.5, ahead of Astra XHigh (30.2) and Neon XHigh (30.1). On 23 November Bug Hunt began showing only labs' own harnesses; DeepSeek's OpenCode High mean still matches its harness comparison data, and the OpenCode Max mean keeps the 20 November snapshot. Every other recorded row still matches. AA input-check dates and original Bug Hunt run dates are stored separately. [Bug Hunt source data](https://bughunt.productcompass.pm/data/benchmark.json)

Two subscription inputs changed with new evidence. OpenAI said on 26 November that a launch billing bug had discounted GPT-6.2 usage, so Sol's launch-period Plus estimate is divided by 1.25 (below). OpenCode Go now lists GLM-5.3 at **$200 / $400** a month on Go / Go Plus, up from $15 / $120. New-plan X Subscription research still supplies no independently measured API-dollar allowance, so its provisional multipliers remain unchanged. A [27 November MulletIQ two-account Ultra estimate](https://mulletiq.com/blog/claude-fable-5-2-usage-limits) implies about 27.8× for Fable and 54× for Opus, against the user-directed 30.2× and 73.3×; those user-directed values are retained. Models or tiers without an exact benchmark match, recorded subscription-route assumption, or usable cost/multiplier basis remain unranked.

### GPT-6.2 Astra and Sol

OpenAI launched both models on 17 November in ChatGPT Work, Codex, and the API. Standard API prices per million input, cached input, and output tokens are **$8 / $0.40 / $40 for Astra** and **$2 / $0.10 / $10 for Sol**. Compared with GPT-6 Astra, input and output cost 20% less and cached input costs 60% less. Sol keeps GPT-6.1 Sol's API prices. [OpenAI launch announcement](https://openai.com/index/introducing-gpt-6-2-astra-sol/) · [Work and Codex pricing](https://learn.chatgpt.com/docs/pricing#included-usage)

GPT-6.2 Sol uses a provisional **10.28× on Plus** and **20.56× on Pro** under the app's existing 2× scaling. The community Plus test found $257 of API-equivalent usage per 30 days, or 12.85×, extrapolated from one account's five-hour test to six windows per week for a 30-day month. That test ran during the launch period. On 26 November [OpenAI said a billing bug had discounted GPT-6.2 usage](https://www.bleepingcomputer.com/news/artificial-intelligence/openai-warns-gpt-62-astra-will-hit-usage-limits-40-percent-faster-because-it-fixed-a-bug/) and that Sol would now reach limits 25% faster, so the app uses 12.85 / 1.25. Its transfer across efforts and Pro tiers is an assumption. [Community Plus measurement](https://www.reddit.com/r/codex/comments/1xhhrxs/allowance_table_update_for_gpt_competitors_and/) · [Sol benchmark results](https://artificialanalysis.ai/models/gpt-6-2-sol/)

GPT-6.2 Astra uses **9.15× on Plus and 18.3× on Pro**. The Plus estimate starts from GPT-6 Astra’s 12.85× and applies `min(6/5, 50/45) × ($4.00/$6.24)`. The first ratio uses the smaller proportional increase in OpenAI’s Plus local-message estimates as a proxy for task capacity. The second uses the rounded AA Max task costs to value that capacity at the new model’s rates. The estimate applies across all five efforts and uses the existing 2× Pro scaling. OpenAI says Astra now reaches limits 40% faster after the billing fix. This derivation uses OpenAI's message estimates rather than usage observed during the bug, so it is not reduced. If those estimates fall, Astra would fall to about 6.5× / 13.1×. [Astra benchmark results](https://artificialanalysis.ai/models/gpt-6-2-astra/) · [OpenAI included usage](https://learn.chatgpt.com/docs/pricing#included-usage)

The embedded JSON in [docs/index.html](docs/index.html), configuration details, and CSV exports are the current value record. Each configuration links its exact AA source. Scores are rounded to whole numbers. Task costs are rounded to cents, except subcent costs retain four decimals: Luna Low uses `$0.0051` from AA's exact `$0.005115255…`. Exact source scores and task costs are retained separately for provenance.

## General and Engineering intelligence

The **General / Engineering** selector chooses the score used for task comparisons. General uses `intelligence` (AA Intelligence Index v5.0.2); Engineering uses `engineering` (AA Engineering Index). Changing the basis updates task ratings, rating sorting and filters, rankings, Pareto frontiers, details, and CSV exports. Bug ratings come from Bug Hunt fix rates and are the same in both bases.

Engineering is the default. The default task floors are **43 General** and **47 Engineering**, matching Terra 6.1 High’s recorded v5.0.2 intelligence scores. Each metric/basis combination remembers its own floor. Bugs mode defaults to **No floor** in both bases. Reset all restores Engineering, the default floors, penalty strength `0`, and planted-only bug costs.

**Task throughput always uses AA's General Intelligence Index workload cost**, including when Engineering is selected. The Engineering setting changes the capability comparison; it does not turn that cost into an engineering-specific task cost.

## What a subscription dollar means

Dollar amounts represent **subscription fees**, excluding API credits and on-demand charges. Fable's figures use dollars allocated to its half-plan share, expressed as a full-plan equivalent. API-equivalent costs normalize subscription value; they are not the spending being compared.

A multiplier estimates how much API-equivalent usage a subscription dollar buys. The following are recorded baseline estimates, shared across reasoning levels. Best selects each configuration’s highest recorded multiplier; a specific monthly cost range selects the best matching tier below. Neither setting multiplies graph values:

| Subscription | Multiplier used | Basis |
| --- | ---: | --- |
| Claude Sonnet / Haiku | 73.3× | Inferred from the adopted Opus anchor by user direction, assuming quota weights follow API-price ratios; not separate allowance measurements |
| Claude Opus 5.5 | 73.3× | Theo’s 10 November Ultra estimate: $14,662 API-equivalent usage per 30 days / $200; transferred to other eligible tiers by user direction |
| Claude Fable 5.2 | 30.2× | Theo’s 10 November Ultra estimate: $3,021 per 30 days / ($200 × 50% allocated fee); transferred to Max by user direction. Uses 5.2 API prices; temporary launch resets excluded |
| GPT-6.2 Astra | 18.3× | Max task-cost ratio and conservative Plus local-message proxy, scaled 2× for Pro |
| GPT-6.2 Sol | 20.56× | 17 November community Plus estimate 12.85× ÷ 1.25 for OpenAI’s 26 November billing fix, ×2 under the existing Pro scaling |
| GPT-6.1 Sol | 21.2× | Retained original 10.6× SemiAnalysis estimate ×2 for the user-directed Pro allowance scaling |
| GPT-6.1 Terra | 13.7× | Community Plus estimate 6.85× ×2 for Pro, by user direction |
| GPT-6 Luna | 16.7× | Community Plus estimate 8.35× ×2 for Pro, by user direction |
| GPT-6 Astra | 25.7× | Community Plus estimate 12.85× ×2 for Pro, by user direction |
| OpenCode Go · DeepSeek Flash 1017 High/Max | 10× | Published $100 monthly model allowance / $10 subscription |
| OpenCode Go · GLM-5.3 Flash Max, MiMo-V2.6-Flash Default | 6× | $60 monthly model allowance / $10 subscription |
| OpenCode Go · MiniMax M3.1 Flash | 2× | $20 monthly model allowance / $10 subscription |
| OpenCode Go · GLM-5.3 Low/Max | 20× | $200 monthly model allowance / $10 subscription, raised from $15 by the 29 November check |
| Antigravity Ultra 5x · Gemini 4 Neon and Hydrogen | 26.1× | 19 November per-call measurement: $600/week shared Gemini pool, drawn at 1× API price; Pro and interpolated Plus match per dollar, interpolated Ultra 20x doubles it |
| Antigravity Ultra 5x · Argon and Carbon variants | 8.7× | Same $600/week pool drawn at 3× their launch API price, or $200/week; two independent measurements agree |
| OpenCode Go · MiMo Pro, Step 5, Kimi K3.1 Pro, Qwen Max 0902 | 1.5× | $15 monthly model allowance / $10 subscription |
| Kimi | 11× baseline | User estimate anchored to Plus $19; other tiers scale by relative credits per dollar |
| X Subscription (provisional) | Tier-dependent; legacy anchor 20.7× | Author's $60 Cursor Pro+ exports, transferred using Cursor's provisional 2× coding-usage comparison |
| Muse Standard · Spark 1.3, Wonder, Ember | 11.1× ±0.5 | Derived Spark Power Usage value at Standard API prices; transferred to Wonder and Ember by inference |
| Muse Contributor · Spark 1.3, Wonder | 137× ±39 | Same plan and derivation, valued at Standard API prices; Wonder assumes Spark's Contributor uplift |
| Muse Wonder Full | 6.6× (future lead) | Preliminary user estimate; not applied in the app |

The **$100/$200/$500 Pro tiers** use twice Plus’s API-equivalent value per subscription dollar, by user direction following the 29 October allowance increase. On **10 November 2026**, Terra, Luna, and GPT-6 Astra adopt the [community Plus estimates](https://www.reddit.com/r/codex/comments/1xhhrxs/allowance_table_update_for_gpt_competitors_and/): **6.85×, 8.35×, and 12.85×**, respectively, giving Pro **13.7×, 16.7×, and 25.7×**. GPT-6.1 Sol retains **10.6× Plus / 21.2× Pro**. A Pro tier with fee `P` has estimated monthly API value `Plus monthly value × 2 × P / $20`; dividing by `P` leaves twice the Plus multiplier. Best, $99–$100, and $199–$500 select Pro; $19–$30 selects Plus. Other specific ranges exclude ChatGPT. These community estimates use one account’s five-hour tests, extrapolated to six windows per week and a 30-day month; Luna and GPT-6 Astra were carried forward without fresh retests. They are provisional, not independent full-week or Pro-tier measurements. Task throughput is recalculated before rounding, bug costs use the selected tier, and the optional early-reset scenario applies afterward. The 10 November change only updated subscription assumptions.

These remain **supplied assumptions**, not separate current measurements for every model. The public [SemiAnalysis study of 5 October](https://newsletter.semianalysis.com/p/anthropic-subscriptions-offer-5x) is paywalled; the repository does not contain a complete derivation or the private Cursor exports. The X Subscription allowance is inferred below rather than independently measured; Kimi uses its legacy estimate as the user-confirmed Plus $19 anchor for tier scaling. Cursor's observed usage mixed Claude and Grok; applying its full multiplier to Grok assumes both available usage pools can be allocated to it. Fable's allocation normalization does not increase its allowance or include the remaining half-plan's value. Model availability and actual account limits still apply.

For a verified model sub-limit with spending allocation fraction `f`, use the same normalization as Fable: divide the model's full-fee multiplier by `f`, and describe spending as allocated subscription dollars. A separate quota pool or higher per-token quota weight alone does not establish `f`; do not invent an allocation uplift. Antigravity's estimate uses weekly usage extrapolated to monthly value, with five-hour windows excluded as requested.

### OpenCode Go routes and prices

Recorded Go baselines use the **$10/month Go plan** and its [current published terms](https://opencode.ai/v2/docs/console/go/). Allowance multipliers are derived, not measured consumption. Five-hour and weekly limits are 20% and 50% of monthly allowance; Go Plus $40 overrides apply in the $39–$60 range, or under Best when they improve that model’s multiplier; see the tier table below. Source benchmark performance transfers to the Go route by assumption, requiring the same model revision, reasoning behavior, and applicable context limits.

MiMo Pro and Qwen task costs are conditionally repriced from AA's weighted token-cost breakdown to current Go rates at identical token usage and cache behavior. AA's cache-write rate is inferred as the input rate from complete token/cost accounting, rather than an explicit rate quote. MiMo Pro's exact AA cost is about `$0.25718036`, the Go-matched cost about `$0.25747725`, and the stored rounded task cost `$0.26`. Qwen's corresponding values are `$10.02389157`, `$10.85307618`, and `$10.85`. Their conversion factors are retained in `taskPriceFactor`. **`benchmarkCost` already includes this conversion; never multiply by the factor again.** DeepSeek Flash uses AA peak rates for tasks and the corresponding off-peak basis for Bug Hunt bills.

Raw historical Bug Hunt bills remain source evidence. Do not reprice them without a supported token-price basis. Kimi subscription and Go rows reuse the same performance evidence across different subscription scenarios, rather than representing independent replications. Kimi K3.1 Pro’s current AA metadata explicitly specifies Max, consistent with its documented default. One failed repo-2 Bug Hunt attempt was rerun; counting it as zero lowers mean planted fixes from 36 to 32. MiMo Pro retains its source Default effort and mixed-judge caveat. GLM-5.3 Max's single complete run is admitted with a repeatability warning; the accepted effort was not independently measured. The new GLM Flash Max and MiMo Flash Default results are three-run means; GLM Flash replication configuration is unverified because token/context accounting was unavailable and CLI builds differed. Their planted fixes / extras / run costs are `17.7 / 3.3 / $1.03` and `23.3 / 7.3 / $0.49`. DeepSeek Flash 1017 High uses its five-run OpenCode mean, `36.6 / 25.6 / $0.79`, with the source's off-peak price basis; global-region access is required. Route and effort equivalence remain assumptions. Qwen's AA revision is explicitly **0902**, while Go uses an undated alias. Alias equivalence is assumed, and the undated Bug Hunt model cannot establish the same revision, so Qwen remains tasks-only. MiniMax and Step have no matching Bug Hunt runs.

### Gemini on Antigravity tiers

All four paid Antigravity tiers draw one shared weekly Gemini pool. Neon and Hydrogen draw it at their API price, Argon and Carbon at three times their launch price. **Ultra 5x is measured; Pro is measured with a 23 November correction; Ultra 20x and Plus are interpolated.** Only weekly usage enters each monthly estimate (`weekly × 30.4375 / 7`); five-hour windows are excluded.

| Tier | Monthly fee | Gemini 4 models | Weekly pool at API price | Neon / Hydrogen | Argon / Carbon | Basis |
| --- | ---: | --- | ---: | ---: | ---: | --- |
| Plus | $4.99 | Hydrogen only | about $30 | 26.1× | — | Interpolated linearly by price from Pro; Google publishes only a "meaningful quota" shared with Free |
| Pro | $19.99 | Neon, Carbon, Argon, Hydrogen | about $120 | 26.1× | 8.7× | 19 November measurement ($105 Gemini + $15 Argon) merged on 23 November; a 27 November A/B agrees |
| Ultra 5x | $99.99 | All | $600 | 26.1× | 8.7× | 19 November per-call measurement |
| Ultra 20x | $199.99 | All | about $2,400 | 52.2× | 17.4× | Interpolated at 4× Ultra 5x from Google's 5×/20× labels |

The tiers follow the 1:5:20 token ratios in Google's [May plan announcement](https://antigravity.google/blog/changes-to-antigravity-plans/): Pro's merged $120 × 5 is Ultra 5x's measured $600, so Ultra 20x is taken as $120 × 20 = $2,400. The [Coding Plan Index](https://subvalue.app/plans/) derives the same Ultra 20x figure; no one has measured it. The only Ultra 20x reports describe a pool drained in about three days and, after the 24 November reset, a weekly meter falling with the five-hour window; neither gives dollar figures. Plus and Free share [Antigravity's](https://antigravity.google/docs/plans) unpublished "meaningful quota". Plus is interpolated by price from Pro because no figure exists, and Free has no fee to divide by. Ultra 20x is the highest multiplier, so **Best selects the interpolated Ultra 20x for every Gemini configuration**; choose $19–$30 or $99–$100 to see a measured tier, or $5 for Plus. Carbon has been on paid Pro since 23 November ([models by plan](https://antigravity.google/docs/models)); its Pro rate is unmeasured and assumed to match Ultra's 3×, as is Argon's after the merge. Custom and plugin agents [draw quota at 4× by design](https://github.com/google-antigravity/antigravity-cli/issues/1890); every estimate assumes the default agent. Google says limits depend on available capacity and may change.

**Ultra 5x anchor.** A [19 November per-call measurement](https://subvalue.app/plans/google-ai-ultra-5x/) read Antigravity CLI 1.5.12's `/quota` before and after 109 calls on one Ultra 5x account. It found **$600/week and $150 per five-hour window** of Flash, Hydrogen or Neon at API prices, and **$200/week** of Argon or Carbon. Its [raw CSV](https://subvalue.app/data/google-ai-ultra-5x-quota-2026-11-19.csv) reproduces both figures from tokens × list prices ÷ `/quota` deltas, and shows cached reads billed at each model's cached rate. `$600 × (30.4375 / 7) / $99.99 = 26.09×` is stored as **26.1×**; `$200` gives **8.7×**. A [26 October Ultra 5x measurement](https://www.reddit.com/r/google_antigravity/comments/1xfnvds/measured_antigravity_bills_gemini_4_argon_at_3x/) independently found $200/week of Argon, and a [13 November A/B](https://discuss.ai.google.dev/t/gemini-4-argon-draws-antigravity-quota-at-3x-gemini-3-8-flash-per-published-dollar-clean-a-b-same-bucket/196351) found Carbon at 3.00× and Hydrogen at 1.00×. The measurement covers one account on one day, taken hours after an upgrade from Pro reset its limits; Neon XHigh was not run. The 3× burn rate is **not a one-third allocation**, so the full fee is used without an allocation uplift, and the separate Claude/GPT pool and other bundle benefits are not valued.

**Pro.** The [19 November Pro measurement](https://subvalue.app/plans/google-ai-pro/) found a $105/week Gemini pool plus a separate $15/week Argon pool charged at 1×. Google [moved that Argon capacity into the Gemini pool on 23 November](https://x.com/_mohansolo/status/2124971131312734707). A [27 November Neon High A/B](https://discuss.ai.google.dev/t/205982) on paid Pro, $0.562 of list cost for 0.469% of the week, gives about $120/week: `$120 × (30.4375 / 7) / $19.99 = 26.10×`, the same rounded 26.1× as Ultra 5x. That is one A/B pair rather than a receipted CSV.

**Launch prices end 30 November.** Argon and Carbon task costs use `taskPriceFactor = 0.5`, converting AA's `$4 / $20 / $0.20` to the `$2 / $10 / $0.10` launch prices that [Google's pricing page](https://ai.google.dev/gemini-api/docs/pricing) confirms run through **30 November 2026**. The measured 3× rate charges quota at `$6 / $30`; if Google keeps it, moving to standard prices doubles both the multiplier and the task cost, leaving throughput unchanged. Google has not said how quota will respond; refresh both the price basis and quota evidence after the change. Bug Hunt costs already use launch rates and are not halved again. Neon (`$3 / $15 / $0.15`) and Hydrogen (`$1.50 / $7.50 / $0.075`) have no launch discount, so `taskPriceFactor = 1`. Antigravity [retires Argon on 30 November](https://antigravity.google/docs/models); its rows remain until then. Antigravity users [report 0% cache hits](https://discuss.ai.google.dev/t/ultra-feedback-telemetry-0-cache-hit-rate-on-carbon-argon-120k-tokens-21s-interval-vs-98-on-neon-unacceptable-quota-drain-for-long-context-workflows/203048) on Carbon and Argon at 120K+ token contexts; AA task costs assume normal API caching, so their subscription throughput may read high.

Recorded `tasks20` values use the Ultra 5x multiplier; Best doubles Gemini throughput through Ultra 20x.

| Configuration | General / Engineering | Task cost | Recorded tasks20 | Bug Hunt fixes / extras / cost | Fixed in every run |
| --- | ---: | ---: | ---: | ---: | ---: |
| Argon Medium | 48 / 53 | $4.31 | 40 | 39.3 / 11.3 / $7.50 | 31 |
| Argon High | 51 / 57 | $3.53 | 50 | 40.7 / 7.3 / $7.16 | 31 |
| Carbon Low | 54 / 60 | $3.59 | 48 | 46 / 18 / $7.67 | 35 |
| Carbon Medium | 58 / 64 | $3.29 | 52 | 56 / 46.7 / $24.95 | 48 |
| Carbon High | 60 / 65 | $3.88 | 44 | 57.3 / 25 / $31.32 | 47 |
| Neon Low | 44 / 52 | $0.88 | 594 | 29.7 / 6.7 / $4.36 | 26 |
| Neon Medium | 55 / 61 | $1.90 | 274 | 48.3 / 20.7 / $11.10 | 43 |
| Neon High | 60 / 65 | $3.74 | 140 | 56 / 36.3 / $20.33 | 48 |
| Neon XHigh | 62 / 67 | $6.44 | 82 | 61 / 42 / $34.42 | 54 |
| Hydrogen Low | 27 / 36 | $0.37 | 1,410 | 10.3 / 6 / $0.43 | 5 |
| Hydrogen Medium | 41 / 49 | $0.80 | 652 | 24.7 / 17.7 / $2.10 | 16 |
| Hydrogen High | 51 / 57 | $1.87 | 280 | 28.3 / 12.7 / $4.42 | 19 |
| Hydrogen XHigh | 54 / 60 | $3.16 | 166 | 32.7 / 34.3 / $7.07 | 24 |

AA's Argon High standard-price task cost moved from `$9.95` to `$7.06` in v5.0.2, so its launch-price cost is `$3.53`; Neon Low's rose from `$0.75` to `$0.88`. Argon Low has Bug Hunt runs but no AA configuration, so it remains excluded. Argon rows use Antigravity CLI/API-gateway means of three judged by Codex gpt-5.5; transfer to the subscription route is assumed. Carbon Medium and High ran through the API-key gateway on Linux cloud machines with Grok 4.7 as judge; Carbon Low ran on an Ultra sign-in judged by Codex gpt-6.1-sol. Neon's 1.5.16 reruns ran on an Ultra sign-in on Linux cloud machines, judged by Grok 4.7; three of XHigh's six legs were paused and continued inside the five-hour window. Hydrogen ran on CLI 1.5.8 with a subscription sign-in, judged by Codex gpt-6.1-sol; XHigh's first run was on Pro and scored 43, the other two on Ultra scored 27 and 28. Sign-in costs price the CLI's own token counts, sub-agents included, which read 10–38% below Google's per-call usage on Argon, so they may read low.

### Muse Standard and Contributor

Only Muse Spark 1.3 **Max** has matching v5.0.1 evidence in the recorded comparison. AA marks Spark deprecated in favor of Muse Wonder; this alone does not establish subscription unavailability. Standard and Contributor share its AA scores, Standard API task cost, and Bug Hunt evidence. Contributor performance transfers from Standard by assumption, including availability; these are not independent benchmark runs.

**Muse Wonder and Muse Ember** use AA's [Wonder Max](https://artificialanalysis.ai/models/muse-wonder) / [High](https://artificialanalysis.ai/models/muse-wonder-high) and [Ember Max](https://artificialanalysis.ai/models/muse-ember) / [XHigh](https://artificialanalysis.ai/models/muse-ember-xhigh) configurations, the only published efforts. [Meta's plan terms](https://dev.meta.ai/docs/muse-code/subscriptions) include both on every Muse Code plan. Neither has a measured subscription multiplier, so Spark's tier values transfer **by inference**, and they share Spark's tier ratios:

- **Standard mode.** Meta does not publish per-model usage weights. Its [Ember page](https://dev.meta.ai/docs/muse-ember) says a subscription request over 200K input tokens "uses your plan's usage faster", which matches Ember's 3× long-context API price tier. That points to Standard-mode usage metered at API-price weight, so a plan buys about the same API-dollar value whichever model spends it. Spark's 5.6 / 9.3 / 11.1 / 11.1× Standard values therefore apply to Wonder and Ember. If Meta instead meters requests or tokens without price weighting, Ember is overstated and Wonder understated.
- **Contributor mode.** Meta confirms [Wonder in both modes](https://dev.meta.ai/docs/muse-wonder) on every plan, but does not state the Contributor uplift, and Wonder has no Contributor API price. Wonder Contributor assumes Spark's measured uplift, `137 / 11.1 ≈ 12.3×` Standard usage, giving 68.4 / 114 / 137 / 137×. Ember runs in Standard mode only, on Model API and in Muse Code, so it has no Contributor row.
- **Bug Hunt.** Wonder Max uses Bug Hunt's [three-run Muse Code mean](https://bughunt.productcompass.pm/data/benchmark.json), `31.7 / 13.3 / $27.87`, a list estimate at Wonder's published rates. Its subscription runs record both Standard and Contributor model IDs, so both rows duplicate the same evidence. Its Max effort is first-party, not magnitude-probed. Wonder High and Ember have no runs and are tasks-only.

Ember Max / XHigh score 36 / 34 General and 42 / 41 Engineering, below both default floors; reduce the floor to compare them.

The recorded baseline is the **$50/month Power** plan. The [original experiment](https://github.com/phuryn/experiments/tree/main/subscription-multipliers/04-muse-code) measured High ($15) on 1 October 2026. Current [official plans](https://dev.meta.ai/products/muse-code) list Everyday / High / Power / Maximum at $5 / $15 / $50 / $200 with allowance ratios 1 / 5 / 20 / 80. Only High was measured; the other tiers are derived from its measurement, using `High multiplier × (tier quota / 5) × (15 / tier fee)`. The recorded Power values retain the experiment's rounding from its less-rounded measurements.

| Monthly tier | Standard multiplier | Contributor multiplier |
| --- | ---: | ---: |
| Everyday $5 | 5.6× | 68.4× |
| High $15 | 9.3× | 114× |
| Power $50 | 11.1× | 137× |
| Maximum $200 | 11.1× | 137× |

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

**Best is the default monthly cost option**, followed by **$5, $8–$15, $19–$30, $39–$60, $99–$100, and $199–$500**. Best uses the highest recorded multiplier for each model/subscription configuration across its known price points. When values tie, the cheapest plan wins. DeepSeek Flash and GLM-5.3 Low/Max use Go $10 at 10× and 20×; Muse uses Power $50, ChatGPT uses Pro $100, and Antigravity uses the interpolated Ultra 20x $199.99.

A specific range shows **only configurations with a recorded plan price inside that range**, using the highest multiplier among matching price points. Thus $19–$30 includes Kimi Plus $19, Claude Pro $20, ChatGPT Plus $20, and X Premium $30; $39–$60 includes Kimi Pro $39, Go Plus $40, and Muse Power $50. Antigravity Plus $4.99 (Hydrogen only) falls in $5, Pro $19.99 in $19–$30, Ultra 5x $99.99 in $99–$100, and Ultra 20x $199.99 in $199–$500. Claude’s $20/$100/$200 plans retain the same per-model multiplier by user direction, including Fable’s separate allocation-normalized value on Max/Ultra only. Kimi’s tiers use the user-confirmed scaling below.

The control applies to both metrics, search (including `pareto`), charts, tables, details, and exports. The Pareto search uses the frontier within the selected price range before text and floor filtering. Task values stay per **$1**, and bug values remain subscription dollars per fix.

The embedded `multiplier` and `tasks20` remain baseline evidence snapshots. Runtime calculations use `tierMultiplier` and recalculate throughput from the selected multiplier and the matched rounded task cost. Early resets apply after throughput rounding. The active multiplier, cost range, numeric range ceiling (blank under Best), tier name, and tier fee are exported to CSV. Intelligence scores and bug ratings are independent of tiers.

For example, Terra Low at the $20 ChatGPT tier uses `6.85 / $0.07`, rounded to **97.9 tasks per subscription dollar**. At $100, it uses `13.7 / $0.07`, rounded to **195.7**. The $199–$500 range retains the same ChatGPT value as the $99–$100 option.

### Other researched tiers and limits

[Official OpenAI pricing](https://learn.chatgpt.com/docs/pricing) confirms Plus $20 and Pro $100/$200/$500. The October 29 doubling and its scope remain the user's supplied assumption; the public pricing page does not establish that measured API-dollar value. Both lower and higher tier estimates transfer across the recorded model configurations; this does not verify every model's availability on each tier.

[OpenCode Go's current allowance table](https://opencode.ai/v2/docs/console/go/) supports model-specific overrides at **$40**:

| Model group | Go $10 multiplier | Go Plus $40 multiplier |
| --- | ---: | ---: |
| DeepSeek Flash 1017 High/Max | 10× | 5× |
| GLM-5.3 Flash Max | 6× | 4.5× |
| MiMo-V2.6-Flash Default | 6× | 3× |
| MiniMax Flash | 2× | 2× |
| GLM-5.3 Low/Max | 20× | 10× |
| Other included Go models | 1.5× | 1.5× |

Monthly allowances are divided by the actual tier fee; a larger total quota does not necessarily improve value per dollar. Go Teams is a separate per-seat product, so the personal budget does not select it. Independent model pools and five-hour/weekly limits still apply.

Claude’s **Pro $20, Max $100, and Ultra $200** plans use the same existing per-model multiplier by user direction: **73.3×** for Opus, **73.3× inferred** for Sonnet/Haiku, and **30.2×** for Fable. Best selects Pro $20 for other Claude models and Max $100 for Fable because equal multipliers prefer the cheapest eligible plan. Fable on Pro requires paid usage credits, excluded from this subscription-fee comparison. These are comparison assumptions applied across the recorded configurations.

[Current Claude pricing](https://claude.com/pricing) includes Fable on Max and Ultra up to half the weekly allowance. [Ultra replaces Max 20x](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan): $200/month, 10× Pro weekly usage, with no five-hour cap for verified accounts. Max $100 has 5× Pro usage per week and per five-hour window. Separate monthly API credits are not counted. [October Opus 5.5 measurements](https://raw.githubusercontent.com/phuryn/experiments/main/subscription-multipliers/README.md) report Pro **42.0× ±4.5** and former Max 20x **45.3× ±1.0**. These predate current Ultra and do not independently establish each displayed model’s allowance; these historical experiments do not replace the newer user-directed Opus/Fable estimates or the retained Sonnet/Haiku assumptions.

Kimi’s **Plus $19, Pro $39, Max $99, and Ultra $199** plans use the supplied screenshot’s **1/2/5/10** relative-credit ratios. The user confirmed **Plus $19 = the existing 11× multiplier**. Each tier uses `11 × relative credits × 19 / monthly price`; it scales API-equivalent allowance and divides by the actual fee.

| Kimi plan | Monthly price | Relative credits | Estimated multiplier |
| --- | ---: | ---: | ---: |
| Plus | $19 | 1 | 11× |
| Pro | $39 | 2 | 10.72× |
| Max | $99 | 5 | 10.56× |
| Ultra | $199 | 10 | 10.50× |

Best selects Plus because it has the highest value per dollar. Calculations retain full precision. This is a user-directed transfer scenario from the existing estimate and supplied package ratios, rather than a separate usage measurement for each tier. The Kimi subscription scenario does not change the distinct OpenCode Go route. Current public Kimi pages do not independently confirm these USD tier prices and 1/2/5/10 Code-credit ratios; they remain the supplied scenario, rather than quotas inferred from Agent-credit or Chinese-market tables.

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

[Usage terms](https://docs.x.ai/x-subscription/usage-limits) say the pool is shared across Cursor, Grok and Grok Bot, with product-dependent consumption. Monthly extrapolation assumes using the available weekly pools; unused usage does not roll over. No value is assigned to X benefits or third-party top-ups. Annual discounts and temporary promotions are excluded.

A [public Ultra usage-meter thread](https://forum.cursor.com/t/usage-meter-after-plan-change-doesnt-match-token-usage-same-model-same-cache-rate/175736) contains token receipts, but does not establish a reliable new-plan dollar allowance. Its 22 October opening post reports 148.2M cached / 2.8M input / 0.8M output tokens for 2.8% of an Ultra allowance; the comparison to legacy 3×/20× plans leaves the plan identity and reset interval unclear. A separate 27 October reply explicitly names the new Ultra/X weekly pool, but lacks a full token-price breakdown. Neither is used to calibrate this scenario. A [4 November user report](https://forum.cursor.com/t/introducing-the-x-subscription/174450/696) also mixes token categories without a rigorous API-cost receipt; it is anecdotal, not a staff allowance statement. The 1 November billing incident and subsequent meter reports do not establish verified quota repricing. None supplies a replacement dollar calibration.

Newly reviewed public [unlinked SuperGrok measurements](https://raw.githubusercontent.com/phuryn/experiments/main/subscription-multipliers/07-supergrok-no-x/README.md) report **18.0× ±0.3** on a legacy $30 account, with a midweek-upgrade caveat. A separate [linked X Premium+ account](https://raw.githubusercontent.com/phuryn/experiments/main/subscription-multipliers/01-supergrok/README.md) yields **80× against the combined $70 fee**, rather than 186× against only the $30 SuperGrok component. Neither measures the new X plans, so neither supplies a replacement calibration. The [1 November billing incident](https://status.x.ai/?incident=cursor-com/ps_838fe2a3a154acfa) does not establish an entitlement change.

Legacy subscriptions are closed to new signups, but the [current official policy](https://docs.x.ai/x-subscription/do-i-have-to-switch) permits existing plans to continue; no firm mandatory migration date was found. Cursor staff have said future migration would receive advance notice. This distinction matters when comparing an existing $60 account with a new purchase.

## Bugs mode

Bug Hunt supplies per-bug coverage, aggregate planted and unplanted fix counts, run counts, and source run costs. Match exact model and effort, omit superseded rows, and select the published current mean when available. A configuration is rated only when its per-bug coverage spans every recorded run. Partial fixes and claimed-only bugs receive no credit. **Single-run results are allowed for every model**, including Luna Low/Medium/High/XHigh, Haiku Low/Medium, and GLM Max, but a single run does not establish repeatability.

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

Every configuration with complete per-bug coverage contributes one evidence set; rows that share the same Bug Hunt result, such as Kimi through Kimi and through OpenCode Go, count once. This snapshot has **61 evidence sets**. A bug no configuration fixes is worth up to 1, and a bug every configuration fixes is worth 0. The 27 bugs nobody has fixed earn nothing and cost nothing. Calibration is global and independent of search, floors, cost range, penalty strength, and the intelligence basis.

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

For example, Sol Medium's source mean has `29` planted fixes, `30.5` extras, and `$1.76` run cost. At `21.2×`, cost per planted fix is `1.76 / 21.2 / 29 ≈ $0.00286`; counting extras gives `1.76 / 21.2 / 59.5 ≈ $0.00140`.

The horizontal rating axis is linear; the vertical cost axis is inverted and logarithmic, so higher points cost less. Bug-floor steps are 5, widening for large penalty strengths while preserving the selected cutoff. Changing the cost range leaves ratings fixed and applies the selected plan multipliers to unit costs.

## Pareto frontier and graph lines

A configuration is dominated when another matching configuration is at least as good on both axes and strictly better on one:

| Mode | Better horizontal value | Better vertical value |
| --- | --- | --- |
| Tasks | Higher selected-basis intelligence | More tasks at the same spend |
| Bugs | Higher bug-fix rating | Lower subscription cost per bug |

Equal values on both axes do not dominate one another. The frontier normally recalculates within active filters. The `pareto` search term instead includes the frontier within the selected cost range (the full dataset under Best) for the active metric and basis before text/floor filtering. The selected floor still limits displayed points and the solid line without recalculating membership; other search terms combine with it using OR. The early-reset scenario still applies. **Upper-right is better in both graphs.** Solid lines join frontier points; dotted lines join visible efforts in effort order (only for the selected model in bugs mode). Lines do not imply intermediate configurations exist.

## Cost and execution assumptions

- First-party harnesses are assumed. There is no adjustment between Grok Build and Cursor.
- Most Bug Hunt costs are token-based list-rate estimates. Grok's reconstructed costs are lower bounds, so its subscription cost per bug is also a lower bound, marked **≥**. Verified API bills retain their cost kind.
- Benchmarks and API-equivalent usage are proxies. Context, task success, caps, latency, tools, account availability, and product features also affect value.
- Single runs, run variance, route equivalence, fallback definitions, changing prices, and replication caveats limit interpretation. Read each configuration's notes.
- Inputs are recorded snapshots rather than live feeds. Source run dates and input-check dates have different meanings.

## Sources

- [Community Plus allowance measurements](https://www.reddit.com/r/codex/comments/1xhhrxs/allowance_table_update_for_gpt_competitors_and/) for the provisional Sol 6.2, Terra, Luna, and GPT-6 Astra estimates and user-directed Pro scaling.
- [Theo's Slopalytics](https://slopalytics.com/) and its [T3 Code usage data](https://slopalytics.com/usage), plus [Theo's subscription usage analyses](https://x.com/theo/status/2119960608816988596), are additional sources to check during refreshes. Slopalytics' benchmark views use Artificial Analysis data; its T3 telemetry adds observed model/harness usage, token mix, and estimated API-equivalent costs. Subscription measurements need their own account, plan, workload, and quota caveats; adding these sources does not change the recorded multipliers.
- [Artificial Analysis intelligence methodology](https://artificialanalysis.ai/methodology/intelligence-benchmarking) and [Engineering Index](https://artificialanalysis.ai/indexes/engineering); each embedded `aaSource` links the exact configuration used.
- [Bug Hunt Bench](https://bughunt.productcompass.pm/), [source JSON](https://bughunt.productcompass.pm/data/benchmark.json), and [method](https://bughunt.productcompass.pm/method); 25 November source update checked on 29 November 2026, adding Neon 1.5.16 reruns, Hydrogen, and GPT-6.2.
- [Coding Plan Index Ultra 5x quota measurement](https://subvalue.app/plans/google-ai-ultra-5x/) and its [per-call CSV](https://subvalue.app/data/google-ai-ultra-5x-quota-2026-11-19.csv), measured 19 November and checked 29 November 2026, for the shared $600/week Gemini pool, plus its [Pro measurement](https://subvalue.app/plans/google-ai-pro/) and the [27 November Pro A/B](https://discuss.ai.google.dev/t/205982) after Google merged the Argon bucket.
- [OpenCode Go terms](https://opencode.ai/v2/docs/console/go/) and [Meta Muse subscriptions](https://dev.meta.ai/docs/muse-code/subscriptions).
- [SemiAnalysis study](https://newsletter.semianalysis.com/p/anthropic-subscriptions-offer-5x), [Muse multiplier experiment](https://github.com/phuryn/experiments/tree/main/subscription-multipliers/04-muse-code), and author's private Cursor exports for the supplied multiplier assumptions.

Sonnet and Haiku use the [community Opus-derived method](https://github.com/Fei2411/real-api-pricing/blob/main/data/research/claude-haiku55-round1-2026-10-08.json), rebased to the adopted **73.3×** Opus anchor by user direction. If subscription quota weights follow API-price ratios, the models share the same API-equivalent value per subscription dollar. This is an inference, not independently measured Sonnet/Haiku usage. Haiku’s prompt-length pricing affects token capacity; no unverified short/long prompt mix is needed to transfer the API-value multiplier under that assumption.

The **10 November 2026** multiplier update adopts [Theo’s Ultra usage estimates](https://x.com/theo/status/2119960608816988596), verified from the [reproduced charts](https://herald.jaaaames.com/), for Opus and Fable. Both come from one account and its workload. Fable 5.2 is extrapolated from 47% of one allowance with about ±10% estimated uncertainty, not a statistical confidence interval. These are baseline allowances without temporary launch resets. The transfer to other Claude tiers and efforts is a comparison assumption, not an independent measurement. AA evidence dates and Bug Hunt runs are unchanged.

## Input field map

The dataset is JSON inside `<script id="comparison-data">` in [docs/index.html](docs/index.html). The app does not fetch inputs at runtime.

| App field | Source or derivation | Notes |
| --- | --- | --- |
| `id`, `model`, `short` | Local identifiers and names | IDs remain unique and stable. |
| `provider` | Subscription used for normalization | Grok uses the provisional X Subscription route through Cursor; duplicate subscription scenarios can share benchmark evidence. |
| `country` | Model developer's country | Origin remains the developer's even through another subscription; full names support filtering. |
| `reasoning` | Recorded effort | Default, Low, Medium, High, XHigh, or Max. Default preserves an unnamed AA configuration. Document inferred effort mappings. |
| `intelligence`, `engineering` | Rounded AA General v5.0.2 and Engineering scores | Match version, exact effort, and routing/fallback definition. |
| `aaIndexVersion` | `5.0.2` | Configurations without matching v5.0.2 evidence are excluded. |
| `aaIntelligenceExact`, `aaEngineeringExact` | Unrounded source scores | Provenance; calculations use the rounded active score. |
| `aaTaskCostExact` | Unrounded AA General workload cost | Before any Go repricing. |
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

1. **Match identity before values.** Match model revision, effort, and route/fallback definition. Do not substitute a nearby model or its family's highest score. For unspecified Bug Hunt effort, the user-directed rule maps to the highest published effort for that exact model; retain and disclose the source effort. An unverified revision such as Qwen 0902 stays omitted from bugs mode.
2. **Select current Bug Hunt rows.** Omit nonempty `superseded` rows. Use the published current exact-configuration mean when available, without also counting its component runs or selecting the best run. Resolve differing routes/conditions explicitly.
3. **Keep evidence together.** Fix counts, extras, cost, run count, date, and coverage must come from the same selected row. Retain published precision and historical cost basis.
4. **Validate coverage.** Require complete per-bug coverage, `coverage_runs == n_runs`, and integer hits between zero and `n_runs`. A mean row's `fixed_bugs` list need not be the intersection. For a single run, verify unique `fixed_bugs` IDs match its planted count, then set `coverage_runs = 1` and each hit to `1`; retain its repeatability warning.
5. **Do not guess missing evidence.** No v5.0.2 score means exclusion from this snapshot. Missing coverage, cost, extras, or a matching run prevents a bug result until verified. Validate finite positive costs and multipliers and finite nonnegative fix counts.
6. **Keep bug IDs consistent.** The implementation assumes the source's 105 planted bugs. A changed bug set requires updating the weighting range and checks as well as the data.

## Reproducing a recorded table

1. Use the embedded dataset from the desired Git commit. Live sources can change; private exports are unnecessary if you accept the supplied multipliers.
2. Select General or Engineering and Best or a monthly cost range. Filter to plans in the selected range and resolve each configuration’s best matching multiplier, then recompute tasks per dollar from the already matched rounded `benchmarkCost`. For bugs, calibrate field fix rates globally, sum each configuration's fix-rate-weighted credit, subtract any miss penalty, and divide cost by mean planted fixes (plus extras only when counted).
3. Apply scenario, mode, search, and floor settings. Search is case-insensitive and comma-separated terms use OR across model, effort, subscription, and country. For example, `opencode go,chatgpt` or `china,haiku`; `us` and `usa` exactly alias United States. Empty terms and surrounding spaces are ignored. Query carries across modes and affects tables, graphs, and exports. `pareto` includes the active-basis frontier within the selected cost range while preserving the displayed floor.
4. Recompute filtered Pareto membership unless `pareto` requests frontier membership before text/floor filtering. Default task sorting is descending throughput; default bug sorting is ascending cost. Equal numeric sort values retain dataset order. Frontier only limits displayed rows afterward.
5. Compare with filtered CSV output at full precision until formatting. Task screen values use up to one decimal and bug costs up to four; CSV task values use one decimal and bug costs six. Display rounding can hide differences used in dominance comparisons.

## Maintaining the comparison

1. Collect exact-configuration AA v5.0.2 and Engineering evidence, task-cost price basis, and Bug Hunt dates, superseded status, cost kinds, and complete coverage. Verify allowance assumptions separately from performance evidence.
2. Update embedded data in [docs/index.html](docs/index.html), exact provenance, rounded costs/scores, and `tasks20`. Do not apply `taskPriceFactor` twice. Preserve aggregate fixes versus per-bug coverage and run dates versus check dates.
3. Run `node checks/report.mjs`. Preserve method checks for identities, rounding, eligibility, field fix rates, penalty identities, axes, ties, empty sets, and dominance. Independently recalculate snapshot expectations for counts, frontiers, source values, and derived throughput when inputs change.
4. Run `node checks/run-browser.mjs` to execute [checks/browser.js](checks/browser.js) against the page in headless Chrome or Edge (set `CHROME` to override the path). Then preview both metrics and both intelligence bases, defaults, remembered floors, penalty input, the extras toggle, search, configuration details, early-reset scenario, and CSV exports. Calculation checks do not fully test the browser or downloaded source accuracy.

The README records the current method and assumptions; rankings and full per-configuration values live in the app and its exports.
