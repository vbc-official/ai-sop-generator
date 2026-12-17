#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
