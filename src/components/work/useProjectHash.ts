"use client";

import { useSyncExternalStore } from "react";
import { findProject, type Project } from "@/content/projects";

const PREFIX = "#work/";
const CHANGE = "portfolio:project";

const subscribe = (notify: () => void) => {
  window.addEventListener("popstate", notify);
  window.addEventListener("hashchange", notify);
  window.addEventListener(CHANGE, notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener("hashchange", notify);
    window.removeEventListener(CHANGE, notify);
  };
};
const read = () => (location.hash.startsWith(PREFIX) ? location.hash.slice(PREFIX.length) : "");
const announce = () => window.dispatchEvent(new Event(CHANGE));

/** The open project lives in the URL hash, so each one can be shared and the browser's Back button closes it. */
export function useOpenProject(): Project | undefined {
  return findProject(useSyncExternalStore(subscribe, read, () => ""));
}

export function openProject(slug: string) {
  const url = `${PREFIX}${slug}`;
  if (read()) history.replaceState(history.state, "", url);
  else history.pushState({ ...history.state, projectOverlay: true }, "", url);
  announce();
}

export function closeProject() {
  if (!read()) return;
  if (history.state?.projectOverlay) return history.back();
  history.replaceState(history.state, "", location.pathname + location.search);
  announce();
}
