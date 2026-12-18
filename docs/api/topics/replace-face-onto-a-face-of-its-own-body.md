# Replace Face onto a face of its own body

Replace Face continues one target face past its edges on a copy of its surface (a B-spline extended along its open directions). When the target is a face of the replaced faces' own body (rib ends that stick out of a rounding replaced by that rounding), the body's faces on the target's surface move onto the continued copy too (where it gives them the same points at the same parameters), so that the new faces merge with them into one face, which holds the target's name and the new face's (`F8:replace(…)`). Planar targets merge by their geometry.
