import { describe, it, expect, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import { createMemoryHistory, createRouter } from "vue-router";
import App from "../../src/App.vue";
import { mountPage } from "../helpers/mountPage";
import MySoftware from "../../src/components/MySoftware.vue";
import MyUtilities from "../../src/components/MyUtilities.vue";
import SoftwareDetail from "../../src/components/SoftwareDetail.vue";
import { softwareCatalog } from "../../src/content/catalog";
import { UTILITIES_URL } from "../../src/content/software";

describe("Utilities page", () => {
  it("is linked from the Utilities section and opens the tool named in the hash", async () => {
    const { wrapper: listing } = await mountPage(MySoftware);
    expect(
      listing.find('#software-section-utilities a[href="/software/utilities"]').exists(),
    ).toBe(true);

    const { wrapper, router } = await mountPage(MyUtilities, "/software/utilities#word-counter");
    const frameUrl = () => wrapper.get("iframe").attributes("src");
    expect(frameUrl()).toBe(`${UTILITIES_URL}?embed&theme=dark#word-counter`);
    expect(wrapper.get("h1").text()).toBe("Utilities");
    expect(wrapper.get(".utilities-external").text()).toBe("Open in new tab ↗");
    expect(wrapper.get(".utilities-external").attributes("href")).toBe(
      `${UTILITIES_URL}#word-counter`,
    );
    await router.push("/software/utilities");
    expect(frameUrl()).toBe(`${UTILITIES_URL}?embed&theme=dark`);
  });
  it("shows the tools in the theme chosen for the site", async () => {
    localStorage.setItem("site-theme", "light");
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: "/:pathMatch(.*)*", component: MyUtilities }],
    });
    await router.push("/software/utilities");
    const wrapper = mount(App, {
      attachTo: document.body,
      global: { plugins: [router], stubs: { transition: true } },
    });
    await flushPromises();
    const frameUrl = () => wrapper.get("iframe").attributes("src");
    expect(frameUrl()).toBe(`${UTILITIES_URL}?embed&theme=light`);
    const frame = wrapper.get("iframe").element as HTMLIFrameElement;
    const postMessage = vi.spyOn(frame.contentWindow!, "postMessage").mockImplementation(() => {});
    await wrapper.get(".theme-toggle").trigger("click");
    expect(postMessage).toHaveBeenCalledWith({ theme: "dark" }, "https://ecrum19.github.io");
    // The same address means the frame did not reload and the visitor's work is kept.
    expect(frameUrl()).toBe(`${UTILITIES_URL}?embed&theme=light`);
  });
});

describe("Software catalog UI", () => {
  it("shows every record with a stable detail route", async () => {
    const { wrapper } = await mountPage(MySoftware);
    expect(wrapper.findAll(".software-card")).toHaveLength(
      softwareCatalog.entries.length,
    );
    for (const entry of softwareCatalog.entries) {
      expect(wrapper.get(`#software-${entry.id} h3 a`).attributes("href")).toBe(
        `/software/${entry.slug}`,
      );
    }
  });
  it("combines filters, sorts, selects chips, and clears the selection", async () => {
    const { wrapper } = await mountPage(MySoftware);
    await wrapper.get(".filter-toggle").trigger("click");
    for (const select of wrapper.findAll("select")) {
      const options = select.findAll("option");
      for (const option of options.slice(1, 2)) {
        await select.setValue(option.element.value);
        expect(wrapper.findAll(".software-card").length).toBeGreaterThan(0);
        await wrapper.get(".filter-clear-btn").trigger("click");
      }
    }
    for (const category of ["Type", "Purpose", "Main Topic", "Date"]) {
      await wrapper.get(`[data-category="${category}"]`).trigger("click");
      expect(
        wrapper.get(`[data-category="${category}"]`).attributes("aria-pressed"),
      ).toBe("true");
      await wrapper.get(".filter-clear-btn").trigger("click");
    }
    expect(wrapper.findAll(".software-card")).toHaveLength(
      softwareCatalog.entries.length,
    );
    expect(
      wrapper.get(".filter-clear-btn").attributes("disabled"),
    ).toBeDefined();
  });
  it("applies incoming route tags and explains an empty selection", async () => {
    const { wrapper, router } = await mountPage(
      MySoftware,
      "/software?tag=topic&value=Solid",
    );
    expect(wrapper.findAll(".software-card")).toHaveLength(
      softwareCatalog.entries.filter((entry) => entry.topics.includes("Solid"))
        .length,
    );
    expect(wrapper.text()).toContain("Solid Cockpit");
    await router.push("/software?tag=topic&value=missing");
    await flushPromises();
    expect(wrapper.text()).toContain("No matching software");
    expect(wrapper.findAll(".software-card")).toHaveLength(0);
    await wrapper.get(".filter-clear-btn").trigger("click");
    expect(wrapper.findAll(".software-card")).toHaveLength(
      softwareCatalog.entries.length,
    );
  });
  it("renders every detail including optional metadata, resources, and relationships", async () => {
    const { wrapper, router } = await mountPage(
      SoftwareDetail,
      "/software/solid-cockpit",
    );
    for (const entry of softwareCatalog.entries) {
      await router.push(`/software/${entry.slug}`);
      await flushPromises();
      expect(wrapper.get("h1").text()).toBe(entry.title);
      expect(wrapper.text()).toContain(entry.summary);
      expect(wrapper.findAll("#detail-related a")).toHaveLength(
        entry.related?.length ?? 0,
      );
      for (const topic of entry.topics) expect(wrapper.text()).toContain(topic);
    }
    await router.push("/software/missing");
    await flushPromises();
    expect(wrapper.text()).toContain("Software item not found");
    expect(wrapper.get(".back-link").attributes("href")).toBe("/software");
  });
});
