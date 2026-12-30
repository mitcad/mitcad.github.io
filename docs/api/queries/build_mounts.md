# `build_mounts`

Lists the mounted components with how each is mounted (on a profile's side or a flat face, where its holes are made), which operation made it with others and whether its holes are out of date because a later step moved it.

A query of [Mount Component](../topics/mount-component.md). Asked as `{"query": "build_mounts", …}`.

## Fields

none

## Example

```json
{
  "query": "build_mounts"
}
```

## Result

`mounts`: each mounted component with `component`, `name`, `occurrence`, `joint`, `adds`, `features`, `mount`, `out_of_date`, `message`, `hardware`, `set`, `operation`, `operation_kind`, `breaks_spacing`, `setup`, `component_features`, `copied`; `count` ([The mounts listed](../topics/mount-component.md#the-mounts-listed))

## Also described in

- [Mount Component › Mounting](../topics/mount-component.md#mounting)
- [Mount Component › Hole kinds and hardware](../topics/mount-component.md#hole-kinds-and-hardware)
- [Mount Component › Editing and keeping a mount up to date](../topics/mount-component.md#editing-and-keeping-a-mount-up-to-date)
- [Mount Component › A mount dissolved or removed](../topics/mount-component.md#a-mount-dissolved-or-removed)
- [Mount Component › The mounts listed](../topics/mount-component.md#the-mounts-listed)
- [Mount Component › Replacing Build and mounted parts](../topics/mount-component.md#replacing-build-and-mounted-parts)
- [Mount Component: a shaft into a hole](../topics/mount-component-a-shaft-into-a-hole.md)
- [The mounts of one operation](../topics/the-mounts-of-one-operation.md)
- [Mount Component on a flat face › Where it lies](../topics/mount-component-on-a-flat-face.md#where-it-lies)
