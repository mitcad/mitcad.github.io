# Parallel internal pipe threads Rp

ISO 7-1 has two internal pipe threads for its one external thread, the taper `R`: the taper `Rc` and the parallel `Rp`. The `standard` `iso_parallel` is the parallel one, `Rp 1/16` to `Rp 6`, in a `hole`'s `thread` and in a [thread](../topics/feature-definitions.md#thread) feature on a hole's wall:

```json
{"type": "hole", "…": "…",
 "thread": {"standard": "iso_parallel", "designation": "Rp 1/2", "modeled": true}}
```

- **Sizes:** the gauge plane's diameters of ISO 7-1, the same as `Rc`'s there, along the whole thread: `Rp 1/2` has the major diameter 20.955, the pitch diameter 19.793 and the minor diameter 18.631 mm at 14 threads per inch, on the 55-degree profile (modelled with flat crests and roots, as `G` and `Rc`). A tapped hole's bore is the minor diameter; `taper` is refused, and there is no tap drill to choose.
- **Inside only.** On a shaft it fails with the thread to use: "Rp 1/2 is an internal thread; use R 1/2 for a shaft". The `thread_sizes` query gives the standard `"internal_only": true`; the Thread panel does not offer it once a shaft is picked, nor Threading (turning) while its Side is Outside.
- **Class:** none in the standard; `class` is left out or `Standard`, the panels' label for a standard without classes. A hole callout does not write that label: `Rp 1/2`, and `1/2-14 NPT` or `Rc 1/2` likewise.
- `Rp` and `G` (ISO 228-1, `whitworth`) have the same basic diameters. `G` threads seal with a gasket or a ring, not on the thread; `Rp` seals on it with a taper `R` screwed in.
