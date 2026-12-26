# An import that runs out of memory

An import reads a file that may need more memory than the system has left. Every import runs under a memory guard, whatever process runs it (the application, its import process, `mitcad-cli`, the MCP server). It measures the process against its limits and against the memory the system has left, every 0.02 s; the memory is low at 85 % of the tightest limit, or from 50 % on when it grows so fast that it would get there within 0.1 s. What an import does then:

| Import | Low on memory |
|---|---|
| `import_f3d`, `import_ipt`, a `.sldprt` part's feature history, a part of an `.iam` assembly | gives single items up: they take the file's stored bodies |
| `import_ifc`, `import_rvt` | stops before the next element; the elements before it stay |
| `import_dwg`, `import_3dm`, `import_sldprt` (a part's bodies, an assembly), `import_xt`, `import_par`, `import_fcstd`, `import_solidcraft`, `import_iam`, `locate_missing_file` | stops at its next step and is taken back as a whole |

An import that is taken back fails with `the file could not be imported because it needs more memory than the system has left: the import was stopped at <memory in use> before the system would end the process, and the design is as it was before the import`. No undo step of it stays, nor one for Redo; Redo offers the steps it offered before the import. The component of a missing file stays empty and marked. The same holds for a `locate_missing_file` that fails part way for another reason. Reading the file itself is not interrupted: the import stops after it.

In an array of commands with an import among them, the other commands run under the guard of the model commands, as they do alone.
