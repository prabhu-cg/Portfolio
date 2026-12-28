"use client";

import { useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { LayoutGrid, List, PackagePlus } from "lucide-react";
import { ProjectCard, type ProjectView } from "@/components/ProjectCard";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { UnderlineTabs } from "@/components/ui/UnderlineTabs";
import { staggerChildren, viewportOnce, fadeUp } from "@/lib/motion";
import {
  projects,
  projectCategories,
  sideProjectCategories,
  type ProjectCategory,
  type SideProjectCategory,
} from "@/content/projects";
import { cn } from "@/lib/utils";

const emptyStateCopy: Record<string, string> = {
  Applications: "More applications coming soon.",
  Tools: "More tools coming soon.",
  Plugins: "More plugins coming soon.",
  Enterprise: "More projects coming soon.",
};

const viewKey = "projects-view";
const viewListeners = new Set<() => void>();
// Held in memory too, so switching still works when storage is blocked.
let chosenView: ProjectView | null = null;

const subscribeToView = (listener: () => void) => {
  viewListeners.add(listener);
  return () => viewListeners.delete(listener);
};
const readView = (): ProjectView => {
  if (chosenView) return chosenView;
  try {
    return window.localStorage.getItem(viewKey) === "list" ? "list" : "grid";
  } catch {
    return "grid";
  }
};
const saveView = (view: ProjectView) => {
  chosenView = view;
  try {
    window.localStorage.setItem(viewKey, view);
  } catch {}
  viewListeners.forEach((listener) => listener());
};

function syncTab(tab: string) {
  const url = new URL(window.location.href);
  url.searchParams.set("tab", tab);
  window.history.replaceState(null, "", url);
}

const subscribeToUrl = () => () => {};
const readTab = () => new URLSearchParams(window.location.search).get("tab")?.toLowerCase() ?? "";

export function ProjectGrid() {
  // Restore the tab from ?tab= so "Back to projects" lands where the visitor left.
  const urlTab = useSyncExternalStore(subscribeToUrl, readTab, () => "");
  const [picked, setPicked] = useState<string | null>(null);
  const tab = picked ?? urlTab;
  const view = useSyncExternalStore(subscribeToView, readView, (): ProjectView => "grid");

  const subcategory: SideProjectCategory =
    sideProjectCategories.find((value) => value.toLowerCase() === tab) ?? "Applications";
  const category: ProjectCategory = tab === "enterprise" ? "Enterprise" : "Side Projects";

  const pick = (next: string) => {
    setPicked(next);
    syncTab(next);
  };
  const selectCategory = (value: ProjectCategory) =>
    pick(value === "Enterprise" ? "enterprise" : subcategory.toLowerCase());
  const selectSubcategory = (value: SideProjectCategory) => pick(value.toLowerCase());

  const isSideProjects = category === "Side Projects";

  const visibleProjects = projects
    .filter((project) =>
      isSideProjects
        ? project.category === "Side Projects" && project.subcategory === subcategory
        : project.category === "Enterprise"
    )
    .sort((a, b) => a.title.localeCompare(b.title));

  const categoryCounts = projectCategories.reduce<Record<ProjectCategory, number>>(
    (counts, value) => {
      counts[value] = projects.filter((project) => project.category === value).length;
      return counts;
    },
    {} as Record<ProjectCategory, number>
  );

  const subcategoryCounts = sideProjectCategories.reduce<Record<SideProjectCategory, number>>(
    (counts, value) => {
      counts[value] = projects.filter(
        (project) => project.category === "Side Projects" && project.subcategory === value
      ).length;
      return counts;
    },
    {} as Record<SideProjectCategory, number>
  );

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerChildren(0.08)}
      className="flex flex-col gap-10"
    >
      <motion.div variants={fadeUp} className="flex flex-col gap-6">
        <SegmentedControl
          layoutId="project-category"
          aria-label="Project category"
          className="mx-auto"
          options={projectCategories.map((value) => ({ label: value, value, count: categoryCounts[value] }))}
          value={category}
          onChange={selectCategory}
        />

        <div
          className={cn(
            "flex flex-wrap items-center justify-end gap-x-6 gap-y-3",
            isSideProjects && "sm:border-b sm:border-border"
          )}
        >
          {isSideProjects && (
            <div className="w-full sm:mr-auto sm:-mb-px sm:w-auto">
              <UnderlineTabs
                layoutId="side-project-subcategory"
                aria-label="Side project type"
                options={sideProjectCategories.map((value) => ({ label: value, value, count: subcategoryCounts[value] }))}
                value={subcategory}
                onChange={selectSubcategory}
              />
            </div>
          )}
          <SegmentedControl<ProjectView>
            layoutId="project-view"
            aria-label="Project layout"
            size="sm"
            className={cn(isSideProjects && "sm:mb-2")}
            options={[
              { label: "Grid", value: "grid", icon: <LayoutGrid className="size-3.5" aria-hidden="true" /> },
              { label: "List", value: "list", icon: <List className="size-3.5" aria-hidden="true" /> },
            ]}
            value={view}
            onChange={saveView}
          />
        </div>
      </motion.div>

      <motion.div
        key={`${isSideProjects ? `Side Projects-${subcategory}` : "Enterprise"}-${view}`}
        initial="hidden"
        animate="visible"
        variants={staggerChildren(0.06)}
      >
        {visibleProjects.length > 0 ? (
          <div
            className={view === "grid" ? "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" : "flex flex-col gap-3"}
          >
            {visibleProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} view={view} />
            ))}
          </div>
        ) : (
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border bg-surface px-6 py-14 text-center"
          >
            <span className="flex size-11 items-center justify-center rounded-md border border-border bg-background text-ink-secondary">
              <PackagePlus className="size-5" aria-hidden="true" />
            </span>
            <p className="text-base text-ink-secondary">
              {emptyStateCopy[isSideProjects ? subcategory : category]}
            </p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
