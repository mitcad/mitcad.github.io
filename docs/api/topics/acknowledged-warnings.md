# Acknowledged warnings

| Command | Fields | Result |
|---|---|---|
| `acknowledge_warnings` | `uids` (features that built with warnings; a sketch for its own warnings too), `acknowledged` (default true; false shows them again) | undo step `Acknowledge Fillet1` / `Acknowledge 3 Warnings` (`Unacknowledge …` when shown again) unless nothing changes; nothing recomputed |

- A feature's warning the user has seen: the design keeps the warning's text as it was acknowledged (its warnings joined with `; `). While the feature builds with that very text, the `timeline` query gives it `"acknowledged": true` (left out otherwise); its `status`, `level` and `notices` stay those of a warning, so agents still read it. The application does not paint it yellow nor count it in the warnings badge (app/COMMANDS.md, "Acknowledged warnings").
- A sketch's own warnings (those of the `sketch` query, [A sketch's own warnings in the sketch query](../topics/sketch-queries.md#a-sketchs-own-warnings)) are acknowledged together with the sketch's uid; a sketch edit after which they read otherwise lapses the acknowledgement. The `sketch` query's own list of warnings is never marked acknowledged.
- It lapses by itself: when the feature fails, or builds with another warning text or none, it is not acknowledged any more, and the edit that recomputed forgets it in its own undo step, so the same warning coming back later shows again. Suppressed and rolled back features keep theirs.
- Refused: a feature that failed (`Fillet1 failed: an error cannot be acknowledged`), one without a warning (`Fillet1 has no warning to acknowledge`), an unknown uid. One already acknowledged, or shown again without an acknowledgement, is left as it is.
- The design file keeps it on the feature (`"acknowledged_warning": "<text>"`, left out when none); deleting the feature forgets it.
