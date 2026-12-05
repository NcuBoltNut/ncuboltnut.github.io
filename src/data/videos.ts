/**
 * YouTube videos shown on /media. Robot records in the achievements
 * collection point at these by `id` (their `video` field), so each
 * video URL lives only here.
 */
import type { EventKey } from './events';

/** Section on /media. */
export type VideoCategory = 'competition' | 'recruitment';

export const videoCategories: { id: VideoCategory; label: string; eyebrow: string }[] = [
  { id: 'competition', label: '競賽回顧', eyebrow: 'Competition' },
  { id: 'recruitment', label: '招生與形象', eyebrow: 'Recruitment & Brand' },
];

export interface Video {
  id: string;
  /** Title as on YouTube. */
  title: string;
  /** The 11-character YouTube video id (the `v=` part of the watch URL). */
  youtubeId: string;
  /** Publish date, e.g. "2026.11.06". */
  date: string;
  category: VideoCategory;
  /** Shared event key — links this video to the same event elsewhere on the site (see src/data/events.ts). */
  event?: EventKey;
  order: number;
}

// Videos from https://www.youtube.com/@NCU_BoltNut_Robotics, plus two that are not
// listed on the channel (Future Shark's and NCU BoltNut Robotics (2025)'s).
// Newest first within each category.
export const videos: Video[] = [
  { id: 'tel-2026-scrimmage', title: '2026 TEL 跨校交流練習賽（中央 X 中原 X 元智）', youtubeId: 'o6vgEIDhsks', date: '2026.11.15', category: 'competition', event: 'tel-2026', order: 1 },
  { id: 'fried-chicken-knight-2026', title: '2026 TEL Robot Combat - NCU BoltNut 炸雞黑騎士', youtubeId: 'oHZDxRO3Jh0', date: '2026.11.06', category: 'competition', event: 'tel-2026', order: 2 },
  { id: 'thunder-launcher-2026', title: '2026 TEL Robot Combat - NCU BoltNut Robotics Thunder Launcher', youtubeId: 'F-RfPzeMh5c', date: '2026.11.06', category: 'competition', event: 'tel-2026', order: 3 },
  { id: 'tel-2025-recap', title: 'NCU BoltNut Robotics 2025 TEL Robot Combat - Season Recap', youtubeId: 'aD9Q8hKHNbc', date: '2026.01.07', category: 'competition', event: 'tel-2025', order: 4 },
  { id: 'ncu-boltnut-2025', title: 'NCU BoltNut Robotics (2025)｜2025 TEL Robot Combat', youtubeId: 'K79hzGHAu8g', date: '2025.12', category: 'competition', event: 'tel-2025', order: 5 },
  { id: 'future-shark-2025', title: 'Future Shark｜2025 TEL Robot Combat', youtubeId: '6lmuoDU2aDk', date: '2025.12', category: 'competition', event: 'tel-2025', order: 6 },
  { id: 'pancolour-sponsor-2026', title: 'NCU BoltNut X Pancolour｜贊助回饋影片', youtubeId: '_v0DjXLMBAc', date: '2026.10.03', category: 'recruitment', order: 7 },
  { id: 'recruitment-2026', title: '2026 NCU BoltNut Robotics Recruitment Video 招生宣傳影片', youtubeId: 'SZ24S29yVwE', date: '2026.08.27', category: 'recruitment', order: 8 },
  { id: 'recruitment-2025', title: '2025 NCU BoltNut Robotics Recruitment Video 招生宣傳影片', youtubeId: 'uALRdlEfjPk', date: '2025.08.27', category: 'recruitment', order: 9 },
];

export function videoUrl(v: Video): string {
  return `https://www.youtube.com/watch?v=${v.youtubeId}`;
}

/** The video's own thumbnail from YouTube (1280×720). */
export function videoThumb(v: Video): string {
  return `https://i.ytimg.com/vi/${v.youtubeId}/maxresdefault.jpg`;
}
