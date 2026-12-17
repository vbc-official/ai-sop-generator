import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-sop-generator",
  "title": "AI SOP Generator - Document clear Standard Operating Procedures with RACI roles, step checklists, and QA gates | Xây dựng quy trình vận hành chuẩn SOP kèm phân quyền RACI và tiêu chí kiểm soát chất lượng",
  "description": "Document clear Standard Operating Procedures with RACI roles, step checklists, and QA gates. Xây dựng quy trình vận hành chuẩn SOP kèm phân quyền RACI và tiêu chí kiểm soát chất lượng. Target: Operations, HR, Team Leads / Vận hành, Nhân sự, Quản lý.",
  "prompts": [
    "Document a repeatable operational, HR, finance, customer support, or technical workflow from scratch",
    "Turn messy meeting notes, voice transcripts, or chat threads into a formal SOP",
    "Standardize handoffs across multiple teams using a RACI matrix and clear SLAs"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
