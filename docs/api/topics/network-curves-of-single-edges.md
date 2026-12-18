# Network curves of single edges

A `boundary_surface` network's `u` and `v` take, beside sketch curves, single edges as Boundary Surface's Network writes them, one entry per click in click order (app/COMMANDS.md, "Surface Extrude's arrows and Network curves of edges"): a named edge of a solid or a surface body `{"body": "F3.b0", "edges": ["E{…}"]}`, an open edge of a surface body `{"body": "F2.b0", "openings": [{"opening": {"faces": [...]}, "at": [[x, y, z]]}]}` (the opening's free edge nearest the point, as in Chains of edges). The model read them so before; the definition is unchanged.
