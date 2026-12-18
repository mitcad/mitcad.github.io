# CAM: Points profiles edited, copied and shown

**The eye** is a profile's `visible` in `lathe.profiles`:

```json
{"id": 1, "name": "Pin", "points": [...], "visible": false}
```

- `visible` (optional, default true): the profile is drawn in the view while its setup is shown. It is written only when false, so designs from before it open with every profile shown.
- It is display state, like a setup's `visible`: changing it puts no toolpath out of date.

**What a toolpath depends on.** An operation's fingerprint counts only the profile it follows (`turning.profile`), and of that profile only its rows, with their values as the parameters evaluate them. Its name and its eye do not count. Adding a profile, copying one, renaming one, hiding one or editing another profile's rows leaves the generated toolpaths up to date. Editing the rows of the profile an operation follows puts that operation out of date, and so does a change of a parameter its rows use.

**A copy** is a new entry of `lathe.profiles` with a new `id` and the rows as they are. The application's Points Profile writes it with Save as a new profile. The original profile and the operations that follow it are unchanged.
