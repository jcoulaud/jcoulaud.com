// Shapes the projects for the page at build time.
import { existsSync } from "node:fs";
import { ordered, projects, sections, slug, type Project } from "../data/projects";

export interface Entry {
  project: Project;
  /** The position on the page, counted down from the total, as "24". */
  number: string;
  /** The status as shown on the page, as "Sold 2017". */
  status: string;
  /** From 0.2 to 1: older projects fade, because I don't remember most of them. */
  memory: number;
  shot?: string;
  icon?: string;
  /** The preview background, as the arguments of a CSS gradient. */
  tint: string;
}

export interface Section {
  status: Project["status"];
  label: string;
  entries: Entry[];
}

const years = projects.map((p) => p.year);
const newest = Math.max(...years);
const oldest = Math.min(...years);

function memory(p: Project) {
  if (p.status === "active") return 1;
  const age = (newest - p.year) / (newest - oldest || 1);
  const penalty = p.status === "discontinued" ? 0.3 : 0.12;
  return Math.max(0.2, +(1 - age * 0.7 - penalty).toFixed(2));
}

function entry(p: Project, label: string): Entry {
  const shot = `/shots/${slug(p)}.jpg`;
  return {
    project: p,
    number: String(ordered.length - ordered.indexOf(p)).padStart(2, "0"),
    status: p.status === "acquired" && p.sold ? `${label} ${p.sold}` : label,
    memory: memory(p),
    shot: existsSync(`public${shot}`) ? shot : undefined,
    icon: p.icon && `/icons/${p.icon}`,
    tint: (p.tint ?? ["#d6d3cc", "#a8a49b"]).join(", "),
  };
}

/** The sections of the page, in order, without the empty ones. */
export const catalog: Section[] = sections
  .map(({ status, label }) => ({
    status,
    label,
    entries: projects.filter((p) => p.status === status).map((p) => entry(p, label)),
  }))
  .filter((s) => s.entries.length > 0);
