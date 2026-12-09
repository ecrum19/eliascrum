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
    <div class="home-rule" aria-hidden="true"></div>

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
            Recurring themes across my
            <span class="home-topic-key" data-destination="Publications">publications</span>,
            <span class="home-topic-key" data-destination="Talks">talks</span>, and
            <span class="home-topic-key" data-destination="Software">software</span>.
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
          <h2 id="home-about" class="home-heading">About me</h2>
          <div id="intro">
            <p>
              I am a researcher and developer working at the intersection of
              <strong>genomics, healthcare, and Web technologies</strong>. My ambition is to work
              towards enabling personalized medicine from the technical side, specifically through
              making genomic data more interoperable, integratable, and sharable while respecting
              individual privacy and existing technological constraints.
            </p>
            <p>
              I am a third-year PhD candidate in the
              <a href="https://knows.idlab.ugent.be/">KNoWS group</a>
              of IDLab at Ghent University and the Digital Precision Biosystems group at
              <a href="https://vito.be/en/healthy-living-environment">VITO</a>, supported by a
              <a
                href="https://www.fwo.be/en/support-programmes/all-calls/phd/phd-fellowship-strategic-basic-research/"
                >Strategic Basic Research PhD Fellowship</a
              >
              from the Research Foundation – Flanders (FWO).
            </p>
            <p>
              If you come across anything you think I may find interesting please don't hesitate to
              reach out! (p.s. I find lots of things interesting 🙂)
            </p>
          </div>
          <div class="about-links-row">
            <a class="about-detail-btn btn-external" :href="emailHref">Email me</a>
            <a
              class="about-detail-btn btn-external"
              :href="linkedInHref"
              target="_blank"
              rel="noopener noreferrer"
              >Message me on LinkedIn</a
            >
            <router-link class="about-detail-btn btn-detail" :to="fellowshipDetailPath">
              Fellowship Details
            </router-link>
          </div>
        </section>

        <section id="recentWork" class="home-panel" aria-labelledby="home-latest">
          <h2 id="home-latest" class="home-heading">Latest highlight</h2>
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
import { cvProfile } from "../data/cvData";

interface ResearchTopicLink {
  label: string;
  destination: TopicDestination;
  to: { path: string; query: Record<string, string> };
}

type TopicDestination = "Publications" | "Talks" | "Software";

/** Each topic opens the listing it is most tied to; the software ones recur across several projects. */
const RESEARCH_TOPICS: [label: string, destination: TopicDestination][] = [
  ["Clinical Genomics", "Publications"],
  ["Semantic Web", "Publications"],
  ["Data Privacy", "Publications"],
  ["Bioinformatics", "Publications"],
  ["Knowledge Representation", "Publications"],
  ["Semantic Querying", "Talks"],
  ["Solid", "Talks"],
  ["Data Science", "Talks"],
  ["Ontology Engineering", "Software"],
  ["Federated Querying", "Software"],
];

/** The contact links come from the CV, so they stay in step with it. */
function contactHref(label: string): string {
  return cvProfile.contacts.find((contact) => contact.label === label)?.href ?? "";
}

export default defineComponent({
  name: "AboutMe",
  computed: {
    publicationProfileLinks(): ExternalProfileLink[] {
      return researchProfileLinks;
    },
    recentUpdates(): HomepageUpdate[] {
      return getRecentHomepageUpdates(1);
    },
    /** Opens the visitor's mail app with a new message, subject filled in. */
    emailHref(): string {
      return `${contactHref("Email")}?subject=${encodeURIComponent("Hello from eliascrum.info")}`;
    },
    /** LinkedIn has no public link that opens a message, so this opens the profile with its Message button. */
    linkedInHref(): string {
      return contactHref("LinkedIn");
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
  padding: 18px 10px 28px;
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

/* A short accent stroke, a small gap, then a hairline that fades out toward the right. */
.home-rule {
  height: 1px;
  margin: 20px 0 22px;
  background: linear-gradient(
    90deg,
    var(--link-color) 0 48px,
    transparent 48px 56px,
    var(--surface-outline) 56px 60%,
    transparent
  );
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

/* Sidebar labels, in the site's eyebrow style but set in monospace. */
.home-label {
  margin: 0 0 14px;
  color: var(--link-color);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-caption);
  font-weight: 500;
  letter-spacing: 0.1em;
  line-height: 1.2;
  text-transform: uppercase;
}

/* Main-column headings, set like section headings on the other pages. */
.home-heading {
  margin: 0 0 16px;
  color: var(--link-color);
  font-family: var(--content-heading-font);
  font-size: var(--content-h2-size);
  font-weight: 600;
  line-height: 1.2;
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
  border-color: color-mix(in srgb, var(--link-color) 60%, transparent);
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

/* One colour per listing a topic opens; the same colours mark the words in the copy above. */
.home [data-destination="Publications"] {
  --topic-rgb: 20, 184, 166;
  --topic-ink: #5eead4;
}

.home [data-destination="Talks"] {
  --topic-rgb: 168, 85, 247;
  --topic-ink: #c4b5fd;
}

.home [data-destination="Software"] {
  --topic-rgb: 245, 158, 11;
  --topic-ink: #fcd34d;
}

[data-theme="light"] .home [data-destination="Publications"] {
  --topic-ink: #0f766e;
}

[data-theme="light"] .home [data-destination="Talks"] {
  --topic-ink: #7e22ce;
}

[data-theme="light"] .home [data-destination="Software"] {
  --topic-ink: #854d0e;
}

.home-topic-key {
  color: var(--topic-ink);
  font-weight: 500;
}

.home-topic-tag {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 3px 9px;
  border: 1px solid rgba(var(--topic-rgb), 0.5);
  border-radius: var(--radius-sm);
  background: rgba(var(--topic-rgb), 0.14);
  color: var(--topic-ink) !important;
  font-size: var(--font-size-body-sm);
  line-height: 1.25;
  transition: background-color 0.16s ease, border-color 0.16s ease;
}

.home-topic-tag:hover {
  z-index: 2;
  border-color: rgba(var(--topic-rgb), 0.85);
  background: rgba(var(--topic-rgb), 0.26);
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
  background: rgba(var(--topic-rgb), 0.96);
  color: #0b0b0c;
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
  outline: 2px solid rgba(var(--topic-rgb), 0.7);
  outline-offset: 2px;
}

/* About */
#intro {
  font-size: var(--font-size-body-xl);
  line-height: 1.65;
}

#intro p {
  margin: 0 0 1em;
}

#intro p:last-child {
  margin-bottom: 0;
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
  margin-top: 22px;
}

.about-detail-btn {
  padding: 7px 14px;
}

/* Latest highlight: one entry, marked by the same accent line as the active contents link. */
.home-latest {
  padding: 2px 0 2px 18px;
  border-left: 2px solid color-mix(in srgb, var(--link-color) 75%, transparent);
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
  margin: 0;
  font-family: var(--content-heading-font);
  font-size: clamp(1.45rem, 2vw, 1.9rem);
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.home-latest-summary {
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
    padding: 10px 8px 28px;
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

  .home-panel {
    padding: 18px;
  }
}
</style>
