# Print jobs: geometry only or a print project

A slicer's 3MF (`export` with `dialect`) is delivered in one of two ways, decided by what is chosen, not by a switch:

- **Geometry only** (`"delivery": "geometry"` in the result): nothing is chosen (every body's material None, which a body has when neither it nor a component up its path has one; no printer or process profile; no print value set on the design, a component, an occurrence, a body or a plate; no slicer key of the design's; no filament change at a print height). The file carries the geometry, the placements, the core 3MF colours and each part's filament slot, slot 1 (MitCad keeps no slot number of a body's own), in the Bambu family's `Metadata/model_settings.config` (with the print plates and their objects when the plates are sent) or PrusaSlicer's `Metadata/Slic3r_PE_model.config`, and no project settings: no `project_settings.config` or `Slic3r_PE.config`, no stand-in printer, process or filament, no machine G-code. The receiver keeps its own printer, process and filaments. Cura's parts carry `cura:extruder_nr` 0 and nothing else. OrcaSlicer's file names MitCad as its `Application` instead of the Bambu family's and has the metadata `orca_published` `1` (a 3MF that brings no settings on purpose), as OrcaSlicer announces a file of the family without settings as one of an older version. Bambu Studio and QIDI Studio say so of every 3MF without settings, whatever it names.
- **Print project** (`"delivery": "project"`): anything chosen sends the printer, process and materials chosen with their overrides, as [Export to a slicer](../topics/print-profiles.md#export-to-a-slicer) describes. A project names every filament it uses: the slicer's project format has one list of filaments for the whole project and a slot number per object, so it cannot leave one body to the slicer's own filament while it sends materials for the others.

`export`'s `print_materials` is the print job's material per body (uid or name): a material id, or `null` for "None (slicer's own)". A body not listed prints with the design's material. A map with some bodies `null` and others not is refused in plain words (`The slicer's project format cannot leave one body to the slicer's own filament while it sends materials for the others. …`). The job's choice changes nothing in the design.

The **`print_job`** query answers what a job sends, before Send:

| query | fields | answer |
|---|---|---|
| `print_job` | `bodies` (uid or name, in the list's order), `dialect` (the slicer), optional `materials` (the job's choices so far per body: a material id or `null`; bodies not listed take the design's material, their own or their component's, else `null`; unless every body is listed, a mixed list is made sendable: the bodies without a material take the first body's, so that the list shows what is sent), optional `choose` (`{"body", "material"}`: a choice in the list; without `body` it is Set to all), optional `occurrences` (per body the occurrences picked, as the export takes them; else those shown), optional `plates` (`true`: the design's print plates are sent, not `bodies`, below) | `delivery`, `status`, `bodies`, `common`, `printer`, `process`, `notes`, `left_out`, `settings_notice`, `capabilities`, and `refused` for a refused choice (below) |

The rules of `choose`: Set to all gives every body the material (or `null`: the way back to geometry only). A material chosen for one body while every body is `null` goes to every body; with materials chosen, only that body changes. One body set to `null` while another carries a material is refused: the answer's `refused` says why in words (no names or ids) and the materials stay as they were.

The answer: `delivery` (`geometry` or `project`), `status` (`receiver`: geometry only, the receiver's own settings; `complete`: a printer, a process and every material chosen; `partial`: some parts come from the receiver's defaults, or the destination leaves chosen settings out), `bodies` (`body`, `name`, `material`, `material_name`), `common` (`{"material", "mixed"}`: the job-level value, the material every body has or `mixed`), `printer` and `process` (`{"chosen", "name"}`), `notes` (in words, what comes from the receiver's defaults: no printer, a printer with only MitCad's own settings, no process), `left_out` (in words, the chosen settings the destination does not take), `settings_notice` and `capabilities` (`project`, `printer`, `materials`, `sends`, `note`).

`settings_notice` is true for geometry only to Bambu Studio and QIDI Studio: they say themselves, whenever they open a 3MF without settings, that they load only its geometry, and nothing in the file prevents it. Tell the user that this is expected. It is false for every other slicer and for a print project.

The delivery is by the export's rule on the settings the export reads: each body at the occurrences it is sent at, and the design's filament changes and pauses, which make a project too. With `plates` it is that of an export of the plates: every body the plates print, with its plate's own values and filament changes; its material is the design's unless `materials` gives it one (`null` for every body the plates print after None and Set to all), and `bodies`, `common` and `choose` stay about the bodies listed. One case differs: a filament change above the top of the print is left out only when the export has made the meshes, so that a file with nothing else chosen is then geometry only.

```json
[{"query": "print_job", "bodies": ["Body1", "Body2"], "dialect": "bambu_studio"},
 {"query": "print_job", "bodies": ["Body1", "Body2"], "dialect": "bambu_studio",
  "choose": {"body": "Body1", "material": "pla"}}]
```

The export then takes the list as `"print_materials": {"Body1": "pla", "Body2": "pla"}`.

**UltiMaker Cura** gets no project stacks: `capabilities` are `sends` `["geometry", "extruder_slots", "process_values"]` with `printer` and `materials` false and a `note` that Cura uses the printer and materials chosen in Cura. Each body's slot is its object's `cura:extruder_nr` (0-based) and its process values its per-model settings. A chosen printer, materials, or process values Cura has no per-model setting for are listed in `left_out` and in the export's `warnings`.
