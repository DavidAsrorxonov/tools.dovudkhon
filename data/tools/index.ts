import { Tool } from "@/types/tool";
import { jsonLens } from "./json-lens";
import { repath } from "./repath";
import { siftforge } from "./siftforge";

export const tools = {
  repath,
  "json-lens": jsonLens,
  siftforge,
} satisfies Record<string, Tool>;

export type ToolSlug = keyof typeof tools;
