# Preserve parametric history

The imports of designs with a history take the option `"preserve_history": true` (`mitcad-cli … --preserve-history`; File › Open and Import ask, *Import Design*). Left out or false is *Preserve geometry*, each import as its section says.

```json
{"cmd": "import_f3d", "path": "part.f3d", "preserve_history": true}
```

A feature that does not build here, or not to the file's result, stays at its place in its component with its definition, its parameters and their expressions, and so do the features after it. No body stored in the file takes the place of a result: not for an item, not when an item is tried again, not after a stop, a time limit or a geometry kernel that did not return, and not at the end. The stored bodies are only compared with, and tell what a feature's picks are. Those a file has without a history (its base features, pasted or derived bodies of a design that is not at hand, plain shapes) come in as always.

| Outcome of an item | What is in the timeline |
|---|---|
| `parametric` with the note *kept with its definition …* | the feature, built; its result is not the file's, or was not compared because an item before it is not the file's |
| `failed` (`kept` in a `.solidcraft` report) | the feature with its error, `row_status` `error`; `counts` has them |
| `skipped` | a suppressed `placeholder` with the item's name and the reason: no definition could be read, or the item was not tried |

- **A pick that is not in the design** is written as the face or edge it will be once the failed feature builds, where that can be told (the face a rounding or bevel makes, or a face the feature made on the stored bodies). Else it is a name that no geometry has: the feature fails, says that the input is missing, and takes no face or edge near it. `edit_feature` gives it another.
- **Repair** with `edit_feature` or `set_parameter`: the features that depend on the repaired one are evaluated with it. The import is one undo step as always.
- **The report** has `history_preserved` true.
- **Not with** `no_fallback` (one leaves the failing items out, the other keeps them): refused. `bodies_only` and `no_history` import no history, and it has no effect with them; the command line refuses the pair.

| Import |  |
|---|---|
| `import_f3d` | passed on to the documents the design refers to |
| `import_ipt` | as `import_f3d` |
| `import_iam` | implies `history`; a part whose replay fails as a whole stays an empty component, its file `failed` with the reason |
| `import_sldprt` | a part: the history is kept whatever it gives, a feature that is not translated a placeholder; without a feature tree that can be read, and for an assembly's parts, the stored bodies come in and a warning says so |
| `import_fcstd` | an object whose definition fails or differs keeps the reading closest to the stored shape |
| `import_solidcraft` | the file stores no bodies: a feature that fails stays active in place of a suppressed placeholder |
