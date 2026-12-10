#!/usr/bin/env node
// Zero-dependency 2026 AI Video Pricing Calculator CLI (MIT)
// Full web calculator + dual-date vendor source table:
// https://vidle.org/ai-video-pricing-calculator?utm_source=github&utm_medium=github_cli_repo&utm_campaign=vid-gh-pricing-calc-2026
const MODELS = {
  "sora2-i2v": { name: "Sora 2 I2V (10-15s + Audio)", credits: 30 },
  "runway-gen4": { name: "Runway Gen-4 (720p/1080p)", credits: 36 },
  "veo3-fast": { name: "Veo 3.1 Fast (8s + Native Audio)", credits: 60 },
  "wan-26": { name: "Wan 2.6 (1080p + Audio)", credits: 110 },
  "seedance-15": { name: "Seedance 1.5 Pro (1080p + 8-Lang Audio)", credits: 150 },
  "kling-30-std": { name: "Kling 3.0 Standard (1080p + SFX)", credits: 165 },
};
const clips = Number(process.argv[2] || 10);
const reroll = Number(process.argv[3] || 1.5);
const usdPerCredit = 14.99 / 600;
console.log(`2026 AI Video Pricing Estimate (clips=${clips}, reroll=${reroll}x, verified 2026-12-10):`);
for (const [id, m] of Object.entries(MODELS)) {
  const takes = Math.ceil(clips * reroll);
  const credits = takes * m.credits;
  console.log(`- ${m.name}: ${credits} credits (~$${(credits * usdPerCredit).toFixed(2)} at $14.99 Starter rate)`);
}
