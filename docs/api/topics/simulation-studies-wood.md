# Simulation studies: wood

A study calculates a material as equally stiff in every direction, and a wood's Young's modulus and thermal expansion are those along its grain. A study with a body whose material is of the class Wood says so in words:

- **Check:** a note among `simulation_check`'s `notes`: "wood (Shelf) is calculated as stiff in every direction as along its grain, but across the grain it is 6 to 20 times softer"; a thermal stress study has a second one on the expansion. A note does not keep the study from being solved.
- **The results:** `material_notes` (an array of texts, empty for none) in the answers of `solve_simulation_study` and `simulation_results`, in the Results panel and in the report before the numbers. A fatigue study has them, those of its static study, among its `warnings`.

A body calculated as a beam has none, because it bends along its grain, and neither has a thermal study, which reads no stiffness. The ranges are of the USDA Wood Handbook's Table 5-1.
