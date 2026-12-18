# Taper Edges of Thin Extrude and with a profile offset

An `extrude`'s `taper_edges` now also leans the walls of:

- Thin walls around a planar body face (`profile_face` with `thin`): `edges` of the face's body that bound the face. Each stands for the boundary curve `c<k>` the walls are swept from (the k-th edge of the face's boundary, as `face_boundary` gives them), and that curve's walls on both sides (`outer(c<k>[…])` and `inner(c<k>[…])`) lean. An edge that does not bound the face fails in words.
- Thin walls along body edges (`thin.edges`): `edges` among the edges the walls follow, each standing for the curve `c<k>` of the k-th edge listed; its walls `outer(c<k>)` and `inner(c<k>)` lean. An edge the walls do not follow fails in words ("a selected taper edge is not one of the edges the thin walls follow").
- Thin walls along sketch curves (`thin.curves`): `curves` among those curves; each curve's walls `outer(<curve>)` and `inner(<curve>)` lean. A curve the walls do not follow fails as a curve that bounds no profile.
- Sketch profiles with a `profile_offset`: the offset profile's segments keep the keys of the segments they come from, so a picked curve leans the walls of its offset pieces (a piece the offset adds is named after the one before it). A curve an inward offset removes fails as a curve that bounds no profile.

Picks are found again after upstream changes as other edge picks are; one edge picked twice, also under two names, fails in words. The geometry kernel leans the listed walls as for sketch profiles; for a thin wall the angle moves each of its two faces away from the wall's material, as Taper Angle does for all walls (the outside grows, a hole shrinks).
