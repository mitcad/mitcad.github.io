# Mesh and CAD files over MCP

`import_file` is a file command, which MCP's `model_command` refuses. An agent imports a mesh or CAD file with the MCP tool `model_import` instead ("Mesh and CAD files: model_import"). It runs `import_file` on a file the connection may read: in the headless server's workspace, or live in a folder for designs. Instead of a path, it takes the file's bytes in base64 (`data`, at most 4 MiB of file) with `filename`. Those bytes are written to a private file named `filename`, imported and removed. So the base feature's `source` and the undo step (`Import ramp.stl`) name the file as the agent sent it.

`name`, `unit_mm` and `wrap` are `import_file`'s, passed on as they are. The formats are `import_file`'s (Files); the imports of designs with their history are not among them. The answer holds `import_file`'s result. Live, the import is one undo step labelled (agent).

`model_command` refuses `{"cmd": "import_file", ...}` with a pointer to `model_import`.
