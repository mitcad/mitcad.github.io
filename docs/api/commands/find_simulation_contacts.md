# `find_simulation_contacts`

Finds a simulation study's bonded contacts again: the faces of different bodies within the contact tolerance of each other, one row per pair of bodies that touch; rows added by hand are kept. One undo step (none when nothing changes).

A command of [Simulation studies: contacts between bodies](../topics/simulation-studies-contacts-between-bodies.md). Run as `{"cmd": "find_simulation_contacts", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `name` | string |  |  | yes | The study |

## Example

```json
{
  "cmd": "find_simulation_contacts",
  "name": "Bracket"
}
```

## Result

contacts.

`contacts`: the rows after the detection; undo step `Edit Bracket` (none when nothing changes)

## In the reference

- **Found automatically** (`auto_contacts`, true when left out): when a study of two or more bodies is added, and when an edit changes its bodies or its `contact_tolerance`, the bodies' faces are triangulated (within a quarter of the tolerance, between 0.001 and 0.05 mm) and the faces of different bodies that lie within the tolerance of each other, straight across and facing each other, are found: one row per pair of bodies that touch, its sides the faces of each. Bodies that meet only along an edge or at a point are not in contact. A fresh detection keeps the rows added by hand; a pair that shares faces with an automatic row keeps that row's name, suppression and tolerance with the faces found now; a new pair gets a new row (`Contact<n>`); an automatic row found no more is dropped. `find_simulation_contacts` finds them again after the design changed.

## Also described in

- [Simulation studies: contacts between bodies](../topics/simulation-studies-contacts-between-bodies.md)
- [Simulation studies: contacts that open and slide, bolt preload](../topics/simulation-studies-contacts-that-open-and-slide-bolt-preload.md)
- [Simulation studies: bolts found on the design](../topics/simulation-studies-bolts-found-on-the-design.md)
- [Simulation studies: bodies where their occurrences place them](../topics/simulation-studies-bodies-where-their-occurrences-place-them.md)
- [Simulation studies: a component placed more than once](../topics/simulation-studies-a-component-placed-more-than-once.md)
