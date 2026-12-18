#!/usr/bin/env bash
# Anexa cada prompt enviado ao Claude Code em PROMPTS.md (ignora comandos /slash).
arquivo="${CLAUDE_PROJECT_DIR:-.}/PROMPTS.md"
prompt="$(jq -r '.prompt // empty')"
[ -z "$prompt" ] && exit 0
case "$prompt" in /*) exit 0 ;; esac
{
  printf '\n### %s\n\n' "$(date '+%Y-%m-%d %H:%M')"
  printf '%s\n' "$prompt" | sed 's/^/> /'
} >> "$arquivo"
