import { expect, it, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import { createRouter, createWebHistory } from "vue-router";
import BackLink from "../../src/components/ui/BackLink.vue";

// Web history, unlike memory history, records the previous in-site page as the browser does.
async function visit(paths: string[]) {
  const router = createRouter({
    history: createWebHistory(),
    routes: [{ path: "/:pathMatch(.*)*", component: { template: "<div />" } }],
  });
  for (const path of paths) await router.push(path);
  const wrapper = mount(BackLink, {
    props: { fallback: "/about", fallbackLabel: "Back to About" },
    global: { plugins: [router] },
  });
  return { router, wrapper };
}

it("returns to the page the visitor came from and names it", async () => {
  const { router, wrapper } = await visit(["/publications", "/about/cv"]);
  expect(wrapper.text()).toContain("Back to Publications");
  await wrapper.trigger("click");
  await vi.waitFor(() => expect(router.currentRoute.value.path).toBe("/publications"));
});

it("says only Back when the previous page has no short name", async () => {
  const { wrapper } = await visit(["/software/vcf-rdfizer", "/about/cv"]);
  expect(wrapper.text()).toMatch(/Back$/);
});

it("leads to the fallback page when the visit started here", async () => {
  window.history.replaceState(null, "", "/");
  const router = createRouter({
    history: createWebHistory(),
    routes: [{ path: "/:pathMatch(.*)*", component: { template: "<div />" } }],
  });
  await router.replace("/about/cv");
  const wrapper = mount(BackLink, {
    props: { fallback: "/about", fallbackLabel: "Back to About" },
    global: { plugins: [router] },
  });
  expect(wrapper.text()).toContain("Back to About");
  expect(wrapper.attributes("href")).toBe("/about");
  await wrapper.trigger("click", { metaKey: true });
  expect(router.currentRoute.value.path).toBe("/about/cv");
  await wrapper.trigger("click");
  await flushPromises();
  expect(router.currentRoute.value.path).toBe("/about");
});
