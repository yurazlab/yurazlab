import { readFile } from "node:fs/promises";
import path from "node:path";
import { groups, projects } from "@/data/projects";

// Подробная справка для нейросетей. Собирается из того же каталога, что и страницы
// сайта, поэтому не расходится с ними. Основа — public/llms.txt.
export const dynamic = "force-static";

const siteUrl = "https://yurazlab.ru";

export async function GET() {
  const base = await readFile(path.join(process.cwd(), "public", "llms.txt"), "utf8");
  const lines: string[] = [base.replace(/^Подробная версия для нейросетей:.*\n\n?/m, "").trimEnd(), "", "## Подробно о кейсах", ""];

  for (const project of projects.filter((p) => p.caseSlug && p.details)) {
    const d = project.details!;
    lines.push(`### ${project.title}`, "", `Страница: ${siteUrl}/cases/${project.caseSlug}`, `Статус: ${project.stage}.`, "");
    lines.push(`Задача: ${d.problem}`, "", `Результат: ${d.result}`, "", `Роль Юрия: ${d.role}`, "", `Границы: ${d.limit}`, "");
  }

  lines.push("## Каталог проектов", "", `Полный каталог с фильтрами: ${siteUrl}/projects. Статусы указаны честно: часть проектов — внутренние инструменты, прототипы или архив.`, "");
  for (const group of groups.filter((g) => g.id !== "all")) {
    const items = projects.filter((p) => p.group === group.id);
    if (!items.length) continue;
    lines.push(`### ${group.label}`, "");
    for (const p of items) lines.push(`- ${p.title} — ${p.purpose} Статус: ${p.stage}.${p.note ? ` ${p.note}` : ""}`);
    lines.push("");
  }

  return new Response(lines.join("\n").trimEnd() + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
