# A linked design's shaded view without its edges in DXF and DWG

A view of a linked design's drawing placed on a sheet (Linked drawing views) whose view in that design is shaded with `edges` false (Shaded drawing views without their edges) shows its faces alone on the sheet, in the PDF, the SVG and the print, as there; `export_drawing` to `.dxf` or `.dwg` writes its projected strokes in the line work as with `edges` on, as for a view of the design's own bodies. A Base View of this design that shows a linked component is drawn as the design's own views and needs nothing more.
