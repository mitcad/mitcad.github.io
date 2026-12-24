# Simulation studies: heat through contacts, thermal inch units

- **Bonded contacts conduct heat.** In a thermal study (and in the heat conduction a thermal stress study solves for its temperatures) each contact that is not suppressed carries the heat between its bodies: a perfect contact (no `conductance`) holds its sides at one temperature, tied as the static analysis ties the displacements, so bodies bonded on matching meshes conduct as one body; a contact with a `conductance` (W/(m²·K), above 0) passes `h (T_s − T_m)` per area between its sides, the resistance `1/h` in series with the bodies'. A body bonded to one whose temperature is determined needs no fixed temperature, convection or radiation of its own. A thermal stress study whose temperatures come from a thermal study takes that study's contacts for its heat (their faces checked as the conditions' are: `the temperatures' study Heat: contact Glue: face F9:top is on none of the study's bodies`); the contacts and their conductances are part of its results key.

```json
{"contacts": [{"name": "Glue", "sides": [["F1:top"], ["F2:bottom"]], "conductance": 4000}]}
```

- **Check:** a `conductance` is only a thermal study's (`Expansion: contact Glue: only a thermal study's contact takes a contact conductance`) and positive (`Heat: contact Glue: its contact conductance must be positive`).
- **Radiation to surroundings at absolute zero** (space: `ambient` −273.15 °C) is accepted; below it is refused (`Heat: Glow: its ambient temperature must not be below absolute zero`). Newton's method starts at least at the temperature where the radiating faces give off the heat the fluxes and the heat generation bring in, so that surroundings at absolute zero do not start it where radiation's tangent vanishes.
- **Units:** the commands, queries and results stay in °C, W/m², W/m³, W/(m²·K), W/(m·K) and W; the Simulate workspace shows an inch design's values in °F, BTU/(h·ft²), BTU/(h·ft³), BTU/(h·ft²·°F), BTU/(h·ft·°F) and BTU/h (the Simulate workspace's thermal units).
