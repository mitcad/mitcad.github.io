# `terrain_volume`

Measures the volumes of a point cloud's ground above and below a datum elevation inside a boundary, from every point the cloud keeps collected into a height grid of the given cell, with the area measured. Nothing changes.

A query of [Survey point clouds: large files, boundaries and cleanup](../topics/survey-point-clouds-large-files-boundaries-and-cleanup.md). Asked as `{"query": "terrain_volume", …}`.

## Fields

The reference's text below describes its fields.

## Example

```json
{
  "cell": 500,
  "name": "Survey",
  "profiles": [
    {
      "region": "r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}",
      "sketch": "F4"
    }
  ],
  "query": "terrain_volume"
}
```

## Refusals and errors

- Refused in words: a sketch that is not in the design or no sketch, a profile its sketch no longer has (or a sketch suppressed or after the marker: `the boundary's sketch profile is not found: …`), a profile that `encloses no area seen from above` (on an upright plane), one with a periodic spline (`the boundary's profile has a closed spline, which a boundary does not take: …`).
- The other refusals are the polygon's.

## In the reference

Follow-up of "Survey point clouds" above.

**Bounded memory.** A full or sampled import streams its file; the memory it holds does not grow with the file: Most Points holds the points kept, All Points one chunk and the display sample (at most `display_points`). `insert_point_cloud`'s progress counts the megabytes read of the file's megabytes (a text file's twice) with the monitor's feature `Megabytes read`, so the application's progress shows "Megabytes read (120 of 10240)"; a test's job delay waits at each batch.

**Boundaries of sketch profiles.** `extract_contours` and `terrain_volume` take `"profiles": [{"sketch", "region"}]` (as Extrude's) instead of a `boundary` polygon (`give the boundary as points or as sketch profiles, not both`):

```json
{"query":"terrain_volume","name":"Survey","cell":500,
 "profiles":[{"sketch":"F4","region":"r{c1[c4,c2],c2[c1,c3],c3[c2,c4],c4[c3,c1]}"}]}
```

Each profile's loops go through its sketch's frame and its component's first placement into the design and are seen from above (Z left out), curves followed within a twentieth of the cell. A cell is inside when its middle lies in a profile, inside its outer loop and outside its holes; several profiles add up. Refused in words: a sketch that is not in the design or no sketch, a profile its sketch no longer has (or a sketch suppressed or after the marker: `the boundary's sketch profile is not found: …`), a profile that `encloses no area seen from above` (on an upright plane), one with a periodic spline (`the boundary's profile has a closed spline, which a boundary does not take: …`). The other refusals are the polygon's.

**Files no design needs.** Every copy of a cloud's `data` record (in the design, its undo steps, a job's copy) holds its point data file in the process; while held, the file in the point data folder is open with a shared lock. The application sweeps at its start, after a window's design is replaced or closed and at its end (`sweep_point_data` of the bridge, its recovery folder given), logging `Point data swept: 1 file(s), 3.6 MB removed`. The rest of the process (the CLI, the MCP server) leaves its released files to the application's next sweep, after the grace time.

## Also described in

- [Survey point clouds](../topics/survey-point-clouds.md)
