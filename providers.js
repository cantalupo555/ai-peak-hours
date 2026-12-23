// Peak windows in the provider's own time zone. Days: 0 = Sunday ... 6 = Saturday.
// "China" is UTC+8 all year, so 09:00-12:00 and 14:00-18:00 are 01:00-04:00 and 06:00-10:00 UTC.
const CHINA = "Asia/Shanghai";
const WEEKDAYS = [1, 2, 3, 4, 5];
const EVERY_DAY = [0, 1, 2, 3, 4, 5, 6];
const DEEPSEEK = { tz: CHINA, days: WEEKDAYS, windows: [["09:00", "12:00"], ["14:00", "18:00"]] };

export const PROVIDERS = [
  {
    id: "deepseek", name: "DeepSeek API", models: ["V4.1 Flash", "V4 Pro"],
    noteKey: "notePrice", ...DEEPSEEK, holidays: true, enabled: true,
    source: "https://api-docs.deepseek.com/quick_start/pricing", checked: "2026-12-23",
  },
  {
    // The pricing table says only "Weekdays", so Chinese holidays are treated as normal days.
    id: "opencode-go", name: "OpenCode Go", models: ["DeepSeek V4.1 Flash", "Flash Fast", "V4 Pro"],
    noteKey: "noteLimit", ...DEEPSEEK, holidays: false, enabled: true,
    source: "https://opencode.ai/console/go#pricing", checked: "2026-12-23",
  },
  {
    id: "alibaba-deepseek", name: "Alibaba Token Plan", models: ["DeepSeek V4.1 Flash", "V4 Flash 0731", "V4 Pro 0813"],
    noteKey: "noteCreditsPromo", ...DEEPSEEK, holidays: true, enabled: true,
    source: "https://www.alibabacloud.com/help/en/model-studio/token-plan-personal-overview", checked: "2026-12-23",
  },
  {
    id: "minimax-deepseek", name: "MiniMax M Plan", models: ["DeepSeek V4.1 Flash"],
    noteKey: "noteQuota", ...DEEPSEEK, holidays: true, enabled: true,
    source: "https://platform.minimax.io/docs/m-plan/off-peak-offer", checked: "2026-12-23",
  },
  {
    id: "glm", name: "GLM Coding Plan", modelsKey: "glmModels",
    noteKey: "noteCredits", tz: CHINA, days: WEEKDAYS, windows: [["14:00", "18:00"]],
    holidays: false, enabled: true,
    source: "https://docs.z.ai/devpack/overview", checked: "2026-12-23",
  },
  // The two below are daily discounts: "peak" is every hour without the discount. Off by default.
  {
    id: "minimax-own", name: "MiniMax Code", models: ["MiniMax M4", "M3.1 Flash", "M3"],
    noteKey: "noteMinimax", tz: CHINA, days: EVERY_DAY,
    windows: [["09:00", "23:00"]], holidays: false, enabled: false,
    source: "https://platform.minimax.io/docs/m-plan/off-peak-offer", checked: "2026-12-23",
  },
  {
    id: "alibaba-qwen", name: "Alibaba Token Plan", models: ["Qwen 3.8 Max", "Qwen 3.8 Flash"],
    noteKey: "noteQwen", tz: CHINA, days: EVERY_DAY,
    windows: [["08:00", "22:00"]], holidays: false, enabled: false,
    source: "https://www.alibabacloud.com/help/en/model-studio/token-plan-usage-quota", checked: "2026-12-23",
  },
];

// Chinese public holidays (first and last day, Beijing dates). Update every November.
// Source: https://www.gov.cn/zhengce/content/202611/content_7085101.htm
export const HOLIDAYS = [
  ["2027-01-01", "2027-01-03"],
  ["2027-02-05", "2027-02-13"],
  ["2027-04-03", "2027-04-05"],
  ["2027-05-01", "2027-05-05"],
  ["2027-06-09", "2027-06-09"],
  ["2027-09-15", "2027-09-15"],
  ["2027-10-01", "2027-10-07"],
];
export const HOLIDAYS_UNTIL = "2027-12-31";
