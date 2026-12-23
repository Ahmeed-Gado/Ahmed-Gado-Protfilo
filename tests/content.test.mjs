import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { certificates, roles } from "../src/content/career.ts";
import { profile } from "../src/content/profile.ts";
import { allProjects, findProject } from "../src/content/projects.ts";

const inPublic = (src) => existsSync(new URL(`../public${src}`, import.meta.url));

test("project slugs are unique and resolvable", () => {
  assert.equal(new Set(allProjects.map((p) => p.slug)).size, allProjects.length);
  for (const p of allProjects) assert.equal(findProject(p.slug), p);
  assert.equal(findProject("missing"), undefined);
});

test("every project has artwork: an image that exists, or a figure", () => {
  for (const p of allProjects) {
    assert.ok(p.image || p.figure, p.slug);
    if (p.image) assert.ok(inPublic(p.image.src) && p.image.alt, p.slug);
  }
});

test("resume, portrait and certificate files exist", () => {
  assert.ok(inPublic(profile.resume.href));
  assert.ok(inPublic("/about/portrait.webp"));
  for (const c of certificates) assert.ok(inPublic(c.image), c.title);
});

test("external links use https", () => {
  const links = [...allProjects.flatMap((p) => p.links.map((l) => l.href)), ...roles.flatMap((r) => r.href ?? [])];
  for (const href of links) assert.equal(new URL(href).protocol, "https:");
});
