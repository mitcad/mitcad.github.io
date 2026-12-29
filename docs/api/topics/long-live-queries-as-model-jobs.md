# Long live queries as model jobs

A live `model_query` (docs/mcp.md) reads the window's document on its UI thread. The analyses that check exact geometry across many bodies or many positions run on the model's worker as a model job instead, as the application's own analyses do: `interference`, `assembly_path`, `contact_check`, `print_overhangs`, `print_thickness`, `print_min_gap`, `draft_analysis`, `point_cloud_deviation`, `min_radius_analysis`, `accessibility_analysis`, `thickness_analysis` and `manufacturing_check` (unless its `check` is `false`) (the bridge's `mcp_query_job` names the job of a checked query, empty for one read inline). So does `sheet_folding` when it looks for a collision (`"collision": true`); a stage alone is read inline. Their result is the same as read inline; quick reads stay inline, since a job stops the background evaluation while it runs.

In a job the query stops on the job's cancel and is rejected as cancelled:

- `assembly_path`: between probes, and inside a probe's overlap boolean; for tests the job's delay makes each probe that much longer.
