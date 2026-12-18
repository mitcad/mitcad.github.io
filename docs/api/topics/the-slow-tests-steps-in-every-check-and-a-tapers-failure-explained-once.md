# The slow tests' steps in every check, and a taper's failure explained once

Where a test's log did not say which step took its time, it now does, in every run, with no run of its own to measure it:

- `timed_run` reads mitcad-cli's standard error line by line as it comes and prints the steps of a kernel trace that took a second or more (`step taper-trace: draft: 120.4 s`, the slowest eight, the time from a step's line to the next line). The trace lines are taken out of the output the test reads, as the `Timing` lines are. `cli.taper_many_edges_reported.<case>` runs with `MITCAD_TAPER_TRACE`, which now also names the taper built from the leaned planes and the explanation of a failed draft.
- Reading or inserting a circuit board, with `MITCAD_LOG_TIMING`, writes a `Timing board <step>: <ms> ms` line as each step ends: the file read, the outline and its holes, each copper, silkscreen and mask layer, the components with their 3D models, and in Insert Board the design built and placed.

A tapered extrusion whose draft comes out invalid and whose walls meet or vanish within it was explained by working out where the taper closes the profile twice (up to some 70 offsets of the profile each time); the error now takes the closure already worked out. Where the taper closes the profile, the pairs of the profile's edges whose boxes lie farther apart than the walls can close within the extrusion are no longer measured exactly (a profile of some 300 segments measured all of its 45000 pairs). Both give the same result and the same message as before.
