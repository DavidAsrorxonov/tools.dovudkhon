import { Tool } from "@/types/tool";

export const siftforge: Tool = {
  slug: "siftforge",
  name: "Siftforge",
  summary: "A safe, reversible file organizer for your terminal.",
  description: "Preview every move. Undo with one command.",
  icon: "/tools/siftforge/siftforge128x128.svg",
  screenshots: [
    "/tools/siftforge/screenshot-1.png",
    "/tools/siftforge/screenshot-2.png",
  ],
  links: {
    website: "https://siftforge.dovudkhon.com",
    crates: "https://crates.io/crates/siftforge",
    github: "https://github.com/DavidAsrorxonov/siftforge",
  },
  languages: ["TypeScript", "Rust"],
  categories: ["Developer Tools", "CLI", "Organizer"],
  features: [
    "Preview organization plans",
    "Apply organization plans",
    "Classify files by built-in extension rules",
    "Safely rename destination conflicts",
    "Save local operation history",
    "Show operation history",
    "Undo the latest undoable operation",
    "Generate starter configuration",
    "Load and validate YAML configuration",
    "Apply user-defined extension and filename rules",
    "Build GitHub Release binary archives and installers",
  ],
};
