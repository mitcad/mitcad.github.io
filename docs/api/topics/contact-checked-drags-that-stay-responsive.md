# Contact-checked drags that stay responsive

A drag checked against active contact sets (Contact sets) goes on from where its last preview ended instead of sampling the whole way from the grabbed point again at every mouse move and at the release:

- `joint_drag` and `drag_occurrence` take an optional `from` (in the parent component's coordinates, as `point` and `target`): the point the grabbed point was last pulled to without a contact. The motion is sampled from `from` to `target` (every 2 mm, at most 16 samples, the step before a contact bisected as before), so a mouse move or a release that comes soon after a preview checks one or two samples. Left out, it is `point` (the whole way, as before). Pairs that already pass through each other where the drag starts (the placements at the marker) are still left out; the start is now asked only of the pairs that pass through each other at a sample, so a clear way costs one overlap check per sample and pair whose boxes meet.
- Their answers have `reached`: where the grabbed point was pulled to, the `target`, or the point short of it where a contact stopped the drag; the application gives it as the next preview's and the release's `from`.
- A cancel of the job (the progress dialog's Cancel, or a preview given up for the release) stops the check between its samples and inside the kernel's overlap boolean (it runs in a progress range whose user break is the job's cancel); the command is then rejected as cancelled and changes nothing.
- The kernel keeps the oriented solids and boxes of the bodies it checked last (16) instead of making them again per call.

```json
{"query": "joint_drag", "occurrence": "Pinion:1", "point": [30, 30, 15], "from": [28.7, 35, 15], "target": [26, 39, 15]}
{"cmd": "drag_occurrence", "occurrence": "Pinion:1", "point": [30, 30, 15], "from": [26, 39, 15], "target": [25, 40, 15]}
```

The application's drag previews are `joint_drag` queries run off the UI thread ("Contact-checked drags").
