# New designs from an agent: document_new

An agent connected to the application (the live MCP server) starts a new design with the tool `document_new`, not with a model command: File › New Design (`file.new_design`) waits for the user to name the design, so `ui_command` refuses it and points here.

- It makes an empty design (the root and an active Component1, as every new design starts), in the default units for new designs, and opens it in a window (a tab) of its own beside the open designs. No design is replaced; every open design keeps its handle, and the result's `previous` is the caller's.
- Optional `folder` (a folder for designs or below one) and `name` (the file's name, `.mitcad` added; default the first free `DesignN.mitcad`). Without `folder`: the current project's top folder when agents may use it, else with a `name` the first folder for designs, else an untitled design. An existing name is refused, naming the file.
- In a project with versions the design is made by the project's `new_design` command (a version `Add DesignN.mitcad`), as New Design makes it; elsewhere the empty design is saved to the file.
- The caller's later calls without a document handle go to the new design; a chat agent may still use its own design by its handle.
