# Mount Component: the preview of a repeat

`build_mount_preview` with `repeat` (`count` 2 or more, `distance`) says where each copy goes, as `build_mount`'s repeat mounts them, so that the application draws the copies before Mount:

```json
{"query": "build_mount_preview", "component": "Bracket",
 "at": {"occurrence": "O1", "point": [10, 1.5, 150], "offset": 100, "from": "a"},
 "hole": {"kind": "drill"}, "repeat": {"count": 3, "distance": 120}}
```

- The answer is the first mount's as before, with `copies`: one entry per copy after the first, in order, each with its `offset` (mm, from the first's `from`: the first's offset plus k times the distance, less from end B), its `side` and its `moved` (the rigid move, as the first's `moved`, from where the component is now to where the copy goes; left out when the mount makes a new occurrence).
- Without `repeat`, or with `count` 1, there is no `copies`. A count above 1000 is refused in words as `build_mount` refuses it. Nothing changes.
- The copies are planned with the first's fields (its holes, hardware and setup picks), each at its own offset, so a copy that cannot be mounted there is refused as `build_mount` would refuse it.
