import {
  siClaudecode, siCss, siDocker, siExpo, siExpress, siFastapi, siFirebase, siFlutter, siGit, siGithub, siHtml5, siJavascript, siLaravel, siN8n, siNextdotjs, siNodedotjs, siOdoo,
  siOpenjdk, siPhp, siPostgresql, siPostman, siPytest, siPython, siReact, siShadcnui, siTailwindcss, siTelegram, siTypescript, siVercel, type SimpleIcon,
} from "simple-icons";

const icons: Record<string, SimpleIcon> = {
  JavaScript: siJavascript, TypeScript: siTypescript, PHP: siPhp, Python: siPython, Java: siOpenjdk, HTML: siHtml5, CSS: siCss,
  React: siReact, "Next.js": siNextdotjs, "Tailwind CSS": siTailwindcss, "shadcn/ui": siShadcnui, "React Native": siReact, Expo: siExpo, Flutter: siFlutter,
  "Node.js": siNodedotjs, Express: siExpress, Laravel: siLaravel, FastAPI: siFastapi,
  PostgreSQL: siPostgresql, Firebase: siFirebase, Vercel: siVercel, Docker: siDocker,
  "Claude Code": siClaudecode, n8n: siN8n, "Telegram bots": siTelegram, Odoo: siOdoo, Git: siGit, GitHub: siGithub, Postman: siPostman, pytest: siPytest,
};

/** Real product marks in their own colours; skills without one (SQL, RBAC) stay as plain type. */
export function SkillIcon({ name }: { name: string }) {
  const icon = icons[name];
  if (!icon) return null;
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[0.72em] shrink-0" fill={`#${icon.hex}`}><path d={icon.path} /></svg>;
}
