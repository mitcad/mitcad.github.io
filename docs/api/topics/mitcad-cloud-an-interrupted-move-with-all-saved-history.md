# MitCad Cloud: an interrupted move with all saved history

`create_project` with `source` and `history` `all` queues the folder's files before it uploads the first saved version, and notes in the working copy which versions are not stored yet. When the upload ends early (offline, the storage full, the sign-in ended, cancelled), the project is made, so the command does not fail: it answers `root` and the rest as usual, with

- `uploaded.stopped`: why it ended;
- `history_versions`: how many versions are stored so far;
- `queued` and `status.waiting`: the files that wait;
- `status.history_waiting`: the designs (project paths) whose saved versions are not all stored. Every `status` has it, empty when none wait.

A move without history that ends early answers the same way.

The working copy's next `upload` goes on: the versions not stored yet first, oldest first, read again from the local project (those of the move, not versions saved there later), then the waiting saves. While versions wait, the saves wait behind them. The `upload` (or the `create_project`) that ends the history has in `uploaded`

- `history_versions`: how many versions were stored in all;
- `history_left_out`: the designs whose versions could not all go. Their newest version is uploaded alone.

Both are absent otherwise. Versions are left out when the local project or its history no longer has them, when someone else saved the design since (the waiting save is then a `conflict`, as any lost race), or when the service refuses that file.
