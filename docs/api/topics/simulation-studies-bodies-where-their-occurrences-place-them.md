# Simulation studies: bodies where their occurrences place them

A study takes each body where the design places it, not in its component's own coordinates: the body's shape is moved by its occurrence's placement (nested placements and a flexible occurrence's joints included) before it is meshed, searched for contacts (`find_simulation_contacts`, automatic contacts) and for bolts (`find_simulation_bolts`, a body bolt's section found on its shank), so every study input and result is in the design's coordinates: loads' and supports' axes, remote load points, bolt sections, probes (`simulation_results` `at`, `simulation_report` `probes`) and the results views (`simulation_field`, `simulation_mesh`).

- **Which placement.** A study body keeps the occurrence path it was picked in (the file form's `occurrence`) and is placed through it; without one (as `add_simulation_study` takes bodies by uid or name), by its component's first placement. The root's bodies and those of a component placed nowhere stay where they are. A component placed more than once is studied in each placement listed, each a study body of its own ([Simulation studies: a component placed more than once](../topics/simulation-studies-a-component-placed-more-than-once.md)).
- **Names.** Faces, edges and vertices keep their names when the body is placed: supports, loads, contacts and bolts name them as before.
- **Results key.** The key follows each body's placement: moving an occurrence makes a study's results out of date (`current: false`). A study whose bodies are all where their components' coordinates put them keeps the key it had, so results cached before stay current.
- **Refusal.** A body the kernel cannot move is refused in words (`body Bolt cannot be meshed: it cannot be placed where its component is: …`; `find_simulation_contacts` and `find_simulation_bolts`: `… body Bolt cannot be placed where its component is: …`).

No command or field is new.
