# A design opened with its links as saved, and each step's answer of a script

`mitcad-cli info` and `mitcad-cli run --open` open a design as the application does: the linked components read their files again (`update_links` with the design's folder as `base`), so a component whose file changed takes it, with a warning "… is updated from …", before `run`'s script and its `--query`; that is the default. With `--keep-links` the opening leaves the links as the design saved them; the rest of the opening (recompute, BUILD connectors, the result store) is the same. The design then answers what is pending:

- the `links` query says `"changed": true` for a linked file that changed since the design was saved;
- `link_update_preview` lists the components it would update in `updated`, with the items it would leave broken in `broken`;
- `update_link` with `"hold_if_breaking": true` holds an update that would leave items broken (`"held": true`, the design unchanged);
- `--save` writes the design as saved plus what the script changed.

`mitcad-cli run --answers <answers.json>` writes each script step's answer to the file, in the order of the steps, as a JSON array: a command's result (as `run_command` gives it), a preview step's report, a query step's answer, `null` for a comment or an expectation. A script that fails at a step writes no file. `run`'s report (text or `--json`) is the same with or without it.

```sh
mitcad-cli run empty.json --open asm.mitcad --keep-links --query preview.json answer.json
# answer.json: {"updated": ["C1"], "broken": [], "messages": [...], "layers_left_out": []}
mitcad-cli run hold.json --open asm.mitcad --keep-links --answers answers.json
# hold.json: [{"cmd": "update_link", "component": "Part", "hold_if_breaking": true}]
# answers.json: [{"updated": ["C1"], "held": true, "broken": [{"kind": "joint", ...}], ...}]
```

`--keep-links` and `--answers` are `mitcad-cli`'s only: the application's opening follows the links, and MCP does not run these file reads.
