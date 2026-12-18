# Surface extrusions of curves as drawn

- An `extrude` with `surface` and `curves` takes `curves_as_drawn` (default off): each chain of the curves runs the way its first listed curve was drawn, whichever way it bends, so the walls' faces face as the curves run. Off, as before, an open chain runs so that it bends to the left about the sketch normal and a closed one counter-clockwise (as thin walls), a straight one as drawn. Turning a chain round turns its walls' faces over; the walls' shape is the same either way. Refused without `surface` and `curves`: `only a surface extrusion of sketch curves runs them as they were drawn`.
- The `.FCStd` import sets it on the surface extrusion of a Part Extrusion's splines in no plane and helices: FreeCAD's prism faces face as its edges run.
