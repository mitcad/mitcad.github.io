# `design_instructions`

Gives the design's instructions for AI assistants; through MCP only what the user approved on this computer, otherwise their status.

A query of [Project and Design Instructions](../topics/project-and-design-instructions.md). Asked as `{"query": "design_instructions", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "design_instructions"
}
```

## Result

`text`, `empty`, `characters`. Through MCP: the scope's status as `agent_instructions` gives it (below), the text only when approved

## Also described in

- [Project and Design Instructions › AI assistant content: what an assistant may read](../topics/project-and-design-instructions.md#ai-assistant-content-what-an-assistant-may-read)
