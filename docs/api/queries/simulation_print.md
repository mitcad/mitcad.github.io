# `simulation_print`

Gives a print strength study's print values, each with where it comes from (the study, the body's print settings or print orientation), the shear strength along the layers, its materials, what is missing in words, the print's mass and filament, the Infill Zones and an optimized infill's estimates.

A query of [Simulation studies: print strength](../topics/simulation-studies-print-strength.md). Asked as `{"query": "simulation_print", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "query": "simulation_print",
  "study": "PrintStrength1"
}
```

## Refusals and errors

- Another kind refuses it ("only a print strength study takes print values").

## In the reference

A study of `kind` `print_strength` is a linear static analysis of a part as it is printed by fused filament: walls along its sides, solid layers under its top and over its bottom faces, and infill inside, each element with its own material. Its supports, loads, contacts (bonded only), mesh and solver settings are a static study's; bolts, idealisations and mesh convergence are not taken.

Its print values come from the first body's print settings (the `print_settings` levels: body, occurrence, component, plate, the design's): `layer_height`, `extrusion_width` (a percentage of the nozzle's diameter turned into mm; 0, automatic, gives none), `perimeters`, `top_solid_layers`, `bottom_solid_layers`, `fill_density` and `fill_pattern`. The build direction is up from the bed of the body's print orientation (`set_print_orientation`), in the design's axes, else +Z. Every body of the study takes them; a body whose own values differ from them keeps the study from being solved, and the check names it. The study's own `print` part sets any of them instead:

```json
{"cmd": "add_simulation_study", "kind": "print_strength", "bodies": ["F1.b0"],
 "print": {"layer_height": 0.2, "infill_density": 30, "infill_pattern": "gyroid",
           "build_direction": [0, 0, 1], "shear_strength_z": 15}}
```

`print` holds `layer_height` and `line_width` (mm), `wall_loops`, `top_layers` and `bottom_layers` (whole numbers), `infill_density` (%, 0 to 100), `infill_pattern` (a print settings name), `build_direction` (any length) and `shear_strength_z` (MPa, the shear strength along the layers; left out, an uncalibrated estimate of 0.6 times the tensile strength across them). In `edit_simulation_study` the whole object replaces the study's, and `{}` takes every value from the print settings again. Another kind refuses it ("only a print strength study takes print values"). The material is the filament chosen in the body's print settings, else the body's own; a study material overrides both.

The `simulation_print` query gives each value as `{value, from, body}`, `from` `study`, `body`, `orientation`, `default` or `missing`, `body` the value without the study's own; also `shear_strength_z`, the `materials`, what is `missing` in words and the print's `estimate` with these values (`mass` g, `filament_length` m, `filament_volume` and `volume` mm³, as `print_estimate`'s, and `print_time` s). The print time is the extrusion's: one wall loop at `external_perimeter_speed`, the others at `perimeter_speed`, the infill at `infill_speed` (at 100 % at `solid_infill_speed`), each held down by `filament_max_volumetric_speed`; travel, acceleration, cooling, supports and heating are not in it, so a print takes longer. It is null while a speed it needs is not given:

```json
{"query": "simulation_print", "study": "PrintStrength1"}
→ {"study": "PrintStrength1",
   "values": {"layer_height": {"value": 0.2, "from": "body", "body": 0.2}, …,
              "build_direction": {"value": [0, 0, 1], "from": "default", "body": [0, 0, 1]}},
   "shear_strength_z": {"value": 17.64, "from": "material", "body": 17.64},
   "materials": [{"id": "3dprinting/petg/default", "name": "PETG"}],
   "missing": [], "estimate": {"mass": 12.4, "filament_length": 4.1, "print_time": 2650, …}}
```

Check names what is missing: a print value nothing gives ("the print settings give no layer height: set it in Print Settings"), and a material value a printed part needs: Young's modulus, Young's modulus across the layers (`youngs_modulus_z`), Poisson's ratio, the tensile strength and the tensile strength across the layers (`tensile_strength_z`), "tensile strength across the layers not given for PLA". The strength along the layers is the material's `tensile_strength_xy`, from printed specimens, else its `tensile_strength`, the raw plastic's, which is 20 to 40 % higher. The printing materials PLA, PETG, ABS and ASA give the strengths along and across the layers and the modulus across them from named filament data sheets (`tensile_strength_z.json`, `youngs_modulus_z.json`, the values) and have every value a printed part needs; HIPS, nylon and polycarbonate have no values across the layers.

- each element's covered fraction of the shell: the share of its volume within the walls' thickness of the faces they make the shell of, `f_w`, and within the skins' of the others, `f_s`, joined as `1 − (1 − f_w)(1 − f_s)` in each of 64 pieces of it (§4.4). The walls are `line_width + (wall_loops − 1) (line_width − layer_height (1 − π/4))` thick in the layers' plane, their lines overlapped as a slicer spaces them, and the skins `layers × layer_height` along the build direction, so that on a face at the angle `θ` from level the shell is the thicker of `walls · sin θ` and `skins · cos θ`;
- the shell is the solid material, transversely isotropic about the build direction (Young's modulus along and across the layers, the shear modulus across them by Saint-Venant's approximation); the infill that solid scaled by `c · ρⁿ` (Gibson and Ashby: gyroid c 1, n 1.5; cubic n 1.8; triangles and stars n 2; the patterns with a weak direction by that direction's walls in bending: grid, rectilinear and line `ρ³ / 4`, honeycomb `1.5 ρ³`; concentric, aligned rectilinear, the spirals, support cubic and lightning nothing; any other as grid) (§4.3), at most `ρ / (2 − ρ)`, the stiffest an isotropic infill can be (Hashin and Shtrikman); an element partly in the shell takes the volume blend `f · shell + (1 − f) · infill`, and its relative strength `rel = f + (1 − f) · s(ρ)` (§4.4), `s` the infill's strength beside the solid's: gyroid `0.25 ρ^1.5`, from tests of sliced and printed infill, cubic, triangles and stars `0.3 ρ^1.5`, an open foam's, grid `ρ² / 4`, honeycomb `ρ² / 2`; from 70 % on they rise to 1 at 100 %, where every pattern is solid;
- two safety factors at each node from its averaged stress and its elements' mean `rel`, each at most 10 (§4.7): the material's `σ_t · rel / σ_vM`, and the layer adhesion's from `(⟨σ_zz⟩₊ / (σ_t,z · lay))² + (τ / (τ_z · lay))² = 1 / SF²` with the stresses in the build direction's frame; the part's is the lower. `lay` is the strength of a level section, `f_w + (1 − f_w) · s_z(ρ)`: the top and bottom layers lie over the infill and do not relieve it (elements wholly in them do not count where others meet them); `s_z` is `s`, and `ρ²` for grid, rectilinear, line and honeycomb. The material's is also no more than `σ_t · lay / √(σ_zz² + 3 τ²)` where `lay` is below `rel`.

`simulation_field` shows them as `material_safety`, `layer_safety` and `print_safety` (no unit). `simulation_results` has `analysis` `print_strength` and `printed`: `min_material_safety`, `min_layer_safety` and `min_safety` (each `{value, at, load_case}`), `mass` (g: each element's volume times its solid share, the shell full and the rest at the infill density, times the density), the `build_direction`, the `infill_density` and whether the pattern has laws of its own (`infill_pattern_calibrated`; else it is counted as grid), and `coarse_mesh`, true when less than half of the shell's volume is in elements that lie wholly in it: the deflection and the stresses beside the shell are then rough. `notes` says in words what the numbers assume: a short load at room temperature, an infill as stiff and strong as the literature's laws say, layers as strong as one maker's good prints, and the coarse mesh. `simulation_studies` gives a solved study's `printed_results` (the same minima, `current`). The results cache keeps the printed part (formats 11, 12 and 15).

Limits, as the manual states them: linear and advisory; no residual stresses, warping, porosity, seams or print defects; the walls and skins found by distance, not by the slicer's paths; the infill an effective solid, not its cells; mass and gravity loads: the solve's gravity takes the solid density.

## Also described in

- [Simulation studies: an optimized infill](../topics/simulation-studies-an-optimized-infill.md)
