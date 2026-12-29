# `cache`

Gives the statistics of the recompute cache: its memory use, its hits and misses per feature, and on request what its store on disk holds.

A query of [Caches › Memory cache and diagnostics](../topics/caches.md#memory-cache-and-diagnostics). Asked as `{"query": "cache", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `disk` | boolean |  | `false` | no | (default false: also read what the store's files hold) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "disk": true,
  "query": "cache"
}
```

## Result

`memory`: `bytes`, `budget` (null for none), `used` (bytes / budget), `results`, `features`, `lookups`, `hits`, `misses`, `restored` (from the store), `evicted`, `evicted_bytes`, `by_feature` (`uid`, `name`, `type`, `results`, `bytes`; the largest first), `by_type` (`type`, `features`, `results`, `bytes`); `store` (null without one): `dir`, `build_id` and what the stores of this process did: `lookups`, `hits`, `misses`, `damaged`, `other_build`, `read_bytes`, `read_ms`, `writes`, `write_bytes`, `write_ms`, `write_errors`, and with `disk` its `disk`: `files`, `bytes`, `other_builds` {`files`, `bytes`}, `damaged`, `by_document` (`document`, `features`, `results`, `bytes`), `by_feature` (`document`, `uid`, `name`, `type`, `results`, `bytes`), `by_type`, the largest first; `last_recompute`: `evaluated`, `restored`, `cached`, `evaluate_ms`, `restore_ms`, `features` in timeline order (`uid`, `name`, `type`, `source`: `evaluated`, `store`, `cache`, `suppressed` or `rolled_back`; `ms`: how long it took now; `evaluated_ms`: how long its evaluation took)

## In the reference

`mitcad-cli info <file> --diagnostics` prints it (`Cache: {...}`, with `disk`).

## Also described in

- [Queries](../topics/queries.md)
- [Caches › Memory cache and diagnostics](../topics/caches.md#memory-cache-and-diagnostics)
- [Libraries for a newer MitCad](../topics/libraries-for-a-newer-mitcad.md)
- [Pipe ends](../topics/pipe-ends.md)
- [Simulation studies](../topics/simulation-studies.md)
- [Simulation studies: results read from the results folder](../topics/simulation-studies-results-read-from-the-results-folder.md)
- [Simulation studies: propeller performance](../topics/simulation-studies-propeller-performance.md)
- [Simulation studies: aerodynamics of an aircraft](../topics/simulation-studies-aerodynamics-of-an-aircraft.md)
- [Simulation studies: parameters, kept results and ranges](../topics/simulation-studies-parameters-kept-results-and-ranges.md)
- [Simulation studies: whose results they are](../topics/simulation-studies-whose-results-they-are.md)
