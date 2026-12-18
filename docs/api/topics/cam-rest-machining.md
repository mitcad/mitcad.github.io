# CAM: Rest Machining

Rest Machining (`{"type": "rest", "from_tool", "source"}`) cuts what earlier cutting left (docs/cam.md, "Rest clean-up"). It has no stepover. The kind's `source`:

- `{"kind": "bigger_tool"}`: the default, not written: what the bigger tool `from_tool` (its number in the setup's machine's library) left: its diameter, and the stock to leave of the last operation before it that cut with that tool, go to the engine's rest clean-up; refused without `from_tool` or when that tool is not in the library.
- `{"kind": "previous_operations"}`: the stock as every earlier operation of its setup that is not suppressed cuts it, in their order.
- `{"kind": "operation", "operation"}`: the stock as one earlier operation of its setup (its id) cuts it; two operations with the same tool are followed apart. Without inputs of its own the rest takes that operation's areas.

```json
{"cmd": "cam_operation_add", "setup": 1, "operation": {"kind": {"type": "rest",
  "source": {"kind": "operation", "operation": 2}}, "tool": 3,
  "inputs": [{"kind": "region", "sketch": "F3", "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}],
  "depths": {"bottom": -3}}}
```

- **The cut** (from earlier operations): those operations' toolpaths, computed as `cam_generate` computes them, are cut into the setup's stock on the stock simulation's height map (`cam_simulate`'s, an eighth of the smallest tool's diameter, this one's too); the rest cuts its pocket loops at each level only where its tool meets material left above the level within its areas (more than 0.01 mm). Its areas, depths and stock to leave stay its own. Nothing left: no moves.
- **Refused in words** (the operation's `error`, no clearance assumed): `Choose the operation the rest machining follows.`; the operation it follows is suppressed, deleted, after it, in another setup, or the rest itself; no earlier operation (Previous Operations); `The operation the rest machining follows fails, so the material it leaves is not known.` (`An earlier operation of the setup fails, …` for Previous Operations); a setup on a lathe; an input of an open chain.
- **Out of date:** its fingerprint takes the followed operations' own fingerprints in their order and the stock body's version and placement: editing, moving, suppressing or deleting one, or the model it reads, marks the rest out of date; one it does not follow does not.
- In a [toolpath pattern](../topics/cam-toolpath-patterns-and-sort-by-tool.md) a rest machining is refused (post, simulation) unless the operations it follows are in the same pattern.
