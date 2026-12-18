# MitCad API reference

The model API of MitCad 0.91.0: the commands and queries that scripts, `mitcad-cli` and MCP clients send as JSON, and the feature types they define. Start with the [overview](overview.md).

## Commands

### Components and occurrences › Component commands and queries

- [`insert_component`](commands/insert_component.md): Inserts a library's component into the active component, linked (read only, default) or as an editable copy, with its options set by parameters and placed by transform or on a mount frame.
- [`create_component`](commands/create_component.md): Makes a new empty component with one occurrence in the active component.
- [`components_from_bodies`](commands/components_from_bodies.md): Makes a component of each body, the body moved into it.
- [`activate_component`](commands/activate_component.md): Makes a component the active one, which new features go into.
- [`rename_component`](commands/rename_component.md): Renames a component, by a name or by a text formula (one of the two).
- [`ground_occurrence`](commands/ground_occurrence.md): Grounds an occurrence where it is (joints and drags do not move it), or frees it.
- [`set_occurrence_visible`](commands/set_occurrence_visible.md): Shows or hides an occurrence, or makes its visibility follow a condition.
- [`set_occurrence_transform`](commands/set_occurrence_transform.md): Places an occurrence.
- [`copy_occurrence`](commands/copy_occurrence.md): Another occurrence of the same component (a linked copy).
- [`paste_new`](commands/paste_new.md): An independent copy of an occurrence's component (Paste New) as a new component with one occurrence.
- [`delete_occurrence`](commands/delete_occurrence.md): Deletes an occurrence (with its component when it was the last).
- [`reparent_occurrence`](commands/reparent_occurrence.md): Moves an occurrence (and others of the same parent) under another parent, staying where it is in space.
- [`set_occurrence_flexible`](commands/set_occurrence_flexible.md): Makes an occurrence flexible (its component's joints move in its parent for it alone) or rigid.
- [`pose_occurrence`](commands/pose_occurrence.md): Moves an occurrence that no joint, constraint or rigid group holds from where it is shown, for this session only: its pose.

### Commands › Appearances

- [`create_appearance`](commands/create_appearance.md): Adds an appearance to the document; the fields given set its parameters, the others are those of based_on or the defaults.
- [`edit_appearance`](commands/edit_appearance.md): Changes the given parameters of a document appearance (id).
- [`delete_appearance`](commands/delete_appearance.md): Deletes a document appearance; bodies and faces that used it get the default look.

### Commands › Render settings

- [`set_render_settings`](commands/set_render_settings.md): Changes the given fields of the render settings, per section.
- [`reset_render_settings`](commands/reset_render_settings.md): Gives the render settings their defaults.

### Commands › Timeline and parameters

- [`add_feature`](commands/add_feature.md): Adds a feature at the timeline marker (or after/index) and recomputes.
- [`edit_feature`](commands/edit_feature.md): Replaces a feature's definition (the same type) and recomputes.
- [`delete_feature`](commands/delete_feature.md): Deletes a feature.
- [`suppress_feature`](commands/suppress_feature.md): Suppresses a feature, takes the suppression away, or makes it follow a condition.
- [`reorder_feature`](commands/reorder_feature.md): Moves a feature to another timeline position; refused when it would come before what it depends on.
- [`rename_feature`](commands/rename_feature.md): Renames a feature.
- [`rename_body`](commands/rename_body.md): Renames a body, by a name or by a text formula (one of the two).
- [`set_marker`](commands/set_marker.md): Moves the timeline marker: the features from position on are rolled back.
- [`add_parameter`](commands/add_parameter.md): Adds a named user parameter.
- [`set_parameter`](commands/set_parameter.md): Changes a parameter, all its fields in one undo step.
- [`set_units`](commands/set_units.md): Sets the design's length unit and, optionally, the decimal places sketch lengths are shown with in each length unit (4 for a unit without a choice of its own), whether decimal lengths drop trailing…
- [`rename_parameter`](commands/rename_parameter.md): Renames a parameter; the expressions that use it follow.
- [`remove_parameter_name`](commands/remove_parameter_name.md): Gives a named parameter its automatic name back, writing its value into the expressions that used the name.
- [`delete_parameter`](commands/delete_parameter.md): Deletes a user parameter no expression uses.
- [`recompute`](commands/recompute.md): Recomputes the design.
- [`group_features`](commands/group_features.md): Groups a run of features on the timeline.
- [`ungroup`](commands/ungroup.md): Takes a timeline group away; its features stay.
- [`rename_group`](commands/rename_group.md): Renames a timeline group.
- [`add_parameter_group`](commands/add_parameter_group.md): Makes a group of user parameters, with the parent groups it lacks; a group may hold no parameter.
- [`rename_parameter_group`](commands/rename_parameter_group.md): Renames a group of user parameters: its subgroups and the parameters in them follow.
- [`delete_parameter_group`](commands/delete_parameter_group.md): Deletes a group of user parameters: its parameters move to its parent group (out of any group at the top) and its subgroups up a level; no parameter is deleted.
- [`set_parameter_group`](commands/set_parameter_group.md): Moves user parameters into a group in one undo step (the group made when it does not exist), or out of their groups with "".
- [`set_parameter_group_properties`](commands/set_parameter_group_properties.md): Changes a parameter group's properties as a section of the design's form, in one undo step that recomputes nothing.
- [`order_parameter_group`](commands/order_parameter_group.md): Puts a group's own parameters and/or its subgroups in a new form order, in one undo step that recomputes nothing; those not listed follow in their order.

### Commands › Undo, revisions and the saved state

- [`undo`](commands/undo.md): Undoes the last undo step.
- [`redo`](commands/redo.md): Redoes the last undone step.
- [`merge_undo`](commands/merge_undo.md): Merges the undo steps made since an undo depth into one step with this label.

### Commands › Visibility and display

- [`set_body_visible`](commands/set_body_visible.md): Shows or hides a body, or makes its visibility follow a condition; one of visible and expression.
- [`set_body_material`](commands/set_body_material.md): Sets a body's material, from the design or a library, with its appearance or keeping the body's.
- [`set_body_appearance`](commands/set_body_appearance.md): Sets a body's appearance (an appearance outside its material's list joins it).
- [`set_feature_visible`](commands/set_feature_visible.md): The light bulb of a sketch or a construction feature.
- [`set_origin_visible`](commands/set_origin_visible.md): Shows or hides the root's origin planes, axes and point.
- [`set_isolation`](commands/set_isolation.md): Isolates the view to bodies and occurrences; none (an empty list) shows everything again.

### Commands › Appearances of faces

- [`set_face_appearance`](commands/set_face_appearance.md): Sets the appearance of faces of a body.
- [`clear_face_appearances`](commands/clear_face_appearances.md): Takes every face appearance of a body away.

### Commands › Visibility and display › Display size of construction planes and axes

- [`set_datum_display_size`](commands/set_datum_display_size.md): How large a construction plane (its square's side) or axis (its line) is drawn; only the drawing changes.

### A construction plane's or axis's display size with its feature, and Keep Screen Size

- [`set_datum_screen_size`](commands/set_datum_screen_size.md): Draws a construction plane or axis at a size on the screen whatever the zoom (on), or in millimetres again (off); only the drawing changes, its display size is kept.

### Commands › Visibility and display › Acknowledged warnings

- [`acknowledge_warnings`](commands/acknowledge_warnings.md): Marks features' warnings as seen (the timeline's acknowledged), or shows them again; lapses when a warning changes.

### Commands › Named views

- [`add_named_view`](commands/add_named_view.md): Saves a camera as a named view.
- [`delete_named_view`](commands/delete_named_view.md): Deletes a named view.
- [`rename_named_view`](commands/rename_named_view.md): Renames a named view.

### Commands › Analyses

- [`add_analysis`](commands/add_analysis.md): Adds a section, print, draft, point cloud deviation, minimum radius, minimum distance, zebra, curvature, isocurve, environment, accessibility or thickness analysis, a curvature comb or a symmetry…
- [`edit_analysis`](commands/edit_analysis.md): Replaces an analysis' definition (any type add_analysis takes).
- [`set_analysis_visible`](commands/set_analysis_visible.md): Shows an analysis (hiding the others) or hides it; an interference check is never shown.
- [`rename_analysis`](commands/rename_analysis.md): Renames an analysis.
- [`delete_analysis`](commands/delete_analysis.md): Deletes an analysis.

### Commands › Render lights

- [`add_render_light`](commands/add_render_light.md): Adds a light of the render settings with the fields given (all optional).
- [`edit_render_light`](commands/edit_render_light.md): Changes the given fields of a light (null: the field's default).
- [`delete_render_light`](commands/delete_render_light.md): Deletes a light of the render settings.

### Sheet Unfold, Refold and Flat Pattern › Flat Pattern

- [`set_flat_pattern`](commands/set_flat_pattern.md): Creates or changes a sheet-metal body's Flat Pattern; a field left out keeps its setting (a new one needs stationary).
- [`remove_flat_pattern`](commands/remove_flat_pattern.md): Removes a body's Flat Pattern.

### Joints › Commands and queries

- [`add_joint`](commands/add_joint.md): Adds a joint: origin a on geometry of one occurrence joined to origin b on another's.
- [`add_as_built_joint`](commands/add_as_built_joint.md): Joins two occurrences where they are; an origin sets the frame of the free motions.
- [`add_rigid_group`](commands/add_rigid_group.md): Adds a rigid group: occurrences that move as one.
- [`drive_joint`](commands/drive_joint.md): Drives a joint's free motions.
- [`drag_occurrence`](commands/drag_occurrence.md): Drags an occurrence as far as its joints let it.

### Assembly constraints

- [`add_constraint_set`](commands/add_constraint_set.md): Adds a constraint set: rows that hold occurrences against each other.

### Configurations: options, rows and rules › Commands and queries

- [`set_configurations`](commands/set_configurations.md): Sets the design's configuration table.
- [`apply_configuration`](commands/apply_configuration.md): Applies a configuration row.
- [`configure`](commands/configure.md): Chooses option values, with the rules' cascade.

### Options of inserted components

- [`set_component_parameters`](commands/set_component_parameters.md): Sets an inserted (library or linked) component's options, in all its occurrences (and its variants, which differ only in values kept per occurrence), or with occurrence in that one only: it moves to…
- [`build_place`](commands/build_place.md): Places a part: a profile on a side or an end of another, a mate on a frame, or the first part on a plane, point or face.
- [`set_occurrence_parameters`](commands/set_occurrence_parameters.md): Sets the values an occurrence of an inserted component keeps of its own: its source's user parameters marked per_occurrence (a label's text).

### Configurations and tables

- [`generate_configuration_rows`](commands/generate_configuration_rows.md): One configuration row per key of a table's column, setting an option to it.

### Moving features into components

- [`move_to_component`](commands/move_to_component.md): Move Features into a Component: bodies (with the features that make them) or features go into one new component, or each group into its own.
- [`move_history_into_component`](commands/move_history_into_component.md): Moves a base feature's history into the component its bodies are in.
- [`set_hybrid_assembly`](commands/set_hybrid_assembly.md): Allows components beside modelled bodies in the root (a hybrid assembly) without asking again, or asks again.

### Design policy

- [`set_policy`](commands/set_policy.md): Sets a component's design policy: a preset first, then settings changed (the others stay).

### Sketch commands

- [`sketch.create`](commands/sketch.create.md): Adds a planar sketch at the timeline marker.
- [`sketch.add_rectangle`](commands/sketch.add_rectangle.md): A dimensioned rectangle: a fixed first corner, horizontal and vertical sides, width and height dimensions.
- [`sketch.add_circle`](commands/sketch.add_circle.md): A circle with a fixed centre and a diameter dimension.
- [`sketch.add_point`](commands/sketch.add_point.md): A new point.
- [`sketch.add_line`](commands/sketch.add_line.md): A line.
- [`sketch.rectangle`](commands/sketch.rectangle.md): Four joined lines, counter-clockwise; with radius four arcs too.
- [`sketch.circle`](commands/sketch.circle.md): A circle.
- [`sketch.arc`](commands/sketch.arc.md): An arc, counter-clockwise unless clockwise.
- [`sketch.polygon`](commands/sketch.polygon.md): A regular polygon of joined lines on a construction circle.
- [`sketch.slot`](commands/sketch.slot.md): A slot: two end arcs, two tangent sides and a construction centre line or arc.
- [`sketch.ellipse`](commands/sketch.ellipse.md): An ellipse, or with start and end an elliptical arc.
- [`sketch.spline`](commands/sketch.spline.md): A spline through its points, or with degree by its control points.
- [`sketch.add_text`](commands/sketch.add_text.md): A text whose glyphs bound profiles.
- [`sketch.edit_text`](commands/sketch.edit_text.md): Changes a text; the fields left out stay.
- [`sketch.add_constraint`](commands/sketch.add_constraint.md): Adds a constraint; a coincident between two curves' end points merges them into one point.
- [`sketch.add_dimension`](commands/sketch.add_dimension.md): Adds a dimension, driving (with a parameter) or driven.
- [`sketch.set_dimension`](commands/sketch.set_dimension.md): Changes a dimension's value; a driven one becomes driving.
- [`sketch.set_driven`](commands/sketch.set_driven.md): Makes a dimension driven or driving.
- [`sketch.set_signed`](commands/sketch.set_signed.md): Makes a horizontal or vertical distance signed (b - a) or not; the point stays.
- [`sketch.set_diameter`](commands/sketch.set_diameter.md): Makes a radius dimension a diameter or a diameter a radius, in place; what uses its parameter keeps its value.
- [`sketch.remove`](commands/sketch.remove.md): Removes points, curves, texts, constraints, dimensions, patterns and offsets, with what depends on them.
- [`sketch.set_construction`](commands/sketch.set_construction.md): Makes curves construction curves or ordinary ones.
- [`sketch.set_centerline`](commands/sketch.set_centerline.md): Makes lines centre lines or not.
- [`sketch.set_fixed`](commands/sketch.set_fixed.md): Fixes points and curves where they are, or frees them.
- [`sketch.drag`](commands/sketch.drag.md): Pulls geometry as far as the constraints allow.
- [`sketch.move`](commands/sketch.move.md): Moves, rotates or copies geometry once; the constraints are kept.
- [`sketch.trim`](commands/sketch.trim.md): Removes the piece of a curve around a place between its cuts: the curves that cross it and the sketch points lying on it (not its own points).
- [`sketch.extend`](commands/sketch.extend.md): Extends the end of a line or arc nearest a place to the next curve.
- [`sketch.fillet`](commands/sketch.fillet.md): A tangent arc with a radius dimension at a corner, or at several corners.
- [`sketch.chamfer`](commands/sketch.chamfer.md): A line across a corner with its distance (and distance or angle) dimensions, or across several corners: the first corner dimensioned, the others by expressions of its parameters.
- [`sketch.offset`](commands/sketch.offset.md): Offsets a chain of joined curves, or a closed curve, to its right (a closed curve: positive is out).
- [`sketch.mirror`](commands/sketch.mirror.md): Mirrored copies with symmetric constraints.
- [`sketch.circular_pattern`](commands/sketch.circular_pattern.md): Copies turned about a centre.
- [`sketch.rectangular_pattern`](commands/sketch.rectangular_pattern.md): Copies in rows and columns.
- [`sketch.edit_pattern`](commands/sketch.edit_pattern.md): Changes a pattern; the copies follow.
- [`sketch.edit_offset`](commands/sketch.edit_offset.md): Changes an offset's distance, side or corners; of an offset to both sides, both sides; its direction turns an offset to one side into a pair and back.
- [`sketch.project`](commands/sketch.project.md): Projects edges, faces, vertices or another sketch's geometry into the sketch as fixed reference entities.
- [`sketch.set_dimension_text`](commands/sketch.set_dimension_text.md): Where a dimension's value is shown.
- [`sketch.clean_up_projections`](commands/sketch.clean_up_projections.md): Removes duplicate and overlapping projected curves.
- [`sketch.clean_up_stale_projections`](commands/sketch.clean_up_stale_projections.md): Removes or trims projected curves that no longer match their source.
- [`sketch.convert_projected`](commands/sketch.convert_projected.md): Makes projected curves and points ordinary free sketch geometry; of profiles, the projected curves of their boundaries and the face's edges that bound them.
- [`sketch.project_again`](commands/sketch.project_again.md): Projects anew a linked projection that stopped following its source.
- [`sketch.add_code`](commands/sketch.add_code.md): A QR code of a text.
- [`sketch.edit_code`](commands/sketch.edit_code.md): Changes a QR code.
- [`sketch.set_active`](commands/sketch.set_active.md): Makes constraints and dimensions inactive (kept, left out of the solve) or active again.
- [`sketch.redefine_plane`](commands/sketch.redefine_plane.md): Moves the sketch to another plane or face and places it there.
- [`sketch.insert_spline_point`](commands/sketch.insert_spline_point.md): A point on a spline where it is nearest a place.
- [`sketch.remove_spline_point`](commands/sketch.remove_spline_point.md): Removes a point of a spline; the spline stays, fitted again through the rest or with one control point and one knot fewer. sketch.remove of the point deletes the spline instead.
- [`sketch.break`](commands/sketch.break.md): Break (crossings) or Split at Point (point): splits a curve into pieces that all stay, sharing their ends; a line's pieces collinear, an arc's equal; constraints and dimensions go to the piece they belong to.
- [`sketch.explode_text`](commands/sketch.explode_text.md): Explode Text: a text or QR code becomes plain, unconstrained sketch curves where it is laid out now, one line per straight piece of its outlines and one spline (degree 2 or 3, by its control points)…
- [`sketch.extend_to_meet`](commands/sketch.extend_to_meet.md): Extend to Meet: two curves (line + line, line + arc, arc + arc) extended or shortened to a point where their whole lines and circles meet, the two ends becoming one shared point.
- [`sketch.conic`](commands/sketch.conic.md): A conic curve from start to end whose end tangents meet at the shoulder apex (an ordinary point that constraints and dimensions hold), shaped by rho between 0 and 1: 0.5 a parabola, less an…
- [`sketch.set_rho`](commands/sketch.set_rho.md): Changes a conic's Rho: a number between 0 and 1, a parameter's name or an expression of parameters (the conic follows it); an empty text stops it following a parameter.

### Equal spacing in sketches

- [`sketch.add_equal_spacing`](commands/sketch.add_equal_spacing.md): Holds anchors equally spaced, with a common spacing dimension when asked.
- [`sketch.edit_equal_spacing`](commands/sketch.edit_equal_spacing.md): Changes an equal spacing.

### BUILD: profile assemblies › Commands

- [`build_connect`](commands/build_connect.md): Connects the members of a junction with a connector or fastener, or cuts joinery.
- [`build_panel`](commands/build_panel.md): Places a panel on a face or a slot frame of the frame's profiles.
- [`build_edit`](commands/build_edit.md): Edits a placed part.
- [`build_remove`](commands/build_remove.md): Removes a placed part and what it adds.
- [`build_upgrade`](commands/build_upgrade.md): Places again by the current rule the slot connectors and fasteners the first placing rule placed, and sets right the fasteners held by a mount frame the wrong way round.

### BUILD: choosing and swapping fasteners

- [`build_swap_fasteners`](commands/build_swap_fasteners.md): Swaps fasteners in place for another fastener.

### Motion studies and contact sets

- [`add_motion_study`](commands/add_motion_study.md): Adds a motion study: joints' motions keyed at steps.
- [`edit_motion_study`](commands/edit_motion_study.md): Renames a motion study, changes its steps or replaces its keys.
- [`delete_motion_study`](commands/delete_motion_study.md): Deletes a motion study.
- [`set_study_key`](commands/set_study_key.md): Keys a joint's motion at a step of a study (Add Key).
- [`remove_study_key`](commands/remove_study_key.md): Removes a joint motion's key at a step, or every key of the motion.
- [`play_study`](commands/play_study.md): Moves the joints to a study's values at a step.
- [`add_contact_set`](commands/add_contact_set.md): Adds a contact set: occurrences whose bodies stop each other's motion.
- [`edit_contact_set`](commands/edit_contact_set.md): Renames a contact set, replaces its occurrences or suppresses it.
- [`delete_contact_set`](commands/delete_contact_set.md): Deletes a contact set.

### Motion links

- [`add_motion_link`](commands/add_motion_link.md): Adds a motion link: one joint's motion follows another's.

### Body transfers

- [`transfer_bodies`](commands/transfer_bodies.md): Body Transfer: moves bodies into an existing component on the timeline.

### Gears

- [`link_gears`](commands/link_gears.md): Links a gear with the gear it meshes with: the motion link of their joints worked out from the gears.

### Properties

- [`set_property`](commands/set_property.md): Sets a typed property of a component, occurrence or body.
- [`remove_property`](commands/remove_property.md): Removes a stored property; an occurrence's component value shows again.
- [`define_property_type`](commands/define_property_type.md): Defines an own property type.
- [`edit_property_type`](commands/edit_property_type.md): Changes an own property type.
- [`remove_property_type`](commands/remove_property_type.md): Removes an own property type.

### The sketch's axes and origin as entities

- [`sketch.axis`](commands/sketch.axis.md): The sketch's own axis or origin as an entity: the one there is, or a new one.

### Reorient Design

- [`reorient_design`](commands/reorient_design.md): Reorient Design: turns the whole design about an origin axis, or so that an origin plane's frame becomes XY's.

### Materials

- [`create_material`](commands/create_material.md): Adds a material to the design (or, with library, to that library).
- [`edit_material`](commands/edit_material.md): Changes the given fields of the design's material (or, with library, that library's item).
- [`delete_material`](commands/delete_material.md): Deletes the design's material (or, with library, that library's item).
- [`set_component_material`](commands/set_component_material.md): Sets a component's default material for its bodies without one of their own.

### Print profiles

- [`create_print_profile`](commands/create_print_profile.md): Adds a printer or process profile to the design (or, with library, to that library).
- [`edit_print_profile`](commands/edit_print_profile.md): Changes the given fields of the design's profile (or, with library, that library's item).
- [`delete_print_profile`](commands/delete_print_profile.md): Deletes the design's profile (or, with library, that library's item).
- [`import_print_profile`](commands/import_print_profile.md): **Headless MCP import.** `model_command` permits `import_print_profile` and `import_slicer_presets` into the design only (`into` omitted or `design`).
- [`import_slicer_presets`](commands/import_slicer_presets.md): The import of an installed slicer's presets (`import_slicer_presets`) keeps a process's or filament's `compatible_printers` as the slicer has it, and an empty list of a preset's own does not hide the…

### Placement by picked geometry › Gear Pair

- [`add_gear_pair`](commands/add_gear_pair.md): Adds two gears in one undo step, the second meshing with the first; when either is refused, neither.

### Placement by picked geometry › Belt Drive

- [`add_belt_drive`](commands/add_belt_drive.md): Adds two pulleys in one undo step; when either is refused, neither.

### Measurement objects

- [`add_measurement`](commands/add_measurement.md): Keeps a measurement (a dimension annotation) of one or two picks, measured at the timeline marker whenever asked.
- [`rename_measurement`](commands/rename_measurement.md): Renames a measurement.
- [`set_measurement_color`](commands/set_measurement_color.md): Sets a measurement's colour.
- [`set_measurement_visible`](commands/set_measurement_visible.md): Shows or hides a measurement (its light bulb).
- [`set_measurement_kind`](commands/set_measurement_kind.md): Changes what a measurement shows of its picks.
- [`delete_measurement`](commands/delete_measurement.md): Deletes a measurement.

### Annotations

- [`add_annotation`](commands/add_annotation.md): Adds an annotation: a dimension of one or two picks or a leader note (a note, datum label, feature control frame, hole callout, material or process note) on one, ISO 129 style in mm.
- [`edit_annotation`](commands/edit_annotation.md): Changes one annotation (name) or several (names); null sets a field back to its default.
- [`delete_annotation`](commands/delete_annotation.md): Deletes an annotation (name) or several (names).

### Parameters as CSV

- [`import_parameters_csv`](commands/import_parameters_csv.md): Imports parameters from CSV text.

### Purge volumes

- [`set_purge_volumes`](commands/set_purge_volumes.md): Sets the purge volumes of pairs of materials by hand, or resets pairs to their computed volumes.

### Drawings in the design

- [`add_drawing`](commands/add_drawing.md): Adds a drawing to a component's Drawings folder with one sheet, or the sheets an export lays out (layout).
- [`edit_drawing`](commands/edit_drawing.md): Renames a drawing and sets the defaults of its dimensions and annotations.
- [`delete_drawing`](commands/delete_drawing.md): Deletes a drawing (or a cut sheet).
- [`add_drawing_sheet`](commands/add_drawing_sheet.md): Adds a sheet with the last sheet's setup, without its views and notes.
- [`delete_drawing_sheet`](commands/delete_drawing_sheet.md): Deletes a sheet with its views; a drawing keeps one sheet at least.
- [`add_drawing_view`](commands/add_drawing_view.md): Adds a view to a sheet: a base view of the model, or a projected, section or detail view of another view; points in sheet mm.
- [`edit_drawing_view`](commands/edit_drawing_view.md): Changes a view; what is given changes.
- [`delete_drawing_view`](commands/delete_drawing_view.md): Deletes a view with the views that come from it (on a cut sheet: a part; a view of a linked design's drawing alone, its design untouched).

### Title block fields: align, label height, template properties

- [`edit_drawing_sheet`](commands/edit_drawing_sheet.md): Changes a sheet's setup; what is given changes.
- [`edit_drawing_title_block`](commands/edit_drawing_title_block.md): Sets a sheet's title block as the title block editor leaves it: its size, lines, fields and images, kept in the sheet's copy of its template, whether the template draws its frame and its title block,…

### Edge break symbols on drawing views

- [`add_drawing_annotation`](commands/add_drawing_annotation.md): Adds an annotation on a view (a dimension, centre mark, datum, frame, finish, table, balloon, ...), a text note on a sheet (type text without view), a surface finish symbol of the sheet (type finish…
- [`edit_drawing_annotation`](commands/edit_drawing_annotation.md): Changes an annotation; what is given changes, null sets a field back to its default.

### Annotations on drawing views

- [`delete_drawing_annotation`](commands/delete_drawing_annotation.md): Deletes annotations (one, or several at once).

### Drawing templates and revisions

- [`add_drawing_revision`](commands/add_drawing_revision.md): Adds a revision to a drawing's revision table.
- [`edit_drawing_revision`](commands/edit_drawing_revision.md): Changes a revision; what is given changes.
- [`delete_drawing_revision`](commands/delete_drawing_revision.md): Deletes a revision.

### Print bed faces

- [`set_print_bed_face`](commands/set_print_bed_face.md): Sets the planar face of a body that lies on the print bed, or takes it away.

### Copy and paste of sketch geometry

- [`sketch.paste`](commands/sketch.paste.md): Pastes copied sketch geometry (a sketch_fragment answer's fragment).

### Sketch blocks

- [`sketch.insert_block`](commands/sketch.insert_block.md): Insert Block: an instance of one of the design's sketch blocks, a rigid copy that follows every edit of the block, placed and turned by constraints and dimensions on its points and curves (its base…
- [`sketch.explode_block`](commands/sketch.explode_block.md): Explode Block: an instance of a sketch block becomes plain sketch geometry with its block's constraints and dimensions; it no longer follows the block.
- [`add_sketch_block`](commands/add_sketch_block.md): Create Block: a sketch's points and curves become a named block of the design and an instance of it in place (keeping their ids); the block's own constraints and dimensions leave the sketch.
- [`rename_sketch_block`](commands/rename_sketch_block.md): Renames a sketch block; a name another block has is refused.
- [`remove_sketch_block`](commands/remove_sketch_block.md): Deletes a sketch block; refused while it has instances in sketches or in other blocks.
- [`edit_sketch_block`](commands/edit_sketch_block.md): Edit Block: opens a block for an edit, in place at an instance (sketch and instance: its geometry free with the block's constraints and dimensions) or, without them, in a sketch made for the edit…
- [`finish_sketch_block`](commands/finish_sketch_block.md): Finish Block: the open block's geometry becomes the block and every instance follows (constraints on removed geometry are reported in warnings), or with cancel the block stays as it was.

### Image references

- [`calibrate_image_reference`](commands/calibrate_image_reference.md): Scales an image reference so that two points or two pixels lie a distance apart.
- [`set_image_reference_visible`](commands/set_image_reference_visible.md): Shows or hides an image reference.
- [`rename_image_reference`](commands/rename_image_reference.md): Renames an image reference.
- [`delete_image_reference`](commands/delete_image_reference.md): Deletes an image reference.

### Tables

- [`set_table`](commands/set_table.md): Creates or replaces a table that expressions look values up in (Table.Column, XLOOKUP).
- [`rename_table`](commands/rename_table.md): Renames a table; the expressions that use it follow.
- [`rename_table_column`](commands/rename_table_column.md): Renames a table's column; the expressions that use it follow.
- [`delete_table`](commands/delete_table.md): Deletes a table; refused while a parameter or a configuration row uses it.

### Tables as CSV

- [`import_table_csv`](commands/import_table_csv.md): Creates a table from CSV text, or replaces it whole.

### Cut sheets

- [`add_cut_sheet`](commands/add_cut_sheet.md): Adds a cut sheet to a component's Drawings folder (the root's when left out): its material's size and the parts it starts with, laid out.
- [`edit_cut_sheet`](commands/edit_cut_sheet.md): Renames a cut sheet and changes its material's size.
- [`add_cut_sheet_parts`](commands/add_cut_sheet_parts.md): Adds bodies as parts of a cut sheet, each count times.
- [`edit_cut_sheet_part`](commands/edit_cut_sheet_part.md): Moves, turns or reorients a part; what is given changes.
- [`delete_cut_sheet_parts`](commands/delete_cut_sheet_parts.md): Deletes parts of a cut sheet.

### Sketch commands › Scaling a sketch

- [`sketch.scale`](commands/sketch.scale.md): Scales the whole sketch, or selected points, curves and texts (Sketch Scale), once by a factor about a point.

### Annotations' look: text height, Auto colour and placement

- [`set_annotation_text_height`](commands/set_annotation_text_height.md): Sets the height of the annotations' texts in the design.

### Filling a closed table

- [`import_configuration_rows_csv`](commands/import_configuration_rows_csv.md): Imports the configuration table's rows from CSV text.

### A filament's variants per printer and nozzle

- [`merge_materials`](commands/merge_materials.md): Merges one filament's separate materials into one with variants: the first takes the others.

### Commands › Visibility and display › Transparent bodies and occurrences

- [`set_body_transparent`](commands/set_body_transparent.md): Draws a body see-through or opaque.
- [`set_occurrence_transparent`](commands/set_occurrence_transparent.md): Draws an occurrence, with what it contains, see-through or opaque.

### Center of Mass

- [`add_center_of_mass`](commands/add_center_of_mass.md): Adds the Center of Mass marker under Origin.
- [`set_center_of_mass_visible`](commands/set_center_of_mass_visible.md): Shows or hides the Center of Mass marker.
- [`delete_center_of_mass`](commands/delete_center_of_mass.md): Deletes the Center of Mass marker.

### Design properties

- [`set_design_summary`](commands/set_design_summary.md): Sets the design's summary; a field left out keeps its value, an empty text removes it.

### Comments

- [`add_comment`](commands/add_comment.md): Pins a comment to the model.
- [`edit_comment`](commands/edit_comment.md): Edits a comment or, with reply, one of its replies: its text, images removed and images attached after the ones it keeps, all checked first and one undo step; give at least one of text, attachments…
- [`reply_comment`](commands/reply_comment.md): Replies to a comment; its status stays.
- [`retarget_comment`](commands/retarget_comment.md): Pins a comment to another target.
- [`address_comment`](commands/address_comment.md): Marks an open comment addressed, saying what was done; put it in the same model_command array as the change.
- [`resolve_comment`](commands/resolve_comment.md): Resolves a comment (from open or addressed).
- [`reopen_comment`](commands/reopen_comment.md): Opens a comment again, with an optional reply saying why.
- [`delete_comment`](commands/delete_comment.md): Deletes a comment; its id is not given again.
- [`remove_comment_attachment`](commands/remove_comment_attachment.md): Removes an image from a comment or one of its replies; its id is not given again.

### Print plates

- [`add_print_plate`](commands/add_print_plate.md): Adds a print plate.
- [`edit_print_plate`](commands/edit_print_plate.md): Renames a print plate and sets or takes away its own print process values.
- [`delete_print_plate`](commands/delete_print_plate.md): Deletes a print plate; what was on it goes on no plate (the first one's).
- [`move_print_plate`](commands/move_print_plate.md): Moves a print plate in the order.
- [`place_on_plate`](commands/place_on_plate.md): Puts bodies and occurrences on a print plate; an item on another plate moves.
- [`remove_from_plates`](commands/remove_from_plates.md): Takes plate items (bodies and occurrences) off their print plates, back to the first plate; a target that is no item is refused (hide a body to keep it off the plates).

### Material properties

- [`import_materials`](commands/import_materials.md): Imports materials from a JSON or CSV file's text as one undo step.
- [`create_dataset_materials`](commands/create_dataset_materials.md): Adds a material of each of several entries of the bundled material dataset, one undo step; a name there already is skipped.

### Auto Fix

- [`auto_fix`](commands/auto_fix.md): Picks again the references the features' warnings found again, and fits threads' faces.

### Find Repeated Parts

- [`find_repeated_parts`](commands/find_repeated_parts.md): Find Repeated Parts: a base feature's copies of one body become occurrences of one component.

### View › Show of the whole design

- [`set_view_show`](commands/set_view_show.md): View > Show of the whole design: shows or hides every origin, construction feature or sketch whatever their own light bulbs say; a kind left out stays as it is.

### The eyes of a component's folders

- [`set_folder_visible`](commands/set_folder_visible.md): The eye of a component's Bodies, Sketches or Construction folder, of its origin and joint origins (origins), or of the root's Annotations folder: a hidden folder hides all it holds.

### Show Dimensions of a sketch

- [`set_sketch_dimensions_shown`](commands/set_sketch_dimensions_shown.md): Show Dimensions of a sketch: its dimensions drawn while it is shown and not edited.

### The model's items in drawing views

- [`drawing_model_items`](commands/drawing_model_items.md): The given views of a sheet (all its views when none are) retrieve the sketch dimensions and the model's annotations they see square on; true switches each on, false leaves it.
- [`keep_drawing_model_items`](commands/keep_drawing_model_items.md): Keeps the model's annotations a view draws as the drawing's own annotations of that view, to be moved and edited without changing the model (the design's drawings only).

### Line styles in drawing views

- [`edit_drawing_line`](commands/edit_drawing_line.md): A width and a pattern for the lines of an edge, a body or an occurrence in one view, or (reset) the view's own lines again.

### 3D sketches: `spatial_sketch` and `sketch3d`

- [`sketch3d.create`](commands/sketch3d.create.md): Adds a 3D sketch at the timeline marker.
- [`sketch3d.add_point`](commands/sketch3d.add_point.md): A new point.
- [`sketch3d.add_line`](commands/sketch3d.add_line.md): A line.
- [`sketch3d.add_arc`](commands/sketch3d.add_arc.md): An arc, counter-clockwise about its normal.
- [`sketch3d.add_circle`](commands/sketch3d.add_circle.md): A circle with a driving radius dimension.
- [`sketch3d.add_spline`](commands/sketch3d.add_spline.md): A spline through its points, or with degree by its control points.
- [`sketch3d.add_constraint`](commands/sketch3d.add_constraint.md): Adds a relation.
- [`sketch3d.add_dimension`](commands/sketch3d.add_dimension.md): Adds a dimension, driving or driven.
- [`sketch3d.set_dimension`](commands/sketch3d.set_dimension.md): Changes a dimension's value; a driven one becomes driving.
- [`sketch3d.set_driven`](commands/sketch3d.set_driven.md): Makes a dimension driven or driving.
- [`sketch3d.set_construction`](commands/sketch3d.set_construction.md): Makes curves construction curves or ordinary ones.
- [`sketch3d.fix`](commands/sketch3d.fix.md): Fixes points where they are, or removes their Fix.
- [`sketch3d.detach`](commands/sketch3d.detach.md): Removes points' attachments and their relations with reference curves.
- [`sketch3d.release_from_plane`](commands/sketch3d.release_from_plane.md): Takes points out of the On Sketch Plane relation.
- [`sketch3d.release_plane`](commands/sketch3d.release_plane.md): Frees plane-bound arcs' and circles' normals.
- [`sketch3d.remove`](commands/sketch3d.remove.md): Removes relations, dimensions, curves and points.
- [`sketch3d.drag`](commands/sketch3d.drag.md): Pulls points and spline end tangents toward targets as far as the relations allow.

### 3D sketches: `spatial_sketch` and `sketch3d` › Linked references of 3D sketches

- [`sketch3d.attach`](commands/sketch3d.attach.md): Attaches a point to a source point, or puts it on a source curve or face.
- [`sketch3d.include`](commands/sketch3d.include.md): Makes (or reuses) a source curve's reference curve.
- [`sketch3d.replace_reference`](commands/sketch3d.replace_reference.md): Points an attachment or a reference curve at another source of its kind.

### 3D sketches: `spatial_sketch` and `sketch3d` › Turning a planar sketch into a 3D sketch

- [`sketch3d.convert`](commands/sketch3d.convert.md): Turns a planar sketch into a 3D sketch in place.

### 3D sketches: `spatial_sketch` and `sketch3d` › Fillet of 3D sketches

- [`sketch3d.fillet`](commands/sketch3d.fillet.md): Rounds corners between lines.

### 3D sketches: `spatial_sketch` and `sketch3d` › Turning a 3D sketch back into 2D

- [`sketch3d.convert_to_2d`](commands/sketch3d.convert_to_2d.md): Turns a 3D sketch whose geometry lies in its plane back into a planar sketch.

### 3D sketches: `spatial_sketch` and `sketch3d` › Plane-bound shapes of 3D sketches

- [`sketch3d.add_ellipse`](commands/sketch3d.add_ellipse.md): A plane-bound ellipse.
- [`sketch3d.add_rectangle`](commands/sketch3d.add_rectangle.md): A plane-bound rectangle.
- [`sketch3d.add_polygon`](commands/sketch3d.add_polygon.md): A plane-bound regular polygon.
- [`sketch3d.add_text`](commands/sketch3d.add_text.md): A plane-bound text.

### Copy and paste of 3D sketch geometry

- [`sketch3d.paste`](commands/sketch3d.paste.md): Pastes copied sketch geometry (a sketch_fragment answer's fragment, of a 3D or a planar sketch).

### Filament changes at print heights

- [`set_filament_changes`](commands/set_filament_changes.md): Sets the whole schedule of filament changes and pauses of the design or of a print plate.

### Folded sheet features › A flange's profile sketch

- [`sheet_flange_profile`](commands/sheet_flange_profile.md): Makes a flange's profile sketch on the wall where the flange puts it (a flange_wall construction plane and a sketch on it, at the marker, one undo step), or moves the plane of the profile the…

### Flex › Commands

- [`flex.add_node`](commands/flex.add_node.md): Adds a node to a Flex item, at an end or between two nodes.
- [`flex.move_node`](commands/flex.move_node.md): Moves a node: a free node to the point, an attached one to the point of its face, edge or point nearest to it (it stays attached).
- [`flex.attach_node`](commands/flex.attach_node.md): Attaches a node to a face, an edge, a point or a port instead, or makes it free in space where it is; give one of on, port and free.
- [`flex.delete_node`](commands/flex.delete_node.md): Deletes a node; the route goes straight from the node before to the node after.
- [`flex.set_twist`](commands/flex.set_twist.md): Sets a node's twist: radians the section is turned about the route there, right hand about the route's direction (a half turn of a flat cable is pi).
- [`flex.set_item`](commands/flex.set_item.md): Sets what a Flex item is: the item written whole or a Flex type's copy (a built-in type by its id: the flex_types query lists them), its section from a sketch, its own bend radii and its fixed…

### Hanging cables

- [`flex.hang`](commands/flex.hang.md): Lets a Flex item hang toward the design's direction of gravity: a session that changes nothing in the design until flex.hang_lock.
- [`flex.hang_step`](commands/flex.hang_step.md): Simulates the hanging item for a time, optionally with a point of it held by the pointer; changes only the session (no undo step).
- [`flex.hang_set`](commands/flex.hang_set.md): Changes the hanging item's pins, length or damping (one or more of them); changes only the session (no undo step).
- [`flex.hang_lock`](commands/flex.hang_lock.md): Locks the hanging item where it rests: an ordinary Flex item again, one undo step.
- [`flex.hang_cancel`](commands/flex.hang_cancel.md): Ends the hanging session and puts the item back as it was; the design does not change.

### Gravity › Commands

- [`gravity.set`](commands/gravity.set.md): Sets the design's direction of gravity, which Flex items hang toward: a vector, or a planar face or a plane (gravity pulls against its normal) or an axis (along it).
- [`gravity.clear`](commands/gravity.clear.md): Takes the design's direction of gravity away; an item that hangs is let go (put back as it was).

### CAM: setups, operations and machines

- [`cam_setup_add`](commands/cam_setup_add.md): Adds a CAM setup: one clamping of the stock.
- [`cam_setup_edit`](commands/cam_setup_edit.md): Changes a CAM setup's fields; {"visible"} alone shows or hides its toolpaths.
- [`cam_setup_delete`](commands/cam_setup_delete.md): Deletes a CAM setup with its operations.
- [`cam_setup_move`](commands/cam_setup_move.md): Moves a CAM setup in the order.
- [`cam_operation_add`](commands/cam_operation_add.md): Adds an operation to a CAM setup.
- [`cam_operation_edit`](commands/cam_operation_edit.md): Changes a CAM operation's fields.
- [`cam_operation_delete`](commands/cam_operation_delete.md): Deletes a CAM operation.
- [`cam_operation_move`](commands/cam_operation_move.md): Moves a CAM operation in its setup's order, or into another setup.
- [`cam_machine_put`](commands/cam_machine_put.md): Puts a machine with its tool library into the design, replacing the machine of its id.
- [`cam_machine_delete`](commands/cam_machine_delete.md): Deletes one of the design's machines; refused while a setup uses it.
- [`cam_tool_put`](commands/cam_tool_put.md): Puts a tool into a machine's tool library, replacing the tool of its number.
- [`cam_tool_delete`](commands/cam_tool_delete.md): Deletes a tool from a machine's tool library.
- [`cam_generate`](commands/cam_generate.md): Computes the toolpaths of a setup (every setup when left out) and records each operation's fingerprint.
- [`cam_operation_duplicate`](commands/cam_operation_duplicate.md): Copies a CAM operation with its values and references right after it in its setup (or into another setup at index, checked as a move into it is: its tool on that machine, the flips), named with the…

### Form: subdivision surfaces from a control cage: `form` and `form.*`

- [`form.create`](commands/form.create.md): Adds a Form at the timeline marker: a body whose surface is the Catmull-Clark limit surface of a control cage made from a primitive (a solid when the cage is closed, a surface body when open).
- [`form.move`](commands/form.move.md): Moves cage vertices, edges and faces by an offset.
- [`form.rotate`](commands/form.rotate.md): Turns cage vertices, edges and faces about an axis.
- [`form.scale`](commands/form.scale.md): Scales cage vertices, edges and faces about a centre.
- [`form.set_positions`](commands/form.set_positions.md): Puts cage vertices where they were dragged; undo step Drag in <Form>.
- [`form.extrude`](commands/form.extrude.md): Extrudes cage faces along their normals.
- [`form.insert_loop`](commands/form.insert_loop.md): Inserts an edge loop across the quads on either side of an edge.
- [`form.delete_loop`](commands/form.delete_loop.md): Deletes the edge loop through an edge.
- [`form.delete_faces`](commands/form.delete_faces.md): Deletes cage faces; the cage opens there.
- [`form.fill_hole`](commands/form.fill_hole.md): Fills the opening a boundary edge of the cage lies on, so that the cage closes there: one face, or with quads and an even number of edges round it a grid of quads.
- [`form.bridge`](commands/form.bridge.md): Joins two openings, or two runs of open edges of as many edges each, with a strip of quads.
- [`form.crease`](commands/form.crease.md): Creases cage edges and makes vertices corners, or smooths them again; undo step Crease in <Form>.
- [`form.symmetry`](commands/form.symmetry.md): Makes the cage symmetric about a plane, or takes the symmetry away; refused when a face crosses the plane.
- [`form.set_cage`](commands/form.set_cage.md): Replaces the cage whole (an editor's own edit, an import), keeping the earlier cage's next ids; undo step Edit Cage in <Form>.

### Folders of the Bodies folder

- [`set_body_folder`](commands/set_body_folder.md): Puts a body in a folder of its component's Bodies folder, or back in the Bodies folder itself.

### Convert to Features

- [`convert_derived_part`](commands/convert_derived_part.md): Convert to Features: a derived part becomes features of its own.

### Commands › Render shots

- [`add_render_shot`](commands/add_render_shot.md): Adds a shot of the Render workspace: a named camera an image is rendered through.
- [`edit_render_shot`](commands/edit_render_shot.md): Changes the given fields of a shot: name renames it, the camera's fields move it (null: the field's default).
- [`delete_render_shot`](commands/delete_render_shot.md): Deletes a shot of the Render workspace.

### Sheet process profiles › Cut sheets: kerf compensation and nesting

- [`nest_cut_sheet`](commands/nest_cut_sheet.md): Places every part of a cut sheet by simple automatic nesting: each turned so its longer side lies along the sheet's width, in rows from the lower left corner, the tallest first.

### Sheet process profiles › Flat Pack

- [`add_flat_pack`](commands/add_flat_pack.md): Turns a box body into the six finger-jointed plates of a laser-cut box (a flat_pack feature) and lays them out on a new cut sheet, nested, in one undo step.

### Sheet process profiles › Standard boxes

- [`add_standard_box`](commands/add_standard_box.md): Makes a board box of a standard style from its options: board rules, its blank and creases as sketches, a Face and a Fold at every crease, and its Flat Pattern, in one undo step.
- [`edit_standard_box`](commands/edit_standard_box.md): Changes a standard box's options: its rules, blank and creases are made again and its Face and Folds follow, in one undo step; null takes an option away.
- [`add_glue_flap`](commands/add_glue_flap.md): Adds a glue flap: a flange whose wall is a trapezoid, its ends slanting in by the taper, made from the flange's profile sketch, in one undo step.

### Auto Constrain of a sketch

- [`sketch.auto_constrain`](commands/sketch.auto_constrain.md): Auto Constrain: adds the relations the geometry has within the tolerances (joined ends, points on curves, tangents, horizontal and vertical, parallel, perpendicular, equal, concentric, symmetric, the…

### Mesh tools for reverse engineering › Mesh sections into sketches

- [`mesh_section`](commands/mesh_section.md): A mesh body's section by a sketch's plane as the sketch's lines, arcs and circles; with count, a series of parallel sections, a new sketch each.

### Blend Curve in a sketch

- [`sketch.blend_curve`](commands/sketch.blend_curve.md): Blend Curve: a spline from the end of curve1 nearest at1 to the end of curve2 nearest at2 (both on one open curve allowed), its ends the curves' end points, with a tangent (degree 3) or smooth,…

### Folders of a component's occurrences

- [`set_occurrence_folder`](commands/set_occurrence_folder.md): Lists an occurrence in a folder of its parent component's occurrences in the browser (organization only; a folder is a name the occurrences in it share, gone when none has it), or in no folder.
- [`rename_occurrence_folder`](commands/rename_occurrence_folder.md): Renames a folder of a component's occurrences in the browser: every occurrence in it takes the new name.
- [`rename_body_folder`](commands/rename_body_folder.md): Renames a folder of a component's Bodies folder in the browser: every body of the component in it takes the new name.

### The order of occurrences among their siblings

- [`reorder_occurrence`](commands/reorder_occurrence.md): Moves an occurrence (with `with`, several of the same parent, in that order) to a place among the occurrences of its parent: the order the browser and the queries list them in, kept in the design.

### Selection sets

- [`add_selection_set`](commands/add_selection_set.md): Adds a named selection set: links to bodies, components and features (sketches, construction geometry, joints) that leave them where they are.
- [`set_selection_set_members`](commands/set_selection_set_members.md): Changes a selection set's members: members replaces them all, then add adds those not in it yet and remove takes those out.
- [`rename_selection_set`](commands/rename_selection_set.md): Renames a selection set; a name another set has is refused.
- [`delete_selection_set`](commands/delete_selection_set.md): Deletes a selection set; its items stay.

### Point clouds

- [`move_point_cloud`](commands/move_point_cloud.md): Moves a point cloud in its component, after its placement: turned (rotate), then moved (translate).
- [`place_point_cloud`](commands/place_point_cloud.md): Puts a point cloud into another occurrence's component, its placement kept, and/or back where it came in (reset).
- [`set_point_cloud_visible`](commands/set_point_cloud_visible.md): Shows or hides a point cloud.
- [`rename_point_cloud`](commands/rename_point_cloud.md): Renames a point cloud; its deviations follow it.
- [`delete_point_cloud`](commands/delete_point_cloud.md): Deletes a point cloud; a deviation of it then says it is gone.

### Import and export › Point files into sketches

- [`sketch.import_points`](commands/sketch.import_points.md): Insert Points: x y coordinates, one point per line (two numbers separated by spaces, tabs, commas or semicolons; other lines skipped), into the sketch as one smooth spline or as points.

### Equation curves in a sketch

- [`sketch.equation_curve`](commands/sketch.equation_curve.md): Equation Curve: a curve given by formulas in the design's expression language with its parameters, drawn as a fit point spline through fixed points the formulas place, as many as keep it within the…
- [`sketch.edit_equation_curve`](commands/sketch.edit_equation_curve.md): Edit Equation Curve: changes an equation curve's mode, formulas, range, tolerance or construction; each field left out stays as it is.

### Decals

- [`set_decal_visible`](commands/set_decal_visible.md): Shows or hides a decal.
- [`rename_decal`](commands/rename_decal.md): Renames a decal.
- [`delete_decal`](commands/delete_decal.md): Deletes a decal.

### BUILD: profile assemblies › End caps

- [`build_end_cap`](commands/build_end_cap.md): Closes ends of profiles cut to length (tubes, bars, slot profiles) with plates of their outer sections, each cap a part of its own joined to its end; an end that has a cap has it changed.

### Exploded views

- [`add_explode_view`](commands/add_explode_view.md): Adds an explode view of an assembly component: steps that move occurrences apart along directions and/or turn them about axes, each after the earlier ones, with trail lines back to where they were.
- [`edit_explode_view`](commands/edit_explode_view.md): Changes an explode view: renames it, replaces its steps, adds, changes, removes or moves one, or turns every step's trail lines on or off.
- [`remove_explode_view`](commands/remove_explode_view.md): Removes an explode view; the design stays as it is.
- [`auto_explode`](commands/auto_explode.md): Auto Explode: steps that move the chosen occurrences (the component's top-level ones by default) out from the assembly's centre, each along a slider or cylindrical joint's axis where one lets it…

### Weld symbols on drawing views

- [`propose_drawing_welds`](commands/propose_drawing_welds.md): Proposes a weld symbol for each BUILD joint of the given members (all the view shows when left out) whose parts the view shows: a fillet round the meeting part's section, all around where the joint…

### The drawing book

- [`set_drawing_book`](commands/set_drawing_book.md): Sets the design's drawing book: existing drawings of the design and of the designs it links, in the book's order, printed as one job with an optional cover page.

### Construction sets

- [`add_construction_set`](commands/add_construction_set.md): Adds a named construction set to a component: a Browser group that collects the sketches, 3D sketches, construction geometry and surface bodies made in that component while the set is active.
- [`activate_construction_set`](commands/activate_construction_set.md): Makes a construction set the active one, and its component the active component: new sketches, construction geometry and surface bodies of that component join it.
- [`deactivate_construction_set`](commands/deactivate_construction_set.md): No construction set is active any more: new items go to their usual Browser folders.
- [`set_construction_set_members`](commands/set_construction_set_members.md): Adds items to a construction set (each leaves the set it was in) and takes others out of it; the items stay in the design.
- [`rename_construction_set`](commands/rename_construction_set.md): Renames a construction set; a name another set has is refused.
- [`delete_construction_set`](commands/delete_construction_set.md): Deletes a construction set; its items stay and go back to their usual Browser folders.

### Point cloud tools › Align

- [`align_point_cloud`](commands/align_point_cloud.md): Moves a point cloud onto a body (its faces, or some of them), a mesh body or another cloud: from where it is, from picked point pairs or from its shape, refined by the best fit (iterative closest…

### Point cloud tools › Filter

- [`filter_point_cloud`](commands/filter_point_cloud.md): Makes a new point cloud of a cloud's points without its outliers and noise and cropped by a box or a lasso; the cloud it came from is kept, hidden.

### Point cloud tools › Reconstruct

- [`reconstruct_point_cloud`](commands/reconstruct_point_cloud.md): Builds a closed mesh of a point cloud (normals estimated, a signed distance from their tangent planes meshed) as a new mesh body in the cloud's component.

### Profile Boundary

- [`sketch.set_profile_boundary`](commands/sketch.set_profile_boundary.md): Profile Boundary: curves of the face outline a sketch got when it was made (a projection marked automatic) bound profiles as the user's own curves do, or no longer.

### Gear Drive

- [`add_gear_drive`](commands/add_gear_drive.md): Adds a gear drive in one undo step: a component of its own holding each moving member (gears, a planetary set's carrier) as a component on a revolute joint (a rack on a slider, the fixed member on a…
- [`edit_gear_drive`](commands/edit_gear_drive.md): Makes a gear drive again from a changed definition, in one undo step; its component and occurrence stay.

### Sketch commands › Tangent handles of fit point splines

- [`sketch.set_spline_tangent`](commands/sketch.set_spline_tangent.md): The tangent of a fit point of a spline through fit points: its own tangent (direction and length, dC/ds in the chord length: 1 is about the speed of an automatic tangent), the tip of its handle…

### CAM: posts of your own and the changed lines of a repeat post

- [`cam_my_post_put`](commands/cam_my_post_put.md): Puts a post of your own into the design as id, replacing the post of that id (its version one up when it changed); a machine's controller my:<id> then writes with it.
- [`cam_my_post_delete`](commands/cam_my_post_delete.md): Deletes one of the design's posts of your own; refused while a machine or a setup writes with it.
- [`cam_post_record`](commands/cam_post_record.md): Records the program a setup was posted to a file as: the next cam_post compares with it before writing (model_reference {"section": "CAM: posts of your own and the changed lines of a repeat post"}).

### Trace Image

- [`trace_image_reference`](commands/trace_image_reference.md): Trace Image: an image reference that lies on the sketch's plane (or a plane parallel to it) traced into the sketch's own lines, arcs, circles and splines, one undo step; the image is not changed.…

### CAM: machine libraries edited in place and tool tables

- [`cam_machines_put`](commands/cam_machines_put.md): Puts several machines with their tool libraries into the design as one undo step, each replacing the machine of its id, or none when one is refused; the operations on a machine that cut with a…

### Panel joints

- [`build_panel_joint`](commands/build_panel_joint.md): Joins a BUILD panel's edge that lies on another BUILD part's face: the other part loses a dado, a rabbet or a groove (kept in its cuts), and the panel's width or height grows by the depth so that the…

### Paste a sketch as a new sketch

- [`paste_sketch`](commands/paste_sketch.md): Pastes a copy of a planar sketch as a new sketch of its own at the timeline marker, in the source's component, on the source's plane or face with its placement, geometry, constraints and dimensions.

### Purchased items of a design

- [`add_purchased_item`](commands/add_purchased_item.md): Adds a purchased item to the design: something bought or cut beside its bodies (magnets, a pin cut from filament, screws), listed by the bill of materials as a purchased row of the design, and of…
- [`edit_purchased_item`](commands/edit_purchased_item.md): Changes a purchased item of the design; what is left out stays.
- [`remove_purchased_item`](commands/remove_purchased_item.md): Removes a purchased item of the design.

### A body's print orientation

- [`set_print_orientation`](commands/set_print_orientation.md): Sets how a body lies on the print bed: a planar face of it that goes down, or a direction in the body's own coordinates that points down onto the bed (it needs no face, so it stays where an option of…

### Casework

- [`add_casework`](commands/add_casework.md): Makes a cabinet, a box or a drawer of wooden panels in one undo step (Casework Cabinet, Box or Drawer): each panel a Box feature and a body named after the part (Left Side, Shelf 1, Back, Lid, Drawer…

### CAM: Sort by Tool (PT3)

- [`cam_setup_sort_by_tool`](commands/cam_setup_sort_by_tool.md): Sorts a mill setup's operations by tool, as one undo step, so the program changes tools fewer times: never one ahead of an operation it depends on (an earlier one cutting where it cuts with another…

### A component's chosen color

- [`set_component_color`](commands/set_component_color.md): Gives a component (not the root) one of the application's eight component palette colors, which its Browser rows, timeline band, Component Colors and section caps take, or the automatic color again.

### Section hatching per body

- [`edit_drawing_hatch`](commands/edit_drawing_hatch.md): A section's hatching of a body or an occurrence on the sheet of a view: its angle, its spacing, or not sectioned (drawn whole, unhatched); the same in every view of the sheet.

### Bend Order

- [`set_bend_order`](commands/set_bend_order.md): Sets the order a sheet-metal body's bends are made in, kept with its Flat Pattern (made with a new one's settings when the body has none): the bends given take the numbers from first on in the order…

### Moving a drawing sheet

- [`move_drawing_sheet`](commands/move_drawing_sheet.md): Moves a sheet with its views and annotations to another place in its drawing; the other sheets keep their order around it.

### Decimals of physical properties

- [`set_physical_decimals`](commands/set_physical_decimals.md): Sets how many decimals the design shows masses, areas and volumes with in Physical Properties and in drawing title blocks, rounded in the unit shown (1.2 kg with 2 decimals reads 1.20 kg).

### Reference Faces and Reference Edges

- [`detach_reference`](commands/detach_reference.md): Detach a Reference Geometry (reference_faces) or Reference Edges from its sources: it keeps the body or curve it has now and no longer follows them; one undo step.
- [`link_reference`](commands/link_reference.md): Link a detached Reference Geometry (reference_faces) or Reference Edges to its sources again; refused with what to select again when a source cannot be read, the reference then stays detached; one undo step.

### Selectable bodies and sketches

- [`set_selectable`](commands/set_selectable.md): Selectable of a body's or a sketch's row: whether the view picks the item's geometry in one occurrence; it stays shown as its light bulb says.

### Survey point clouds

- [`extract_contours`](commands/extract_contours.md): Makes the contour lines of a point cloud's ground (design Z up) as sketches, one on a horizontal plane at each elevation of the interval between the ground's lowest and highest heights, from every…

### Property forms

- [`save_property_form`](commands/save_property_form.md): Saves a property form: a new one, or the form of that name replaced in its place.
- [`remove_property_form`](commands/remove_property_form.md): Removes a property form; the properties it filled in stay.
- [`apply_property_form`](commands/apply_property_form.md): Applies a property form to a component, occurrence or body: every field is checked first, and a blank required field or a value that does not fit its editor refuses the whole form, naming the fields.
- [`import_property_forms`](commands/import_property_forms.md): Reads the forms of a forms file (the property_forms query's file) into the design: each one new, or replacing the form of its name.

### Fractional inch display and input

- [`set_length_display`](commands/set_length_display.md): Sets how the design shows lengths in sketch dimension values and Measure: decimals of its length unit (the default), fractional inches (122 1/2") or feet and fractional inches (10' 2 1/2"), rounded to 1/64 inch.

### Assembly projections and Freeze Projection

- [`sketch.freeze_projection`](commands/sketch.freeze_projection.md): Freeze Projection: the linked projections and assembly projections that list any of the entities no longer follow their sources; all their entities stay where they are, reference geometry with the Fix constraint.
- [`update_assembly_projections`](commands/update_assembly_projections.md): Moves the entities of the design's assembly projections linked to an assembly to the curves its document gave (the assembly_projection_sources query of that assembly, its requests from this design's…

### An assembly's datums and patterns of components › Release a copy from its pattern

- [`release_pattern_copy`](commands/release_pattern_copy.md): Releases one copy made by a Rectangular, Circular or Path Pattern, a Mirror or a Pattern at Points of components: it becomes an ordinary occurrence at its current placement, which can be moved,…

### An assembly's datums and patterns of components › Freeze a datum in place

- [`freeze_datum`](commands/freeze_datum.md): Freeze in Place: a construction plane, axis or point that references other components' geometry is fixed where it is now and keeps no reference to them, so it stays when they are deleted.

### Renumbering a drawing's sheets

- [`renumber_drawing_sheets`](commands/renumber_drawing_sheets.md): Renames each sheet named Sheet and digits to Sheet and its place in the drawing, from 1; other names stay and their places count.

### Duplicating drawing sheets and copying sheet items

- [`duplicate_drawing_sheet`](commands/duplicate_drawing_sheet.md): Adds a copy of a sheet right after it: its setup and copies of its views, annotations, text notes and lines at the same places, each with a fresh id; a copied section's, detail's or datum label's…
- [`paste_drawing_items`](commands/paste_drawing_items.md): Pastes the items a copy_drawing_items query gave onto a sheet of a drawing, each with a fresh id: moved by offset, or with their anchor at at; in place when neither is given.

### Assembly Pose

- [`set_assembly_pose`](commands/set_assembly_pose.md): Turns an occurrence's Assembly Pose on or off for this session.
- [`reset_assembly_pose`](commands/reset_assembly_pose.md): Takes an occurrence's pose away: it shows where it is built again; its Assembly Pose stays on.
- [`pose_by_move`](commands/pose_by_move.md): Poses the occurrences a move_occurrence definition moves where it would put them, for this session, without adding the Move (Pose Component).

### Convert to Curve

- [`sketch.convert_to_curve`](commands/sketch.convert_to_curve.md): Convert to Curve: one path of two or more joined pieces (lines, arcs, elliptical arcs, open splines and conics in any mix, in any pick order; an open path or a simple closed loop) replaced by one…

### Linked faces followed by their names in the design, Update Link's preview and Re-attach

- [`reattach_feature`](commands/reattach_feature.md): Re-attach: a feature (a joint, a constraint, any feature) whose faces a linked design read again could not find takes the faces proposed for them (the reattach_proposal query), everything else of it…

### Nest Parts

- [`nest_parts`](commands/nest_parts.md): Nests parts of the design on stock sheets for a CNC router and keeps the layout with the design: each part seen along its machined face, its outer outline packed on the stock with the spacing between…
- [`delete_nest`](commands/delete_nest.md): Deletes a nest with its sheets' setups.

### Positions of an assembly

- [`capture_assembly_position`](commands/capture_assembly_position.md): Capture Position: keeps the values of the joints' free motions (but those a motion link or an expression of other parameters drives) and of chosen parameters as a named Position of the assembly.
- [`recapture_assembly_position`](commands/recapture_assembly_position.md): Captures a Position again where the design is now, keeping its id and name, so that the projections made in it follow.
- [`rename_assembly_position`](commands/rename_assembly_position.md): Renames a Position; the projections made in it keep it.
- [`delete_assembly_position`](commands/delete_assembly_position.md): Deletes a Position.
- [`show_assembly_position`](commands/show_assembly_position.md): Show Position: drives the design's joints to a Position's values and sets its parameters, as one undo step.
- [`set_projection_position`](commands/set_projection_position.md): Changes the Position a linked projection of another component's body sees its source in; position left out or null: the design as it is.

### Shop drawings of the wooden parts

- [`add_shop_drawings`](commands/add_shop_drawings.md): Makes shop drawings of the wooden parts in one undo step (Shop Drawings Drawing1): a drawing with a sheet per part, named after it, with a base view looking at its largest face, the views right of it…

### Discard History

- [`discard_history`](commands/discard_history.md): Discard History: the bodies a component's timeline leaves become bodies of one new base feature and the sketches, construction geometry and modelling features that made them are removed; what refers…

### Printable Circle

- [`sketch.printable_circle`](commands/sketch.printable_circle.md): Printable Circle: the profile of a hole printed lying down, a circle with a pointed cap.

### Projection Link of projected geometry, and what a projection reused

- [`sketch.set_projection_link`](commands/sketch.set_projection_link.md): Projection Link: the Project results that list any of the entities follow their sources again (linked true) or keep their geometry where it is, fixed reference geometry, with their sources remembered…

### Clone Body

- [`clone_body`](commands/clone_body.md): Clone Body: a copy of a body at the timeline marker that becomes the only body of a new component inside the body's component, where the body is, with its own occurrence.

### Library textures: CC0 texture sets fetched for library looks

- [`embed_library_texture`](commands/embed_library_texture.md): Embeds a texture set in the design for a library appearance: the look then shows that texture in this design, which keeps it.

### Copy and Paste of bodies between designs

- [`paste_bodies`](commands/paste_bodies.md): Paste: bodies the copy_bodies query copied (from this design or another) as the bodies of one new base feature in the active component, at the timeline marker, each placed in the active component's…

### Mount Component

- [`build_mount_setup`](commands/build_mount_setup.md): Gives a component of the design its mount setup for Mount Component: the flat face it lies on and its mount holes, picked on its bodies, stored as mount:<name> joint origins of the component (a face…
- [`build_mount_refresh`](commands/build_mount_refresh.md): Brings a mounted component's holes along after a later timeline step moved it: its linked points and holes move to the marker, so that they are cut where it is now.

### A body's grain direction

- [`set_body_grain`](commands/set_body_grain.md): Sets the way a body's wood grain runs: a direction in the body's own coordinates (the coordinates of the component its shape is modelled in), kept as a unit vector; without along it is cleared and…

### Joints drawn in the view by their eyes

- [`set_joint_shown`](commands/set_joint_shown.md): The eye of a joint's or an as-built joint's row: its frames drawn in the view, display state the design keeps.

### Mount Component: a mount dissolved

- [`build_mount_dissolve`](commands/build_mount_dissolve.md): Dissolves a mount: the mounted component's Build record is dropped and everything the mount made is kept as it is (the component's joint, the linked points, the holes, the screws, washers and nuts as…
- [`build_mount_remove`](commands/build_mount_remove.md): Removes a mount and keeps its component: everything the mount made goes (the joint that placed the component, the linked points, the holes cut into the profile, the screws, washers and nuts), with…

### Where a sketch of a component placed several times was made

- [`set_sketch_place`](commands/set_sketch_place.md): Keeps the occurrence a sketch of a component placed several times was made on, saved with the design: the application draws the sketch there while that occurrence is shown.

### Project Sketch Again: a whole sketch projected brought up to date

- [`sketch.project_sketch_again`](commands/sketch.project_sketch_again.md): Project Sketch Again: the linked projection of a whole earlier sketch (one projection per curve, also of another component's sketch through its occurrence) brought up to date with it: curves added to…

### Mount Component: a shaft into a hole › `build_mount_shaft`

- [`build_mount_shaft`](commands/build_mount_shaft.md): Mounts a component as a shaft into a hole of any body of the design: its round face (or its shaft mount frame) goes coaxially into the hole's round wall or rim, its tip into the hole from the side…

### Move to User Parameters: a model parameter of a feature or a sketch › `move_to_user_parameters`

- [`move_to_user_parameters`](commands/move_to_user_parameters.md): Moves model parameters (a feature's value, a sketch dimension's) to the user parameters in one undo step that recomputes nothing: each keeps its name, expression and value, and the value that used it uses it by name.

### Property value formats

- [`set_thousands_separator`](commands/set_thousands_separator.md): Turns the design's thousands separator of property values on or off: numbers and quantities of 1000 and more are shown with their digits grouped by three (1,234.500 kg; 1.234,500 kg on a drawing with…

### Mirror and patterns in a 3D sketch

- [`sketch3d.mirror`](commands/sketch3d.mirror.md): Mirrored copies of points and curves across a plane, bound to their originals.
- [`sketch3d.rectangular_pattern`](commands/sketch3d.rectangular_pattern.md): Copies of points and curves along one to three directions, bound to their originals.
- [`sketch3d.circular_pattern`](commands/sketch3d.circular_pattern.md): Copies of points and curves about an axis and a second one, bound to their originals.
- [`sketch3d.edit_pattern`](commands/sketch3d.edit_pattern.md): Changes a Mirror's plane, or a pattern's directions or axes, counts and values; what is left out stays.

## Queries

### Queries

- [`document`](queries/document.md): Gives the state of a document: its features and timeline marker, the number of bodies, the undo and redo labels, its units, its revision and whether it has unsaved changes.
- [`timeline`](queries/timeline.md): Lists the features in timeline order with their status, errors, warnings and notices, the timeline marker and the groups: what the timeline shows.
- [`evaluate`](queries/evaluate.md): Evaluates an expression with the document's parameters and gives its value and its text in the document's unit, without changing anything.
- [`parameters`](queries/parameters.md): Lists the document's parameters (user parameters, the features' model parameters and the values of driven dimensions) with their expressions, values, units and comments.
- [`bodies`](queries/bodies.md): Lists the bodies at the timeline marker with their names, components, visibility, materials and appearances; on request also their volumes, areas, bounding boxes and shape versions.
- [`profiles`](queries/profiles.md): Lists the closed regions of the sketches that features such as Extrude take as profiles, or those of one sketch.
- [`feature`](queries/feature.md): Gives one feature: its name, type, status, errors, warnings and notices, its visibility and its definition.
- [`faces`](queries/faces.md): Lists the faces of a body with their topological names; on request also their geometry (surface type, area, normal and more), filtered and in pages.
- [`edges`](queries/edges.md): Lists the edges of a body with their topological names; on request also their geometry (curve type, length, radius and the faces they lie between), filtered and in pages.
- [`report`](queries/report.md): Gives a summary of the design in one answer: the timeline and the bodies with their properties, and in a design with components also the components and the bodies as they are placed.
- [`threads`](queries/threads.md): Lists the threads on the bodies (thread features and tapped holes) with their standards, sizes, diameters, pitches and the faces they are on.
- [`sketch`](queries/sketch.md): Gives a sketch: its plane and frame, its points, curves and texts, its constraints and dimensions, whether it is solved and its degrees of freedom.
- [`dependents`](queries/dependents.md): Lists the features that refer to a feature, directly or through others: what deleting it with its dependents deletes too.
- [`can_reorder`](queries/can_reorder.md): Tells whether a feature can move to a place in the timeline, and why not when it cannot.
- [`named_views`](queries/named_views.md): Lists the document's named views with their cameras.
- [`recompute_times`](queries/recompute_times.md): Lists how long each feature the last recompute evaluated took, in timeline order, and their sum.
- [`thread_sizes`](queries/thread_sizes.md): Lists the thread sizes of every thread standard, or of one, with their diameters and pitches.
- [`changes_since_saved`](queries/changes_since_saved.md): Lists the changes made since the document was last saved, as the labels of their undo steps, or tells that they are not known.
- [`appearances`](queries/appearances.md): Lists the appearances of the library and of the document with their parameters.
- [`appearance_image`](queries/appearance_image.md): Gives an image of an appearance's texture set, such as its base color map, as base64 data.
- [`render_settings`](queries/render_settings.md): Gives the document's render settings, every section and field.
- [`thread_chamfer`](queries/thread_chamfer.md): Gives the default end chamfer of a thread size.
- [`parameter_groups`](queries/parameter_groups.md): Lists the groups of user parameters with their parameters, a parent before its subgroups.
- [`form`](queries/form.md): Gives a form: the published parameters as fields in sections by group, with labels, help, widgets, allowed values, whether each is shown, the rows and the problems; of the design, of an inserted…

### Formula assistance

- [`formula_help`](queries/formula_help.md): Helps write an expression: the supported functions with their arguments, the argument the cursor is in and the value of the selected part.

### Other

- [`printed_fit_parameters`](queries/printed_fit_parameters.md): Lists the parameters that hold the clearances of printed fits, with their values and the features and fields that use them.
- [`autoselect_profiles`](queries/autoselect_profiles.md): Gives the groups of profiles that Autoselect in Solid mode offers for the sketch being worked on: its drawn regions and those of projected geometry.
- [`geometric_characteristics`](queries/geometric_characteristics.md): Lists the geometric characteristics a feature control frame can state, such as flatness and position, with their symbols.
- [`sketch_loop`](queries/sketch_loop.md): Gives the closed loop of a sketch that a curve belongs to.
- [`cam_height_of`](queries/cam_height_of.md): Gives the work Z of a vertex, point, level edge or flat level face in a CAM setup's work coordinates, for an operation's heights, or why it is not level.
- [`cam_setup_sheet`](queries/cam_setup_sheet.md): Gives a setup's sheet for the operator as one HTML page to print: machine, work zero and offset, stock, the tools in load order with stick-out and holder, the operations with speeds, times and notes,…
- [`cam_hole_plan`](queries/cam_hole_plan.md): Gives Make Hole Operations' plan for a milling setup: its holes in groups within the asked diameters, each with the drill picked for it (a tapped group its tap drill) and the operations that drill…
- [`build_mount_shaft_preview`](queries/build_mount_shaft_preview.md): Previews mounting a component as a shaft into a hole: where it goes, the shaft's and the hole's diameters, the depth and the fit warnings, without changing the design.

### Sheet rules and base Face

- [`sheet_state`](queries/sheet_state.md): Gives the state of a sheet-metal body: its panels with their outlines, its rules, whether it is valid, and what invalidated or blocks it.
- [`sheet_rules`](queries/sheet_rules.md): Gives the resolved fabrication rules of a sheet-metal rules feature, such as its thickness, or those of every rules feature.

### Queries › Analysis queries

- [`datums`](queries/datums.md): Lists the construction planes, axes and points with their geometry; on request also the origin's planes and axes.
- [`datum`](queries/datum.md): Gives the geometry of one construction plane, axis or point, or of a plane or axis of the origin.
- [`properties`](queries/properties.md): Gives the physical properties of bodies or components: volume, area, mass, center of mass and moments of inertia, from their materials' densities or from densities given.
- [`measure`](queries/measure.md): Measures one selection (a body's volume, a face's area, an edge's length, a point, a circle, an axis or a plane) or two together: their minimum distance, offset and angle.
- [`interference`](queries/interference.md): Finds the pairs of bodies that pass through each other and the volume each pair shares, each body where the design places it: once per occurrence that shows it, so that occurrences of one component…
- [`section`](queries/section.md): Cuts bodies with a plane, without changing them, and gives the section's edges, faces, lengths and areas per body.

### Commands › Analyses

- [`section_plane`](queries/section_plane.md): Gives what `section` gives for a section plane that may be tilted about an axis, and also that axis.
- [`analyses`](queries/analyses.md): Lists the analyses kept in the design, such as section analyses, with their definitions, their visibility and where their planes are at the timeline marker.

### Components and occurrences › Component commands and queries

- [`components`](queries/components.md): Lists the components, the root first, with their features, bodies, occurrences, links and design policies, and names the active one.
- [`instances`](queries/instances.md): Lists the bodies as the design places them: each body once for every occurrence that places it, with its occurrence path and transform.

### Caches › Memory cache and diagnostics

- [`cache`](queries/cache.md): Gives the statistics of the recompute cache: its memory use, its hits and misses per feature, and on request what its store on disk holds.

### Joints › Commands and queries

- [`joints`](queries/joints.md): Lists the joints and as-built joints in timeline order with their types, the occurrences they join, their motions, limits and positions and their state.
- [`joint_dof`](queries/joint_dof.md): Tells how an occurrence can move in its parent component: whether it is grounded, which occurrences move with it, and its remaining degrees of freedom and motions.
- [`joint_drag`](queries/joint_drag.md): Tells where the occurrences would move, and the joints' values, if an occurrence were dragged from a point to a target or toward the pointer's ray, without moving anything.
- [`joint_frame`](queries/joint_frame.md): Gives the frame a joint origin on some geometry gives at the timeline marker, in a component's coordinates: where a joint on that geometry would sit.

### Configurations: options, rows and rules › Commands and queries

- [`configurations`](queries/configurations.md): Gives the design's configuration table with its options, rows and rules; given rules are checked against it without changing anything.
- [`configure`](queries/configure.md): Tells what choosing configuration options would give (each option's value and allowed values, the matching row, the problems and the rules' warnings), without changing anything: of the design, of an…
- [`check_rules`](queries/check_rules.md): Goes through the combinations of the configuration options and reports the values the rules never allow, the rules that never apply and the combinations left without a value.

### Component libraries › Library parts

- [`library_parts`](queries/library_parts.md): Lists the components inserted from component libraries with their library records, versions and occurrences.
- [`parts_list`](queries/parts_list.md): Lists the components with their designations, quantities and library details: the rows of the Parts List.
- [`installed_libraries`](queries/installed_libraries.md): Lists the component libraries on this computer, each at its newest version, with their components and whether each is configurable (its options, published parameters and rows): what insert_component's library can name.

### Assembly constraints

- [`constraint_row`](queries/constraint_row.md): Tells what kinds of geometry two references are, which assembly constraint types fit them, the likeliest first, and their current offset, angle and twist.

### Moving features into components

- [`move_to_component`](queries/move_to_component.md): Tells what moving features into a component would do (the component, the bodies it would get and whether the design becomes a hybrid assembly), without changing anything.
- [`feature_references`](queries/feature_references.md): Lists the features a feature definition refers to and the components they are in.

### Folded sheet features › A flange's profile sketch

- [`profile`](queries/profile.md): Gives the region a profile reference means now, also after its sketch changed, with the current keys of every region it means.

### Sheet Unfold, Refold and Flat Pattern › Flat Pattern

- [`flat_pattern`](queries/flat_pattern.md): Gives the flat pattern of a sheet-metal body: every bend developed while the fixed panel stays, with its outlines and bend lines in the fixed panel's coordinates.
- [`flat_point`](queries/flat_point.md): Maps a position on a sheet-metal body's flat pattern to the body, or a point of the body to the flat pattern, with the material depth from the front surface.

### Sheet-metal command UI and Flat Pattern DXF › Picks as semantic references

- [`sheet_reference`](queries/sheet_reference.md): Tells what a picked face or edge of a sheet-metal body stands for: the panel, bend or wall and the boundary it belongs to.
- [`sheet_seam`](queries/sheet_seam.md): Gives the two boundaries of the seam two panels of a sheet-metal body share, the stationary one first.

### Bend tables and unfold equations

- [`sheet_bodies`](queries/sheet_bodies.md): Lists the sheet-metal bodies at the timeline marker with their rules, thickness, bend radius, panels and bends, and the state of their flat patterns.

### Sheet-metal command UI and Flat Pattern DXF › The edges of stored corners

- [`sheet_corner_edges`](queries/sheet_corner_edges.md): Gives the thickness edge that each stored corner of a sheet-metal corner round or chamfer lies on in the body at the timeline marker.

### Design policy

- [`policy`](queries/policy.md): Gives a component's design policy, its settings and preset, and for each setting the items that break it; it can report as if another policy were set.
- [`policies`](queries/policies.md): Lists the design policy of every component and how many items break each.
- [`sketch_supports`](queries/sketch_supports.md): Tells which components' faces and planes a component's next sketch may not be attached to under the design policies, and why.

### Moving an occurrence to another parent

- [`reparent_occurrence`](queries/reparent_occurrence.md): Tells what moving an occurrence to another parent would do (the occurrences that move with it and the joints and groups that hold them), without changing anything.

### Selectable bodies and sketches

- [`plane_geometry`](queries/plane_geometry.md): Lists the edges and vertices of the visible bodies that lie in a sketch's plane, in sketch coordinates: what the sketch tools snap to and pick.
- [`plane_geometry_key`](queries/plane_geometry_key.md): Gives a key that changes whenever what `plane_geometry` reads for a sketch changes, so that an earlier answer can be reused while the key stays.

### Identities and names › Suggestions for an edge that is not found

- [`tangent_chains`](queries/tangent_chains.md): Lists the tangent chains of a body's edges at the timeline marker: what a pick takes with Tangent Chain on.

### BUILD: profile assemblies › Queries

- [`build_preview`](queries/build_preview.md): Tells what placing a BUILD part, a panel or a connection would make (its frame, length and ends), without changing anything.
- [`build_parts`](queries/build_parts.md): Lists the BUILD components with their roles, sources, designations, suppliers, lengths and ends.
- [`build_junctions`](queries/build_junctions.md): Lists where BUILD parts meet: each junction's kind and the ends that meet there.
- [`build_cut_list`](queries/build_cut_list.md): Gives the cut list of the BUILD parts: identical pieces grouped with their lengths, ends and quantities, with the saw's kerf taken into account.
- [`build_end_meets`](queries/build_end_meets.md): Lists the ends of the BUILD profiles cut to length and what each end meets.
- [`build_host`](queries/build_host.md): Gives the BUILD host: the component new BUILD parts go into.

### The library parts a design uses

- [`library_usage`](queries/library_usage.md): Lists the library components the design uses, with their libraries and how many times each is placed.

### Motion studies and contact sets

- [`motion_studies`](queries/motion_studies.md): Lists the motion studies with their steps and keys.
- [`study_values`](queries/study_values.md): Gives the joints' values at a step of a motion study.
- [`contact_sets`](queries/contact_sets.md): Lists the contact sets with their occurrences and whether each is suppressed.
- [`contact_check`](queries/contact_check.md): Lists the pairs of bodies in the active contact sets that pass through each other at the timeline marker.

### Motion links

- [`motion_link_offset`](queries/motion_link_offset.md): Gives the offset a motion link between two joints would take as built.

### Body transfers

- [`transfer_bodies`](queries/transfer_bodies.md): Tells where bodies can be transferred to: every placed component by its occurrence path, and why a component cannot take them.

### Gears

- [`gear_values`](queries/gear_values.md): Gives a gear's derived values (module, pitch, diameters and more) from a gear feature or a definition.
- [`gear_link`](queries/gear_link.md): Gives the motion link command that links a gear to its mate, or the reason it cannot.

### Properties

- [`property_sets`](queries/property_sets.md): Gives the properties of a body, an occurrence or a component at each level, the most specific first; on request also their computed values.
- [`property_types`](queries/property_types.md): Lists the property types, the standard ones and the design's, with their base types, units, defaults and uses.
- [`property_search`](queries/property_search.md): Finds the components, occurrences and bodies whose properties match a key, or a key with a comparison such as `Mass > 10 kg`.

### Mount frames

- [`mount_frames`](queries/mount_frames.md): Lists the mount frames of a component and of the components placed in it, at the timeline marker.
- [`mount_preview`](queries/mount_preview.md): Shows a component before it is inserted: its name and mount frames and, with a mount, where the placement would put it and the joint it would make, or why it is refused.

### Pulleys

- [`pulley_values`](queries/pulley_values.md): Gives a pulley's derived values (pitch diameter, toothed width and more) from a pulley feature or a definition, and the belt lengths that fit.

### Printable bearings

- [`bearing_values`](queries/bearing_values.md): Gives a printable bearing's derived values (bore, outside diameter, width and its rolling elements) from a bearing feature or a definition.
- [`bearing_sizes`](queries/bearing_sizes.md): Lists the printable bearing sizes, or those that fit a shaft or a hole of a diameter with a clearance.

### Seats on shafts

- [`seat_frame`](queries/seat_frame.md): Gives where a seat on a shaft puts the seated item at the timeline marker: its origin and axis in the component's coordinates.

### Print analysis

- [`print_overhangs`](queries/print_overhangs.md): Finds the faces of bodies that overhang more than an angle in a print direction, with their areas and triangles.
- [`print_thickness`](queries/print_thickness.md): Finds where bodies are thinner than a minimum wall thickness for printing, and the thinnest place of each body.
- [`print_estimate`](queries/print_estimate.md): Estimates what printing bodies takes: volumes, filament length and mass, and cost.

### Materials

- [`materials`](queries/materials.md): Lists the materials: the built-in ones the design does not replace, then the design's own, with their fields.
- [`body_material`](queries/body_material.md): Gives the material of a body where an occurrence places it, and where it comes from: the body, its component's default or the print material.
- [`material_conflicts`](queries/material_conflicts.md): Lists the bodies whose appearance was set by hand and would change with a material.

### Print settings key map

- [`print_keys`](queries/print_keys.md): Lists the keys of the printer, process and filament settings in display order, with their names and kinds.

### Print profiles

- [`print_profiles`](queries/print_profiles.md): Lists the design's print profiles with their fields and the owners that chose each.
- [`print_settings`](queries/print_settings.md): Gives the print settings that apply to a body, an occurrence or a component, level by level, the nearest first, and the printer, process and filament that result.
- [`build_volume`](queries/build_volume.md): Gives the build volume of the root's printer: its bed outline, excluded areas and height.

### Placement by picked geometry › Belt Drive

- [`place_frame`](queries/place_frame.md): Gives where a placement puts an item at the timeline marker: its origin and axes.
- [`belt_drive`](queries/belt_drive.md): Designs a belt drive for a ratio between two placements (the pulleys' teeth, the center distance and the belt lengths that fit), without changing anything.
- [`belt_check`](queries/belt_check.md): Checks a belt for two pulleys already made: the center distance from their axes and the belt lengths that fit.

### Placement by picked geometry › Gear Pair

- [`gear_pair`](queries/gear_pair.md): Designs a pair of gears for a ratio between two placements (their teeth, module and center distance), without changing anything.

### Measurement objects

- [`measurements`](queries/measurements.md): Lists the measurements kept in the design with their definitions and their values measured at the timeline marker.

### Annotations scoped to the shown bodies and the edited feature

- [`annotations`](queries/annotations.md): Lists the annotations kept in the design with their definitions and their values measured at the timeline marker, as `measurements` does.

### Annotations on drawing views

- [`next_datum_letter`](queries/next_datum_letter.md): Gives the letter a new datum label takes.

### Parameters as CSV

- [`parameters_csv`](queries/parameters_csv.md): Gives all the parameters as a CSV table.
- [`parameters_csv_preview`](queries/parameters_csv_preview.md): Tells what importing a CSV table of parameters would do, without changing anything.

### Purge volumes

- [`purge_volumes`](queries/purge_volumes.md): Gives the purge volumes between the materials of bodies printed together, with the values each material uses.
- [`purge_defaults`](queries/purge_defaults.md): Gives the purge volumes that a material of a color takes when it has none of its own.

### The drawing book

- [`drawings`](queries/drawings.md): Lists the design's drawings with their components and sheets.

### Drawings in the design

- [`drawing`](queries/drawing.md): Gives a drawing: its sheets with their views, annotations and title block, and on request the views' drawn geometry.

### Circles, rectangles and quadrant snaps drawn in a drawing

- [`drawing_pick`](queries/drawing_pick.md): Tells what a click at a place on a drawing sheet picks: a point, a line, a circle or a dimension of a view.

### Copy and paste of 3D sketch geometry

- [`sketch_fragment`](queries/sketch_fragment.md): Copies sketch geometry: the chosen curves, points and texts with what holds them, ready to paste into a sketch.

### Sketch blocks

- [`sketch_blocks`](queries/sketch_blocks.md): Lists the sketch blocks with their instances, the blocks they hold and an outline for a preview.

### Image references

- [`image_references`](queries/image_references.md): Lists the image references with their planes, placements, sizes and files.
- [`image_reference_image`](queries/image_reference_image.md): Gives the image file of an image reference as base64 data.
- [`image_reference_outline`](queries/image_reference_outline.md): Tells where an image with a number of pixels would lie on a plane with a placement: its corners, for a preview.

### Tables

- [`tables`](queries/tables.md): Lists the design's tables with their columns and rows, the parameters that use them and their problems.

### Tables as CSV

- [`table_csv`](queries/table_csv.md): Gives a table as CSV.
- [`table_csv_preview`](queries/table_csv_preview.md): Tells what importing CSV into a table would do, without changing anything.

### Cut sheets

- [`cut_sheet`](queries/cut_sheet.md): Gives a cut sheet: the parts laid out on it with their counts and outlines, and its warnings.

### Annotations' look: text height, Auto colour and placement

- [`annotation_text_height`](queries/annotation_text_height.md): Gives the text height of annotations: the one set, the one in use and the automatic one, with the series of heights to choose from.

### Clearance holes and recesses by screw size

- [`hole_sizes`](queries/hole_sizes.md): Lists the clearance holes and recesses for screw sizes, or for one size or thread.

### Feature inputs

- [`feature_inputs`](queries/feature_inputs.md): Gives the edges and faces a feature picked, as they were at its last build, as polylines and meshes for the view.

### Filling a closed table

- [`configuration_rows_csv`](queries/configuration_rows_csv.md): Gives the rows of a closed configuration table as CSV.
- [`configuration_rows_csv_preview`](queries/configuration_rows_csv_preview.md): Tells what importing CSV rows into a closed configuration table would do, without changing anything.

### A body's own print values from the Make tab

- [`make_differences`](queries/make_differences.md): Lists the bodies whose material or print settings differ from their component's.

### Saving a component as a design

- [`save_component_as_design`](queries/save_component_as_design.md): Tells whether a component can be saved as a design of its own, what it refers to, and why it cannot when it cannot.

### Center of Mass

- [`center_of_mass`](queries/center_of_mass.md): Gives the center of mass, mass and volume of the design's bodies, and how many of them have no material.

### Design properties

- [`design_properties`](queries/design_properties.md): Gives the design's summary properties, such as its title, author and keywords, and its statistics, such as when it was created and last saved.

### Comments

- [`comments`](queries/comments.md): Lists the comments, or those with a status or on a target, with their targets and places.
- [`comment_attachment`](queries/comment_attachment.md): Gives an image attached to a comment, as base64 data.

### Dimension spacing

- [`drawing_snap`](queries/drawing_snap.md): Tells where a drawing annotation being placed or dragged, a view being dragged, or a point clicked or dragged on the sheet would snap (to the spacing of the dimensions beside it, or to the drawing's…

### Print plates

- [`print_plates`](queries/print_plates.md): Lists the print plates with their items, values and the bodies they print, and the bodies on no plate.
- [`plate_layout`](queries/plate_layout.md): Gives where the pieces of a print plate lie on its bed.

### Material properties

- [`material_units`](queries/material_units.md): Gives the units material properties are shown in: metric or imperial, and the temperature unit.
- [`material_dataset`](queries/material_dataset.md): Searches the built-in dataset of typical material properties and gives the matches with the dataset's license and source.
- [`export_materials`](queries/export_materials.md): Gives materials as JSON or CSV for saving to a file.

### Drawing picks asked again, and a build a cancel stopped

- [`drawing_corners`](queries/drawing_corners.md): Lists the points a click picks on the views of a drawing sheet: the ends of their edges.

### Intersection Curve

- [`feature_curves`](queries/feature_curves.md): Lists the curves of the Intersection Curve features before the timeline marker, as polylines.

### 3D sketches: `spatial_sketch` and `sketch3d`

- [`sketch3d`](queries/sketch3d.md): Gives a 3D sketch: its support, frame, points and curves, and on request a path through its curves.

### Design review

- [`design_review`](queries/design_review.md): Reviews the design against modeling and printing rules and lists the findings with their levels, messages and advice.

### Narrow gaps between bodies printed in place

- [`print_min_gap`](queries/print_min_gap.md): Finds the pairs of bodies printed in place that are closer than a gap and could fuse, with their closest points.

### Filament changes at print heights

- [`filament_changes`](queries/filament_changes.md): Gives the filament changes at print heights of a print plate or of the design.

### Filament changes at print heights › Filament changes at planes and faces

- [`filament_change_preview`](queries/filament_change_preview.md): Gives the colored bands that the filament changes paint on the printed bodies, as the view draws them while the changes are edited.

### Joints › Animate Joint's frames

- [`joint_poses`](queries/joint_poses.md): Tells where the occurrences a joint moves are at given values of one of its motions: the frames of an animation.

### Flex › Queries

- [`flex`](queries/flex.md): Gives a Flex item's route: its item, nodes, length, smallest bend, polyline and on request its frames, and the problems found.
- [`flex_items`](queries/flex_items.md): Lists the Flex items before the timeline marker with their bodies, lengths and the parameters that hold the lengths.
- [`end_ports`](queries/end_ports.md): Lists the end ports that a Pipe or a Flex item can connect to: those of a feature, of a body or of the whole design.

### Hanging cables

- [`flex_hang`](queries/flex_hang.md): Gives the Flex item that hangs under gravity, or nothing when none does.

### Gravity › Commands

- [`gravity`](queries/gravity.md): Gives the design's gravity direction, where it comes from and which Flex item hangs.

### CAM: setups, operations and machines

- [`cam_setups`](queries/cam_setups.md): Lists the CAM setups with their operations, work coordinates and stock.
- [`cam_operations`](queries/cam_operations.md): Lists the operations of a CAM setup.
- [`cam_toolpaths`](queries/cam_toolpaths.md): Gives the toolpaths of a CAM setup's operations: their moves, tools, spindle speeds and cut lengths.
- [`cam_post`](queries/cam_post.md): Gives the G-code of a CAM setup in a machine's dialect and units.
- [`cam_points_path`](queries/cam_points_path.md): Gives the contour a lathe setup's points profile rows make, in work coordinates, or why the rows cannot make one, without changing the design.
- [`cam_machines`](queries/cam_machines.md): Lists the CAM machines with their tools and the setups that use them.
- [`cam_dialects`](queries/cam_dialects.md): Lists the G-code dialects a CAM setup can be posted in.
- [`cam_setup_work`](queries/cam_setup_work.md): Gives the work zero, axes and stock a new or edited CAM setup would have with the fields given, or why those fields would be refused or could not be machined, without changing the design.

### CAM: Hole Selection on Drill (H1b)

- [`cam_holes`](queries/cam_holes.md): Lists the holes and bosses of a milling setup's bodies along its Z: their faces, centers, diameters, tops, bottoms and steps, whether through, partial, countersunk or open from the setup's side, and…

### CAM: stock simulation

- [`cam_simulate`](queries/cam_simulate.md): Simulates cutting a CAM setup's stock and gives the material left, the volume removed and the rapid moves that cut.

### A parameter's range tried on a copy

- [`parameter_range`](queries/parameter_range.md): Tries a parameter at several values on a copy of the design and tells how the bodies and features change at each value, without changing the design.

### Form: subdivision surfaces from a control cage: `form` and `form.*`

- [`form_cage`](queries/form_cage.md): Gives a Form's control cage: its vertices, edges, faces and creases, as an editor draws and picks them.
- [`form_limit`](queries/form_limit.md): Gives the limit surface of a Form's control cage as a triangle mesh, for a quick preview.

### Options of inserted components

- [`library_source`](queries/library_source.md): Gives the design file of a library source as the design keeps it, at the version its components are pinned to.

### Sketch commands › Sketches on cylindrical and conical faces

- [`sketch_surface`](queries/sketch_surface.md): Gives a sketch's points on the face it lies on, front and back, for the view and the pointer.

### Joints › The component that holds the picks

- [`joint_holder`](queries/joint_holder.md): Tells which component holds a set of picks for a joint, and how it relates to the active component.

### Press Pull continued: `press_pull` and the `face_run` query

- [`face_run`](queries/face_run.md): Tells how a face's walls continue and whether the face is a feature's moving end, for Press Pull.

### Folded sheet features › A flange on several edges

- [`sheet_flange_corners`](queries/sheet_flange_corners.md): Gives the corners a flange on several edges of a sheet-metal body would have, for choosing a miter per corner.

### Assembly paths

- [`assembly_path`](queries/assembly_path.md): Checks the way a body goes into place: it is slid along a direction or turned about an axis past other bodies, and the answer gives the first position where it runs into one of them.

### Bill of Materials kinds and the Sheet Metal list

- [`sheet_metal_list`](queries/sheet_metal_list.md): Lists every sheet-metal body the design places with its quantity, thickness, material and developed size: the rows of the Sheet Metal list.

### Sheet process profiles

- [`sheet_process`](queries/sheet_process.md): Gives the sheet-metal process profile of a component and the commands that profile offers.

### Mesh tools for reverse engineering › The mesh_stats query

- [`mesh_stats`](queries/mesh_stats.md): Gives the counts of a mesh body (vertices, triangles, open and non-manifold edges and holes), its area and whether it is closed.

### Print jobs: geometry only or a print project

- [`print_job`](queries/print_job.md): Tells what a print job would send for bodies and a slicer (their materials, plates and settings), before it is sent.

### Boundary Fill

- [`boundary_regions`](queries/boundary_regions.md): Lists the closed regions that tool bodies and planes enclose at the timeline marker and places points among them, for Boundary Fill.

### Draft analysis

- [`draft_analysis`](queries/draft_analysis.md): Analyzes the draft angles of the faces of bodies for a pull direction and gives the areas with too little draft.

### Selection sets

- [`selection_sets`](queries/selection_sets.md): Lists the selection sets with their members.

### Print service check

- [`print_service_check`](queries/print_service_check.md): Tells which bodies may be sent to a print service: a body placed by a library component whose license forbids printing is not printable, and the answer says why.

### Point clouds

- [`point_clouds`](queries/point_clouds.md): Lists the point clouds with their placements, point counts and bounds.
- [`point_cloud_points`](queries/point_cloud_points.md): Gives the points of a point cloud as base64 data, with their transform into the design and their colors.
- [`point_cloud_deviation`](queries/point_cloud_deviation.md): Gives the statistics of how far a point cloud lies from the bodies.

### Decals

- [`decals`](queries/decals.md): Lists the decals with their faces, placements, sizes and files.
- [`decal_image`](queries/decal_image.md): Gives the image file of a decal as base64 data.
- [`decal_outline`](queries/decal_outline.md): Tells where a decal of a size would lie on a face with a placement, for a preview.

### BUILD: profile assemblies › End caps

- [`build_end_caps`](queries/build_end_caps.md): Lists the end caps of the BUILD profiles; with ends and a thickness it also previews new caps without changing the design.

### Exploded views

- [`explode_views`](queries/explode_views.md): Lists the exploded views with their steps and the occurrences each step moves.
- [`explode_view`](queries/explode_view.md): Gives an exploded view at a time of its animation: how far each step has gone and on request where the bodies are.

### Point cloud tools › Align

- [`point_cloud_alignment`](queries/point_cloud_alignment.md): Tells where aligning a point cloud would move it, without moving it.

### CAM: a turning tool's insert and holder

- [`cam_tool_shape`](queries/cam_tool_shape.md): Gives a CAM tool as it would be kept, with the outlines of a turning tool's insert and holder, or a milling tool's outline and its holder of the holder library.
- [`cam_holders`](queries/cam_holders.md): Lists the tool holders of the holder library (spindle tapers BT30, BT40, BT50, TTS with ER, DC16 and drill chuck noses) with their revolved outlines, or gives the holder a name such as BT40-ER32-70…
- [`cam_holder_from_body`](queries/cam_holder_from_body.md): Gives the tool holder a body would save as: modelled with its axis on Z, the gauge line on the XY plane and the holder down along -Z; its outline, gauge length and diameter.
- [`cam_tool_bodies`](queries/cam_tool_bodies.md): Gives what the simulation draws for each operation's tool of a setup: a milling tool's revolved outline with its holder or the spindle nose, a turning tool's insert and holder outlines with their thickness.
- [`cam_table`](queries/cam_table.md): Gives the table of a CAM setup's machine (T-slot table, grid plate with named holes, or a flat bed) in the setup's work coordinates, as the simulation draws it: at its known position on the machine,…
- [`cam_fixtures`](queries/cam_fixtures.md): Gives the fixtures of a CAM setup (the bodies that hold the stock: a vise, clamps, a plate), each with its name and its mesh in the design's coordinates, as the simulation draws them.

### Minimum radius analysis

- [`min_radius_analysis`](queries/min_radius_analysis.md): Finds the faces of bodies whose radius of curvature is smaller than a limit, such as places a cutter cannot reach.

### Construction sets

- [`construction_sets`](queries/construction_sets.md): Lists the construction sets with their members and which one is active.

### Minimum distance

- [`minimum_distance`](queries/minimum_distance.md): Gives the minimum distance between two selections, where it is and whether it keeps a clearance.

### Continuity analysis

- [`edge_continuity`](queries/edge_continuity.md): Measures the continuity across edges of bodies (gaps, tangent angles and changes of curvature) at samples along each edge.

### Surface quality analyses

- [`surface_analysis`](queries/surface_analysis.md): Gives a surface quality analysis of the faces of bodies, such as zebra stripes or curvature, as colored meshes for the view and its numbers.

### Curvature comb

- [`curvature_comb`](queries/curvature_comb.md): Gives the curvature combs of curves and edges: their teeth for drawing them, each curve's tightest bend and smallest radius, the portions under a radius limit, and the radius at a picked place.

### Cutting a cut sheet with a plasma torch

- [`cut_sheet_cutting`](queries/cut_sheet_cutting.md): Gives the cutting paths of a cut sheet for a plasma torch: each part's loops moved by half the kerf, in the order they are cut.

### Gear Drive

- [`gear_drive_values`](queries/gear_drive_values.md): Gives the derived values of a gear drive, such as a planetary set's ring teeth, center distance and ratios.
- [`gear_drive`](queries/gear_drive.md): Gives the gear drive a component belongs to: its definition, what it made and its values.

### Accessibility analysis

- [`accessibility_analysis`](queries/accessibility_analysis.md): Analyzes which faces of bodies a tool reaches from a direction or a plane, with the rest of the design in the way and an optional tool radius, and gives each face as accessible, partly accessible or…

### Thickness analysis

- [`thickness_analysis`](queries/thickness_analysis.md): Gives the wall thickness behind every face of bodies, as colored pieces for the view, the thinnest and the thickest wall, and the walls under a minimum and over a maximum.

### Midsurface

- [`midsurface_patches`](queries/midsurface_patches.md): Gives a Midsurface's patches: their faces, the wall's faces on either side and the wall's thickness (mean, least and greatest).

### Weld

- [`welds`](queries/welds.md): Lists the design's welds with their kind, parts, size, side and process, their joint edges and welds, and their total length, filler volume and mass, with the totals of the welds that are built.

### CAM: the Auto Bottom of an operation before it is kept

- [`cam_auto_bottom`](queries/cam_auto_bottom.md): Gives the depth a milling contour or drilling operation cuts to with its Bottom left empty, and where that depth comes from, before the operation is added or changed.

### Circuit boards from .kicad_pcb files

- [`board_options`](queries/board_options.md): Gives the options a circuit board linked from its board file is read with: which holes are drilled, whether its copper and silkscreen are bodies, whether stand-ins come in for footprints without a…

### Turn Threading from the thread table and the picked face

- [`cam_thread_standard`](queries/cam_thread_standard.md): Gives a standard thread's numbers for lathe threading, outside or in a bore: its form, pitch, diameters at both ends and the depth the toolpath takes, without changing the design.
- [`cam_turn_face`](queries/cam_turn_face.md): Gives where a face picked for lathe threading lies in a lathe setup's work coordinates: its start and end along the axis and its diameter, without changing the design.

### CAM: the values of a milling operation's empty fields

- [`cam_operation_auto`](queries/cam_operation_auto.md): Gives the values a new or edited milling operation takes for its empty fields, such as its heights, bottom, step down, feeds and stepover, with where each comes from, without changing the design.

### CAM: posts of your own and the changed lines of a repeat post

- [`cam_my_post_template`](queries/cam_my_post_template.md): Gives a post of your own to start from: a built-in dialect copied as it writes today, with an id the design does not use, or one of the design's posts of your own.

### Trace Image

- [`image_reference_trace`](queries/image_reference_trace.md): Tells which lines, arcs, circles and splines tracing an image reference into a sketch would make, and the traced paths, without changing anything.

### CAM: machine libraries edited in place and tool tables

- [`cam_tool_uses`](queries/cam_tool_uses.md): Lists the CAM operations that cut with a machine's tools, with the tool number each uses, and the numbers they use that no tool of the machine has.
- [`cam_cutting_calculate`](queries/cam_cutting_calculate.md): Gives conservative starting speeds and feeds from the speeds and feeds calculator: a tool's spindle speed, feed and plunge feed for a work material on a machine, or an operation's speeds, stepover…
- [`cam_timeline`](queries/cam_timeline.md): Gives a milling setup's program as a timeline: every move's start time and duration in seconds, kind, feed and end point, the tool changes, retracts and spindle spin-up between operations, and the…
- [`cam_playback`](queries/cam_playback.md): Gives the stock of a milling setup's program at any place (moves cut and the share of the next), forwards or backwards, from a session the model keeps: a new session's grid, stock, part and findings,…
- [`cam_tools_place`](queries/cam_tools_place.md): Gives a CAM machine with tools added as they would be, each keeping its number when free or taking the next free one, and the tools the machine cannot take with the reasons, without changing the design.
- [`cam_tools_export`](queries/cam_tools_export.md): Gives the text of a file of a CAM machine's tools: a CSV or tab-separated table in millimetres, a MitCad tools file, or the machine file with its tools.

### Purchased items of a design

- [`purchased_items`](queries/purchased_items.md): Lists the purchased items of the design, or of a component inserted with options, with the quantity and length their parameters give or why they give none.

### A Contour's outlines each on its own side

- [`cam_contour_outlines`](queries/cam_contour_outlines.md): Gives a new or edited 2D Contour's outlines, numbered as its flipped outlines count them, each closed one with an arrow halfway along it pointing to the side of the line the tool runs on and whether…

### CAM: the chain of an edge, Select Chain

- [`cam_edge_chain`](queries/cam_edge_chain.md): Gives the loop of edges round the face beside an edge that is level with a CAM setup's work plane, in order from the edge: the whole outline one picked edge stands for.

### Kerf Cuts

- [`kerf_cuts`](queries/kerf_cuts.md): Gives a Kerf Cuts feature's kerf layout, or the previewed one's: the number of kerfs, their width, spacing and centers along the board, the wood between them, how open they stay at the target bend,…

### Blend Curve between sketch curve ends

- [`sketch_curve_ends`](queries/sketch_curve_ends.md): Gives where a curve of a sketch or a 3D sketch starts and ends in space, as a Blend Curve takes its ends.

### Section hatching per body

- [`drawing_hatch`](queries/drawing_hatch.md): Tells which body a point on a section view falls on and how the sheet hatches it: its own and its component's choices and whether it is cut.

### Surrounding bodies

- [`surrounding_bodies`](queries/surrounding_bodies.md): Lists the bodies placed within a distance (1 mm by default) of one body where its occurrence places it, measured exactly between the placed shapes, touching ones included, each with whether it is shown and its distance.

### Bend tables and unfold equations › `sheet_bend_table` query

- [`sheet_bend_table`](queries/sheet_bend_table.md): Lists the bend tables MitCad ships, and gives the rows and CSV text of the bend table of sheet rules, of an allowance as the rules take it, or of a shipped table.

### Check geometry

- [`check_geometry`](queries/check_geometry.md): Checks bodies for defects before stitching, shelling or booleans: openings, gaps between free edges, non-manifold edges and vertices, small or collapsed edges and faces, crossing or turned faces and…

### Where Used of a parameter

- [`parameter_uses`](queries/parameter_uses.md): Lists every use of a parameter in the design: the dimensions and feature fields that refer to it directly or through other parameters' formulas, those formulas and its other stored uses, or the…

### Thread undercuts from public tables

- [`thread_undercut`](queries/thread_undercut.md): Gives the standard thread undercut of a metric thread size from the public tables: its width, bottom diameter, corner radius and transition angle, on a shaft or in a tapped hole.

### Bend Order

- [`bend_table`](queries/bend_table.md): Gives a sheet-metal body's bend table as the bend table export writes it, without writing a file: one row per piece of each bend line on its Flat Pattern, in the order the bends are made in, with the…

### Decimals of physical properties

- [`physical_decimals`](queries/physical_decimals.md): Gives how many decimals the design shows masses, areas and volumes with in Physical Properties and drawing title blocks, or null for the automatic texts.

### Contour Roll joined to a sheet's edge

- [`contour_roll_join`](queries/contour_roll_join.md): Gives the sheet-metal body a Contour Roll would join when its profile is the given sketch curves: one line along a free straight edge of a flat face of that sheet, from one end of the edge to the other.

### Mesh triangles picked one by one: the mesh_triangles query

- [`mesh_triangles`](queries/mesh_triangles.md): Gives triangles of a mesh body with their corners: those with the numbers asked for, or the one nearest a point and how far the point lies from it, numbered as Remove Region takes them.

### Parameters by model location

- [`parameter_locations`](queries/parameter_locations.md): Lists every parameter's direct uses with the model paths of each dimension and field use: the sketch, feature, body and component placements from child to parent, then the formulas and other uses.

### Material targets

- [`material_targets`](queries/material_targets.md): Lists the bodies a component owns (hidden ones too) or the bodies given, with each one's material, its binding and, for a linked design's body, what the source gives and any override; says whether…

### Survey point clouds: large files, boundaries and cleanup

- [`terrain_volume`](queries/terrain_volume.md): Measures the volumes of a point cloud's ground above and below a datum elevation inside a boundary, from every point the cloud keeps collected into a height grid of the given cell, with the area measured.

### Property forms

- [`property_forms`](queries/property_forms.md): Lists the design's property forms with their fields in order, and the text of a forms file with them that another design reads with import_property_forms.
- [`property_form`](queries/property_form.md): Gives a property form's fields filled in for a component, occurrence or body: its values, else the defaults; with values, the problems that keep them from being applied, by field.

### Assembly projections and Freeze Projection

- [`assembly_projection_sources`](queries/assembly_projection_sources.md): Gives, in an assembly, the current curves of the sources that a design's assembly projections were made from, in the design's coordinates, or why each cannot be given; update_assembly_projections takes them.

### The features that insert, move or join picks

- [`placement_features`](queries/placement_features.md): Lists, in timeline order, the features that insert, move or join the given occurrences and bodies: what made, links or patterns an occurrence, Move/Copy and Capture Position of it or of the body, and…

### Saving an assembly as a single body

- [`save_as_single_body`](queries/save_as_single_body.md): Tells how many visible solid bodies saving the design or an occurrence as one body would take, the surface and mesh bodies it would leave out, and why nothing can be saved when that is so.

### Duplicating drawing sheets and copying sheet items

- [`copy_drawing_items`](queries/copy_drawing_items.md): Gives the chosen views and annotations of a drawing sheet as paste_drawing_items takes them: whole views with what is on them, annotations of views not copied, text notes, lines drawn on the sheet…

### Linked faces followed by their names in the design, Update Link's preview and Re-attach

- [`reattach_proposal`](queries/reattach_proposal.md): Gives a reference (a drawing's pick, a joint's origin, a face name) with each face a linked design read again could not find replaced by the face proposed for it, the one at its place in the new…

### Nest Parts

- [`cam_nests`](queries/cam_nests.md): Gives every nest of parts on stock sheets as kept: its parts and stock, each sheet with its id and contour, each placed copy with its key, source, name, cut size and placement, the parts not placed…

### Positions of an assembly

- [`assembly_positions`](queries/assembly_positions.md): Lists the assembly's saved Positions in their order: each one's id, name, the joint values and parameter values it keeps, and the sketches whose projections see their sources in it.

### Discard History

- [`discard_history`](queries/discard_history.md): Tells what discard_history of a component or the design would remove, how much of that is suppressed or after the timeline marker, which bodies become base-feature bodies, what it leaves alone, and…

### Symmetry Check

- [`symmetry_check`](queries/symmetry_check.md): Checks whether solid bodies are symmetric about a plane given by one plane, two parallel planar faces or two points: each face is symmetric, asymmetric or unique within a tolerance, with the class…

### Clone Body

- [`body_timeline`](queries/body_timeline.md): Lists the timeline steps of one body's history in order: the step that made it, the later steps that may change it, the step that moved it into a component, and what those steps use, across…

### Copy and Paste of bodies between designs

- [`copy_bodies`](queries/copy_bodies.md): Copies bodies and the visible bodies of occurrences as they are placed now, each with its shape data, name, material and appearances, for the paste_bodies command of this design or another.

### Mount Component: slots, hidden frames, the preview's move

- [`build_mount_preview`](queries/build_mount_preview.md): Previews mounting a component on a BUILD profile's side: where it goes, each hole the profile gets with its size, depth and screw length, and the warnings, without changing the design.

### Mount Component

- [`build_mount_holes`](queries/build_mount_holes.md): Lists the holes of a component's mount face with their centres and diameters (with like, those of a picked hole's size) and tells whether the component has its mount setup.

### Mount Component: a mount dissolved

- [`build_mounts`](queries/build_mounts.md): Lists the mounted components with how each is mounted and whether its holes are out of date because a later step moved it.

### A project's design policy and own presets

- [`project_policy`](queries/project_policy.md): Gives the design policy of the project the design is in, soft or enforced with its allowed presets, and whether the design's Root matches it.

## Feature types

- [`align`](features/align.md): `transform`: `{"type": "free", "matrix": [[r00, r01, r02, tx], [r10, …], [r20, …]]}` (a rotation and a translation), `translate_xyz` (`x`, `y`, `z`), `translate_along` (`axis`, `distance`), `rotate`…
- [`as_built_joint`](features/as_built_joint.md): The feature type `as_built_joint`.
- [`base`](features/base.md): Bodies without history: imported files, the bodies of .f3d files and the .f3d importer's fallback.
- [`blend_curve`](features/blend_curve.md): `blend_curve` makes a 3D curve that joins an end of one sketch curve to an end of another, Tangent (G1) or Curvature (G2) continuous at each end, each end with its own choice (GitHub mitcad/two lines…
- [`blend_surface`](features/blend_surface.md): A new surface body of one face `<feature>:blend` bridging the chains `from` and `to` (both open or both closed; a closed pair starts the second where it is nearest the first's start).
- [`body_transfer`](features/body_transfer.md): A `body_transfer` feature moves bodies of another component into its own component, an existing one, at its point of the timeline. Moving features into components moves the features that made the…
- [`boss`](features/boss.md): A round post `diameter` across at the face, `height` high, narrowing by its draft (default the rule's, else none).
- [`bound_length`](features/bound_length.md): `BoundLength<n>` is a feature of the component that places both parts: the BUILD commands make it in the parent of the two occurrences.
- [`boundary_fill`](features/boundary_fill.md): A `boundary_fill` feature makes solids of the cells that tool bodies enclose, with `add_feature` and `edit_feature`, preview, Undo and persistence; the application's Boundary Fill command makes and…
- [`boundary_surface`](features/boundary_surface.md): A new surface body of one face `<feature>:boundary`.
- [`bounding_solid`](features/bounding_solid.md): A new body (`BoundingSolid<n>`): the box around the bodies, grown by `margin` on every side (a negative margin shrinks it; one that leaves no box fails the feature).
- [`box`](features/box.md): Placed on the plane at plane coordinates (the frame a sketch on the plane has), height or axis along the plane's normal (negative height: against it).
- [`capture_position`](features/capture_position.md): `move_occurrence` takes the motions of `move` (rigid ones only) and is named `Move<n>` like moves of bodies; its points and axes may be on other components with the occurrence they were picked in…
- [`cell_grid`](features/cell_grid.md): Vents, grilles and lightening patterns in one feature: the closed profiles of a sketch filled with cells of one shape, a size and a web between them, kept out of the keep-outs, and cut out of the bodies in one operation.
- [`chamfer`](features/chamfer.md): `size` is `{"type": "equal_distance", "distance": d}`, `{"type": "two_distances", "distance1": d1, "distance2": d2}` or `{"type": "distance_angle", "distance": d, "angle": a}` (0 < a < π/2).
- [`circular_pattern`](features/circular_pattern.md): The feature type `circular_pattern`.
- [`coil`](features/coil.md): Coils whose turns would overlap, or whose section reaches the axis, fail.
- [`combine`](features/combine.md): `join` gives the target the union, one body per disconnected piece of it (bodies that do not touch stay separate bodies: the piece holding the target keeps its id, the others are bodies of the…
- [`component_from_bodies`](features/component_from_bodies.md): `move_occurrence` takes the motions of `move` (rigid ones only) and is named `Move<n>` like moves of bodies; its points and axes may be on other components with the occurrence they were picked in…
- [`composite_curve`](features/composite_curve.md): Later features take it as a path with `{"feature": "F7"}`, as every curve feature: Sweep's path, guide rail and second rail, Pipe's path, a Loft's rails and center line, Pattern on Path, a…
- [`cone`](features/cone.md): Placed on the plane at plane coordinates (the frame a sketch on the plane has), height or axis along the plane's normal (negative height: against it).
- [`constraint_set`](features/constraint_set.md): Assembly constraints hold geometry of one occurrence against geometry of another, each taking away only some motions, and are solved together with the joints.
- [`construction_axis`](features/construction_axis.md): Named `Plane1`, `Axis1`, `Point1`; they make no bodies.
- [`construction_plane`](features/construction_plane.md): Named `Plane1`, `Axis1`, `Point1`; they make no bodies.
- [`construction_point`](features/construction_point.md): Named `Plane1`, `Axis1`, `Point1`; they make no bodies.
- [`coordinate_system`](features/coordinate_system.md): It is named `CoordinateSystem1`, `CoordinateSystem2`, ...
- [`curve_on_face`](features/curve_on_face.md): Each makes a 3D curve, the feature's curve (one piece `F5:curve1`): `makes_curve`, so it is a path as `{"feature": "F5"}` (Sweep and Surface Sweep paths, Loft and Surface Loft rails, Pipe, Pattern on…
- [`curve_through_points`](features/curve_through_points.md): Its points are anything a point reference resolves to: construction points (Point Offset from Plane or Face, Points from Coordinates and the others), sketch points of planar and 3D sketches…
- [`cylinder`](features/cylinder.md): Placed on the plane at plane coordinates (the frame a sketch on the plane has), height or axis along the plane's normal (negative height: against it).
- [`delete_face`](features/delete_face.md): These work on named faces of one body (`body`, `faces`).
- [`derive`](features/derive.md): Copies of bodies of other components as new bodies of the feature's component (`Derive<n>`): each body is read in its own component at the derive's point of the timeline and moved into the derive's…
- [`derived_part`](features/derived_part.md): The first body of a placed part's component (named `Part<n>`).
- [`dogbone`](features/dogbone.md): Relief cuts at a body's inside corners, so that a router bit of the tool's diameter clears the sharp corner a square part fits into.
- [`draft`](features/draft.md): These work on named faces of one body (`body`, `faces`).
- [`edge_frame`](features/edge_frame.md): `EdgeFrame<n>` is a feature of the component that places the member (the BUILD host): two frames along a straight edge on a planar face, `<feature>:mount(start)` and `<feature>:mount(end)`, which…
- [`emboss`](features/emboss.md): Profiles of one sketch (a set, as an extrusion's; the glyphs of its texts bound regions too) raised from a face by `depth` (> 0) and joined, or with `"mode": "sink"` sunk into it and cut.
- [`end_cap`](features/end_cap.md): An **end cap** (the app's End Cap) closes the open end of a profile cut to length (a steel tube, a bar, a slot profile) with a plate made of the member's section.
- [`envelope`](features/envelope.md): An `envelope` feature makes a new body, a light outer skin of bodies, with `add_feature` and `edit_feature`, preview, Undo and persistence:
- [`equation_curve`](features/equation_curve.md): GitHub mitcad/: a parametric 3D curve in the timeline without a sketch.
- [`extend_surface`](features/extend_surface.md): The body keeps its id and its faces their names: each extended face stays one face; the faces are sewn again where they meet.
- [`extrude`](features/extrude.md): Faces: `side(<segment>)`; `outer(<segment>)` and `inner(<segment>)` for thin walls (side 1 and side 2); `start(<region>)` and `end(<region>)`.
- [`fair_surface`](features/fair_surface.md): The B-spline faces among `faces` (every face when left out) smoothed: each step moves the inner control points `strength` (more than 0, at most 1) of a damped bi-Laplacian step towards a net of less…
- [`fill_cavity`](features/fill_cavity.md): Fills a closed pocket or slit of a body with material up to a plane, the cap: where walls continue past the level (Replace Face then says `the target splits the body`), or where a sketch and an…
- [`fillet`](features/fillet.md): The short form is one set of edges with a constant radius.
- [`finger_joint`](features/finger_joint.md): Laser-sheet plates that meet at an edge get alternating fingers along it.
- [`flat_pack`](features/flat_pack.md): `add_flat_pack` turns a box solid into the six plates of a laser-cut box: the `flat_pack` feature and a cut sheet with its plates nested (`add_cut_sheet` with `nest`), one undo step "Flat Pack";…
- [`flex`](features/flex.md): A Flex item is a flexible item laid through the model: a wire, a cable, a hose, a flat cable, a strip, a belt.
- [`form`](features/form.md): A Form is a body whose surface is the Catmull-Clark limit surface of an editable control cage, made an exact B-rep: a solid when the cage is closed, a surface body when it is open.
- [`gear`](features/gear.md): The application's Gear panel makes them (app/COMMANDS.md).
- [`groove`](features/groove.md): A band along a planar rim face: along its largest opening (an inner loop with no material over the face just inside it: the open end of a shelled body), or along its outer edge with `outside`.
- [`helix_curve`](features/helix_curve.md): **Helix Curve.** `helix_curve` makes a helical 3D curve about an axis:
- [`helix`](features/helix.md): The profiles turn about the axis (a line reference, as a revolve's) while they move along its direction (against it with `flip`): `revolutions` turns (need not be whole) rising `pitch` each,…
- [`hole`](features/hole.md): A simple hole (no taper, no thread) into one sheet-metal body, every axis starting on the front or back surface of one planar panel, normal to it and into the material, through all or at least as…
- [`intersection_curve`](features/intersection_curve.md): GitHub mitcad/.
- [`isoparametric_curve`](features/isoparametric_curve.md): `isoparametric_curve` makes the curves of a face along which one of its surface's two parameters keeps one value, as 3D curves that follow the face when it changes:
- [`joint_origin`](features/joint_origin.md): The feature type `joint_origin`.
- [`joint`](features/joint.md): The feature type `joint`.
- [`keep_pieces`](features/keep_pieces.md): Each entry of `faces` is a face of the body, and keeps the whole piece that face is on:
- [`kerf_cuts`](features/kerf_cuts.md): The layout is blocklayer.com's kerf spacing calculator's (its `Kerf_V18.js`); the board is not bent.
- [`knurl`](features/knurl.md): `knurl` (Solid › Modify › Knurl, app/COMMANDS.md "Knurl"): a knurled band of DIN 82 / ISO 13444 on cylindrical faces, modelled into the geometry.
- [`lip`](features/lip.md): A band along a planar rim face: along its largest opening (an inner loop with no material over the face just inside it: the open end of a shelled body), or along its outer edge with `outside`.
- [`loft`](features/loft.md): Faces: `side(<key>)` from the edges of the first section that is not a point, keyed by segment for a region and by edge name for a face (`F7:side(E{…})`), `#k` pieces between sections of a ruled…
- [`match_surface`](features/match_surface.md): A face of a surface body (`face`; left out: the body's only face) rebuilt against a chain of `target`'s edges (another body): the side of the face nearest the chain moves onto it, meeting the face…
- [`measured_parameter`](features/measured_parameter.md): GitHub mitcad/.
- [`mesh_align`](features/mesh_align.md): The mesh `body` moved by a rigid move onto `target` (another body: a mesh body, or a solid or surface body by its faces' triangles within 0.01 mm), as a new mesh body:
- [`mesh_combine`](features/mesh_combine.md): `operation`: `join` (the volume of any of them), `cut` (the target's less the tools'), `intersect` (the volume all share) or `merge` (the meshes put into one body as they are, no boolean: where they…
- [`mesh_convert`](features/mesh_convert.md): `body` is a mesh body (Mesh bodies in surface operations); `tolerance` (mm, 0.000001 to 1; slot `tolerance`) is how far the rebuilt faces may lie from the triangles.
- [`mesh_decimate`](features/mesh_decimate.md): Fewer triangles, to `triangles` (a whole number, at least 4) or within `tolerance` (mm, more than 0 and at most 100), whichever comes first; one of them is needed.
- [`mesh_fit_surface`](features/mesh_fit_surface.md): `surface`: `auto` (the default, written only otherwise), `plane`, `cylinder`, `cone`, `sphere` or `bspline`.
- [`mesh_offset`](features/mesh_offset.md): Each vertex moves so that the planes of its triangles move by the distance: the least-squares solution of `n · v = 1` over its triangles' normals, each weighted by the triangle's angle at the vertex,…
- [`mesh_plane_cut`](features/mesh_plane_cut.md): The mesh cut by `plane` (an origin plane, a construction plane, a planar face) into the piece above it (on the side its normal points to, `<feature>.b0`, face `<feature>:import(0)`) and the piece…
- [`mesh_remove`](features/mesh_remove.md): The triangles picked are removed; at least one of these picks them:
- [`mesh_repair`](features/mesh_repair.md): A new mesh body repaired, in this order:
- [`mesh_segment`](features/mesh_segment.md): The mesh split into regions by curvature, **one new mesh body per region** (`<feature>.b0`, `.b1`, …, largest first; faces `<feature>:import(<k>)`):
- [`mesh_smooth`](features/mesh_smooth.md): Taubin's two-step smoothing, `passes` times (a whole number, 1 to 1000): each vertex that may move goes `amount` (more than 0, at most 1) of the way to the middle of its neighbours, then back away…
- [`midsurface`](features/midsurface.md): A `midsurface` feature makes the mid-surface of a thin-walled solid (`body`) as a new surface body, for analysis meshes and sheet parts: the surface halfway through each wall, the patches trimmed and…
- [`mirror`](features/mirror.md): A pattern of one copy, element 1 (`<mirror>:inst1(<face>)`).
- [`mortise_tenon`](features/mortise_tenon.md): A `mortise_tenon` feature grows a tenon out of a planar end face of one body and cuts its mortise into another body where the tenon reaches.
- [`motion_link`](features/motion_link.md): `add_feature` and `edit_feature` take the definition as it is (its offset as given, zero without one).
- [`move_face`](features/move_face.md): Moves faces of one body by a rigid motion (the `.f3d` import's moved faces).
- [`move_occurrence`](features/move_occurrence.md): `transform`: `{"type": "free", "matrix": [[r00, r01, r02, tx], [r10, …], [r20, …]]}` (a rotation and a translation), `translate_xyz` (`x`, `y`, `z`), `translate_along` (`axis`, `distance`), `rotate`…
- [`move`](features/move.md): `transform`: `{"type": "free", "matrix": [[r00, r01, r02, tx], [r10, …], [r20, …]]}` (a rotation and a translation), `translate_xyz` (`x`, `y`, `z`), `translate_along` (`axis`, `distance`), `rotate`…
- [`offset_curve`](features/offset_curve.md): Each makes a 3D curve, the feature's curve (one piece `F5:curve1`): `makes_curve`, so it is a path as `{"feature": "F5"}` (Sweep and Surface Sweep paths, Loft and Surface Loft rails, Pipe, Pattern on…
- [`offset_face`](features/offset_face.md): These work on named faces of one body (`body`, `faces`).
- [`offset_surface`](features/offset_surface.md): A new surface body of the faces (every face of the body when `faces` is left out; with `chain` also the faces joined to them through smooth edges) moved `distance` along their normals (the faces'…
- [`panelize`](features/panelize.md): It has no kernel family of its own: each slab is the geometry kernel's extrusion of a body face and booleans.
- [`patch`](features/patch.md): A `patch` whose loop meets faces at `g1` or `g2`, and the corner patches of fillets and chamfers (setback and blend corners, and the patches that close the pieces of a face a dressup leaves between…
- [`path_pattern`](features/path_pattern.md): The feature type `path_pattern`.
- [`pattern_at_points`](features/pattern_at_points.md): Repeats bodies (`objects.type:"bodies", bodies:[BodyUid]`), features (`features:[FeatureUid]`), or shared component occurrences (`objects.type:"components", occurrences:["O1/O2",…]`).
- [`pipe`](features/pipe.md): Faces: `side<i>` for the section's edges (`side0` for a circle; the square's and the triangle's sides in turn), `inner<i>` inside a hollow pipe, `start` and `end` as for a sweep.
- [`placeholder`](features/placeholder.md): The feature type `placeholder`.
- [`plastic_rule`](features/plastic_rule.md): A molded part's design values; it changes no body.
- [`pocket_insert`](features/pocket_insert.md): The feature type `pocket_insert`.
- [`press_pull`](features/press_pull.md): Press Pull on a face has three ways to continue: **Offset** (`offset_face`: the face moves along its normal, its neighbours follow on their own surfaces), **Straight** and **Along the walls**, the…
- [`print_regions`](features/print_regions.md): A feature added with `add_feature`; it makes new mesh bodies of the body and leaves it as it was, hidden in the same undo step, as the mesh edits do (Mesh tools for reverse engineering).
- [`printable_bearing`](features/printable_bearing.md): It is a bearing to print, not a bought one (bought bearings are library parts).
- [`pulley`](features/pulley.md): The application's Pulley panel makes them (app/COMMANDS.md).
- [`rectangular_pattern`](features/rectangular_pattern.md): The feature type `rectangular_pattern`.
- [`reference_edges`](features/reference_edges.md): Faces or an edge chain of bodies of the design, also of bodies of other components, reused as 3D geometry of the feature's component and linked to their sources.
- [`reference_faces`](features/reference_faces.md): Faces or an edge chain of bodies of the design, also of bodies of other components, reused as 3D geometry of the feature's component and linked to their sources.
- [`remove_body`](features/remove_body.md): Takes the bodies out of the design (`RemoveBody<n>`): the features before it keep their results, and a later feature that refers to a removed body fails.
- [`replace_face`](features/replace_face.md): These work on named faces of one body (`body`, `faces`).
- [`rest`](features/rest.md): A pad centred on the point: round (`width` the diameter) or, with `length`, a rectangle `length` along `along` (default the direction × X, as a boss's first rib) and `width` across; `height` high,…
- [`reverse_normal`](features/reverse_normal.md): The surface body's faces in `faces` (every face when left out) turned over: their normals point the other way, which decides the side thicken, offset_surface and the ruled surface's normal mode go…
- [`revolve`](features/revolve.md): The profile may touch the axis.
- [`rib`](features/rib.md): Faces of a rib: `side(<curve>)` along the curves, `wall1` and `wall2` (its sides along and against the sketch normal), `tip0` and `tip1` at the chain's start and end, `end` at the depth (Normal to…
- [`rigid_group`](features/rigid_group.md): The feature type `rigid_group`.
- [`router_edge`](features/router_edge.md): A router bit is a body of revolution: its cutting edge is a half profile in (r, h), r from the bit's axis and h up from the cutter's lowest point; a bearing, when the bit has one, turns below the…
- [`ruled_surface`](features/ruled_surface.md): A new surface body: strips `distance` wide (more than 0) off chains of the body's edges (`edges` and the free edges of `openings` together, each run of them joined end to end a chain, open or closed; none branches).
- [`scale_pattern`](features/scale_pattern.md): Copies scaled where they are (FreeCAD's Scaled transformation alone or first in a MultiTransform): element e of `quantity` is the objects scaled by 1 + (scale − 1) · e / (quantity − 1) about the…
- [`scale`](features/scale.md): `transform`: `{"type": "free", "matrix": [[r00, r01, r02, tx], [r10, …], [r20, …]]}` (a rotation and a translation), `translate_xyz` (`x`, `y`, `z`), `translate_along` (`axis`, `distance`), `rotate`…
- [`shaft_spline`](features/shaft_spline.md): A `shaft_spline` feature cuts spline teeth into a cylindrical face: on a shaft an external spline, in a bore an internal one; involute by ISO 4156 or DIN 5480, straight-sided by ISO 14.
- [`sheet_bead`](features/sheet_bead.md): `sheet_bead` presses stiffening ribs into a flat face of a sheet-metal body along lines and arcs of a sketch on that face, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence.
- [`sheet_bend`](features/sheet_bend.md): The five operations below use `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence.
- [`sheet_contour_flange`](features/sheet_contour_flange.md): GitHub mitcad/: the walls and bends of a sketched cross-section added to an existing sheet along a straight free edge, as one feature on the same body, with the sheet's rules (its thickness, bend…
- [`sheet_contour_roll`](features/sheet_contour_roll.md): A rolled sheet made by turning an open profile about an axis (Sheet Parts › Create › Contour Roll): a cylinder or cone segment, a ring with a flared or flanged edge.
- [`sheet_contour`](features/sheet_contour.md): The standalone contour flange (`sheet_contour`, Contour Flange) takes these fields beside its `width`, `side`, `reverse` and `radius`:
- [`sheet_convert`](features/sheet_convert.md): `sheet_convert` with no `bends`, on a body that is no plate of the picked face, converts across the bends the body has formed as cylindrical faces (an imported sheet-metal part, which comes in as a…
- [`sheet_corner_chamfer`](features/sheet_corner_chamfer.md): The five operations below use `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence.
- [`sheet_corner_relief`](features/sheet_corner_relief.md): `sheet_corner_relief` relieves the junction of two bends.
- [`sheet_corner_round`](features/sheet_corner_round.md): The feature type `sheet_corner_round`.
- [`sheet_corner_seam`](features/sheet_corner_seam.md): Two sheet-metal features that work on an existing sheet, made by any Sheet Parts command or by Convert to Sheet Metal.
- [`sheet_cut`](features/sheet_cut.md): A developed `sheet_cut` (the Type Profiles, Cut across bends) took a sketch on the front or the back surface of its `stationary` panel only; a sketch on a plane between a channel's two flanges was…
- [`sheet_extend`](features/sheet_extend.md): **Extend** (`sheet_extend`) moves a straight free edge of a flat panel of a sheet outward in the panel's plane by `distance`, square to the edge.
- [`sheet_face`](features/sheet_face.md): A `sheet_face` (Sheet rules and base Face) takes two more optional fields:
- [`sheet_flange`](features/sheet_flange.md): A flange or contour flange that covers only part of a straight edge (offsets, a width) trims the panel there and leaves the edge as free stretches on its sides.
- [`sheet_fold`](features/sheet_fold.md): The five operations below use `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence.
- [`sheet_lofted_flange`](features/sheet_lofted_flange.md): A sheet-metal transition made directly as sheet between two sketch profiles (ducts, hoods, hoppers), with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence.
- [`sheet_perforate`](features/sheet_perforate.md): Round holes of `diameter`, `pitch` apart on a `staggered` (default) or `square` grid, cut through the sheet as a developed cut with every bend open.
- [`sheet_punch`](features/sheet_punch.md): `sheet_punch` places a form of the built-in library at points of one flat face of a sheet-metal body: a louver, a dimple, a knockout, a lance or a flanged hole, one at each point, with `add_feature`…
- [`sheet_refold`](features/sheet_refold.md): `sheet_unfold` (Sheet Unfold, Refold and Flat Pattern) also takes an empty `bends`: then `stationary` is a curved panel (a cylindrical or conical face converted to sheet metal) that is laid flat.
- [`sheet_rip`](features/sheet_rip.md): Two sheet-metal features that work on an existing sheet, made by any Sheet Parts command or by Convert to Sheet Metal.
- [`sheet_rules`](features/sheet_rules.md): `sheet_rules` owns fabrication parameters.
- [`sheet_unfold`](features/sheet_unfold.md): `sheet_unfold` (Sheet Unfold, Refold and Flat Pattern) also takes an empty `bends`: then `stationary` is a curved panel (a cylindrical or conical face converted to sheet metal) that is laid flat.
- [`shell`](features/shell.md): These work on named faces of one body (`body`, `faces`).
- [`sketch`](features/sketch.md): Coordinates are sketch plane millimetres, angles radians.
- [`snap_fit`](features/snap_fit.md): A cantilever arm `thickness` across (away from `hook`), `width` wide (centred on the point) and `length` up from the face, its face on the hook's side on the point; the catch at its tip sticks out…
- [`spatial_sketch`](features/spatial_sketch.md): A 3D sketch holds points with three coordinates and lines, arcs, circles and splines through them, in a frame that follows its support (an origin plane, a construction plane or a planar face of the active component).
- [`sphere`](features/sphere.md): Placed on the plane at plane coordinates (the frame a sketch on the plane has), height or axis along the plane's normal (negative height: against it).
- [`split_body`](features/split_body.md): These work on named faces of one body (`body`, `faces`).
- [`split_face`](features/split_face.md): These work on named faces of one body (`body`, `faces`).
- [`split_for_bed`](features/split_for_bed.md): `split_for_bed` with `plane` (a plane reference) cuts the body once at that plane, also when it fits the bed, and puts a connector of `connector` at each of `points` (point references, projected onto…
- [`stitch`](features/stitch.md): Three features of surface (sheet) bodies, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence: a patch fills sketch regions or a closed loop of a body's edges…
- [`support_regions`](features/support_regions.md): GitHub mitcad/.
- [`sweep`](features/sweep.md): A surface sweep (`"surface": true`, with `curves`): Surface modelling.
- [`t_nut_slot`](features/t_nut_slot.md): The screw-and-nut joint of laser sheet, beside Mortise and Tenon's tab and slot: a slot `screw_diameter` plus the `clearance` (default 0.1 mm) on each side wide and `slot_length` deep from the planar…
- [`table_pattern`](features/table_pattern.md): A copy per row of a design table (`objects`, `table`, `placement`, `variables`: columns to parameters; row k is `inst<k>`, mount frame `row<k>`), at the row's place and built with the row's parameter values.
- [`thicken`](features/thicken.md): Three features of surface (sheet) bodies, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence: a patch fills sketch regions or a closed loop of a body's edges…
- [`thread`](features/thread.md): A modelled thread's new faces (flanks, crests and roots) are `thread(<face>)`, the chamfers' cones `thread_chamfer_low(<face>)` and `thread_chamfer_high(<face>)` (the low and high end along the axis…
- [`torus`](features/torus.md): Placed on the plane at plane coordinates (the frame a sketch on the plane has), height or axis along the plane's normal (negative height: against it).
- [`trim_surface`](features/trim_surface.md): A surface body cut by `tool` and only the pieces kept that the `keep` points (mm, the component's coordinates; at least one) pick, the piece nearest each.
- [`unstitch`](features/unstitch.md): A body taken apart into surface bodies: each face in `faces` its own new body (`<feature>.b0`, `.b1`, … in the order named) and the faces left one surface body that keeps the body's id.
- [`untrim_surface`](features/untrim_surface.md): A face restored towards its surface: `holes` (the default) takes its holes away, `outer` puts its outer boundary back at the surface's own bounds (a surface without bounds, such as a plane or a…
- [`web`](features/web.md): Faces of a rib: `side(<curve>)` along the curves, `wall1` and `wall2` (its sides along and against the sketch normal), `tip0` and `tip1` at the chain's start and end, `end` at the depth (Normal to…
- [`weld`](features/weld.md): A `weld` feature is a weld between two parts in the 3D model: a fillet, a groove, spots or a stake weld, its bead a solid body or cosmetic curves.
- [`wood_joint`](features/wood_joint.md): A `wood_joint` feature is a woodworking joint between two parts, built on Mortise and Tenon's model: a planar end face (`face`) of the first part (`body`) meets the second part (`other`); what grows…
- [`wrap_body`](features/wrap_body.md): `wrap_body` (Solid › Modify › Wrap Body, app/COMMANDS.md "Wrap Body"): bodies bent round an axis parallel to a neutral face, the neutral face's lengths kept.

## Topics

- [Identities and names](topics/identities-and-names.md)
- [Values](topics/values.md)
- [References to geometry](topics/references-to-geometry.md)
- [Feature definitions](topics/feature-definitions.md)
- [Commands](topics/commands.md)
- [Queries](topics/queries.md)
- [Preview](topics/preview.md)
- [Scripts](topics/scripts.md)
- [Sketch commands](topics/sketch-commands.md)
- [Components and occurrences](topics/components-and-occurrences.md)
- [Saving a component as a design](topics/saving-a-component-as-a-design.md)
- [Joints](topics/joints.md)
- [Assembly constraints](topics/assembly-constraints.md)
- [Import and export](topics/import-and-export.md)
- [Taper threads' dimensions; a thread's dimension in a section on the real kernel](topics/taper-threads-dimensions-a-threads-dimension-in-a-section-on-the-real-kernel.md)
- [The face's outline as construction geometry](topics/the-faces-outline-as-construction-geometry.md)
- [A linked design's shaded view without its edges in DXF and DWG](topics/a-linked-designs-shaded-view-without-its-edges-in-dxf-and-dwg.md)
- [Thread Symbols: each drawing view's own](topics/thread-symbols-each-drawing-views-own.md)
- [Convert to 3D Sketch with dimensions from a midpoint](topics/convert-to-3d-sketch-with-dimensions-from-a-midpoint.md)
- [Snap to Grid: labels, letters, Line, Arc, Break and Detail View](topics/snap-to-grid-labels-letters-line-arc-break-and-detail-view.md)
- [Insert DXF: splines the geometry kernel builds](topics/insert-dxf-splines-the-geometry-kernel-builds.md)
- [Draft from a parting line](topics/draft-from-a-parting-line.md)
- [Shell: the refusal says what stopped the cavity where a corner's part was already left solid](topics/shell-the-refusal-says-what-stopped-the-cavity-where-a-corners-part-was-already-left-solid.md)
- [Mount Component: a shaft into a hole](topics/mount-component-a-shaft-into-a-hole.md)
- [Curve on Face over several faces through copies, moves, saves and replacements](topics/curve-on-face-over-several-faces-through-copies-moves-saves-and-replacements.md)
- [Constraints and dimensions on control polygon segments](topics/constraints-and-dimensions-on-control-polygon-segments.md)
- [Shell following a thread on a body wider than the thread](topics/shell-following-a-thread-on-a-body-wider-than-the-thread.md)
- [Move to User Parameters: a model parameter of a feature or a sketch](topics/move-to-user-parameters-a-model-parameter-of-a-feature-or-a-sketch.md)
- [A Flat Pattern view turned to its other side](topics/a-flat-pattern-view-turned-to-its-other-side.md)
- [Breaks in line with the parent](topics/breaks-in-line-with-the-parent.md)
- [Knurls](topics/knurls.md)
- [A thread's lines and Edit Line's pens; a drawing's Line Widths](topics/a-threads-lines-and-edit-lines-pens-a-drawings-line-widths.md)
- [A network meeting faces along its outer curves](topics/a-network-meeting-faces-along-its-outer-curves.md)
- [A hole's placement sketch](topics/a-holes-placement-sketch.md)
- [A tangent fillet set's tangency weight](topics/a-tangent-fillet-sets-tangency-weight.md)
- [Shell: a hole closed by a small part's foot is filled once the part is left solid](topics/shell-a-hole-closed-by-a-small-parts-foot-is-filled-once-the-part-is-left-solid.md)
- [Re-attach for every annotation on a view](topics/re-attach-for-every-annotation-on-a-view.md)
- [Draft from a parting line: both sides, Tangent Chain with faces, the import's pull](topics/draft-from-a-parting-line-both-sides-tangent-chain-with-faces-the-imports-pull.md)
- [Sketch splines the geometry kernel cannot build](topics/sketch-splines-the-geometry-kernel-cannot-build.md)
- [Import reports: each item's time](topics/import-reports-each-items-time.md)
- [Property value formats](topics/property-value-formats.md)
- [Sheet Cut from a sketch parallel to its face, on one face or two](topics/sheet-cut-from-a-sketch-parallel-to-its-face-on-one-face-or-two.md)
- [Several queries from one mitcad-cli run](topics/several-queries-from-one-mitcad-cli-run.md)
- [A rim's piece repeated by every pattern, with the real kernel](topics/a-rims-piece-repeated-by-every-pattern-with-the-real-kernel.md)
- [Which components have options](topics/which-components-have-options.md)
- [A modelled thread's faces whole](topics/a-modelled-threads-faces-whole.md)
- [Shell, Rounded: a boss narrower than twice the wall near a rim](topics/shell-rounded-a-boss-narrower-than-twice-the-wall-near-a-rim.md)
- [What is drawn in a Flat Pattern view follows its blank](topics/what-is-drawn-in-a-flat-pattern-view-follows-its-blank.md)
- [Shell: a test runs the refusal for the small parts left solid](topics/shell-a-test-runs-the-refusal-for-the-small-parts-left-solid.md)
- [Copies that share the components below them](topics/copies-that-share-the-components-below-them.md)
- [A hole's number of holes](topics/a-holes-number-of-holes.md)
- [Fill a Loop through curve features](topics/fill-a-loop-through-curve-features.md)
- [Router Edge at inside corners: the bit's turn in the cut](topics/router-edge-at-inside-corners-the-bits-turn-in-the-cut.md)
- [Mirror and patterns in a 3D sketch](topics/mirror-and-patterns-in-a-3d-sketch.md)
- [A project's design policy and own presets](topics/a-projects-design-policy-and-own-presets.md)
- [A hole's rim chamfer repeated on a copy across a rib](topics/a-holes-rim-chamfer-repeated-on-a-copy-across-a-rib.md)
- [Drawing picks kept between picks](topics/drawing-picks-kept-between-picks.md)
- [Weighted tangent roundings that meet one another](topics/weighted-tangent-roundings-that-meet-one-another.md)
- [The slow tests' steps in every check, and a taper's failure explained once](topics/the-slow-tests-steps-in-every-check-and-a-tapers-failure-explained-once.md)
- [A drawn line on a hole's axis, its end handles, angles, and dimensions to it](topics/a-drawn-line-on-a-holes-axis-its-end-handles-angles-and-dimensions-to-it.md)
- [Free Move's Pivot: the middle, a component's origin or a point](topics/free-moves-pivot-the-middle-a-components-origin-or-a-point.md)
- [Shell, Rounded, of a notched prism with a side of extrusion](topics/shell-rounded-of-a-notched-prism-with-a-side-of-extrusion.md)
- [An assembly's Volume, Area and Mass as totals of its components](topics/an-assemblys-volume-area-and-mass-as-totals-of-its-components.md)
- [Why a copy copies a component](topics/why-a-copy-copies-a-component.md)
- [A tab through a slot](topics/a-tab-through-a-slot.md)
- [Fractional inches, alternate units and architectural scales on drawings](topics/fractional-inches-alternate-units-and-architectural-scales-on-drawings.md)
- [Patterns and mirrors of parallel-sketch Sheet Cuts across bends](topics/patterns-and-mirrors-of-parallel-sketch-sheet-cuts-across-bends.md)
- [A 3D sketch's patterns: Reorient Design, deleted copies, arcs ending at one point](topics/a-3d-sketchs-patterns-reorient-design-deleted-copies-arcs-ending-at-one-point.md)
- [A linked design's part frames and study keys of flexible occurrences](topics/a-linked-designs-part-frames-and-study-keys-of-flexible-occurrences.md)
- [Dense inserted drawings and long outline names](topics/dense-inserted-drawings-and-long-outline-names.md)
- [Body edges as the profile of Extrude and Revolve](topics/body-edges-as-the-profile-of-extrude-and-revolve.md)
- [Envelope: the Box shape](topics/envelope-the-box-shape.md)
- [A failed taper's explanation and a glued join's overlap check side by side](topics/a-failed-tapers-explanation-and-a-glued-joins-overlap-check-side-by-side.md)
- [Import reports: the definitions' part of an item's time](topics/import-reports-the-definitions-part-of-an-items-time.md)
- [Weighted tangent roundings by the rolling ball's ways](topics/weighted-tangent-roundings-by-the-rolling-balls-ways.md)
- [Projected Curve: sketch curves projected onto faces](topics/projected-curve-sketch-curves-projected-onto-faces.md)
- [Chamfer: the other corner types built for the error only where they can differ](topics/chamfer-the-other-corner-types-built-for-the-error-only-where-they-can-differ.md)
- [The two copper sides of a board built side by side; a failed taper's parts traced](topics/the-two-copper-sides-of-a-board-built-side-by-side-a-failed-tapers-parts-traced.md)
- [Properties in drawings' notes and texts](topics/properties-in-drawings-notes-and-texts.md)
- [Modelled threads' whole faces switched for comparisons](topics/modelled-threads-whole-faces-switched-for-comparisons.md)
- [A sketch edit's rolled-back results held](topics/a-sketch-edits-rolled-back-results-held.md)
- [A part cut to length offers its length at every library version](topics/a-part-cut-to-length-offers-its-length-at-every-library-version.md)
- [Weighted roundings re-cut from a rolling ball with walked faces](topics/weighted-roundings-re-cut-from-a-rolling-ball-with-walked-faces.md)
- [Joins in a wall's plane beside another wall](topics/joins-in-a-walls-plane-beside-another-wall.md)
- [Support Regions](topics/support-regions.md)
- [A setup's chosen program units](topics/a-setups-chosen-program-units.md)
- [A comparison cut short measures both sides and every face](topics/a-comparison-cut-short-measures-both-sides-and-every-face.md)
- [A revision table in Edit Title Block](topics/a-revision-table-in-edit-title-block.md)
- [Drawing picks asked again, and a build a cancel stopped](topics/drawing-picks-asked-again-and-a-build-a-cancel-stopped.md)
- [A design with components cut to length offers its length too](topics/a-design-with-components-cut-to-length-offers-its-length-too.md)
- [Wrap Body](topics/wrap-body.md)
- [Mirror of Components about the centre of the contents](topics/mirror-of-components-about-the-centre-of-the-contents.md)
- [Convert to Sheet Metal across formed bends](topics/convert-to-sheet-metal-across-formed-bends.md)
- [Casework](topics/casework.md)
- [Patterns of faces whose openings lie on a curved face](topics/patterns-of-faces-whose-openings-lie-on-a-curved-face.md)
- [Shell: sharp walls where four planar faces meet at a corner](topics/shell-sharp-walls-where-four-planar-faces-meet-at-a-corner.md)
- [One part of a library design inserted alone](topics/one-part-of-a-library-design-inserted-alone.md)
- [CAM: a setup without a machine gives its error](topics/cam-a-setup-without-a-machine-gives-its-error.md)
- [Copper and silkscreen of a board, kept whole](topics/copper-and-silkscreen-of-a-board-kept-whole.md)
- [Projections of a part of an edge](topics/projections-of-a-part-of-an-edge.md)
- [A Join of bodies that do not touch](topics/a-join-of-bodies-that-do-not-touch.md)
- [CAM: the next tool selected ahead of its change](topics/cam-the-next-tool-selected-ahead-of-its-change.md)
- [CAM: Duplicate an operation](topics/cam-duplicate-an-operation.md)
- [Trim, Extend and Break start from the sketch as shown](topics/trim-extend-and-break-start-from-the-sketch-as-shown.md)
- [CAM: ramp down the contour](topics/cam-ramp-down-the-contour.md)
- [A Contour's outlines each on its own side](topics/a-contours-outlines-each-on-its-own-side.md)
- [Auto Bottom of a contour on picked edges](topics/auto-bottom-of-a-contour-on-picked-edges.md)
- [CAM: Post Process of some of a setup's operations](topics/cam-post-process-of-some-of-a-setups-operations.md)
- [Circuit boards: zone fills with holes, and a layer that cannot be built](topics/circuit-boards-zone-fills-with-holes-and-a-layer-that-cannot-be-built.md)
- [CAM: the chain of an edge, Select Chain](topics/cam-the-chain-of-an-edge-select-chain.md)
- [Extend to Meet starts from the sketch as shown](topics/extend-to-meet-starts-from-the-sketch-as-shown.md)
- [Inch clearance holes](topics/inch-clearance-holes.md)
- [A Contour beside an open outline](topics/a-contour-beside-an-open-outline.md)
- [Draft: free-form sides, roundings in the chain, cut-outs it runs into and apexes](topics/draft-free-form-sides-roundings-in-the-chain-cut-outs-it-runs-into-and-apexes.md)
- [Draft: features near the drafted faces, roundings in pieces](topics/draft-features-near-the-drafted-faces-roundings-in-pieces.md)
- [Inch clearance holes over 1 in](topics/inch-clearance-holes-over-1-in.md)
- [A Contour's leads and extension checked against the part](topics/a-contours-leads-and-extension-checked-against-the-part.md)
- [Board texts and curves, Board Options](topics/board-texts-and-curves-board-options.md)
- [Contact-checked drags that stay responsive](topics/contact-checked-drags-that-stay-responsive.md)
- [An Extrude cut's walls in sheet metal](topics/an-extrude-cuts-walls-in-sheet-metal.md)
- [Where a pattern's elements are](topics/where-a-patterns-elements-are.md)
- [ASME hole callouts on a short shoulder](topics/asme-hole-callouts-on-a-short-shoulder.md)
- [Measure: a toroidal face's ring](topics/measure-a-toroidal-faces-ring.md)
- [New bodies take their source's material and appearance](topics/new-bodies-take-their-sources-material-and-appearance.md)
- [A fillet's ball rolling past a narrow strip onto a face further on](topics/a-fillets-ball-rolling-past-a-narrow-strip-onto-a-face-further-on.md)
- [Board knockout texts, text boxes, project variables](topics/board-knockout-texts-text-boxes-project-variables.md)
- [Faces of a linked design followed when it is read again](topics/faces-of-a-linked-design-followed-when-it-is-read-again.md)
- [Surface Loft of curves through rails](topics/surface-loft-of-curves-through-rails.md)
- [Circuit boards: 3D model folders for variables](topics/circuit-boards-3d-model-folders-for-variables.md)
- [Kerf Cuts](topics/kerf-cuts.md)
- [Blend Curve between sketch curve ends](topics/blend-curve-between-sketch-curve-ends.md)
- [Faceted solid: common mesh faults accepted, refusals in words](topics/faceted-solid-common-mesh-faults-accepted-refusals-in-words.md)
- [Bend tables and unfold equations](topics/bend-tables-and-unfold-equations.md)
- [Copies of patterned features take their source's material](topics/copies-of-patterned-features-take-their-sources-material.md)
- [A component's chosen color](topics/a-components-chosen-color.md)
- [Contour Roll](topics/contour-roll.md)
- [Draft: closed hollows, features at a seam, features over a rounded rim](topics/draft-closed-hollows-features-at-a-seam-features-over-a-rounded-rim.md)
- [Section hatching per body](topics/section-hatching-per-body.md)
- [Faceted solid: faces that do not close, refused in words](topics/faceted-solid-faces-that-do-not-close-refused-in-words.md)
- [Surrounding bodies](topics/surrounding-bodies.md)
- [Sketch conflict messages as whole messages](topics/sketch-conflict-messages-as-whole-messages.md)
- [Extend and Joins that stay sheet](topics/extend-and-joins-that-stay-sheet.md)
- [Blend Curve from the ends of model edges](topics/blend-curve-from-the-ends-of-model-edges.md)
- [Punch](topics/punch.md)
- [Sheet Parts options: picked flange sizes, corner shapes, double bend shapes, chamfer by angle](topics/sheet-parts-options-picked-flange-sizes-corner-shapes-double-bend-shapes-chamfer-by-angle.md)
- [A preview's answer from mitcad-cli run](topics/a-previews-answer-from-mitcad-cli-run.md)
- [Surface Loft of closed sections at an angle, Keep](topics/surface-loft-of-closed-sections-at-an-angle-keep.md)
- [A chamfer running into a boss or pin standing in its band](topics/a-chamfer-running-into-a-boss-or-pin-standing-in-its-band.md)
- [Check geometry](topics/check-geometry.md)
- [Radius and diameter switched in place](topics/radius-and-diameter-switched-in-place.md)
- [Where Used of a parameter](topics/where-used-of-a-parameter.md)
- [Thread depth and fade](topics/thread-depth-and-fade.md)
- [Thread undercuts from public tables](topics/thread-undercuts-from-public-tables.md)
- [Export of the visible bodies](topics/export-of-the-visible-bodies.md)
- [Deleting a projected point a curve uses](topics/deleting-a-projected-point-a-curve-uses.md)
- [Contour Flange on an edge](topics/contour-flange-on-an-edge.md)
- [Bend Order](topics/bend-order.md)
- [Face options: thickness side and Bend Edges](topics/face-options-thickness-side-and-bend-edges.md)
- [An outward offset of the automatic face outline bounds a band](topics/an-outward-offset-of-the-automatic-face-outline-bounds-a-band.md)
- [Threads query: a thread ends at its undercut](topics/threads-query-a-thread-ends-at-its-undercut.md)
- [Corner Seam and Rip](topics/corner-seam-and-rip.md)
- [Moving a drawing sheet](topics/moving-a-drawing-sheet.md)
- [Moving a note's or a balloon's arrow](topics/moving-a-notes-or-a-balloons-arrow.md)
- [The choices of a press held still on a view](topics/the-choices-of-a-press-held-still-on-a-view.md)
- [A joint origin on a point aimed along a direction](topics/a-joint-origin-on-a-point-aimed-along-a-direction.md)
- [Drawing picks on edges and faces stored as splines](topics/drawing-picks-on-edges-and-faces-stored-as-splines.md)
- [A Combine Cut across the components of an assembly](topics/a-combine-cut-across-the-components-of-an-assembly.md)
- [A sketch's origin on its plane](topics/a-sketchs-origin-on-its-plane.md)
- [Drawing annotation colors](topics/drawing-annotation-colors.md)
- [Board markings: solder mask artwork, artwork-only footprints, embedded fonts](topics/board-markings-solder-mask-artwork-artwork-only-footprints-embedded-fonts.md)
- [Portions of sketch curves and profiles assembled across sketches](topics/portions-of-sketch-curves-and-profiles-assembled-across-sketches.md)
- [Decimals of physical properties](topics/decimals-of-physical-properties.md)
- [Separate pieces of a body, Split Body's Separate Pieces: keep_pieces](topics/separate-pieces-of-a-body-split-bodys-separate-pieces-keep_pieces.md)
- [Sketch offsets to both sides: Two Sides and Symmetric](topics/sketch-offsets-to-both-sides-two-sides-and-symmetric.md)
- [The replay's result: matching, replaced, differing or not replayed](topics/the-replays-result-matching-replaced-differing-or-not-replayed.md)
- [Contour Roll joined to a sheet's edge](topics/contour-roll-joined-to-a-sheets-edge.md)
- [Reference Faces and Reference Edges](topics/reference-faces-and-reference-edges.md)
- [A hollow loft through two rings](topics/a-hollow-loft-through-two-rings.md)
- [Two-sided rectangular patterns](topics/two-sided-rectangular-patterns.md)
- [Circuit boards: stand-ins and parts left out of the BOM](topics/circuit-boards-stand-ins-and-parts-left-out-of-the-bom.md)
- [Profile offsets of a solid Extrude and Revolve](topics/profile-offsets-of-a-solid-extrude-and-revolve.md)
- [A line's or an arc's midpoint as a constraint's point](topics/a-lines-or-an-arcs-midpoint-as-a-constraints-point.md)
- [Mesh triangles picked one by one: the mesh_triangles query](topics/mesh-triangles-picked-one-by-one-the-mesh_triangles-query.md)
- [Rectangular patterns to an object](topics/rectangular-patterns-to-an-object.md)
- [Sketch Fillet at elliptical arcs](topics/sketch-fillet-at-elliptical-arcs.md)
- [Parameters by model location](topics/parameters-by-model-location.md)
- [Lines and arcs that follow their snaps, and Hatch](topics/lines-and-arcs-that-follow-their-snaps-and-hatch.md)
- [A conversation saved with a design](topics/a-conversation-saved-with-a-design.md)
- [Reference Geometry collections](topics/reference-geometry-collections.md)
- [Arc sweep dimensions](topics/arc-sweep-dimensions.md)
- [A Combine Cut of Target Bodies picked one by one](topics/a-combine-cut-of-target-bodies-picked-one-by-one.md)
- [Coordinate System to Coordinate System; moved feature curves](topics/coordinate-system-to-coordinate-system-moved-feature-curves.md)
- [Edit Offset between One Side and a pair](topics/edit-offset-between-one-side-and-a-pair.md)
- [Contour Flange's options](topics/contour-flanges-options.md)
- [Punch: forms of components and vertices as points](topics/punch-forms-of-components-and-vertices-as-points.md)
- [Selectable bodies and sketches](topics/selectable-bodies-and-sketches.md)
- [Drawn curves follow their shape](topics/drawn-curves-follow-their-shape.md)
- [A double bend's Extend: faces of different spans](topics/a-double-bends-extend-faces-of-different-spans.md)
- [Survey point clouds](topics/survey-point-clouds.md)
- [Survey point clouds: large files, boundaries and cleanup](topics/survey-point-clouds-large-files-boundaries-and-cleanup.md)
- [Chamfers and roundings reaching a boss: curved faces, rounded feet](topics/chamfers-and-roundings-reaching-a-boss-curved-faces-rounded-feet.md)
- [Pocket finishing, finishing stepdowns, floor stock and Stock Contours](topics/pocket-finishing-finishing-stepdowns-floor-stock-and-stock-contours.md)
- [Adaptive Clearing's settings](topics/adaptive-clearings-settings.md)
- [Move/Copy frames in other components, offset and angle](topics/movecopy-frames-in-other-components-offset-and-angle.md)
- [Symmetry about a center point](topics/symmetry-about-a-center-point.md)
- [Draft: a rim left in pieces by a feature taken away](topics/draft-a-rim-left-in-pieces-by-a-feature-taken-away.md)
- [Reference Geometry: curves picked, a lone body's STEP part](topics/reference-geometry-curves-picked-a-lone-bodys-step-part.md)
- [Components in the patterns and Mirror](topics/components-in-the-patterns-and-mirror.md)
- [Property forms](topics/property-forms.md)
- [Annotations scoped to the shown bodies and the edited feature](topics/annotations-scoped-to-the-shown-bodies-and-the-edited-feature.md)
- [Panelize's Sheet Parts](topics/panelizes-sheet-parts.md)
- [Rigid Groups hold in Flexible occurrences](topics/rigid-groups-hold-in-flexible-occurrences.md)
- [Drags start where the components are shown](topics/drags-start-where-the-components-are-shown.md)
- [Where a path pattern's run starts and bends](topics/where-a-path-patterns-run-starts-and-bends.md)
- [A rounding with an edge far off its faces refused](topics/a-rounding-with-an-edge-far-off-its-faces-refused.md)
- [Joint directions through Replace Component and re-pointing](topics/joint-directions-through-replace-component-and-re-pointing.md)
- [Save as Component: a Move/Copy frame's own references stay parametric](topics/save-as-component-a-movecopy-frames-own-references-stay-parametric.md)
- [Material targets](topics/material-targets.md)
- [Construction planes, axes and points as sketch references](topics/construction-planes-axes-and-points-as-sketch-references.md)
- [Fractional inch display and input](topics/fractional-inch-display-and-input.md)
- [Drawing picks take only what the view draws](topics/drawing-picks-take-only-what-the-view-draws.md)
- [Symmetry about a center: imports, drags and 3D sketches](topics/symmetry-about-a-center-imports-drags-and-3d-sketches.md)
- [Move Face and Offset Face through the regions the faces enclose](topics/move-face-and-offset-face-through-the-regions-the-faces-enclose.md)
- [Fillet and Chamfer on sheet corners away from bends](topics/fillet-and-chamfer-on-sheet-corners-away-from-bends.md)
- [Selectable of a whole occurrence](topics/selectable-of-a-whole-occurrence.md)
- [Mirror holds each point once](topics/mirror-holds-each-point-once.md)
- [Export Drawing Pack](topics/export-drawing-pack.md)
- [3D Equation Curve](topics/3d-equation-curve.md)
- [A refused rounding ends the operation at once](topics/a-refused-rounding-ends-the-operation-at-once.md)
- [Reference Geometry curves kept through Detach](topics/reference-geometry-curves-kept-through-detach.md)
- [The release check covers flexible occurrences](topics/the-release-check-covers-flexible-occurrences.md)
- [Drawing center line ends, section letters and Drawing settings](topics/drawing-center-line-ends-section-letters-and-drawing-settings.md)
- [Perpendicular sweeps along paths that run straight at a point](topics/perpendicular-sweeps-along-paths-that-run-straight-at-a-point.md)
- [Bend Order on a Flat Pattern shown in the view](topics/bend-order-on-a-flat-pattern-shown-in-the-view.md)
- [Sheet Walls of Hole and Revolve cuts](topics/sheet-walls-of-hole-and-revolve-cuts.md)
- [Router Edge and router bits](topics/router-edge-and-router-bits.md)
- [Center between two faces, held parallel](topics/center-between-two-faces-held-parallel.md)
- [Contour Flange along chains and loops of edges](topics/contour-flange-along-chains-and-loops-of-edges.md)
- [Local sections of drawing views](topics/local-sections-of-drawing-views.md)
- [Project far from the sketch's origin](topics/project-far-from-the-sketchs-origin.md)
- [Sketch length decimal places](topics/sketch-length-decimal-places.md)
- [Assembly projections and Freeze Projection](topics/assembly-projections-and-freeze-projection.md)
- [Sketch profiles of another component](topics/sketch-profiles-of-another-component.md)
- [Diagonal corners, corner rounds at an arc, sheet corners by where they run](topics/diagonal-corners-corner-rounds-at-an-arc-sheet-corners-by-where-they-run.md)
- [Project far from the origin: the application's matching and the shared paths](topics/project-far-from-the-origin-the-applications-matching-and-the-shared-paths.md)
- [Center held parallel: shared turns and ambiguous pairs](topics/center-held-parallel-shared-turns-and-ambiguous-pairs.md)
- [A mount frame of a one-component link that comes back whole](topics/a-mount-frame-of-a-one-component-link-that-comes-back-whole.md)
- [Face Bend Edges: partial-width bends and several bends in one feature](topics/face-bend-edges-partial-width-bends-and-several-bends-in-one-feature.md)
- [Surface extrusions of curves as drawn](topics/surface-extrusions-of-curves-as-drawn.md)
- [Drawing picks: hidden and tangent lines only where the view draws them](topics/drawing-picks-hidden-and-tangent-lines-only-where-the-view-draws-them.md)
- [Draft: free-form rims, roundings across the drafted seam, a notch in a rounding's way](topics/draft-free-form-rims-roundings-across-the-drafted-seam-a-notch-in-a-roundings-way.md)
- [Network curves of single edges](topics/network-curves-of-single-edges.md)
- [Chamfer and Draft refusals that say what stopped them](topics/chamfer-and-draft-refusals-that-say-what-stopped-them.md)
- [Corner Seam over bends and Rip at a picked point](topics/corner-seam-over-bends-and-rip-at-a-picked-point.md)
- [A self-crossing 3D Equation Curve refused as a path or a rail](topics/a-self-crossing-3d-equation-curve-refused-as-a-path-or-a-rail.md)
- [Path features far from the origin](topics/path-features-far-from-the-origin.md)
- [Lips at Diagonal corners, a bend relief beside a whole edge's end, an import's blocker in the Flat Pattern](topics/lips-at-diagonal-corners-a-bend-relief-beside-a-whole-edges-end-an-imports-blocker-in-the-flat-pattern.md)
- [A board's outline sketch on its plane](topics/a-boards-outline-sketch-on-its-plane.md)
- [A board's packages as their own features](topics/a-boards-packages-as-their-own-features.md)
- [Face Bend Edges: a partial-width bend that starts at the sheet's edge](topics/face-bend-edges-a-partial-width-bend-that-starts-at-the-sheets-edge.md)
- [An ordinate's placing preview](topics/an-ordinates-placing-preview.md)
- [Assembly projections: vertices, names by geometry, cycles through other designs](topics/assembly-projections-vertices-names-by-geometry-cycles-through-other-designs.md)
- [The features that insert, move or join picks](topics/the-features-that-insert-move-or-join-picks.md)
- [A 3D Equation Curve through a Move or a projection, and a Pipe wider than its near pass](topics/a-3d-equation-curve-through-a-move-or-a-projection-and-a-pipe-wider-than-its-near-pass.md)
- [A query's answer from mitcad-cli run](topics/a-querys-answer-from-mitcad-cli-run.md)
- [Router Edge milling](topics/router-edge-milling.md)
- [Curve loops, sketch chains and the Intersection Curve far from the origin](topics/curve-loops-sketch-chains-and-the-intersection-curve-far-from-the-origin.md)
- [Bill of Materials editing](topics/bill-of-materials-editing.md)
- [Local section boundaries](topics/local-section-boundaries.md)
- [Unfold and Refold of a curved sheet panel](topics/unfold-and-refold-of-a-curved-sheet-panel.md)
- [The near pass along a part of the path, and a Sweep's profile](topics/the-near-pass-along-a-part-of-the-path-and-a-sweeps-profile.md)
- [Designs without bodies linked for their sketches and construction geometry](topics/designs-without-bodies-linked-for-their-sketches-and-construction-geometry.md)
- [A saved conversation kept outside the project](topics/a-saved-conversation-kept-outside-the-project.md)
- [Design presets of new and closed designs](topics/design-presets-of-new-and-closed-designs.md)
- [A saved conversation kept outside the project: MitCad Cloud and a restore](topics/a-saved-conversation-kept-outside-the-project-mitcad-cloud-and-a-restore.md)
- [Linked sketched local-section boundaries](topics/linked-sketched-local-section-boundaries.md)
- [Construction planes moved into a component placed differently](topics/construction-planes-moved-into-a-component-placed-differently.md)
- [Saving an assembly as a single body](topics/saving-an-assembly-as-a-single-body.md)
- [Square notches rounded with a variable radius on cylinders and hollowed bodies](topics/square-notches-rounded-with-a-variable-radius-on-cylinders-and-hollowed-bodies.md)
- [Router Edge's round inside corners, profiles drawn in a sketch and library bits](topics/router-edges-round-inside-corners-profiles-drawn-in-a-sketch-and-library-bits.md)
- [A cabinet's drawers](topics/a-cabinets-drawers.md)
- [Panel joints' volumes on the geometry kernel](topics/panel-joints-volumes-on-the-geometry-kernel.md)
- [Curvature comb: 3D sketch curves, tightest bends, a radius limit and a reading](topics/curvature-comb-3d-sketch-curves-tightest-bends-a-radius-limit-and-a-reading.md)
- [Drawing picks: a round face only where the view draws it](topics/drawing-picks-a-round-face-only-where-the-view-draws-it.md)
- [One sketch dimension label per offset distance](topics/one-sketch-dimension-label-per-offset-distance.md)
- [Sketches kept shown for construction features](topics/sketches-kept-shown-for-construction-features.md)
- [Geometry links between components in the timeline](topics/geometry-links-between-components-in-the-timeline.md)
- [BUILD: a connector's fasteners in its holes](topics/build-a-connectors-fasteners-in-its-holes.md)
- [Rough sizes and costs in the cut list](topics/rough-sizes-and-costs-in-the-cut-list.md)
- [A drawing dimension's text on several lines](topics/a-drawing-dimensions-text-on-several-lines.md)
- [Missing balloons of a parts list](topics/missing-balloons-of-a-parts-list.md)
- [Out-of-date views](topics/out-of-date-views.md)
- [An assembly's datums and patterns of components](topics/an-assemblys-datums-and-patterns-of-components.md)
- [Sketch profiles of other components through copies, moves, saves and replacements](topics/sketch-profiles-of-other-components-through-copies-moves-saves-and-replacements.md)
- [Renumbering a drawing's sheets](topics/renumbering-a-drawings-sheets.md)
- [Duplicating drawing sheets and copying sheet items](topics/duplicating-drawing-sheets-and-copying-sheet-items.md)
- [Drawing views oriented in their component, and linked drawing views](topics/drawing-views-oriented-in-their-component-and-linked-drawing-views.md)
- [A sketch shown again hides with its next consumer](topics/a-sketch-shown-again-hides-with-its-next-consumer.md)
- [A moved hole of a linked design followed](topics/a-moved-hole-of-a-linked-design-followed.md)
- [A new linked subassembly starts Flexible](topics/a-new-linked-subassembly-starts-flexible.md)
- [Joints keep a pattern's copies in line](topics/joints-keep-a-patterns-copies-in-line.md)
- [Copies' looks and body names of a linked design](topics/copies-looks-and-body-names-of-a-linked-design.md)
- [Assembly Pose](topics/assembly-pose.md)
- [New-design sketch display: lengths and angles](topics/new-design-sketch-display-lengths-and-angles.md)
- [Convert to Curve](topics/convert-to-curve.md)
- [Constraints and dimensions on Fit Point Spline handles](topics/constraints-and-dimensions-on-fit-point-spline-handles.md)
- [A connector's side and slot: Flip and Slot](topics/a-connectors-side-and-slot-flip-and-slot.md)
- [Draft about a sloped plane: sides extruded off the pull direction](topics/draft-about-a-sloped-plane-sides-extruded-off-the-pull-direction.md)
- [A mirror's images round only the edges they have by name](topics/a-mirrors-images-round-only-the-edges-they-have-by-name.md)
- [The sketch's component in the profiles query](topics/the-sketchs-component-in-the-profiles-query.md)
- [Adaptive Clearing's Both Ways and the Ramp settings](topics/adaptive-clearings-both-ways-and-the-ramp-settings.md)
- [Drags of an occurrence whose sketch lies on another component](topics/drags-of-an-occurrence-whose-sketch-lies-on-another-component.md)
- [Linked faces followed by their names in the design, Update Link's preview and Re-attach](topics/linked-faces-followed-by-their-names-in-the-design-update-links-preview-and-re-attach.md)
- [Folder eyes of copied components and of imported designs](topics/folder-eyes-of-copied-components-and-of-imported-designs.md)
- [The natural law of a variable fillet](topics/the-natural-law-of-a-variable-fillet.md)
- [Wood grain in the view and edge banding](topics/wood-grain-in-the-view-and-edge-banding.md)
- [Guided copies and size increments of sketch rectangular patterns](topics/guided-copies-and-size-increments-of-sketch-rectangular-patterns.md)
- [An edge gone because its faces no longer meet](topics/an-edge-gone-because-its-faces-no-longer-meet.md)
- [Nest Parts](topics/nest-parts.md)
- [Thin Extrude of a body face or body edges](topics/thin-extrude-of-a-body-face-or-body-edges.md)
- [Curves on faces, offset curves and plane sections](topics/curves-on-faces-offset-curves-and-plane-sections.md)
- [Plane Along Path's path limits in its preview](topics/plane-along-paths-path-limits-in-its-preview.md)
- [Measure's live readout: boundary length and the click](topics/measures-live-readout-boundary-length-and-the-click.md)
- [Positions of an assembly](topics/positions-of-an-assembly.md)
- [Extend: a setback and To Object](topics/extend-a-setback-and-to-object.md)
- [Convex and concave dressups meeting in a sharp corner of a face](topics/convex-and-concave-dressups-meeting-in-a-sharp-corner-of-a-face.md)
- [A sketch's curves in an IGES file](topics/a-sketchs-curves-in-an-iges-file.md)
- [Simulate's moves and readouts in `cam_toolpaths`](topics/simulates-moves-and-readouts-in-cam_toolpaths.md)
- [Editing comments and replies](topics/editing-comments-and-replies.md)
- [The items of linked documents in the import report](topics/the-items-of-linked-documents-in-the-import-report.md)
- [Casework's hinges and drawer slides](topics/caseworks-hinges-and-drawer-slides.md)
- [Shop drawings of the wooden parts](topics/shop-drawings-of-the-wooden-parts.md)
- [Shell of a body whose last changes are modelled threads](topics/shell-of-a-body-whose-last-changes-are-modelled-threads.md)
- [The body colours of STEP, IGES and OBJ exports](topics/the-body-colours-of-step-iges-and-obj-exports.md)
- [A side-on radius's or diameter's value dragged along its line](topics/a-side-on-radiuss-or-diameters-value-dragged-along-its-line.md)
- [A draft past a feature edge along the drafted face's seam](topics/a-draft-past-a-feature-edge-along-the-drafted-faces-seam.md)
- [Thin nuts and insertion slots to a face](topics/thin-nuts-and-insertion-slots-to-a-face.md)
- [Pocket Insert](topics/pocket-insert.md)
- [Undefined curvature in the curvature comb](topics/undefined-curvature-in-the-curvature-comb.md)
- [Discard History](topics/discard-history.md)
- [Joins and cuts across the seam of a face of revolution](topics/joins-and-cuts-across-the-seam-of-a-face-of-revolution.md)
- [Nest Parts: Router Edge milling on each copy, linked parts](topics/nest-parts-router-edge-milling-on-each-copy-linked-parts.md)
- [Exact profile measures](topics/exact-profile-measures.md)
- [A flange's sizes in the view](topics/a-flanges-sizes-in-the-view.md)
- [Thicken hides its surfaces](topics/thicken-hides-its-surfaces.md)
- [Shell whose wall follows a modelled thread](topics/shell-whose-wall-follows-a-modelled-thread.md)
- [Pieces of one edge beside a partial flange](topics/pieces-of-one-edge-beside-a-partial-flange.md)
- [Constraint rows a later Move moves off](topics/constraint-rows-a-later-move-moves-off.md)
- [The warning of a cut saved before Sheet Walls](topics/the-warning-of-a-cut-saved-before-sheet-walls.md)
- [The same design, the same STEP file](topics/the-same-design-the-same-step-file.md)
- [The causes of a package's partial items in plain words](topics/the-causes-of-a-packages-partial-items-in-plain-words.md)
- [Reported designs of four sheet, sketch and pattern fixes](topics/reported-designs-of-four-sheet-sketch-and-pattern-fixes.md)
- [Fillet and Chamfer on a sheet rim ending at a bend line](topics/fillet-and-chamfer-on-a-sheet-rim-ending-at-a-bend-line.md)
- [A draft past a hole beside a spline side's closing point](topics/a-draft-past-a-hole-beside-a-spline-sides-closing-point.md)
- [Positions with flexible occurrences](topics/positions-with-flexible-occurrences.md)
- [Narrow-face and cusp refusals of Fillet in its own words](topics/narrow-face-and-cusp-refusals-of-fillet-in-its-own-words.md)
- [A chamfer without a tangent chain ending at its edges beside a rounded rim](topics/a-chamfer-without-a-tangent-chain-ending-at-its-edges-beside-a-rounded-rim.md)
- [A cancel stops the wedge's second fillet wherever it is](topics/a-cancel-stops-the-wedges-second-fillet-wherever-it-is.md)
- [Delete face closed over by the faces around](topics/delete-face-closed-over-by-the-faces-around.md)
- [Surface Loft rails along open sections](topics/surface-loft-rails-along-open-sections.md)
- [Printable Circle](topics/printable-circle.md)
- [Several features in one preview](topics/several-features-in-one-preview.md)
- [A variable fillet that tapers to zero at its ends](topics/a-variable-fillet-that-tapers-to-zero-at-its-ends.md)
- [Projection Link of projected geometry, and what a projection reused](topics/projection-link-of-projected-geometry-and-what-a-projection-reused.md)
- [Copied features keep their names](topics/copied-features-keep-their-names.md)
- [Skeletons with bodies linked whole: names, ids, sketches](topics/skeletons-with-bodies-linked-whole-names-ids-sketches.md)
- [Offset across a Coincident at a projected end](topics/offset-across-a-coincident-at-a-projected-end.md)
- [Split Body's pieces by the sides of its plane](topics/split-bodys-pieces-by-the-sides-of-its-plane.md)
- [Offset Face lowering a face between walls](topics/offset-face-lowering-a-face-between-walls.md)
- [A variable fillet's zero end without a start vertex](topics/a-variable-fillets-zero-end-without-a-start-vertex.md)
- [Formed bends with trimmed ends and return folds](topics/formed-bends-with-trimmed-ends-and-return-folds.md)
- [Combine Join without lines across flat faces](topics/combine-join-without-lines-across-flat-faces.md)
- [Offset's refusal at an inactive Coincident](topics/offsets-refusal-at-an-inactive-coincident.md)
- [Heat-set insert holes and Hole presets](topics/heat-set-insert-holes-and-hole-presets.md)
- [Composite Curve](topics/composite-curve.md)
- [Perpendicular to a spline](topics/perpendicular-to-a-spline.md)
- [An open fillet or chamfer refused as the cusp where its dressups meet](topics/an-open-fillet-or-chamfer-refused-as-the-cusp-where-its-dressups-meet.md)
- [Edge break symbols on drawing views](topics/edge-break-symbols-on-drawing-views.md)
- [A chamfer past a notch's short side to the bevel of the notch's back](topics/a-chamfer-past-a-notchs-short-side-to-the-bevel-of-the-notchs-back.md)
- [An as-built slider along a picked line](topics/an-as-built-slider-along-a-picked-line.md)
- [Circles tangent to derived offsets](topics/circles-tangent-to-derived-offsets.md)
- [One side where a flange's relief continues the outline](topics/one-side-where-a-flanges-relief-continues-the-outline.md)
- [A plain link that starts to bring a skeleton's sketches](topics/a-plain-link-that-starts-to-bring-a-skeletons-sketches.md)
- [Names by formulas](topics/names-by-formulas.md)
- [The places of Offset's chain refusal](topics/the-places-of-offsets-chain-refusal.md)
- [A local section's depth picked on a view across it](topics/a-local-sections-depth-picked-on-a-view-across-it.md)
- [Plane Along Path's Distance handle](topics/plane-along-paths-distance-handle.md)
- [Formed bends with holes inside them and ends off square](topics/formed-bends-with-holes-inside-them-and-ends-off-square.md)
- [Symmetry Check](topics/symmetry-check.md)
- [An as-built slider's line is straight](topics/an-as-built-sliders-line-is-straight.md)
- [Pasting drawing items into another drawing or design](topics/pasting-drawing-items-into-another-drawing-or-design.md)
- [Shell: a wall that is the body down to an opening](topics/shell-a-wall-that-is-the-body-down-to-an-opening.md)
- [Offset's Maintain Source Construction Mode](topics/offsets-maintain-source-construction-mode.md)
- [Tangent distance from a line that cuts the circle](topics/tangent-distance-from-a-line-that-cuts-the-circle.md)
- [Setback distances per corner of a Fillet and a Chamfer](topics/setback-distances-per-corner-of-a-fillet-and-a-chamfer.md)
- [A chamfer whose bevel consumes a short edge between converging edges](topics/a-chamfer-whose-bevel-consumes-a-short-edge-between-converging-edges.md)
- [A rounding past a wall that closes onto a corner rounding](topics/a-rounding-past-a-wall-that-closes-onto-a-corner-rounding.md)
- [`keep_source` for a pick of the assembly edited in place](topics/keep_source-for-a-pick-of-the-assembly-edited-in-place.md)
- [Import Template…: a drawing template read from a file](topics/import-template-a-drawing-template-read-from-a-file.md)
- [A rounding's end on smoothly joined swept faces](topics/a-roundings-end-on-smoothly-joined-swept-faces.md)
- [A sketch's own warnings in the sketch query](topics/a-sketchs-own-warnings-in-the-sketch-query.md)
- [Perpendicular to a spline at the picked place](topics/perpendicular-to-a-spline-at-the-picked-place.md)
- [A rounding rolled over a rounded foot in its band](topics/a-rounding-rolled-over-a-rounded-foot-in-its-band.md)
- [A rounding over ribs that run on into the body](topics/a-rounding-over-ribs-that-run-on-into-the-body.md)
- [A full circle keeps its cap past the radius](topics/a-full-circle-keeps-its-cap-past-the-radius.md)
- [Point at the Average of Points](topics/point-at-the-average-of-points.md)
- [Sketch Chamfer at several corners at once](topics/sketch-chamfer-at-several-corners-at-once.md)
- [Old plain links and chosen parts linked whole again take a skeleton's sketches](topics/old-plain-links-and-chosen-parts-linked-whole-again-take-a-skeletons-sketches.md)
- [Offset and angled sections, section lines drawn again, arrows moved](topics/offset-and-angled-sections-section-lines-drawn-again-arrows-moved.md)
- [A chamfer whose consumed short edge lies beside a bevel starting off the face](topics/a-chamfer-whose-consumed-short-edge-lies-beside-a-bevel-starting-off-the-face.md)
- [Split for the print bed at a plane](topics/split-for-the-print-bed-at-a-plane.md)
- [G2 fillet cross-section of two quartic spans](topics/g2-fillet-cross-section-of-two-quartic-spans.md)
- [Fillet and Chamfer of a curved edge ending on a lower rim](topics/fillet-and-chamfer-of-a-curved-edge-ending-on-a-lower-rim.md)
- [A curve touching another tangentially at a shared end](topics/a-curve-touching-another-tangentially-at-a-shared-end.md)
- [A chamfer whose consumed short edge's bevel meets a neighbour's only outside the face](topics/a-chamfer-whose-consumed-short-edges-bevel-meets-a-neighbours-only-outside-the-face.md)
- [Print Regions](topics/print-regions.md)
- [Extrude's Taper Edges](topics/extrudes-taper-edges.md)
- [Systems on mount frames and grid boards edge to edge](topics/systems-on-mount-frames-and-grid-boards-edge-to-edge.md)
- [Construction points offset from a face and at coordinates](topics/construction-points-offset-from-a-face-and-at-coordinates.md)
- [Shell: a rounding that closes up, and creases split on surfaces only](topics/shell-a-rounding-that-closes-up-and-creases-split-on-surfaces-only.md)
- [Strips beside a torus through its axis stay](topics/strips-beside-a-torus-through-its-axis-stay.md)
- [Offset's Constrain to Source and Geometry Type](topics/offsets-constrain-to-source-and-geometry-type.md)
- [Clone Body](topics/clone-body.md)
- [Plane Lying Along Path and Plane Normal to Line](topics/plane-lying-along-path-and-plane-normal-to-line.md)
- [Cross-sections beside section views](topics/cross-sections-beside-section-views.md)
- [Shell of threaded bodies: the stress shapes, undercuts and long threads](topics/shell-of-threaded-bodies-the-stress-shapes-undercuts-and-long-threads.md)
- [The `.sc` import's offset outlines](topics/the-sc-imports-offset-outlines.md)
- [Chamfer's vertex form](topics/chamfers-vertex-form.md)
- [Sketch Rectangular Pattern's Distance Type](topics/sketch-rectangular-patterns-distance-type.md)
- [Taper Edges of Thin Extrude and with a profile offset](topics/taper-edges-of-thin-extrude-and-with-a-profile-offset.md)
- [The holder of a joint's picks in a linked design](topics/the-holder-of-a-joints-picks-in-a-linked-design.md)
- [Hangul and other full-width text in drawing files](topics/hangul-and-other-full-width-text-in-drawing-files.md)
- [Later solves leave rows moved off where the Move put them](topics/later-solves-leave-rows-moved-off-where-the-move-put-them.md)
- [Cross-sections along offset and angled lines, revolved ones narrow](topics/cross-sections-along-offset-and-angled-lines-revolved-ones-narrow.md)
- [Rigid groups on the parts of Flexible placements](topics/rigid-groups-on-the-parts-of-flexible-placements.md)
- [Rigid groups across levels](topics/rigid-groups-across-levels.md)
- [Cuts that keep a solid inside the tool, and thin walls along it](topics/cuts-that-keep-a-solid-inside-the-tool-and-thin-walls-along-it.md)
- [Shell whose wall follows a thread over a part of its face](topics/shell-whose-wall-follows-a-thread-over-a-part-of-its-face.md)
- [Profile offset of a body face's extrusion](topics/profile-offset-of-a-body-faces-extrusion.md)
- [Vertex chamfers among a pattern's features](topics/vertex-chamfers-among-a-patterns-features.md)
- [Displacement maps and sets without a base colour image](topics/displacement-maps-and-sets-without-a-base-colour-image.md)
- [A chamfer ending where the face beside its edge narrows to nothing](topics/a-chamfer-ending-where-the-face-beside-its-edge-narrows-to-nothing.md)
- [Sketch Chamfer and Fillet keep midpoints and equal lengths](topics/sketch-chamfer-and-fillet-keep-midpoints-and-equal-lengths.md)
- [Blend Curve from open edges of surface bodies](topics/blend-curve-from-open-edges-of-surface-bodies.md)
- [Copy and Paste of bodies between designs](topics/copy-and-paste-of-bodies-between-designs.md)
- [Formed sheets with closed corners, hardware and countersinks](topics/formed-sheets-with-closed-corners-hardware-and-countersinks.md)
- [Joint drags that follow the pointer](topics/joint-drags-that-follow-the-pointer.md)
- [Rigid groups across levels act as one](topics/rigid-groups-across-levels-act-as-one.md)
- [A network of arcs and straight lines](topics/a-network-of-arcs-and-straight-lines.md)
- [Convert to Curve's options](topics/convert-to-curves-options.md)
- [Patterns of surface features: a surface body per copy](topics/patterns-of-surface-features-a-surface-body-per-copy.md)
- [A cross hole's cut lines and round face on drawings](topics/a-cross-holes-cut-lines-and-round-face-on-drawings.md)
- [Dimension arrows inside or outside](topics/dimension-arrows-inside-or-outside.md)
- [A drawing's Decimal Separator](topics/a-drawings-decimal-separator.md)
- [Where an edge extension's lines cross, as a dimension's point](topics/where-an-edge-extensions-lines-cross-as-a-dimensions-point.md)
- [Replace Component with a STEP, IGES or board file](topics/replace-component-with-a-step-iges-or-board-file.md)
- [Setback Corners refused by the geometry with nothing changed](topics/setback-corners-refused-by-the-geometry-with-nothing-changed.md)
- [Network curves of curve features](topics/network-curves-of-curve-features.md)
- [Dragging an ellipse's rim](topics/dragging-an-ellipses-rim.md)
- [Library textures: CC0 texture sets fetched for library looks](topics/library-textures-cc0-texture-sets-fetched-for-library-looks.md)
- [Hidden edges in isometric views](topics/hidden-edges-in-isometric-views.md)
- [Points as a sweep's profiles](topics/points-as-a-sweeps-profiles.md)
- [A text font with Hangul in DXF and DWG files](topics/a-text-font-with-hangul-in-dxf-and-dwg-files.md)
- [Surface finish symbols on an edge's extension line, square to their edge and on the sheet](topics/surface-finish-symbols-on-an-edges-extension-line-square-to-their-edge-and-on-the-sheet.md)
- [A symbol's arrow on the outline clicked](topics/a-symbols-arrow-on-the-outline-clicked.md)
- [Components inside a replaced board or design](topics/components-inside-a-replaced-board-or-design.md)
- [A chamfer of one of two tangent edges along a vanishing face](topics/a-chamfer-of-one-of-two-tangent-edges-along-a-vanishing-face.md)
- [Patterns of a surface loft with the real kernel](topics/patterns-of-a-surface-loft-with-the-real-kernel.md)
- [Project and Blend Curve take open edges of surface bodies](topics/project-and-blend-curve-take-open-edges-of-surface-bodies.md)
- [Curve on Face: held ends](topics/curve-on-face-held-ends.md)
- [Tear bend relief, and Contour Flange's sizes in the view](topics/tear-bend-relief-and-contour-flanges-sizes-in-the-view.md)
- [Tears on the cut sheet and in Flat Pattern views](topics/tears-on-the-cut-sheet-and-in-flat-pattern-views.md)
- [A flange on edges that do not meet](topics/a-flange-on-edges-that-do-not-meet.md)
- [2D Chamfer along a sloped edge chain](topics/2d-chamfer-along-a-sloped-edge-chain.md)
- [Point at Body Center of Mass](topics/point-at-body-center-of-mass.md)
- [Fillet and Chamfer of the arc between stacked offset cylinders at every size](topics/fillet-and-chamfer-of-the-arc-between-stacked-offset-cylinders-at-every-size.md)
- [Profile offset whose grown hole reaches the outline](topics/profile-offset-whose-grown-hole-reaches-the-outline.md)
- [Picks and drawings on components inside a replaced board or design](topics/picks-and-drawings-on-components-inside-a-replaced-board-or-design.md)
- [Measure: a planar face's Outer and Inner boundary lengths](topics/measure-a-planar-faces-outer-and-inner-boundary-lengths.md)
- [Export Face as DXF of cylindrical and conical faces](topics/export-face-as-dxf-of-cylindrical-and-conical-faces.md)
- [Curve Through Points](topics/curve-through-points.md)
- [Curve on Face: ends at other components' curves](topics/curve-on-face-ends-at-other-components-curves.md)
- [Fused nuts' mounting holes and the example panel](topics/fused-nuts-mounting-holes-and-the-example-panel.md)
- [A loop over the edges of several bodies](topics/a-loop-over-the-edges-of-several-bodies.md)
- [A small chamfer along edges that are not smooth enough](topics/a-small-chamfer-along-edges-that-are-not-smooth-enough.md)
- [A Join names the bodies its union lost](topics/a-join-names-the-bodies-its-union-lost.md)
- [Patch and the corner patches keep their tangency at sharp turns](topics/patch-and-the-corner-patches-keep-their-tangency-at-sharp-turns.md)
- [Center marks and centerlines in dashes fitted to their length](topics/center-marks-and-centerlines-in-dashes-fitted-to-their-length.md)
- [Shell of a notched prism with a side of extrusion; a wall closed over an opening refused](topics/shell-of-a-notched-prism-with-a-side-of-extrusion-a-wall-closed-over-an-opening-refused.md)
- [A new constraint moves the side its earlier constraints let move](topics/a-new-constraint-moves-the-side-its-earlier-constraints-let-move.md)
- [Lines of linked designs read again in an edit](topics/lines-of-linked-designs-read-again-in-an-edit.md)
- [A design without components linked in a row says its row](topics/a-design-without-components-linked-in-a-row-says-its-row.md)
- [Delete face of a wall of a closed channel](topics/delete-face-of-a-wall-of-a-closed-channel.md)
- [Snap to Grid on a drawing's sheets](topics/snap-to-grid-on-a-drawings-sheets.md)
- [Save targets with a shared source: tests and a bound parameter in Save Component as Design](topics/save-targets-with-a-shared-source-tests-and-a-bound-parameter-in-save-component-as-design.md)
- [A projection's own point stays](topics/a-projections-own-point-stays.md)
- [A design without components linked in a row keeps its sketches](topics/a-design-without-components-linked-in-a-row-keeps-its-sketches.md)
- [Snap to Grid: a new linear dimension's text on its view's grid](topics/snap-to-grid-a-new-linear-dimensions-text-on-its-views-grid.md)
- [Shell of a sweep past a tight arc's axis](topics/shell-of-a-sweep-past-a-tight-arcs-axis.md)
- [A rounding whose contact leaves its wall before the end is cut by the bottom](topics/a-rounding-whose-contact-leaves-its-wall-before-the-end-is-cut-by-the-bottom.md)
- [A fillet carried on past its ends along the face it runs along](topics/a-fillet-carried-on-past-its-ends-along-the-face-it-runs-along.md)
- [CAM: Feed Height (LK4a)](topics/cam-feed-height-lk4a.md)
- [Tangent Near and Tangent Far from a straight edge on drawing views](topics/tangent-near-and-tangent-far-from-a-straight-edge-on-drawing-views.md)
- [A 3D sketch's loop in a plane of its own](topics/a-3d-sketchs-loop-in-a-plane-of-its-own.md)
- [Trim and Extend keep a mirror's copy](topics/trim-and-extend-keep-a-mirrors-copy.md)
- [A primitive on a face of another component's body](topics/a-primitive-on-a-face-of-another-components-body.md)
- [Surface Loft to a point from curves or edges; sketches on general cones and cylinders](topics/surface-loft-to-a-point-from-curves-or-edges-sketches-on-general-cones-and-cylinders.md)
- [A joint's X Offset and Y Offset](topics/a-joints-x-offset-and-y-offset.md)
- [Shell of a dome poking out through a slanted side](topics/shell-of-a-dome-poking-out-through-a-slanted-side.md)
- [.sldprt and .sldasm import](topics/sldprt-and-sldasm-import.md)
- [.sldprt feature history](topics/sldprt-feature-history.md)
- [.sldasm mates as joints](topics/sldasm-mates-as-joints.md)
- [A circular pattern's copies of features join their body](topics/a-circular-patterns-copies-of-features-join-their-body.md)
- [A rounding rolled on past convex edges at the chain's end](topics/a-rounding-rolled-on-past-convex-edges-at-the-chains-end.md)
- [Points inside and boundary distances on bodies with display meshes](topics/points-inside-and-boundary-distances-on-bodies-with-display-meshes.md)
- [Center between faces across each other](topics/center-between-faces-across-each-other.md)
- [Shell of a prism with a side of extrusion notched through its whole height](topics/shell-of-a-prism-with-a-side-of-extrusion-notched-through-its-whole-height.md)
- [The ends of center marks and centerlines as a dimension's points](topics/the-ends-of-center-marks-and-centerlines-as-a-dimensions-points.md)
- [A fillet's cut in a section through its axis](topics/a-fillets-cut-in-a-section-through-its-axis.md)
- [Rivet nuts: library parts and the Hole's Rivet Nut](topics/rivet-nuts-library-parts-and-the-holes-rivet-nut.md)
- [A design opened with its links as saved, and each step's answer of a script](topics/a-design-opened-with-its-links-as-saved-and-each-steps-answer-of-a-script.md)
- [Profile offsets of small circles and crashes inside the offset](topics/profile-offsets-of-small-circles-and-crashes-inside-the-offset.md)
- [Whole bodies of other components in an automatic cut scope](topics/whole-bodies-of-other-components-in-an-automatic-cut-scope.md)
- [Arrows that slide on a view from an angle](topics/arrows-that-slide-on-a-view-from-an-angle.md)
- [CAM: a post of your own without a first move up, the first tool at its length offset's height](topics/cam-a-post-of-your-own-without-a-first-move-up-the-first-tool-at-its-length-offsets-height.md)
- [Trim Walls to Bend corners; the `.f3d` round, tear and unmitred flange corners](topics/trim-walls-to-bend-corners-the-f3d-round-tear-and-unmitred-flange-corners.md)
- [Auto on the two outlines of a round face: its diameter](topics/auto-on-the-two-outlines-of-a-round-face-its-diameter.md)
- [Tapers, Emboss offsets and decals on general cones and cylinders](topics/tapers-emboss-offsets-and-decals-on-general-cones-and-cylinders.md)
- [Sketch text numbers as parameters](topics/sketch-text-numbers-as-parameters.md)
- [Blend Curve from the ends of curve features](topics/blend-curve-from-the-ends-of-curve-features.md)
- [A drawing's View Label Height](topics/a-drawings-view-label-height.md)
- [The appearances query with ids](topics/the-appearances-query-with-ids.md)
- [A rounding along an edge 0.00001 long](topics/a-rounding-along-an-edge-000001-long.md)
- [A pose changes no shape](topics/a-pose-changes-no-shape.md)
- [The rows of chosen parts read once](topics/the-rows-of-chosen-parts-read-once.md)
- [A new set moves only the parts on its own rows](topics/a-new-set-moves-only-the-parts-on-its-own-rows.md)
- [Curve on Face's held ends in the preview](topics/curve-on-faces-held-ends-in-the-preview.md)
- [Edges a detail view's circle cuts](topics/edges-a-detail-views-circle-cuts.md)
- [QR code module size and corner as parameters](topics/qr-code-module-size-and-corner-as-parameters.md)
- [Mount Component](topics/mount-component.md)
- [A whole sketch text as one profile](topics/a-whole-sketch-text-as-one-profile.md)
- [Mesh and CAD files over MCP](topics/mesh-and-cad-files-over-mcp.md)
- [A drawing angle's arc run on to its value](topics/a-drawing-angles-arc-run-on-to-its-value.md)
- [Surface Loft's Reverse Edge Pairing and Tangent to Face](topics/surface-lofts-reverse-edge-pairing-and-tangent-to-face.md)
- [Shell of a body kept inside a ball](topics/shell-of-a-body-kept-inside-a-ball.md)
- [Mount Component: Rivet nut holes](topics/mount-component-rivet-nut-holes.md)
- [A fillet ending where an earlier rounding rolled on past its end](topics/a-fillet-ending-where-an-earlier-rounding-rolled-on-past-its-end.md)
- [Offset Face past the edge of a narrowing face beside it](topics/offset-face-past-the-edge-of-a-narrowing-face-beside-it.md)
- [Shell with a closed void of a flat plate notched on its top's edge](topics/shell-with-a-closed-void-of-a-flat-plate-notched-on-its-tops-edge.md)
- [Shell of a cylinder with a notch and a cross bore near its side](topics/shell-of-a-cylinder-with-a-notch-and-a-cross-bore-near-its-side.md)
- [Shell: a part whose inside wall does not meet the face it stands on left solid](topics/shell-a-part-whose-inside-wall-does-not-meet-the-face-it-stands-on-left-solid.md)
- [Shell of a body kept inside a ball: its notch, pads and bosses](topics/shell-of-a-body-kept-inside-a-ball-its-notch-pads-and-bosses.md)
- [A bevel across a whole strip above a rim](topics/a-bevel-across-a-whole-strip-above-a-rim.md)
- [Mount Component: slot nut, set edit, Replace set up later](topics/mount-component-slot-nut-set-edit-replace-set-up-later.md)
- [Shell: small parts on a plate bounded by a long spline left solid](topics/shell-small-parts-on-a-plate-bounded-by-a-long-spline-left-solid.md)
- [Patterns of faces that bound no pocket or boss say what to use](topics/patterns-of-faces-that-bound-no-pocket-or-boss-say-what-to-use.md)
- [A bevel reaching exactly to a rim below a strip](topics/a-bevel-reaching-exactly-to-a-rim-below-a-strip.md)
- [Where a sketch of a component placed several times was made](topics/where-a-sketch-of-a-component-placed-several-times-was-made.md)
- [A Flange beside a Tear-relieved flange keeps the neighbour's bend whole](topics/a-flange-beside-a-tear-relieved-flange-keeps-the-neighbours-bend-whole.md)
- [Replace face carrying its tangent chain](topics/replace-face-carrying-its-tangent-chain.md)
- [Extension Line Gap and extension lines from a marked center](topics/extension-line-gap-and-extension-lines-from-a-marked-center.md)
- [Bend reliefs beside a bend past its Tear slit: relieve-ends, Fold, Bend Edges](topics/bend-reliefs-beside-a-bend-past-its-tear-slit-relieve-ends-fold-bend-edges.md)
- [Draft of an extruded side stored as a B-spline surface](topics/draft-of-an-extruded-side-stored-as-a-b-spline-surface.md)
- [Coincident of a point and a circle, an arc or an ellipse](topics/coincident-of-a-point-and-a-circle-an-arc-or-an-ellipse.md)
- [Joints drawn in the view by their eyes](topics/joints-drawn-in-the-view-by-their-eyes.md)
- [Custom threads with a basis, a designation and a class](topics/custom-threads-with-a-basis-a-designation-and-a-class.md)
- [Rounded Shell of a dome poking out through a slanted side](topics/rounded-shell-of-a-dome-poking-out-through-a-slanted-side.md)
- [A fillet on a side cut along its seam](topics/a-fillet-on-a-side-cut-along-its-seam.md)
- [Shell with a closed void of a notched spline plate drawn symmetric about the notch](topics/shell-with-a-closed-void-of-a-notched-spline-plate-drawn-symmetric-about-the-notch.md)
- [Vertex tolerances as wide as a face of a tiny rounding or bevel](topics/vertex-tolerances-as-wide-as-a-face-of-a-tiny-rounding-or-bevel.md)
- [Shell: a part at a corner whose inside walls have no corner to meet in left solid](topics/shell-a-part-at-a-corner-whose-inside-walls-have-no-corner-to-meet-in-left-solid.md)
- [Shell, Rounded: what the geometry kernel cannot build fails in words](topics/shell-rounded-what-the-geometry-kernel-cannot-build-fails-in-words.md)
- [Formed bends whose ends are not straight, or split by a cut-out](topics/formed-bends-whose-ends-are-not-straight-or-split-by-a-cut-out.md)
- [Rounded Shell outside along a concave edge that reaches the removed face](topics/rounded-shell-outside-along-a-concave-edge-that-reaches-the-removed-face.md)
- [Mount Component: slots, hidden frames, the preview's move](topics/mount-component-slots-hidden-frames-the-previews-move.md)
- [Mount Component: a mount dissolved](topics/mount-component-a-mount-dissolved.md)
- [Thread libraries of one's own](topics/thread-libraries-of-ones-own.md)
- [Shell: slit holes at 1000 mm, a split on a hole's floor, holes near a spline side](topics/shell-slit-holes-at-1000-mm-a-split-on-a-holes-floor-holes-near-a-spline-side.md)
- [Mount Component: patterns, the features of a mount](topics/mount-component-patterns-the-features-of-a-mount.md)
- [A rounding's short edge: the fillet's own, not one point](topics/a-roundings-short-edge-the-fillets-own-not-one-point.md)
- [Extend Splitting Tool lengthens open sketch curves](topics/extend-splitting-tool-lengthens-open-sketch-curves.md)
- [Deleting a derived offset's whole result](topics/deleting-a-derived-offsets-whole-result.md)
- [Shell, Rounded: the wall ends at a round top crossed by a notch's back wall](topics/shell-rounded-the-wall-ends-at-a-round-top-crossed-by-a-notchs-back-wall.md)
- [A modelled thread's run-out ends short of a relief's floor](topics/a-modelled-threads-run-out-ends-short-of-a-reliefs-floor.md)
- [Shell: a part beside a face narrower than a thousandth of a millimetre left solid](topics/shell-a-part-beside-a-face-narrower-than-a-thousandth-of-a-millimetre-left-solid.md)
- [Shell of a body with faces side by side on one plane](topics/shell-of-a-body-with-faces-side-by-side-on-one-plane.md)
- [Defeaturing and Draft of a body stored with every face as B-splines](topics/defeaturing-and-draft-of-a-body-stored-with-every-face-as-b-splines.md)
- [Patterns of faces whose opening runs over two tangent faces](topics/patterns-of-faces-whose-opening-runs-over-two-tangent-faces.md)
- [A row holds as well as its solve has it](topics/a-row-holds-as-well-as-its-solve-has-it.md)
- [An angle's sector](topics/an-angles-sector.md)
- [Shell, Rounded: holes narrower than the wall whose walls cross](topics/shell-rounded-holes-narrower-than-the-wall-whose-walls-cross.md)
- [Title block fields: align, label height, template properties](topics/title-block-fields-align-label-height-template-properties.md)
- [Rounded Shell outside the whole mirrored reported design](topics/rounded-shell-outside-the-whole-mirrored-reported-design.md)
- [Patterns and mirrors of a Patch or a Boundary Surface](topics/patterns-and-mirrors-of-a-patch-or-a-boundary-surface.md)
- [Property values that refer to other values, and linked designs' properties](topics/property-values-that-refer-to-other-values-and-linked-designs-properties.md)
- [Tied edges and where they were](topics/tied-edges-and-where-they-were.md)
- [Shell, Rounded: faces narrower than the wall beside a rounded join](topics/shell-rounded-faces-narrower-than-the-wall-beside-a-rounded-join.md)
- [A thread's lines as a dimension's pick](topics/a-threads-lines-as-a-dimensions-pick.md)
- [Auto Constrain and the tangent handles of fit point splines](topics/auto-constrain-and-the-tangent-handles-of-fit-point-splines.md)
- [A modelled thread's face within micrometres of its crest](topics/a-modelled-threads-face-within-micrometres-of-its-crest.md)
- [Shaded views sent once, and a dragged balloon's preview](topics/shaded-views-sent-once-and-a-dragged-balloons-preview.md)
- [Combine › Cut with a pasted and turned cutter](topics/combine--cut-with-a-pasted-and-turned-cutter.md)
- [A chamfer wider than a rounded corner on its chain](topics/a-chamfer-wider-than-a-rounded-corner-on-its-chain.md)
- [A balloon's drag preview as its drop](topics/a-balloons-drag-preview-as-its-drop.md)
- [A drawing's Paper Units](topics/a-drawings-paper-units.md)
- [Free Move by values](topics/free-move-by-values.md)
- [Point Along Path reports its path limits](topics/point-along-path-reports-its-path-limits.md)
- [A construction plane's or axis's display size with its feature, and Keep Screen Size](topics/a-construction-planes-or-axiss-display-size-with-its-feature-and-keep-screen-size.md)
- [Formed bends and panels split by a window, ends cut at a slant](topics/formed-bends-and-panels-split-by-a-window-ends-cut-at-a-slant.md)
- [A modelled thread cut just beyond its crest meshes closed](topics/a-modelled-thread-cut-just-beyond-its-crest-meshes-closed.md)
- [Where two edges a view draws cross, as a dimension's point](topics/where-two-edges-a-view-draws-cross-as-a-dimensions-point.md)
- [A thread whose face does not fit it, in a drawing view](topics/a-thread-whose-face-does-not-fit-it-in-a-drawing-view.md)
- [Emboss onto several faces, New Body and New Component](topics/emboss-onto-several-faces-new-body-and-new-component.md)
- [Mount Component: the preview of a repeat](topics/mount-component-the-preview-of-a-repeat.md)
- [Tangent of a line and an ellipse](topics/tangent-of-a-line-and-an-ellipse.md)
- [Shaded drawing views without their edges](topics/shaded-drawing-views-without-their-edges.md)
- [Draft of a swept body's ends](topics/draft-of-a-swept-bodys-ends.md)
- [Ends bevelled more than 5 degrees stay refused](topics/ends-bevelled-more-than-5-degrees-stay-refused.md)
- [Curve on Face across several faces](topics/curve-on-face-across-several-faces.md)
- [Sketch dimensions from a line's or an arc's midpoint](topics/sketch-dimensions-from-a-lines-or-an-arcs-midpoint.md)
- [Measured Parameter](topics/measured-parameter.md)
- [Straight sheet cut through all on both sides](topics/straight-sheet-cut-through-all-on-both-sides.md)
- [Measure: a curved face's Outer and Inner boundary lengths](topics/measure-a-curved-faces-outer-and-inner-boundary-lengths.md)
- [Saved explicit cut scopes read what they name](topics/saved-explicit-cut-scopes-read-what-they-name.md)
- [Draft: a pull direction of its own, and fixed edges without a plane](topics/draft-a-pull-direction-of-its-own-and-fixed-edges-without-a-plane.md)
- [Circles, rectangles and quadrant snaps drawn in a drawing](topics/circles-rectangles-and-quadrant-snaps-drawn-in-a-drawing.md)
- [A rim's piece repeated on a copy's other pieces](topics/a-rims-piece-repeated-on-a-copys-other-pieces.md)
- [A Flat Pattern view's Flip](topics/a-flat-pattern-views-flip.md)
- [A drawing table's column widths, alignment, order and headers](topics/a-drawing-tables-column-widths-alignment-order-and-headers.md)
- [Joints that work against each other through a rigid placement](topics/joints-that-work-against-each-other-through-a-rigid-placement.md)
- [Fold lines ending on relief notches](topics/fold-lines-ending-on-relief-notches.md)
- [Project Sketch Again: a whole sketch projected brought up to date](topics/project-sketch-again-a-whole-sketch-projected-brought-up-to-date.md)
- [Files and version history](topics/files-and-version-history.md)
- [Component libraries](topics/component-libraries.md)
- [Configurations: options, rows and rules](topics/configurations-options-rows-and-rules.md)
- [Options of inserted components](topics/options-of-inserted-components.md)
- [Configurations and tables](topics/configurations-and-tables.md)
- [Caches](topics/caches.md)
- [Geometry of other components](topics/geometry-of-other-components.md)
- [Moving features into components](topics/moving-features-into-components.md)
- [Moving an occurrence to another parent](topics/moving-an-occurrence-to-another-parent.md)
- [Autoselect profile groups](topics/autoselect-profile-groups.md)
- [Sheet rules and base Face](topics/sheet-rules-and-base-face.md)
- [Folded sheet features](topics/folded-sheet-features.md)
- [Sheet Unfold, Refold and Flat Pattern](topics/sheet-unfold-refold-and-flat-pattern.md)
- [Sheet-metal command UI and Flat Pattern DXF](topics/sheet-metal-command-ui-and-flat-pattern-dxf.md)
- [Design policy](topics/design-policy.md)
- [Equal spacing in sketches](topics/equal-spacing-in-sketches.md)
- [Body geometry in a sketch's plane](topics/body-geometry-in-a-sketchs-plane.md)
- [Angle dimensions](topics/angle-dimensions.md)
- [Tangent chains](topics/tangent-chains.md)
- [Join tolerance of imported designs](topics/join-tolerance-of-imported-designs.md)
- [Cuts within the join tolerance of imported designs](topics/cuts-within-the-join-tolerance-of-imported-designs.md)
- [Joins that lose volume](topics/joins-that-lose-volume.md)
- [Combine's joins within the join tolerance; the .rvt import's tolerance](topics/combines-joins-within-the-join-tolerance-the-rvt-imports-tolerance.md)
- [Extrude's automatic operation](topics/extrudes-automatic-operation.md)
- [BUILD: profile assemblies](topics/build-profile-assemblies.md)
- [BUILD: timber construction](topics/build-timber-construction.md)
- [Section curves in sketches](topics/section-curves-in-sketches.md)
- [Projecting another sketch's curves and points](topics/projecting-another-sketchs-curves-and-points.md)
- [Failed features in command results](topics/failed-features-in-command-results.md)
- [Errors: message, places and detail](topics/errors-message-places-and-detail.md)
- [Errors](topics/errors.md)
- [Slicer keys in print values](topics/slicer-keys-in-print-values.md)
- [Adding a feature in the middle of the timeline](topics/adding-a-feature-in-the-middle-of-the-timeline.md)
- [Signed point dimensions](topics/signed-point-dimensions.md)
- [The library parts a design uses](topics/the-library-parts-a-design-uses.md)
- [Motion studies and contact sets](topics/motion-studies-and-contact-sets.md)
- [Contour Flange, Convert to Sheet Metal and Perforate](topics/contour-flange-convert-to-sheet-metal-and-perforate.md)
- [Motion links](topics/motion-links.md)
- [Boundary Fill](topics/boundary-fill.md)
- [Convert Mesh](topics/convert-mesh.md)
- [Patch, Stitch and Thicken](topics/patch-stitch-and-thicken.md)
- [Surface modelling](topics/surface-modelling.md)
- [Plastic part features](topics/plastic-part-features.md)
- [Body transfers](topics/body-transfers.md)
- [Drawings](topics/drawings.md)
- [Gears](topics/gears.md)
- [Pulleys](topics/pulleys.md)
- [BUILD: timber frames](topics/build-timber-frames.md)
- [BUILD: choosing and swapping fasteners](topics/build-choosing-and-swapping-fasteners.md)
- [Properties](topics/properties.md)
- [The sketch's axes and origin as entities](topics/the-sketchs-axes-and-origin-as-entities.md)
- [Reorient Design](topics/reorient-design.md)
- [Mount frames](topics/mount-frames.md)
- [Move face](topics/move-face.md)
- [Scale Pattern](topics/scale-pattern.md)
- [Printable bearings](topics/printable-bearings.md)
- [Seats on shafts](topics/seats-on-shafts.md)
- [Printed fit parameters](topics/printed-fit-parameters.md)
- [Print analysis](topics/print-analysis.md)
- [Materials](topics/materials.md)
- [Print settings key map](topics/print-settings-key-map.md)
- [Print profiles](topics/print-profiles.md)
- [Measure in the design](topics/measure-in-the-design.md)
- [Selections by names and as entities](topics/selections-by-names-and-as-entities.md)
- [Bounded face separation](topics/bounded-face-separation.md)
- [Measure with axes](topics/measure-with-axes.md)
- [Placement by picked geometry](topics/placement-by-picked-geometry.md)
- [Measurement objects](topics/measurement-objects.md)
- [Annotations](topics/annotations.md)
- [Parameter limits](topics/parameter-limits.md)
- [Parameters as CSV](topics/parameters-as-csv.md)
- [Text parameters](topics/text-parameters.md)
- [Formula assistance](topics/formula-assistance.md)
- [Purge volumes](topics/purge-volumes.md)
- [Drawings in the design](topics/drawings-in-the-design.md)
- [Annotations on drawing views](topics/annotations-on-drawing-views.md)
- [Tables on drawing views](topics/tables-on-drawing-views.md)
- [Drawing templates and revisions](topics/drawing-templates-and-revisions.md)
- [Drawing defaults, sketches, patterns and turned views](topics/drawing-defaults-sketches-patterns-and-turned-views.md)
- [Inactive constraints and dimensions](topics/inactive-constraints-and-dimensions.md)
- [Print bed faces](topics/print-bed-faces.md)
- [Export by occurrences](topics/export-by-occurrences.md)
- [Print bed face chosen](topics/print-bed-face-chosen.md)
- [Centered, dropped and oriented on the bed](topics/centered-dropped-and-oriented-on-the-bed.md)
- [Copy and paste of sketch geometry](topics/copy-and-paste-of-sketch-geometry.md)
- [Redefine Sketch Plane](topics/redefine-sketch-plane.md)
- [Image references](topics/image-references.md)
- [Bindings: values from expressions](topics/bindings-values-from-expressions.md)
- [Tables](topics/tables.md)
- [Tables as CSV](topics/tables-as-csv.md)
- [Cut sheets](topics/cut-sheets.md)
- [Rounded rectangles and fillets of several corners](topics/rounded-rectangles-and-fillets-of-several-corners.md)
- [Fillets at corners of arcs](topics/fillets-at-corners-of-arcs.md)
- [Annotations' look: text height, Auto colour and placement](topics/annotations-look-text-height-auto-colour-and-placement.md)
- [Clearance holes and recesses by screw size](topics/clearance-holes-and-recesses-by-screw-size.md)
- [Hole callouts and the reference look](topics/hole-callouts-and-the-reference-look.md)
- [Feature inputs](topics/feature-inputs.md)
- [Joins that touch only another component's body](topics/joins-that-touch-only-another-components-body.md)
- [Dogbone](topics/dogbone.md)
- [Mortise and Tenon](topics/mortise-and-tenon.md)
- [Constraints a drawing tool adds automatically](topics/constraints-a-drawing-tool-adds-automatically.md)
- [New designs in other units](topics/new-designs-in-other-units.md)
- [Filling a closed table](topics/filling-a-closed-table.md)
- [A filament's variants per printer and nozzle](topics/a-filaments-variants-per-printer-and-nozzle.md)
- [Notices](topics/notices.md)
- [Material and process notes](topics/material-and-process-notes.md)
- [Export Face as DXF](topics/export-face-as-dxf.md)
- [Bodies that differ from their component](topics/bodies-that-differ-from-their-component.md)
- [A filament's colour is its appearance](topics/a-filaments-colour-is-its-appearance.md)
- [Center of Mass](topics/center-of-mass.md)
- [Design properties](topics/design-properties.md)
- [Comments](topics/comments.md)
- [A CAM section that cannot be read](topics/a-cam-section-that-cannot-be-read.md)
- [Dimension spacing](topics/dimension-spacing.md)
- [Read-only BOM grouping](topics/read-only-bom-grouping.md)
- [A body's own print values from the Make tab](topics/a-bodys-own-print-values-from-the-make-tab.md)
- [Print plates](topics/print-plates.md)
- [How volumes and areas are computed](topics/how-volumes-and-areas-are-computed.md)
- [Material properties](topics/material-properties.md)
- [Auto Fix](topics/auto-fix.md)
- [Envelope](topics/envelope.md)
- [Dimensions chosen by their picks](topics/dimensions-chosen-by-their-picks.md)
- [New designs from an agent: document_new](topics/new-designs-from-an-agent-document_new.md)
- [Unions of many bodies and empty results](topics/unions-of-many-bodies-and-empty-results.md)
- [Near misses in a union of many, and cuts of bodies a micrometre apart](topics/near-misses-in-a-union-of-many-and-cuts-of-bodies-a-micrometre-apart.md)
- [Find Repeated Parts](topics/find-repeated-parts.md)
- [View › Show of the whole design](topics/view--show-of-the-whole-design.md)
- [Ids of deleted features and occurrences after a reload](topics/ids-of-deleted-features-and-occurrences-after-a-reload.md)
- [Corners and centre lines on drawing views](topics/corners-and-centre-lines-on-drawing-views.md)
- [Control cages of imported Form bodies](topics/control-cages-of-imported-form-bodies.md)
- [Forms from imported cages](topics/forms-from-imported-cages.md)
- [Midpoint lines and normal arcs](topics/midpoint-lines-and-normal-arcs.md)
- [The model's items in drawing views](topics/the-models-items-in-drawing-views.md)
- [Intersection Curve](topics/intersection-curve.md)
- [Mirrors and patterns of sheet metal bodies](topics/mirrors-and-patterns-of-sheet-metal-bodies.md)
- [Spacing beyond the brims](topics/spacing-beyond-the-brims.md)
- [Tangent dimensions between circles](topics/tangent-dimensions-between-circles.md)
- [Tangent dimensions to the far side](topics/tangent-dimensions-to-the-far-side.md)
- [The closed loop of a sketch curve](topics/the-closed-loop-of-a-sketch-curve.md)
- [Line styles in drawing views](topics/line-styles-in-drawing-views.md)
- [3D sketches: `spatial_sketch` and `sketch3d`](topics/3d-sketches-spatial_sketch-and-sketch3d.md)
- [Design review](topics/design-review.md)
- [Modeling hints in MCP command results](topics/modeling-hints-in-mcp-command-results.md)
- [Narrow gaps between bodies printed in place](topics/narrow-gaps-between-bodies-printed-in-place.md)
- [Filament changes at print heights](topics/filament-changes-at-print-heights.md)
- [Pick marks as wide as their lines](topics/pick-marks-as-wide-as-their-lines.md)
- [Drawing templates of one's own: sizes, images and the title block](topics/drawing-templates-of-ones-own-sizes-images-and-the-title-block.md)
- [Copy and paste of 3D sketch geometry](topics/copy-and-paste-of-3d-sketch-geometry.md)
- [The key of a sketch's body geometry](topics/the-key-of-a-sketchs-body-geometry.md)
- [A drawn line's own edge, the hovered body and the preview's value](topics/a-drawn-lines-own-edge-the-hovered-body-and-the-previews-value.md)
- [A center pattern's bolt circle and center lines as picks](topics/a-center-patterns-bolt-circle-and-center-lines-as-picks.md)
- [A radius on a fillet seen from the side](topics/a-radius-on-a-fillet-seen-from-the-side.md)
- [The order of a sketch's items](topics/the-order-of-a-sketchs-items.md)
- [The last feature of each body](topics/the-last-feature-of-each-body.md)
- [Flex](topics/flex.md)
- [Gravity](topics/gravity.md)
- [Hanging cables](topics/hanging-cables.md)
- [CAM: setups, operations and machines](topics/cam-setups-operations-and-machines.md)
- [CAM: the holes of a setup's bodies (H1a)](topics/cam-the-holes-of-a-setups-bodies-h1a.md)
- [CAM: Hole Selection on Drill (H1b)](topics/cam-hole-selection-on-drill-h1b.md)
- [CAM: Sort by Tool (PT3)](topics/cam-sort-by-tool-pt3.md)
- [CAM: toolpath patterns (PT1)](topics/cam-toolpath-patterns-pt1.md)
- [CAM: stock simulation](topics/cam-stock-simulation.md)
- [CAM: 3-axis operations](topics/cam-3-axis-operations.md)
- [A parameter's range tried on a copy](topics/a-parameters-range-tried-on-a-copy.md)
- [The work steps of a sketch](topics/the-work-steps-of-a-sketch.md)
- [The eyes of a component's folders](topics/the-eyes-of-a-components-folders.md)
- [Show Dimensions of a sketch](topics/show-dimensions-of-a-sketch.md)
- [Coordinate System](topics/coordinate-system.md)
- [Curve tools: Helix Curve, Intersection Curve of faces and bodies, Surface Helix](topics/curve-tools-helix-curve-intersection-curve-of-faces-and-bodies-surface-helix.md)
- [Form: subdivision surfaces from a control cage: `form` and `form.*`](topics/form-subdivision-surfaces-from-a-control-cage-form-and-form.md)
- [Folders of the Bodies folder](topics/folders-of-the-bodies-folder.md)
- [Convert to Features](topics/convert-to-features.md)
- [Fill Cavity](topics/fill-cavity.md)
- [Press Pull continued: `press_pull` and the `face_run` query](topics/press-pull-continued-press_pull-and-the-face_run-query.md)
- [Line art of the design: model_render's SVG](topics/line-art-of-the-design-model_renders-svg.md)
- [Assembly paths](topics/assembly-paths.md)
- [Import reports: row statuses and the verdict](topics/import-reports-row-statuses-and-the-verdict.md)
- [References between the entries of a command array](topics/references-between-the-entries-of-a-command-array.md)
- [Point coordinates as expressions](topics/point-coordinates-as-expressions.md)
- [Point coordinates as expressions in 3D sketches](topics/point-coordinates-as-expressions-in-3d-sketches.md)
- [Curved outlines and extreme points on drawing views; labels moved](topics/curved-outlines-and-extreme-points-on-drawing-views-labels-moved.md)
- [Bill of Materials kinds and the Sheet Metal list](topics/bill-of-materials-kinds-and-the-sheet-metal-list.md)
- [BOM Structure and the Bill of Materials' views](topics/bom-structure-and-the-bill-of-materials-views.md)
- [Print jobs: geometry only or a print project](topics/print-jobs-geometry-only-or-a-print-project.md)
- [New content under hidden parents is shown](topics/new-content-under-hidden-parents-is-shown.md)
- [Sheet process profiles](topics/sheet-process-profiles.md)
- [Panelize](topics/panelize.md)
- [Auto Constrain of a sketch](topics/auto-constrain-of-a-sketch.md)
- [Mesh tools for reverse engineering](topics/mesh-tools-for-reverse-engineering.md)
- [Mesh tools: Smooth, Combine, Offset and Shell, Align, Plane Cut](topics/mesh-tools-smooth-combine-offset-and-shell-align-plane-cut.md)
- [CAM: turning on a lathe](topics/cam-turning-on-a-lathe.md)
- [CAM: live tools on a lathe's C axis](topics/cam-live-tools-on-a-lathes-c-axis.md)
- [CAM: the Y axis, the B head and the sub-spindle](topics/cam-the-y-axis-the-b-head-and-the-sub-spindle.md)
- [BUILD: a part's automatic name](topics/build-a-parts-automatic-name.md)
- [Drawings: the dimensioning standard](topics/drawings-the-dimensioning-standard.md)
- [ASME callouts and short dimensions](topics/asme-callouts-and-short-dimensions.md)
- [ASME values past a line's end dragged from where they are](topics/asme-values-past-a-lines-end-dragged-from-where-they-are.md)
- [A drawing's own hole callouts](topics/a-drawings-own-hole-callouts.md)
- [Make Driven and Make Driving on a sketch dimension](topics/make-driven-and-make-driving-on-a-sketch-dimension.md)
- [BUILD: drags and travel limits](topics/build-drags-and-travel-limits.md)
- [Blend Curve in a sketch](topics/blend-curve-in-a-sketch.md)
- [Sketch blocks](topics/sketch-blocks.md)
- [Folders of a component's occurrences](topics/folders-of-a-components-occurrences.md)
- [The order of occurrences among their siblings](topics/the-order-of-occurrences-among-their-siblings.md)
- [Assembly cuts](topics/assembly-cuts.md)
- [Linked parts of a design](topics/linked-parts-of-a-design.md)
- [A union holds every body it joins](topics/a-union-holds-every-body-it-joins.md)
- [Texts in a sketch's DXF and Explode Text](topics/texts-in-a-sketchs-dxf-and-explode-text.md)
- [Parameter groups](topics/parameter-groups.md)
- [Extend to Meet in a sketch](topics/extend-to-meet-in-a-sketch.md)
- [Draft analysis](topics/draft-analysis.md)
- [Selection sets](topics/selection-sets.md)
- [The outline set](topics/the-outline-set.md)
- [Features that follow an operation change](topics/features-that-follow-an-operation-change.md)
- [A whole design linked with its components](topics/a-whole-design-linked-with-its-components.md)
- [A join of faces that touch themselves a period apart, and why a union fails](topics/a-join-of-faces-that-touch-themselves-a-period-apart-and-why-a-union-fails.md)
- [A loop through several sketches](topics/a-loop-through-several-sketches.md)
- [Refused expressions in words](topics/refused-expressions-in-words.md)
- [BUILD: profiles in parallel](topics/build-profiles-in-parallel.md)
- [Print service check](topics/print-service-check.md)
- [Group identical parts in the Bill of Materials' views](topics/group-identical-parts-in-the-bill-of-materials-views.md)
- [Cell Grid](topics/cell-grid.md)
- [A loop through several sketches: the face's edges on the curves](topics/a-loop-through-several-sketches-the-faces-edges-on-the-curves.md)
- [Conic curves in a sketch](topics/conic-curves-in-a-sketch.md)
- [Equation curves in a sketch](topics/equation-curves-in-a-sketch.md)
- [Point clouds](topics/point-clouds.md)
- [Point cloud tools](topics/point-cloud-tools.md)
- [Decals](topics/decals.md)
- [BUILD: carriages that move together](topics/build-carriages-that-move-together.md)
- [Exploded views](topics/exploded-views.md)
- [Flat Pattern views](topics/flat-pattern-views.md)
- [URDF](topics/urdf.md)
- [DXF R2000 files for strict readers](topics/dxf-r2000-files-for-strict-readers.md)
- [A network whose curves run on past their crossings](topics/a-network-whose-curves-run-on-past-their-crossings.md)
- [CAM: live tools on the sub-spindle](topics/cam-live-tools-on-the-sub-spindle.md)
- [CAM: the sub-spindle's body, its moving zones and a Z-only control](topics/cam-the-sub-spindles-body-its-moving-zones-and-a-z-only-control.md)
- [Weld symbols on drawing views](topics/weld-symbols-on-drawing-views.md)
- [Tutorial pages read the design](topics/tutorial-pages-read-the-design.md)
- [CAM: the sub-spindle drawn in Simulate, the turret's body against it, its own profile](topics/cam-the-sub-spindle-drawn-in-simulate-the-turrets-body-against-it-its-own-profile.md)
- [CAM: the zones and the turret drawn in Simulate, the turret against the main chuck and the fixed zones](topics/cam-the-zones-and-the-turret-drawn-in-simulate-the-turret-against-the-main-chuck-and-the-fixed-zones.md)
- [CAM: LinuxCNC on a lathe](topics/cam-linuxcnc-on-a-lathe.md)
- [A join that does not reach as far as its bodies](topics/a-join-that-does-not-reach-as-far-as-its-bodies.md)
- [A design of one component inserted as that component](topics/a-design-of-one-component-inserted-as-that-component.md)
- [The drawing book](topics/the-drawing-book.md)
- [Continuity analysis](topics/continuity-analysis.md)
- [A section limited to its line](topics/a-section-limited-to-its-line.md)
- [CAM: manual G-code in a lathe setup](topics/cam-manual-g-code-in-a-lathe-setup.md)
- [Guide curves of a loop](topics/guide-curves-of-a-loop.md)
- [CAM: Turn Finishing into undercuts](topics/cam-turn-finishing-into-undercuts.md)
- [CAM: a turning tool's insert and holder](topics/cam-a-turning-tools-insert-and-holder.md)
- [Parameters in drawings' texts](topics/parameters-in-drawings-texts.md)
- [Extrude To Next](topics/extrude-to-next.md)
- [Minimum radius analysis](topics/minimum-radius-analysis.md)
- [Isoparametric Curve](topics/isoparametric-curve.md)
- [Lofted Flange](topics/lofted-flange.md)
- [Construction sets](topics/construction-sets.md)
- [Minimum distance](topics/minimum-distance.md)
- [Surface quality analyses](topics/surface-quality-analyses.md)
- [Curvature comb](topics/curvature-comb.md)
- [CAM: Turn Roughing into undercuts](topics/cam-turn-roughing-into-undercuts.md)
- [Cutting a cut sheet with a plasma torch](topics/cutting-a-cut-sheet-with-a-plasma-torch.md)
- [Extrude: the part of the profile without an end, and Replace Face onto a face of its own body](topics/extrude-the-part-of-the-profile-without-an-end-and-replace-face-onto-a-face-of-its-own-body.md)
- [Long live queries as model jobs](topics/long-live-queries-as-model-jobs.md)
- [Profile Boundary](topics/profile-boundary.md)
- [Move Face on the reported designs](topics/move-face-on-the-reported-designs.md)
- [Long analyses bounded](topics/long-analyses-bounded.md)
- [Gear Drive](topics/gear-drive.md)
- [Hidden views and annotations, and the sheets' contents](topics/hidden-views-and-annotations-and-the-sheets-contents.md)
- [CAM: Turning limits and the spun target](topics/cam-turning-limits-and-the-spun-target.md)
- [Wood Joint](topics/wood-joint.md)
- [Accessibility analysis](topics/accessibility-analysis.md)
- [Midsurface](topics/midsurface.md)
- [Weld](topics/weld.md)
- [The face merge across a closed surface](topics/the-face-merge-across-a-closed-surface.md)
- [Bead](topics/bead.md)
- [Interference checks kept in the document](topics/interference-checks-kept-in-the-document.md)
- [Typed parameters and parameter forms](topics/typed-parameters-and-parameter-forms.md)
- [Split for the print bed](topics/split-for-the-print-bed.md)
- [Table Pattern: table_pattern](topics/table-pattern-table_pattern.md)
- [Shaft splines](topics/shaft-splines.md)
- [Shaded drawing views in the bodies' colours](topics/shaded-drawing-views-in-the-bodies-colours.md)
- [Sheet Cut to a plane](topics/sheet-cut-to-a-plane.md)
- [Thickness analysis](topics/thickness-analysis.md)
- [A copy brings its library sources](topics/a-copy-brings-its-library-sources.md)
- [Interference where the design places the bodies](topics/interference-where-the-design-places-the-bodies.md)
- [A path pattern of one element of an earlier pattern](topics/a-path-pattern-of-one-element-of-an-earlier-pattern.md)
- [Reverse Z on a lathe setup](topics/reverse-z-on-a-lathe-setup.md)
- [CAM: A limit in X on turning](topics/cam-a-limit-in-x-on-turning.md)
- [CAM: a lathe's tool change position by G30](topics/cam-a-lathes-tool-change-position-by-g30.md)
- [Turn Threading from the thread table and the picked face](topics/turn-threading-from-the-thread-table-and-the-picked-face.md)
- [Fillets and chamfers of edges with a corner inside them](topics/fillets-and-chamfers-of-edges-with-a-corner-inside-them.md)
- [Move Face and Offset Face of a rib's end into the wall it joins](topics/move-face-and-offset-face-of-a-ribs-end-into-the-wall-it-joins.md)
- [Welds along curves, cosmetic beads on drawing views](topics/welds-along-curves-cosmetic-beads-on-drawing-views.md)
- [CAM: A tool without its insert at a turning limit](topics/cam-a-tool-without-its-insert-at-a-turning-limit.md)
- [CAM: Points profiles for turning](topics/cam-points-profiles-for-turning.md)
- [CAM: Points profiles edited, copied and shown](topics/cam-points-profiles-edited-copied-and-shown.md)
- [Projected curves as construction geometry](topics/projected-curves-as-construction-geometry.md)
- [CAM: Rest Machining from earlier operations](topics/cam-rest-machining-from-earlier-operations.md)
- [CAM: the Auto Bottom of an operation before it is kept](topics/cam-the-auto-bottom-of-an-operation-before-it-is-kept.md)
- [CAM: LinuxCNC on a lathe with a remapped T word](topics/cam-linuxcnc-on-a-lathe-with-a-remapped-t-word.md)
- [Rounding ends past a narrow face](topics/rounding-ends-past-a-narrow-face.md)
- [A rectangular pattern of one element of an earlier pattern](topics/a-rectangular-pattern-of-one-element-of-an-earlier-pattern.md)
- [Delete face where the gap closes beyond the neighbours](topics/delete-face-where-the-gap-closes-beyond-the-neighbours.md)
- [Circuit boards from .kicad_pcb files](topics/circuit-boards-from-kicad_pcb-files.md)
- [Joints: return to the rest value on release](topics/joints-return-to-the-rest-value-on-release.md)
- [CAM: the values of a milling operation's empty fields](topics/cam-the-values-of-a-milling-operations-empty-fields.md)
- [CAM: A lathe job without a model end to end](topics/cam-a-lathe-job-without-a-model-end-to-end.md)
- [CAM: Points profiles deleted](topics/cam-points-profiles-deleted.md)
- [Surface extrusions of 3D sketch curves out of the sketch plane](topics/surface-extrusions-of-3d-sketch-curves-out-of-the-sketch-plane.md)
- [A slot's floor rounded past a wall low over a stretch](topics/a-slots-floor-rounded-past-a-wall-low-over-a-stretch.md)
- [Drafts about fixed edges, holes that end on their object](topics/drafts-about-fixed-edges-holes-that-end-on-their-object.md)
- [Guided sweeps along a helix](topics/guided-sweeps-along-a-helix.md)
- [CAM: posts of your own and the changed lines of a repeat post](topics/cam-posts-of-your-own-and-the-changed-lines-of-a-repeat-post.md)
- [Trace Image](topics/trace-image.md)
- [A Combine that leaves the solid geometry unchanged](topics/a-combine-that-leaves-the-solid-geometry-unchanged.md)
- [Free edges as paths](topics/free-edges-as-paths.md)
- [CAM: Adaptive Clearing's maximum engagement, no stepover](topics/cam-adaptive-clearings-maximum-engagement-no-stepover.md)
- [Wood joints between placed members](topics/wood-joints-between-placed-members.md)
- [CAM: a lathe tool's own offset number](topics/cam-a-lathe-tools-own-offset-number.md)
- [CAM: machine libraries edited in place and tool tables](topics/cam-machine-libraries-edited-in-place-and-tool-tables.md)
- [CAM: each failed operation of a Generate marked](topics/cam-each-failed-operation-of-a-generate-marked.md)
- [Surface extrusions of a 3D sketch's reference curves](topics/surface-extrusions-of-a-3d-sketchs-reference-curves.md)
- [Panel joints](topics/panel-joints.md)
- [Panels in the cut list and wood grain](topics/panels-in-the-cut-list-and-wood-grain.md)
- [CAM: Save as My Post for MillenniumOS and Estlcam, the editor's remaining fields](topics/cam-save-as-my-post-for-millenniumos-and-estlcam-the-editors-remaining-fields.md)
- [Gear Drive: housing, lists, edit in place and the worm drive](topics/gear-drive-housing-lists-edit-in-place-and-the-worm-drive.md)
- [Cut and Intersect of overlapping bodies the kernel leaves whole](topics/cut-and-intersect-of-overlapping-bodies-the-kernel-leaves-whole.md)
- [Physical Properties in metric or imperial units](topics/physical-properties-in-metric-or-imperial-units.md)
- [Paste a sketch as a new sketch](topics/paste-a-sketch-as-a-new-sketch.md)
- [Shell: a face's own wall through an opening](topics/shell-a-faces-own-wall-through-an-opening.md)
- [Purchased items of a design](topics/purchased-items-of-a-design.md)
- [A Combine cut's clearance](topics/a-combine-cuts-clearance.md)
- [A body's print orientation](topics/a-bodys-print-orientation.md)
- [A body's grain direction](topics/a-bodys-grain-direction.md)
- [Gear Drive: the crown drive and driven values kept by an edit](topics/gear-drive-the-crown-drive-and-driven-values-kept-by-an-edit.md)
- [Library designs of several parts](topics/library-designs-of-several-parts.md)
- [Joints inside a library design](topics/joints-inside-a-library-design.md)
- [Combine of two bodies whose walls cross through both their poles](topics/combine-of-two-bodies-whose-walls-cross-through-both-their-poles.md)
- [CAM: Haas mills on the classic control and an example machine](topics/cam-haas-mills-on-the-classic-control-and-an-example-machine.md)
- [A tiny real cut is a cut](topics/a-tiny-real-cut-is-a-cut.md)
- [Cuts and joins at a spline outline's closing point](topics/cuts-and-joins-at-a-spline-outlines-closing-point.md)
- [Free edges as axes and along paths](topics/free-edges-as-axes-and-along-paths.md)
- [Rigid Groups hold where they were made](topics/rigid-groups-hold-where-they-were-made.md)
- [Joints of library parts with options and between parts](topics/joints-of-library-parts-with-options-and-between-parts.md)
- [CAM: the post gate (H8)](topics/cam-the-post-gate-h8.md)
- [CAM: an operation's notes (B4)](topics/cam-an-operations-notes-b4.md)
- [CAM: a height picked in the model (2026-12-12)](topics/cam-a-height-picked-in-the-model-2026-12-12.md)
- [CAM: work zero on a point of the stock's box or of the model's (2026-12-12)](topics/cam-work-zero-on-a-point-of-the-stocks-box-or-of-the-models-2026-12-12.md)
