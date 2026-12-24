# `set_design_instructions`

Sets the design's instructions for AI assistants (Markdown kept in the design file), or clears them with empty text. One undo step unless nothing changes. Text an agent writes is never shared with agents until the user reviews and approves it on this computer.

A command of [Project and Design Instructions](../topics/project-and-design-instructions.md). Run as `{"cmd": "set_design_instructions", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `text` | string or null |  |  | no | The instructions as Markdown; empty or null clears them |

## Example

```json
{
  "cmd": "set_design_instructions",
  "text": "- Keep a draft of at least 2 degrees."
}
```

## Result

changed, empty, characters.

`changed`, `empty`, `characters` (never the text); undo step `Design Instructions` (`Clear Design Instructions`) unless nothing changes; nothing is recomputed
