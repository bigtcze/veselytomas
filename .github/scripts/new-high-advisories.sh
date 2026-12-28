#!/usr/bin/env bash
# Usage: new-high-advisories.sh <base-audit.json> <head-audit.json>
# Exits 1 and lists each high or critical advisory in head that base does not have.
# An advisory is keyed by package and URL, or by package, title and range when it has no URL.
# A missing, errored or malformed report exits 2 (fail closed).
set -euo pipefail

[ "$#" -eq 2 ] || { echo "::error::usage: $0 <base-audit.json> <head-audit.json>" >&2; exit 2; }
for report in "$1" "$2"; do
  jq -e '(.error == null) and (.vulnerabilities | type == "object") and has("metadata")' "$report" >/dev/null 2>&1 \
    || { echo "::error::npm audit report is missing, failed or malformed: $report" >&2; exit 2; }
done

new=$(jq -c -n --slurpfile base "$1" --slurpfile head "$2" '
  def serious: .severity == "high" or .severity == "critical";
  # `//` keeps "" as a value, so test for an empty URL explicitly.
  def ident: if (.url // "") != "" then .url else "\(.title // "") \(.range // "")" end;
  def advisories:
    .vulnerabilities[] as $pkg
    | $pkg.via[]
    | select(type == "object" and serious)
    | { package: $pkg.name, severity, ident: ident, key: ($pkg.name + " " + ident) };
  ($base[0] | [advisories.key]) as $known
  | [$head[0] | advisories | select(.key as $k | any($known[]; . == $k) | not)]
')

if [ "$new" != "[]" ]; then
  jq -r '.[] | "::error::New \(.severity) advisory in \(.package): \(.ident)"' <<< "$new"
  exit 1
fi
