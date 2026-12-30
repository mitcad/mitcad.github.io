# What a placing answers of the part

The answers of `build_place`, `build_connect` and `build_panel` have `part`, the uid of the derived part, and `mounts`, the names of its mount frames, so that the next command can name them. In one command array a reference inside a text does it (core.md, *References within a command array*):

```json
[{"cmd": "build_place", "as": "a", "part": {"source": "S1"}, "at": {"point": [0, 0, 0]}, "length": 600},
 {"cmd": "build_place", "part": {"source": "S1"}, "length": 300,
  "at": {"occurrence": {"ref": "a.occurrence"}, "direction": [1, 0, 0],
         "geometry": {"mount": {"ref": "<a.part>:mount(end_b)"}}}}]
```

A placing that is cut to length, and its `build_preview`, also have `axis` (`{start, direction}`: the end that was placed and the way into the part) in the Build host's coordinates, as `at.point` is. A part **lying** on a plane or a face rests on it: `at.point` is on the plane, and the part's axis above it by half its section. Then `lifted` (`{distance, direction}`, mm) and `note`, in words, say so. To have the axis at a point, give the point that much lower.
