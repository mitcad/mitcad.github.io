# Render settings

How the rendered view lights and shows the design, kept per document so a design keeps its look. Sections of fields with defaults: the four below and `output`, the final render's ([Render output](../topics/render-settings.md#render-output)); a file without a section has its defaults. The user's lights ([Render lights](../topics/render-settings.md#render-lights)) and the Render workspace's cameras ([Render shots](../topics/render-settings.md#render-shots)) are lists beside them.

| Field | Values | Default |  |
|---|---|---|---|
| `environment.preset` | `studio`, `studio_white`, `studio_dark`, `outdoor`, `image` | `studio` | built-in light setups (procedural, no image files): `studio` soft key, fill and top lights in light grey surroundings; `studio_white` bright white surroundings, very soft light; `studio_dark` dark surroundings, a key and two rim lights; `outdoor` a clear sky and the sun; `image` an HDR image all around |
| `environment.strength` | 0–100 | 1 | a factor on all of the environment's light |
| `environment.rotation` | rad, within two turns | 0 | turns the studio's lights or the image about Z (counter-clockwise from above) |
| `environment.sun_elevation` | 0–pi/2 rad | pi/4 | `outdoor`: the sun's height above the horizon |
| `environment.sun_azimuth` | rad, within two turns | 5/4 pi | `outdoor`: where the sun is, counter-clockwise from X seen from above (5/4 pi: front left) |
| `environment.image` | a path | none | `image`: an equirectangular `.hdr` or `.exr` file, relative to the design file's folder or absolute; kept when another preset is chosen |
| `background.mode` | `view`, `color`, `environment` | `view` | behind the bodies: the view's own background (View > Environment), `background.color`, or the environment itself |
| `background.color` | sRGB [r, g, b], 0–1 | [1, 1, 1] |  |
| `ground.shadows` | bool | true | a ground that shows only the bodies' shadows (a shadow catcher); without it there is no ground |
| `ground.reflections` | bool | false | the ground is glossy and catches the bodies' reflections too (with `shadows`) |
| `ground.height` | mm | none | the ground's Z; none: under the lowest body |
| `film.exposure` | -10–10 stops | 0 | each stop doubles the light |
| `film.view_transform` | `standard`, `filmic`, `neutral` | `standard` | from light to screen colours: `standard` sRGB, brighter than white clips; `filmic` a filmic curve (soft highlights, contrast in the darks); `neutral` base colours stay as they are under white light, only highlights are compressed |

| Command | Fields | Result |
|---|---|---|
| `set_render_settings` | per section (`environment`, `background`, `ground`, `film`, `output`) an object of the fields that change; `null` gives a field its default (none for `image` and `height`); no `lights` and no `shots` | `changed`; undo step `Change Render Settings` unless nothing changes |
| `reset_render_settings` |  | `changed`; the defaults, and no lights, undo step `Reset Render Settings` unless they are already; the shots stay |

- Values out of range, unknown fields and sections are refused with the section's name (``ground: unknown field `depth` ``); nothing changes then.
- The commands change no geometry and recompute nothing. `set_render_settings` is file IO when `environment.image` is a path (null clears it), else the model's own (Classes of commands and queries).
- The `render_settings` query gives every section with every field (`image` and `height` only when set), `lights` and `shots` ([Queries](../topics/queries.md)).
- The design file keeps them as `"render": {"environment": {...}, "background": {...}, "ground": {...}, "film": {...}, "output": {...}}` when they are not the defaults (fields left out of a file are the defaults); the comparison of versions lists each changed field as a document change (`render.environment.preset studio -> outdoor`).

## Render lights

Lights of the user's own, besides the environment's: the render settings' `lights`, a list in the `render_settings` query (`[]` without any), saved with the other sections (a file without it has no lights) and changed by commands of their own. Lengths in mm, angles in radians, Z up. Every light keeps every field; those of other kinds are ignored.

| Field | Values | Default |  |
|---|---|---|---|
| `id` | letters, digits, `_`, `-` | `light<n>` | what the commands name it by; cannot change |
| `name` | text | `Light<n>` |  |
| `type` | `point`, `spot`, `area`, `sun` | `point` | a point (or small ball) shining all around; a point light in a cone; a glowing rectangle or disc (soft light); parallel light from far away (no position) |
| `enabled` | bool | true | off: kept, lights nothing |
| `space` | `world`, `camera` | `world` | `camera`: `position` and `direction` are relative to the camera (x to the right, y up, z toward the viewer, from the eye): the light follows the view |
| `position` | [x, y, z] mm, within 10⁷ | [0, 0, 200] | where it is (not for `sun`) |
| `direction` | [x, y, z], not zero | [0, 0, -1] | where it shines (spot, area, sun); kept as a unit vector |
| `color` | sRGB [r, g, b], 0–1 | [1, 1, 1] |  |
| `power` | 0–10⁶ | 5 (sun 2) | point, spot, area: watts (a 5 W point light 300 mm away gives 4.4 W/m² where it falls straight, about the default studio's key light); sun: its irradiance in W/m² |
| `size` | 0–10⁶ mm | 20 | point, spot: the ball's diameter (0: hard shadows); area: the width, or the disc's diameter |
| `size_y` | 0–10⁶ mm | 20 | area: the rectangle's height |
| `shape` | `rectangle`, `disc` | `rectangle` | area |
| `spot_angle` | more than 0, at most pi | pi/4 | spot: the cone's full angle |
| `spot_blend` | 0–1 | 0.15 | spot: how softly the cone's edge fades |
| `angle` | 0–pi/2 | 0.02 | sun: its disc's angular diameter (0: hard shadows) |

| Command | Fields | Result |
|---|---|---|
| `add_render_light` | the light's fields (`type` sets the default `power`), all optional; `id` when not the next free `light<n>` | `id`; undo step `Add Light <name>` |
| `edit_render_light` | `id`, the fields that change (`null`: the field's default) | `changed`; undo step `Change Light <name>` unless nothing changes |
| `delete_render_light` | `id` | undo step `Delete Light <name>` |

- At most 64 lights; ids are unique. Values out of range, unknown fields or kinds and unknown ids are refused with the light's place (``lights.light1.power must be between 0 and 1000000, got -1``); nothing changes then.
- The comparison of versions lists a light added or removed (`render.lights.light1 (none) -> Light1 (area)`) and its changed fields (`render.lights.light1.power 40 -> 60`). Reorient Design turns the lights with the design (`turn_lights`).
- The model only keeps the lights; the rendered view and the final render light the design with them ("Lights").

## Render output

| Field | Values | Default |  |
|---|---|---|---|
| `output.width` | 16–16384 px | 1920 | the image's width |
| `output.height` | 16–16384 px | 1080 | the image's height with `aspect` `fixed` |
| `output.aspect` | `view`, `fixed` | `view` | `view`: as high as the view is in proportion (the command line, without a view, takes width x height); `fixed`: width x height, and the view shows the image's frame |
| `output.samples` | 1–65536 | 128 | samples per pixel (adaptive sampling can stop converged pixels earlier) |
| `output.time_limit` | 0–86400 s | 0 | stop after this long even before the samples are done; 0: no limit |
| `output.denoise` | bool | true | denoise once the samples are done |
| `output.transparent` | bool | false | an alpha channel instead of the background: only the bodies and their shadows (not for JPEG) |
| `output.format` | `png`, `png16`, `jpeg`, `exr` | `png` | PNG (8 or 16 bits) and JPEG as the view shows the render (exposure and view transform, sRGB); OpenEXR (half floats) the render's linear light without exposure and view transform, alpha premultiplied |
| `output.quality` | 1–100 | 90 | JPEG's quality |

- Width, height, samples, time limit and quality out of range are refused with the field (``output.samples must be between 1 and 65536, got 0``).
- The model only keeps these settings; the application and `mitcad-cli` render with them.

## Render shots

The cameras of the Render workspace's Frame stage: each shot a named camera that an image is rendered through, as a named view keeps one. The render settings' `shots`, a list in the `render_settings` query (`[]` without any), changed by commands of their own. Lengths in mm, Z up.

| Field | Values | Default |  |
|---|---|---|---|
| `id` | letters, digits, `_`, `-` | `shot<n>` | what the commands name it by; cannot change |
| `name` | text, unique among the shots | `Shot<n>` |  |
| `eye` | [x, y, z] mm, within 10⁷ | [0, -500, 0] | where the camera is |
| `target` | [x, y, z] mm, within 10⁷ | [0, 0, 0] | the point it looks at; not the eye |
| `up` | [x, y, z], not zero | [0, 0, 1] | upwards in the image; not along the line of sight |
| `perspective` | bool | true | a perspective projection; orthographic when false |
| `height` | more than 0, within 10⁷ mm | 200 | how much of the design the image shows: its height at the target |
| `display_state` | a Display State's name, or null | null | the bodies the image shows: those the state shows, without applying it; null, the design's ([Display States in renders, drawing views and exports](../topics/display-states.md#display-states-in-renders-drawing-views-and-exports)) |

| Command | Fields | Result |
|---|---|---|
| `add_render_shot` | the shot's fields, all optional (the workspace's Save Shot sends the view's camera); `id` when not the next free `shot<n>` | `id`; undo step `Add Shot <name>` |
| `edit_render_shot` | `id`, the fields that change (`null`: the field's default): `name` renames, the camera's fields move it (the workspace's Update to View) | `changed`; undo step `Rename Shot <old> to <new>` or `Change Shot <name>` unless nothing changes |
| `delete_render_shot` | `id` | undo step `Delete Shot <name>` |

- At most 256 shots; ids and names are unique. Values out of range, unknown fields, a camera that looks nowhere and unknown ids are refused with the shot's place (``shots.shot1: up must not be along the line of sight``); nothing changes then. `set_render_settings` has no `shots`, and `reset_render_settings` keeps them: they are cameras, not settings.
- They change no geometry and recompute nothing. The design file keeps them in `"render": {"shots": [...]}`, left out when there are none; a MitCad that does not know shots refuses a design with them. The comparison of versions lists a shot added or removed (`render.shots.shot1 (none) -> Hero`) and its changed fields (`render.shots.shot1.height 80 -> 120`). Reorient Design turns their cameras with the design, as it turns named views.
- The application renders a shot as it renders a named view: the Render workspace's Output stage renders the current shot, and Render All Shots renders each one after the other.
