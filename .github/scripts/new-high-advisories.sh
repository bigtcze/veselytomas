#!/usr/bin/env bash
# Usage: new-high-advisories.sh <base-audit.json> <head-audit.json>
# Prints each high or critical advisory present in head but not in base, and exits 1 if there is any.
# Advisories are identified by URL, or by package and range when a URL is missing.
# npm audit fails closed: an error field, a missing or unreadable report, or an unexpected shape is an error.
set -euo pipefail

usage_error() { echo "::error::$1" >&2; exit 2; }
[ "$#" -eq 2 ] || usage_error "usage: new-high-advisories.sh <base-audit.json> <head-audit.json>"
for f in "$1" "$2"; do
  jq -e 'has("vulnerabilities") and has("metadata") and (.error == null)' "$f" >/dev/null \
    || usage_error "npm audit report is missing or failed: $f"
done

# Keys of high or critical advisories in one report. Each advisory object in via[] has url, name and severity.
keys() {
  jq -r '
    .vulnerabilities[]
    | .name as $pkg
    | .via[]
    | select(type == "object" and (.severity == "high" or .severity == "critical"))
    | "\(.severity)\t\($pkg)\t\(.url // "\(.name)")"
  ' "$1" | sort -u
}

base_keys=$(keys "$1")
head_keys=$(keys "$2")
new=$(comm -13 <(cut -f2- <<< "$base_keys" | sort -u) <(cut -f2- <<< "$head_keys" | sort -u) || true)
[ -n "$new" ] || exit 0

while IFS=$'\t' read -r pkg url; do
  severity=$(awk -F'\t' -v p="$pkg" -v u="$url" '$2 == p && $3 == u { print $1; exit }' <<< "$head_keys")
  echo "::error::New $severity advisory in $pkg: $url"
done <<< "$new"
exit 1
