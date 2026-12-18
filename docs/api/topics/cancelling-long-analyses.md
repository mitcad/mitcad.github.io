# Cancelling long analyses

The analyses that check exact geometry across many bodies or many positions run as model jobs ([Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)) and are bounded so that a Cancel ends them quickly:

- **An assembly path of a body flush against its neighbours.** Its contacts (the bodies it touches at the start without overlap) are not halved for, and the search has a probe and a time limit after which it answers partially, with `stopped` ([Assembly paths](../topics/assembly-paths.md)).
- **One distance measurement in a probe.** The distance between two bodies stops inside its extrema on the job's cancel ([Minimum distance](../topics/minimum-distance.md)), and the assembly path is then rejected as cancelled: a Cancel ends a running probe within a second.
- **Whole-design interference** answers with a `warning` over more than 1000 pairs, and the application's Interference command runs as a model job ([Interference](../topics/interference.md)).
