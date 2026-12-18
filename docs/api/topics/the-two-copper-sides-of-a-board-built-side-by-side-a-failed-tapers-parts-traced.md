# The two copper sides of a board built side by side; a failed taper's parts traced

Follows the first round above (its section "A failed taper's explanation and a glued join's overlap check side by side"). What the checks after it measured (bundle checks 943 to 950):

- **The board insert** (307 to 377 s): of each copper side's step (160 to 200 s), the union of its outlines took 147 to 185 s; the sweeps, cuts, the check of the points inside and the B-rep together 5 to 15 s. The bodies, their names, the messages and the layers left out are those of the sides built one after the other.
- Its parts and the resolved taper's are now traced with `MITCAD_TAPER_TRACE` (`taper_trace`), so that the next check's log names the part: `closure: the profile's offset at the far end`, `closure: the offsets <k> to <m> of 64, side by side`, `closure: the walls' distances`, `closure: worked out`, `explanation: its words and places`, `draft failed: explained, thrown` (what follows the error's throw, up to the caller's next line), and `resolved taper: the bands and mitres`, `<n> pieces checked`, `the fuse, exact`, `the fuse within <d> mm`, `its result checked`, `the points inside the bands`. Nothing else changed.
- **The glued join's overlap check** (`cli.script_round_trip. circular_pattern_emboss_across_seam`): 120 to 123 s where its node had the cores (checks 943, 948 and 950; the overlap check 5.5 to 12.1 s at each glued join, 24 to 47 s before), 276 to 326 s beside a full node (945, 946), its processor time 395 to 547 s in both.

The tests' expectations are unchanged.
