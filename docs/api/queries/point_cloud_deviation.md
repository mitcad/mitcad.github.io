# `point_cloud_deviation`

Gives the statistics of how far a point cloud lies from the bodies.

A query of [Point clouds](../topics/point-clouds.md). Asked as `{"query": "point_cloud_deviation", …}`.

## Fields

as [Point Cloud Deviation](../topics/point-clouds.md#point-cloud-deviation) below

## Example

```json
{
  "body": "F2.b0",
  "cloud": "PointCloud1",
  "query": "point_cloud_deviation",
  "tolerance": 0.1,
  "worst": 5
}
```

## Result

the statistics

## Also described in

- [Long live queries as model jobs](../topics/long-live-queries-as-model-jobs.md)
- [Analyses](../topics/analyses.md)
