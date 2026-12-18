# Linked designs

A component inserted with `insert_component` and `link` (its default) is a **linked component**: it shows a design file (or a library's design) and changes only with it. `insert_component` itself, its fields and the occurrences it places are in [Components and occurrences](../topics/components-and-occurrences.md). A link holds its design in one of these forms:

- **Flat** (a plain link): the design's visible bodies as one base feature of the linked component, its faces `<feature>:import(<j>)`; for a design without components, a library part, and chosen parts.
- **With its sketches and construction geometry** (`references`): a flat link of a design that shows sketches or construction features ([Sketches and construction geometry of linked designs](../topics/sketches-and-construction-geometry-of-linked-designs.md)).
- **Chosen parts** (`parts`): only chosen occurrences and root bodies of the design (Linked parts of a design).
- **With its components** (`tree`): the design's components, occurrences and joints, read only, so that its occurrence can be made Flexible ([A whole design linked with its components](../topics/a-whole-design-linked-with-its-components.md)).
- **With options** (`parameters`, `config`): a derived part of the design, or the tree with options, read in a row and values ([Options of inserted components](../topics/options-of-inserted-components.md)).
- **A circuit board** (`insert_board`, [Circuit boards](../topics/circuit-boards.md)) and **an envelope** (`set_link_envelope`, Show as Envelope).

A link follows its file only in the design's project, from the folder of the design file (Linked designs from outside the project). The file is read when the design opens (`update_links`) and on Update Link (`update_link`); what the reading keeps and follows is in the sections below.
