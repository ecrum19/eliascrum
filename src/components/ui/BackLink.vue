<template>
  <a class="back-link" :href="href" @click="goBack"
    ><span class="back-link-arrow" aria-hidden="true">←</span>{{ label }}</a
  >
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter, type RouteLocationRaw } from "vue-router";

/**
 * Returns to the page the visitor came from on this site, or to `fallback` when they
 * arrived here directly (from a search engine, a shared link, or a new tab).
 */
const props = defineProps<{
  fallback: RouteLocationRaw;
  fallbackLabel: string;
}>();

const router = useRouter();
const route = useRoute();

const PAGE_NAMES: Record<string, string> = {
  "/about": "About",
  "/about/cv": "CV",
  "/publications": "Publications",
  "/software": "Software",
  "/talks": "Talks",
  "/blogs": "Blog",
  "/privacy": "Privacy & Analytics",
};

// vue-router records the previous in-site entry; it is empty on the first page of a visit.
const previous = computed(() => {
  void route.fullPath;
  const back = router.options.history.state.back;
  return typeof back === "string" ? back : null;
});

const label = computed(() => {
  if (!previous.value) return props.fallbackLabel;
  const name = PAGE_NAMES[previous.value.split(/[?#]/)[0]];
  return name ? `Back to ${name}` : "Back";
});

const href = computed(() => router.resolve(props.fallback).href);

function goBack(event: MouseEvent) {
  // Modified clicks open the fallback page in a new tab or window, as any link would.
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }
  event.preventDefault();
  if (previous.value) {
    router.back();
  } else {
    void router.push(props.fallback);
  }
}
</script>

<style scoped>
.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 12px;
  color: var(--text-soft);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-caption);
  letter-spacing: 0.08em;
  text-decoration: none;
  text-transform: uppercase;
  transition: color 0.16s ease;
}

.back-link-arrow {
  font-family: inherit;
  transition: transform 0.16s ease;
}

.back-link:hover,
.back-link:focus-visible {
  color: var(--link-color);
}

.back-link:hover .back-link-arrow {
  transform: translateX(-2px);
}

.back-link:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--link-color) 70%, transparent);
  outline-offset: 3px;
  border-radius: var(--radius-sm);
}
</style>
