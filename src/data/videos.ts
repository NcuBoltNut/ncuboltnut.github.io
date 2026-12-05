/**
 * YouTube videos shown on /media. Robot records in the achievements
 * collection point at these by `id` (their `video` field), so each
 * video URL lives only here.
 */
import type { EventKey } from './events';

export interface Video {
  id: string;
  title: string;
  /** The 11-character YouTube video id (the `v=` part of the watch URL). */
  youtubeId: string;
  /** Display date, e.g. "2025.12". */
  date: string;
  /** Optional local cover image; otherwise YouTube's own thumbnail is used. */
  cover?: string;
  /** Shared event key — links this video to the same event elsewhere on the site (see src/data/events.ts). */
  event?: EventKey;
  order: number;
}

export const videos: Video[] = [
  { id: 'thunder-launcher-2026', title: 'Thunder Launcher｜2026 TEL Robot Combat', youtubeId: 'F-RfPzeMh5c', date: '2026.11', cover: '/photos/robot-thunder-launcher-cover.webp', event: 'tel-2026', order: 1 },
  { id: 'fried-chicken-knight-2026', title: '炸雞黑騎士｜2026 TEL Robot Combat', youtubeId: 'oHZDxRO3Jh0', date: '2026.11', cover: '/photos/robot-fried-chicken-knight-cover.webp', event: 'tel-2026', order: 2 },
  { id: 'future-shark-2025', title: 'Future Shark｜2025 TEL Robot Combat', youtubeId: '6lmuoDU2aDk', date: '2025.12', cover: '/photos/tel-futureshark-robot.jpg', event: 'tel-2025', order: 3 },
  { id: 'ncu-boltnut-2025', title: 'NCU BoltNut Robotics (2025)｜2025 TEL Robot Combat', youtubeId: 'K79hzGHAu8g', date: '2025.12', cover: '/photos/tel-boltnut-robot.jpg', event: 'tel-2025', order: 4 },
  { id: 'tel-2025-highlights', title: '2025 TEL Robot Combat 精華影片', youtubeId: 'aD9Q8hKHNbc', date: '2025.12', event: 'tel-2025', order: 5 },
];

export function videoUrl(v: Video): string {
  return `https://www.youtube.com/watch?v=${v.youtubeId}`;
}

export function videoThumb(v: Video): string {
  return v.cover ?? `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`;
}
