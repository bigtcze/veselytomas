#!/usr/bin/env bash
# Usage: check-release-notes.sh <tag> <notes-file>
# Exits 1 when the first line is not "# <tag>" or when no "## <title>" section has a non-blank title.
# Section names are free, because the notes are generated outside this repository.
# A missing notes file or a usage error exits 2 (fail closed).
set -euo pipefail

[ "$#" -eq 2 ] || { echo "::error::usage: $0 <tag> <notes-file>" >&2; exit 2; }
tag=$1
notes=$2
[ -f "$notes" ] || { echo "::error::release notes file is missing: $notes" >&2; exit 2; }

if [ "$(head -n 1 "$notes")" != "# $tag" ]; then
  echo "::error::Release notes for $tag must start with \"# $tag\" on the first line" >&2
  exit 1
fi
if ! grep -Eq '^##[[:blank:]]+[^[:blank:]]' "$notes"; then
  echo "::error::Release notes for $tag need at least one \"## <title>\" section" >&2
  exit 1
fi
