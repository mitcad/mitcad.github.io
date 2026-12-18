# Surface Loft rails along open sections

GitHub mitcad/: two lugs, the second a mirror image stood a quarter turn up, with a tangent Blend Curve from each corner of the first lug's flat end to the matching corner of the second's. A surface `loft` through the two facing edges (`edges` sections, one edge each) with the two blend curves as `rails` (`{"feature": "F6"}`) was refused (`unsupported: loft rails with open sections`). It now builds.

The kernel's skinned loft (`skinned_loft`) takes rails along open sections (chains of curves or edges that do not close):

- **Vertices at the ends.** A rail meets an open section at one of its vertices, where one of its curves starts or where its last curve ends; the sections are split where a rail meets them inside a curve, as before. Rail and section ends meet within the loft's tolerance (1e-4 mm or 1e-6 of the sections' size).
- On the reported lugs the two ways round differed by 0.03 mm in all and the nearer one crossed the rails, a twisted surface. Each section whose rails meet it at the first section's vertices only when it runs the other way is now turned round. When no way round makes every rail meet every section at the same vertex, the loft is refused: `the open sections could not be matched along their rails: each rail must meet every section at the same corner or end of it`.
- **Stretched between the rails.** Each face is bent towards the rails on either side of it, as for a closed section, nothing going round. Beyond the outermost rails, the two nearest rails' stretch carries on. With one rail, the whole section moves with it. End conditions along rails (Perpendicular to Face, Tangent) work as for closed sections.
- **Words.** A rail that misses a section names the sections as the panel lists them: a surface's `rail 2 misses the second section by 0.5 mm`, a solid's `... the second profile ...` as before.

The model's `loft` passed rails with open curve sections already; only the kernel refused them. `closed` and `ruled` stay refused with rails, and rails with a point section stay unsupported.

See app/COMMANDS.md "Surface Loft and Blend Surface between two lugs".
