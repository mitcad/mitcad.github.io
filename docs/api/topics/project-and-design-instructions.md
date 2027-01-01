# Project and Design Instructions

Guidance for AI assistants written once, the way a software project keeps an agents file: modelling conventions, design intent, working practices. **Project Instructions** apply to every design of a project: Markdown in the project's shared settings (the marker, `set_project_settings` with `shared.instructions`, versioned like the other shared settings; empty or null clears them). **Design Instructions** go with the design file, also a design in no project, as a supplement to the project's. Neither is a comment: no target, no status, no author, no replies; they cannot be addressed or resolved.

| Command | Fields | Result |
|---|---|---|
| `set_design_instructions` | `text` (Markdown; empty or null clears them; line ends kept as `\n`, trailing blank lines dropped; at most 100,000 characters, no control characters but line ends and tabs) | `changed`, `empty`, `characters` (never the text); undo step `Design Instructions` (`Clear Design Instructions`) unless nothing changes; nothing is recomputed |

| Query | Fields | Result |
|---|---|---|
| `design_instructions` |  | `text`, `empty`, `characters`. Through MCP: the scope's status as `agent_instructions` gives it (below), the text only when approved |
| `agent_instructions` |  | the instructions that apply, each scope apart: `{"document": "D1", "project": {"status": "approved", "text": "…"}, "design": {"status": "pending"}}`. The model alone answers it without any text (`project` `unavailable`, `design` `none` or `pending`); MCP answers it from the user's approvals |

A scope's `status`: `approved` (with `text`), `pending` (never approved, or `"changed": true` when approved before with other text), `disabled` (Open Without AI Instructions; kept out whatever was approved), `none` (no text; for the project also a design in no project) or `unavailable` (no approvals could be read).

The design file keeps `"design_instructions": "<Markdown>"` (left out when empty); the project marker `"instructions"`. Neither ever holds an approval.

## AI assistant content: what an assistant may read

Instructions, comments, replies, resolutions, comment images and the Notebook's pages and files are text and pictures from whoever wrote the design or the project, and may hold indirect prompt injections. MitCad discloses none of it to an assistant (external MCP clients, the integrated chat, the headless server) until the user approved that exact content on this computer:

- **Items**: the project's instructions, the design's instructions, a comment's text with its images (`comment:C1`), its resolution (`resolution:C1`), each reply with its images (`reply:C1/2`), each piece of a page of the Notebook (`page:` and its digest: a new line leaves the others approved) and each of its files (`file:photo.png`). An item's digest is the SHA-256 of its text, author and its images' names and SHA-256s.
- **Approvals** bind the item's source (the design's file or the project's folder on this computer, never an id written in the file), the item and its digest. They are kept in the user's own file (`agent-approvals.json` in MitCad's configuration folder, or `MITCAD_AGENT_APPROVALS`), never in a design or a project, and never published. A copy, a download or a publication is another source: nothing approved. Changed text (an `edit_comment` keeps the author, so an author never vouches for the text), a synchronized change, a new reply or image: a new digest, pending again. Moving a comment's target or any geometry edit changes no item.
- **No tool or command approves**: approvals are made and revoked only by the user, in the application's review (Review Content), with Share with AI assistants as they write (once, or always with the preference Share what I write with AI assistants), before Plan and Run, or with `mitcad-cli ai-content` at a terminal, which no MCP tool can run. Approval grants no tool, folder, setting or permission.
- **Checked at delivery**: `mitcad://comments`, the `comments`, `design_instructions` and `agent_instructions` queries, `comment_attachment` (by id), `notebook`, `notebook_page`, `notebook_pieces`, `notebook_search`, `notebook_file`, the pages on a `drawing`, `mitcad://project/instructions`, the chat's attached comments and every subscriber notification follow the approvals as they are when the answer is sent, so an answer asked before a revocation is withheld when it arrives.
- **Withheld pieces** keep their id, status, target, `label` and `place` and say `"content": "pending"` (a resolution: `resolution` null and `"resolution_content": "pending"`); the `comments` answer counts them in `withheld`. An image not approved is refused in words.

MCP's resource `mitcad://project/instructions` (live) answers as `agent_instructions` for the design the connection uses; a subscriber hears when an approval, a revocation, an edit or the design used changes it. The headless server reads the same approvals file for designs opened from files: without an approval there, nothing is disclosed.
