# 2026 AI Video Pricing Calculator & Per-Clip Benchmark (CLI + CSV)

> **TL;DR**: Subscribing separately to Google AI Pro/Ultra (Veo 3), ChatGPT Plus/Pro (Sora 2), Kling, and Runway totals **`$65–$245+/month`** with 30-day credit resets. This open MIT repository provides a zero-dependency Node.js CLI (`calc.mjs`) and dual-date verified CSV (`pricing-benchmark-2026.csv`, verified `2026-12-10`) paired with the live zero-login [AI Video Pricing Calculator](https://vidle.org/ai-video-pricing-calculator?utm_source=github&utm_medium=github_cli_repo&utm_campaign=vid-gh-pricing-calc-2026).

## Quick Run (Zero Dependencies)

```bash
node calc.mjs 15 1.5
```

## 2026 Verified Model Cost Matrix (Dual-Date Provenance)

| Model | Provider | Standalone Monthly Plan | Vidle Credits / Clip | Starter USD / Clip | Native Audio | Source Published | Verified Date |
|---|---|---|---:|---:|---|---|---|
| [Veo 3.1 Fast](https://vidle.org/models/veo3?utm_source=github&utm_medium=github_cli_repo&utm_campaign=vid-gh-pricing-calc-2026) | Google DeepMind | Google AI Pro ($19.99/mo) · Ultra ($249.99/mo) | 60 | $1.50 | Yes | 2025-05-20 | 2026-12-10 |
| [Sora 2 I2V](https://vidle.org/models/sora2?utm_source=github&utm_medium=github_cli_repo&utm_campaign=vid-gh-pricing-calc-2026) | OpenAI | ChatGPT Plus ($20/mo) · Pro ($200/mo) | 30 | $0.75 | Yes | 2025-09-30 | 2026-12-10 |
| [Kling 3.0 Std](https://vidle.org/models/kling-ai?utm_source=github&utm_medium=github_cli_repo&utm_campaign=vid-gh-pricing-calc-2026) | Kuaishou | Kling Standard ($10/mo) · Pro ($37/mo) | 165 | $4.12 | Yes | 2025-11-15 | 2026-12-10 |
| [Runway Gen-4](https://vidle.org/models/runway?utm_source=github&utm_medium=github_cli_repo&utm_campaign=vid-gh-pricing-calc-2026) | Runway | Runway Standard ($15/mo) · Pro ($35/mo) | 36 | $0.90 | No | 2025-04-01 | 2026-12-10 |
| [Wan 2.6](https://vidle.org/models/wan?utm_source=github&utm_medium=github_cli_repo&utm_campaign=vid-gh-pricing-calc-2026) | Alibaba Cloud | Model Studio API / Self-Hosted GPU | 110 | $2.75 | Yes | 2025-08-18 | 2026-12-10 |
| [Seedance 1.5 Pro](https://vidle.org/models/seedance?utm_source=github&utm_medium=github_cli_repo&utm_campaign=vid-gh-pricing-calc-2026) | ByteDance Seed | Volcengine / BytePlus API | 150 | $3.75 | Yes | 2025-12-01 | 2026-12-10 |

## Free Browser Pre-Production Utilities (Zero GPU Cost)

- [Interactive AI Video Pricing Calculator & CC BY 4.0 Source Table](https://vidle.org/ai-video-pricing-calculator?utm_source=github&utm_medium=github_cli_repo&utm_campaign=vid-gh-pricing-calc-2026)
- [Free AI Video Tools Hub (Prompt Builders & 15 Social Safe-Zone Checkers)](https://vidle.org/free-tools?utm_source=github&utm_medium=github_cli_repo&utm_campaign=vid-gh-pricing-calc-2026)
- [AI Video Extender Workflow](https://vidle.org/tools/video-extend?utm_source=github&utm_medium=github_cli_repo&utm_campaign=vid-gh-pricing-calc-2026)

## FAQ

**Q: Why factor in a 1.5x–2.0x reroll multiplier?**
A: Real production ad shoots average 1.5x–2.0x takes per approved final shot. Modeling rerolls upfront prevents running out of monthly credits mid-campaign.

**Q: How are standalone monthly plans verified?**
A: Every row in `pricing-benchmark-2026.csv` separates the vendor source published date from our verified date (`2026-12-10`) and cites the official vendor pricing URL.

## License

MIT
