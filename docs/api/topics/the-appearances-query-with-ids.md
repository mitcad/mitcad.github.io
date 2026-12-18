# The appearances query with ids

The `appearances` query (Appearances) takes `ids`, a list of appearance ids: it then lists only those, each as the whole list lists it (parameters, `library`, `display_color`, `class`, `bodies`, `faces`, the texture with `embedded` images, `online_texture`) and in the whole list's order (the library's, then the document's), whatever the order of `ids`. An id that names no appearance is left out; an empty list lists none. Without `ids` the query lists all, as before.

```json
{"query": "appearances", "ids": ["my_red", "steel_satin"]}
```

The application's refresh asks for the appearances its bodies and faces use: listing the whole library, with its texture sets, at every step of a sketch drag was about a millisecond of each step (app/COMMANDS.md "A sketch drag step reads only the appearances in use").
