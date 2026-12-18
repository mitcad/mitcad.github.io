# `cam_setup_work`

Gives the work zero, axes and stock a new or edited CAM setup would have with the fields given, or why those fields would be refused or could not be machined, without changing the design.

A query of [CAM: setups, operations and machines](../topics/cam-setups-operations-and-machines.md). Asked as `{"query": "cam_setup_work", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `setup` |  |  |  |  | (id or name; a new setup when left out) |
| `changes` |  |  |  |  | (the fields of `cam_setup_add` / `cam_setup_edit`) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

The reference has no example of it.

## Result

`work`: the work that setup would have with those fields, as `cam_setups` gives it (`{error}` where a setup kept with them cannot be machined: a bar shorter than the part, no spindle axis), or `{error, refused: true}` with the reason the fields would be refused; the design is unchanged (the setup panel draws its work zero from it and warns with the `error`)

## Refusals and errors

- `work`: the work that setup would have with those fields, as `cam_setups` gives it (`{error}` where a setup kept with them cannot be machined: a bar shorter than the part, no spindle axis), or `{error, refused: true}` with the reason the fields would be refused; the design is unchanged (the setup panel draws its work zero from it and warns with the `error`)
- Gives the work zero, axes and stock a new or edited CAM setup would have with the fields given, or why those fields would be refused or could not be machined, without changing the design.

## Also described in

- [CAM: work zero on a point of the stock's box or of the model's (2026-12-12)](../topics/cam-work-zero-on-a-point-of-the-stocks-box-or-of-the-models-2026-12-12.md)
