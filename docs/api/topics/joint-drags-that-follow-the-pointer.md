# Joint drags that follow the pointer

`joint_drag` and `drag_occurrence` take the pointer's ray instead of a `target` point: `ray` {`origin`, `direction`}, in the dragged occurrence's parent component's coordinates (as `point`), `direction` any length but not zero. One of `target` and `ray` is given (`give target or ray, not both`; a ray without a direction or with a number that is not finite is refused: `the ray must be finite and have a direction`).

```json
{"query": "joint_drag", "occurrence": "Component2:1", "point": [100, 75, 40],
 "ray": {"origin": [400, -200, 380], "direction": [-0.577, 0.577, -0.577]}}
```

- The grabbed point goes where the joints let it lie nearest the ray, so that it stays under the pointer where they let it: a planar joint takes it to where the ray crosses the plane it moves in (seen at any angle); a slider to the point of its line nearest the ray; a turn to the angle whose point lies nearest the ray; combinations (a cylindrical joint, a pin-slot, a ball, constraint rows, rigid groups, a part inside a flexible occurrence) to the place they allow nearest the ray. A ray along the plane the point moves in moves it across the ray only, not along it. The answer's `reached` is where the grabbed point went.
- Limits and contact sets stop it as they stop a drag toward a point: with contact sets the way from `from` (the last preview's `reached`) to that place is checked, and the drag stops where the bodies touch. Return on Release, the undo step and the refusals are those of a drag toward a point.
- A `target` point (scripts, MCP) drags as before: the grabbed point pulled toward it as near as the joints let it. A point on the plane through the grabbed point that faces the viewer is under the pointer only when the joint's motion lies in that plane; the ray is under the pointer wherever the joints let the point go.
- The view's component drag passes the ray at each mouse move and at the release; a free Assembly Pose drag still moves by the pointer's motion on the plane facing the viewer.
