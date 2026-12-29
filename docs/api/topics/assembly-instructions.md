# Assembly instructions

A picture manual of an explode view: a cover, the parts needed and a page for each step.

| Command | Fields | Result |
|---|---|---|
| `add_assembly_instructions` | `explode` (the explode view, by name), `name` (the drawing's; `<component> Instructions`, made free, when left out), `size` (A4 when left out), `orientation` (`portrait` when left out, or `landscape`), `steps_per_page` (1 when left out, 2, 4 or 6), `parts_page` (true), `cover` (true), `words` (the pages' texts in another language, below) | `drawing`, `name`, `component`, `sheets` `[{sheet, name, page}]` (`page`: `cover`, `parts` or `steps`), `steps` `[{step, id, name, note, sheet, view, components}]` (`components`: `[{component, name, number, count}]`, what the step adds), `warnings`; undo step `Add <name>` |

```json
{"cmd": "add_assembly_instructions", "explode": "Explode1"}
{"cmd": "add_assembly_instructions", "explode": "Explode1", "steps_per_page": 4, "cover": false}
```

The drawing is of the explode view's component and an ordinary one: its pages are sheets with base and detail views and text notes, without a frame, a title block or dimensions, each with its number at the foot. It shows the bodies the 3D view shows when it is made. The pictures made on the pages have no label with their scale until one is given with `label`; a detail's is its letter.

- **The cover**: the design assembled, large, in an isometric view, and its name.
- **The parts pages**: each different component once with its picture, name, number and count, in as many columns as fit, on as many pages as it takes. The rows, their numbers and counts are the Bill of Materials' parts without grouping; a Reference is not listed. A library's fastener is drawn at 1:1, and the page says so; one too large for the page at 1:1 is drawn at a scale of ISO 5455, written beside it.
- **The step pages**: each step's number, its own name, its picture ([One step of an explode view](../topics/one-step-of-an-explode-view.md)), its note, and a box with what it adds: picture, name, number and count. What a component adds is counted at the first number that moves it. Every picture has one direction and one scale. When a step's largest part would be under 8 mm on paper, the step has a detail view of it beside its picture. A step named after the component it moves alone (as Auto Explode names it) shows no name.
- **The words**: `step` (`Step {n}`), `parts` (`Parts needed`), `page` (`Page {n}`), `count` (`{n} x`), `number` (`No. {n}`), `actual_size`, `scale` (`Scale {n}`) and `cover` (`Cover`); `{n}` stands for the number. One left out is in English. The application gives them in its language.

Refused in words, nothing made: an explode view without steps, nothing shown in the 3D view, another number of steps on a page.

A step none of whose parts' lines its picture shows, because they are behind what is in place, is in the result's `warnings` with its number and name. `edit_drawing_view` with another `direction` turns the step's view.

**The pages follow the design.** After every command that changes the design, its names or the explode view, the pages are brought up to date in the command's own undo step: sizes, counts, names, notes and places, the steps' numbers and their order. A new step gets its page in its place. A removed step's page goes with it, unless something was added to it: then it stays, its `page` in the `drawing` query says `gone`, and its warnings say why.

What a page holds besides what was made on it stays as it is. Of what was made, a view or a text that was moved keeps how far it was moved, one that was turned, scaled or written anew keeps that, and one that was deleted stays deleted; so do a deleted page of a step, the cover and the parts pages.

A component added later that no step moves is shown in place from the start: the command that adds it says so in its `warnings`, and so does the first step page. A body hidden in the 3D view when the pages were made is left out until a step moves it.

Undo and Redo bring back the pages with the design. While the timeline is rolled back, and once the explode view is removed, the pages stay as they are.

In the `drawing` query the drawing has `instructions` (`explode`, `size`, `orientation`, `steps_per_page`, `parts_page`, `cover`, `unplaced`: how many bodies no step moves were added later), and each page's sheet `page` (`kind`, `steps`: the numbers of its steps now, `gone`). `duplicate_drawing_sheet` of a page makes an ordinary sheet.

The application: app/command-notes/assembly-instructions.md.
