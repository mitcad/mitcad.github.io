# Inch clearance holes

The clearance hole table has inch screws beside the metric ones: the Unified screw sizes `#0`, `#1`, `#2`, `#3`, `#4`, `#5`, `#6`, `#8`, `#10`, `1/4`, `5/16`, `3/8`, `7/16`, `1/2`, `5/8`, `3/4`, `7/8` and `1`, in the data file's section `inch` in inches, given in millimetres (times 25.4, to a nanometre):

- ASME B18.2.8: the clearance hole of the close, normal and loose fit (the minimum diameter, the nominal drill's). They are stored and answered as `fine`, `normal` and `coarse`, the same three series as ISO 273's; `close` and `loose` are read as `fine` and `coarse`.
- ASME B18.3, drill and counterbore sizes for socket head cap screws: the counterbore's diameter; its depth is the head's height H (max), so that the tallest head is flush with the face. A counterdrill takes the counterbore's diameter and depth, its cone 90° as a metric one's.
- ASME B18.3, hexagon socket flat countersunk head cap screws: the head's diameter A (max, theoretical sharp), the countersink at 82° in which the largest head is flush with the face.

`hole_sizes` takes `family`: `metric` (when left out: the answer as before), `inch` (the inch sizes, their fits and first size) or `all` (the metric sizes, then the inch ones, with the metric fits and first size). A `size` names its own standard and may be written with its pitch or unit (`1/4-20`, `1/4-28 UNF`, `1/4"`, `#10-24`: the size `1/4`, `#10`); `family` is then ignored. Each entry of `sizes` has `family` (`metric`, `inch`); an inch entry has `size`, `diameter` (the basic major diameter), `clearance` (`fine`, `normal`, `coarse`), `counterbore` (`diameter`, `depth`), `counterdrill` (`diameter`, `depth`, `angle` 90) and `countersink` (`diameter`, `angle` 82), no nut or insert. The answer adds `family` (the standard of its `fits` and `default_size`: the size's, else `inch` for `family` `inch`, else `metric`), `families` (`family`, `title` Metric or Inch, `fits` with their titles: Fine, Normal, Coarse or Close, Normal, Loose, and `default_size`: `M6`, `1/4`) and `standards.inch` (`clearance`, `counterbore`, `countersink_head`: the three sections' titles). A size neither standard has is refused with both lists: `no clearance hole for the screw size M7: the metric sizes are M1.6, …; the inch sizes are #0, …`.

A clearance hole's `clearance` names an inch size as a metric one: `{"size": "1/4", "fit": "normal"}`; the hole is cut at its own plain values, as every hole, so its saved values never change with the table. A metric hole's definition and values are as before.

Licences: the inch numbers are MitCad's own data under the MIT licence, dimensions tabulated from the standards named; no text, table layout or drawing of a source is copied. The counterbore's depth rule (the head's height) and the counterdrill's 90° cone are MitCad's own choices.

The Hole panel's Screw Standard: app/COMMANDS.md, Hole: Inch clearance holes.
