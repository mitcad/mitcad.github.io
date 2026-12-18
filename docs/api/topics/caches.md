# Caches

## Memory cache and diagnostics

Beyond it the results used longest ago go, except those the document's results and its preview hold; with a result store they come back from there. Each feature keeps at most eight results whatever the budget; without a budget (the default) nothing else goes.

| Command / query | Fields | Result |
|---|---|---|
| `clear_cache` |  | drops the cached results the document's results and preview do not hold: `results`, `bytes`. No undo step, the revision stays |
| `cache` query | `disk` (default false: also read what the store's files hold) | `memory`: `bytes`, `budget` (null for none), `used` (bytes / budget), `results`, `features`, `lookups`, `hits`, `misses`, `restored` (from the store), `evicted`, `evicted_bytes`, `by_feature` (`uid`, `name`, `type`, `results`, `bytes`; the largest first), `by_type` (`type`, `features`, `results`, `bytes`); `store` (null without one): `dir`, `build_id` and what the stores of this process did: `lookups`, `hits`, `misses`, `damaged`, `other_build`, `read_bytes`, `read_ms`, `writes`, `write_bytes`, `write_ms`, `write_errors`, and with `disk` its `disk`: `files`, `bytes`, `other_builds` {`files`, `bytes`}, `damaged`, `by_document` (`document`, `features`, `results`, `bytes`), `by_feature` (`document`, `uid`, `name`, `type`, `results`, `bytes`), `by_type`, the largest first; `last_recompute`: `evaluated`, `restored`, `cached`, `evaluate_ms`, `restore_ms`, `features` in timeline order (`uid`, `name`, `type`, `source`: `evaluated`, `store`, `cache`, `suppressed` or `rolled_back`; `ms`: how long it took now; `evaluated_ms`: how long its evaluation took) |

`mitcad-cli info <file> --diagnostics` prints it (`Cache: {...}`, with `disk`).
