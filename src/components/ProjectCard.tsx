"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { fadeUp } from "@/lib/motion";

export type ProjectView = "grid" | "list";

export function ProjectCard({ project, view = "grid" }: { project: Project; view?: ProjectView }) {
  const Icon = project.icon;

  if (view === "list") {
    return (
      <motion.div variants={fadeUp}>
        <Link
          href={`/projects/${project.slug}`}
          className="group flex items-start gap-4 rounded-lg border border-border bg-background p-4 transition-all duration-200 hover:border-accent hover:shadow-[0_4px_24px_-8px_rgba(28,25,23,0.12)] md:items-center md:gap-6 md:p-5"
        >
          <div className="flex size-11 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-ink-secondary">
            <Icon className="size-5" aria-hidden="true" />
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-lg font-semibold tracking-tight text-ink">{project.title}</h3>
              <span className="text-xs font-medium text-muted">{project.industry}</span>
            </div>
            <p className="text-sm text-ink-secondary">{project.description}</p>
          </div>

          <ArrowUpRight
            className="size-4 shrink-0 text-ink transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-strong"
            aria-hidden="true"
          />
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div variants={fadeUp} className="h-full">
      <Link
        href={`/projects/${project.slug}`}
        className="group flex h-full flex-col gap-5 rounded-lg border border-border bg-background p-6 transition-all duration-200 hover:border-accent hover:shadow-[0_4px_24px_-8px_rgba(28,25,23,0.12)] md:p-8"
      >
        <div className="flex size-11 items-center justify-center rounded-md border border-border bg-surface text-ink-secondary">
          <Icon className="size-5" aria-hidden="true" />
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-semibold tracking-tight text-ink">{project.title}</h3>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-muted">
            <span>{project.industry}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
          </div>
        </div>

        <p className="text-base text-ink-secondary">{project.description}</p>

        <p className="text-sm text-ink-secondary">
          <span className="font-semibold text-ink">Impact </span>
          {project.impact}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-surface px-2.5 py-1 font-plex text-xs text-ink-secondary"
            >
              {tag}
            </span>
          ))}
        </div>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-ink transition-colors group-hover:text-accent-strong">
          View project
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </Link>
    </motion.div>
  );
}
