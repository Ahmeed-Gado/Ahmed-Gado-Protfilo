export const skillGroups = [
  { id: "languages", label: "Languages", skills: ["JavaScript", "TypeScript", "PHP", "Python", "Java", "SQL", "HTML", "CSS"] },
  { id: "frontend", label: "Frontend", skills: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "React Native", "Expo", "Flutter"] },
  { id: "backend", label: "Backend", skills: ["Node.js", "Express", "Laravel", "FastAPI", "REST APIs", "RBAC"] },
  { id: "database", label: "Database and cloud", skills: ["PostgreSQL", "Firebase", "Vercel", "Docker"] },
  { id: "ai", label: "AI", skills: ["Claude Code", "OpenAI API", "n8n", "Telegram bots"] },
  { id: "tools", label: "Tools", skills: ["Odoo", "Excel", "Git", "GitHub", "CI/CD", "Postman", "pytest", "Code review", "Security review"] },
] as const;

export type SkillGroupId = (typeof skillGroups)[number]["id"];
