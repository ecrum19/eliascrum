<template>
  <transition name="spotlight-fade">
    <div
      v-if="open"
      class="spotlight-overlay"
      @mousedown.self="closeOverlay"
      @keydown.esc.prevent="closeOverlay"
      role="dialog"
      aria-modal="true"
      aria-label="Search site data"
    >
      <div class="spotlight-panel">
        <div class="spotlight-input-row">
          <i class="fa fa-search spotlight-icon" aria-hidden="true"></i>
          <input
            ref="queryInputRef"
            v-model="query"
            type="text"
            class="spotlight-input"
            placeholder="Search talks, publications, software, CV, blogs, and updates..."
            autocomplete="off"
            @keydown.enter.prevent="handleEnter"
          />
          <button type="button" class="spotlight-close" @click="closeOverlay" aria-label="Close search">
            <i class="fa fa-times" aria-hidden="true"></i>
          </button>
        </div>

        <div class="spotlight-mode-switch">
          <button
            v-if="allowSparql"
            type="button"
            class="spotlight-mode-btn"
            :class="{ active: activeMode === 'keyword' }"
            @click="setMode('keyword')"
          >
            Keyword
          </button>
          <button
            type="button"
            class="spotlight-mode-btn"
            :class="{ active: activeMode === 'sparql' }"
            @click="setMode('sparql')"
          >
            SPARQL (Comunica)
          </button>
        </div>

        <div class="spotlight-examples" role="group" aria-label="Example searches">
          <span class="spotlight-examples-label">Try</span>
          <button
            v-for="example in examples"
            :key="example.id"
            type="button"
            class="spotlight-example"
            :class="{ active: isActiveExample(example) }"
            :aria-pressed="isActiveExample(example)"
            @click="runExample(example)"
          >
            {{ example.label }}
          </button>
        </div>

        <p v-if="!allowSparql" class="spotlight-performance-note">
          Lite mode keeps semantic search offline until Standard mode is selected.
        </p>

        <div v-if="activeMode === 'sparql'" class="spotlight-sparql-shell">
          <textarea
            v-model="sparqlQuery"
            class="spotlight-sparql-query"
            spellcheck="false"
            placeholder="SELECT ?s ?p ?o WHERE { ?s ?p ?o } LIMIT 20"
          ></textarea>
          <button
            type="button"
            class="spotlight-run-query"
            @click="executeSparqlQuery"
            :disabled="sparqlLoading"
          >
            {{ sparqlLoading ? "Running..." : "Run SPARQL Query" }}
          </button>
        </div>

        <div class="spotlight-results" :class="{ compact: activeMode === 'sparql' }">
          <p v-if="activeMode === 'keyword'" class="spotlight-hint">
            Press <kbd>Enter</kbd> to open the top result.
          </p>

          <p v-if="sparqlNotice" class="spotlight-notice">
            {{ sparqlNotice }}
          </p>

          <div v-if="displayResults.length === 0" class="spotlight-empty">
            <span v-if="activeMode === 'keyword'">No matches yet. Try a different keyword.</span>
            <span v-else>Pick an example above, or run your own query over the RDF graph.</span>
          </div>

          <button
            v-for="result in displayResults"
            :key="result.id"
            type="button"
            class="spotlight-result"
            @click="openResult(result)"
          >
            <span class="spotlight-result-top">
              <span class="spotlight-result-title">{{ result.title }}</span>
              <span class="spotlight-result-type">{{ result.type }}</span>
            </span>
            <span class="spotlight-result-subtitle">{{ result.subtitle }}</span>
            <span class="spotlight-result-snippet">{{ result.snippet }}</span>
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script lang="ts">
import { defineComponent, nextTick, onBeforeUnmount, ref, watch } from "vue";
import { type PropType } from "vue";
import { useRouter } from "vue-router";
import type { SearchMode, SearchResult } from "../utils/siteSearch";
import { SEARCH_EXAMPLES, type SearchExample } from "../utils/searchExamples";

type SearchApi = typeof import("../utils/siteSearch");

let searchApiPromise: Promise<SearchApi> | null = null;

function loadSearchApi(): Promise<SearchApi> {
  searchApiPromise ??= import("../utils/siteSearch");
  return searchApiPromise;
}

export default defineComponent({
  name: "SpotlightSearch",
  props: {
    open: {
      type: Boolean as PropType<boolean>,
      default: false,
    },
    allowSparql: {
      type: Boolean as PropType<boolean>,
      default: true,
    },
  },
  emits: ["close"],
  setup(props, { emit }) {
    const router = useRouter();
    const queryInputRef = ref<HTMLInputElement | null>(null);
    const query = ref("");
    const sparqlQuery = ref("SELECT ?s ?p ?o WHERE { ?s ?p ?o } LIMIT 20");
    const activeMode = ref<SearchMode>("keyword");
    const displayResults = ref<SearchResult[]>([]);
    const sparqlLoading = ref(false);
    const sparqlNotice = ref("");

    onBeforeUnmount(() => {
      document.body.classList.remove("spotlight-open");
    });

    function closeOverlay() {
      emit("close");
    }

    async function resetKeywordResults() {
      const searchApi = await loadSearchApi();
      displayResults.value = query.value.trim()
        ? searchApi.searchByKeyword(query.value, 16)
        : searchApi.getDefaultSearchResults(10);
    }

    async function setMode(mode: SearchMode) {
      if (mode === "sparql" && !props.allowSparql) {
        sparqlNotice.value = "SPARQL search is disabled while Lite mode is active.";
        return;
      }

      activeMode.value = mode;
      sparqlNotice.value = "";
      if (mode === "keyword") {
        await resetKeywordResults();
      } else {
        displayResults.value = [];
      }
    }

    async function executeSparqlQuery() {
      if (sparqlLoading.value || !props.allowSparql) {
        return;
      }

      sparqlLoading.value = true;
      sparqlNotice.value = "";
      try {
        const searchApi = await loadSearchApi();
        const response = await searchApi.runSparqlSearch(sparqlQuery.value, 30);
        displayResults.value = response.results;
        sparqlNotice.value = response.error
          ? `${response.notice || ""}${response.notice ? " " : ""}(Runtime note: ${response.error})`
          : response.notice || "";
      } finally {
        sparqlLoading.value = false;
      }
    }

    function isActiveExample(example: SearchExample): boolean {
      return activeMode.value === "sparql"
        ? sparqlQuery.value === example.sparql
        : query.value.trim().toLowerCase() === example.keyword;
    }

    /** Fills in the example for the current mode: the keyword search runs as it is typed, SPARQL on demand. */
    async function runExample(example: SearchExample) {
      if (activeMode.value === "sparql") {
        sparqlQuery.value = example.sparql;
        await executeSparqlQuery();
        return;
      }
      query.value = example.keyword;
      queryInputRef.value?.focus();
    }

    async function openResult(result: SearchResult) {
      if (result.route) {
        await router.push(result.route);
      } else if (result.href) {
        window.open(result.href, "_blank", "noopener,noreferrer");
      }
      closeOverlay();
    }

    async function handleEnter() {
      const firstResult = displayResults.value[0];
      if (firstResult) {
        await openResult(firstResult);
      }
    }

    watch(
      () => query.value,
      async () => {
        if (activeMode.value === "keyword") {
          await resetKeywordResults();
        }
      },
    );

    watch(
      () => props.open,
      async (isOpen) => {
        if (isOpen) {
          document.body.classList.add("spotlight-open");
          query.value = "";
          sparqlNotice.value = "";
          activeMode.value = "keyword";
          const searchApi = await loadSearchApi();
          if (!props.open) {
            return;
          }
          displayResults.value = searchApi.getDefaultSearchResults(10);
          await nextTick();
          queryInputRef.value?.focus();
          queryInputRef.value?.select();
          return;
        }

        document.body.classList.remove("spotlight-open");
      },
      { immediate: true },
    );

    watch(
      () => props.allowSparql,
      async (isAllowed) => {
        if (isAllowed || activeMode.value !== "sparql") {
          return;
        }

        activeMode.value = "keyword";
        sparqlNotice.value = "SPARQL search is disabled while Lite mode is active.";
        await resetKeywordResults();
      },
    );

    return {
      query,
      queryInputRef,
      sparqlQuery,
      activeMode,
      displayResults,
      sparqlLoading,
      sparqlNotice,
      examples: SEARCH_EXAMPLES,
      isActiveExample,
      runExample,
      closeOverlay,
      setMode,
      executeSparqlQuery,
      openResult,
      handleEnter,
    };
  },
});
</script>

<style scoped>
.spotlight-overlay {
  position: fixed;
  inset: 0;
  z-index: 2400;
  background: rgba(4, 11, 20, 0.35);
  backdrop-filter: blur(15px) saturate(130%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.spotlight-panel {
  width: min(940px, 92vw);
  max-height: min(82vh, 760px);
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 16px 18px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--surface-outline);
  background: color-mix(in srgb, var(--surface-bg) 95%, transparent);
  box-shadow: var(--shadow-float);
}

.spotlight-input-row {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 10px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--surface-outline);
  padding: 10px 12px;
  background: color-mix(in srgb, var(--surface-bg) 88%, transparent);
}

.spotlight-icon {
  font-size: var(--font-size-body-lg);
  opacity: 0.82;
}

.spotlight-input {
  width: 100%;
  border: none;
  outline: none;
  font-size: var(--font-size-body-lg);
  color: var(--page-text);
  background: transparent;
}

.spotlight-input::placeholder {
  color: color-mix(in srgb, var(--page-text) 60%, transparent);
}

.spotlight-close {
  width: 34px;
  height: 34px;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--page-text);
  cursor: pointer;
  transition: background-color 0.16s ease;
}

.spotlight-close:hover {
  background: var(--nav-hover-bg);
}

.spotlight-mode-switch {
  display: inline-flex;
  align-self: flex-start;
  border: 1px solid var(--surface-outline);
  border-radius: var(--radius-md);
  padding: 3px;
  gap: 4px;
  background: color-mix(in srgb, var(--surface-bg) 86%, transparent);
}

.spotlight-examples {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.spotlight-examples-label {
  margin-right: 2px;
  color: var(--text-soft);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-caption);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.spotlight-example {
  border: 1px solid var(--surface-outline);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--page-text);
  padding: 4px 10px;
  font-size: var(--font-size-meta);
  cursor: pointer;
  transition: background-color 0.16s ease, border-color 0.16s ease;
}

.spotlight-example:hover {
  background: var(--nav-hover-bg);
}

.spotlight-example.active {
  border-color: color-mix(in srgb, var(--link-color) 70%, transparent);
  background: var(--nav-hover-bg);
}

.spotlight-example:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--link-color) 70%, transparent);
  outline-offset: 2px;
}

.spotlight-performance-note {
  margin: 10px 0 0;
  color: var(--text-soft);
  font-size: var(--font-size-meta);
}

.spotlight-mode-btn {
  border: none;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--page-text);
  padding: 7px 12px;
  font-size: var(--font-size-meta);
  letter-spacing: 0.01em;
  cursor: pointer;
  transition: background-color 0.16s ease, transform 0.16s ease;
}

.spotlight-mode-btn.active {
  background: var(--nav-hover-bg);
}

.spotlight-sparql-shell {
  display: grid;
  gap: 10px;
}

.spotlight-sparql-query {
  width: 100%;
  min-height: 200px;
  max-height: 340px;
  resize: vertical;
  border-radius: var(--radius-lg);
  border: 1px solid var(--surface-outline);
  background: color-mix(in srgb, var(--surface-bg) 88%, transparent);
  color: var(--page-text);
  padding: 10px 12px;
  font-family: var(--font-family-mono);
  font-size: var(--font-size-label);
  line-height: 1.45;
  outline: none;
}

.spotlight-run-query {
  justify-self: flex-start;
  border: none;
  border-radius: var(--radius-md);
  background: var(--nav-hover-bg);
  color: var(--page-text);
  padding: 8px 14px;
  font-size: var(--font-size-meta);
  cursor: pointer;
}

.spotlight-run-query:disabled {
  opacity: 0.6;
  cursor: wait;
}

.spotlight-results {
  overflow: auto;
  display: grid;
  gap: 8px;
  padding-right: 4px;
}

.spotlight-results.compact {
  min-height: 180px;
}

.spotlight-hint,
.spotlight-notice,
.spotlight-empty {
  margin: 0;
  font-size: var(--font-size-meta);
  opacity: 0.84;
}

.spotlight-notice {
  opacity: 0.92;
}

.spotlight-result {
  width: 100%;
  text-align: left;
  border: 1px solid transparent;
  border-radius: var(--radius-lg);
  padding: 9px 11px;
  background: color-mix(in srgb, var(--surface-bg) 80%, transparent);
  color: var(--page-text);
  cursor: pointer;
  display: grid;
  gap: 2px;
  transition: border-color 0.16s ease, transform 0.16s ease, background-color 0.16s ease;
}

.spotlight-result:hover {
  border-color: var(--surface-outline);
  background: color-mix(in srgb, var(--surface-bg) 72%, transparent);
}

.spotlight-result-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
}

.spotlight-result-title {
  font-weight: 600;
  font-size: var(--font-size-body-sm);
}

.spotlight-result-type {
  font-size: var(--font-size-micro);
  opacity: 0.74;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.spotlight-result-subtitle {
  font-size: var(--font-size-label);
  opacity: 0.8;
}

.spotlight-result-snippet {
  font-size: var(--font-size-meta);
  line-height: 1.35;
  opacity: 0.9;
}

.spotlight-fade-enter-active,
.spotlight-fade-leave-active {
  transition: opacity 0.15s ease;
}

.spotlight-fade-enter-active .spotlight-panel,
.spotlight-fade-leave-active .spotlight-panel {
  transition: transform 0.17s ease, opacity 0.17s ease;
}

.spotlight-fade-enter-from,
.spotlight-fade-leave-to {
  opacity: 0;
}

.spotlight-fade-enter-from .spotlight-panel,
.spotlight-fade-leave-to .spotlight-panel {
  transform: translateY(12px) scale(0.972);
  opacity: 0.88;
}

:global(body.spotlight-open) {
  overflow: hidden;
}

[data-theme="light"] .spotlight-overlay {
  background: rgba(16, 36, 59, 0.16);
}

[data-theme="light"] .spotlight-panel {
  background: color-mix(in srgb, #f7fbff 94%, transparent);
}

kbd {
  background: var(--nav-hover-bg);
  border-radius: var(--radius-sm);
  padding: 2px 5px;
  font-size: var(--font-size-micro);
}

@media (max-width: 768px) {
  .spotlight-overlay {
    padding: 10px;
    align-items: flex-start;
    padding-top: 70px;
  }

  .spotlight-panel {
    width: min(980px, 100%);
    max-height: 84vh;
    border-radius: var(--radius-lg);
    padding: 12px;
  }

  .spotlight-input {
    font-size: var(--font-size-body);
  }

  .spotlight-sparql-query {
    min-height: 96px;
  }
}
</style>
