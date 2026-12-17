#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-sop-generator"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Document a repeatable operational, HR, finance, customer support, or technical workflow from scratch"
  printf '%s\n' "2. Turn messy meeting notes, voice transcripts, or chat threads into a formal SOP"
  printf '%s\n' "3. Standardize handoffs across multiple teams using a RACI matrix and clear SLAs"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
