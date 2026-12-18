# Several queries from one mitcad-cli run

`mitcad-cli run`'s `--query <query.json> <answer.json>` may be given more than once: the queries are asked in turn of the same document after the script (and after `--preview`), each answer written to its own file. A test that needs several answers of a design (its faces, edges, tangent chains and volume) opens it once instead of once per query; opening a design recomputes it, which for a reporter's design can take tens of seconds.
