<template>
  <div id="introduction" class="home">
    <header class="home-masthead">
      <img class="home-portrait" src="./assets/headshot.jpeg" alt="personal picture" />
      <div class="home-identity">
        <h1 class="home-name">Elias D. Crum</h1>
        <p class="home-tagline">Personal genomics · Semantic Web · Decentralized data</p>
      </div>
    </header>
    <!-- A coordinate ruler, as in a genome browser track or a code editor margin. -->
    <div class="home-ruler" aria-hidden="true"></div>

    <div id="entry" class="home-grid">
      <aside id="genInfo" class="home-panel home-sidebar" aria-label="Profile">
        <dl class="home-facts">
          <div class="home-fact">
            <dt>Role</dt>
            <dd>
              <a href="https://research.ugent.be/web/person/elias-david-crum-0/en">Ph.D. Candidate</a>
            </dd>
          </div>
          <div class="home-fact">
            <dt>Based in</dt>
            <dd><a href="https://www.google.com/maps/place/Ghent">Ghent, BE</a></dd>
          </div>
          <div class="home-fact">
            <dt>Email</dt>
            <dd><a href="mailto:elias.crum@ugent.be">elias.crum@ugent.be</a></dd>
          </div>
          <div class="home-fact">
            <dt>CV</dt>
            <dd><router-link to="/about/cv">Curriculum Vitae</router-link></dd>
          </div>
        </dl>

        <section class="home-sidebar-section" aria-labelledby="home-affiliations">
          <h2 id="home-affiliations" class="home-label">Affiliations</h2>
          <ul id="orgs" class="home-orgs">
            <li>
              <a href="https://www.fwo.be/en/about-fwo/">
                <img src="./assets/Logo_(FWO).png" alt="Research Foundation - Flanders (FWO)" />
              </a>
            </li>
            <li>
              <a href="https://www.ugent.be/en">
                <img class="ugent-logo" src="./assets/logo_UGent_white.png" alt="Ghent University" />
              </a>
            </li>
            <li>
              <a href="https://knows.idlab.ugent.be/">
                <img src="./assets/KNoWS_logo.png" alt="KNowledge on the Web Scale (KNoWS)" />
              </a>
            </li>
            <li>
              <a href="https://vito.be/en">
                <img src="./assets/vito-logo_white_blue_background_1.png" alt="VITO NV" />
              </a>
            </li>
          </ul>
        </section>

        <section class="home-sidebar-section" aria-labelledby="home-profiles">
          <h2 id="home-profiles" class="home-label">Research profiles</h2>
          <div class="home-profile-links">
            <a
              v-for="profile in publicationProfileLinks"
              :key="profile.id"
              class="home-profile-link"
              :href="profile.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="profile.label"
              :title="profile.label"
            >
              <img class="home-profile-icon" :src="profile.iconUrl" alt="" />
            </a>
          </div>
        </section>

        <section class="home-sidebar-section" aria-labelledby="home-topics">
          <h2 id="home-topics" class="home-label">Research topics</h2>
          <p class="home-sidebar-copy">
            Browse the site by recurring research themes across publications and talks.
          </p>
          <div id="keywords" class="home-topic-tags">
            <router-link
              v-for="topic in researchTopicLinks"
              :key="topic.label"
              class="home-topic-tag"
              :data-destination="topic.destination"
              :to="topic.to"
            >
              {{ topic.label }}
            </router-link>
          </div>
        </section>
      </aside>

      <div class="home-main">
        <section id="aboutMe" class="home-panel" aria-labelledby="home-about">
          <h2 id="home-about" class="home-label">About me</h2>
          <div id="intro">
            <p class="home-lead">
              I am a 3rd year PhD candidate in the
              <a href="https://knows.idlab.ugent.be/">KNoWS group</a>
              of IDLab at Ghent University and the Digital Precision Biosystems group of
              <a href="https://vito.be/en/healthy-living-environment">VITO NV</a>.
            </p>
            <p>
              I am funded through the
              <a
                href="https://www.fwo.be/en/support-programmes/all-calls/phd/phd-fellowship-strategic-basic-research/"
                >PhD fellowship - strategic basic research</a
              >
              from the Research Foundation - Flanders (FWO).
            </p>
            <p>
              My PhD, PErsoNal Genome QUery IN health care and clinical practice
              (<i>PENGQUIN</i>), is investigating the integration of cutting-edge decentralized
              storage and semantic web technologies to innovate in the field of personal genomic
              data storage and usage. Specifically, I am interested in the topics of genomic data
              knowledge graph generation, data linking, ontology definition, data privacy policy
              enforcement, federated SPARQL querying, and scalable decentralized data storage
              approaches.
            </p>
            <p>
              More generally, I am passionate about building things that improve the world around
              me, especially in the realms of genomics and healthcare.
            </p>
          </div>
          <div class="about-links-row">
            <router-link class="about-detail-btn btn-detail" :to="fellowshipDetailPath">
              Fellowship Details
            </router-link>
          </div>
        </section>

        <section id="recentWork" class="home-panel" aria-labelledby="home-latest">
          <h2 id="home-latest" class="home-label">Latest highlight</h2>
          <article v-for="item in recentUpdates" :key="item.id" class="home-latest">
            <p class="home-latest-meta">
              <span>{{ item.type }}</span>
              <span>{{ item.dateLabel }}</span>
            </p>
            <h3 class="home-latest-title">{{ item.title }}</h3>
            <p class="home-latest-summary">{{ item.summary }}</p>
            <a class="home-latest-link" :href="item.link" target="_blank" rel="noopener noreferrer">
              {{ item.linkLabel }}
            </a>
          </article>
          <article v-if="recentUpdates.length === 0" class="home-latest">
            <h3 class="home-latest-title">No Recent Work Yet</h3>
            <p class="home-latest-summary">
              Add publication, talk, or blog entries with a valid ISO date to populate this section.
            </p>
          </article>
        </section>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { getRecentHomepageUpdates, type HomepageUpdate } from "../data/homepageUpdates";
import { researchProfileLinks, type ExternalProfileLink } from "../content/profiles";
import { getFellowshipDetailPath } from "../data/fellowshipData";

interface ResearchTopicLink {
  label: string;
  destination: "Publications" | "Talks";
  to: { path: string; query: Record<string, string> };
}

/** Each topic opens the listing where it recurs, filtered to that topic. */
const RESEARCH_TOPICS: [label: string, destination: ResearchTopicLink["destination"]][] = [
  ["Clinical Genomics", "Publications"],
  ["Semantic Web", "Publications"],
  ["Semantic Querying", "Talks"],
  ["Solid", "Talks"],
  ["Data Privacy", "Publications"],
  ["Bioinformatics", "Publications"],
  ["Knowledge Representation", "Publications"],
  ["Data Science", "Talks"],
];

export default defineComponent({
  name: "AboutMe",
  computed: {
    publicationProfileLinks(): ExternalProfileLink[] {
      return researchProfileLinks;
    },
    recentUpdates(): HomepageUpdate[] {
      return getRecentHomepageUpdates(1);
    },
    fellowshipDetailPath(): string {
      return getFellowshipDetailPath();
    },
    researchTopicLinks(): ResearchTopicLink[] {
      return RESEARCH_TOPICS.map(([label, destination]) => ({
        label,
        destination,
        to: { path: `/${destination.toLowerCase()}`, query: { tag: "topic", value: label } },
      }));
    },
  },
});
</script>

<style>
.home {
  max-width: min(1640px, 97vw);
  margin: 0 auto;
  padding: 18px 10px 128px;
  color: var(--page-text);
}

a {
  text-decoration: none;
}

.home a {
  color: var(--link-color);
}

/* Masthead: portrait, name, and a one-line summary of the research. */
.home-masthead {
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 0 2px;
}

.home-portrait {
  flex: 0 0 auto;
  width: 84px;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border: 1px solid var(--surface-outline);
  border-radius: var(--radius-lg);
}

.home-identity {
  display: grid;
  gap: 6px;
  min-width: 0;
}

.home-name {
  margin: 0;
  font-family: var(--font-family-display);
  font-size: var(--site-title-size);
  font-weight: 500;
  letter-spacing: 0.03em;
  line-height: 1.05;
}

.home-tagline {
  margin: 0;
  color: var(--text-soft);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-meta);
  letter-spacing: 0.02em;
}

/* One hairline with fine ticks every 12px and a longer tick every 120px. */
.home-ruler {
  --tick: var(--surface-outline);
  height: 9px;
  margin: 20px 0 22px;
  background:
    linear-gradient(var(--tick), var(--tick)) top / 100% 1px no-repeat,
    repeating-linear-gradient(90deg, var(--tick) 0 1px, transparent 1px 120px) top left / 100% 9px
      no-repeat,
    repeating-linear-gradient(90deg, var(--tick) 0 1px, transparent 1px 12px) top left / 100% 4px
      no-repeat;
}

.home-grid {
  display: grid;
  grid-template-columns: minmax(280px, 360px) minmax(0, 1fr);
  gap: 18px;
  align-items: start;
}

.home-main {
  display: grid;
  gap: 18px;
  min-width: 0;
}

.home-panel {
  background: var(--surface-bg);
  border: 1px solid var(--surface-outline);
  border-radius: var(--radius-lg);
  padding: 22px 24px 24px;
}

/* Section labels, in the site's eyebrow style but set in monospace. */
.home-label {
  margin: 0 0 14px;
  color: rgba(var(--accent-ink-rgb), 0.92);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-caption);
  font-weight: 500;
  letter-spacing: 0.1em;
  line-height: 1.2;
  text-transform: uppercase;
}

/* Sidebar: a short record of facts, then affiliations, profiles and topics. */
.home-sidebar {
  display: grid;
  gap: 22px;
}

.home-facts {
  display: grid;
  margin: 0;
}

.home-fact {
  display: grid;
  grid-template-columns: 5.5rem minmax(0, 1fr);
  align-items: baseline;
  gap: 12px;
  padding: 9px 0;
  border-bottom: 1px solid var(--surface-outline);
}

.home-fact:first-child {
  padding-top: 0;
}

.home-fact dt {
  color: var(--text-soft);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-caption);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.home-fact dd {
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: var(--font-size-body-lg);
}

.home-sidebar-section + .home-sidebar-section {
  padding-top: 20px;
  border-top: 1px solid var(--surface-outline);
}

.home-sidebar-copy {
  margin: -4px 0 12px;
  color: var(--text-soft);
  font-size: var(--font-size-body-sm);
  line-height: 1.45;
}

/* Affiliation logos in a 2 × 2 grid divided by hairlines. */
.home-orgs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin: 0;
  padding: 0;
  list-style: none;
}

.home-orgs li {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 78px;
  padding: 12px;
}

.home-orgs li:nth-child(odd) {
  border-right: 1px solid var(--surface-outline);
}

.home-orgs li:nth-child(-n + 2) {
  border-bottom: 1px solid var(--surface-outline);
}

.home-orgs img {
  display: block;
  width: 96px;
  max-height: 48px;
  object-fit: contain;
}

[data-theme="light"] .ugent-logo {
  filter: brightness(0) saturate(100%) invert(21%) sepia(74%) saturate(1841%)
    hue-rotate(192deg) brightness(96%) contrast(91%);
}

.home-profile-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.home-profile-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--surface-outline);
  border-radius: var(--radius-md);
  transition: background-color 0.16s ease, border-color 0.16s ease;
}

.home-profile-link:hover {
  background: var(--nav-hover-bg);
  border-color: rgba(var(--accent-rgb), 0.5);
}

.home-profile-icon {
  display: block;
  width: 22px;
  height: 22px;
  object-fit: contain;
  filter: grayscale(1) brightness(0) contrast(1.05);
}

[data-theme="dark"] .home-profile-icon {
  filter: grayscale(1) brightness(0) invert(1) contrast(1.05);
}

.home-topic-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  position: relative;
  z-index: 1;
}

.home-topic-tag {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 3px 9px;
  border: 1px solid rgba(20, 184, 166, 0.44);
  border-radius: var(--radius-sm);
  background: rgba(20, 184, 166, 0.12);
  color: #06453f !important;
  font-size: var(--font-size-body-sm);
  line-height: 1.25;
  transition: background-color 0.16s ease, border-color 0.16s ease;
}

[data-theme="dark"] .home-topic-tag {
  border-color: rgba(20, 184, 166, 0.5);
  background: rgba(20, 184, 166, 0.18);
  color: #d2fff4 !important;
}

.home-topic-tag:hover {
  z-index: 2;
  border-color: rgba(20, 184, 166, 0.8);
  background: rgba(20, 184, 166, 0.26);
}

/* Names the listing a topic opens, above the tag on hover or keyboard focus. */
.home-topic-tag::after {
  content: attr(data-destination);
  position: absolute;
  left: 50%;
  bottom: calc(100% + 6px);
  transform: translateX(-50%);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  background: rgba(13, 148, 136, 0.96);
  color: #021413;
  font-family: var(--font-family-mono);
  font-size: var(--font-size-micro);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.16s ease;
}

.home-topic-tag:hover::after,
.home-topic-tag:focus-visible::after {
  opacity: 1;
}

.home-topic-tag:focus-visible {
  outline: 2px solid rgba(var(--accent-rgb), 0.6);
  outline-offset: 2px;
}

/* About */
#intro {
  max-width: 72ch;
  font-size: var(--font-size-body-xl);
  line-height: 1.7;
}

#intro p {
  margin: 0 0 0.9em;
}

#intro .home-lead {
  font-size: var(--font-size-prose-l);
  line-height: 1.5;
}

#intro a {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.18em;
}

.about-links-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 4px;
}

.about-detail-btn {
  padding: 7px 14px;
}

/* Latest highlight: one entry, marked by the same accent line as the active contents link. */
.home-latest {
  padding: 2px 0 2px 18px;
  border-left: 2px solid rgba(var(--accent-ink-rgb), 0.7);
}

.home-latest-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0 14px;
  margin: 0 0 8px;
  color: var(--text-soft);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-caption);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.home-latest-meta span {
  font-family: inherit;
}

.home-latest-title {
  max-width: 40ch;
  margin: 0;
  font-family: var(--content-heading-font);
  font-size: clamp(1.45rem, 2vw, 1.9rem);
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.home-latest-summary {
  max-width: 68ch;
  margin: 12px 0 0;
  color: var(--text-muted);
  font-size: var(--font-size-body-lg);
  line-height: 1.6;
}

.home-latest-link {
  display: inline-block;
  margin-top: 14px;
  font-weight: 600;
}

.home-latest-link::after {
  content: " →";
}

.home-latest-link:hover {
  text-decoration: underline;
  text-underline-offset: 0.18em;
}

@media (max-width: 900px) {
  .home-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  /* On one column, lead with the introduction rather than the long sidebar. */
  .home-main {
    order: -1;
  }
}

@media (max-width: 768px) {
  .home {
    padding: 10px 8px 118px;
  }

  .home-masthead {
    gap: 16px;
  }

  .home-portrait {
    width: 60px;
  }

  .home-name {
    font-size: clamp(1.8rem, 8vw, 2.6rem);
  }

  #intro .home-lead {
    font-size: var(--font-size-body-xl);
  }

  .home-panel {
    padding: 18px;
  }
}
</style>
