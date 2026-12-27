export const skillColors: Record<string, string> = {
  js: "#F7DF1E",
  ts: "#5FA8FF",
  react: "#61DAFB",
  next: "#E5E7EB",
  html: "#F16529",
  css: "#33A9DC",
  tailwind: "#38BDF8",
  bootstrap: "#A78BFA",
  styled: "#DB7093",
  modules: "#7EE6C6",
  vanilla: "#F2C27F",
  git: "#F05032",
  figma: "#A259FF",
  responsive: "#7EE6C6",
};

const tagColors: Record<string, string> = {
  javascript: "#F7DF1E",
  js: "#F7DF1E",
  typescript: "#5FA8FF",
  ts: "#5FA8FF",
  react: "#61DAFB",
  "next.js": "#E5E7EB",
  nextjs: "#E5E7EB",
  html5: "#F16529",
  html: "#F16529",
  css3: "#33A9DC",
  css: "#33A9DC",
  "tailwind css": "#38BDF8",
  tailwindcss: "#38BDF8",
  tailwind: "#38BDF8",
  bootstrap: "#A78BFA",
  "styled components": "#DB7093",
  styled: "#DB7093",
  "css modules": "#7EE6C6",
  modules: "#7EE6C6",
  "vanilla css": "#F2C27F",
  vanilla: "#F2C27F",
  git: "#F05032",
  figma: "#A259FF",
  "responsive design": "#7EE6C6",
  responsive: "#7EE6C6",
  "ui design": "#FF8FA3",
  dashboard: "#FFB86C",
  landing: "#C792EA",
  branding: "#F778BA",
  portfolio: "#8BE9FD",
  "dark ui": "#9DA9FF",
  "web app": "#56D4DD",
  ux: "#F2C27F",
  marketing: "#FF9F68",
  design: "#E879F9",
};

const fallbackPalette = [
  "#7EE6C6",
  "#61DAFB",
  "#F7DF1E",
  "#A78BFA",
  "#FF8FA3",
  "#38BDF8",
  "#F2C27F",
  "#F16529",
  "#DB7093",
  "#8BE9FD",
  "#C792EA",
  "#FFB86C",
];

export function getTagColor(tag: string): string {
  const key = tag.trim().toLowerCase();
  if (tagColors[key]) return tagColors[key];

  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return fallbackPalette[hash % fallbackPalette.length];
}

const tagIcons: Record<string, string> = {
  javascript: "js",
  js: "js",
  typescript: "ts",
  ts: "ts",
  react: "react",
  "next.js": "next",
  nextjs: "next",
  html5: "html",
  html: "html",
  css3: "css",
  css: "css",
  "tailwind css": "tailwind",
  tailwindcss: "tailwind",
  tailwind: "tailwind",
  bootstrap: "bootstrap",
  "styled components": "styled",
  styled: "styled",
  "css modules": "modules",
  modules: "modules",
  "vanilla css": "vanilla",
  vanilla: "vanilla",
  git: "git",
  figma: "figma",
  "responsive design": "responsive",
  responsive: "responsive",
};

export function getSkillIconKey(tag: string): string | undefined {
  return tagIcons[tag.trim().toLowerCase()];
}
