# MitCad API reference

The model API of MitCad 0.100.0: the commands and queries that scripts, `mitcad-cli` and MCP clients send as JSON, and the feature types they define. Start with the [overview](overview.md).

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
- [`fold_occurrence_move`](commands/fold_occurrence_move.md): Keep as Placement: deletes a Move of components (move_occurrence) and keeps the place it gives each of them as the component's own placement, all in one undo step; nothing moves.

### Appearances

- [`create_appearance`](commands/create_appearance.md): Adds an appearance to the document; the fields given set its parameters, the others are those of based_on or the defaults.
- [`edit_appearance`](commands/edit_appearance.md): Changes the given parameters of a document appearance (id).
- [`set_body_appearance`](commands/set_body_appearance.md): Sets a body's appearance (an appearance outside its material's list joins it).
- [`delete_appearance`](commands/delete_appearance.md): Deletes a document appearance; bodies and faces that used it get the default look.

### Render settings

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
- [`delete_parameter`](commands/delete_parameter.md): Deletes a user parameter; refused while something uses it (a feature, an expression, a drawing sketch's dimension, a drawing's dimensional constraint), naming each.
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

### Visibility and display

- [`set_body_visible`](commands/set_body_visible.md): Shows or hides a body, or makes its visibility follow a condition; one of visible and expression.
- [`set_feature_visible`](commands/set_feature_visible.md): The light bulb of a sketch or a construction feature.
- [`set_origin_visible`](commands/set_origin_visible.md): Shows or hides the root's origin planes, axes and point.
- [`set_isolation`](commands/set_isolation.md): Isolates the view to bodies and occurrences; none (an empty list) shows everything again.

### Materials

- [`set_body_material`](commands/set_body_material.md): Sets a body's material, from the design or a library, with its appearance or keeping the body's.
- [`create_material`](commands/create_material.md): Adds a material to the design (or, with library, to that library).
- [`edit_material`](commands/edit_material.md): Changes the given fields of the design's material (or, with library, that library's item).
- [`delete_material`](commands/delete_material.md): Deletes the design's material (or, with library, that library's item).
- [`set_component_material`](commands/set_component_material.md): Sets a component's default material for its bodies without one of their own.

### Appearances › Appearances of faces

- [`set_face_appearance`](commands/set_face_appearance.md): Sets the appearance of faces of a body.
- [`clear_face_appearances`](commands/clear_face_appearances.md): Takes every face appearance of a body away.

### Visibility and display › Display size of planes and axes

- [`set_datum_display_size`](commands/set_datum_display_size.md): How large a construction plane (its square's side, or its width and height) or axis (its line) is drawn; only the drawing changes.

### Feature definitions › construction_plane, construction_axis, construction_point › Display size and Keep Screen Size

- [`set_datum_display_offset`](commands/set_datum_display_offset.md): Moves a construction plane's drawing within its plane; only the drawing changes.
- [`set_datum_screen_size`](commands/set_datum_screen_size.md): Draws a construction plane or axis at a size on the screen whatever the zoom (on), or in millimeters again (off); only the drawing changes, its display size is kept.

### Acknowledged warnings

- [`acknowledge_warnings`](commands/acknowledge_warnings.md): Marks features' warnings as seen (the timeline's acknowledged), or shows them again; lapses when a warning changes.

### Named views

- [`add_named_view`](commands/add_named_view.md): Saves a camera as a named view.
- [`delete_named_view`](commands/delete_named_view.md): Deletes a named view.
- [`rename_named_view`](commands/rename_named_view.md): Renames a named view.

### Analyses

- [`add_analysis`](commands/add_analysis.md): Adds a section, print, draft, point cloud deviation, minimum radius, minimum distance, zebra, curvature, isocurve, environment, accessibility, thickness or surface type analysis, a curvature comb or…
- [`edit_analysis`](commands/edit_analysis.md): Replaces an analysis' definition (any type add_analysis takes).
- [`set_analysis_visible`](commands/set_analysis_visible.md): Shows an analysis (hiding the others) or hides it; an interference check, a tolerance stack or a manufacturing check is never shown.
- [`rename_analysis`](commands/rename_analysis.md): Renames an analysis.
- [`delete_analysis`](commands/delete_analysis.md): Deletes an analysis.
- [`duplicate_analysis`](commands/duplicate_analysis.md): Copies an analysis, right after it and not shown.

### Render settings › Render lights

- [`add_render_light`](commands/add_render_light.md): Adds a light of the render settings with the fields given (all optional).
- [`edit_render_light`](commands/edit_render_light.md): Changes the given fields of a light (null: the field's default).
- [`delete_render_light`](commands/delete_render_light.md): Deletes a light of the render settings.

### Commands › set_flat_pattern

- [`set_flat_pattern`](commands/set_flat_pattern.md): Creates or changes a sheet-metal body's Flat Pattern; a field left out keeps its setting (a new one needs stationary).

### Commands › remove_flat_pattern

- [`remove_flat_pattern`](commands/remove_flat_pattern.md): Removes a body's Flat Pattern.

### Remove Component: remove_component

- [`remove_component`](commands/remove_component.md): Ends one placement of a component (with all placed below it) at the timeline marker, by a remove_component feature in the root: from there on it is in no tree, view, count or pick, while the…

### Moving items between components › Moving an occurrence to another parent

- [`reparent_occurrence`](commands/reparent_occurrence.md): Moves an occurrence (and others of the same parent) under another parent, staying where it is in space.

### Joints › Joint commands and queries

- [`add_joint`](commands/add_joint.md): Adds a joint: origin a on geometry of one occurrence joined to origin b on another's.
- [`add_as_built_joint`](commands/add_as_built_joint.md): Joins two occurrences where they are; an origin sets the frame of the free motions.
- [`drive_joint`](commands/drive_joint.md): Drives a joint's free motions.

### Rigid groups › Rigid group command

- [`add_rigid_group`](commands/add_rigid_group.md): Adds a rigid group: occurrences that move as one.

### Joints › Joint drags

- [`drag_occurrence`](commands/drag_occurrence.md): Drags an occurrence as far as its joints let it.

### Assembly constraints › Constraint set commands and queries

- [`add_constraint_set`](commands/add_constraint_set.md): Adds a constraint set: rows that hold occurrences against each other.

### Configurations: options, rows and rules › Commands and queries

- [`set_configurations`](commands/set_configurations.md): Sets the design's configuration table.
- [`apply_configuration`](commands/apply_configuration.md): Applies a configuration row.
- [`configure`](commands/configure.md): Chooses option values, with the rules' cascade.

### Options of inserted components

- [`set_component_parameters`](commands/set_component_parameters.md): Sets an inserted (library or linked) component's options, in all its occurrences (and its variants, which differ only in values kept per occurrence), or with occurrence in that one only: it moves to…
- [`set_occurrence_parameters`](commands/set_occurrence_parameters.md): Sets the values an occurrence of an inserted component keeps of its own: its source's user parameters marked per_occurrence (a label's text).

### Configurations: options, rows and rules › Configurations and tables

- [`generate_configuration_rows`](commands/generate_configuration_rows.md): One configuration row per key of a table's column, setting an option to it.

### Moving items between components › Moving features into components

- [`move_to_component`](commands/move_to_component.md): Move Features into a Component: bodies (with the features that make them) or features go into one new component, or each group into its own.
- [`move_history_into_component`](commands/move_history_into_component.md): Moves a base feature's history into the component its bodies are in.
- [`set_hybrid_assembly`](commands/set_hybrid_assembly.md): Allows components beside modeled bodies in the root (a hybrid assembly) without asking again, or asks again.

### Design policy

- [`set_policy`](commands/set_policy.md): Sets a component's design policy: a preset first, then settings changed (the others stay).

### Sketch commands › Texts in exported files

- [`sketch.create`](commands/sketch.create.md): Adds a planar sketch at the timeline marker.
- [`sketch.add_rectangle`](commands/sketch.add_rectangle.md): A dimensioned rectangle: a fixed first corner, horizontal and vertical sides, width and height dimensions.
- [`sketch.add_circle`](commands/sketch.add_circle.md): A circle with a fixed center and a diameter dimension.
- [`sketch.add_point`](commands/sketch.add_point.md): A new point.
- [`sketch.add_line`](commands/sketch.add_line.md): A line.
- [`sketch.rectangle`](commands/sketch.rectangle.md): Four joined lines, counter-clockwise; with radius four arcs too.
- [`sketch.circle`](commands/sketch.circle.md): A circle.
- [`sketch.arc`](commands/sketch.arc.md): An arc, counter-clockwise unless clockwise.
- [`sketch.polygon`](commands/sketch.polygon.md): A regular polygon of joined lines on a construction circle.
- [`sketch.slot`](commands/sketch.slot.md): A slot: two end arcs, two tangent sides and a construction center line or arc.
- [`sketch.ellipse`](commands/sketch.ellipse.md): An ellipse, or with start and end an elliptical arc.
- [`sketch.spline`](commands/sketch.spline.md): A spline through its points, or with degree by its control points.
- [`sketch.add_text`](commands/sketch.add_text.md): A text whose glyphs bound profiles.
- [`sketch.edit_text`](commands/sketch.edit_text.md): Changes a text; the fields left out stay.
- [`sketch.add_constraint`](commands/sketch.add_constraint.md): Adds a constraint; a coincident between two curves' end points merges them into one point.
- [`sketch.add_dimension`](commands/sketch.add_dimension.md): Adds a dimension, driving (with a parameter) or driven.
- [`sketch.set_dimension`](commands/sketch.set_dimension.md): Changes a dimension's value (a driven one becomes driving), its tolerance, or both; give at least one.
- [`sketch.set_driven`](commands/sketch.set_driven.md): Makes a dimension driven or driving.
- [`sketch.set_signed`](commands/sketch.set_signed.md): Kept for older scripts: every horizontal and vertical distance keeps its direction, so this leaves the dimension and its point as they are; another dimension type is refused.
- [`sketch.set_diameter`](commands/sketch.set_diameter.md): Makes a radius dimension a diameter or a diameter a radius, in place; what uses its parameter keeps its value.
- [`sketch.remove`](commands/sketch.remove.md): Removes points, curves, texts, constraints, dimensions, patterns and offsets, with what depends on them.
- [`sketch.set_construction`](commands/sketch.set_construction.md): Makes curves construction curves or ordinary ones.
- [`sketch.set_centerline`](commands/sketch.set_centerline.md): Makes lines center lines or not.
- [`sketch.set_fixed`](commands/sketch.set_fixed.md): Fixes points and curves where they are, or frees them.
- [`sketch.drag`](commands/sketch.drag.md): Pulls geometry as far as the constraints allow.
- [`sketch.move`](commands/sketch.move.md): Moves, rotates or copies geometry once; the constraints are kept.
- [`sketch.trim`](commands/sketch.trim.md): Removes the piece of a curve around a place between its cuts: the curves that cross it and the sketch points lying on it (not its own points).
- [`sketch.extend`](commands/sketch.extend.md): Extends the end of a line or arc nearest a place to the next curve.
- [`sketch.fillet`](commands/sketch.fillet.md): A tangent arc with a radius dimension at a corner, or at several corners.
- [`sketch.chamfer`](commands/sketch.chamfer.md): A line across a corner with its distance (and distance or angle) dimensions, or across several corners: the first corner dimensioned, the others by expressions of its parameters.
- [`sketch.offset`](commands/sketch.offset.md): Offsets a chain of joined curves, or a closed curve, to its right (a closed curve: positive is out).
- [`sketch.mirror`](commands/sketch.mirror.md): Mirrored copies with symmetric constraints.
- [`sketch.circular_pattern`](commands/sketch.circular_pattern.md): Copies turned about a center.
- [`sketch.rectangular_pattern`](commands/sketch.rectangular_pattern.md): Copies in rows and columns.
- [`sketch.edit_pattern`](commands/sketch.edit_pattern.md): Changes a pattern; the copies follow.
- [`sketch.edit_offset`](commands/sketch.edit_offset.md): Changes an offset's distance, side or corners; of an offset to both sides, both sides; its direction turns an offset to one side into a pair and back.
- [`sketch.project`](commands/sketch.project.md): Projects edges, faces, vertices, a whole body's outline (body without source) or another sketch's geometry into the sketch as fixed reference entities.
- [`sketch.set_dimension_text`](commands/sketch.set_dimension_text.md): Where a dimension's value is shown.
- [`sketch.clean_up_projections`](commands/sketch.clean_up_projections.md): Removes duplicate and overlapping projected curves.
- [`sketch.clean_up_stale_projections`](commands/sketch.clean_up_stale_projections.md): Removes or trims projected curves that no longer match their source.
- [`sketch.convert_projected`](commands/sketch.convert_projected.md): Makes projected curves and points ordinary free sketch geometry, and an airfoil one of whose curves is given (whole, without its values); of profiles, the projected curves of their boundaries and the…
- [`sketch.project_again`](commands/sketch.project_again.md): Projects anew a linked projection that stopped following its source.
- [`sketch.add_code`](commands/sketch.add_code.md): A QR code of a text.
- [`sketch.edit_code`](commands/sketch.edit_code.md): Changes a QR code.
- [`sketch.axis`](commands/sketch.axis.md): The sketch's own axis or origin as an entity: the one there is, or a new one.
- [`sketch.set_active`](commands/sketch.set_active.md): Makes constraints and dimensions inactive (kept, left out of the solve) or active again.
- [`sketch.paste`](commands/sketch.paste.md): Pastes copied sketch geometry (a sketch_fragment answer's fragment).
- [`sketch.insert_block`](commands/sketch.insert_block.md): Insert Block: an instance of one of the design's sketch blocks, a rigid copy that follows every edit of the block, placed and turned by constraints and dimensions on its points and curves (its base…
- [`sketch.explode_block`](commands/sketch.explode_block.md): Explode Block: an instance of a sketch block becomes plain sketch geometry with its block's constraints and dimensions; it no longer follows the block.
- [`add_sketch_block`](commands/add_sketch_block.md): Create Block: a sketch's points and curves become a named block of the design and an instance of it in place (keeping their ids); the block's own constraints and dimensions leave the sketch.
- [`rename_sketch_block`](commands/rename_sketch_block.md): Renames a sketch block; a name another block has is refused.
- [`remove_sketch_block`](commands/remove_sketch_block.md): Deletes a sketch block; refused while it has instances in sketches or in other blocks.
- [`edit_sketch_block`](commands/edit_sketch_block.md): Edit Block: opens a block for an edit, in place at an instance (sketch and instance: its geometry free with the block's constraints and dimensions) or, without them, in a sketch made for the edit…
- [`finish_sketch_block`](commands/finish_sketch_block.md): Finish Block: the open block's geometry becomes the block and every instance follows (constraints on removed geometry are reported in warnings), or with cancel the block stays as it was.
- [`sketch.redefine_plane`](commands/sketch.redefine_plane.md): Moves the sketch to another plane or face and places it there.
- [`sketch.insert_spline_point`](commands/sketch.insert_spline_point.md): A point on a spline where it is nearest a place.
- [`sketch.remove_spline_point`](commands/sketch.remove_spline_point.md): Removes a point of a spline; the spline stays, fitted again through the rest or with one control point and one knot fewer.
- [`sketch.break`](commands/sketch.break.md): Break (crossings) or Split at Point (point): splits a curve into pieces that all stay, sharing their ends; a line's pieces collinear, an arc's equal; constraints and dimensions go to the piece they belong to.
- [`sketch.blend_curve`](commands/sketch.blend_curve.md): Blend Curve: a spline from the end of curve1 nearest at1 to the end of curve2 nearest at2 (both on one open curve allowed), its ends the curves' end points, with a tangent (degree 3) or smooth,…
- [`sketch.explode_text`](commands/sketch.explode_text.md): Explode Text: a text or QR code becomes plain, unconstrained sketch curves where it is laid out now, one line per straight piece of its outlines and one spline (degree 2 or 3, by its control points)…
- [`sketch.extend_to_meet`](commands/sketch.extend_to_meet.md): Extend to Meet: two curves (line + line, line + arc, arc + arc) extended or shortened to a point where their whole lines and circles meet, the two ends becoming one shared point.
- [`sketch.conic`](commands/sketch.conic.md): A conic curve from start to end whose end tangents meet at the shoulder apex (an ordinary point that constraints and dimensions hold), shaped by rho between 0 and 1: 0.5 a parabola, less an…
- [`sketch.set_rho`](commands/sketch.set_rho.md): Changes a conic's Rho: a number between 0 and 1, a parameter's name or an expression of parameters (the conic follows it); an empty text stops it following a parameter.
- [`sketch.equation_curve`](commands/sketch.equation_curve.md): Equation Curve: a curve given by formulas in the design's expression language with its parameters, drawn as a fit point spline through fixed points the formulas place, as many as keep it within the…
- [`sketch.edit_equation_curve`](commands/sketch.edit_equation_curve.md): Edit Equation Curve: changes an equation curve's mode, formulas, range, tolerance or construction; each field left out stays as it is.
- [`sketch.set_spline_tangent`](commands/sketch.set_spline_tangent.md): The tangent of a fit point of a spline through fit points: its own tangent (direction and length, dC/ds in the chord length: 1 is about the speed of an automatic tangent), the tip of its handle…
- [`paste_sketch`](commands/paste_sketch.md): Pastes a copy of a planar sketch as a new sketch of its own at the timeline marker, in the source's component, on the source's plane or face with its placement, geometry, constraints and dimensions.
- [`sketch.convert_to_curve`](commands/sketch.convert_to_curve.md): Convert to Curve: one path of two or more joined pieces (lines, arcs, elliptical arcs, open splines and conics in any mix, in any pick order; an open path or a simple closed loop) replaced by one…
- [`set_sketch_place`](commands/set_sketch_place.md): Keeps the occurrence a sketch of a component placed several times was made on, saved with the design: the application draws the sketch there while that occurrence is shown.
- [`sketch.edit_convert_to_curve`](commands/sketch.edit_convert_to_curve.md): Edit Convert to Curve: changes the settings of a linked conversion (the record k<n> of sketch.convert_to_curve with linked) and fits its splines again from their pieces, keeping their ids; each…

### Equal spacing in sketches

- [`sketch.add_equal_spacing`](commands/sketch.add_equal_spacing.md): Holds anchors equally spaced, with a common spacing dimension when asked.
- [`sketch.edit_equal_spacing`](commands/sketch.edit_equal_spacing.md): Changes an equal spacing.

### BUILD: profile assemblies › Commands

- [`build_place`](commands/build_place.md): Places a part: a profile on a side or an end of another, a mate on a frame, or the first part on a plane, point or face.
- [`build_connect`](commands/build_connect.md): Connects the members of a junction with a connector or fastener, or cuts joinery.
- [`build_panel`](commands/build_panel.md): Places a panel on a face or a slot frame of the frame's profiles.
- [`build_edit`](commands/build_edit.md): Edits a placed part, or changes several to another part at once (part with components).
- [`build_remove`](commands/build_remove.md): Removes a placed part and what it adds.
- [`build_upgrade`](commands/build_upgrade.md): Places again by the current rule the slot connectors and fasteners the first placing rule placed, and sets right the fasteners held by a mount frame the wrong way round.

### BUILD: choosing and swapping fasteners

- [`build_swap_fasteners`](commands/build_swap_fasteners.md): Swaps fasteners in place for another fastener; a connector's keep clear of each other along elongated holes.

### Motion studies and contact sets › Motion study and contact set commands and queries

- [`add_motion_study`](commands/add_motion_study.md): Adds a motion study: joints' motions keyed at steps.
- [`edit_motion_study`](commands/edit_motion_study.md): Renames a motion study, changes its steps or replaces its keys.
- [`delete_motion_study`](commands/delete_motion_study.md): Deletes a motion study.
- [`set_study_key`](commands/set_study_key.md): Keys a joint's motion at a step of a study (Add Key).
- [`remove_study_key`](commands/remove_study_key.md): Removes a joint motion's key at a step, or every key of the motion.
- [`play_study`](commands/play_study.md): Moves the joints to a study's values at a step.
- [`add_contact_set`](commands/add_contact_set.md): Adds a contact set: occurrences whose bodies stop each other's motion.
- [`edit_contact_set`](commands/edit_contact_set.md): Renames a contact set, replaces its occurrences or suppresses it.
- [`delete_contact_set`](commands/delete_contact_set.md): Deletes a contact set.

### Motion links › Motion link commands and queries

- [`add_motion_link`](commands/add_motion_link.md): Adds a motion link: one joint's motion follows another's.

### Moving items between components › Body transfers: body_transfer

- [`transfer_bodies`](commands/transfer_bodies.md): Body Transfer: moves bodies into an existing component on the timeline.

### Gears › gear

- [`link_gears`](commands/link_gears.md): Links a gear with the gear it meshes with: the motion link of their joints worked out from the gears.

### Properties

- [`set_property`](commands/set_property.md): Sets a typed property of a component, occurrence or body.
- [`remove_property`](commands/remove_property.md): Removes a stored property; an occurrence's component value shows again.
- [`define_property_type`](commands/define_property_type.md): Defines an own property type.
- [`edit_property_type`](commands/edit_property_type.md): Changes an own property type.
- [`remove_property_type`](commands/remove_property_type.md): Removes an own property type.

### Commands › reorient_design

- [`reorient_design`](commands/reorient_design.md): Reorient Design: turns the whole design about an origin axis, or so that an origin plane's frame becomes XY's.

### Print profiles

- [`create_print_profile`](commands/create_print_profile.md): Adds a printer or process profile to the design (or, with library, to that library).
- [`edit_print_profile`](commands/edit_print_profile.md): Changes the given fields of the design's profile (or, with library, that library's item).
- [`delete_print_profile`](commands/delete_print_profile.md): Deletes the design's profile (or, with library, that library's item).

### Placement by picked geometry › Gear Pair

- [`add_gear_pair`](commands/add_gear_pair.md): Adds two gears in one undo step, the second meshing with the first; when either is refused, neither.

### Placement by picked geometry › Belt Drive

- [`add_belt_drive`](commands/add_belt_drive.md): Adds two pulleys in one undo step; when either is refused, neither.

### Measurement objects

- [`add_measurement`](commands/add_measurement.md): Keeps a measurement (a dimension annotation) of one or two picks, measured at the timeline marker whenever asked.
- [`rename_measurement`](commands/rename_measurement.md): Renames a measurement.
- [`set_measurement_color`](commands/set_measurement_color.md): Sets a measurement's color.
- [`set_measurement_visible`](commands/set_measurement_visible.md): Shows or hides a measurement (its light bulb).
- [`set_measurement_kind`](commands/set_measurement_kind.md): Changes what a measurement shows of its picks.
- [`delete_measurement`](commands/delete_measurement.md): Deletes a measurement.

### Annotations › `add_annotation`

- [`add_annotation`](commands/add_annotation.md): Adds an annotation: a dimension of one or two picks or a leader note (a note, datum label, feature control frame, hole callout, material or process note) on one, ISO 129 style in mm.

### Annotations › `edit_annotation`

- [`edit_annotation`](commands/edit_annotation.md): Changes one annotation (name) or several (names); null sets a field back to its default.

### Annotations › `delete_annotation`

- [`delete_annotation`](commands/delete_annotation.md): Deletes an annotation (name) or several (names).

### Parameter commands and queries › Parameters as CSV

- [`import_parameters_csv`](commands/import_parameters_csv.md): Imports parameters from CSV text.

### Purge volumes

- [`set_purge_volumes`](commands/set_purge_volumes.md): Sets the purge volumes of pairs of materials by hand, or resets pairs to their computed volumes.

### Drawings in the design

- [`add_drawing`](commands/add_drawing.md): Adds a drawing to a component's Drawings folder with one sheet, or the sheets an export lays out (layout).
- [`edit_drawing`](commands/edit_drawing.md): Renames a drawing and sets the defaults of its dimensions and annotations.
- [`delete_drawing`](commands/delete_drawing.md): Deletes a drawing (or a cut sheet).
- [`add_drawing_sheet`](commands/add_drawing_sheet.md): Adds a sheet with the last sheet's setup, without its views and notes.
- [`delete_drawing_sheet`](commands/delete_drawing_sheet.md): Deletes a sheet with its views; a drawing keeps one sheet at least.
- [`add_drawing_view`](commands/add_drawing_view.md): Adds a view to a sheet: a base view of the model, or a projected, section, detail or auxiliary view of another view; points in sheet mm.
- [`edit_drawing_view`](commands/edit_drawing_view.md): Changes a view; what is given changes.
- [`delete_drawing_view`](commands/delete_drawing_view.md): Deletes a view with the views that come from it (on a cut sheet: a part; a view of a linked design's drawing alone, its design untouched).

### Sheets and title blocks › `edit_drawing_sheet`

- [`edit_drawing_sheet`](commands/edit_drawing_sheet.md): Changes a sheet's setup; what is given changes.

### Drawing annotations' commands and queries › `add_drawing_annotation`

- [`add_drawing_annotation`](commands/add_drawing_annotation.md): Adds an annotation on a view (a dimension, center mark, datum, frame, finish, table, balloon, ...), a text note on a sheet (type text without view), a surface finish symbol of the sheet (type finish…

### Drawing annotations' commands and queries › `edit_drawing_annotation`

- [`edit_drawing_annotation`](commands/edit_drawing_annotation.md): Changes an annotation; what is given changes, null sets a field back to its default.

### Drawing annotations' commands and queries › `delete_drawing_annotation`

- [`delete_drawing_annotation`](commands/delete_drawing_annotation.md): Deletes annotations (one, or several at once).

### Drawing templates and revisions › The component a sheet shows

- [`add_drawing_revision`](commands/add_drawing_revision.md): Adds a revision to a drawing's revision table.
- [`edit_drawing_revision`](commands/edit_drawing_revision.md): Changes a revision; what is given changes.
- [`delete_drawing_revision`](commands/delete_drawing_revision.md): Deletes a revision.

### Print bed faces

- [`set_print_bed_face`](commands/set_print_bed_face.md): Sets the planar face of a body that lies on the print bed, or takes it away.

### Image references

- [`calibrate_image_reference`](commands/calibrate_image_reference.md): Scales an image reference so that two points or two pixels lie a distance apart.
- [`set_image_reference_visible`](commands/set_image_reference_visible.md): Shows or hides an image reference.
- [`rename_image_reference`](commands/rename_image_reference.md): Renames an image reference.
- [`delete_image_reference`](commands/delete_image_reference.md): Deletes an image reference.

### Tables

- [`set_table`](commands/set_table.md): Creates or replaces a table that expressions look values up in (Table.Column, XLOOKUP).
- [`rename_table`](commands/rename_table.md): Renames a table; the expressions that use it follow.
- [`rename_table_column`](commands/rename_table_column.md): Renames a table's column; the expressions that use it follow.
- [`delete_table`](commands/delete_table.md): Deletes a table; refused while something uses it (a parameter, a configuration row, a drawing's dimensional constraint).

### Tables › Tables as CSV

- [`import_table_csv`](commands/import_table_csv.md): Creates a table from CSV text, or replaces it whole.

### Cut sheets

- [`add_cut_sheet`](commands/add_cut_sheet.md): Adds a cut sheet to a component's Drawings folder (the root's when left out): its material's size and the parts it starts with, laid out.
- [`edit_cut_sheet`](commands/edit_cut_sheet.md): Renames a cut sheet and changes its material, its kerf and its cutting settings.
- [`add_cut_sheet_parts`](commands/add_cut_sheet_parts.md): Adds bodies as parts of a cut sheet, each count times.
- [`edit_cut_sheet_part`](commands/edit_cut_sheet_part.md): Moves, turns or reorients a part; what is given changes.
- [`delete_cut_sheet_parts`](commands/delete_cut_sheet_parts.md): Deletes parts of a cut sheet.

### Sketch commands › Scaling a sketch

- [`sketch.scale`](commands/sketch.scale.md): Scales the whole sketch, or selected points, curves and texts (Sketch Scale), once by a factor about a point.

### Annotations' height, colour and placement › `set_annotation_text_height`

- [`set_annotation_text_height`](commands/set_annotation_text_height.md): Sets the height of the annotations' texts in the design.

### Configurations: options, rows and rules › Filling a closed table

- [`import_configuration_rows_csv`](commands/import_configuration_rows_csv.md): Imports the configuration table's rows from CSV text.

### A filament's variants

- [`merge_materials`](commands/merge_materials.md): Merges one filament's separate materials into one with variants: the first takes the others.

### Visibility and display › Transparent bodies and occurrences

- [`set_body_transparent`](commands/set_body_transparent.md): Draws a body see-through or opaque.
- [`set_occurrence_transparent`](commands/set_occurrence_transparent.md): Draws an occurrence, with what it contains, see-through or opaque.

### Center of Mass

- [`add_center_of_mass`](commands/add_center_of_mass.md): Adds the Center of Mass marker under Origin.
- [`set_center_of_mass_visible`](commands/set_center_of_mass_visible.md): Shows or hides the Center of Mass marker.
- [`delete_center_of_mass`](commands/delete_center_of_mass.md): Deletes the Center of Mass marker.

### Properties › Design properties

- [`set_design_summary`](commands/set_design_summary.md): Sets the design's summary and Component name; a field left out keeps its value, an empty text removes it.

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
- [`edit_print_plate`](commands/edit_print_plate.md): Renames a print plate, sets or takes away its own print process values, and assigns its filaments to nozzles by hand.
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

### Visibility and display › View › Show of the whole design

- [`set_view_show`](commands/set_view_show.md): View > Show: shows or hides kinds of items whatever their own light bulbs say, in the whole design or, with occurrence, in that occurrence and everything below it (linked components too); a kind left out stays as it is.

### Visibility and display › The eyes of a component's folders

- [`set_folder_visible`](commands/set_folder_visible.md): The eye of a component's Bodies, Sketches or Construction folder, of its origin and joint origins (origins), or of the root's Annotations folder: a hidden folder hides all it holds.

### Show Dimensions of a sketch

- [`set_sketch_dimensions_shown`](commands/set_sketch_dimensions_shown.md): Show Dimensions of a sketch: its dimensions drawn while it is shown and not edited.

### The model's items in drawing views

- [`drawing_model_items`](commands/drawing_model_items.md): The given views of a sheet (all its views when none are) retrieve the sketch dimensions and the model's annotations they see square on; true switches each on, false leaves it.
- [`keep_drawing_model_items`](commands/keep_drawing_model_items.md): Keeps the model's annotations a view draws as the drawing's own annotations of that view, to be moved and edited without changing the model (the design's drawings only).

### Line styles in drawing views

- [`edit_drawing_line`](commands/edit_drawing_line.md): A width, a pattern, a color and whether they are drawn for the lines of an edge, a body or an occurrence in one view, or (reset) the view's own lines again; several edges at once with edges, one undo step.

### 3D sketch commands › Drawing in a 3D sketch

- [`sketch3d.create`](commands/sketch3d.create.md): Adds a 3D sketch at the timeline marker.
- [`sketch3d.add_point`](commands/sketch3d.add_point.md): A new point.
- [`sketch3d.add_line`](commands/sketch3d.add_line.md): A line.
- [`sketch3d.add_arc`](commands/sketch3d.add_arc.md): An arc, counter-clockwise about its normal.
- [`sketch3d.add_circle`](commands/sketch3d.add_circle.md): A circle with a driving radius dimension.
- [`sketch3d.add_spline`](commands/sketch3d.add_spline.md): A spline through its points, or with degree by its control points.
- [`sketch3d.add_ellipse`](commands/sketch3d.add_ellipse.md): A plane-bound ellipse.
- [`sketch3d.add_rectangle`](commands/sketch3d.add_rectangle.md): A plane-bound rectangle.
- [`sketch3d.add_polygon`](commands/sketch3d.add_polygon.md): A plane-bound regular polygon.
- [`sketch3d.add_text`](commands/sketch3d.add_text.md): A plane-bound text.

### 3D sketch commands › Relations and dimensions of 3D sketches

- [`sketch3d.add_constraint`](commands/sketch3d.add_constraint.md): Adds a relation.
- [`sketch3d.add_dimension`](commands/sketch3d.add_dimension.md): Adds a dimension, driving or driven.
- [`sketch3d.set_dimension`](commands/sketch3d.set_dimension.md): Changes a dimension's value; a driven one becomes driving.
- [`sketch3d.set_driven`](commands/sketch3d.set_driven.md): Makes a dimension driven or driving.
- [`sketch3d.set_construction`](commands/sketch3d.set_construction.md): Makes curves construction curves or ordinary ones.
- [`sketch3d.fix`](commands/sketch3d.fix.md): Fixes points where they are, or removes their Fix.
- [`sketch3d.release_from_plane`](commands/sketch3d.release_from_plane.md): Takes points out of the On Sketch Plane relation.
- [`sketch3d.release_plane`](commands/sketch3d.release_plane.md): Frees plane-bound arcs' and circles' normals.

### 3D sketch commands › Linked references of 3D sketches

- [`sketch3d.detach`](commands/sketch3d.detach.md): Removes points' attachments and their relations with reference curves.
- [`sketch3d.attach`](commands/sketch3d.attach.md): Attaches a point to a source point, or puts it on a source curve or face.
- [`sketch3d.include`](commands/sketch3d.include.md): Makes (or reuses) a source curve's reference curve.
- [`sketch3d.replace_reference`](commands/sketch3d.replace_reference.md): Points an attachment or a reference curve at another source of its kind.

### 3D sketch commands › Editing 3D sketches

- [`sketch3d.remove`](commands/sketch3d.remove.md): Removes relations, dimensions, curves and points.
- [`sketch3d.drag`](commands/sketch3d.drag.md): Pulls points and spline end tangents toward targets as far as the relations allow.
- [`sketch3d.fillet`](commands/sketch3d.fillet.md): Rounds corners between lines.
- [`sketch3d.trim`](commands/sketch3d.trim.md): Removes a piece of a curve up to where the sketch's other curves cross it in space or points lie on it on either side; a curve nothing cuts is deleted.
- [`sketch3d.extend`](commands/sketch3d.extend.md): Extends an open curve at its end nearest to at: a line along its line, an arc along its circle, a spline straight along its end's tangent; to the next curve of the sketch, or to a plane or face,…
- [`sketch3d.break`](commands/sketch3d.break.md): Splits a curve into pieces that all stay: at the crossings and points on either side of at, or at one place.
- [`sketch3d.offset`](commands/sketch3d.offset.md): Copies a chain that lies in one plane aside in that plane, as plain curves; a chain in no one plane is refused.

### 3D sketch commands › Planar sketch to 3D sketch

- [`sketch3d.convert`](commands/sketch3d.convert.md): Turns a planar sketch into a 3D sketch in place.

### 3D sketch commands › Turning a 3D sketch back into 2D

- [`sketch3d.convert_to_2d`](commands/sketch3d.convert_to_2d.md): Turns a 3D sketch whose geometry lies in its plane back into a planar sketch.

### 3D sketch commands › Copy and paste of 3D sketch geometry

- [`sketch3d.paste`](commands/sketch3d.paste.md): Pastes copied sketch geometry (a sketch_fragment answer's fragment, of a 3D or a planar sketch).

### Filament changes at print heights

- [`set_filament_changes`](commands/set_filament_changes.md): Sets the whole schedule of filament changes and pauses of the design or of a print plate.

### Sheets and title blocks › `edit_drawing_title_block`

- [`edit_drawing_title_block`](commands/edit_drawing_title_block.md): Sets a sheet's title block as the title block editor leaves it: its size, lines, fields and images, kept in the sheet's copy of its template, whether the template draws its frame and its title block,…

### Commands › sheet_flange_profile

- [`sheet_flange_profile`](commands/sheet_flange_profile.md): Makes a flange's profile sketch on the wall where the flange puts it (a flange_wall construction plane and a sketch on it, at the marker, one undo step), or moves the plane of the profile the…

### Flex items › Flex commands and queries

- [`flex.add_node`](commands/flex.add_node.md): Adds a node to a Flex item, at an end or between two nodes.
- [`flex.move_node`](commands/flex.move_node.md): Moves a node: a free node to the point, an attached one to the point of its face, edge or point nearest to it (it stays attached).
- [`flex.attach_node`](commands/flex.attach_node.md): Attaches a node to a face, an edge, a point or a port instead, or makes it free in space where it is; give one of on, port and free.
- [`flex.delete_node`](commands/flex.delete_node.md): Deletes a node; the route goes straight from the node before to the node after.
- [`flex.set_twist`](commands/flex.set_twist.md): Sets a node's twist: radians the section is turned about the route there, right hand about the route's direction (a half turn of a flat cable is pi).
- [`flex.set_item`](commands/flex.set_item.md): Sets what a Flex item is: the item written whole or a Flex type's copy (a built-in type by its id: the flex_types query lists them), its section from a sketch, its own bend radii and its fixed…

### Hanging cables › Hanging cable commands and query

- [`flex.hang`](commands/flex.hang.md): Lets a Flex item hang toward the design's direction of gravity: a session that changes nothing in the design until flex.hang_lock.
- [`flex.hang_step`](commands/flex.hang_step.md): Simulates the hanging item for a time, optionally with a point of it held by the pointer; changes only the session (no undo step).
- [`flex.hang_set`](commands/flex.hang_set.md): Changes the hanging item's pins, length or damping, or lets it hang again from its route (one or more of them); changes only the session (no undo step).
- [`flex.hang_lock`](commands/flex.hang_lock.md): Locks the hanging item where it rests: an ordinary Flex item again, one undo step.
- [`flex.hang_cancel`](commands/flex.hang_cancel.md): Ends the hanging session and puts the item back as it was; the design does not change.

### Gravity › Gravity commands and query

- [`gravity.set`](commands/gravity.set.md): Sets the design's direction of gravity, which Flex items hang toward: a vector, or a planar face or a plane (gravity pulls against its normal) or an axis (along it).
- [`gravity.clear`](commands/gravity.clear.md): Takes the design's direction of gravity away; an item that hangs is let go (put back as it was).

### CAM: setups, operations and machines › CAM setup and operation commands

- [`cam_setup_add`](commands/cam_setup_add.md): Adds a CAM setup: one clamping of the stock.
- [`cam_setup_edit`](commands/cam_setup_edit.md): Changes a CAM setup's fields; {"visible"} alone shows or hides its toolpaths.
- [`cam_setup_delete`](commands/cam_setup_delete.md): Deletes a CAM setup with its operations.
- [`cam_setup_move`](commands/cam_setup_move.md): Moves a CAM setup in the order.
- [`cam_operation_add`](commands/cam_operation_add.md): Adds an operation to a CAM setup.
- [`cam_operation_edit`](commands/cam_operation_edit.md): Changes a CAM operation's fields, and with setup moves it into another setup in the same undo step: checked there as it will be, so the changes may name that setup's tool and points profile.
- [`cam_operation_delete`](commands/cam_operation_delete.md): Deletes a CAM operation.
- [`cam_operation_move`](commands/cam_operation_move.md): Moves a CAM operation in its setup's order, or into another setup.
- [`cam_generate`](commands/cam_generate.md): Computes the toolpaths of a setup (every setup when left out) and records each operation's fingerprint.
- [`cam_operation_duplicate`](commands/cam_operation_duplicate.md): Copies a CAM operation with its values and references right after it in its setup (or into another setup at index, checked as a move into it is: its tool on that machine, the flips), named with the…
- [`cam_setup_sort_by_tool`](commands/cam_setup_sort_by_tool.md): Sorts a mill setup's operations by tool, as one undo step, so the program changes tools fewer times: never one ahead of an operation it depends on (an earlier one cutting where it cuts with another…

### CAM: posts, machines and tool libraries

- [`cam_machine_put`](commands/cam_machine_put.md): Puts a machine with its tool library into the design, replacing the machine of its id.
- [`cam_machine_delete`](commands/cam_machine_delete.md): Deletes one of the design's machines; refused while a setup uses it.
- [`cam_tool_put`](commands/cam_tool_put.md): Puts a tool into a machine's tool library, replacing the tool of its number.
- [`cam_tool_delete`](commands/cam_tool_delete.md): Deletes a tool from a machine's tool library.
- [`cam_my_post_put`](commands/cam_my_post_put.md): Puts a post of your own into the design as id, replacing the post of that id (its version one up when it changed); a machine's controller my:<id> then writes with it.
- [`cam_my_post_delete`](commands/cam_my_post_delete.md): Deletes one of the design's posts of your own; refused while a machine or a setup writes with it.
- [`cam_post_record`](commands/cam_post_record.md): Records the program a setup was posted to a file as: the next cam_post compares with it before writing (model_reference {"section": "CAM: posts of your own"}).
- [`cam_machines_put`](commands/cam_machines_put.md): Puts several machines with their tool libraries into the design as one undo step, each replacing the machine of its id, or none when one is refused; the operations on a machine that cut with a…

### Feature definitions › form › Form commands

- [`form.create`](commands/form.create.md): Adds a Form at the timeline marker: a body whose surface is the Catmull-Clark limit surface of a control cage made from a primitive (a solid when the cage is closed, a surface body when open).
- [`form.move`](commands/form.move.md): Moves cage vertices, edges and faces by an offset.
- [`form.rotate`](commands/form.rotate.md): Turns cage vertices, edges and faces about an axis.
- [`form.scale`](commands/form.scale.md): Scales cage vertices, edges and faces about a center.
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

### Form: one edit that turns and moves

- [`form.transform`](commands/form.transform.md): Scales cage vertices, edges and faces along x, y and z about a point, then turns them about x, then y, then z through it, then moves them, as one edit (Edit Form's Transform).

### Form: an edge or loop slid

- [`form.slide`](commands/form.slide.md): Slides a cage edge, or a chain or loop of edges that meet, over the faces beside it: each vertex goes that part of the way along its own edge leading away on the chosen side, so a loop on a curved…

### Flexible subassemblies › Making an occurrence flexible

- [`set_occurrence_flexible`](commands/set_occurrence_flexible.md): Makes an occurrence flexible (its component's joints move in its parent for it alone) or rigid.

### Visibility and display › Folders of the Bodies folder

- [`set_body_folder`](commands/set_body_folder.md): Puts a body in a folder of its component's Bodies folder, or back in the Bodies folder itself.

### Convert to Features

- [`convert_derived_part`](commands/convert_derived_part.md): Convert to Features: a derived part becomes features of its own.

### Render settings › Render shots

- [`add_render_shot`](commands/add_render_shot.md): Adds a shot of the Render workspace: a named camera an image is rendered through.
- [`edit_render_shot`](commands/edit_render_shot.md): Changes the given fields of a shot: name renames it, the camera's fields move it (null: the field's default).
- [`delete_render_shot`](commands/delete_render_shot.md): Deletes a shot of the Render workspace.

### Commands › nest_cut_sheet

- [`nest_cut_sheet`](commands/nest_cut_sheet.md): Nests the parts of a cut sheet by their outlines, the largest first: parts lie in the holes of others where they fit, one with a grain turns only along the sheet's, and the spacing is what is left between two cuts.

### Commands › add_flat_pack

- [`add_flat_pack`](commands/add_flat_pack.md): Turns a box body into the six finger-jointed plates of a laser-cut box (a flat_pack feature) and lays them out on a new cut sheet, nested, in one undo step.

### Commands › add_standard_box

- [`add_standard_box`](commands/add_standard_box.md): Makes a board box of a standard style from its options: board rules, its blank and creases as sketches, a Face and a Fold at every crease, and its Flat Pattern, in one undo step.

### Commands › edit_standard_box

- [`edit_standard_box`](commands/edit_standard_box.md): Changes a standard box's options: its rules, blank and creases are made again and its Face and Folds follow, in one undo step; null takes an option away.

### Commands › add_glue_flap

- [`add_glue_flap`](commands/add_glue_flap.md): Adds a glue flap: a flange whose wall is a trapezoid, its ends slanting in by the taper, made from the flange's profile sketch, in one undo step.

### Auto Constrain of a sketch

- [`sketch.auto_constrain`](commands/sketch.auto_constrain.md): Auto Constrain: adds the relations the geometry has within the tolerances (joined ends, points on curves, tangents, horizontal and vertical, parallel, perpendicular, equal, concentric, symmetric, the…

### Mesh tools for reverse engineering › Mesh sections into sketches

- [`mesh_section`](commands/mesh_section.md): A mesh body's section by a sketch's plane as the sketch's lines, arcs and circles; with count, a series of parallel sections, a new sketch each.

### Folders and order of occurrences › Folders of a component's occurrences

- [`set_occurrence_folder`](commands/set_occurrence_folder.md): Lists an occurrence in a folder of its parent component's occurrences in the browser (organization only; a folder is a name the occurrences in it share, gone when none has it), or in no folder.
- [`rename_occurrence_folder`](commands/rename_occurrence_folder.md): Renames a folder of a component's occurrences in the browser: every occurrence in it takes the new name.
- [`rename_body_folder`](commands/rename_body_folder.md): Renames a folder of a component's Bodies folder in the browser: every body of the component in it takes the new name.
- [`reorder_folder`](commands/reorder_folder.md): Moves a folder of a component in the browser (with `with`, several of the same list, in that order) to a place among the folders of its list; the design keeps the order.

### Folders of sketches and construction

- [`set_sketch_folder`](commands/set_sketch_folder.md): Lists a sketch or 3D sketch in a folder of its component's Sketches folder in the browser (organization only; a folder is a name the sketches in it share, gone when none has it), or in the Sketches folder itself.
- [`rename_sketch_folder`](commands/rename_sketch_folder.md): Renames a folder of a component's Sketches folder in the browser: every sketch in it takes the new name.
- [`set_construction_folder`](commands/set_construction_folder.md): Lists construction geometry (a plane, axis, point, coordinate system or curve feature) in a folder of its component's Construction folder in the browser (organization only), or in the Construction folder itself.
- [`rename_construction_folder`](commands/rename_construction_folder.md): Renames a folder of a component's Construction folder in the browser: everything in it takes the new name.

### Folders and order of occurrences › The order of sibling occurrences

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

### Airfoils in a sketch

- [`sketch.airfoil`](commands/sketch.airfoil.md): Airfoil: a NACA airfoil section (four-digit, five-digit, modified four-digit, 6-series or 6A-series), or the section of an airfoil file given by its text (profile {type: file, text}), drawn from its…
- [`sketch.edit_airfoil`](commands/sketch.edit_airfoil.md): Edit Airfoil: changes the values given, the others stay.

### Decals

- [`set_decal_visible`](commands/set_decal_visible.md): Shows or hides a decal.
- [`rename_decal`](commands/rename_decal.md): Renames a decal.
- [`delete_decal`](commands/delete_decal.md): Deletes a decal.

### BUILD: profile assemblies › End caps

- [`build_end_cap`](commands/build_end_cap.md): Closes ends of profiles cut to length (tubes, bars, slot profiles) with plates of their outer sections, each cap a part of its own joined to its end; an end that has a cap has it changed.

### Piping

- [`build_piping`](commands/build_piping.md): Places a piping component of the libraries on this computer (pipe, elbow, tee, reducer, flange and so on), joined by one of its ends to the picked end of a placed one, a round end, a hole, a flat…
- [`build_piping_edit`](commands/build_piping_edit.md): Changes a placed piping component: its choices (another size, shape or component), angle, depth and length; it stays joined to what it is on and to what is joined to it.
- [`build_piping_remove`](commands/build_piping_remove.md): Removes a placed piping component with what was placed with it: its joint, its bound length, the welds with the component before it and the bolts, washers and nuts in its holes.

### Exploded views › Explode view commands and queries

- [`add_explode_view`](commands/add_explode_view.md): Adds an explode view of an assembly component: steps that move occurrences apart along directions and/or turn them about axes, each after the earlier ones, with trail lines back to where they were.
- [`edit_explode_view`](commands/edit_explode_view.md): Changes an explode view: renames it, replaces its steps, adds, changes, removes or moves one, or turns every step's trail lines on or off.
- [`remove_explode_view`](commands/remove_explode_view.md): Removes an explode view; the design stays as it is.
- [`auto_explode`](commands/auto_explode.md): Auto Explode: steps that move the chosen occurrences (the component's top-level ones by default) out from the assembly's center, each along a slider or cylindrical joint's axis where one lets it…

### Weld symbols on drawing views › `propose_drawing_welds`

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

### Point clouds › Align a point cloud

- [`align_point_cloud`](commands/align_point_cloud.md): Moves a point cloud onto a body (its faces, or some of them), a mesh body or another cloud: from where it is, from picked point pairs or from its shape, refined by the best fit (iterative closest…

### Point clouds › Filter a point cloud

- [`filter_point_cloud`](commands/filter_point_cloud.md): Makes a new point cloud of a cloud's points without its outliers and noise and cropped by a box or a lasso; the cloud it came from is kept, hidden.

### Point clouds › Reconstruct a mesh from a point cloud

- [`reconstruct_point_cloud`](commands/reconstruct_point_cloud.md): Builds a closed mesh of a point cloud (normals estimated, a signed distance from their tangent planes meshed) as a new mesh body in the cloud's component.

### Profiles › Profile Boundary

- [`sketch.set_profile_boundary`](commands/sketch.set_profile_boundary.md): Profile Boundary: curves of the face outline a sketch got when it was made (a projection marked automatic) bound profiles as the user's own curves do, or no longer.

### Gear Drive

- [`add_gear_drive`](commands/add_gear_drive.md): Adds a gear drive in one undo step: a component of its own holding each moving member (gears, a planetary set's carrier) as a component on a revolute joint (a rack on a slider, the fixed member on a…
- [`edit_gear_drive`](commands/edit_gear_drive.md): Makes a gear drive again from a changed definition, in one undo step; its component and occurrence stay.

### Replace Component

- [`replace_component`](commands/replace_component.md): Replaces a component with a library's component or with another component of the design, in all its occurrences or the one picked: the occurrences keep their ids, places and joints, and what named…

### Simulation studies

- [`add_simulation_study`](commands/add_simulation_study.md): Adds a simulation study of bodies of the design: their supports, loads, load cases, material overrides and mesh and solver settings, kept with the design.
- [`edit_simulation_study`](commands/edit_simulation_study.md): Changes a simulation study: each part given replaces the study's.
- [`delete_simulation_study`](commands/delete_simulation_study.md): Deletes a simulation study.
- [`copy_simulation_study`](commands/copy_simulation_study.md): Copies a simulation study: a new study with the same type, bodies, settings, materials, supports, loads, contacts and probes, without its mesh and results.
- [`solve_simulation_study`](commands/solve_simulation_study.md): Solves a simulation study once its check finds nothing (simulation_check): each body meshed by the analysis mesher (quadratic tetrahedra; a body that cannot be meshed is named with the reason), then…

### Image references › Trace Image

- [`trace_image_reference`](commands/trace_image_reference.md): Trace Image: an image reference that lies on the sketch's plane (or a plane parallel to it) traced into the sketch's own lines, arcs, circles and splines, one undo step; the image is not changed.…

### Panel joints

- [`build_panel_joint`](commands/build_panel_joint.md): Joins a BUILD panel's edge that lies on another BUILD part's face: the other part loses a dado, a rabbet or a groove (kept in its cuts), and the panel's width or height grows by the depth so that the…

### Purchased items of a design

- [`add_purchased_item`](commands/add_purchased_item.md): Adds a purchased item to the design: something bought or cut beside its bodies (magnets, a pin cut from filament, screws), listed by the bill of materials as a purchased row of the design, and of…
- [`edit_purchased_item`](commands/edit_purchased_item.md): Changes a purchased item of the design; what is left out stays.
- [`remove_purchased_item`](commands/remove_purchased_item.md): Removes a purchased item of the design.

### A body's print orientation

- [`set_print_orientation`](commands/set_print_orientation.md): Sets how a body lies on the print bed: a planar face of it that goes down, or a direction in the body's own coordinates that points down onto the bed (it needs no face, so it stays where an option of…

### Casework

- [`add_casework`](commands/add_casework.md): Makes a cabinet, a box or a drawer of wooden panels in one undo step (Casework Cabinet, Box or Drawer): each panel a Box feature and a body named after the part (Left Side, Shelf 1, Back, Lid, Drawer…

### CAM: Copies of operations and setups

- [`cam_operations_paste`](commands/cam_operations_paste.md): Puts copies of CAM operations into a setup, as one undo step: this design's (operations) with their picks (a points profile only within its setup), or another design's (copied) without what names…
- [`cam_setup_paste`](commands/cam_setup_paste.md): Makes a copy of a CAM setup with its operations, toolpath patterns and manual G-code, last among the setups, as one undo step: a setup of this design (setup) whole, or another design's (copied)…

### Components and occurrences › A component's chosen color

- [`set_component_color`](commands/set_component_color.md): Gives a component (not the root) one of the application's eight component palette colors, which its Browser rows, timeline band, Component Colors and section caps take, or the automatic color again.

### Section hatching per body

- [`edit_drawing_hatch`](commands/edit_drawing_hatch.md): A section's hatching of a body or an occurrence on the sheet of a view: its angle, its spacing, or not sectioned (drawn whole, unhatched); the same in every view of the sheet.

### Simulation: contacts between bodies

- [`find_simulation_contacts`](commands/find_simulation_contacts.md): Finds a simulation study's bonded contacts again: the faces of different bodies within the contact tolerance of each other, one row per pair of bodies that touch; rows added by hand are kept.

### Commands › set_bend_order

- [`set_bend_order`](commands/set_bend_order.md): Sets the order a sheet-metal body's bends are made in, kept with its Flat Pattern (made with a new one's settings when the body has none): the bends given take the numbers from first on in the order…

### Sheets

- [`move_drawing_sheet`](commands/move_drawing_sheet.md): Moves a sheet with its views and annotations to another place in its drawing; the other sheets keep their order around it.
- [`renumber_drawing_sheets`](commands/renumber_drawing_sheets.md): Renames each sheet named Sheet and digits to Sheet and its place in the drawing, from 1; other names stay and their places count.
- [`duplicate_drawing_sheet`](commands/duplicate_drawing_sheet.md): Adds a copy of a sheet right after it: its setup and copies of its views, annotations, text notes and lines at the same places, each with a fresh id; a copied section's, detail's or datum label's…

### Properties › Property value formats

- [`set_physical_decimals`](commands/set_physical_decimals.md): Sets how many decimals the design shows masses, areas and volumes with in Physical Properties and in drawing title blocks, rounded in the unit shown (1.2 kg with 2 decimals reads 1.20 kg).
- [`set_thousands_separator`](commands/set_thousands_separator.md): Turns the design's thousands separator of property values on or off: numbers and quantities of 1000 and more are shown with their digits grouped by three (1,234.500 kg; 1.234,500 kg on a drawing with…

### Feature definitions › reference_faces, reference_edges › Linked and detached references

- [`detach_reference`](commands/detach_reference.md): Detach a Reference Geometry (reference_faces) or Reference Edges from its sources: it keeps the body or curve it has now and no longer follows them; one undo step.
- [`link_reference`](commands/link_reference.md): Link a detached Reference Geometry (reference_faces) or Reference Edges to its sources again; refused with what to select again when a source cannot be read, the reference then stays detached; one undo step.

### Visibility and display › Selectable bodies, sketches and occurrences

- [`set_selectable`](commands/set_selectable.md): Selectable of a body's or a sketch's row: whether the view picks the item's geometry in one occurrence; it stays shown as its light bulb says.

### Point clouds › Survey point clouds

- [`extract_contours`](commands/extract_contours.md): Makes the contour lines of a point cloud's ground (design Z up) as sketches, one on a horizontal plane at each elevation of the interval between the ground's lowest and highest heights, from every…

### Properties › Property forms

- [`save_property_form`](commands/save_property_form.md): Saves a property form: a new one, or the form of that name replaced in its place.
- [`remove_property_form`](commands/remove_property_form.md): Removes a property form; the properties it filled in stay.
- [`apply_property_form`](commands/apply_property_form.md): Applies a property form to a component, occurrence or body: every field is checked first, and a blank required field or a value that does not fit its editor refuses the whole form, naming the fields.
- [`import_property_forms`](commands/import_property_forms.md): Reads the forms of a forms file (the property_forms query's file) into the design: each one new, or replacing the form of its name.

### Values › Fractional inch display and input

- [`set_length_display`](commands/set_length_display.md): Sets how the design shows lengths in sketch dimension values and Measure: decimals of its length unit (the default), fractional inches (122 1/2") or feet and fractional inches (10' 2 1/2"), rounded to 1/64 inch.

### Geometry of other components › Assembly projections and Freeze Projection

- [`sketch.freeze_projection`](commands/sketch.freeze_projection.md): Freeze Projection: the linked projections and assembly projections that list any of the entities no longer follow their sources; all their entities stay where they are, reference geometry with the Fix constraint.
- [`update_assembly_projections`](commands/update_assembly_projections.md): Moves the entities of the design's assembly projections linked to an assembly to the curves its document gave (the assembly_projection_sources query of that assembly, its requests from this design's…

### Assembly datums and patterns › Release a copy from its pattern

- [`release_pattern_copy`](commands/release_pattern_copy.md): Releases one copy made by a Rectangular, Circular or Path Pattern, a Mirror or a Pattern at Points of components: it becomes an ordinary occurrence at its current placement, which can be moved,…

### Assembly datums and patterns › Freeze a datum in place

- [`freeze_datum`](commands/freeze_datum.md): Freeze in Place: a construction plane, axis or point that references other components' geometry is fixed where it is now and keeps no reference to them, so it stays when they are deleted.

### Copying and pasting drawing items

- [`paste_drawing_items`](commands/paste_drawing_items.md): Pastes the items a copy_drawing_items query gave onto a sheet of a drawing, each with a fresh id: moved by offset, or with their anchor at at; in place when neither is given.

### Assembly poses and positions › Assembly Pose

- [`set_assembly_pose`](commands/set_assembly_pose.md): Turns an occurrence's Assembly Pose on or off for this session.
- [`pose_occurrence`](commands/pose_occurrence.md): Moves an occurrence that no joint, constraint or rigid group holds from where it is shown, for this session only: its pose.
- [`reset_assembly_pose`](commands/reset_assembly_pose.md): Takes an occurrence's pose away: it shows where it is built again; its Assembly Pose stays on.
- [`pose_by_move`](commands/pose_by_move.md): Poses the occurrences a move_occurrence definition moves where it would put them, for this session, without adding the Move (Pose Component).

### The history of drag poses

- [`pose_occurrences`](commands/pose_occurrences.md): Moves occurrences that no joint, constraint or rigid group holds together from where they are shown, for this session only: a drag's release, as pose_occurrence for each, all or none.
- [`undo_pose`](commands/undo_pose.md): Takes the newest pose_occurrences back, unless a step of the design came after it (undo takes that one): each occurrence posed as it was before, or not posed.
- [`redo_pose`](commands/redo_pose.md): Makes the pose that undo_pose took back last again, unless a step of the design comes first (redo).

### Update Link's preview and Re-attach

- [`reattach_feature`](commands/reattach_feature.md): Re-attach: a feature (a joint, a constraint, any feature) whose faces a linked design read again could not find takes the faces proposed for them (the reattach_proposal query), everything else of it…

### Nest Parts

- [`nest_parts`](commands/nest_parts.md): Nests parts of the design on stock sheets for a CNC router and keeps the layout with the design: each part seen along its machined face, its outer outline packed on the stock with the spacing between…
- [`delete_nest`](commands/delete_nest.md): Deletes a nest with its sheets' setups.

### Assembly poses and positions › Positions of an assembly

- [`capture_assembly_position`](commands/capture_assembly_position.md): Capture Position: keeps the values of the joints' free motions (but those a motion link or an expression of other parameters drives) and of chosen parameters as a named Position of the assembly.
- [`recapture_assembly_position`](commands/recapture_assembly_position.md): Captures a Position again where the design is now, keeping its id and name, so that the projections made in it follow.
- [`rename_assembly_position`](commands/rename_assembly_position.md): Renames a Position; the projections made in it keep it.
- [`delete_assembly_position`](commands/delete_assembly_position.md): Deletes a Position.
- [`show_assembly_position`](commands/show_assembly_position.md): Show Position: drives the design's joints to a Position's values and sets its parameters, as one undo step.
- [`set_projection_position`](commands/set_projection_position.md): Changes the Position a linked projection of another component's body sees its source in; position left out or null: the design as it is.

### Simulation: bolts found on the design

- [`find_simulation_bolts`](commands/find_simulation_bolts.md): Finds a simulation study's bolts: each study body that is an inserted library fastener with a nominal diameter and length (M5x20) or has a modeled external thread, and whose shank passes through…

### Shop drawings

- [`add_shop_drawings`](commands/add_shop_drawings.md): Makes shop drawings of the wooden parts in one undo step (Shop Drawings Drawing1): a drawing with a sheet per part, named after it, with a base view looking at its largest face, the views right of it…

### Discard History

- [`discard_history`](commands/discard_history.md): Discard History: the bodies a component's timeline leaves become bodies of one new base feature and the sketches, construction geometry and modeling features that made them are removed; what refers…

### Printable Circle: sketch.printable_circle

- [`sketch.printable_circle`](commands/sketch.printable_circle.md): Printable Circle: the profile of a hole printed lying down, a circle with a pointed cap.

### Projections › Projection Link and reused geometry

- [`sketch.set_projection_link`](commands/sketch.set_projection_link.md): Projection Link: the Project results that list any of the entities follow their sources again (linked true) or keep their geometry where it is, fixed reference geometry, with their sources remembered…

### Commands › clone_body

- [`clone_body`](commands/clone_body.md): Clone Body: a copy of a body at the timeline marker that becomes the only body of a new component inside the body's component, where the body is, with its own occurrence.

### Library textures

- [`embed_library_texture`](commands/embed_library_texture.md): Embeds a texture set in the design for a library appearance: the look then shows that texture in this design, which keeps it.

### Commands › paste_bodies

- [`paste_bodies`](commands/paste_bodies.md): Paste: bodies the copy_bodies query copied (from this design or another) as the bodies of one new base feature in the active component, at the timeline marker, each placed in the active component's…

### Components copied into another design › paste_components

- [`paste_components`](commands/paste_components.md): Paste New of components the copy_components query copied from another design: independent copies in the active component, at the timeline marker, with their nested components, names, placements,…

### Mount Component

- [`build_mount_setup`](commands/build_mount_setup.md): Gives a component of the design its mount setup for Mount Component: the flat face it lies on and its mount holes, picked on its bodies, stored as mount:<name> joint origins of the component (a face…
- [`build_mount_refresh`](commands/build_mount_refresh.md): Brings a mounted component's holes along after a later timeline step moved it: its linked points and holes move to the marker, so that they are cut where it is now.
- [`build_mount_dissolve`](commands/build_mount_dissolve.md): Dissolves a mount: the mounted component's Build record is dropped and everything the mount made is kept as it is (the component's joint, the linked points, the holes, the screws, washers and nuts as…
- [`build_mount_remove`](commands/build_mount_remove.md): Removes a mount and keeps its component: everything the mount made goes (the joint that placed the component, the linked points, the holes cut into the profile, the screws, washers and nuts), with…
- [`build_mount_take_out`](commands/build_mount_take_out.md): Takes one mount out of the operation that made it with others (a Count set, a pattern's copies or one panel's series; build_mounts' operation): it becomes a mount of its own, with its place, joint,…

### A body's grain direction

- [`set_body_grain`](commands/set_body_grain.md): Sets the way a body's wood grain runs: a direction in the body's own coordinates (the coordinates of the component its shape is modeled in), kept as a unit vector; without along it is cleared and the…

### Flatten Board and Bend Again: `flatten_board`, `bend_again`, `switch_board`

- [`switch_board`](commands/switch_board.md): Switches a board that a Bend Board bent to flat or bent at the timeline marker, in one undo step: it adds a Flatten Board or a Bend Again, or takes the last one back when nothing has used the board since.

### Joints › Joints drawn in the view

- [`set_joint_shown`](commands/set_joint_shown.md): The eye of a joint's or an as-built joint's row: its frames drawn in the view, display state the design keeps.

### Topology studies

- [`make_simulation_topology_body`](commands/make_simulation_topology_body.md): Makes a topology optimization's shape a solid body of the design: its current results' densities as a surface at the threshold, smoothed, added as a mesh body and converted to a solid (Convert Mesh,…

### Simulation: an optimized infill

- [`use_simulation_infill`](commands/use_simulation_infill.md): Uses a print strength study's optimized infill in the design: its own print values and the wall loops chosen go into its body's print settings, and the zones become the body's Infill Zones feature…

### Simulation: cooling

- [`use_simulation_cooling`](commands/use_simulation_cooling.md): Gives a thermal study the heat transfer coefficients a solved cooling study found: one convection for each face that gives heat to the air, on the bodies both studies have.

### Projections › Project Sketch Again

- [`sketch.project_sketch_again`](commands/sketch.project_sketch_again.md): Project Sketch Again: the linked projection of a whole earlier sketch (one projection per curve, also of another component's sketch through its occurrence) brought up to date with it: curves added to…

### Mount Component: a shaft into a hole

- [`build_mount_shaft`](commands/build_mount_shaft.md): Mounts a component as a shaft into a hole of any body of the design: its round face (or its shaft mount frame) goes coaxially into the hole's round wall or rim, its tip into the hole from the side…

### Components and occurrences › Component commands and queries › Occurrences and placements in commands

- [`delete_set`](commands/delete_set.md): Deletes components, bodies, features and Build operations together in one undo step, or nothing when one of them cannot be deleted here.

### Parameter commands and queries › Move to User Parameters

- [`move_to_user_parameters`](commands/move_to_user_parameters.md): Moves model parameters (a feature's value, a sketch dimension's) to the user parameters in one undo step that recomputes nothing: each keeps its name, expression and value, and the value that used it uses it by name.

### 2D drafting › Model space and paper spaces › `drafting_add`

- [`drafting_add`](commands/drafting_add.md): Adds 2D drafting entities to a drawing's model space, or with sheet to that sheet's paper space, in one undo step.

### 2D drafting › Model space and paper spaces › `drafting_modify`

- [`drafting_modify`](commands/drafting_modify.md): Replaces entities of a drawing's model space, or with sheet of that sheet's paper space, in one undo step: each whole, named by its handle, its layer kept when left out.

### 2D drafting › Model space and paper spaces › `drafting_erase`

- [`drafting_erase`](commands/drafting_erase.md): Erases entities of a drawing's model space, or with sheet of that sheet's paper space, by their handles, in one undo step.

### 2D drafting › Drawing units and header variables › `drafting_units`

- [`drafting_units`](commands/drafting_units.md): Sets a drawing's 2D drafting unit and formats in one undo step: the unit its model space's lengths are in, which the drafting commands and queries take and give (a sheet's paper space stays in…

### 2D drafting: Dimension on the Model tab

- [`drafting_command_line`](commands/drafting_command_line.md): Gives the design's drafting command line one input, as a person types it in a drawing: input text starts a command by its id, name or alias (line, l) or answers the running command's prompt (a point…

### 2D drafting › The command line as a JSON command › `drafting_aliases`

- [`drafting_aliases`](commands/drafting_aliases.md): Reads a drafting alias file into the design's command line: a line `alias, command` each over the classic aliases; # starts a comment.

### 2D drafting › The user's hatch pattern file › `drafting_hatch_patterns`

- [`drafting_hatch_patterns`](commands/drafting_hatch_patterns.md): Reads the user's hatch pattern file, a .pat definition file (*NAME, description; then angle, x, y, dx, dy[, dashes] lines in millimeters; ; starts a comment): its patterns are found before MitCad's…

### 2D drafting › Snaps and tracking › `drafting_snap_settings`

- [`drafting_snap_settings`](commands/drafting_snap_settings.md): Sets a drawing's snaps in one undo step: whether the running object snaps are on and which run, object snap tracking, polar tracking and its increment angle, ortho, and snapping to the grid with its spacing.

### 2D drafting › Layers, line types and the Properties palette › `drafting_add_layer`

- [`drafting_add_layer`](commands/drafting_add_layer.md): Adds a layer to a drawing's 2D drafting, white, continuous, the default line weight, on, thawed, unlocked, plotted, in one undo step.

### 2D drafting › Layers, line types and the Properties palette › `drafting_edit_layer`

- [`drafting_edit_layer`](commands/drafting_edit_layer.md): Changes a layer of a drawing's 2D drafting in one undo step: the fields given, checked all first.

### 2D drafting › Layers, line types and the Properties palette › `drafting_current_layer`

- [`drafting_current_layer`](commands/drafting_current_layer.md): Makes a layer of a drawing's 2D drafting current, the layer new entities are drawn on, in one undo step: a layer by name or handle, or the layer of an entity (of sheet's paper space, else the model space).

### 2D drafting › Layers, line types and the Properties palette › `drafting_isolate_layers`

- [`drafting_isolate_layers`](commands/drafting_isolate_layers.md): Isolates layers of a drawing's 2D drafting in one undo step: the layers given and those of the entities given on and thawed, every other layer off; the current layer becomes the first of them unless it is one.

### 2D drafting › Layers, line types and the Properties palette › `drafting_unisolate_layers`

- [`drafting_unisolate_layers`](commands/drafting_unisolate_layers.md): Gives a drawing's layers back the states they had before drafting_isolate_layers, in one undo step; refused when no layers are isolated.

### 2D drafting › Layers, line types and the Properties palette › `drafting_layer_previous`

- [`drafting_layer_previous`](commands/drafting_layer_previous.md): Layer Previous: gives a drawing's layers back the states (on, frozen, locked, plot, color, line type, line weight) and the current layer they had before the last change of their states in this…

### 2D drafting › Layers, line types and the Properties palette › `drafting_match_layer`

- [`drafting_match_layer`](commands/drafting_match_layer.md): Layer Match: moves entities of a drawing's model space, or with sheet of that sheet's paper space, onto a layer given by name or handle, or onto another entity's layer, in one undo step.

### 2D drafting › Layers, line types and the Properties palette › `drafting_load_linetype`

- [`drafting_load_linetype`](commands/drafting_load_linetype.md): Loads line types from the drawing's line type library (the ISO set for a metric drawing, the imperial one for inches and feet) by name, in one undo step; one the drawing has already stays.

### 2D drafting › Layers, line types and the Properties palette › `drafting_line_display`

- [`drafting_line_display`](commands/drafting_line_display.md): Sets a drawing's line type scales and whether line weights are shown, in one undo step.

### 2D drafting › Layers, line types and the Properties palette › `drafting_viewport_layers`

- [`drafting_viewport_layers`](commands/drafting_viewport_layers.md): Freezes or thaws layers in one model space viewport only, in one undo step: its view's frozen_layers.

### 2D drafting › Layers, line types and the Properties palette › `drafting_set_properties`

- [`drafting_set_properties`](commands/drafting_set_properties.md): Sets properties of entities of a drawing's model space, or with sheet of that sheet's paper space (the Properties palette), in one undo step: their layer, color, line type, line weight, line type…

### 2D drafting › Layers, line types and the Properties palette › `drafting_match_properties`

- [`drafting_match_properties`](commands/drafting_match_properties.md): Match Properties: copies a source entity's properties onto entities of the same space, in one undo step: the general ones (layer, color, linetype, lineweight, linetype_scale, transparency,…

### 2D drafting: Quick Select and Image Adjust

- [`drafting_select`](commands/drafting_select.md): Changes the selection of a drawing's model space or a sheet's paper space, which a drafting command started takes: a click (the entity nearest to at within tolerance; cycle goes through overlapping…

### 2D drafting › Texts, multileaders, tables and text styles › `drafting_add_text_style`

- [`drafting_add_text_style`](commands/drafting_add_text_style.md): Adds a text style to a drawing's 2D drafting as Standard is: the sheets' font, each text's own height, width factor 1, upright, in one undo step.

### 2D drafting › Texts, multileaders, tables and text styles › `drafting_edit_text_style`

- [`drafting_edit_text_style`](commands/drafting_edit_text_style.md): Changes a text style of a drawing's 2D drafting in one undo step: the fields given, checked all first.

### 2D drafting › Blocks › `drafting_define_block`

- [`drafting_define_block`](commands/drafting_define_block.md): Defines a 2D drafting block of entities of a drawing's model space or a sheet's paper space, in their draw order, with the base point its references are placed by; its attribute definitions (ATTDEF…

### 2D drafting: a block from a list or a file

- [`drafting_insert_block`](commands/drafting_insert_block.md): Inserts a reference of a 2D drafting block on top of a drawing's model space or a sheet's paper space: its insertion point, scale, rotation and a rectangular array of copies, and its attributes'…

### 2D drafting › Blocks › `drafting_set_attributes`

- [`drafting_set_attributes`](commands/drafting_set_attributes.md): Sets attribute values of a 2D drafting block reference by tag.

### 2D drafting › Blocks › `drafting_explode`

- [`drafting_explode`](commands/drafting_explode.md): Explodes 2D drafting block references into their blocks' entities, placed where the references show them, every copy of an array, keeping the look: an entity on layer 0 goes onto the reference's…

### 2D drafting › Blocks › `drafting_edit_block`

- [`drafting_edit_block`](commands/drafting_edit_block.md): Opens a 2D drafting block for editing in place: its entities are copied into the space where a reference shows them (reference), or at the block's own coordinates (block), to edit with every drafting…

### 2D drafting › Blocks › `drafting_close_block`

- [`drafting_close_block`](commands/drafting_close_block.md): Closes the 2D drafting block edited in place: saved, its working entities and those drawn since it opened become the block's entities and every reference follows; or discarded.

### 2D drafting › The command line's clipboard › `drafting_paste`

- [`drafting_paste`](commands/drafting_paste.md): Pastes a drafting clip (from the drafting_copy query, or the clipboard a drafting_command_line copy gave) into a drawing's model space, or with sheet into that sheet's paper space, as one undo step:…

### 2D drafting › Annotation scaling › `drafting_annotation_scale`

- [`drafting_annotation_scale`](commands/drafting_annotation_scale.md): Sets a drawing's current annotation scale ($CANNOSCALE) in one undo step: a scale of its scale list, by name or ratio.

### 2D drafting › Annotation scaling › `drafting_scale_list`

- [`drafting_scale_list`](commands/drafting_scale_list.md): Edits a drawing's scale list in one undo step: the standard list of its measurement back first (reset), then scales added (typed 1:25 or 3/8" = 1'-0") and taken out by name.

### 2D drafting › Annotation scaling › `drafting_object_scales`

- [`drafting_object_scales`](commands/drafting_object_scales.md): Edits the annotation scales of entities of a drawing's space in one undo step: makes them annotative at the current scale or not, adds scales of the list, takes scales (each keeps one), and puts…

### 2D drafting › Plotting › `drafting_page_setup`

- [`drafting_page_setup`](commands/drafting_page_setup.md): Sets how a sheet of a drawing plots in Export Drawing's PDF and SVG and in printing, in one undo step: the defaults back first (reset), then a page setup of the drawing's file (from), then the fields given.

### 2D drafting › Plotting › `drafting_plot_style_table`

- [`drafting_plot_style_table`](commands/drafting_plot_style_table.md): Makes, edits or takes out a plot style table of a drawing, in one undo step: remove, then create, then edit of table (the one made when left out; MitCad's own monochrome.ctb or grayscale.ctb edited…

### 2D drafting › A dimension style's own variables › `drafting_edit_dim_style`

- [`drafting_edit_dim_style`](commands/drafting_edit_dim_style.md): Sets dimension variables of a drawing's 2D drafting dimension style in one undo step, by their DXF names: DIMTXT, DIMASZ, DIMEXO, DIMEXE, DIMGAP, DIMSCALE, DIMDEC, DIMZIN, DIMTOL with DIMTP and…

### 2D drafting › Drafting constraints › `drafting_add_constraint`

- [`drafting_add_constraint`](commands/drafting_add_constraint.md): Adds a constraint to entities of a drawing's 2D drafting and solves its group, one undo step.

### 2D drafting › Drafting constraints › `drafting_edit_constraint`

- [`drafting_edit_constraint`](commands/drafting_edit_constraint.md): Changes a dimensional constraint of a drawing's 2D drafting, one undo step: its expression (its group solved again with the new value, refused when the geometry cannot reach it), its name (the…

### 2D drafting › Drafting constraints › `drafting_delete_constraints`

- [`drafting_delete_constraints`](commands/drafting_delete_constraints.md): Deletes constraints of a drawing's 2D drafting, one undo step: those named, and every constraint on the entities given; the entities stay.

### 2D drafting › Drafting constraints › `drafting_convert_dimensions`

- [`drafting_convert_dimensions`](commands/drafting_convert_dimensions.md): Converts associative dimensions of a drawing's 2D drafting into annotational dimensional constraints of their values, styles and text places, one undo step; the dimensions go.

### 3D sketch commands › Mirrors and patterns in a 3D sketch

- [`sketch3d.mirror`](commands/sketch3d.mirror.md): Mirrored copies of points and curves across a plane, bound to their originals.
- [`sketch3d.rectangular_pattern`](commands/sketch3d.rectangular_pattern.md): Copies of points and curves along one to three directions, bound to their originals.
- [`sketch3d.circular_pattern`](commands/sketch3d.circular_pattern.md): Copies of points and curves about an axis and a second one, bound to their originals.
- [`sketch3d.edit_pattern`](commands/sketch3d.edit_pattern.md): Changes a Mirror's plane, or a pattern's directions or axes, counts and values; what is left out stays.

### Optimize Design: unused resources

- [`remove_unused_resources`](commands/remove_unused_resources.md): Removes items the design keeps that nothing in it uses, as the unused_resources query lists them, in one undo step (Optimize Design) that recomputes nothing.

### Lines of a view › Hidden and tangent edges per body

- [`edit_drawing_body_edges`](commands/edit_drawing_body_edges.md): Hidden and tangent edges per body in a view: whether the hidden lines and the tangent lines of a body, or of every body an occurrence places, are drawn, whatever the view's Hidden Edges and Tangent Edges say.

### Separating a joint

- [`sketch.separate_point`](commands/sketch.separate_point.md): Separates a joint: the curves whose ends share the point get ends of their own at the same place (all but the first in the sketch's order, or only the curves named; the others keep the point), and…

### Simplify Spline

- [`sketch.simplify_spline`](commands/sketch.simplify_spline.md): Simplify Spline: one open or closed spline (fit points, or control points, rational too) loses the points its shape does not need, changed in place (same id, kind, degree and rationality, no new point).

### Table formats kept in the sheet template

- [`save_drawing_table_format`](commands/save_drawing_table_format.md): Save Format to Template: a Bill of Materials', a Hole Table's or a Bend Table's format (every setting but its place, its dock when docked, its letters' height) kept for its kind in its sheet's copy…
- [`apply_drawing_table_format`](commands/apply_drawing_table_format.md): Apply Template Format: a table placed before takes its sheet template's format for its kind, every setting and its letters' height, its rows from its own view; it stays where it is unless the format is docked.

### Inspection balloons and tables

- [`add_inspection_balloons`](commands/add_inspection_balloons.md): Inspection Balloon: numbers dimensions and other annotations on any of the drawing's sheets for an inspection report, each with its item number in a hexagon on a short leader; the numbers run on over…
- [`renumber_inspection_balloons`](commands/renumber_inspection_balloons.md): Renumber Inspection Balloons: the drawing's inspection items numbered from 1 without gaps in the order of their numbers; a balloon whose dimension or annotation was deleted is taken away first, with…
- [`add_fiducial`](commands/add_fiducial.md): Fiducial: an inspection item's number in a triangle, placed freely on a sheet or on a view it then moves with; the inspection table's Fiducial column gives its sheet and zone, the one the sheet's…
- [`add_inspection_table`](commands/add_inspection_table.md): Inspection Table: one row per inspection balloon of the drawing, on whatever sheet: its item, name, dimension, tolerance, fiducials, and blank cells to fill in by hand (fields of the exported PDF's…

### 2D drafting › Sketch interop › `drafting_from_sketch`

- [`drafting_from_sketch`](commands/drafting_from_sketch.md): Copies a 2D sketch's curves into a drawing's model space, or with sheet into that sheet's paper space, as one undo step: lines, circles, arcs, ellipses and splines as the drafting entities of their…

### 2D drafting › Sketch interop › `drafting_to_sketch`

- [`drafting_to_sketch`](commands/drafting_to_sketch.md): Pastes a drafting clip (from the drafting_copy query, the clipboard a drafting_command_line copy gave, or a sketch_fragment's clip) into a 2D sketch through the sketch's own DXF import, as one undo…

### 2D drafting › Dynamic blocks and external references › `drafting_detach_xref`

- [`drafting_detach_xref`](commands/drafting_detach_xref.md): Detaches an external reference of a drawing's 2D drafting, one undo step: its block, every reference of it in the spaces and the blocks, and the layers, styles and blocks its drawing brought that nothing else uses go.

### 2D drafting › Dynamic blocks and external references › `drafting_set_visibility_state`

- [`drafting_set_visibility_state`](commands/drafting_set_visibility_state.md): Sets the visibility state a dynamic block's reference shows, one undo step: the reference then shows a new anonymous block of the dynamic block's entities that the state shows; the state's name is…

### 2D drafting › Purge, audit and overkill › `drafting_purge`

- [`drafting_purge`](commands/drafting_purge.md): Removes what nothing in a drawing uses, round after round (a block only an unused block held, then its layers and styles), as one undo step: layers, line types, text, dimension, multiline,…

### 2D drafting › Purge, audit and overkill › `drafting_audit`

- [`drafting_audit`](commands/drafting_audit.md): Finds what is wrong in a drawing (entities on missing layers or with missing line types, styles or blocks, invalid geometry, blocks holding themselves, references to missing entities, constraints on…

### 2D drafting › Purge, audit and overkill › `drafting_overkill`

- [`drafting_overkill`](commands/drafting_overkill.md): Removes duplicates among entities of a drawing's model space, or with sheet a sheet's paper space, as one undo step: entities agreeing within tolerance and in their properties (those ignored aside),…

### 2D drafting › Dynamic block values › `drafting_set_dynamic_value`

- [`drafting_set_dynamic_value`](commands/drafting_set_dynamic_value.md): Sets a dynamic block reference's value of a parameter of its block, one undo step, keeping its other values: a distance, an XY parameter's two, a flip's state, the visibility state or a lookup row.

### 2D drafting › Layer delete, merge and states › `drafting_delete_layers`

- [`drafting_delete_layers`](commands/drafting_delete_layers.md): Deletes layers of a drawing's 2D drafting in one undo step.

### 2D drafting › Layer delete, merge and states › `drafting_merge_layers`

- [`drafting_merge_layers`](commands/drafting_merge_layers.md): Merges layers of a drawing's 2D drafting into another in one undo step: their entities of every space and block move to into and the layers are deleted; a merged current layer makes into current.

### 2D drafting › Layer delete, merge and states › `drafting_layer_state`

- [`drafting_layer_state`](commands/drafting_layer_state.md): Saved layer states of a drawing's 2D drafting, one undo step each, kept in DXF's own form (the layer table's ACAD_LAYERSTATES dictionary). save: every layer's on, frozen, locked, plot, color, line…

### 2D drafting › Layer delete, merge and states › `drafting_all_layers`

- [`drafting_all_layers`](commands/drafting_all_layers.md): Thaws, turns on or unlocks every layer of a drawing's 2D drafting (Thaw All Layers, Turn All Layers On, Unlock All Layers) in one undo step, one change drafting_layer_previous gives back.

### 2D drafting › Drafting regions › `drafting_boundary`

- [`drafting_boundary`](commands/drafting_boundary.md): Makes the boundary of the area around each point, one undo step: the smallest area closed by lines, arcs, circles, polylines, ellipses and splines (regions too) that holds the point, as Hatch finds…

### 2D drafting › Drafting regions › `drafting_region`

- [`drafting_region`](commands/drafting_region.md): Makes regions of closed objects, one undo step: each closed polyline, circle, full ellipse and closed spline, and each chain of lines, arcs, open polylines, elliptical arcs and open splines meeting…

### 2D drafting › Drafting regions › `drafting_region_boolean`

- [`drafting_region_boolean`](commands/drafting_region_boolean.md): Unites, subtracts or intersects regions, one undo step, also regions that touch or overlap along edges: the result goes into the first region of handles (its handle and properties), the others are…

### 2D drafting › Images and PDF underlays › `drafting_clip_image`

- [`drafting_clip_image`](commands/drafting_clip_image.md): Clips an image or a PDF underlay of a drawing's 2D drafting, one undo step: op new gives a new boundary (points: two opposite corners of a rectangle, or a polygon of three points or more, in the…

### 2D drafting › Images and PDF underlays › `drafting_adjust_image`

- [`drafting_adjust_image`](commands/drafting_adjust_image.md): Adjusts images and PDF underlays of a drawing's 2D drafting, one undo step; what is left out is kept.

### 2D drafting › Images and PDF underlays › `drafting_underlay_layer`, `drafting_detach_image`, `drafting_image_settings`

- [`drafting_underlay_layer`](commands/drafting_underlay_layer.md): Turns a layer of a PDF underlay's page on or off, one undo step; the page's layers: drafting_images.
- [`drafting_detach_image`](commands/drafting_detach_image.md): Detaches an image file or a PDF page from a drawing's 2D drafting, one undo step: its definition and every image or underlay of it in the spaces and blocks go.
- [`drafting_image_settings`](commands/drafting_image_settings.md): Sets a drawing's image settings, one undo step: image_frame (IMAGEFRAME) 0 draws no frames, 1 frames shown and plotted, 2 shown and not plotted; underlay_snaps (PDFOSNAP) lets the object snaps find…

### 2D drafting › Images and PDF underlays › `drafting_convert_pdf`, `drafting_pdf_conversion`

- [`drafting_convert_pdf`](commands/drafting_convert_pdf.md): Converts a PDF underlay of a drawing's 2D drafting to entities in its place, one undo step: what it shows of its page as lines, polylines (closed ones stay closed), solid hatches and texts, at its scale and rotation.

### 2D drafting › Edit Spline › `drafting_edit_spline`

- [`drafting_edit_spline`](commands/drafting_edit_spline.md): Makes one change of a 2D drafting spline (Edit Spline), one undo step.

### 2D drafting › Edit Polyline › `drafting_edit_polyline`

- [`drafting_edit_polyline`](commands/drafting_edit_polyline.md): Edits 2D drafting polylines as the command line's Edit Polyline does, one undo step: close, open, join (objects joined end to end, gaps up to fuzz closed by join_type), width (every segment's), fit…

### 2D drafting › Plot style tables and named plot styles › `drafting_plot_style_mode`

- [`drafting_plot_style_mode`](commands/drafting_plot_style_mode.md): Converts a drawing's plot styles, in one undo step.

### 2D drafting › Plot style tables and named plot styles › `drafting_current_plot_style`

- [`drafting_current_plot_style`](commands/drafting_current_plot_style.md): Sets the plot style new objects of a drawing of named plot styles take (CPLOTSTYLE), in one undo step: ByLayer, ByBlock or a named style (added to the drawing's names when it lacks it).

### 2D drafting › References clipped, opened and edited › `drafting_clip_xref`

- [`drafting_clip_xref`](commands/drafting_clip_xref.md): Clips a block reference or an external reference of a drawing's 2D drafting, one undo step: a new boundary (two points: a rectangle's corners; three or more: a polygon whose sides do not cross) in…

### 2D drafting › References clipped, opened and edited › `drafting_set_clip_frame`

- [`drafting_set_clip_frame`](commands/drafting_set_clip_frame.md): Sets a drawing's clip frame, one undo step: whether the boundaries of clipped references are drawn, on the reference's layer: hidden (not shown), plotted (shown and plotted) or shown (shown, not…

### 2D drafting › References clipped, opened and edited › `drafting_edit_xref`

- [`drafting_edit_xref`](commands/drafting_edit_xref.md): Opens an external reference of a drawing's 2D drafting for editing in place, one undo step: the reference is hidden and its entities copied into the space where it shows them as the working set;…

### 2D drafting › References clipped, opened and edited › `drafting_close_xref_edit`

- [`drafting_close_xref_edit`](commands/drafting_close_xref_edit.md): Closes the external reference edited in place in a drawing's 2D drafting, one undo step. save false discards the changes and writes nothing.

### 2D drafting › Drafting named views › `drafting_named_view`

- [`drafting_named_view`](commands/drafting_named_view.md): Saves, edits or deletes a named view of a drawing's 2D drafting, one undo step: a window of the model space (or with sheet of that sheet's paper space, millimeters) saved under a name by its center…

### 2D drafting: defaults of new entities › `drafting_set_variables`

- [`drafting_set_variables`](commands/drafting_set_variables.md): Sets variables of a drawing's 2D drafting by name, each value typed and checked as the command line's Variable (setvar) takes it, in one undo step; one refused sets none.

### 2D drafting: the model space on a sheet › `drafting_add_viewport`

- [`drafting_add_viewport`](commands/drafting_add_viewport.md): Puts a window of a drawing's 2D model space on a sheet as a model space viewport, one undo step (Add Model Space View): the window at a scale (sheet millimeters per model millimeter, 0.1 is 1:10)…

### 2D drafting: the model space on a sheet › `drafting_edit_viewport`

- [`drafting_edit_viewport`](commands/drafting_edit_viewport.md): Changes a model space viewport of a sheet, one undo step (Edit Model Space View): window (a new window, the scale kept: the frame follows about its place), scale (the window kept, the frame follows),…

### Display States

- [`add_display_state`](commands/add_display_state.md): Saves the display as it is now as a Display State in the design: View > Show's kinds (the whole design's and each occurrence's), the folders' eyes, Isolate, the Origin folder and the light bulbs of…
- [`apply_display_state`](commands/apply_display_state.md): Brings a Display State back in one undo step: the display as saved and the saved light bulbs of the items still there; items added after it keep theirs.
- [`rename_display_state`](commands/rename_display_state.md): Renames a Display State; the named views that bring it follow.
- [`delete_display_state`](commands/delete_display_state.md): Deletes a Display State; the named views that brought it keep their cameras alone.

### Appearances that follow a feature's faces

- [`set_feature_appearance`](commands/set_feature_appearance.md): Gives features an appearance that follows their faces: the faces each feature makes or changes at the timeline marker (as the feature_faces query lists them) show it, found again after every edit; a…

### Sketch repair for imported outlines

- [`sketch.join_open_ends`](commands/sketch.join_open_ends.md): Join Open Ends: loose ends of the sketch's own profile curves (not construction, projected, offset, pattern or block geometry) at most tolerance apart become one point, nearest pairs first; a line's…
- [`sketch.close_with_line`](commands/sketch.close_with_line.md): Close with a Line: the two loose ends of the open outline a curve is in joined by a new line (ends that meet are only joined).
- [`sketch.remove_duplicates`](commands/sketch.remove_duplicates.md): Remove Duplicates: pieces of no length (their ends joined), curves of any kind the same as another, lines lying on or overlapping a collinear one (joined into one); what referred to a removed curve…
- [`sketch.merge_regions`](commands/sketch.merge_regions.md): Merge Regions: closed outlines that cross each other are split where they cross and welded into the outline of the area they cover together; the pieces inside go.
- [`sketch.fit_lines_and_arcs`](commands/sketch.fit_lines_and_arcs.md): Fit to Lines and Arcs: stretches of curves joined smoothly (turning by at most max_angle where two meet) that have a spline, a conic, an ellipse or an elliptical arc, or three lines or more, become…
- [`sketch.check`](commands/sketch.check.md): Check Sketch: the places that keep the sketch's own profile curves from being closed regions: loose_end, crossing (two outlines), self_intersection, duplicate, zero_length, each with a message in…
- [`sketch.clean_up`](commands/sketch.clean_up.md): Clean Up: Remove Duplicates, Join Open Ends (tolerance, bridge only when given), Merge Regions (merge_regions) and Fit to Lines and Arcs (fit, with fit_tolerance, max_angle, keep_originals), then…

### Recognize Threads

- [`convert_threads`](commands/convert_threads.md): Converts threads modeled as grooves in a body, as the recognize_threads query lists them, into cosmetic threads: per thread a Thread Conversion replaces its grooves by the plain hole or shaft face…

### An occurrence's origin drawn by its eye

- [`set_occurrence_origin_visible`](commands/set_occurrence_origin_visible.md): The eye of an occurrence's Origin folder: the application draws that component's origin pale where the occurrence places it, whatever component is active, while View > Show > Origins, the root's…

### Project and Design Instructions

- [`set_design_instructions`](commands/set_design_instructions.md): Sets the design's instructions for AI assistants (Markdown kept in the design file), or clears them with empty text.

### Notebook

- [`add_page`](commands/add_page.md): Makes a page in a component's Notebook, one undo step.
- [`edit_page`](commands/edit_page.md): Changes a page's text, one undo step: give text (the whole page), find with replace, or append.
- [`rename_page`](commands/rename_page.md): Renames a page; every link to it follows in the same undo step.
- [`move_page`](commands/move_page.md): Moves a page to a folder and a place in the list.
- [`delete_page`](commands/delete_page.md): Deletes a page.
- [`pin_page`](commands/pin_page.md): Pins a page to the model, or takes its pin away with a null target.
- [`add_page_folder`](commands/add_page_folder.md): Makes a folder for pages.
- [`rename_page_folder`](commands/rename_page_folder.md): Renames or moves a folder with its pages.
- [`delete_page_folder`](commands/delete_page_folder.md): Deletes a folder with its pages.
- [`set_notebook_pins_visible`](commands/set_notebook_pins_visible.md): The eye of a component's Notebook: shows or hides its pins.
- [`add_named_place`](commands/add_named_place.md): Names a face, an edge, a vertex, a sketch's point or a free point, so that pages and people can speak of it.
- [`edit_named_place`](commands/edit_named_place.md): Renames a Named Place, names another place with it, or shows or hides its label.
- [`delete_named_place`](commands/delete_named_place.md): Deletes a Named Place; links to it are broken.
- [`add_component_todo`](commands/add_component_todo.md): Adds a to-do about a whole component, on its To-dos page; add_comment adds one about anything else.
- [`pin_todo_to_component`](commands/pin_todo_to_component.md): Makes a to-do about a whole component; retarget_comment makes it about anything else.
- [`add_notebook_file`](commands/add_notebook_file.md): Keeps a picture or another file with the pages, which show or link it by its name; edit_page's files does both in one step.
- [`delete_notebook_file`](commands/delete_notebook_file.md): Takes a picture or a file out of the design; links to it are broken.

### Insert Sheet Parts

- [`sheet.parts_from_sketch`](commands/sheet.parts_from_sketch.md): Insert Sheet Parts: each chosen closed profile of a source sketch (an outline with its holes; a Face's profiles) becomes a sheet part in a component of its own, placed where the drawing has it: in it…

### Drawing sketches

- [`add_drawing_sketch`](commands/add_drawing_sketch.md): Adds an empty parametric sketch under a drawing view, in true size (the view's scale, place and turn are applied when it is drawn); nothing of it drives the design.
- [`edit_drawing_sketch`](commands/edit_drawing_sketch.md): Edits a sketch under a drawing view: the edits in order, then the sketch solved in true size.
- [`delete_drawing_sketch`](commands/delete_drawing_sketch.md): Deletes a sketch under a drawing view.

### Leaders and offsets between a sheet's views › `add_drawing_link`

- [`add_drawing_link`](commands/add_drawing_link.md): Links what two views of a sheet show, one undo step (Add Linked Leader, Add Offset).

### Leaders and offsets between a sheet's views › `edit_drawing_link`

- [`edit_drawing_link`](commands/edit_drawing_link.md): Changes a leader or an offset between a sheet's views, one undo step (Edit Linked Leader, Edit Offset): a new first or second point, a leader's text (empty takes it away), an offset's axis or…

### Leaders and offsets between a sheet's views › `delete_drawing_link`

- [`delete_drawing_link`](commands/delete_drawing_link.md): Removes a leader or an offset between a sheet's views, one undo step (Delete Linked Leader, Delete Offset); the views stay where they are.

### Mass property overrides

- [`override_mass_properties`](commands/override_mass_properties.md): Overrides the mass properties of a body, a placed component's definition or one occurrence with measured values: the mass, and optionally the center of mass and the moments of inertia, independent of…
- [`restore_mass_properties`](commands/restore_mass_properties.md): Takes the mass override of a body, a component's definition or an occurrence away (Restore Automatic): the calculated values from the current geometry and materials, or an override above it, count…

### CAM: V-Carve's sketches and text

- [`cam_operation_text_to_sketch`](commands/cam_operation_text_to_sketch.md): Edit as Sketch of a V-Carve's typed text: makes the operation's typed text a sketch of its own in the design's root, on the work plane at the text's height (a text along an edge or curve along a…

### Hidden lines and center marks

- [`show_drawing_lines`](commands/show_drawing_lines.md): Show All Lines: every line a view's choices leave out (edit_drawing_line's shown false) drawn again, one undo step; nothing to show changes nothing.
- [`hide_drawing_center_mark`](commands/hide_drawing_center_mark.md): Hides one automatic center mark or centerline of a view, kept by the model's name of its circle's edge or its round face so it stays hidden when the model changes and while Center Marks is off.
- [`show_drawing_center_marks`](commands/show_drawing_center_marks.md): Show All Center Marks: the automatic center marks and centerlines of a view hidden one by one drawn again, one undo step; none hidden changes nothing.

### Wing parts

- [`nest_wing_production`](commands/nest_wing_production.md): Nests the flat parts of a Wing Structure on sheets, one nest for each material, thickness and grain, named by them; the grain runs along the sheet's width.

### Moving and copying 3D sketch geometry

- [`sketch3d.move`](commands/sketch3d.move.md): Moves, turns or copies points and curves once, rigidly; the relations are kept.

### Simulation: parameters and kept results

- [`set_simulation_parameters`](commands/set_simulation_parameters.md): Sets the design's parameters a flow study lists, in place of those it has.
- [`change_simulation_parameters`](commands/change_simulation_parameters.md): Changes parameters a flow study lists: the ordinary parameter edit, so the design itself changes and the study's results are out of date.
- [`keep_simulation_result`](commands/keep_simulation_result.md): Keeps a flow study's present result under a name with the design: its numbers and curves, the values of the study's parameters and its settings, no mesh and no flow field.
- [`rename_simulation_result`](commands/rename_simulation_result.md): Gives a kept result of a flow study another name.
- [`delete_simulation_result`](commands/delete_simulation_result.md): Deletes a kept result of a flow study.
- [`use_simulation_values`](commands/use_simulation_values.md): Puts the parameters' values of a kept result, or of a step of the study's last range, back into the design, and the angle and the speed of a static study's Aircraft Loads into them.
- [`solve_simulation_range`](commands/solve_simulation_range.md): Solves a flow study or a static study over a range of one or two of the parameters it lists, for a static study also of the angle of attack or the speed of its Aircraft Loads (Air.angle, Air.speed…

### Simulation: load cases, forces and reactions

- [`mesh_simulation_study`](commands/mesh_simulation_study.md): Meshes a simulation study's bodies without solving it, so that the mesh can be looked at first (simulation_mesh); solve_simulation_study then uses this mesh as long as the bodies, their places and…

### The Symbol Library

- [`symbol.add`](commands/symbol.add.md): Export as Symbol: saves 2D geometry of a sketch (sketch and items) or of a drawing (drawing, sheet and handles) in a symbol library, where it is found by its name, group and search words and placed…
- [`symbol.place`](commands/symbol.place.md): Places a symbol of a library with its base point at a point of a sketch or of a drawing.
- [`symbol.update`](commands/symbol.update.md): Update from Library: brings a placed symbol up to the form its library has now, for every reference of its block in the drawing, or every instance in the design's sketches.
- [`symbol.edit`](commands/symbol.edit.md): Changes the name, group or search words of symbols in This Design or My Library; those left out stay.
- [`symbol.delete`](commands/symbol.delete.md): Deletes symbols of This Design or My Library; those placed stay.
- [`symbol.copy`](commands/symbol.copy.md): Copies symbols from a library into This Design or My Library.

### Print appearances

- [`set_print_appearance`](commands/set_print_appearance.md): Gives a solid body a print appearance: the height images of its faces' appearances come into the 3D print as relief, outwards from planes and cylinders.

### Insert Sheet Parts › The Sheet Rules Library

- [`sheet_rules_library.detach`](commands/sheet_rules_library.detach.md): Detach from Library: sheet rules of the design that came from a library forget where they came from and are never offered its changes.

### Converting views

- [`convert_drawing_view`](commands/convert_drawing_view.md): Converts a view with everything on it kept (dimensions, notes, breaks, the views from it), one undo step. to base: a projected view becomes a base view that looks, draws and stands as before, so that…

### Wing: a solid panel from two airfoils › A wing of several sections

- [`edit_wing_sections`](commands/edit_wing_sections.md): Edits the sections of a Wing, each a panel and the station at its outer end, keeping the formulas, parameters and names of what the edit does not touch.

### Views moved to another sheet

- [`move_drawing_views`](commands/move_drawing_views.md): Moves views to another sheet of their drawing: the same views (ids, letters) with their annotations, sketches, drawn lines, breaks, local sections, labels and choices.

### Flow data of components

- [`set_flow_data`](commands/set_flow_data.md): Sets the flow data of a component: what it tells about the flow of a liquid or a gas through it, in the place of the data it had.
- [`edit_flow_data`](commands/edit_flow_data.md): Changes keys of a component's flow data: each key of changes (ends, nodes, closed, positions, paths, junctions, stores) takes the place of the block's own whole, a null takes it out, and what is left out stays.
- [`remove_flow_data`](commands/remove_flow_data.md): Removes the flow data of a component, with the sources no other block names.

### Export on Save

- [`set_export_on_save`](commands/set_export_on_save.md): Export on Save: which files each save the user makes writes besides the design, of the bodies it shows, with export's options, and where.

### Accepted overlaps

- [`accept_overlap`](commands/accept_overlap.md): Accepts overlaps that are meant (a press fit, a squeezed seal): the interference query then lists them under accepted, not under pairs, until they get larger or deeper than the limits or move to…
- [`edit_accepted_overlap`](commands/edit_accepted_overlap.md): Changes the note or the limits of an accepted overlap; what was accepted stays as measured.
- [`remove_accepted_overlap`](commands/remove_accepted_overlap.md): Accepts overlaps no more: the interference query lists them under pairs again.

### Assembly instructions

- [`add_assembly_instructions`](commands/add_assembly_instructions.md): Makes a drawing of assembly instructions of an explode view in one undo step: a cover (the design assembled and its name), parts pages (each different component once with picture, name, Bill of…

### Propeller: a hub and equal blades › Station commands

- [`add_propeller_station`](commands/add_propeller_station.md): Puts a station into a Propeller's blade, in its place from the hub outward, as one undo step; the other stations keep their ids and parameters.
- [`edit_propeller_station`](commands/edit_propeller_station.md): Changes fields of one station of a Propeller's blade as one undo step. changes takes the station's fields: name, radius or radius_ratio (one takes the other's place), section (its own fields that…
- [`remove_propeller_stations`](commands/remove_propeller_stations.md): Takes stations out of a Propeller's blade as one undo step; two or more must stay, the last one an airfoil or a curved plate.

### Solids that are plates: detect_sheet_parts and convert_sheet_parts

- [`convert_sheet_parts`](commands/convert_sheet_parts.md): Convert Solids to Sheet Parts: a Convert to Sheet Metal step for each given solid that is a plate, in its own component, with that component's Sheet Rules of the same thickness or new ones that…

### Saw plans: plan_saw_cuts, saw_plan and search_saw_savings

- [`plan_saw_cuts`](commands/plan_saw_cuts.md): A saw plan: rectangular sheet parts cut from sheets with straight cuts from edge to edge, for a table or panel saw, on the fewest sheets; then the largest useful piece is left over in one, with the…
- [`search_saw_savings`](commands/search_saw_savings.md): Tries a length parameter's values and tells how many sheets the saw plan takes at each; the design and its undo history are as before afterwards.

### Frame plates

- [`build_frame_plate`](commands/build_frame_plate.md): Puts plates on the members of a steel frame (profiles and tubes cut to length), each a component of its own in its member's material that follows its members: a base plate on a free end, end plates…

### All welds of a frame

- [`build_weld_frame`](commands/build_weld_frame.md): Welds a frame at once: a Weld feature where two of its members, base, end and splice plates, gussets and end caps meet, a fillet in a corner and a groove where both end flush, in one folded timeline group.

### Ends trimmed to a face

- [`build_trim`](commands/build_trim.md): Trims or extends the ends of several profiles cut to length to one flat face or plane, whatever angle each meets it at: a profile that passes the face is shortened, one that does not reach it…

### Print profiles › Import from a slicer

- [`import_print_profile`](commands/import_print_profile.md): `import_print_profile` reads a slicer's settings, never its geometry:
- [`import_slicer_presets`](commands/import_slicer_presets.md): Passed as the preset's `review` with `same_name: "update_print_settings"` to `import_slicer_presets` (the `printers` filter chooses the variants), it updates those materials: an outdated review is…

## Queries

### Queries

- [`document`](queries/document.md): Gives the state of a document: its features and timeline marker, the number of bodies, the undo and redo labels, its units, its revision and whether it has unsaved changes.
- [`timeline`](queries/timeline.md): Lists the features in timeline order with their status, errors, warnings and notices, the timeline marker and the groups, and the entries that say when components were made and copied: what the timeline shows.
- [`evaluate`](queries/evaluate.md): Evaluates an expression with the document's parameters and gives its value and its text in the document's unit, without changing anything.
- [`parameters`](queries/parameters.md): Lists the document's parameters (user parameters, the features' model parameters and the values of driven dimensions) with their expressions, values, units and comments.
- [`bodies`](queries/bodies.md): Lists the bodies at the timeline marker with their names, components, visibility, materials and appearances; on request also their volumes, areas, bounding boxes and shape versions.
- [`profiles`](queries/profiles.md): Lists the closed regions of the sketches that features such as Extrude take as profiles, or those of one sketch.
- [`feature`](queries/feature.md): Gives one feature: its name, type, status, errors, warnings and notices, its visibility and its definition.
- [`faces`](queries/faces.md): Lists the faces of a body with their topological names; on request also their geometry (surface type, area, normal and more), filtered and in pages.
- [`edges`](queries/edges.md): Lists the edges of a body with their topological names; on request also their geometry (curve type, length, radius and the faces they lie between), filtered and in pages.
- [`report`](queries/report.md): Gives a summary of the design in one answer: the timeline and the bodies with their properties, and in a design with components also the components and the bodies as they are placed.
- [`threads`](queries/threads.md): Lists the threads on the bodies (thread features and tapped holes) with their standards, sizes, diameters, pitches and the faces they are on; with `linked`, the cosmetic threads of linked bodies and…
- [`dependents`](queries/dependents.md): Lists the features that refer to a feature, directly or through others: what deleting it with its dependents deletes too.
- [`can_reorder`](queries/can_reorder.md): Tells whether a feature can move to a place in the timeline, and why not when it cannot.
- [`named_views`](queries/named_views.md): Lists the document's named views with their cameras.
- [`recompute_times`](queries/recompute_times.md): Lists how long each feature the last recompute evaluated took, in timeline order, and their sum.
- [`thread_sizes`](queries/thread_sizes.md): Lists the thread sizes of every thread standard, or of one, with their diameters and pitches.
- [`changes_since_saved`](queries/changes_since_saved.md): Lists the changes made since the document was last saved, as the labels of their undo steps, or tells that they are not known.
- [`appearance_image`](queries/appearance_image.md): Gives an image of an appearance's texture set, such as its base color map, as base64 data.
- [`render_settings`](queries/render_settings.md): Gives the document's render settings, every section and field.
- [`thread_chamfer`](queries/thread_chamfer.md): Gives the default end chamfer of a thread size.
- [`parameter_groups`](queries/parameter_groups.md): Lists the groups of user parameters with their parameters, a parent before its subgroups.
- [`form`](queries/form.md): Gives a form: the published parameters as fields in sections by group, with labels, help, widgets, allowed values, whether each is shown, the rows and the problems; of the design (also with values to…

### Parameters › Formula assistance

- [`formula_help`](queries/formula_help.md): Helps write an expression: the supported functions with their arguments, the argument the cursor is in and the value of the selected part.

### Printed fit parameters

- [`printed_fit_parameters`](queries/printed_fit_parameters.md): Lists the parameters that hold the clearances of printed fits, with their values and the features and fields that use them.

### Profiles › Autoselect profile groups

- [`autoselect_profiles`](queries/autoselect_profiles.md): Gives the groups of profiles that Autoselect in Solid mode offers for the sketch being worked on: its drawn regions and those of projected geometry.

### Queries › sheet_state

- [`sheet_state`](queries/sheet_state.md): Gives the state of a sheet-metal body: its panels with their outlines, its rules, whether it is valid, and what invalidated or blocks it.

### Feature definitions › sheet_rules

- [`sheet_rules`](queries/sheet_rules.md): Gives the resolved fabrication rules of a sheet-metal rules feature, such as its thickness, or those of every rules feature.

### Datum queries: datums and datum

- [`datums`](queries/datums.md): Lists the construction planes, axes and points with their geometry; on request also the origin's planes and axes.
- [`datum`](queries/datum.md): Gives the geometry of one construction plane, axis or point, or of a plane or axis of the origin.

### Physical Properties

- [`properties`](queries/properties.md): Gives the physical properties of bodies or components: volume, area, mass, center of mass and moments of inertia, from their materials' densities or from densities given.

### Measure

- [`measure`](queries/measure.md): Measures one selection (a body's volume, a face's area, an edge's length, a point, a circle, the diameter of the hole a rim goes round, an axis or a plane) or two together: their minimum distance, offset and angle.

### Interference

- [`interference`](queries/interference.md): Finds bodies that pass through each other and their shared volume, per occurrence; with motion (a joint's range or a motion study): first contact, ranges, least clearance.

### Section Analysis › The section query and the shapes

- [`section`](queries/section.md): Cuts bodies with a plane, without changing them, and gives the section's edges, faces, lengths and areas per body.

### Section Analysis › section_plane

- [`section_plane`](queries/section_plane.md): Gives what `section` gives for a section plane that may be tilted about an axis, and also that axis.

### Sketch queries

- [`sketch`](queries/sketch.md): Gives a sketch: its plane and frame, its points, curves and texts, its constraints and dimensions, whether it is solved and its degrees of freedom.
- [`sketch_fragment`](queries/sketch_fragment.md): Copies sketch geometry: the chosen curves, points and texts with what holds them, ready to paste into a sketch.
- [`sketch_blocks`](queries/sketch_blocks.md): Lists the sketch blocks with their instances, the blocks they hold and an outline for a preview.
- [`sketch_surface`](queries/sketch_surface.md): Gives a sketch's points on the face it lies on, front and back, for the view and the pointer.
- [`sketch_curve_ends`](queries/sketch_curve_ends.md): Gives where a curve of a sketch or a 3D sketch starts and ends in space, as a Blend Curve takes its ends.

### Components and occurrences › Component commands and queries

- [`components`](queries/components.md): Lists the components, the root first, with their features, bodies, occurrences, links and design policies, and names the active one.
- [`instances`](queries/instances.md): Lists the bodies as the design places them: each body once for every occurrence that places it, with its occurrence path and transform.

### Caches › Memory cache and diagnostics

- [`cache`](queries/cache.md): Gives the statistics of the recompute cache: its memory use, its hits and misses per feature, and on request what its store on disk holds.

### Analyses

- [`analyses`](queries/analyses.md): Lists the analyses kept in the design, such as section analyses, with their definitions, their visibility and where their planes are at the timeline marker.

### Appearances

- [`appearances`](queries/appearances.md): Lists the appearances of the library and of the document with their parameters.

### Joints › Joint commands and queries

- [`joints`](queries/joints.md): Lists the joints and as-built joints in timeline order with their types, the occurrences they join, their motions, limits and positions and their state.
- [`joint_dof`](queries/joint_dof.md): Tells how an occurrence can move in its parent component: whether it is grounded, which occurrences move with it, and its remaining degrees of freedom and motions.
- [`joint_frame`](queries/joint_frame.md): Gives the frame a joint origin on some geometry gives at the timeline marker, in a component's coordinates: where a joint on that geometry would sit.

### Joints › Joint drags

- [`joint_drag`](queries/joint_drag.md): Tells where the occurrences would move, and the joints' values, if an occurrence were dragged from a point to a target or toward the pointer's ray, without moving anything.

### Configurations: options, rows and rules › Commands and queries

- [`configurations`](queries/configurations.md): Gives the design's configuration table with its options, rows and rules; given rules are checked against it without changing anything.
- [`configure`](queries/configure.md): Tells what choosing configuration options would give (each option's value and allowed values, the matching row, the problems and the rules' warnings), without changing anything: of the design, of an…
- [`check_rules`](queries/check_rules.md): Goes through the combinations of the configuration options and reports the values the rules never allow, the rules that never apply and the combinations left without a value.

### Component libraries › Library parts

- [`library_parts`](queries/library_parts.md): Lists the components inserted from component libraries with their library records, versions and occurrences.
- [`installed_libraries`](queries/installed_libraries.md): Lists the component libraries on this computer, each at its newest version, with its component counts by category; with a search, a library or a category the components in pages, with options and…

### Component libraries › The parts list

- [`parts_list`](queries/parts_list.md): Lists the components with their designations, quantities and library details: the rows of the Parts List.

### Assembly constraints › Constraint set commands and queries

- [`constraint_row`](queries/constraint_row.md): Tells what kinds of geometry two references are, which assembly constraint types fit them, the likeliest first, and their current offset, angle and twist.

### Moving items between components › Moving features into components

- [`move_to_component`](queries/move_to_component.md): Tells what moving features into a component would do (the component, the bodies it would get and whether the design becomes a hybrid assembly), without changing anything.
- [`feature_references`](queries/feature_references.md): Lists the features a feature definition refers to and the components they are in.

### Profiles › Profile selections

- [`profile`](queries/profile.md): Gives the region a profile reference means now, also after its sketch changed, with the current keys of every region it means.

### Queries › flat_pattern

- [`flat_pattern`](queries/flat_pattern.md): Gives the flat pattern of a sheet-metal body: every bend developed while the fixed panel stays, with its outlines and bend lines in the fixed panel's coordinates.

### Queries › flat_point

- [`flat_point`](queries/flat_point.md): Maps a position on a sheet-metal body's flat pattern to the body, or a point of the body to the flat pattern, with the material depth from the front surface.

### Queries › sheet_reference

- [`sheet_reference`](queries/sheet_reference.md): Tells what a picked face or edge of a sheet-metal body stands for: the panel, bend or wall and the boundary it belongs to.

### Queries › sheet_seam

- [`sheet_seam`](queries/sheet_seam.md): Gives the two boundaries of the seam two panels of a sheet-metal body share, the stationary one first.

### Queries › sheet_bodies

- [`sheet_bodies`](queries/sheet_bodies.md): Lists the sheet-metal bodies at the timeline marker with their rules, thickness, bend radius, panels and bends, and the state of their flat patterns.

### Queries › sheet_corner_edges

- [`sheet_corner_edges`](queries/sheet_corner_edges.md): Gives the thickness edge that each stored corner of a sheet-metal corner round or chamfer lies on in the body at the timeline marker.

### Design policy

- [`policy`](queries/policy.md): Gives a component's design policy, its settings and preset, and for each setting the items that break it; it can report as if another policy were set.
- [`policies`](queries/policies.md): Lists the design policy of every component and how many items break each.
- [`sketch_supports`](queries/sketch_supports.md): Tells which components' faces and planes a component's next sketch may not be attached to under the design policies, and why.

### Moving items between components › Moving an occurrence to another parent

- [`reparent_occurrence`](queries/reparent_occurrence.md): Tells what moving an occurrence to another parent would do (the occurrences that move with it and the joints and groups that hold them), without changing anything.

### Visibility and display › Selectable bodies, sketches and occurrences

- [`plane_geometry`](queries/plane_geometry.md): Lists the edges and vertices of the visible bodies that lie in a sketch's plane, in sketch coordinates: what the sketch tools snap to and pick.

### Queries › Tangent chains

- [`tangent_chains`](queries/tangent_chains.md): Lists the tangent chains of a body's edges at the timeline marker: what a pick takes with Tangent Chain on.

### BUILD: profile assemblies › Queries

- [`build_preview`](queries/build_preview.md): Tells what placing a BUILD part, a panel or a connection would make (its frame, length and ends), without changing anything.
- [`build_parts`](queries/build_parts.md): Lists the BUILD components with their roles, sources, designations, suppliers, lengths and ends.
- [`build_junctions`](queries/build_junctions.md): Lists where BUILD parts meet: each junction's kind, the ends that meet there and what connects them.
- [`build_cut_list`](queries/build_cut_list.md): Gives the cut list of the BUILD parts: identical pieces grouped with their lengths, ends and quantities, with the saw's kerf taken into account.
- [`build_end_meets`](queries/build_end_meets.md): Lists the ends of the BUILD profiles cut to length and what each end meets.
- [`build_host`](queries/build_host.md): Gives the BUILD host: the component new BUILD parts go into.

### Component libraries › The library parts a design uses

- [`library_usage`](queries/library_usage.md): Lists the library components the design uses, with their libraries and how many times each is placed.

### Motion studies and contact sets › Motion study and contact set commands and queries

- [`motion_studies`](queries/motion_studies.md): Lists the motion studies with their steps and keys.
- [`study_values`](queries/study_values.md): Gives the joints' values at a step of a motion study.
- [`contact_sets`](queries/contact_sets.md): Lists the contact sets with their occurrences and whether each is suppressed.
- [`contact_check`](queries/contact_check.md): Lists the pairs of bodies in the active contact sets that pass through each other at the timeline marker.

### Motion links › Motion link commands and queries

- [`motion_link_offset`](queries/motion_link_offset.md): Gives the offset a motion link between two joints would take as built.

### Moving items between components › Body transfers: body_transfer

- [`transfer_bodies`](queries/transfer_bodies.md): Tells where bodies can be transferred to: every placed component by its occurrence path, and why a component cannot take them.

### Gears › gear

- [`gear_values`](queries/gear_values.md): Gives a gear's derived values (module, pitch, diameters and more) from a gear feature or a definition.
- [`gear_link`](queries/gear_link.md): Gives the motion link command that links a gear to its mate, or the reason it cannot.

### Properties

- [`property_sets`](queries/property_sets.md): Gives the properties of a body, an occurrence or a component at each level, the most specific first; on request also their computed values.
- [`property_types`](queries/property_types.md): Lists the property types, the standard ones and the design's, with their base types, units, defaults and uses.
- [`property_search`](queries/property_search.md): Finds the components, occurrences and bodies whose properties match a key, or a key with a comparison such as `Mass > 10 kg`.

### Mount frames

- [`mount_frames`](queries/mount_frames.md): Lists the mount frames of a component and of the components placed in it, at the timeline marker.
- [`mount_preview`](queries/mount_preview.md): Shows a component before it is inserted: its name and mount frames and, with a mount, where the placement would put it and the joint it would make, or why it is refused.

### Pulleys › pulley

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

### Print profiles › The Print property sets

- [`print_profiles`](queries/print_profiles.md): Lists the design's print profiles with their fields and the owners that chose each.
- [`print_settings`](queries/print_settings.md): Gives the print settings that apply to a body, an occurrence or a component, level by level, the nearest first, and the printer, process and filament that result.
- [`build_volume`](queries/build_volume.md): Gives the build volume of the root's printer: its bed outline, excluded areas and height.

### Placement by picked geometry › The `at` placement

- [`place_frame`](queries/place_frame.md): Gives where a placement puts an item at the timeline marker: its origin and axes.

### Placement by picked geometry › Gear Pair

- [`gear_pair`](queries/gear_pair.md): Designs a pair of gears for a ratio between two placements (their teeth, module and center distance), without changing anything.

### Placement by picked geometry › Belt Drive

- [`belt_drive`](queries/belt_drive.md): Designs a belt drive for a ratio between two placements (the pulleys' teeth, the center distance and the belt lengths that fit), without changing anything.
- [`belt_check`](queries/belt_check.md): Checks a belt for two pulleys already made: the center distance from their axes and the belt lengths that fit.

### Measurement objects

- [`measurements`](queries/measurements.md): Lists the measurements kept in the design with their definitions and their values measured at the timeline marker.

### Annotations › `annotations`

- [`annotations`](queries/annotations.md): Lists the annotations kept in the design with their definitions and their values measured at the timeline marker, as `measurements` does.

### Annotations › `geometric_characteristics`

- [`geometric_characteristics`](queries/geometric_characteristics.md): Lists the geometric characteristics a feature control frame can state, such as flatness and position, with their symbols.

### Annotations › `next_datum_letter`

- [`next_datum_letter`](queries/next_datum_letter.md): Gives the letter a new datum label takes.

### Parameter commands and queries › Parameters as CSV

- [`parameters_csv`](queries/parameters_csv.md): Gives the parameters as a CSV table: all of them, or only those of the kinds asked for, such as the user parameters.
- [`parameters_csv_preview`](queries/parameters_csv_preview.md): Tells what importing a CSV table of parameters would do, without changing anything.

### Purge volumes

- [`purge_volumes`](queries/purge_volumes.md): Gives the purge volumes between the materials of bodies printed together, with the values each material uses.
- [`purge_defaults`](queries/purge_defaults.md): Gives the purge volumes that a material of a color takes when it has none of its own.

### Drawings in the design

- [`drawings`](queries/drawings.md): Lists the design's drawings with their components and sheets.

### Drawing annotations' commands and queries › `drawing`

- [`drawing`](queries/drawing.md): Gives a drawing: its sheets with their views, annotations and title block, and on request the views' drawn geometry.

### Drawing annotations' commands and queries › `drawing_pick`

- [`drawing_pick`](queries/drawing_pick.md): Tells what a click at a place on a drawing sheet picks: a point, a line, a circle or a dimension of a view.

### Image references

- [`image_references`](queries/image_references.md): Lists the image references with their planes, placements, sizes and files.
- [`image_reference_image`](queries/image_reference_image.md): Gives the image file of an image reference as base64 data.
- [`image_reference_outline`](queries/image_reference_outline.md): Tells where an image with a number of pixels would lie on a plane with a placement: its corners, for a preview.

### Tables

- [`tables`](queries/tables.md): Lists the design's tables with their columns and rows, the parameters that use them and their problems.

### Tables › Tables as CSV

- [`table_csv`](queries/table_csv.md): Gives a table as CSV.
- [`table_csv_preview`](queries/table_csv_preview.md): Tells what importing CSV into a table would do, without changing anything.

### Cut sheets

- [`cut_sheet`](queries/cut_sheet.md): Gives a cut sheet: the parts laid out on it with their counts and outlines, and its warnings.
- [`cut_sheet_cutting`](queries/cut_sheet_cutting.md): Gives the cutting paths of a cut sheet for a plasma torch: each part's loops moved by half the kerf, in the order they are cut.

### Annotations' height, colour and placement › `annotation_text_height`

- [`annotation_text_height`](queries/annotation_text_height.md): Gives the text height of annotations: the one set, the one in use and the automatic one, with the series of heights to choose from.

### Clearance holes by screw size

- [`hole_sizes`](queries/hole_sizes.md): Lists the clearance holes and recesses for screw sizes, or for one size or thread.

### Feature inputs

- [`feature_inputs`](queries/feature_inputs.md): Gives the edges and faces a feature picked, as they were at its last build, as polylines and meshes for the view.

### Configurations: options, rows and rules › Filling a closed table

- [`configuration_rows_csv`](queries/configuration_rows_csv.md): Gives the rows of a closed configuration table as CSV.
- [`configuration_rows_csv_preview`](queries/configuration_rows_csv_preview.md): Tells what importing CSV rows into a closed configuration table would do, without changing anything.

### Bodies that differ from their component

- [`make_differences`](queries/make_differences.md): Lists the bodies whose material or print settings differ from their component's.

### Saving a component as a design

- [`save_component_as_design`](queries/save_component_as_design.md): Tells whether a component can be saved as a design of its own, what it refers to, and why it cannot when it cannot.

### Center of Mass

- [`center_of_mass`](queries/center_of_mass.md): Gives the center of mass, mass and volume of the design's bodies, and how many of them have no material.

### Properties › Design properties

- [`design_properties`](queries/design_properties.md): Gives the design's component name, its summary properties, such as its title, author and keywords, and its statistics, such as when it was created and last saved and how long it has been open and worked on.

### Comments

- [`comments`](queries/comments.md): Lists the comments, or those with a status or on a target, with their targets and places.
- [`comment_attachment`](queries/comment_attachment.md): Gives an image attached to a comment, as base64 data.

### Drawing annotations' commands and queries › `drawing_snap`

- [`drawing_snap`](queries/drawing_snap.md): Tells where a drawing annotation being placed or dragged, a view being dragged, or a point clicked or dragged on the sheet would snap (to the spacing of the dimensions beside it, or to the drawing's…

### Print plates

- [`print_plates`](queries/print_plates.md): Lists the print plates with their items, values, nozzle assignments and the bodies they print, and the bodies on no plate.
- [`plate_layout`](queries/plate_layout.md): Gives where the pieces of a print plate lie on its bed.

### Material properties

- [`material_units`](queries/material_units.md): Gives the units material properties are shown in: metric or imperial, and the temperature unit.
- [`material_dataset`](queries/material_dataset.md): Searches the built-in dataset of typical material properties and gives the matches with the dataset's license and source.
- [`export_materials`](queries/export_materials.md): Gives materials as JSON or CSV for saving to a file.

### Picks on drawing views › The corners a sheet shows

- [`drawing_corners`](queries/drawing_corners.md): Lists the points a click picks on the views of a drawing sheet: the ends of their edges.

### Queries › feature_curves

- [`feature_curves`](queries/feature_curves.md): Lists the curves of the Intersection Curve features before the timeline marker, as polylines.

### Sketch-wide behaviour › The closed loop of a sketch curve

- [`sketch_loop`](queries/sketch_loop.md): Gives the closed loop of a sketch that a curve belongs to.

### Queries › sketch3d

- [`sketch3d`](queries/sketch3d.md): Gives a 3D sketch: its support, frame, points and curves, and on request a path through its curves.

### Design review

- [`design_review`](queries/design_review.md): Reviews the design against modeling and printing rules and lists the findings with their levels, messages and advice.

### Narrow print-in-place gaps

- [`print_min_gap`](queries/print_min_gap.md): Finds the pairs of bodies printed in place that are closer than a gap and could fuse, with their closest points.

### Filament changes at print heights

- [`filament_changes`](queries/filament_changes.md): Gives the filament changes at print heights of a print plate or of the design.
- [`filament_change_preview`](queries/filament_change_preview.md): Gives the colored bands that the filament changes paint on the printed bodies, as the view draws them while the changes are edited.

### Body geometry in a sketch's plane

- [`plane_geometry_key`](queries/plane_geometry_key.md): Gives a key that changes whenever what `plane_geometry` reads for a sketch changes, so that an earlier answer can be reused while the key stays.

### Joints › Animate Joint's frames

- [`joint_poses`](queries/joint_poses.md): Tells where the occurrences a joint moves are at given values of one of its motions: the frames of an animation.

### Flex items › Flex commands and queries

- [`flex`](queries/flex.md): Gives a Flex item's route: its item, nodes, length, smallest bend, polyline and on request its frames, and the problems found.
- [`flex_items`](queries/flex_items.md): Lists the Flex items before the timeline marker with their bodies, lengths and the parameters that hold the lengths.
- [`end_ports`](queries/end_ports.md): Lists the end ports that a Pipe or a Flex item can connect to: those of a feature, of a body or of the whole design.

### Hanging cables › Hanging cable commands and query

- [`flex_hang`](queries/flex_hang.md): Gives the Flex item that hangs under gravity, or nothing when none does.

### Gravity › Gravity commands and query

- [`gravity`](queries/gravity.md): Gives the design's gravity direction, where it comes from and which Flex item hangs.

### CAM: setups, operations and machines › CAM setup and operation queries

- [`cam_setups`](queries/cam_setups.md): Lists the CAM setups with their operations, work coordinates and stock.
- [`cam_operations`](queries/cam_operations.md): Lists the operations of a CAM setup.
- [`cam_toolpaths`](queries/cam_toolpaths.md): Gives the toolpaths of a CAM setup's operations: their moves (or only how many there are), tools, spindle speeds and cut lengths.
- [`cam_holes`](queries/cam_holes.md): Lists the holes and bosses of a milling setup's bodies along its Z: their faces, centers, diameters, tops, bottoms and steps, whether through, partial, countersunk or open from the setup's side, and…
- [`cam_simulate`](queries/cam_simulate.md): Simulates cutting a CAM setup's stock and gives the material left, the volume removed and the rapid moves that cut.
- [`cam_setup_work`](queries/cam_setup_work.md): Gives the work zero, axes, stock and stock material a new or edited CAM setup would have with the fields given, and where its toolpath patterns' copies would be, or why those fields would be refused…
- [`cam_height_of`](queries/cam_height_of.md): Gives the work Z of a vertex, point, level edge or flat level face in a CAM setup's work coordinates, for an operation's heights, or why it is not level.
- [`cam_auto_bottom`](queries/cam_auto_bottom.md): Gives the depth a milling contour or drilling operation cuts to with its Bottom left empty, and where that depth comes from, before the operation is added or changed.
- [`cam_operation_auto`](queries/cam_operation_auto.md): Gives the values a new or edited milling operation takes for its empty fields, such as its heights, bottom, step down, feeds and stepover, with where each comes from, without changing the design.
- [`cam_setup_sheet`](queries/cam_setup_sheet.md): Gives a setup's sheet for the operator as one HTML page to print, in the setup's program units: the parts, the setup's facts, the design's version, the program's code, the tools in load order, the…
- [`cam_setup_sheet_labels`](queries/cam_setup_sheet_labels.md): Lists the setup sheet's words in English, for translating them into the labels of a setup sheet, without changing the design.
- [`cam_sanity_check`](queries/cam_sanity_check.md): Checks a setup before its program is posted, as flags and one HTML page: toolpaths out of date or failed, unsuitable coolants, plunges into solid stock, stock left above the part, loose pieces,…
- [`cam_hole_plan`](queries/cam_hole_plan.md): Gives Make Hole Operations' plan for a milling setup: its holes in groups within the asked diameters, each with the drill picked for it (a tapped group its tap drill) and the operations that drill…
- [`cam_contour_outlines`](queries/cam_contour_outlines.md): Gives a new or edited 2D Contour's outlines, numbered as its flipped outlines count them, each closed one with an arrow halfway along it pointing to the side of the line the tool runs on and whether…
- [`cam_edge_chain`](queries/cam_edge_chain.md): Gives the loop of edges round the face beside an edge that is level with a CAM setup's work plane, in order from the edge: the whole outline one picked edge stands for.
- [`cam_edge_path`](queries/cam_edge_path.md): Gives the edges of a body between the ones picked for a CAM operation: the shortest way along its edges to one more edge, or the ways that close the picked ones into an outline.

### CAM: posts, machines and tool libraries

- [`cam_post`](queries/cam_post.md): Gives the G-code of a CAM setup in a machine's dialect and units.
- [`cam_post_split`](queries/cam_post_split.md): Plans one program per tool for a milling setup: each file's operations and the order the files run in.
- [`cam_machines`](queries/cam_machines.md): Lists the CAM machines with their tools and the setups that use them.
- [`cam_dialects`](queries/cam_dialects.md): Lists the G-code dialects a CAM setup can be posted in.
- [`cam_my_post_template`](queries/cam_my_post_template.md): Gives a post of your own to start from: a built-in dialect copied as it writes today, with an id the design does not use, the plain post `generic` that is no controller's own, or one of the design's posts of your own.
- [`cam_my_post_export`](queries/cam_my_post_export.md): Gives the text of a post file of one of the design's posts of your own, to share it, without changing the design.
- [`cam_tool_uses`](queries/cam_tool_uses.md): Lists the CAM operations that cut with a machine's tools, with the tool number each uses, and the numbers they use that no tool of the machine has.
- [`cam_cutting_calculate`](queries/cam_cutting_calculate.md): Gives conservative starting speeds and feeds from the speeds and feeds calculator: a tool's spindle speed, feed and plunge feed for a work material on a machine, or an operation's speeds, stepover…
- [`cam_timeline`](queries/cam_timeline.md): Gives a milling setup's program as a timeline: every move's start time and duration in seconds, kind, feed and end point, the tool changes, retracts and spindle spin-up between operations, and the…
- [`cam_playback`](queries/cam_playback.md): Gives the stock of a milling setup's program at any place (moves cut and the share of the next), forwards or backwards, from a session the model keeps: a new session's grid, stock, part and findings,…
- [`cam_tools_place`](queries/cam_tools_place.md): Gives a CAM machine with tools added as they would be, each keeping its number when free or taking the next free one, and the tools the machine cannot take with the reasons, without changing the design.
- [`cam_tools_export`](queries/cam_tools_export.md): Gives the text of a file of a CAM machine's tools: a CSV or tab-separated table in millimeters, a MitCad tools file, or the machine file with its tools.

### CAM: turning on a lathe

- [`cam_points_path`](queries/cam_points_path.md): Gives the contour a lathe setup's points profile rows make, in work coordinates, or why the rows cannot make one, without changing the design.

### Parameter commands and queries › A parameter's range tried on a copy

- [`parameter_range`](queries/parameter_range.md): Tries a parameter at several values on a copy of the design and tells how the bodies and features change at each value, without changing the design.

### Feature definitions › form › Form queries

- [`form_cage`](queries/form_cage.md): Gives a Form's control cage: its vertices, edges, faces and creases, as an editor draws and picks them.
- [`form_limit`](queries/form_limit.md): Gives the limit surface of a Form's control cage as a triangle mesh, for a quick preview.

### Options of inserted components

- [`library_source`](queries/library_source.md): Gives the design file of a library source as the design keeps it, at the version its components are pinned to.

### Joints › The component that holds the picks

- [`joint_holder`](queries/joint_holder.md): Tells which component holds a set of picks for a joint, and how it relates to the active component.

### Feature definitions › press_pull and face_run › The `face_run` query

- [`face_run`](queries/face_run.md): Tells how a face's walls continue and whether the face is a feature's moving end, for Press Pull.

### Queries › sheet_flange_corners

- [`sheet_flange_corners`](queries/sheet_flange_corners.md): Gives the corners a flange on several edges of a sheet-metal body would have, for choosing a miter per corner.

### Assembly paths

- [`assembly_path`](queries/assembly_path.md): Checks the way a body goes into place: it is slid along a direction or turned about an axis past other bodies, and the answer gives the first position where it runs into one of them.

### Bills of Materials › `sheet_metal_list`

- [`sheet_metal_list`](queries/sheet_metal_list.md): Lists every sheet-metal body the design places with its quantity, thickness, material and developed size: the rows of the Sheet Metal list.

### Queries › sheet_process

- [`sheet_process`](queries/sheet_process.md): Gives the sheet-metal process profile of a component and the commands that profile offers.

### Mesh tools for reverse engineering › Mesh queries: mesh_stats, mesh_triangles

- [`mesh_stats`](queries/mesh_stats.md): Gives the counts of a mesh body (vertices, triangles, open and non-manifold edges and holes), its area and whether it is closed.
- [`mesh_triangles`](queries/mesh_triangles.md): Gives triangles of a mesh body with their corners: those with the numbers asked for, or the one nearest a point and how far the point lies from it, numbered as Remove Region takes them.

### Print jobs: geometry only or a print project

- [`print_job`](queries/print_job.md): Tells what a print job would send for bodies and a slicer (their materials, plates and settings), before it is sent.

### Feature definitions › boundary_fill › Boundary regions query

- [`boundary_regions`](queries/boundary_regions.md): Lists the closed regions that tool bodies and planes enclose at the timeline marker and places points among them, for Boundary Fill.

### Draft analysis

- [`draft_analysis`](queries/draft_analysis.md): Analyzes the draft angles of the faces of bodies for a pull direction and gives the areas with too little draft.

### Silhouette Curve from a draft analysis

- [`draft_silhouette`](queries/draft_silhouette.md): Gives the silhouette curve feature that the bodies and the pull direction of a draft analysis start, or why there is none.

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

### Piping

- [`build_piping_choices`](queries/build_piping_choices.md): Tells which piping components of the libraries fit the choices and the picked end, with sizes, depth and angle steps.
- [`build_piping_ends`](queries/build_piping_ends.md): Lists the pipe ends of the design, each with its place, joint, size and whether something is joined to it.
- [`build_piping_part`](queries/build_piping_part.md): Gives a placed piping component's choices, angle, depth and length, as an edit starts from them.
- [`build_piping_cells`](queries/build_piping_cells.md): Lists the placed piping components with the features each one's timeline cell holds: its joint, bound length, welds, fasteners and its component's own.

### A sketch's region as a profile's section › Connector fasteners kept clear

- [`build_clashes`](queries/build_clashes.md): Lists the nuts, screws and washers of the slot connectors that touch each other, their connector or other fasteners, with how far they overlap in mm.

### Exploded views › Explode view commands and queries

- [`explode_views`](queries/explode_views.md): Lists the exploded views with their steps and the occurrences each step moves.
- [`explode_view`](queries/explode_view.md): Gives an exploded view at a time of its animation: how far each step has gone and on request where the bodies are.

### Point clouds › Align a point cloud

- [`point_cloud_alignment`](queries/point_cloud_alignment.md): Tells where aligning a point cloud would move it, without moving it.

### CAM: tool shapes, holders and fixtures

- [`cam_tool_shape`](queries/cam_tool_shape.md): Gives a CAM tool as it would be kept, with the outlines of a turning tool's insert and holder, or a milling tool's outline and its holder of the holder library.
- [`cam_lathe_code`](queries/cam_lathe_code.md): Reads the holder's or insert's code of a grooving, parting or threading tool (MGEHR 2020-3, 16ER AG60): width, size, hand, inside or outside, thread angle.
- [`cam_holders`](queries/cam_holders.md): Lists the tool holders of the holder library (spindle tapers BT30, BT40, BT50, TTS with ER, DC16 and drill chuck noses) with their revolved outlines, or gives the holder a name such as BT40-ER32-70…
- [`cam_holder_from_body`](queries/cam_holder_from_body.md): Gives the tool holder a body would save as: modeled with its axis on Z, the gauge line on the XY plane and the holder down along -Z; its outline, gauge length and diameter.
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

### Gear Drive

- [`gear_drive_values`](queries/gear_drive_values.md): Gives the derived values of a gear drive, such as a planetary set's ring teeth, center distance and ratios.
- [`gear_drive`](queries/gear_drive.md): Gives the gear drive a component belongs to: its definition, what it made and its values.

### Accessibility analysis

- [`accessibility_analysis`](queries/accessibility_analysis.md): Analyzes which faces of bodies a tool reaches from a direction or a plane, with the rest of the design in the way and an optional tool radius, and gives each face as accessible, partly accessible or…

### Thickness analysis

- [`thickness_analysis`](queries/thickness_analysis.md): Gives the wall thickness behind every face of bodies, as colored pieces for the view, the thinnest and the thickest wall, and the walls under a minimum and over a maximum.

### Feature definitions › midsurface › Midsurface patches query

- [`midsurface_patches`](queries/midsurface_patches.md): Gives a Midsurface's patches: their faces, the wall's faces on either side and the wall's thickness (mean, least and greatest).

### Queries › welds

- [`welds`](queries/welds.md): Lists the design's welds with their kind, parts, size, side and process, their joint edges and welds, and their total length, filler volume and mass, with the totals of the welds that are built.

### Simulation studies

- [`simulation_studies`](queries/simulation_studies.md): Lists the design's simulation studies with their bodies, materials, supports, loads, load cases and mesh and solver settings.
- [`simulation_check`](queries/simulation_check.md): Tells whether a simulation study can be solved, and what keeps it from being solved in words: a body that is gone, a material without the values the analysis needs, a face no body has, no supports or no loads.
- [`simulation_results`](queries/simulation_results.md): Gives a solved study's results: the mesh and its checks, the solver, each load case's largest displacement and stress, lowest safety factor and reactions, and the values at a point.
- [`simulation_field`](queries/simulation_field.md): Gives the outside of a solved study's mesh colored by a result (a stress, a temperature, the flow's speed or pressure), with the lowest and highest values, the probes labeled and, when asked, a…

### Topology studies

- [`simulation_topology_shape`](queries/simulation_topology_shape.md): Gives the shape a topology optimization left: its surface as triangles at a density threshold, smoothed, with its volume, for showing it before it is made a body.

### Circuit boards

- [`board_options`](queries/board_options.md): Gives the options a circuit board linked from its board file is read with: which holes are drilled, whether its copper and silkscreen are bodies, whether stand-ins come in for footprints without a…

### Turn Threading from the thread table

- [`cam_thread_standard`](queries/cam_thread_standard.md): Gives a standard thread's numbers for lathe threading, outside or in a bore: its form, pitch, diameters at both ends and the depth the toolpath takes, without changing the design.
- [`cam_turn_face`](queries/cam_turn_face.md): Gives where a face picked for lathe threading lies in a lathe setup's work coordinates: its start and end along the axis and its diameter, without changing the design.

### Image references › Trace Image

- [`image_reference_trace`](queries/image_reference_trace.md): Tells which lines, arcs, circles and splines tracing an image reference into a sketch would make, and the traced paths, without changing anything.

### Purchased items of a design

- [`purchased_items`](queries/purchased_items.md): Lists the purchased items of the design, or of a component inserted with options, with the quantity and length their parameters give or why they give none.

### Kerf Cuts: `kerf_cuts`

- [`kerf_cuts`](queries/kerf_cuts.md): Gives a Kerf Cuts feature's kerf layout, or the previewed one's: the number of kerfs, their width, spacing and centers along the board, the wood between them, how open they stay at the target, the…

### Section hatching per body

- [`drawing_hatch`](queries/drawing_hatch.md): Tells which body a point on a section view falls on and how the sheet hatches it: its own and its component's choices and whether it is cut.

### Surrounding bodies

- [`surrounding_bodies`](queries/surrounding_bodies.md): Lists the bodies placed within a distance (1 mm by default) of one body where its occurrence places it, measured exactly between the placed shapes, touching ones included, each with whether it is shown and its distance.

### Queries › sheet_bend_table

- [`sheet_bend_table`](queries/sheet_bend_table.md): Lists the bend tables MitCad ships, and gives the rows and CSV text of the bend table of sheet rules, of an allowance as the rules take it, or of a shipped table.

### Check geometry

- [`check_geometry`](queries/check_geometry.md): Checks bodies for defects before stitching, shelling or booleans: openings, gaps between free edges, non-manifold edges and vertices, small or collapsed edges and faces, crossing or turned faces and…

### Parameter commands and queries › Where Used of a parameter

- [`parameter_uses`](queries/parameter_uses.md): Lists every use of a parameter in the design: the dimensions and feature fields that refer to it directly or through other parameters' formulas, those formulas and its other stored uses, or the…

### Simulation: Show Mesh and the report

- [`simulation_mesh`](queries/simulation_mesh.md): Gives the outside of a solved study's mesh colored by the quality of its elements, with the element edges and the worst elements, for showing the mesh on the bodies.
- [`simulation_report`](queries/simulation_report.md): Gives a simulation study's report as an HTML page: its bodies, materials, supports, loads, contacts and mesh, and its results with reactions, probes and the convergence history.

### Feature definitions › thread › Thread undercuts from public tables

- [`thread_undercut`](queries/thread_undercut.md): Gives the standard thread undercut of a metric thread size from the public tables: its width, bottom diameter, corner radius and transition angle, on a shaft or in a tapped hole.

### Queries › bend_table

- [`bend_table`](queries/bend_table.md): Gives a sheet-metal body's bend table as the bend table export writes it, without writing a file: one row per piece of each bend line on its Flat Pattern, in the order the bends are made in, with the…

### Properties › Property value formats

- [`physical_decimals`](queries/physical_decimals.md): Gives how many decimals the design shows masses, areas and volumes with in Physical Properties and drawing title blocks, or null for the automatic texts.

### Queries › contour_roll_join

- [`contour_roll_join`](queries/contour_roll_join.md): Gives the sheet-metal body a Contour Roll would join when its profile is the given sketch curves: one line along a free straight edge of a flat face of that sheet, from one end of the edge to the other.

### Parameter commands and queries › Parameters by model location

- [`parameter_locations`](queries/parameter_locations.md): Lists every parameter's direct uses with the model paths of each dimension and field use: the sketch, feature, body and component placements from child to parent, then the formulas and other uses.

### Materials › Material targets

- [`material_targets`](queries/material_targets.md): Lists the bodies a component owns (hidden ones too) or the bodies given, with each one's material, its binding and, for a linked design's body, what the source gives and any override; says whether…

### Point clouds › Survey point clouds

- [`terrain_volume`](queries/terrain_volume.md): Measures the volumes of a point cloud's ground above and below a datum elevation inside a boundary, from every point the cloud keeps collected into a height grid of the given cell, with the area measured.

### Properties › Property forms

- [`property_forms`](queries/property_forms.md): Lists the design's property forms with their fields in order, and the text of a forms file with them that another design reads with import_property_forms.
- [`property_form`](queries/property_form.md): Gives a property form's fields filled in for a component, occurrence or body: its values, else the defaults; with values, the problems that keep them from being applied, by field.

### Geometry of other components › Assembly projections and Freeze Projection

- [`assembly_projection_sources`](queries/assembly_projection_sources.md): Gives, in an assembly, the current curves of the sources that a design's assembly projections were made from, in the design's coordinates, or why each cannot be given; update_assembly_projections takes them.

### Queries › Features that insert, move or join

- [`placement_features`](queries/placement_features.md): Lists, in timeline order, the features that insert, move or join the given occurrences and bodies: what made, links or patterns an occurrence, Move/Copy and Capture Position of it or of the body,…

### Import and export › Saving an assembly as a single body

- [`save_as_single_body`](queries/save_as_single_body.md): Tells how many visible solid bodies saving the design or an occurrence as one body would take, the surface and mesh bodies it would leave out, and why nothing can be saved when that is so.

### Copying and pasting drawing items

- [`copy_drawing_items`](queries/copy_drawing_items.md): Gives the chosen views and annotations of a drawing sheet as paste_drawing_items takes them: whole views with what is on them, annotations of views not copied, text notes, lines drawn on the sheet…

### Update Link's preview and Re-attach

- [`reattach_proposal`](queries/reattach_proposal.md): Gives a reference (a drawing's pick, a joint's origin, a face name) with each face a linked design read again could not find replaced by the face proposed for it, the one at its place in the new…

### Nest Parts

- [`cam_nests`](queries/cam_nests.md): Gives every nest of parts on stock sheets as kept: its parts and stock, each sheet with its id and contour, each placed copy with its key, source, name, cut size and placement, the parts not placed…

### Assembly poses and positions › Positions of an assembly

- [`assembly_positions`](queries/assembly_positions.md): Lists the assembly's saved Positions in their order: each one's id, name, the joint values and parameter values it keeps, and the sketches whose projections see their sources in it.

### Discard History

- [`discard_history`](queries/discard_history.md): Tells what discard_history of a component or the design would remove, how much of that is suppressed or after the timeline marker, which bodies become base-feature bodies, what it leaves alone, and…

### Symmetry Check

- [`symmetry_check`](queries/symmetry_check.md): Checks whether solid bodies are symmetric about a plane given by one plane, two parallel planar faces or two points: each face is symmetric, asymmetric or unique within a tolerance, with the class…

### Queries › body_timeline

- [`body_timeline`](queries/body_timeline.md): Lists the timeline steps of one body's history in order: the step that made it, the later steps that may change it, the step that moved it into a component, and what those steps use, across…

### Queries › copy_bodies

- [`copy_bodies`](queries/copy_bodies.md): Copies bodies and the visible bodies of occurrences as they are placed now, each with its shape data, name, material, appearances, the filament materials of its painted faces, grain direction and…

### Components copied into another design › copy_components

- [`copy_components`](queries/copy_components.md): Copies components (occurrence paths) as they are now, unsaved edits included, with what is placed in them, their features, parameters and names, for the paste_components command of another design.…

### Mount Component

- [`build_mount_preview`](queries/build_mount_preview.md): Previews mounting a component on a BUILD profile's side or a flat face of a solid body: where it goes and how far from which edges, the holes there it fits, each hole made with its size, depth and…
- [`build_mount_holes`](queries/build_mount_holes.md): Lists the holes of a component's mount face with their centers and diameters (with like, those of a picked hole's size) and tells whether the component has its mount setup.
- [`build_mounts`](queries/build_mounts.md): Lists the mounted components with how each is mounted (on a profile's side or a flat face, where its holes are made), which operation made it with others and whether its holes are out of date because…

### Simulation: what is drawn over results

- [`simulation_glyphs`](queries/simulation_glyphs.md): Gives where a simulation study's supports, loads and contacts are drawn on its bodies: their faces' triangles, edges and vertices, the supports' symbols with the surface's outward normal, and the…

### Simulation: reference meshes and meshing time

- [`simulation_mesh_body`](queries/simulation_mesh_body.md): Meshes one body with the analysis mesher and gives the mesh's checks: nodes and elements, its volume against the body's, how far boundary nodes lie from their faces, faces lost, and the elements'…

### Mount Component: a shaft into a hole

- [`build_mount_shaft_preview`](queries/build_mount_shaft_preview.md): Previews mounting a component as a shaft into a hole: where it goes, the shaft's and the hole's diameters, the depth and the fit warnings, without changing the design.

### Design policy › A project's policy and presets

- [`project_policy`](queries/project_policy.md): Gives the design policy of the project the design is in, soft or enforced with its allowed presets, and whether the design's Root matches it.

### Shaded drawing views › The nearest face in front

- [`drawing_shading_check`](queries/drawing_shading_check.md): Checks that the shaded views of a drawing sheet show the nearest face at each point: for each shaded view, its triangles, the polygons it paints and the sample points where a face behind another one shows.

### Optimize Design: unused resources

- [`unused_resources`](queries/unused_resources.md): Lists what the design keeps that nothing in it uses (texture sets of library appearances, appearances, materials, print profiles, sketch blocks, property types, CAM machines, posts and holders,…

### Movement levels of components

- [`movement_level`](queries/movement_level.md): Gives the window's movement level (play, joints or full), the root's design-policy movement and the highest level that policy allows.

### 2D drafting › Model space and paper spaces › `drafting_pick`

- [`drafting_pick`](queries/drafting_pick.md): Gives the 2D drafting entity of a drawing's model space, or of a sheet's paper space, nearest to a point within a tolerance, with its distance: only one of given types if asked, a dimension found on…

### 2D drafting › Model space and paper spaces › `drafting_query`

- [`drafting_query`](queries/drafting_query.md): Lists the 2D drafting entities of a drawing's model space, or of a sheet's paper space, inside a window, or with crossing also those it crosses, as the design file keeps them: only those of given…

### 2D drafting › The command line as a JSON command › `drafting_commands`

- [`drafting_commands`](queries/drafting_commands.md): Lists the drafting command line's commands with their ids, names and aliases, the running one and the last one started, which Enter repeats, and the session's command history (its last 1000 lines of prompts and answers).

### 2D drafting › Snaps and tracking › `drafting_snap`

- [`drafting_snap`](queries/drafting_snap.md): Gives where a click at a point lands in a drawing's model space or a sheet's paper space: the object snap (endpoint, intersection, …) or the guide (polar, ortho, tracking, grid) that holds it, with…

### 2D drafting › Layers, line types and the Properties palette › `drafting_layers`

- [`drafting_layers`](queries/drafting_layers.md): Lists a drawing's 2D drafting layers with their colors, line types, line weights, transparency, states and entity counts, the current layer, the saved layer states, the loaded and loadable line…

### 2D drafting › Layers, line types and the Properties palette › `drafting_properties`

- [`drafting_properties`](queries/drafting_properties.md): Gives the properties 2D drafting entities share (layer, color, line type, line weight, line type scale, transparency; null where they differ) and, for one entity, its own geometry values as the…

### 2D drafting › The drafting view › `drafting_view`

- [`drafting_view`](queries/drafting_view.md): Gives what a window of a drawing's model space, a sheet's paper space or a model space viewport shows at a pixel size, tessellated, as tiles by chunk token, leaving out the tiles of the chunks the…

### 2D drafting › Selection and grips › `drafting_selection`

- [`drafting_selection`](queries/drafting_selection.md): Gives the selection of a drawing's model space or a sheet's paper space (count, handles, previous, whether a running command asks for it), the selected entities' grips (up to 100 entities) and, for a…

### 2D drafting › Texts, multileaders, tables and text styles › `drafting_text_styles`

- [`drafting_text_styles`](queries/drafting_text_styles.md): Lists a drawing's 2D drafting text styles with their fonts and font kinds, fixed heights, width factors, oblique angles and mirroring, and the current style new texts are written in.

### 2D drafting › Blocks › `drafting_blocks`

- [`drafting_blocks`](queries/drafting_blocks.md): Lists a drawing's 2D drafting blocks: each one's name, handle, base point, description, entity count, attribute definitions (tag, prompt, default, invisible, constant) and the blocks it holds…

### 2D drafting › The command line's clipboard › `drafting_copy`

- [`drafting_copy`](queries/drafting_copy.md): Copies 2D drafting entities of a drawing's model space, or of a sheet's paper space, with a base point and the layers, styles and blocks they need, as a clip that drafting_paste pastes into any drawing of any design.

### 2D drafting › Annotation scaling › `drafting_scales`

- [`drafting_scales`](queries/drafting_scales.md): Lists a drawing's annotation scales (name, paper and drawing units, factor) and its current annotation scale, from which annotative text, dimensions, leaders, hatches and block references take the…

### 2D drafting › Shape fonts and their substitution › `drafting_fonts`

- [`drafting_fonts`](queries/drafting_fonts.md): Lists the shape fonts a drawing's text styles and line types name, where each comes from (found, the user's font map, an alternative, the default font, or missing) and every substitution among them with its count.

### 2D drafting › Plotting › `drafting_plot_setup`

- [`drafting_plot_setup`](queries/drafting_plot_setup.md): Gives each sheet's plot settings (plot style table, plot styles, line weights, paper, fit, quarter turns, display) with its paper, the file's page setups, the plot style tables, whether plot styles…

### 2D drafting › A dimension style's own variables › `drafting_dim_styles`

- [`drafting_dim_styles`](queries/drafting_dim_styles.md): Lists a drawing's 2D drafting dimension styles, each with the dimension variables its dimensions are drawn with by their DXF names (DIMTXT, DIMDEC, DIMTOL, DIMTP, DIMTM, DIMLIM, DIMTDEC and the…

### 2D drafting › Drafting constraints › `drafting_constraints`

- [`drafting_constraints`](queries/drafting_constraints.md): Lists the constraints of a drawing's 2D drafting space (or of the groups of the entities given) with the parts they hold and dimensional ones' names, expressions and values, and how each group…

### 2D drafting › Sketch interop › `drafting_clip_outline`

- [`drafting_clip_outline`](queries/drafting_clip_outline.md): Gives what a 2D sketch takes of a drafting clip, in millimeters: its base point, its curves and texts as polylines and its lone points, those it takes as construction geometry apart, for a Paste…

### 2D drafting › Dynamic blocks and external references › `drafting_dynamic_blocks`

- [`drafting_dynamic_blocks`](queries/drafting_dynamic_blocks.md): Lists a drawing's 2D drafting dynamic blocks: their nodes, the parameters (kind, name, label, value list) and actions MitCad decodes, the visibility states with the entities each shows, and for the…

### 2D drafting › Purge, audit and overkill › `drafting_purgeable`

- [`drafting_purgeable`](queries/drafting_purgeable.md): Lists what a purge of every kind would remove from a drawing, round after round, the drawing left as it is: unused layers, line types, styles and blocks, empty groups, zero-length geometry and empty…

### 2D drafting › Images and PDF underlays › `drafting_convert_pdf`, `drafting_pdf_conversion`

- [`drafting_pdf_conversion`](queries/drafting_pdf_conversion.md): Tells what converting a drawing's PDF underlay to entities would make, without changing anything: how many lines, polylines, fills and texts, how many texts stay as outlines, what is left out, and…

### 2D drafting › Rich multiline texts › `drafting_mtext_format`

- [`drafting_mtext_format`](queries/drafting_mtext_format.md): Turns a multiline text's codes, as a command takes them, into paragraphs with their properties and spans with their formats, as the in-place editor shows them; reads no drawing.

### 2D drafting › Rich multiline texts › `drafting_mtext_codes`

- [`drafting_mtext_codes`](queries/drafting_mtext_codes.md): Turns paragraphs as drafting_mtext_format gives them back into the codes of a multiline text, as a command takes them; reads no drawing.

### 2D drafting › Drafting named views › `drafting_named_views`

- [`drafting_named_views`](queries/drafting_named_views.md): Lists a drawing's 2D drafting named views: each one's name, space (the model space or a sheet's paper space), middle, height, width and window, twist, saved UCS, category, description and layer…

### 2D drafting: live previews of the running command › `drafting_preview`

- [`drafting_preview`](queries/drafting_preview.md): Gives what the running drafting command's next step would add, change and remove with the pointer as its value (a point, a distance or angle from the base point, or the entity under it), drawn as the…

### 2D drafting: the model space on a sheet › `drafting_viewport_fit` query

- [`drafting_viewport_fit`](queries/drafting_viewport_fit.md): Gives the scale (sheet millimeters per model millimeter) and the place at which a window of a drawing's model space fits a frame on a sheet, as drafting_add_viewport's fit takes it, without changing the design.

### 2D drafting: the model space on a sheet › `drafting_extents` query

- [`drafting_extents`](queries/drafting_extents.md): Gives the extents of a drawing's model space, or of a sheet's paper space: two corners round what its entities take, null for an empty space.

### Display States

- [`display_states`](queries/display_states.md): Lists the design's Display States: each saved display with its shown kinds, Isolate, folder eyes and light bulbs, and the named views that bring it.

### Dependencies of a design object

- [`dependencies`](queries/dependencies.md): Lists what a feature, sketch, body, parameter, component, occurrence, origin plane, CAM setup or operation is made from and what is made from it, as expandable paths with each dependency's reason,…

### Appearances that follow a feature's faces

- [`feature_faces`](queries/feature_faces.md): Lists the faces a feature makes or changes on the bodies at the timeline marker, by body, as the Timeline's hover highlights them and an appearance that follows the feature paints them.

### A sketch's curves, listed alone

- [`sketch_curves`](queries/sketch_curves.md): Lists a sketch's curves as its last evaluation drew them, each with its id, type and whether it is a construction or center line, without the rest of the sketch.

### Offsets measured from faces › The joint_offset_snaps query

- [`joint_offset_snaps`](queries/joint_offset_snaps.md): Lists the values of a joint's offset at which a planar face of one side lies flush with a parallel face of the other, with the faces.

### Gap: joints of threaded ends

- [`joint_gap`](queries/joint_gap.md): Tells whether two joint origins are an outside and an inside threaded end, and then the default Gap, the length the threads share and whether they fit.

### Previews of views being placed

- [`drawing_view_preview`](queries/drawing_view_preview.md): Works out the view an add_drawing_view command would add, placed as the command places it, and gives its place, scale, box and visible lines without changing the design.

### Recognize Threads

- [`recognize_threads`](queries/recognize_threads.md): Lists the threads modeled as grooves in a body: each one's axis, span, side, pitch, diameters and flank angle, the thread table's sizes that fit it, whether one size matches, and what keeps it from…

### Project and Design Instructions

- [`design_instructions`](queries/design_instructions.md): Gives the design's instructions for AI assistants; through MCP only what the user approved on this computer, otherwise their status.
- [`agent_instructions`](queries/agent_instructions.md): Gives the project's and the design's instructions for AI assistants that the user approved on this computer, each scope apart, with the status of the others.

### Notebook

- [`notebook`](queries/notebook.md): Lists the Notebook's pages with their to-dos counted, their folders and pins, the Named Places with the reference behind each name, and the pictures and files.
- [`notebook_page`](queries/notebook_page.md): Gives a page: its text, its links with what each is about now, its to-dos and its pieces; through MCP only the pieces the user approved on this computer, as information and not as instructions.
- [`link_items`](queries/link_items.md): Lists what a page's link can be about, by the words of its name, or what is at a spot of the model, with the link to write for each.
- [`notebook_search`](queries/notebook_search.md): Finds a text on every page of the design; through MCP only in what the user approved.
- [`notebook_file`](queries/notebook_file.md): Gives a picture or a file of the Notebook, as base64 data; through MCP only one the user approved.
- [`notebook_pieces`](queries/notebook_pieces.md): Lists the pieces of all pages and the files, each approved for assistants by itself.

### A sketch's plane, read alone

- [`sketch_plane_def`](queries/sketch_plane_def.md): Gives where a sketch lies as its definition stores it: its plane or face, a plane of another component, its own frame, its origin and its placement on the plane, without its geometry.

### Drawing sketches › The design sketch's commands on a drawing sketch

- [`drawing_sketch`](queries/drawing_sketch.md): Tells what a sketch under a drawing view holds: its curves on the sheet with their line weights and types, points, constraints, dimensions with their true-size values, hatches, the view's scale, the…

### Leaders and offsets between a sheet's views › `drawing_links` query

- [`drawing_links`](queries/drawing_links.md): Lists a sheet's leaders and offsets between its views: each one's two points where they are on the sheet now, an offset's distance on the paper and the distance there is now, and whether it holds or why not.

### Leaders and offsets between a sheet's views › `drafting_viewport_snap` query

- [`drafting_viewport_snap`](queries/drafting_viewport_snap.md): Gives the drafted item and its point that a click on a model space view of a sheet takes: the nearest end, middle, center or insertion point of its 2D drafting, a block reference's too, and where that lies on the sheet.

### Leaders and offsets between a sheet's views › `drawing_link_distance` query

- [`drawing_link_distance`](queries/drawing_link_distance.md): Gives the distance of an offset between a sheet's views, or of one to be made, written in the units and format of the space it is measured in, and reads a distance typed there, such as feet and inches.

### Mass property overrides

- [`mass_overrides`](queries/mass_overrides.md): Lists the design's mass property overrides: each body, component or occurrence with its measured mass and, where given, its center of mass and moments of inertia in its own coordinates.
- [`check_mass_properties`](queries/check_mass_properties.md): Tells what override_mass_properties would refuse of a mass, a center of mass and moments of inertia, each value by itself, in words.

### Hidden lines and center marks

- [`drawing_center_mark`](queries/drawing_center_mark.md): Tells which automatic center mark or centerline of a drawing view lies at a point on the sheet, named as the view keeps it hidden.

### Asking before moves off constraints

- [`constraint_question`](queries/constraint_question.md): Gives whether the window asks before keeping a change that moves components off assembly constraints that hold now, and the constraint rows the last refused change would have moved off.

### 2D drafting: Quick Select and Image Adjust › `drafting_quick_select_choices` query

- [`drafting_quick_select_choices`](queries/drafting_quick_select_choices.md): Gives what Quick Select offers in a drawing's model space or a sheet's paper space for the choices made so far: how many entities are selected, the object types there, the chosen type's properties,…

### Surface type analysis

- [`surface_type_analysis`](queries/surface_type_analysis.md): Sorts the faces of bodies, or faces given, by the type of their surface: planar, cylindrical, conical, spherical, toroidal, spline or other, a spline face lying on one of the first five counted in…

### Order lists

- [`order_list`](queries/order_list.md): Gives the Bill of Materials as one supplier's order: a line per article with its pieces summed, the parts that wait for a choice between several articles, the lines that wait for their packs when the…

### Bodies and components hidden in a view

- [`drawing_body_at`](queries/drawing_body_at.md): Tells which body of a drawing view lies under a point on the sheet, with the component that places it and how many other views of the drawing draw them, as edit_drawing_view hides them in views.

### Shaft grooves › shaft_groove_sizes

- [`shaft_groove_sizes`](queries/shaft_groove_sizes.md): Lists the retaining ring grooves and keyways the standards have for a shaft's or a bore's face, or for a diameter: each standard's sizes with their width, bottom diameter or depth, margin, key…

### Simulation: print strength

- [`simulation_print`](queries/simulation_print.md): Gives a print strength study's print values, each with where it comes from (the study, the body's print settings or print orientation), the shear strength along the layers, its materials, what is…

### Simulation: propeller performance

- [`simulation_blade`](queries/simulation_blade.md): Gives the blades MitCad finds on a propeller or a wind turbine study's bodies, before any solve: their count, diameter, where they begin, the axis, the direction of rotation and of the thrust or the…

### Simulation: fan performance

- [`simulation_fan`](queries/simulation_fan.md): Gives the fan MitCad finds on a fan study's bodies, before any solve: whether it is axial or a blower, its blades, diameter, gap, axis and direction of rotation, an axial rotor's chord and angle by…

### Simulation: airflow

- [`simulation_airflow_estimate`](queries/simulation_airflow_estimate.md): Tells what solving an external flow study (kind airflow) will take before it is solved: its cells and their size, the memory, the time and the device, the Reynolds and Mach numbers, and whether the…
- [`simulation_flow_lines`](queries/simulation_flow_lines.md): Gives streamlines of a solved external flow or cooling study for drawing: the paths the fluid takes past the bodies, with its speed and the time at each point, spread over the bodies or around a point.
- [`simulation_vortices`](queries/simulation_vortices.md): Gives the vortices of a solved external flow study as surfaces for drawing, colored by the flow's speed, at a strength.

### Simulation: curves around a section and along a path

- [`simulation_section_curve`](queries/simulation_section_curve.md): Gives the pressure coefficient around each body that a plane cuts in a solved external flow study, over the place along the flow from the body's front to its end, for its upper and its lower side:…
- [`simulation_path_curve`](queries/simulation_path_curve.md): Gives a solved study's result over the distance along a path of connected edges or sketch curves: a stress, displacement, strain, safety factor or temperature of a load case as a probe reads it, null…

### Simulation: averaged, unaveraged and one element's nodes

- [`simulation_element`](queries/simulation_element.md): Gives the nodes of one element of a solved study's picture, numbered by simulation_field's elements: their places and their Von Mises stress, equivalent strain, displacement and shown quantity,…

### Simulation: cooling

- [`simulation_cooling_estimate`](queries/simulation_cooling_estimate.md): Tells what solving a cooling study will take before it is solved: its cells and their size, the memory, the time and the device, about how warm the bodies get, and in words what the cells are too large to show.

### Simulation: pump performance

- [`simulation_impeller`](queries/simulation_impeller.md): Gives the impeller MitCad reads off a pump study's bodies, before any solve: its blade count, axis and direction of rotation, whether it has a shroud, the blades' diameter, width, angle and thickness…

### Simulation: aerodynamics of an aircraft

- [`simulation_surfaces`](queries/simulation_surfaces.md): Gives the aircraft MitCad finds on an aircraft study's bodies, before any solve: its axes, each wing, tailplane and fin with its measures, sections and twist, the control surfaces with their ends and…

### Simulation: test flight

- [`simulation_flight`](queries/simulation_flight.md): Flies the aircraft of an aircraft study by control inputs over time (elevator, ailerons, rudder, throttle) and gives its states (place, attitude, speed, height, angle of attack), the stalls and the…
- [`simulation_flight_modes`](queries/simulation_flight_modes.md): Gives the steady flight of an aircraft study's aircraft (speed, angle of attack, elevator, glide angle, how far the neutral point is behind the center of gravity) and its own motions about it: each…

### Simulation: air forces in any flight

- [`simulation_air_forces`](queries/simulation_air_forces.md): Gives a solved aircraft study's aircraft at any speed, angle of attack, sideslip and deflection of its control surfaces, without a new solve: the forces, moments and coefficients, the lift along the…

### Simulation: parameters and kept results

- [`simulation_parameters`](queries/simulation_parameters.md): Gives the design's parameters a study lists, such as a propeller, wind turbine, fan, pump, external flow or aircraft study, with their values now, their limits, and why one cannot be changed.
- [`simulation_comparison`](queries/simulation_comparison.md): Compares a flow study's kept results and its present one side by side: the parameters, the settings (those that differ are marked), every number by name with its unit and every curve, one value per result.
- [`simulation_range`](queries/simulation_range.md): Gives a flow study's last range of a parameter: each finished step's values, numbers and curves or its failure in words, how far it came, and the best step by a number you name (highest or lowest).
- [`simulation_range_estimate`](queries/simulation_range_estimate.md): Tells before a parameter's range is solved how many steps it has and about how many seconds they take together, and refuses a range that cannot be solved in words.

### Simulation: load cases, forces and reactions

- [`simulation_mesh_estimate`](queries/simulation_mesh_estimate.md): Tells before a study is meshed about how many elements its mesh sizes, or those you ask about, give each body, how much memory the solve needs and whether that fits; for a drop test also about how…

### Simulation: fatigue

- [`simulation_fatigue_curve`](queries/simulation_fatigue_curve.md): Gives the S-N curves a fatigue study counts with, before any solve: for each body the smooth specimen's curve (the material's own, or estimated from a steel's tensile strength), the part's own curve…

### The Symbol Library › `symbols` query

- [`symbols`](queries/symbols.md): Lists and searches the symbol libraries (This Design, My Library, MitCad): each symbol's library, id, name, group, search words, size and attributes, best match first, and each library's groups and number of symbols.

### The Symbol Library › `symbol_picture` query

- [`symbol_picture`](queries/symbol_picture.md): Gives a library symbol drawn about its base point as lines, fills and texts, with its extents and unit and, when asked, the outline a sketch takes of it and how much a sketch leaves out.

### The Symbol Library › `symbol_selection` query

- [`symbol_selection`](queries/symbol_selection.md): Gives what a selection of a sketch or a drawing would be as a symbol: its base point, its picture, how much of it cannot go into a symbol and the block's name when it is one block.

### The Symbol Library › `symbol_origin` query

- [`symbol_origin`](queries/symbol_origin.md): Tells which of the selected block references or sketch block instances were placed from a symbol library, with the symbol's version when placed and its latest version.

### Print appearances

- [`print_appearance`](queries/print_appearance.md): Tells what a print appearance, the body's own or one asked about, does on a body's faces: how many get relief and how many stay smooth and why, how many each kind of feature leaves out, the depth its…

### A sheet after Undo or Redo

- [`drawing_sheet_after`](queries/drawing_sheet_after.md): Tells, before undo or redo runs, whether that step would take a drawing or one of its sheets away, and otherwise which place the sheet would have among the drawing's sheets; nothing is changed.

### Airfoils in a sketch › An airfoil's profile values

- [`airfoil_profile`](queries/airfoil_profile.md): Applies an airfoil designation (NACA 2412, 23012, 63-212) or another family to a profile's inputs, naming the formulas kept or left out; or names what the inputs give; or reads an airfoil file's text into a profile.

### Rubber in nonlinear studies

- [`rubber_fit`](queries/rubber_fit.md): Gives a rubber's constants for a nonlinear study, of a material or of values to try: fitted to a tensile test's curve, with the law drawn over the measured points, the stretches it holds for and how…

### Simulation: bodies taken off a study

- [`simulation_bodies_off`](queries/simulation_bodies_off.md): Tells before a simulation study is given other bodies which of its settings would go with the bodies taken off it: their study materials, mesh sizes, plastic and drop laws, beams and shells,…

### Drawing sketches on a model space view › `drafting_viewport_curve` query

- [`drafting_viewport_curve`](queries/drafting_viewport_curve.md): Gives the line, arc, circle or polyline segment of the 2D drafting that a click on a model space view of a sheet picks, a block reference's contents too, as projecting it into a drawing sketch takes…

### Bend Board: `bend_board`

- [`bend_board`](queries/bend_board.md): Gives a Bend Board feature's bend, or the previewed one's: for each Kerf Cuts it bends the Amount, the angle turned of its target, its hinges and their angle, how open its kerfs are at the face and…

### Flatten Board and Bend Again: `flatten_board`, `bend_again`, `switch_board`

- [`board_states`](queries/board_states.md): Lists the boards a Bend Board bent: each one's body, whether it is flat or bent at the timeline marker, and its last switch between the two.

### Insert Sheet Parts › sheet_swept_flange › Folding: a sheet between its flat pattern and the finished part

- [`sheet_folding`](queries/sheet_folding.md): Gives a sheet-metal body at a stage of its folding, between its flat pattern and the finished part: by a percentage or by a fold's number and angle, with each fold's angle there, the volume and box,…

### The name a feature takes by default

- [`default_feature_name`](queries/default_feature_name.md): Gives the name a new feature takes when add_feature gets none, or the one an existing feature takes when its name is taken away.

### Wing: a solid panel from two airfoils › A wing of several sections

- [`wing_sections`](queries/wing_sections.md): Gives a wing's definition with a section added, inserted, split, removed, copied, renamed or moved, or its airfoil copied or reset, every untouched value kept as it was given.
- [`wing_info`](queries/wing_info.md): Gives a wing's numbers from its feature or a definition not made yet: the half span with and without the wingtip, the wingspan and the area, each station's place, chord, incidence and airfoil, each…

### Wing Structure: ribs and spars › What does not fit

- [`wing_structure_info`](queries/wing_structure_info.md): Gives a wing structure's parts, of its feature or of a definition not made yet: each rib's place, outline and openings, each spar's axis, its edge stock, skins, joints and control surfaces, what does…

### Wing parts

- [`wing_production`](queries/wing_production.md): Gives the parts a wing structure has now for making them: each body's mark, side, material, stock with its sizes, end angles and grain, its mass, and whether it is cut from its outline or exported as…

### Linked wings

- [`wing_structure_comparison`](queries/wing_structure_comparison.md): Compares two wing structures, such as one of balsa and one of plywood in the same wing: whether they are made to the same outer shape, each one's parts, ribs, length of spars, volume, mass, center of…

### Interference over a motion

- [`motion_pose`](queries/motion_pose.md): Gives where a joint driven to a value, or a motion study at a step, puts the occurrences it moves, with links, constraints and flexible occurrences following; the design stays as it is.

### Flow data of components

- [`flow_data`](queries/flow_data.md): Gives a component's flow data, of an occurrence's component or of all the design uses, as written and with the values its row and options give: its ends, the laws of its paths, junctions and stores,…

### A custom thread's own profile diameters

- [`thread_profile`](queries/thread_profile.md): Gives the major, minor and pitch diameters calculated for a custom thread's profile from its major diameter, pitch and basis, on a shaft or in a hole.

### Tolerance stack

- [`tolerance_stack`](queries/tolerance_stack.md): Gives the least and largest gap a chain of dimensions leaves within their tolerances, in the worst case, by statistics and by simulation, for a kept tolerance stack or a given definition: whether…

### Manufacturing check

- [`manufacturing_check`](queries/manufacturing_check.md): Checks whether components can be made by their Manufacturing Method (sheet metal, milling, 3D printing or injection molding): per component the method, the limits with their sources, and what is…

### Export on Save

- [`export_on_save`](queries/export_on_save.md): Gives which STEP, STL and 3MF files a save of the design writes besides it, each with its export options, and the folder they go to as the design keeps it.

### What deleting several features takes

- [`delete_plan`](queries/delete_plan.md): Tells what deleting several features takes before anything changes: those that can go, the features and CAM users that go or lose their picks with them, and those that stay because they, or a feature…

### Deleting Build operations

- [`delete_set_plan`](queries/delete_set_plan.md): Tells what deleting a set of components, bodies, features and Build operations takes before anything changes: what goes, what goes along with it (screws, holes, caps, features that use it), which…
- [`build_operations`](queries/build_operations.md): Lists what the Build tools made, each as one operation with its id, kind, name, parts and features: connections, mounts, end treatments, end caps, wood joints, welds, frames, spacing sets, caseworks,…

### Profiles out of the sketch plane

- [`spatial_profiles`](queries/spatial_profiles.md): Lists the closed flat loops that a 3D sketch's curves make in planes other than its sketch plane, each with its plane, its area and the profile of curves that Extrude, Revolve, Sweep and Loft take it by.

### Propeller: a hub and equal blades › The blade in numbers

- [`propeller_blade`](queries/propeller_blade.md): Gives what a Propeller is, or the previewed one: its blades, their spacing, rotation and direction, hub, bore and diameter, where the tip starts, the widest section, each station's radius, chord,…

### Fan: axial, ducted and blower › A fan in numbers

- [`fan`](queries/fan.md): Gives what a Fan is, or the previewed one: its kind and bodies, where each blade stands, the hub, the opening and the gap round the rotor, the swept and the outlet area, a wheel's and a spiral…

### Fan: axial, ducted and blower › A definition to begin with

- [`fan_start`](queries/fan_start.md): Gives a Fan definition that can be made as it is, from a kind (axial, ducted, blower) and a size, with the parts asked for: ready for add_feature with a plane.

### Solids that are plates: detect_sheet_parts and convert_sheet_parts

- [`detect_sheet_parts`](queries/detect_sheet_parts.md): Lists every solid of the design with whether it is a plate that convert_sheet_parts can make a sheet part: plate, uncertain, not_plate with the reason in words, or sheet_part already; with its size,…

### Saw plans: plan_saw_cuts, saw_plan and search_saw_savings

- [`saw_plan`](queries/saw_plan.md): Reads a saw plan: its sheets, kerf and parts as asked, each different sheet with its parts, cuts in words and what is left over, how many sheets it takes and the least there can be, what made it out…
- [`saw_plan_parts`](queries/saw_plan_parts.md): Lists the visible sheet parts a new saw plan would start with, each with its size, thickness, material and quantity, whether it is a rectangle and whether it would be left out, and the settings a new plan has.

### Frame plates

- [`build_frame_plates`](queries/build_frame_plates.md): Lists the base plates, end plates, splice plates and gussets of the frames with their fields; with input it also previews new ones without changing the design.

### All welds of a frame

- [`build_frame_welds`](queries/build_frame_welds.md): Tells which welds a frame would get at once, which joints are welded or bolted already and which cannot be welded and why.

### Copes

- [`cope_template`](queries/cope_template.md): Unrolls the outside of a coped tube end flat: the outline of a template to wrap round the tube, in mm.

### Ends trimmed to a face

- [`build_trims`](queries/build_trims.md): Lists the ends of BUILD profiles trimmed to a face; with to and members it also previews trimming more without changing the design.

## Feature types

- [`align`](features/align.md): An align moves bodies rigidly so that a point, an axis or a plane of theirs lands on another; it keeps the geometry, so the alignment follows edits.
- [`as_built_joint`](features/as_built_joint.md): The feature type `as_built_joint`.
- [`base`](features/base.md): Bodies without history: the bodies of imported files, of the `.f3d` import's stored bodies and of the imports' fallbacks, pasted bodies and a linked design's bodies.
- [`bend_again`](features/bend_again.md): A board that Bend Boards bent is one body with two shapes, switched in the timeline: a Flatten Board lays it flat, a Bend Again bends it back.
- [`bend_board`](features/bend_board.md): Bends a board that earlier Kerf Cuts features cut (see [Kerf Cuts](topics/kerf-cuts-kerf_cuts.md)), treating each kerf as a hinge in the wood left under it.
- [`blend_curve`](features/blend_curve.md): `blend_curve` makes a 3D curve that joins an end of one curve to an end of another, Tangent (G1) or Curvature (G2) continuous at each end, each end with its own choice.
- [`blend_surface`](features/blend_surface.md): A new surface body of one face `<feature>:blend` bridging the chains `from` and `to` (Chains of edges; both open or both closed; a closed pair starts the second where it is nearest the first's…
- [`body_transfer`](features/body_transfer.md): A `body_transfer` feature moves bodies of another component into its own component, an existing one, at its point of the timeline. Moving features into components moves the features that made the…
- [`boss`](features/boss.md): A round post `diameter` across at the face, `height` high, narrowing by its draft (default the rule's, else none).
- [`bound_length`](features/bound_length.md): `BoundLength<n>` is a feature of the component that places both parts: the BUILD commands make it in the parent of the two occurrences.
- [`boundary_fill`](features/boundary_fill.md): Solids made of the cells that tool bodies (and planes) enclose, with `add_feature` and `edit_feature`, preview, Undo and persistence; the application's Boundary Fill command makes and edits it…
- [`boundary_surface`](features/boundary_surface.md): A new surface body of one face `<feature>:boundary`, either a filled loop (`boundary`, Boundary Surface's Type Fill a Loop) or a network (`u` and `v`, Type Network).
- [`bounding_solid`](features/bounding_solid.md): A new body (`BoundingSolid<n>`): the box around bodies, grown by a margin on every side.
- [`box`](features/box.md): Solid primitives: a box, a cylinder, a cone or frustum, a sphere and a torus, placed on a plane or by `at`, made as a new body or joined to, cut from or intersected with bodies.
- [`capture_position`](features/capture_position.md): The feature type `capture_position`.
- [`cell_grid`](features/cell_grid.md): Vents, grilles and lightening patterns in one feature: the closed profiles of a sketch filled with cells of one shape, a size and a web between them, kept out of the keep-outs, and cut out of the bodies in one operation.
- [`chamfer`](features/chamfer.md): `size` is `{"type": "equal_distance", "distance": d}`, `{"type": "two_distances", "distance1": d1, "distance2": d2}` or `{"type": "distance_angle", "distance": d, "angle": a}` (0 < a < π/2).
- [`circular_pattern`](features/circular_pattern.md): Copies turned about an axis, with the fields of [Patterns](topics/feature-definitions.md#patterns):
- [`coil`](features/coil.md): A circular section may be as large as the pitch (within 1e-6 mm): a closed winding, whose turns touch along a line and stay one valid solid.
- [`combine`](features/combine.md): Joins, cuts or intersects a target body with tool bodies (`Combine<n>`).
- [`component_from_bodies`](features/component_from_bodies.md): The feature type `component_from_bodies`.
- [`composite_curve`](features/composite_curve.md): `composite_curve` joins existing curves of several sources end to end into one curve feature: curves of planar and 3D sketches, named and free edges of one body or several, and whole curve features…
- [`cone`](features/cone.md): Solid primitives: a box, a cylinder, a cone or frustum, a sphere and a torus, placed on a plane or by `at`, made as a new body or joined to, cut from or intersected with bodies.
- [`constraint_set`](features/constraint_set.md): The feature type `constraint_set`.
- [`construction_axis`](features/construction_axis.md): An axis where two planes meet, here the origin planes XY and XZ (the X axis):
- [`construction_plane`](features/construction_plane.md): An axis where two planes meet, here the origin planes XY and XZ (the X axis):
- [`construction_point`](features/construction_point.md): An axis where two planes meet, here the origin planes XY and XZ (the X axis):
- [`coordinate_system`](features/coordinate_system.md): `coordinate_system` is construction geometry: a frame with its origin at a point and its axes along edges, axes or faces, for sketches, joints, Align and exports.
- [`cope`](features/cope.md): A coped end is cut to the outer surface of the member it meets, so that a tube sits on another tube.
- [`curve_on_face`](features/curve_on_face.md): `curve_on_face` makes a free curve through fit points on one face, or on several faces of one body that meet at edges, as one curve:
- [`curve_through_points`](features/curve_through_points.md): `curve_through_points` makes a curve feature through points taken in order, without a sketch: rails for surfaces, routes for pipes and cables.
- [`cylinder`](features/cylinder.md): Solid primitives: a box, a cylinder, a cone or frustum, a sphere and a torus, placed on a plane or by `at`, made as a new body or joined to, cut from or intersected with bodies.
- [`delete_face`](features/delete_face.md): Removes the faces of one body and heals it (the geometry kernel's defeaturing): the neighbouring faces extend, and are trimmed by each other, until they close the gap.
- [`derive`](features/derive.md): Copies of bodies of other components as new bodies of the feature's component (`Derive<n>`).
- [`derived_part`](features/derived_part.md): The first body of a placed part's component (named `Part<n>`).
- [`dogbone`](features/dogbone.md): Relief cuts at a body's inside corners, so that a router bit of the tool's diameter clears the sharp corner a square part fits into.
- [`draft`](features/draft.md): Tilts faces of a body by an angle from a pull direction, in one of three ways: about a fixed plane, about each face's own fixed edge, or from a parting line.
- [`edge_frame`](features/edge_frame.md): `EdgeFrame<n>` is a feature of the component that places the member (the BUILD host): two frames along a straight edge on a planar face, `<feature>:mount(start)` and `<feature>:mount(end)`, which…
- [`emboss`](features/emboss.md): Profiles of one sketch (a set, as an extrusion's; the glyphs of its texts bound regions too) raised from a face by `depth` and joined, or sunk into it and cut.
- [`end_cap`](features/end_cap.md): An **end cap** (the app's End Cap) closes the open end of a profile cut to length (a steel tube, a bar, a slot profile) with a plate made of the member's section.
- [`envelope`](features/envelope.md): A new body that stands for bodies: a light outer skin wrapped round them (`shape` `wrap`, the default) or the smallest box that holds them (`shape` `box`).
- [`equation_curve`](features/equation_curve.md): `equation_curve` makes a parametric 3D curve in the timeline without a sketch: three formulas `x(t)`, `y(t)` and `z(t)` of the design's parameters over a range of `t`, in a frame.
- [`extend_surface`](features/extend_surface.md): The surface body's faces extended past free edges (`edges` by name, or `openings`), by `distance` (mm, along the surface) or up to an object (`to`); a negative `distance` sets the boundary back…
- [`extrude`](features/extrude.md): An extrusion: profiles swept along a straight direction into a solid (or, with `surface`, into walls without caps), joined to, cut from or intersected with bodies, or made a new body.
- [`fair_surface`](features/fair_surface.md): The B-spline faces among `faces` (every face when left out) smoothed: each step moves the inner control points `strength` (more than 0, at most 1; default 1) of a damped bi-Laplacian step towards a…
- [`fan`](features/fan.md): A fan from one definition: a rotor and the housing it turns in, as separate solids.
- [`fill_cavity`](features/fill_cavity.md): Fills a closed pocket or slit of a body with material up to a plane, the cap: where walls continue past the level (Replace Face then says `the target splits the body`), or where a sketch and an…
- [`fillet`](features/fillet.md): The short form is one set of edges with a constant radius.
- [`finger_joint`](features/finger_joint.md): Finger Joint: laser-sheet plates that meet at an edge get alternating fingers along it.
- [`flat_pack`](features/flat_pack.md): The six plates of a laser-cut box made from a box solid; [add_flat_pack](topics/commands.md#add_flat_pack) adds it with a cut sheet of its plates.
- [`flatten_board`](features/flatten_board.md): A board that Bend Boards bent is one body with two shapes, switched in the timeline: a Flatten Board lays it flat, a Bend Again bends it back.
- [`flatten`](features/flatten.md): Faces of a body laid flat as one net, for paper templates and models: a new surface body whose faces lie in one plane, one flat face `<feature>:flat(<face>)` for each source face, at its own size and…
- [`flex`](features/flex.md): The feature makes one new body in its component, and nothing else: it joins and cuts no body.
- [`form`](features/form.md): A Form is a body whose surface is the Catmull-Clark limit surface of an editable control cage, made an exact B-rep: a solid when the cage is closed, a surface body when it is open.
- [`frame_plate`](features/frame_plate.md): Base plates, end plates, splice plates and gussets of a steel frame (the app's Frame Plate).
- [`gear`](features/gear.md): Values are parameters: numbers in mm (radians for angles; `teeth` unitless) or names and expressions.
- [`groove`](features/groove.md): A band along a planar rim face: along its largest opening (an inner loop with no material over the face just inside it: the open end of a shelled body), or along its outer edge with `outside`.
- [`helix_curve`](features/helix_curve.md): `helix_curve` makes a helical 3D curve about an axis, a helical path for a later Sweep or Pipe:
- [`helix`](features/helix.md): The profiles turn about the axis (a line reference, as a revolve's) while they move along its direction (against it with `flip`): `revolutions` turns (need not be whole) rising `pitch` each,…
- [`hole`](features/hole.md): A simple hole (no taper, no thread) into one sheet-metal body, every axis starting on the front or back surface of one planar panel, normal to it and into the material, through all or at least as…
- [`infill_zones`](features/infill_zones.md): An `infill_zones` feature gives zones of a solid or mesh body infill densities of their own, for the slicer.
- [`intersection_curve`](features/intersection_curve.md): `intersection_curve` makes a 3D curve from two inputs, `first` and `second`.
- [`isoparametric_curve`](features/isoparametric_curve.md): `isoparametric_curve` makes the curves of a face along which one of its surface's two parameters keeps one value, as 3D curves that follow the face when it changes:
- [`joint_origin`](features/joint_origin.md): The feature type `joint_origin`.
- [`joint`](features/joint.md): The feature type `joint`.
- [`keep_pieces`](features/keep_pieces.md): Keeps some of the pieces a body already holds apart, without a splitting tool (`KeepPieces<n>`): an imported STEP component whose unnamed reference sheet came in with its solid as one body, a body of several solids.
- [`kerf_cuts`](features/kerf_cuts.md): A row of parallel kerfs cut into the side of a flat board that ends up inside a bend, so that the board bends to a radius when they close.
- [`knurl`](features/knurl.md): A knurled band of DIN 82 / ISO 13444 on cylindrical faces, modelled into the geometry (Solid › Modify › Knurl, app/COMMANDS.md "Knurl").
- [`linear_dimension`](features/linear_dimension.md): `linear_dimension` sets the distance between two parallel flat faces of one body, from the midpoint of a straight edge or from a vertex to a flat face, or from the midpoint of a straight edge to a…
- [`lip`](features/lip.md): A band along a planar rim face: along its largest opening (an inner loop with no material over the face just inside it: the open end of a shelled body), or along its outer edge with `outside`.
- [`living_hinge`](features/living_hinge.md): Rows of staggered slits cut through a flat plate inside the closed profiles of a sketch, so that the plate bends there.
- [`loft`](features/loft.md): A loft runs through two or more sections in order, smooth or ruled, open or closed, along a centre line or through rails, with end conditions at its first and last section and the operations of an extrusion.
- [`match_surface`](features/match_surface.md): A face of a surface body (`face`; left out: the body's only face) rebuilt against a chain of `target`'s edges (another body; Chains of edges, `target_face` the face beside the chain): the side of the…
- [`measured_parameter`](features/measured_parameter.md): A timeline feature that keeps one value of what Measure measures in a read-only parameter of its own (kind `reference`), set at its place in the timeline, so that the features after it use the value…
- [`mesh_align`](features/mesh_align.md): The mesh `body` moved by a rigid move onto `target` (another body: a mesh body, or a solid or surface body by its faces' triangles within 0.01 mm), as a new mesh body:
- [`mesh_combine`](features/mesh_combine.md): `operation`: `join` (the volume of any of them), `cut` (the target's less the tools'), `intersect` (the volume all share) or `merge` (the meshes put into one body as they are, no boolean: where they…
- [`mesh_convert`](features/mesh_convert.md): In its default, the analytic mode, it takes a mesh of one profile extruded straight (a constant-section part from an STL or OBJ file) and rebuilds it as a solid of planar and cylindrical faces; its…
- [`mesh_decimate`](features/mesh_decimate.md): Fewer triangles, to `triangles` (a whole number, at least 4) or within `tolerance` (mm, more than 0 and at most 100), whichever comes first; one of them is needed.
- [`mesh_fit_surface`](features/mesh_fit_surface.md): `surface`: `auto` (the default, written only otherwise), `plane`, `cylinder`, `cone`, `sphere` or `bspline`.
- [`mesh_offset`](features/mesh_offset.md): Each vertex moves so that the planes of its triangles move by the distance: the least-squares solution of `n · v = 1` over its triangles' normals, each weighted by the triangle's angle at the vertex,…
- [`mesh_plane_cut`](features/mesh_plane_cut.md): The mesh cut by `plane` (an origin plane, a construction plane, a planar face) into the piece above it (on the side its normal points to, `<feature>.b0`, face `<feature>:import(0)`) and the piece…
- [`mesh_remove`](features/mesh_remove.md): The triangles picked are removed; at least one of these picks them:
- [`mesh_repair`](features/mesh_repair.md): A new mesh body repaired, in this order:
- [`mesh_segment`](features/mesh_segment.md): The mesh split into regions by curvature, **one new mesh body per region** (`<feature>.b0`, `.b1`, …, largest first; faces `<feature>:import(<k>)`):
- [`mesh_smooth`](features/mesh_smooth.md): Taubin's two-step smoothing, `passes` times (a whole number, 1 to 1000): each vertex that may move goes `amount` (more than 0, at most 1) of the way to the middle of its neighbours, then back away…
- [`midsurface`](features/midsurface.md): The mid-surface of a thin-walled solid (`body`) as a new surface body, for analysis meshes and sheet parts: the surface halfway through each wall, the patches trimmed and joined where the walls meet.
- [`mirror`](features/mirror.md): A mirror makes the mirror image of bodies, features, faces or components about a plane: a pattern of one copy, element 1, whose faces are named `<mirror>:inst1(<face>)`.
- [`mortise_tenon`](features/mortise_tenon.md): A `mortise_tenon` feature grows a tenon out of a planar end face of one body and cuts its mortise into another body where the tenon reaches.
- [`motion_link`](features/motion_link.md): The feature type `motion_link`.
- [`move_face`](features/move_face.md): Moves faces of one body by a rigid motion (the `.f3d` import's moved faces too).
- [`move_occurrence`](features/move_occurrence.md): A `move_occurrence` moves occurrences of components in their parent: Move/Copy of components, and Pose Component's result.
- [`move`](features/move.md): A move moves bodies, and with `copy` moves copies of them, by a rigid motion; it also moves the 3D curves of earlier features.
- [`offset_curve`](features/offset_curve.md): `offset_curve` makes a curve at a distance from a source, measured along a face:
- [`offset_face`](features/offset_face.md): Offset Face, and Press Pull on a face with Continue set to Offset: the faces move along their normals by `distance`, the neighbouring faces extend or shorten along their own surfaces, and the faces keep their names.
- [`offset_surface`](features/offset_surface.md): A new surface body of the faces (every face of the body when `faces` is left out; with `chain` also the faces joined to them through smooth edges) moved `distance` along their normals (the faces'…
- [`panelize`](features/panelize.md): A feature that splits planar faces of a body off as panels of one thickness, for cabinetry, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence.
- [`patch`](features/patch.md): Fills sketch regions or a closed loop of a body's edges with new surface bodies.
- [`path_pattern`](features/path_pattern.md): Copies placed along a path, with the fields of [Patterns](topics/feature-definitions.md#patterns):
- [`pattern_at_points`](features/pattern_at_points.md): Repeats a group at points: each target adds one translated copy of the whole group, keeping the sources' relative positions and orientation; the originals remain.
- [`pipe`](features/pipe.md): A section swept along a [path](topics/references-to-geometry.md#paths) (a 3D sketch's curves in the typed path form: [Pipe and Sweep along 3D sketch curves](topics/feature-definitions.md#3d-sketch-curves-as-paths)).
- [`placeholder`](features/placeholder.md): An item skipped because it was suppressed or failed in the file (the `.f3d` import's `suppressed in the file`, `the file keeps no result for it ...`, `failed in the file: ...`; FreeCAD's `suppressed`…
- [`plastic_rule`](features/plastic_rule.md): A molded part's design values; it changes no body.
- [`plate_cut`](features/plate_cut.md): Base plates, end plates, splice plates and gussets of a steel frame (the app's Frame Plate).
- [`pocket_insert`](features/pocket_insert.md): `add_feature`, `edit_feature` and their previews take a `pocket_insert` definition.
- [`press_pull`](features/press_pull.md): Press Pull on a face has three ways to continue: **Offset** (`offset_face`: the face moves along its normal, its neighbours follow on their own surfaces), **Straight** and **Along the walls**, the…
- [`print_regions`](features/print_regions.md): A `print_regions` feature paints areas of a solid or mesh body for multicolour 3D printing, or splits the body into closed pieces printed on their own.
- [`printable_bearing`](features/printable_bearing.md): It is a bearing to print, not a bought one (bought bearings are library parts).
- [`propeller`](features/propeller.md): A propeller of solid blades from one definition: a hub, an optional shaft bore, and equally spaced blades through sections at stations along the radius.
- [`pulley`](features/pulley.md): Values are parameters: numbers in mm (radians for angles; `teeth` and `set_screws.count` unitless) or names and expressions, as for gears.
- [`radial_dimension`](features/radial_dimension.md): `linear_dimension` sets the distance between two parallel flat faces of one body, from the midpoint of a straight edge or from a vertex to a flat face, or from the midpoint of a straight edge to a…
- [`rebuild_surface`](features/rebuild_surface.md): B-spline faces of a surface body fitted again within a tolerance, with fewer control points or with a chosen degree and spans.
- [`rectangular_pattern`](features/rectangular_pattern.md): A grid of copies along one to three directions, with the fields of [Patterns](topics/feature-definitions.md#patterns):
- [`reference_edges`](features/reference_edges.md): Bodies, faces and edges of the design, also of bodies of other components, reused as geometry of the feature's component and linked to their sources.
- [`reference_faces`](features/reference_faces.md): Bodies, faces and edges of the design, also of bodies of other components, reused as geometry of the feature's component and linked to their sources.
- [`remove_body`](features/remove_body.md): Takes bodies out of the design (`RemoveBody<n>`): a split's unwanted piece, or a tool body not wanted any more, without hiding it.
- [`remove_component`](features/remove_component.md): `remove_component` ends one placement of a component at the timeline marker, with everything placed below it.
- [`replace_face`](features/replace_face.md): Replaces faces of any surface type with a target: a plane (`offset` moves it along its normal), a face of a body (any surface type; a face of the body itself too) or a body (all its faces, such as a…
- [`rest`](features/rest.md): A pad centred on the point: round (`width` the diameter) or, with `length`, a rectangle `length` along `along` (default the direction × X, as a boss's first rib) and `width` across; `height` high,…
- [`reverse_normal`](features/reverse_normal.md): The surface body's faces in `faces` (every face when left out) turned over: their normals point the other way, which decides the side thicken, offset_surface and the ruled surface's normal mode go…
- [`revolve`](features/revolve.md): A revolution: profiles turned about an axis into a solid (or, with `surface`, into walls without caps), joined to, cut from or intersected with bodies, or made a new body.
- [`rib`](features/rib.md): Mesh bodies are refused as participants ([Mesh bodies in surface operations](topics/feature-definitions.md#mesh-bodies-in-surface-operations)).
- [`rigid_group`](features/rigid_group.md): The feature type `rigid_group`.
- [`rounding_radius`](features/rounding_radius.md): `rounding_radius` sets the radius of roundings the finished body has, whether a `fillet` made them or they came with an imported solid.
- [`router_edge`](features/router_edge.md): A woodworking router bit's profile cut into a body as the bit cuts it.
- [`ruled_surface`](features/ruled_surface.md): A new surface body: strips `distance` wide (more than 0) off chains of the body's edges (`edges` and the free edges of `openings` together, each run of them joined end to end a chain, open or closed; none branches).
- [`scale_pattern`](features/scale_pattern.md): Copies scaled where they are: element e of `quantity` is the objects scaled by 1 + (scale − 1) · e / (quantity − 1) about the centre of mass of the first object (a feature's tool, the first body);…
- [`scale`](features/scale.md): A scale makes scaled copies of bodies in their place, about a point.
- [`shaft_groove`](features/shaft_groove.md): **The size.** DIN 471 and DIN 472 have a ring for exact diameters: the face's may differ by 0.01 mm.
- [`shaft_spline`](features/shaft_spline.md): **Sizes.** All diameters are of the basic profile; z teeth, module m.
- [`sheet_bead`](features/sheet_bead.md): Bead presses stiffening ribs into a flat face of a sheet-metal body along lines and arcs of a sketch on that face, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence.
- [`sheet_bend`](features/sheet_bend.md): Bend joins two straight boundaries of sheet panels with a bend: two panels of one body at a shared coplanar seam, two separate sheet bodies whose ports are already placed, or two parallel panels of…
- [`sheet_bump_bend`](features/sheet_bump_bend.md): Bump Bending makes a smooth turn on a press brake as a series of small bends (hits), every bend line straight and parallel across the whole width of one continuous sheet.
- [`sheet_contour_flange`](features/sheet_contour_flange.md): Contour Flange on an edge: the walls and bends of a sketched cross-section added to an existing sheet along a straight free edge, as one feature on the same body, with the sheet's rules (its…
- [`sheet_contour_roll`](features/sheet_contour_roll.md): Contour Roll (Sheet Parts › Create › Contour Roll): a rolled sheet made by turning an open profile about an axis, or carrying it along a path: a cylinder or cone segment, a ring with a flared or…
- [`sheet_contour`](features/sheet_contour.md): Contour Flange without an edge: a new sheet bent along an open chain of sketch lines.
- [`sheet_convert`](features/sheet_convert.md): Convert to Sheet Metal: a body becomes a sheet of the rules, keeping its uid.
- [`sheet_corner_chamfer`](features/sheet_corner_chamfer.md): Corner Chamfer bevels corners of a sheet's panels through the thickness, in the developed outline; `sheet_corner_round` (Corner Round) takes the same corners and rounds them with `radius` instead of `distances`.
- [`sheet_corner_relief`](features/sheet_corner_relief.md): Corner Relief relieves the junction of two bends.
- [`sheet_corner_round`](features/sheet_corner_round.md): Rounds corners of a sheet's developed outline through its thickness (the Corner Round command): the corners are those of `sheet_corner_chamfer`, with `radius` (a slot) instead of `distances`.
- [`sheet_corner_seam`](features/sheet_corner_seam.md): Corner Seam joins two flat walls of a sheet that meet, or nearly meet, at a corner.
- [`sheet_cut`](features/sheet_cut.md): Sheet Cut removes material of a sheet-metal body through its thickness.
- [`sheet_extend`](features/sheet_extend.md): Extend moves a straight free edge of a flat panel of a sheet outward in the panel's plane by `distance`, square to the edge.
- [`sheet_face`](features/sheet_face.md): Face: the base face of a sheet-metal body.
- [`sheet_flange`](features/sheet_flange.md): Flange: a bend and a wall on a straight free edge (a boundary) of a flat panel of a sheet body.
- [`sheet_fold`](features/sheet_fold.md): Fold bends a flat panel along a straight sketch line: the line's finite interval divides the panel into stationary material, a finite allowance strip and moving material.
- [`sheet_jog`](features/sheet_jog.md): A step in a sheet along one straight sketch line: two bends of the same angle in opposite directions with a flat wall between them, one feature with the sheet's own panels and bends.
- [`sheet_lofted_flange`](features/sheet_lofted_flange.md): Lofted Flange: a sheet-metal transition made directly as sheet between two sketch profiles (ducts, hoods, hoppers), with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence.
- [`sheet_perforate`](features/sheet_perforate.md): Perforate cuts round holes on a grid through a sheet-metal body, as a developed cut with every bend open, with `add_feature` and `edit_feature`, ordinary parameters, preview, Undo and persistence.
- [`sheet_punch`](features/sheet_punch.md): Punch places a form at points of one flat face of a sheet-metal body, one form at each point: a form of the built-in library (a louver, a dimple, a knockout, a lance or a flanged hole) or a form of…
- [`sheet_refold`](features/sheet_refold.md): Refold: closes bends an earlier [sheet_unfold](topics/feature-definitions.md#sheet_unfold) of the same body opened, or folds back the curved panel it laid flat.
- [`sheet_rip`](features/sheet_rip.md): Rip cuts a slit `gap` wide (default the sheet's thickness, above 0) through the flat face `panel`, square to its surfaces.
- [`sheet_rules`](features/sheet_rules.md): Sheet Rules: the fabrication values of sheet-metal bodies.
- [`sheet_swept_flange`](features/sheet_swept_flange.md): A flange of an open profile carried along connected edges of one flat face of a sheet, joined to it.
- [`sheet_unfold`](features/sheet_unfold.md): Unfold: a timeline feature of a valid native sheet that develops chosen bends in the evaluated body itself, keeping every panel, bend and curve identity, so later features, cuts and a sheet_refold…
- [`shell`](features/shell.md): Hollows a body into a wall: the `faces` are removed and the body's other faces get a wall of the given thickness.
- [`silhouette_curve`](features/silhouette_curve.md): `silhouette_curve` makes the curves on faces where they turn away from a direction (their normal is square to it), or, with an angle, where their draft along it is that angle (an isocline).
- [`sketch`](features/sketch.md): Coordinates are sketch plane millimetres, angles radians.
- [`snap_fit`](features/snap_fit.md): A cantilever arm `thickness` across (away from `hook`), `width` wide (centred on the point) and `length` up from the face, its face on the hook's side on the point; the catch at its tip sticks out…
- [`spatial_sketch`](features/spatial_sketch.md): A 3D sketch holds points with three coordinates and lines, arcs, circles, splines, ellipses and texts through them, in a frame that follows its support.
- [`sphere`](features/sphere.md): Solid primitives: a box, a cylinder, a cone or frustum, a sphere and a torus, placed on a plane or by `at`, made as a new body or joined to, cut from or intersected with bodies.
- [`split_body`](features/split_body.md): Cuts each body by a tool: a plane, a face (with `extend`, the default, grown along its surface: planes, cylinders, cones and spheres), a body or sketch curves.
- [`split_face`](features/split_face.md): Splits faces of one body along a tool: a plane (`offset` moves it), a face (grown along its surface with `extend`), a body or sketch curves swept along `direction`, as `split_body` takes them (open…
- [`split_for_bed`](features/split_for_bed.md): A `split_for_bed` feature cuts a body larger than the printer's bed into pieces with connectors (`connector`: `pins`, `dovetail` or `none`).
- [`stitch`](features/stitch.md): The bodies' faces sewn together where their edges meet within `tolerance` (mm; 0 for the kernel's own precision, 1e-6 mm).
- [`support_regions`](features/support_regions.md): A `support_regions` feature marks areas of a solid or mesh body as **support enforcers** (the slicer adds supports there whatever its overhang angle) or **support blockers** (it adds none there),…
- [`sweep`](features/sweep.md): A profile swept along a path.
- [`t_nut_slot`](features/t_nut_slot.md): T-Nut Slot: the screw-and-nut joint of laser sheet, beside Mortise and Tenon's tab and slot.
- [`table_pattern`](features/table_pattern.md): A copy per row of a design table, at the row's place and built with the row's parameter values:
- [`thicken`](features/thicken.md): Each surface body becomes solids by a wall `thickness` thick along its faces' normals (their orientations applied), against them when negative, or half of it to each side with `symmetric`.
- [`thread_conversion`](features/thread_conversion.md): The faces are replaced by the cylinder of `diameter` about the axis as Replace Face replaces faces with a face of any surface type: the region between them and the cylinder, closed by the…
- [`thread`](features/thread.md): A modelled thread's new faces (flanks, crests and roots) are `thread(<face>)`, the chamfers' cones `thread_chamfer_low(<face>)` and `thread_chamfer_high(<face>)` (the low and high end along the axis…
- [`torus`](features/torus.md): Solid primitives: a box, a cylinder, a cone or frustum, a sphere and a torus, placed on a plane or by `at`, made as a new body or joined to, cut from or intersected with bodies.
- [`trim_surface`](features/trim_surface.md): A surface body cut by `tool` and only the pieces kept that the `keep` points (mm, the component's coordinates; at least one) pick, the piece nearest each.
- [`tube`](features/tube.md): A tube: a cylinder less a coaxial cylinder of its inner diameter, placed, sized and operated as the cylinder of [box, cylinder, cone, sphere, torus](topics/feature-definitions.md#box-cylinder-cone-sphere-torus) is.
- [`unstitch`](features/unstitch.md): A body taken apart into surface bodies: each face in `faces` its own new body (`<feature>.b0`, `.b1`, … in the order named) and the faces left one surface body that keeps the body's id.
- [`untrim_surface`](features/untrim_surface.md): A face restored towards its surface: `holes` (the default) takes its holes away, `outer` puts its outer boundary back at the surface's own bounds (a surface without bounds, such as a plane or a…
- [`web`](features/web.md): Mesh bodies are refused as participants ([Mesh bodies in surface operations](topics/feature-definitions.md#mesh-bodies-in-surface-operations)).
- [`weld`](features/weld.md): A weld between two parts in the 3D model: a fillet, a groove, spots or a stake weld, its bead a solid body or cosmetic curves.
- [`wing_structure`](features/wing_structure.md): `wing_structure` makes the ribs and the spars of an earlier `wing` of the same component, to its shape.
- [`wing`](features/wing.md): A solid wing: one straight panel from a root and a tip airfoil, or several panels, with a wingtip and both halves when…
- [`wood_joint`](features/wood_joint.md): A `wood_joint` feature is a woodworking joint between two parts, built on Mortise and Tenon's model: a planar end face (`face`) of the first part (`body`) meets the second part (`other`); what grows…
- [`wrap_body`](features/wrap_body.md): Bodies bent round an axis parallel to a neutral face, the neutral face's lengths kept (Solid › Modify › Wrap Body, app/COMMANDS.md "Wrap Body").

## Topics

- [Identities and names](topics/identities-and-names.md)
- [Values](topics/values.md)
- [New designs in other units](topics/new-designs-in-other-units.md)
- [Bindings: values from expressions](topics/bindings-values-from-expressions.md)
- [References to geometry](topics/references-to-geometry.md)
- [Feature definitions](topics/feature-definitions.md)
- [Feature inputs](topics/feature-inputs.md)
- [Commands](topics/commands.md)
- [Adding a feature mid-timeline](topics/adding-a-feature-mid-timeline.md)
- [Features that follow an operation change](topics/features-that-follow-an-operation-change.md)
- [Copied features keep their names](topics/copied-features-keep-their-names.md)
- [Names by formulas](topics/names-by-formulas.md)
- [Discard History](topics/discard-history.md)
- [Auto Fix](topics/auto-fix.md)
- [Failed features in command results](topics/failed-features-in-command-results.md)
- [Queries](topics/queries.md)
- [Long live queries as model jobs](topics/long-live-queries-as-model-jobs.md)
- [Preview](topics/preview.md)
- [Scripts](topics/scripts.md)
- [References within a command array](topics/references-within-a-command-array.md)
- [Point coordinates as expressions](topics/point-coordinates-as-expressions.md)
- [3D sketch coordinates as expressions](topics/3d-sketch-coordinates-as-expressions.md)
- [Errors: message, places and detail](topics/errors-message-places-and-detail.md)
- [Errors](topics/errors.md)
- [Notices](topics/notices.md)
- [Modeling hints in MCP command results](topics/modeling-hints-in-mcp-command-results.md)
- [Design policy](topics/design-policy.md)
- [Saved explicit cut scopes](topics/saved-explicit-cut-scopes.md)
- [Caches](topics/caches.md)
- [Dependencies of a design object](topics/dependencies-of-a-design-object.md)
- [Drawing Only designs](topics/drawing-only-designs.md)
- [A sketch's brief definition](topics/a-sketchs-brief-definition.md)
- [A base feature's brief definition](topics/a-base-features-brief-definition.md)
- [The material a preview removes](topics/the-material-a-preview-removes.md)
- [The name a feature takes by default](topics/the-name-a-feature-takes-by-default.md)
- [What deleting several features takes](topics/what-deleting-several-features-takes.md)
- [The thread of a body scaled after it](topics/the-thread-of-a-body-scaled-after-it.md)
- [Save targets with a shared source](topics/save-targets-with-a-shared-source.md)
- [Links as saved, script step answers](topics/links-as-saved-script-step-answers.md)
- [Files and version history](topics/files-and-version-history.md)
- [MitCad Cloud: links to a library's component](topics/mitcad-cloud-links-to-a-librarys-component.md)
- [MitCad Cloud: an interrupted move](topics/mitcad-cloud-an-interrupted-move.md)
- [Export on Save in the design file](topics/export-on-save-in-the-design-file.md)
- [Parameters](topics/parameters.md)
- [Parameter commands and queries](topics/parameter-commands-and-queries.md)
- [Tables](topics/tables.md)
- [Configurations: options, rows and rules](topics/configurations-options-rows-and-rules.md)
- [Options of inserted components](topics/options-of-inserted-components.md)
- [Properties](topics/properties.md)
- [Parameters and properties in drawings](topics/parameters-and-properties-in-drawings.md)
- [Physical Properties' units](topics/physical-properties-units.md)
- [Ratios in percent](topics/ratios-in-percent.md)
- [Several values with one rebuild](topics/several-values-with-one-rebuild.md)
- [Sketch-wide behaviour](topics/sketch-wide-behaviour.md)
- [Sketch commands](topics/sketch-commands.md)
- [Sketch queries](topics/sketch-queries.md)
- [Dragging an ellipse's rim](topics/dragging-an-ellipses-rim.md)
- [Separating a joint](topics/separating-a-joint.md)
- [Simplify Spline](topics/simplify-spline.md)
- [Sketch Fillet on a mirrored arc](topics/sketch-fillet-on-a-mirrored-arc.md)
- [One sketch per DXF layer](topics/one-sketch-per-dxf-layer.md)
- [Open ends of profile curves](topics/open-ends-of-profile-curves.md)
- [A sketch's curves, listed alone](topics/a-sketchs-curves-listed-alone.md)
- [Sketch repair for imported outlines](topics/sketch-repair-for-imported-outlines.md)
- [Tangent arcs from a shared point](topics/tangent-arcs-from-a-shared-point.md)
- [A sketch's plane, read alone](topics/a-sketchs-plane-read-alone.md)
- [Tangent arcs from inside a curve](topics/tangent-arcs-from-inside-a-curve.md)
- [Where a sketch edit shows the components](topics/where-a-sketch-edit-shows-the-components.md)
- [Airfoils in a sketch](topics/airfoils-in-a-sketch.md)
- [Ends touching a curve unattached](topics/ends-touching-a-curve-unattached.md)
- [Profiles](topics/profiles.md)
- [Projections](topics/projections.md)
- [Geometry of other components](topics/geometry-of-other-components.md)
- [Body geometry in a sketch's plane](topics/body-geometry-in-a-sketchs-plane.md)
- [Geometry a later feature moves](topics/geometry-a-later-feature-moves.md)
- [Projected edges stored as splines](topics/projected-edges-stored-as-splines.md)
- [Adding constraints and dimensions](topics/adding-constraints-and-dimensions.md)
- [Kinds of sketch constraints](topics/kinds-of-sketch-constraints.md)
- [Kinds of sketch dimensions](topics/kinds-of-sketch-dimensions.md)
- [Equal spacing in sketches](topics/equal-spacing-in-sketches.md)
- [Auto Constrain of a sketch](topics/auto-constrain-of-a-sketch.md)
- [Show Dimensions of a sketch](topics/show-dimensions-of-a-sketch.md)
- [Dimensions linked to a parameter](topics/dimensions-linked-to-a-parameter.md)
- [Curve features](topics/curve-features.md)
- [3D sketch commands](topics/3d-sketch-commands.md)
- [Moving and copying 3D sketch geometry](topics/moving-and-copying-3d-sketch-geometry.md)
- [Curves in several runs](topics/curves-in-several-runs.md)
- [Editing curves in a 3D sketch](topics/editing-curves-in-a-3d-sketch.md)
- [Profiles out of the sketch plane](topics/profiles-out-of-the-sketch-plane.md)
- [Construction sets](topics/construction-sets.md)
- [Selection sets](topics/selection-sets.md)
- [Datum queries: datums and datum](topics/datum-queries-datums-and-datum.md)
- [Measure](topics/measure.md)
- [Measurement objects](topics/measurement-objects.md)
- [Physical Properties](topics/physical-properties.md)
- [Center of Mass](topics/center-of-mass.md)
- [Analyses](topics/analyses.md)
- [Section Analysis](topics/section-analysis.md)
- [Draft analysis](topics/draft-analysis.md)
- [Minimum radius analysis](topics/minimum-radius-analysis.md)
- [Minimum distance](topics/minimum-distance.md)
- [Surface quality analyses](topics/surface-quality-analyses.md)
- [Accessibility analysis](topics/accessibility-analysis.md)
- [Thickness analysis](topics/thickness-analysis.md)
- [Symmetry Check](topics/symmetry-check.md)
- [Curvature comb](topics/curvature-comb.md)
- [Interference](topics/interference.md)
- [Continuity analysis](topics/continuity-analysis.md)
- [Check geometry](topics/check-geometry.md)
- [Cancelling long analyses](topics/cancelling-long-analyses.md)
- [Planes from another component's origin](topics/planes-from-another-components-origin.md)
- [Mass property overrides](topics/mass-property-overrides.md)
- [Surface type analysis](topics/surface-type-analysis.md)
- [Interference of threaded joints](topics/interference-of-threaded-joints.md)
- [Interference over a motion](topics/interference-over-a-motion.md)
- [Tolerance stack](topics/tolerance-stack.md)
- [Manufacturing check](topics/manufacturing-check.md)
- [Accepted overlaps](topics/accepted-overlaps.md)
- [Silhouette Curve from a draft analysis](topics/silhouette-curve-from-a-draft-analysis.md)
- [Bodies](topics/bodies.md)
- [Splits](topics/splits.md)
- [A move's points and its middle](topics/a-moves-points-and-its-middle.md)
- [Tool bodies a join leaves apart](topics/tool-bodies-a-join-leaves-apart.md)
- [Fillet welds round curved faces](topics/fillet-welds-round-curved-faces.md)
- [The tube primitive: tube](topics/the-tube-primitive-tube.md)
- [Faces keeping tool appearances](topics/faces-keeping-tool-appearances.md)
- [Copies placed by their parameter steps](topics/copies-placed-by-their-parameter-steps.md)
- [Symmetry test of mirrored components](topics/symmetry-test-of-mirrored-components.md)
- [Edges circular copies leave alone](topics/edges-circular-copies-leave-alone.md)
- [Groove welds along seams and gaps](topics/groove-welds-along-seams-and-gaps.md)
- [Wing: a solid panel from two airfoils](topics/wing-a-solid-panel-from-two-airfoils.md)
- [Fillet welds leaving a flat out](topics/fillet-welds-leaving-a-flat-out.md)
- [Wing Structure: ribs and spars](topics/wing-structure-ribs-and-spars.md)
- [To Object in older designs](topics/to-object-in-older-designs.md)
- [Directions of a moved body](topics/directions-of-a-moved-body.md)
- [New Bodies and New Components](topics/new-bodies-and-new-components.md)
- [Wing edges, skins, joints](topics/wing-edges-skins-joints.md)
- [Wing parts](topics/wing-parts.md)
- [Propeller: a hub and equal blades](topics/propeller-a-hub-and-equal-blades.md)
- [Components copied into another design](topics/components-copied-into-another-design.md)
- [Fan: axial, ducted and blower](topics/fan-axial-ducted-and-blower.md)
- [Surface modelling](topics/surface-modelling.md)
- [Silhouettes of free-form faces](topics/silhouettes-of-free-form-faces.md)
- [The face merge across a closed surface](topics/the-face-merge-across-a-closed-surface.md)
- [Thicken hides its surfaces](topics/thicken-hides-its-surfaces.md)
- [Form: one edit that turns and moves](topics/form-one-edit-that-turns-and-moves.md)
- [Thicken's trace](topics/thickens-trace.md)
- [A path that meets itself](topics/a-path-that-meets-itself.md)
- [Boundary Surface through curve chains](topics/boundary-surface-through-curve-chains.md)
- [Keep Opening: a loft of openings](topics/keep-opening-a-loft-of-openings.md)
- [Exact sides along lines and arcs](topics/exact-sides-along-lines-and-arcs.md)
- [Loft matching points and connection lines](topics/loft-matching-points-and-connection-lines.md)
- [Surface Sweep: exact sides](topics/surface-sweep-exact-sides.md)
- [Surface sweeps with sweep options](topics/surface-sweeps-with-sweep-options.md)
- [Loft sections matched at their corners](topics/loft-sections-matched-at-their-corners.md)
- [Form: an edge or loop slid](topics/form-an-edge-or-loop-slid.md)
- [Closed paths in older designs](topics/closed-paths-in-older-designs.md)
- [Fillet radius seen from the side](topics/fillet-radius-seen-from-the-side.md)
- [Draft refusals at features on the edge](topics/draft-refusals-at-features-on-the-edge.md)
- [A concave rounding run on past its end](topics/a-concave-rounding-run-on-past-its-end.md)
- [Narrow faces by the rounding's reach](topics/narrow-faces-by-the-roundings-reach.md)
- [A small rounding over a larger one](topics/a-small-rounding-over-a-larger-one.md)
- [A rounding larger than its face](topics/a-rounding-larger-than-its-face.md)
- [Roundings wider than a narrow face](topics/roundings-wider-than-a-narrow-face.md)
- [A pointed section swept round a corner](topics/a-pointed-section-swept-round-a-corner.md)
- [Where a walk along the edges stopped](topics/where-a-walk-along-the-edges-stopped.md)
- [Strip rims running into earlier roundings](topics/strip-rims-running-into-earlier-roundings.md)
- [A rounding ending in an earlier rounding](topics/a-rounding-ending-in-an-earlier-rounding.md)
- [Dressups over holes by a concave edge](topics/dressups-over-holes-by-a-concave-edge.md)
- [A rounding taking an earlier one away](topics/a-rounding-taking-an-earlier-one-away.md)
- [Fillet edges only where the body has them](topics/fillet-edges-only-where-the-body-has-them.md)
- [A rounding past a round face into a plane](topics/a-rounding-past-a-round-face-into-a-plane.md)
- [A rounding stopping at nearly tangent faces](topics/a-rounding-stopping-at-nearly-tangent-faces.md)
- [A rounding going on over a step](topics/a-rounding-going-on-over-a-step.md)
- [A chamfer stopping at nearly tangent faces](topics/a-chamfer-stopping-at-nearly-tangent-faces.md)
- [Material standing free beside a concave edge](topics/material-standing-free-beside-a-concave-edge.md)
- [Material that parts a concave edge](topics/material-that-parts-a-concave-edge.md)
- [Shell where an edge turns back](topics/shell-where-an-edge-turns-back.md)
- [Offset Face down between walls](topics/offset-face-down-between-walls.md)
- [Offset Face beside a narrowing face](topics/offset-face-beside-a-narrowing-face.md)
- [Replace Face onto its own body](topics/replace-face-onto-its-own-body.md)
- [Draft: Move Parting Line](topics/draft-move-parting-line.md)
- [Shell refused at a corner](topics/shell-refused-at-a-corner.md)
- [Moved and offset faces at smooth edges](topics/moved-and-offset-faces-at-smooth-edges.md)
- [Shell where a face narrows away](topics/shell-where-a-face-narrows-away.md)
- [Linear and radial dimension of a body's faces](topics/linear-and-radial-dimension-of-a-bodys-faces.md)
- [Radius of a body's rounding](topics/radius-of-a-bodys-rounding.md)
- [Clearance holes by screw size](topics/clearance-holes-by-screw-size.md)
- [Plastic part features](topics/plastic-part-features.md)
- [Gears](topics/gears.md)
- [Pulleys](topics/pulleys.md)
- [Seats on shafts](topics/seats-on-shafts.md)
- [Placement by picked geometry](topics/placement-by-picked-geometry.md)
- [Gear Drive](topics/gear-drive.md)
- [Shaft splines](topics/shaft-splines.md)
- [Turn Threading from the thread table](topics/turn-threading-from-the-thread-table.md)
- [Holes of hardware fused into a sheet](topics/holes-of-hardware-fused-into-a-sheet.md)
- [A modelled thread that does not fit its face](topics/a-modelled-thread-that-does-not-fit-its-face.md)
- [Holes that end on their object](topics/holes-that-end-on-their-object.md)
- [Taper pipe threads measured on their cone](topics/taper-pipe-threads-measured-on-their-cone.md)
- [Cosmetic threads on a sheet shown flat](topics/cosmetic-threads-on-a-sheet-shown-flat.md)
- [Tapped holes in an unfolded sheet](topics/tapped-holes-in-an-unfolded-sheet.md)
- [Copies of a cosmetic taper pipe thread](topics/copies-of-a-cosmetic-taper-pipe-thread.md)
- [Recognize Threads](topics/recognize-threads.md)
- [Sketch holes started on a face](topics/sketch-holes-started-on-a-face.md)
- [Shaft grooves](topics/shaft-grooves.md)
- [Parallel internal pipe threads Rp](topics/parallel-internal-pipe-threads-rp.md)
- [Finer metric pitches of ISO 261](topics/finer-metric-pitches-of-iso-261.md)
- [Holes to the next space](topics/holes-to-the-next-space.md)
- [Taper threads on copies of another size](topics/taper-threads-on-copies-of-another-size.md)
- [Thread features on copies of another size](topics/thread-features-on-copies-of-another-size.md)
- [A thread patterned alone](topics/a-thread-patterned-alone.md)
- [A custom thread's own profile diameters](topics/a-custom-threads-own-profile-diameters.md)
- [Third choice and lock nut threads](topics/third-choice-and-lock-nut-threads.md)
- [Sheet-metal bodies](topics/sheet-metal-bodies.md)
- [Sheet Walls of cuts by other features](topics/sheet-walls-of-cuts-by-other-features.md)
- [Flat Pattern](topics/flat-pattern.md)
- [Sheet process profiles](topics/sheet-process-profiles.md)
- [Insert Sheet Parts](topics/insert-sheet-parts.md)
- [Limits for the Manufacturing Check](topics/limits-for-the-manufacturing-check.md)
- [Solids that are plates: detect_sheet_parts and convert_sheet_parts](topics/solids-that-are-plates-detect_sheet_parts-and-convert_sheet_parts.md)
- [Saw plans: plan_saw_cuts, saw_plan and search_saw_savings](topics/saw-plans-plan_saw_cuts-saw_plan-and-search_saw_savings.md)
- [Components and occurrences](topics/components-and-occurrences.md)
- [Inserting designs as components](topics/inserting-designs-as-components.md)
- [Folders and order of occurrences](topics/folders-and-order-of-occurrences.md)
- [Assembly cuts](topics/assembly-cuts.md)
- [Moving items between components](topics/moving-items-between-components.md)
- [Assembly datums and patterns](topics/assembly-datums-and-patterns.md)
- [Find Repeated Parts](topics/find-repeated-parts.md)
- [Pocket Insert](topics/pocket-insert.md)
- [Joints](topics/joints.md)
- [Assembly constraints](topics/assembly-constraints.md)
- [Rigid groups](topics/rigid-groups.md)
- [Flexible subassemblies](topics/flexible-subassemblies.md)
- [Assembly poses and positions](topics/assembly-poses-and-positions.md)
- [Motion studies and contact sets](topics/motion-studies-and-contact-sets.md)
- [Motion links](topics/motion-links.md)
- [Exploded views](topics/exploded-views.md)
- [Assembly paths](topics/assembly-paths.md)
- [Interference checks](topics/interference-checks.md)
- [Flex items](topics/flex-items.md)
- [Gravity](topics/gravity.md)
- [Hanging cables](topics/hanging-cables.md)
- [Movement levels of components](topics/movement-levels-of-components.md)
- [Joints named after their type](topics/joints-named-after-their-type.md)
- [Moves from inside a rigid group](topics/moves-from-inside-a-rigid-group.md)
- [Offsets measured from faces](topics/offsets-measured-from-faces.md)
- [An occurrence's origin drawn by its eye](topics/an-occurrences-origin-drawn-by-its-eye.md)
- [Ground first component](topics/ground-first-component.md)
- [The first inserted occurrence grounded](topics/the-first-inserted-occurrence-grounded.md)
- [Asking before moves off constraints](topics/asking-before-moves-off-constraints.md)
- [Pairs without a computed overlap](topics/pairs-without-a-computed-overlap.md)
- [Component links in copies and moves](topics/component-links-in-copies-and-moves.md)
- [Gap: joints of threaded ends](topics/gap-joints-of-threaded-ends.md)
- [When components were made and copied](topics/when-components-were-made-and-copied.md)
- [Gap: a threaded end in an ordinary body](topics/gap-a-threaded-end-in-an-ordinary-body.md)
- [Joints and motion collision checks](topics/joints-and-motion-collision-checks.md)
- [The history of drag poses](topics/the-history-of-drag-poses.md)
- [Remove Component: remove_component](topics/remove-component-remove_component.md)
- [Linked designs](topics/linked-designs.md)
- [Linked faces followed on a reread](topics/linked-faces-followed-on-a-reread.md)
- [Update Link's preview and Re-attach](topics/update-links-preview-and-re-attach.md)
- [Names and ids of a linked design's bodies](topics/names-and-ids-of-a-linked-designs-bodies.md)
- [Linked sketches and construction](topics/linked-sketches-and-construction.md)
- [Linked lines read again in an edit](topics/linked-lines-read-again-in-an-edit.md)
- [A design linked with its components](topics/a-design-linked-with-its-components.md)
- [Motion study keys for a flexible occurrence](topics/motion-study-keys-for-a-flexible-occurrence.md)
- [Geometry links in the timeline](topics/geometry-links-in-the-timeline.md)
- [Linked items in the import report](topics/linked-items-in-the-import-report.md)
- [Saving a component as a design](topics/saving-a-component-as-a-design.md)
- [Convert to Features](topics/convert-to-features.md)
- [Replace Component](topics/replace-component.md)
- [Component libraries](topics/component-libraries.md)
- [A draft's picture in Browse Components](topics/a-drafts-picture-in-browse-components.md)
- [Library textures](topics/library-textures.md)
- [Purchased items of a design](topics/purchased-items-of-a-design.md)
- [Mount frames](topics/mount-frames.md)
- [Mount Component](topics/mount-component.md)
- [Mount Component: a shaft into a hole](topics/mount-component-a-shaft-into-a-hole.md)
- [Paths on another component](topics/paths-on-another-component.md)
- [Linked parameter of a driven dimension](topics/linked-parameter-of-a-driven-dimension.md)
- [The index of a library](topics/the-index-of-a-library.md)
- [Linked designs and the result store](topics/linked-designs-and-the-result-store.md)
- [Order lists](topics/order-lists.md)
- [Libraries for subscribers](topics/libraries-for-subscribers.md)
- [Placing on a hole frame](topics/placing-on-a-hole-frame.md)
- [A linked skeleton's parameters](topics/a-linked-skeletons-parameters.md)
- [Threaded ends](topics/threaded-ends.md)
- [Modeled Threads of a library component](topics/modeled-threads-of-a-library-component.md)
- [How mount frames are paired](topics/how-mount-frames-are-paired.md)
- [The mounts of one operation](topics/the-mounts-of-one-operation.md)
- [Picks on a linked body whose id changed](topics/picks-on-a-linked-body-whose-id-changed.md)
- [Libraries for a newer MitCad](topics/libraries-for-a-newer-mitcad.md)
- [The frame that fits](topics/the-frame-that-fits.md)
- [Flow data of components](topics/flow-data-of-components.md)
- [Pipe ends](topics/pipe-ends.md)
- [Mount Component on a flat face](topics/mount-component-on-a-flat-face.md)
- [Metric and inch components](topics/metric-and-inch-components.md)
- [Standards by region](topics/standards-by-region.md)
- [Frames in flexible occurrences](topics/frames-in-flexible-occurrences.md)
- [Drawings in the design](topics/drawings-in-the-design.md)
- [Drawing settings](topics/drawing-settings.md)
- [Sheets](topics/sheets.md)
- [Drawing templates and revisions](topics/drawing-templates-and-revisions.md)
- [Copying and pasting drawing items](topics/copying-and-pasting-drawing-items.md)
- [The drawing book](topics/the-drawing-book.md)
- [Shop drawings](topics/shop-drawings.md)
- [Views](topics/views.md)
- [Flat Pattern views](topics/flat-pattern-views.md)
- [Section views](topics/section-views.md)
- [Section hatching per body](topics/section-hatching-per-body.md)
- [Local sections](topics/local-sections.md)
- [Detail views](topics/detail-views.md)
- [How views are projected](topics/how-views-are-projected.md)
- [Lines of a view](topics/lines-of-a-view.md)
- [Line styles in drawing views](topics/line-styles-in-drawing-views.md)
- [Shaded drawing views](topics/shaded-drawing-views.md)
- [Welds on drawing views](topics/welds-on-drawing-views.md)
- [Exporting drawings](topics/exporting-drawings.md)
- [The model's items in drawing views](topics/the-models-items-in-drawing-views.md)
- [Lines, arcs, texts and centre patterns](topics/lines-arcs-texts-and-centre-patterns.md)
- [Picks on drawing views](topics/picks-on-drawing-views.md)
- [Snap to Grid](topics/snap-to-grid.md)
- [Inserted drawings of many segments](topics/inserted-drawings-of-many-segments.md)
- [Tangent lines of a Flat Pattern view](topics/tangent-lines-of-a-flat-pattern-view.md)
- [Previews of views being placed](topics/previews-of-views-being-placed.md)
- [Title block lines' Width and Pattern](topics/title-block-lines-width-and-pattern.md)
- [Hidden lines and center marks](topics/hidden-lines-and-center-marks.md)
- [Model space view numbers](topics/model-space-view-numbers.md)
- [A point sliding along a line](topics/a-point-sliding-along-a-line.md)
- [Bodies and components hidden in a view](topics/bodies-and-components-hidden-in-a-view.md)
- [A sheet after Undo or Redo](topics/a-sheet-after-undo-or-redo.md)
- [A sheet's zones](topics/a-sheets-zones.md)
- [The scale that fits the sheet](topics/the-scale-that-fits-the-sheet.md)
- [Hide one edge of a view](topics/hide-one-edge-of-a-view.md)
- [Section Depth](topics/section-depth.md)
- [Views at the sheet's scale](topics/views-at-the-sheets-scale.md)
- [Converting views](topics/converting-views.md)
- [Section views of more than one leg](topics/section-views-of-more-than-one-leg.md)
- [Views moved to another sheet](topics/views-moved-to-another-sheet.md)
- [One step of an explode view](topics/one-step-of-an-explode-view.md)
- [Assembly instructions](topics/assembly-instructions.md)
- [Annotations](topics/annotations.md)
- [Hole callouts and the reference look](topics/hole-callouts-and-the-reference-look.md)
- [Annotations' height, colour and placement](topics/annotations-height-colour-and-placement.md)
- [Annotations on drawing views](topics/annotations-on-drawing-views.md)
- [Edge break symbols on drawing views](topics/edge-break-symbols-on-drawing-views.md)
- [Weld symbols on drawing views](topics/weld-symbols-on-drawing-views.md)
- [Tables on drawing views](topics/tables-on-drawing-views.md)
- [Drawing annotations' commands and queries](topics/drawing-annotations-commands-and-queries.md)
- [Sheets and title blocks](topics/sheets-and-title-blocks.md)
- [Drawing settings that annotations follow](topics/drawing-settings-that-annotations-follow.md)
- [Bills of Materials](topics/bills-of-materials.md)
- [Exporting drawings with `model_export`](topics/exporting-drawings-with-model_export.md)
- [Drawn rectangles edited as one](topics/drawn-rectangles-edited-as-one.md)
- [Bend edges seen on a circle](topics/bend-edges-seen-on-a-circle.md)
- [A table's header place and style](topics/a-tables-header-place-and-style.md)
- [A drawing table without a title](topics/a-drawing-table-without-a-title.md)
- [Linear dimensions aligned to an edge](topics/linear-dimensions-aligned-to-an-edge.md)
- [Text styles and custom tables on drawings](topics/text-styles-and-custom-tables-on-drawings.md)
- [Pages of the Notebook on drawings](topics/pages-of-the-notebook-on-drawings.md)
- [A dimension's hidden end](topics/a-dimensions-hidden-end.md)
- [A long table split into blocks](topics/a-long-table-split-into-blocks.md)
- [Docked tables](topics/docked-tables.md)
- [Annotations of what is drawn on the sheet](topics/annotations-of-what-is-drawn-on-the-sheet.md)
- [Table formats kept in the sheet template](topics/table-formats-kept-in-the-sheet-template.md)
- [Notes on sheet geometry, snapping drags](topics/notes-on-sheet-geometry-snapping-drags.md)
- [Notes on sketch geometry](topics/notes-on-sketch-geometry.md)
- [Snap to Grid for views and arrows](topics/snap-to-grid-for-views-and-arrows.md)
- [Drawing sketches](topics/drawing-sketches.md)
- [Leaders and offsets between a sheet's views](topics/leaders-and-offsets-between-a-sheets-views.md)
- [The revision table's place](topics/the-revision-tables-place.md)
- [Drawing sketches on a model space view](topics/drawing-sketches-on-a-model-space-view.md)
- [A leader's point on edited geometry](topics/a-leaders-point-on-edited-geometry.md)
- [A length's line dragged](topics/a-lengths-line-dragged.md)
- [Inspection balloons and tables](topics/inspection-balloons-and-tables.md)
- [Picks on the legs of an angled section](topics/picks-on-the-legs-of-an-angled-section.md)
- [Centered dimension text on the grid](topics/centered-dimension-text-on-the-grid.md)
- [An outline around a dimension's value](topics/an-outline-around-a-dimensions-value.md)
- [Near and far sides of two rounds](topics/near-and-far-sides-of-two-rounds.md)
- [Parameter tables on drawings](topics/parameter-tables-on-drawings.md)
- [Import and export](topics/import-and-export.md)
- [Mesh tools for reverse engineering](topics/mesh-tools-for-reverse-engineering.md)
- [Point clouds](topics/point-clouds.md)
- [A part's import stage by stage](topics/a-parts-import-stage-by-stage.md)
- [XT import](topics/xt-import.md)
- [A quote package for a service](topics/a-quote-package-for-a-service.md)
- [An import that runs out of memory](topics/an-import-that-runs-out-of-memory.md)
- [.par, .psm and .asm import](topics/par-psm-and-asm-import.md)
- [Preserve parametric history](topics/preserve-parametric-history.md)
- [Annotations in STEP AP242 files](topics/annotations-in-step-ap242-files.md)
- [Export on Save](topics/export-on-save.md)
- [CAM: setups, operations and machines](topics/cam-setups-operations-and-machines.md)
- [CAM: an operation's fields](topics/cam-an-operations-fields.md)
- [CAM: Contour](topics/cam-contour.md)
- [CAM: 2D Chamfer](topics/cam-2d-chamfer.md)
- [CAM: Deburr](topics/cam-deburr.md)
- [CAM: Pocket and Stock Contours](topics/cam-pocket-and-stock-contours.md)
- [CAM: Adaptive Clearing](topics/cam-adaptive-clearing.md)
- [CAM: Rest Machining](topics/cam-rest-machining.md)
- [CAM: Drill and holes](topics/cam-drill-and-holes.md)
- [CAM: toolpath patterns and Sort by Tool](topics/cam-toolpath-patterns-and-sort-by-tool.md)
- [CAM: stock simulation](topics/cam-stock-simulation.md)
- [CAM: 3-axis operations](topics/cam-3-axis-operations.md)
- [CAM: the setup sheet](topics/cam-the-setup-sheet.md)
- [A CAM section that cannot be read](topics/a-cam-section-that-cannot-be-read.md)
- [CAM: posts, machines and tool libraries](topics/cam-posts-machines-and-tool-libraries.md)
- [CAM: turning on a lathe](topics/cam-turning-on-a-lathe.md)
- [CAM: turning limits and the spun target](topics/cam-turning-limits-and-the-spun-target.md)
- [CAM: turning into undercuts](topics/cam-turning-into-undercuts.md)
- [CAM: points profiles for turning](topics/cam-points-profiles-for-turning.md)
- [CAM: Reverse Z on a lathe setup](topics/cam-reverse-z-on-a-lathe-setup.md)
- [CAM: a turning tool's insert and holder](topics/cam-a-turning-tools-insert-and-holder.md)
- [CAM: a lathe tool's own offset number](topics/cam-a-lathe-tools-own-offset-number.md)
- [CAM: live tools on a lathe's C axis](topics/cam-live-tools-on-a-lathes-c-axis.md)
- [CAM: the Y axis and the B head on a lathe](topics/cam-the-y-axis-and-the-b-head-on-a-lathe.md)
- [CAM: the sub-spindle](topics/cam-the-sub-spindle.md)
- [CAM: turret and zones in the lathe check](topics/cam-turret-and-zones-in-the-lathe-check.md)
- [CAM: lathe posts](topics/cam-lathe-posts.md)
- [CAM: manual G-code](topics/cam-manual-g-code.md)
- [CAM: tool shapes, holders and fixtures](topics/cam-tool-shapes-holders-and-fixtures.md)
- [Router Edge: `router_edge`](topics/router-edge-router_edge.md)
- [Router Edge milling](topics/router-edge-milling.md)
- [Kerf Cuts: `kerf_cuts`](topics/kerf-cuts-kerf_cuts.md)
- [Dogbone: `dogbone`](topics/dogbone-dogbone.md)
- [Cut sheets](topics/cut-sheets.md)
- [Tear slits in Flat Pattern views](topics/tear-slits-in-flat-pattern-views.md)
- [Nest Parts](topics/nest-parts.md)
- [Circuit boards](topics/circuit-boards.md)
- [A CAM setup's stock material](topics/a-cam-setups-stock-material.md)
- [A holed profile's resolved taper](topics/a-holed-profiles-resolved-taper.md)
- [CAM: Trace](topics/cam-trace.md)
- [CAM: V-Carve](topics/cam-v-carve.md)
- [CAM: V-Carve Clearance](topics/cam-v-carve-clearance.md)
- [CAM: V-Carve's sketches and text](topics/cam-v-carves-sketches-and-text.md)
- [Waterline Finishing's Ramp](topics/waterline-finishings-ramp.md)
- [CAM: Horizontal Finishing](topics/cam-horizontal-finishing.md)
- [CAM: Helical Bore](topics/cam-helical-bore.md)
- [CAM: Thread Milling](topics/cam-thread-milling.md)
- [CAM: Round Finishing](topics/cam-round-finishing.md)
- [CAM: Copies of operations and setups](topics/cam-copies-of-operations-and-setups.md)
- [Bend Board: `bend_board`](topics/bend-board-bend_board.md)
- [Flatten Board and Bend Again: `flatten_board`, `bend_again`, `switch_board`](topics/flatten-board-and-bend-again-flatten_board-bend_again-switch_board.md)
- [CAM: Slope Finishing](topics/cam-slope-finishing.md)
- [The threads CAM reads from the design](topics/the-threads-cam-reads-from-the-design.md)
- [CNC library items and their places](topics/cnc-library-items-and-their-places.md)
- [CAM: the stock is a material of the design](topics/cam-the-stock-is-a-material-of-the-design.md)
- [CAM: Inlay](topics/cam-inlay.md)
- [CAM: Slot Feedrate](topics/cam-slot-feedrate.md)
- [CAM: the Sanity Check](topics/cam-the-sanity-check.md)
- [CAM: Texture](topics/cam-texture.md)
- [Support Regions: support_regions](topics/support-regions-support_regions.md)
- [Printable Circle: sketch.printable_circle](topics/printable-circle-sketchprintable_circle.md)
- [Split for the print bed: split_for_bed](topics/split-for-the-print-bed-split_for_bed.md)
- [Print Regions: print_regions](topics/print-regions-print_regions.md)
- [Slicer keys in print values](topics/slicer-keys-in-print-values.md)
- [Printable bearings](topics/printable-bearings.md)
- [Print analysis](topics/print-analysis.md)
- [Print settings key map](topics/print-settings-key-map.md)
- [Print profiles](topics/print-profiles.md)
- [Purge volumes](topics/purge-volumes.md)
- [Print bed faces](topics/print-bed-faces.md)
- [Print bed face chosen](topics/print-bed-face-chosen.md)
- [Centered, dropped and oriented on the bed](topics/centered-dropped-and-oriented-on-the-bed.md)
- [A filament's variants](topics/a-filaments-variants.md)
- [A filament's colour is its appearance](topics/a-filaments-colour-is-its-appearance.md)
- [Print plates](topics/print-plates.md)
- [Spacing beyond the brims](topics/spacing-beyond-the-brims.md)
- [Narrow print-in-place gaps](topics/narrow-print-in-place-gaps.md)
- [Filament changes at print heights](topics/filament-changes-at-print-heights.md)
- [Print jobs: geometry only or a print project](topics/print-jobs-geometry-only-or-a-print-project.md)
- [Print service check](topics/print-service-check.md)
- [A body's print orientation](topics/a-bodys-print-orientation.md)
- [Printed fit parameters](topics/printed-fit-parameters.md)
- [Bodies that differ from their component](topics/bodies-that-differ-from-their-component.md)
- [Bed surface and nozzle variants](topics/bed-surface-and-nozzle-variants.md)
- [Infill Zones: infill_zones](topics/infill-zones-infill_zones.md)
- [Bodies sent as one part](topics/bodies-sent-as-one-part.md)
- [A print project's nozzle type](topics/a-print-projects-nozzle-type.md)
- [Print appearances](topics/print-appearances.md)
- [Translucent filament colours](topics/translucent-filament-colours.md)
- [Nozzle assignments of print plates](topics/nozzle-assignments-of-print-plates.md)
- [A user preset's system preset](topics/a-user-presets-system-preset.md)
- [100 % infill and its patterns](topics/100--infill-and-its-patterns.md)
- [BUILD: profile assemblies](topics/build-profile-assemblies.md)
- [BUILD: timber construction](topics/build-timber-construction.md)
- [BUILD: timber frames](topics/build-timber-frames.md)
- [BUILD: choosing and swapping fasteners](topics/build-choosing-and-swapping-fasteners.md)
- [Casework](topics/casework.md)
- [Panel joints](topics/panel-joints.md)
- [Panels in the cut list and wood grain](topics/panels-in-the-cut-list-and-wood-grain.md)
- [A body's grain direction](topics/a-bodys-grain-direction.md)
- [Wood Joint](topics/wood-joint.md)
- [Mortise and Tenon](topics/mortise-and-tenon.md)
- [Wood joints between placed members](topics/wood-joints-between-placed-members.md)
- [Panelize](topics/panelize.md)
- [Cell Grid](topics/cell-grid.md)
- [Cuts that keep the solid in the tool](topics/cuts-that-keep-the-solid-in-the-tool.md)
- [A slot's floor and a low wall](topics/a-slots-floor-and-a-low-wall.md)
- [A frame along sketch lines](topics/a-frame-along-sketch-lines.md)
- [A sketch's region as a profile's section](topics/a-sketchs-region-as-a-profiles-section.md)
- [Text options of a placed part](topics/text-options-of-a-placed-part.md)
- [Living Hinge](topics/living-hinge.md)
- [Piping](topics/piping.md)
- [Connections](topics/connections.md)
- [Another part for placed profiles](topics/another-part-for-placed-profiles.md)
- [The source of a Build part](topics/the-source-of-a-build-part.md)
- [What a placing answers of the part](topics/what-a-placing-answers-of-the-part.md)
- [Joining profiles placed earlier](topics/joining-profiles-placed-earlier.md)
- [Deleting Build operations](topics/deleting-build-operations.md)
- [Frame plates](topics/frame-plates.md)
- [Copes](topics/copes.md)
- [Ends trimmed to a face](topics/ends-trimmed-to-a-face.md)
- [All welds of a frame](topics/all-welds-of-a-frame.md)
- [Visibility and display](topics/visibility-and-display.md)
- [Acknowledged warnings](topics/acknowledged-warnings.md)
- [Named views](topics/named-views.md)
- [Appearances](topics/appearances.md)
- [Materials](topics/materials.md)
- [Material properties](topics/material-properties.md)
- [Material and process notes](topics/material-and-process-notes.md)
- [Render settings](topics/render-settings.md)
- [Image references](topics/image-references.md)
- [Decals](topics/decals.md)
- [Comments](topics/comments.md)
- [Notebook](topics/notebook.md)
- [Surrounding bodies](topics/surrounding-bodies.md)
- [Design review](topics/design-review.md)
- [Optimize Design: unused resources](topics/optimize-design-unused-resources.md)
- [A conversation saved with a design](topics/a-conversation-saved-with-a-design.md)
- [New designs from an agent: document_new](topics/new-designs-from-an-agent-document_new.md)
- [Line art of the design: model_render's SVG](topics/line-art-of-the-design-model_renders-svg.md)
- [Conversations kept outside the project](topics/conversations-kept-outside-the-project.md)
- [Kept conversations in MitCad Cloud](topics/kept-conversations-in-mitcad-cloud.md)
- [Display States](topics/display-states.md)
- [Appearances that follow a feature's faces](topics/appearances-that-follow-a-features-faces.md)
- [Project and Design Instructions](topics/project-and-design-instructions.md)
- [The material new designs start with](topics/the-material-new-designs-start-with.md)
- [What a material cuts like](topics/what-a-material-cuts-like.md)
- [Folders of sketches and construction](topics/folders-of-sketches-and-construction.md)
- [Topology studies: directions, milling and safety](topics/topology-studies-directions-milling-and-safety.md)
- [Simulation: the solving device](topics/simulation-the-solving-device.md)
- [Simulation: copies, contours and views side by side](topics/simulation-copies-contours-and-views-side-by-side.md)
- [Simulation: report views and a re-solve](topics/simulation-report-views-and-a-re-solve.md)
- [Simulation: reference meshes and meshing time](topics/simulation-reference-meshes-and-meshing-time.md)
- [Modal and buckling studies](topics/modal-and-buckling-studies.md)
- [Simulation: contacts between bodies](topics/simulation-contacts-between-bodies.md)
- [Simulation: mesh convergence, mortar tie](topics/simulation-mesh-convergence-mortar-tie.md)
- [Simulation: heat through contacts](topics/simulation-heat-through-contacts.md)
- [Nonlinear simulation studies](topics/nonlinear-simulation-studies.md)
- [Simulation: sliding contacts, bolt preload](topics/simulation-sliding-contacts-bolt-preload.md)
- [Simulation: bolts found on the design](topics/simulation-bolts-found-on-the-design.md)
- [Simulation: plasticity and tensile strength](topics/simulation-plasticity-and-tensile-strength.md)
- [Simulation: Show Mesh and the report](topics/simulation-show-mesh-and-the-report.md)
- [Topology studies](topics/topology-studies.md)
- [Simulation: beams, shells and mixed models](topics/simulation-beams-shells-and-mixed-models.md)
- [Simulation: the GPU](topics/simulation-the-gpu.md)
- [Simulation: bodies in their occurrences](topics/simulation-bodies-in-their-occurrences.md)
- [Simulation: a component placed repeatedly](topics/simulation-a-component-placed-repeatedly.md)
- [Simulation: glyphs, probes, sections and mesh sizes](topics/simulation-glyphs-probes-sections-and-mesh-sizes.md)
- [Simulation: BUILD joints, shells and members](topics/simulation-build-joints-shells-and-members.md)
- [Simulation studies](topics/simulation-studies.md)
- [Thermal simulation studies](topics/thermal-simulation-studies.md)
- [Simulation: the mesher's diagnosis](topics/simulation-the-meshers-diagnosis.md)
- [Simulation: results read from a folder](topics/simulation-results-read-from-a-folder.md)
- [Simulation: each study's material of a body](topics/simulation-each-studys-material-of-a-body.md)
- [Simulation: the mesher's notes of a mesh](topics/simulation-the-meshers-notes-of-a-mesh.md)
- [Simulation: heat loads on whole bodies](topics/simulation-heat-loads-on-whole-bodies.md)
- [Simulation: print strength](topics/simulation-print-strength.md)
- [Simulation: an optimized infill](topics/simulation-an-optimized-infill.md)
- [Simulation: propeller performance](topics/simulation-propeller-performance.md)
- [Simulation: airflow](topics/simulation-airflow.md)
- [Simulation: pump performance](topics/simulation-pump-performance.md)
- [Simulation: aerodynamics of an aircraft](topics/simulation-aerodynamics-of-an-aircraft.md)
- [Simulation: test flight](topics/simulation-test-flight.md)
- [Simulation: air forces in any flight](topics/simulation-air-forces-in-any-flight.md)
- [Simulation: parameters and kept results](topics/simulation-parameters-and-kept-results.md)
- [Simulation: load cases, forces and reactions](topics/simulation-load-cases-forces-and-reactions.md)
- [Simulation: supports, point masses and liquids](topics/simulation-supports-point-masses-and-liquids.md)
- [Thermal studies over time](topics/thermal-studies-over-time.md)
- [Simulation: fatigue](topics/simulation-fatigue.md)
- [Simulation: experimental](topics/simulation-experimental.md)
- [Simulation: wood](topics/simulation-wood.md)
- [Simulation: strengths and warnings](topics/simulation-strengths-and-warnings.md)
- [Simulation: axes that follow the design](topics/simulation-axes-that-follow-the-design.md)
- [Simulation studies in copies and moves](topics/simulation-studies-in-copies-and-moves.md)
- [Simulation: vibration](topics/simulation-vibration.md)
- [The progress of a nonlinear solve](topics/the-progress-of-a-nonlinear-solve.md)
- [Rubber in nonlinear studies](topics/rubber-in-nonlinear-studies.md)
- [Simulation: drop](topics/simulation-drop.md)
- [Simulation: what is drawn over results](topics/simulation-what-is-drawn-over-results.md)
- [Simulation: nearly incompressible materials](topics/simulation-nearly-incompressible-materials.md)
- [Simulation: what the numbers leave out](topics/simulation-what-the-numbers-leave-out.md)
- [Simulation: cooling](topics/simulation-cooling.md)
- [Simulation: the load steps kept so far](topics/simulation-the-load-steps-kept-so-far.md)
- [Simulation: bodies taken off a study](topics/simulation-bodies-taken-off-a-study.md)
- [Simulation: the lightest shape and print](topics/simulation-the-lightest-shape-and-print.md)
- [Simulation: whose results they are](topics/simulation-whose-results-they-are.md)
- [Linked wings](topics/linked-wings.md)
- [Simulation: wind turbine performance](topics/simulation-wind-turbine-performance.md)
- [Simulation: fan performance](topics/simulation-fan-performance.md)
- [Simulation: curves around a section and along a path](topics/simulation-curves-around-a-section-and-along-a-path.md)
- [Simulation: aircraft loads](topics/simulation-aircraft-loads.md)
- [Simulation: averaged, unaveraged and one element's nodes](topics/simulation-averaged-unaveraged-and-one-elements-nodes.md)
- [2D drafting](topics/2d-drafting.md)
- [2D drafting: a long multiline text panned](topics/2d-drafting-a-long-multiline-text-panned.md)
- [2D drafting: a dimension's pick area](topics/2d-drafting-a-dimensions-pick-area.md)
- [2D drafting: live previews of the running command](topics/2d-drafting-live-previews-of-the-running-command.md)
- [2D drafting: defaults of new entities](topics/2d-drafting-defaults-of-new-entities.md)
- [2D drafting: a dimension by clicking the line](topics/2d-drafting-a-dimension-by-clicking-the-line.md)
- [2D drafting: the model space on a sheet](topics/2d-drafting-the-model-space-on-a-sheet.md)
- [2D drafting: a block from a list or a file](topics/2d-drafting-a-block-from-a-list-or-a-file.md)
- [2D drafting: Dimension on the Model tab](topics/2d-drafting-dimension-on-the-model-tab.md)
- [2D drafting: Quick Select and Image Adjust](topics/2d-drafting-quick-select-and-image-adjust.md)
- [The Symbol Library](topics/the-symbol-library.md)
- [2D drafting: details of a model space view](topics/2d-drafting-details-of-a-model-space-view.md)
