# `agent_instructions`

Gives the project's and the design's instructions for AI assistants that the user approved on this computer, each scope apart, with the status of the others.

A query of [Project and Design Instructions](../topics/project-and-design-instructions.md). Asked as `{"query": "agent_instructions", …}`.

## Fields

No fields.

## Example

```json
{
  "query": "agent_instructions"
}
```

## Result

the instructions that apply, each scope apart: `{"document": "D1", "project": {"status": "approved", "text": "…"}, "design": {"status": "pending"}}`. The model alone answers it without any text (`project` `unavailable`, `design` `none` or `pending`); MCP answers it from the user's approvals

## Also described in

- [Project and Design Instructions › AI assistant content: what an assistant may read](../topics/project-and-design-instructions.md#ai-assistant-content-what-an-assistant-may-read)
