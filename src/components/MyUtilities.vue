<template>
  <section class="utilities-page">
    <div class="utilities-bar">
      <back-link fallback="/software" fallback-label="Back to Software" />
      <h1 class="utilities-title">Utilities</h1>
      <a class="utilities-external" :href="toolUrl" target="_blank" rel="noopener noreferrer">
        Open<span class="utilities-external-detail"> in new tab</span> <span aria-hidden="true">↗</span>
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

<style>
/* The tools fill the window below the header and scroll there, so the page around them must not. */
html:has(.utilities-page) {
  overflow: hidden;
  scrollbar-gutter: auto;
}

html:has(.utilities-page) .app-shell {
  height: 100vh;
  height: 100dvh;
  min-height: 0;
}

html:has(.utilities-page) .app-main {
  display: flex;
  flex: 1 1 0;
  min-height: 0;
  padding-top: var(--header-height);
}

html:has(.utilities-page) #myFooter {
  display: none;
}
</style>

<style scoped>
.utilities-page {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

/* The sides line up with the tools' own page width. */
.utilities-bar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  min-height: 42px;
  white-space: nowrap;
  padding: 0 max(16px, calc((100% - 1200px) / 2));
  background: var(--header-bg);
  border-bottom: 1px solid var(--surface-outline);
}

.utilities-bar .back-link {
  justify-self: start;
  margin: 0;
}

.utilities-title {
  margin: 0;
  font-size: var(--font-size-body);
  font-weight: 600;
}

.utilities-external {
  justify-self: end;
  color: var(--text-soft);
  font-size: var(--font-size-meta);
  text-decoration: none;
}

.utilities-external:hover,
.utilities-external:focus-visible {
  color: var(--link-color);
  text-decoration: underline;
}

.utilities-frame {
  display: block;
  flex: 1;
  width: 100%;
  min-height: 0;
  border: 0;
  /* The framed site's page colors, so it does not flash while loading. */
  background: #191614;
}

[data-theme="light"] .utilities-frame {
  background: #faf6ef;
}

/* Room for the two links only; the rest stays for screen readers. */
@media (max-width: 520px) {
  .utilities-bar {
    grid-template-columns: auto auto;
    justify-content: space-between;
    padding: 0 12px;
  }

  .utilities-title,
  .utilities-external-detail {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
}
</style>
