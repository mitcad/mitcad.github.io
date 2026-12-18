# DXF R2000 files for strict readers

A Flat Pattern's R2000 file opened in MitCad and in lenient readers, but a strict reader refused it with a bad group sequence: the writer left out groups that the DXF reference lists and that such a reader expects at their place. An R2000 file now has:

- the dimension style table's own subclass with its group 71 (`0`: no handles follow), and the standard dimension style's text style (DIMTXSTY, group 340, the `Standard` text style);
- a plot style on each layer (group 390 after the line weight): the `Normal` entry of the `ACAD_PLOTSTYLENAME` dictionary, a dictionary with a default (`ACDBDICTIONARYWDFLT`, handle E) whose entry is a placeholder (`ACDBPLACEHOLDER`, handle F), both declared in the CLASSES section; the root dictionary names it beside `ACAD_GROUP`, and the dictionaries' entries carry their reactor group;
- arc angles in [0, 360) degrees (an end angle of 450 is the same arc, but not a value the reference program writes).

Not written, as the reference's minimal R2000 content does not need them: layouts (LAYOUT objects, `ACAD_LAYOUT`, the block records' group 340) and an `*Active` viewport; readers make their own. R12 files are as they were.

It returns the problems, each with its line.
