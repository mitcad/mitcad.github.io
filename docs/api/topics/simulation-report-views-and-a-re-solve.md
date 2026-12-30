# Simulation: report views and a re-solve

- **Pictures of the views chosen:** `simulation_report`'s `pictures` are the views the caller chose for the report, in their order (the app's Add View to Report: the result shown, its deformation scale, the camera and the section planes as the view shows them), or the current view when none was chosen. Each picture takes `legend` (optional): its legend in words, the shown range with its unit, the bands and the deformation's scale, written under its caption. More than one picture are numbered (`Picture 2: Displacement, Service`). `values` (optional) is a table under the picture, a row each, in the caller's words: `[{"name": "Highest", "value": "61.8 MPa"}]`.
- **On paper:** a table's headings are its `<thead>`, so that a viewer that prints the page repeats them after a page break; a value in a table is joined to its unit by a no-break space (U+00A0), which a program that reads the page's texts has to expect; a picture is at most as wide as the page.
- **A re-solve after a change:** a solved study whose design changes keeps its results readable with `current` false in `simulation_results`, `simulation_mesh` and `simulation_report`; the supports and loads on faces the change keeps stay on them, and `simulation_check` names the ones whose faces are gone. Solved again (no file in between), the results are the changed design's and current again.

| Extends | Fields | Result |
|---|---|---|
| `simulation_report` | `pictures`: also `legend` (text) and `values` (`{name, value}`, texts) per picture | as before |
