# The library parts a design uses

The part picker's **In this design** group lists the library parts the open design already uses, with how many times each is placed:

| Query | Result |
|---|---|
| `library_usage` | `parts`: one per library component, `{"library", "url", "component", "count", "rows"}` |

- `library` is the library's id and `component` the component's id in it, as `library_search` gives them; `url` is where the library was fetched from, without credentials.
- Both kinds of library parts count: BUILD's derived parts by their [source](../topics/build-profile-assemblies.md#sources) and components inserted from a library ([Library parts](../topics/component-libraries.md#library-parts)), linked or copied.
- A component's versions and configuration rows are one entry: an M4x16 and an M4x20 of the same screw count together in `count`.
- `rows` gives the same count per configuration row, so the part picker can show each size's own use count: `[{"config": "M4x16", "count": 35}, {"config": "M4x20", "count": 2}]`, in the order the rows first appear in the parts list; a row the design does not use is not listed. It is each use's row as the part was placed (a BUILD part's `config`, an insert's `config`). A use placed without a row is in `count` only (it is the component's default row), so `count` is at least the sum of the rows' counts; `rows` is empty for a part without rows.
- `count` is the parts list's quantity summed: how many times the design places the part, through every occurrence of the components it is in. A part placed nowhere (its last occurrence deleted) is left out.
- The entries come in the order of the parts list (the order the components were made).
