<script setup lang="ts">
import { computed, ref } from 'vue';

interface NewsItem {
  id: string;
  num: string;
  date: string;
  year: string;
  title: string;
  html: string;
  linkText?: string;
  linkHref?: string;
  related?: { label: string; href: string }[];
}

const props = defineProps<{ items: NewsItem[] }>();

const years = computed(() => {
  const set = new Set(props.items.map((item) => item.year));
  return ['all', ...Array.from(set).sort((a, b) => Number(b) - Number(a))];
});

const activeYear = ref('all');

const visibleItems = computed(() =>
  activeYear.value === 'all' ? props.items : props.items.filter((item) => item.year === activeYear.value)
);

function selectYear(year: string) {
  activeYear.value = year;
}

function onKeydown(e: KeyboardEvent) {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  const list = years.value;
  const idx = list.indexOf(activeYear.value);
  const dir = e.key === 'ArrowRight' ? 1 : -1;
  const next = (idx + dir + list.length) % list.length;
  activeYear.value = list[next];
}
</script>

<template>
  <div @keydown="onKeydown">
    <div v-if="years.length > 2" class="news-tabs">
      <button
        v-for="year in years"
        :key="year"
        class="news-tab"
        :class="{ active: activeYear === year }"
        type="button"
        @click="selectYear(year)"
      >
        {{ year === 'all' ? '全部' : year }}
      </button>
    </div>

    <div class="news-list" :key="activeYear">
      <div v-for="item in visibleItems" :id="item.id" :key="item.num" class="news-item">
        <span class="news-num">{{ item.num }}</span>
        <div class="news-item-body">
          <div class="news-item-meta">
            <span class="news-date">{{ item.date }}</span>
            <span class="news-year-tag">{{ item.year }}</span>
          </div>
          <h3>{{ item.title }}</h3>
          <p v-html="item.html"></p>
          <a v-if="item.linkHref" :href="item.linkHref" class="news-link">{{ item.linkText || '查看更多 →' }}</a>
          <nav v-if="item.related && item.related.length" class="related-links" aria-label="相關內容">
            <span class="related-links-label">相關</span>
            <a v-for="link in item.related" :key="link.href" :href="link.href">{{ link.label }} →</a>
          </nav>
        </div>
      </div>
      <p v-if="visibleItems.length === 0" class="news-empty">此分類目前尚無動態。</p>
    </div>
  </div>
</template>
