# `drafting_preview`

Gives what the running drafting command's next step would add, change and remove with the pointer as its value (a point, a distance or angle from the base point, or the entity under it), drawn as the view draws them, and the base point, without changing the design.

A query of [2D drafting: live previews of the running command › `drafting_preview`](../topics/2d-drafting-live-previews-of-the-running-command.md#drafting_preview). Asked as `{"query": "drafting_preview", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "at": [
    120,
    40
  ],
  "drawing": "D1",
  "pixel": 0.5,
  "query": "drafting_preview",
  "window": [
    [
      0,
      0
    ],
    [
      400,
      300
    ]
  ]
}
```

## Refusals and errors

- Answer: `drawing`; `command` (the running command's id, or null); `ask` (what its step asks, as the prompt's `ask`, or null); `base` (the step's base point, or null: the view draws the rubber band from it to the pointer); `previewed` (whether the step was given the pointer: false where no command runs on the space, the command makes no preview, the step takes no pointer — a text, a number, an option, a selection — or a point modifier takes its points); `added`, `changed`, `removed` (handles); `draw` (the added and changed entities in their new form: `lines`, `fills`, `dots`, `texts` in one group as `drafting_selection`'s `highlight`; the view paints it in its preview color); `hide` (the changed and removed entities in their current form, in one group: the view paints over them as gone); `drawn` (how many entities the two groups drew, at most 10 000) and `more` (some were left out); `message` where the step refuses the pointer (nothing previewed: the refusal in words, as the command line would say it).

## In the reference

```json
{"query": "drafting_preview", "drawing": "D1", "at": [120, 40],
 "window": [[0, 0], [400, 300]], "pixel": 0.5}
```

- `drawing`, `sheet` (its paper space), `view` (a model space viewport of the sheet: the model space) as `drafting_view`; the preview is made only when the command line runs a command on that space and nothing else changed the design since its last input.
- `at`: the pointer, snapped (`drafting_snap`'s `point`), in the space's unit. At a `point` step it is the point; at a `distance` or `angle` step with a base point its distance or direction from the base; at an `entity` step (Trim, Extend, Fillet, Chamfer, Break, Lengthen, a dimension's object, …) the entity under it.
- `handle` (optional): the entity under the pointer for an `entity` step, as `drafting_pick` found it with the prompt's `types`; left out, the nearest entity of those types within the typed pick's reach of `at`.
- `window`, `pixel`, `view_height` (optional) as `drafting_view`: what the preview draws is drawn as the view draws it, in the space's coordinates; entities outside the window are counted, not drawn.
- Answer: `drawing`; `command` (the running command's id, or null); `ask` (what its step asks, as the prompt's `ask`, or null); `base` (the step's base point, or null: the view draws the rubber band from it to the pointer); `previewed` (whether the step was given the pointer: false where no command runs on the space, the command makes no preview, the step takes no pointer — a text, a number, an option, a selection — or a point modifier takes its points); `added`, `changed`, `removed` (handles); `draw` (the added and changed entities in their new form: `lines`, `fills`, `dots`, `texts` in one group as `drafting_selection`'s `highlight`; the view paints it in its preview color); `hide` (the changed and removed entities in their current form, in one group: the view paints over them as gone); `drawn` (how many entities the two groups drew, at most 10 000) and `more` (some were left out); `message` where the step refuses the pointer (nothing previewed: the refusal in words, as the command line would say it).
- **Commands without a preview**: those that act outside the drawing or ask the app to (Plot, Recover, Write Block, the clipboard's copies, the external references' Attach, Open, Edit and Close, the image and PDF attachments, U, Undo and Redo, the view commands); their steps answer `previewed` false. A command whose step is slow to give again may give its own preview: Hatch finds only the pointer's area (not every area picked before again), and Leader, which draws its leader only at Enter, draws it through its points and the pointer.
- **A step that draws nothing yet** (Insert's point before its scale and rotation, a text's point before its height, rotation and text, a multiline text's box before its text) is followed by the next steps as Enter answers them, a text step without a default by the placeholder `Text`, until something is drawn: the block reference or the text is previewed where it would go. Steps that ask for a point, an entity or a selection are not followed.
- **What is no change**: an entity whose drawn form stays (only its reactors or the constraints that hold it changed, as a line a new dimension is tied to) is not in `changed`.
- The step's work is given again on the command's own copy of the drawing as it started (a copy shares the stores' chunks until they are edited), and only the chunks the step edited are compared with the design's: a large drawing costs the step's own work, never a walk of every entity.

## Also described in

- [2D drafting: a dimension by clicking the line](../topics/2d-drafting-a-dimension-by-clicking-the-line.md)
