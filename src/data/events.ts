/**
 * Event keys. A news post, activity, achievement, timeline entry or video
 * that carries the same `event` key is about the same event, and each one
 * links to the others (see src/lib/related.ts). An unknown key fails the build.
 */
export const events = {
  'summer-bootcamp-2025': '2025 暑期培訓營',
  'freshman-training-2025': '大一培訓課程',
  'proposal-workshop-2025': '參賽計畫書工作坊',
  'tel-2025': '2025 東京威力科創機器人大賽',
  'sdc2026-kickoff': '國研盃 Kick-off Party',
  'frc-visit-2026': '企業參訪 & FRC 學術交流',
  'sdc2026': '2026 國研盃智慧機械競賽',
  'course-expo-2026': '2026 中央大學課程博覽會',
  'freshman-camp-2026': '2026 大一新生體驗營',
  'studio-2026': '團隊機器人研發工作室完成',
  'mechanism-workshop-2026': '機構設計工作坊',
  'tel-2026': '2026 東京威力科創機器人大賽',
} as const;

export type EventKey = keyof typeof events;
export const eventKeys = Object.keys(events) as [EventKey, ...EventKey[]];
