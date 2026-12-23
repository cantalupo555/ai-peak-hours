# AI Peak Hours

Firefox extension that shows and tells you when your AI subscriptions are in peak hours, in your own time zone.

- The toolbar icon is red when any platform you follow is in peak hours, and green when none is.
- The popup shows each platform's state and the time left until it changes.
- Desktop notifications arrive 15 minutes before a peak, when it starts and when it ends. Each one can be turned off.
- You can add other platforms with their own hours, days and time zone.
- Available in English, Portuguese, Italian and Spanish.

The extension makes no network requests and collects no data.

## Built-in schedules

Hours are UTC, Monday to Friday. Checked on 2026-12-23.

| Platform | Models | Peak hours (UTC) | Chinese holidays |
|---|---|---|---|
| [DeepSeek API](https://api-docs.deepseek.com/quick_start/pricing) | V4.1 Flash, V4 Pro | 01:00-04:00, 06:00-10:00 | Off-peak |
| [OpenCode Go](https://opencode.ai/console/go#pricing) | DeepSeek models | 01:00-04:00, 06:00-10:00 | Not mentioned, treated as peak |
| [Alibaba Token Plan](https://www.alibabacloud.com/help/en/model-studio/token-plan-personal-overview) | DeepSeek models | 01:00-04:00, 06:00-10:00 | Off-peak |
| [MiniMax M Plan](https://platform.minimax.io/docs/m-plan/off-peak-offer) | DeepSeek V4.1 Flash | 01:00-04:00, 06:00-10:00 | Off-peak |
| [GLM Coding Plan](https://docs.z.ai/devpack/overview) | GLM models | 06:00-10:00 | Not mentioned, treated as peak |

The daily discounts for MiniMax's own models and for Qwen on Alibaba are included but turned off by default.

## Install for development

Requires Firefox 142 or later.

1. Open `about:debugging#/runtime/this-firefox`.
2. Choose **Load Temporary Add-on** and select `manifest.json`.

Firefox removes temporary add-ons when it closes.

## Tests

```bash
node --test tests/
npx web-ext lint --ignore-files 'tests/**'
```

## Maintenance

Schedules and Chinese public holidays live in `providers.js`. The holiday list covers 2027 and must be updated every year, once the Chinese government publishes the next calendar (usually in November).
