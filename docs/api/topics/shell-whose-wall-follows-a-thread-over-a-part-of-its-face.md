# Shell whose wall follows a thread over a part of its face

A modelled thread over only a part of a long face (`length`, `offset`, `location`), under a closed `shell` whose wall is thinner than the thread is deep ([the wall follows the thread](../topics/shell-whose-wall-follows-a-modelled-thread.md)), was refused with "the shell's wall could not be made to follow the thread": in the stress rerun, a rod 1000 mm long with a thread 0.25 mm long at its top, in 0.3 s.

The solid along the thread (step 4 of that section) has turns only over the thread's part and a few turns past it. Past the grooves' ends it was joined with the space beyond them only out to the turns' caps, so it never reached the plain body's void's far end; the void's faces there (its bottom disc, a hole) still gave pieces to cut away what lies outside the void, clamped to the caps' reach, and a piece far below got a start above its end, which the kernel refused. Now the space past the grooves' ends is joined out past the plain void's end (`inside_lo`/`inside_hi` less or plus the margin), the pieces are cut within that reach, and a piece wholly past it (nothing of the solid there) is left out. Along the thread the void follows the thread; along the rest of the face it is the plain body's void, however long the face.

Code: `threaded_shell`.
