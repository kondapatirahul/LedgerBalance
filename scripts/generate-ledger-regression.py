"""Generate deterministic synthetic ledger regression cases with an independent integer oracle."""
from collections import Counter
from datetime import date, timedelta
from pathlib import Path
import json
import random

ROOT = Path(__file__).resolve().parents[1] / "tests" / "fixtures"
ROOT.mkdir(parents=True, exist_ok=True)
RNG = random.Random(20261218)

def js(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))

def scenario(i):
    start = date(2023 + i % 5, 1 + i % 12, 25 + i % 4)
    days = [(start + timedelta(days=offset)).isoformat() for offset in range(10)]
    # Alternate ordinary, penny-sized and high-value synthetic balances.
    limit = [100, 100_000, 100_000_000, 999_999_999_999][i % 4]
    a, b = RNG.randint(5, limit), RNG.randint(5, limit)
    transfer = RNG.randint(1, a)
    withdrawal = RNG.randint(1, b + transfer)
    replenish = RNG.randint(1, limit)
    reverse = RNG.randint(1, b + transfer - withdrawal + replenish)
    final = RNG.randint(1, a - transfer + reverse)
    ops = [
        ["deposit", "a", "", a, days[0]],
        ["deposit", "b", "", b, days[1]],
        ["transfer", "a", "b", transfer, days[2]],
        ["withdrawal", "b", "", withdrawal, days[3]],
        ["deposit", "b", "", replenish, days[4]],
        ["transfer", "b", "a", reverse, days[5]],
        ["withdrawal", "a", "", final, days[6]],
    ]
    if i % 3 == 0:
        ops.append(["deposit", "c", "", RNG.randint(1, limit), days[7]])
    else:
        ops.append(["deposit", "a", "", RNG.randint(1, limit), days[7]])
    legs = []
    balances = dict(a=0,b=0,c=0)
    inflow = outflow = 0
    flow = {}
    for index, (kind, source, destination, amount, day) in enumerate(ops):
        delta = amount if kind == "deposit" else -amount
        changes = [(source, delta)]
        if kind == "transfer":
            changes.append((destination, amount))
        else:
            month = day[:7]
            totals = flow.setdefault(month, [0,0])
            if kind == "deposit":
                inflow += amount
                totals[0] += amount
            else:
                outflow += amount
                totals[1] += amount
        for j, (account, change) in enumerate(changes):
            balances[account] += change
            legs.append((f"m{index}:{j+1}", account, day, change))
    account = ["a", "b", "c"][i % 3]
    from_day = days[i % 4]
    to_day = days[4 + i % 4]
    opening = sum(l[3] for l in legs if l[1] == account and l[2] < from_day)
    selected = [l for l in legs if l[1] == account and from_day <= l[2] <= to_day]
    closing = opening + sum(l[3] for l in selected)
    min_paise = [0, 1, limit // 4][i % 3]
    max_paise = max(min_paise, limit // 2)
    matching = [l[0] for l in legs if min_paise <= abs(l[3]) <= max_paise]
    # Include exact, absent, and ambiguous statement matches.
    local = [l for l in legs if l[1] == "a"]
    imported = [[f"r{j}", l[2], l[3]] for j,l in enumerate(local)]
    if i % 5 == 1:
        imported.pop(1)
    if i % 5 == 2:
        imported.append(["extra", days[7], 1])
    if i % 5 == 3:
        imported.append(["duplicate", imported[0][1], imported[0][2]])
    if i % 5 == 4:
        imported[0][2] += 1
    first = min(r[1] for r in imported)
    last = max(r[1] for r in imported)
    relevant = [l for l in local if first <= l[2] <= last]
    count_ext = Counter((r[1],r[2]) for r in imported)
    count_local = Counter((l[2],l[3]) for l in relevant)
    keys = count_ext.keys() | count_local.keys()
    matched = sum(count_ext[k] == count_local[k] == 1 for k in keys)
    ambiguous = sum(bool(count_ext[k] and count_local[k]) and (count_ext[k]!=1 or count_local[k]!=1) for k in keys)
    missing_local = sum(count_ext[k] for k in keys if not count_local[k])
    missing_ext = sum(count_local[k] for k in keys if not count_ext[k])
    return {
        "id": f"regression-{i:04d}",
        "operations": ops,
        "account": account,
        "from": from_day,
        "to": to_day,
        "opening": opening,
        "closing": closing,
        "statementIds": [l[0] for l in selected],
        "balances": balances,
        "inflow": inflow,
        "outflow": outflow,
        "minPaise": min_paise,
        "maxPaise": max_paise,
        "matchingIds": matching,
        "monthly": [[m,*v,v[0]-v[1]] for m,v in sorted(flow.items(),reverse=True)],
        "imported": imported,
        "reconciliation": [matched,ambiguous,missing_local,missing_ext,sum(r[2] for r in imported)-sum(l[3] for l in relevant)]
    }

def format_case(case):
    lines = ["  {"]
    for key,value in case.items():
        if key in ("operations","monthly","imported"):
            lines.append(f"    {key}: [")
            lines.extend(f"      {js(item)}," for item in value)
            lines.append("    ],")
        else:
            lines.append(f"    {key}: {js(value)},")
    lines.append("  },")
    return "\n".join(lines)

# Separate deterministic shards keep review and running individual groups simple.
for shard in range(15):
    cases = [scenario(i) for i in range(shard*40,(shard+1)*40)]
    path = ROOT / f"ledger-regression-{shard+1:02d}.js"
    path.write_text("export default [\n"+"\n".join(map(format_case,cases))+"\n]\n", encoding="utf-8")
