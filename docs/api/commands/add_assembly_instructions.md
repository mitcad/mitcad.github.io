# `add_assembly_instructions`

Makes a drawing of assembly instructions of an explode view in one undo step: a cover (the design assembled and its name), parts pages (each different component once with picture, name, Bill of Materials number and count, library fasteners at 1:1) and a page for each step or for 2, 4 or 6 of them. The design is put together in the opposite order to the explode view, so step 1 is the view's last step. A step's picture shows what is in place before it light and what the step adds in its color, with trail lines ending in an arrowhead. The pages are ordinary sheets without a title block; they follow the design and the explode view, and keep what is added or moved on them. A step's note (edit_explode_view) is on its page.

A command of [Assembly instructions](../topics/assembly-instructions.md). Run as `{"cmd": "add_assembly_instructions", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `explode` | string |  |  | yes | The explode view, by name; it needs a step |
| `cover` | boolean |  | `true` | no | The cover |
| `name` | string |  |  | no | The drawing's name; the component's name with Instructions after it when left out, made free |
| `orientation` | one of `landscape`, `portrait` |  |  | no | The pages' orientation; portrait when left out |
| `parts_page` | boolean |  | `true` | no | The pages of the parts needed |
| `size` | one of `A4`, `A3`, `A2`, `A1`, `A0`, `ANSI_A`, `ANSI_B`, `ANSI_C`, `ANSI_D`, `ANSI_E` or object | mm |  | no | The sheet size: a named one, or {"width", "height"} in mm of the user's own (10 to 10 000 each way) |
| `steps_per_page` | one of `1`, `2`, `4`, `6` |  | `1` | no | How many steps a page shows |
| `words` | object |  |  | no | The pages' texts in another language than English; {n} stands for the number, the count or the scale |

## Example

```json
{
  "cmd": "add_assembly_instructions",
  "explode": "Explode1"
}
```

```json
{
  "cmd": "add_assembly_instructions",
  "cover": false,
  "explode": "Explode1",
  "name": "Cabinet Instructions",
  "steps_per_page": 4
}
```

## Result

drawing, name, component, sheets [{sheet, name, page: cover | parts | steps}], steps [{step, id, name, note, sheet, view, components [{component, name, number, count}]}], warnings (a step whose parts are hidden behind what is in place). model_reference {"section": "Assembly instructions"}.

`drawing`, `name`, `component`, `sheets` `[{sheet, name, page}]` (`page`: `cover`, `parts` or `steps`), `steps` `[{step, id, name, note, sheet, view, components}]` (`components`: `[{component, name, number, count}]`, what the step adds), `warnings`; undo step `Add <name>`

## In the reference

```json
{"cmd": "add_assembly_instructions", "explode": "Explode1"}
{"cmd": "add_assembly_instructions", "explode": "Explode1", "steps_per_page": 4, "cover": false}
```

The drawing is of the explode view's component and an ordinary one: its pages are sheets with base and detail views and text notes, without a frame, a title block or dimensions, each with its number at the foot. It shows the bodies the 3D view shows when it is made. The pictures made on the pages have no label with their scale until one is given with `label`; a detail's is its letter.

## Also described in

- [Assembly instructions](../topics/assembly-instructions.md)
