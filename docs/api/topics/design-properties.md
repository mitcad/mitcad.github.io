# Design properties

The design's summary and statistics (File › Design Properties…).

**Summary.** Title, Subject, Author, Keywords and Comments are the root component's property set `Summary` (keys `Title`, `Subject`, `Author`, `Keywords`, `Comments`): the set and keys the `.ipt` import fills ([Properties](../topics/properties.md)), so an imported summary shows in Design Properties… and a summary set there shows in Property Sets…, Find in Design and the title blocks like any property. A drawing's title block falls back to them ([Drawing templates and revisions](../topics/drawing-templates-and-revisions.md)): `title` to the root's `Title` (a component's drawing keeps its own `Title` or its name), `author` to `Summary/Author`, `description` to `Summary/Comments`, where the sheet and the component give none. A version's description (Save with Description) is no part of it.

**Statistics.** When the design was created and last saved, by whom and with which MitCad, written by the application's Save into the design file's `statistics` (`created`, `last_saved` as UTC `YYYY-MM-DDTHH:MM:SSZ`; `last_saved_by`, the operating system's user name; `last_saved_with`, `MitCad 0.18.0`); each left out while unknown. They are kept beside the design's definition, not in it: undo leaves them, a design comparison does not see them, and the commands do not change them.

- A save changes them only when the file changes: one that would write the bytes the file holds (nothing changed, or only the display state of a design in a project) leaves them and the file as they were, so it records no version.
- `created` is set by a new design's first save (also of a design an import made, recovered unsaved work, or a project's new empty design). A design whose file was saved before MitCad kept statistics has it unknown, and keeps it unknown when saved again.
- `mitcad-cli` and the MCP server's `document_save` write the statistics as the design has them, without stamping them.

| Command | Fields | Result |
|---|---|---|
| `set_design_summary` | `title`, `subject`, `author`, `keywords`, `comments` (each optional: a field left out keeps its value; an empty or blank text removes the property) | `changed` (how many changed), `summary` as below. One undo step, `Design Properties`; none when nothing changes. A user's text over an imported one keeps the import's value beside it (`edited` in `property_sets`) |

| Query | Fields | Result |
|---|---|---|
| `design_properties` |  | `set` (`Summary`), `summary`: `title`, `subject`, `author`, `keywords`, `comments` (empty where not set), `statistics`: `created`, `last_saved`, `last_saved_by`, `last_saved_with` (null where not known) |
