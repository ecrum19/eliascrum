<template>
  <section class="work-page-shell w3-content w3-margin-top" :style="shellStyle">
    <div
      class="work-page-layout"
      :class="{ 'work-page-layout-back-row': back && showToc }"
    >
      <back-link v-if="back" class="work-page-back" :fallback="back.to" :fallback-label="back.label" />
      <work-toc
        v-if="showToc"
        :entries="tocEntries"
        :title="tocTitle"
        :top-offset="tocTopOffset"
        :mobile-breakpoint="tocMobileBreakpoint"
      />

      <div class="work-page-main">
        <slot />
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent, type PropType } from "vue";
import type { RouteLocationRaw } from "vue-router";
import WorkToc, { type TocEntry } from "../WorkToc.vue";
import BackLink from "../ui/BackLink.vue";

/**
 * Shared shell for pages using the recurring "left TOC + right content" pattern.
 * This component centralizes max-width, spacing, and responsive layout behavior.
 */
export default defineComponent({
  name: "WorkPageLayout",
  components: {
    BackLink,
    WorkToc,
  },
  props: {
    /** Pages a visitor goes into get a back link; `to` is where it leads when there is no previous page. */
    back: {
      type: Object as PropType<{ to: RouteLocationRaw; label: string } | null>,
      default: null,
    },
    tocEntries: {
      type: Array as PropType<TocEntry[]>,
      default: () => [],
    },
    tocTitle: {
      type: String,
      default: "Contents",
    },
    showToc: {
      type: Boolean,
      default: true,
    },
    maxWidth: {
      type: String,
      default: "min(1920px, 97vw)",
    },
    pagePadding: {
      type: String,
      default: "0 12px 28px",
    },
    tocTopOffset: {
      type: Number,
      default: 86,
    },
    tocMobileBreakpoint: {
      type: Number,
      default: 1080,
    },
  },
  computed: {
    shellStyle(): Record<string, string> {
      return {
        maxWidth: this.maxWidth,
        padding: this.pagePadding,
      };
    },
  },
});
</script>

<style scoped>
.work-page-shell {
  font-size: var(--font-size-body-lg);
}

.work-page-layout {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--work-main-gap, 16px);
  align-items: start;
}

.work-page-main {
  min-width: 0;
  display: grid;
  gap: var(--work-main-gap, 16px);
}

/* Sits just above the first panel, closer to it than the panels are to each other. */
.work-page-back {
  justify-self: start;
  margin: 0 0 -6px;
}

/* Beside the contents rail, the back link takes a row of its own so the rail starts level with the first panel. */
@media (min-width: 1081px) {
  .work-page-layout-back-row > .work-page-back {
    grid-column: 2;
    grid-row: 1;
  }

  .work-page-layout-back-row > .work-toc-shell {
    grid-column: 1;
    grid-row: 2;
  }

  .work-page-layout-back-row > .work-page-main {
    grid-column: 2;
    grid-row: 2;
  }
}

@media (max-width: 1080px) {
  .work-page-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
