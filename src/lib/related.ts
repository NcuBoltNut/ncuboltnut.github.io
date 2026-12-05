import { getCollection } from 'astro:content';
import { history } from '../data/history';
import { videos } from '../data/videos';
import { events, type EventKey } from '../data/events';

/** Where a record lives on the site. */
export type RelatedKind = 'news' | 'activity' | 'achievement' | 'history' | 'video';

export interface RelatedLink {
  kind: RelatedKind;
  label: string;
  href: string;
}

const LABELS: Record<RelatedKind, string> = {
  news: '最新動態',
  activity: '活動紀錄',
  achievement: '競賽成就',
  history: '隊史',
  video: '影音',
};

/** How many news posts /activities shows; older posts are not linked to. */
export const NEWS_SHOWN = 4;

const KIND_ORDER: RelatedKind[] = ['news', 'activity', 'achievement', 'history', 'video'];

// Achievements of one event can span several categories; link to the most
// prominent one (a competition tile before a robot, and so on).
const ACHIEVEMENT_PRIORITY = { competition: 0, robot: 1, academic: 2, milestone: 3 } as const;

/**
 * Builds a lookup from event key to the first record of each kind for that
 * event. Call once per page, then use the returned function per record.
 */
export async function getRelated() {
  const byEvent = new Map<EventKey, Partial<Record<RelatedKind, string>>>();
  const add = (event: EventKey | undefined, kind: RelatedKind, href: string) => {
    if (!event) return;
    if (!(event in events)) throw new Error(`Unknown event key "${event}" (see src/data/events.ts)`);
    const links = byEvent.get(event) ?? {};
    links[kind] ??= href;
    byEvent.set(event, links);
  };

  const news = (await getCollection('news')).sort((a, b) => a.data.order - b.data.order);
  news.slice(0, NEWS_SHOWN).forEach((e) => add(e.data.event, 'news', `/activities#${e.id}`));

  const activities = (await getCollection('activities')).sort((a, b) => a.data.order - b.data.order);
  activities.forEach((e) => add(e.data.event, 'activity', `/activities#${e.id}`));

  const achievements = (await getCollection('achievements')).sort(
    (a, b) =>
      ACHIEVEMENT_PRIORITY[a.data.category] - ACHIEVEMENT_PRIORITY[b.data.category] || a.data.order - b.data.order
  );
  achievements.forEach((e) => add(e.data.event, 'achievement', `/achievements#${e.id}`));

  [...history].sort((a, b) => a.order - b.order).forEach((h) => add(h.event, 'history', `/about#${h.id}`));
  [...videos].sort((a, b) => a.order - b.order).forEach((v) => add(v.event, 'video', `/media#${v.id}`));

  /** Links to the other places the same event appears, excluding the record's own kind. */
  return (event: EventKey | undefined, self: RelatedKind): RelatedLink[] => {
    if (!event) return [];
    const links = byEvent.get(event) ?? {};
    return KIND_ORDER.filter((k) => k !== self && links[k]).map((k) => ({ kind: k, label: LABELS[k], href: links[k]! }));
  };
}
