# Long analyses bounded

What made the long analyses of [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md) long, and what bounds them now:

- **An assembly path of a body flush against its neighbours.** Its contacts (the bodies it touches at the start without overlap) are not halved for, and the search has a probe and a time limit after which it answers partially, with `stopped` ([Assembly paths](../topics/assembly-paths.md)).
- Outside a job nothing stops it, as before.
- **Whole-design interference.** An `interference` query without `bodies` over more than 1000 pairs (about 45 bodies; about 100 bodies, 4950 pairs, took 159 s) answers with `warning`, which names the bodies and pairs checked and asks for `bodies` next time; the check itself is the same.
- **The application's Interference command** (`inspect.interference`) runs its query as a model job too: the window draws meanwhile, the progress shows with its Cancel, and a cancel shows the inspection as canceled (also for Print Analysis' jobs), not as an error.
