# Inputs: $pr[0] and $base[0] are arrays of open code scanning alerts for the PR merge ref and for main.
# Output: serious PR alerts (error level, or security severity high/critical) with no matching alert on main.
# An alert matches by rule, file and message; line numbers are ignored because they move with edits.
def serious:
  .rule.severity == "error" or ((.rule.security_severity_level // "") | IN("high", "critical"));
def key:
  [.rule.id, .most_recent_instance.location.path, .most_recent_instance.message.text] | join("\u001f");
($base[0] | map(key)) as $known
| [$pr[0][] | select(serious and (key | IN($known[]) | not))]
