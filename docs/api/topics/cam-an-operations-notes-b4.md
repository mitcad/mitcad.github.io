# CAM: an operation's notes (B4)

`cam_operation_add` and `cam_operation_edit` take `notes` (a string, lines split by `\n`; `""` clears them, trailing blanks trimmed). Kept as the operation's `notes` (left out of the file and of `cam_data` when empty), written by every milling post as one comment line each after the operation's name comment (empty lines skipped; not where the post's comments are off). The fingerprint leaves them out: an edit of the notes alone keeps the toolpath up to date. Turning operations don't write them.
