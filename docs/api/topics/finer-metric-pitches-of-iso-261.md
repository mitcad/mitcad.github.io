# Finer metric pitches of ISO 261

Where the pitches of ISO 261's table are not fine enough, its clause 5.4 provides for finer ones. The ISO metric sizes (`iso_metric`; `thread`, `hole`, hole callouts, `cam_thread_standard`, `thread_sizes`) have 64 of them:

| Pitch (mm) | Sizes |
|---|---|
| 0.5 | M6 to M12, M14 to M18, M20, M22 |
| 0.75 | M12, M14 to M18, M20, M22, M24 to M28, M30, M32, M33 |
| 1 | M26, M32, M33, M38, M39, M40, M45, M48, M50, M52, M55, M56, M60, M64, M68, M72, M76 |
| 1.5 | M85 to M130 (each size listed), M140, M150 |
| 2 | M160, M170, M180, M190, M200 |

- **The rule:** on the table's own diameters but 35 mm and those added later ([Third choice and lock nut threads](../topics/third-choice-and-lock-nut-threads.md)), each of 0.5, 0.75, 1, 1.5, 2 and 3 mm that is finer than the size's finest pitch of ISO 261's table, up to Table 1's largest diameter for the pitch: 0.5 mm to 22, 0.75 mm to 33, 1 mm to 80, 1.5 mm to 150, 2 mm to 200, 3 mm to 300 mm (at 3 mm every size has it already). `M24x0.5`, `M35x0.75`, `M160x1.5` and `M220x2` are not sizes: use a `custom` thread.
- They are sizes like the others: the same basic profile (`M10x0.5`: minor diameter 9.458734, pitch diameter 9.675240 mm) and classes. The size alone (`M10`) is still the first pitch.
- **What was there before stays as it was.** A scaled copy of a tapped hole (`size_step`) takes one of them only when the hole's own thread is one: M50x1 at 45 mm is M45x1, M50x0.75 at 45 mm M45x1.5 as before. A `custom` thread without a designation is named by its numbers (`50x1`) at these sizes too.
