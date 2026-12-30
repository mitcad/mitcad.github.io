# Third choice and lock nut threads

The thread table (`thread`, `hole`, hole callouts, `cam_thread_standard`, `thread_sizes`) has every diameter and pitch of ISO 261:1998's table, the trapezoidal sizes of ISO 2902 and ISO 2904 up to 300 mm, and the trapezoidal threads of rolling bearings' lock nuts and sleeves (ISO 2982). Of them, these came after the first table:

| Standard | Sizes |
|---|---|
| `iso_metric` | M58, M62, M65 and M75 at 4, 3, 2 and 1.5 mm; M70 at 6, 4, 3, 2 and 1.5; M78x2, M82x2; M135 and M145 at 6, 4, 3 and 2; M155, M165, M175, M185, M195, M205, M215, M225, M235 and M245 at 6, 4 and 3; M210 and M230 at 8, 6, 4 and 3; M255, M265, M275, M285 and M295 at 6 and 4; M270 and M290 at 8, 6 and 4 |
| `iso_metric`, 8 mm pitch | M125, M130, M140, M150, M160, M170, M180, M190, M200, M220, M240, M250, M260, M280, M300 |
| `trapezoidal` | Tr85 to Tr200 every 5 mm and Tr210 to Tr300 every 10 mm, three pitches each, the preferred one first (`Tr100x12`, `Tr100x4`, `Tr100x20`) |
| `trapezoidal`, lock nuts and sleeves | `Tr210x4`, `Tr220x4`, `Tr230x4`, `Tr240x4`, `Tr250x4`, `Tr260x4`, `Tr280x4`, `Tr300x4`; Tr320 to Tr500 every 20 mm at 5 mm (`Tr320x5`) |

- **No coarse pitch, no bare size.** The new ISO metric diameters and Tr320 to Tr500 have no coarse or preferred pitch in their standards: `M65` fails ("M65 has no coarse pitch: give its pitch too"), `M65x2` is the thread. `thread_sizes` marks such a size `"pitch_required": true`. The sizes that were there before keep their first pitch for the size alone: `M125` is `M125x6`, and `M125x8` is the last of its size.
- **What was there before stays as it was.** A scaled copy of a thread that the table had before (`size_step`, Scale) never takes one of these sizes: M64x2 at 65 mm stays M64x2. A copy of one of them takes the nearest pitch of the size: M65x2 at 62 mm is M62x2. A `custom` thread without a designation keeps its numbers for its name (`65x2`) at these sizes, and a design's custom thread stays custom.
- Bearing sleeves above 500 mm (Tr530x6 to Tr1060x8) are not sizes: use a `custom` thread based on `trapezoidal`.

```json
{"cmd": "add_feature", "def": {"type": "thread",
  "faces": [{"body": "F2.b0", "face": "F2:side(c1)"}],
  "thread": {"designation": "M65x2", "class": "6g"}}}
```
