# Simulation studies: experimental

Simulation is experimental: its results can be wrong. Whoever reads a study's numbers is told so where the numbers are, and an assistant that reads them tells its user.

- **Answers with results** have `experimental` (`true`) and `experimental_notice`, the text for the user: "MitCad Simulate is experimental: its results can be wrong. Do not size a real part, wing or machine by them alone. Check them by hand or with another program." They are the answers of `solve_simulation_study` and `solve_simulation_range`, and of the queries `simulation_results`, `simulation_report`, `simulation_comparison`, `simulation_range`, `simulation_air_forces`, `simulation_flight` and `simulation_flight_modes`. An answer with `solved` false has no numbers and neither field.
- **The report** has the text at its head, under the title, also before the study is solved.
- **VTK files** (`.vtu`, and an airflow's `.vtm`, `.vti` and `.vtp`) have it as a comment after the first line.
