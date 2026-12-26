# A leader's point on edited geometry

The arrow of a leader (a note, a hole callout, a datum label, a feature control frame, a material or process note) stays on its pick when the model changes. Only `at`, the point as picked, is kept, and the arrow is worked out from it on the pick as it is now:

- **a circular edge**: the point of the edge's circle, in its own plane and of its radius, in the direction `at` lies in from its axis. A rim that moved along its axis or became larger takes the arrow with it, on the side picked;
- **a round face**: the same direction, as high along the axis as `at`;
- **a planar face, a straight edge, an axis**: `at` brought onto it;
- **an arc, and a face within its boundary**: where the edge or the face ends short of that point, its nearest point (the kernel's `nearest_point`); a planar face picked without `at` keeps its middle;
- **a mesh's face or body**: `at` itself while it lies on the triangles, else the nearest point of the triangles as they are now.

The direction is read from `at` in the pick's own coordinates, so that it turns with the pick's occurrence. A pick that is gone breaks the annotation, as before: its arrow never moves to another element.

Code: `note_shape`, `on_its_pick`, `nearest_on_pick`.
