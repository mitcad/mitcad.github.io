# Faceted solid: common mesh faults accepted, refusals in words

Convert Mesh's Faceted solid (`mesh_convert` with `"mode": "faceted"`, commands-2.md) accepts three faults that STL files often have: triangles written twice (one stays), a wall of no thickness between two parts of the surface (left out, the parts joined), and slivers of no area within the weld tolerance (left out, their neighbours split). A closed shell inside another is a cavity of it, so a hollow part converts into one solid that exports to STEP; shells that cross each other are refused.
