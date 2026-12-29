<template>
  <section class="utilities-page w3-content">
    <back-link fallback="/software" fallback-label="Back to Software" />
    <div class="utilities-bar">
      <content-heading :level="1">Utilities</content-heading>
      <a class="utilities-external" :href="toolUrl" target="_blank" rel="noopener noreferrer">
        Open in new tab <span aria-hidden="true">↗</span>
      </a>
    </div>
    <iframe
      ref="frame"
      class="utilities-frame"
      :src="frameUrl"
      title="Eli's Utilities"
      @load="sendTheme"
    ></iframe>
  </section>
</template>

<script setup lang="ts">
import { computed, inject, ref, useTemplateRef, watch, type Ref } from "vue";
import { useRoute } from "vue-router";
import { UTILITIES_URL } from "../content/software";
import BackLink from "./ui/BackLink.vue";
import ContentHeading from "./ui/ContentHeading.vue";

/**
 * The utilities are a site of their own with their own tool tabs, so this page only frames them, in
 * this site's theme. The hash picks the tool: /software/utilities#word-counter opens the word counter.
 */
const route = useRoute();
const siteTheme = inject<Ref<"dark" | "light">>("siteTheme", ref("dark"));
const toolUrl = computed(() => `${UTILITIES_URL}${route.hash}`);

// The address only sets the first theme. Changing it would reload the tools and lose the visitor's
// work, so later changes are sent as messages, and once on load in case the theme changed meanwhile.
const firstTheme = siteTheme.value;
const frameUrl = computed(() => `${UTILITIES_URL}?embed&theme=${firstTheme}${route.hash}`);
const frame = useTemplateRef<HTMLIFrameElement>("frame");
function sendTheme() {
  frame.value?.contentWindow?.postMessage(
    { theme: siteTheme.value },
    new URL(UTILITIES_URL).origin,
  );
}
watch(siteTheme, sendTheme);
</script>

<style scoped>
.utilities-page {
  max-width: min(1280px, 97vw);
  padding: 0 16px 28px;
}

.utilities-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 16px;
  margin-bottom: 12px;
}

.utilities-external {
  color: var(--text-soft);
  font-size: var(--font-size-meta);
  text-decoration: none;
}

.utilities-external:hover,
.utilities-external:focus-visible {
  color: var(--link-color);
  text-decoration: underline;
}

/* Fills the window below the header, so the QR preview inside can stay in view while its settings scroll. */
.utilities-frame {
  display: block;
  width: 100%;
  height: calc(100vh - 206px);
  height: calc(100dvh - 206px);
  min-height: 520px;
  border: 1px solid var(--surface-outline);
  border-radius: var(--radius-lg);
  /* The framed site's page colors, so it does not flash while loading. */
  background: #191614;
}

[data-theme="light"] .utilities-frame {
  background: #faf6ef;
}

@media (max-width: 768px) {
  .utilities-page {
    padding: 0 8px 20px;
  }
}
</style>
