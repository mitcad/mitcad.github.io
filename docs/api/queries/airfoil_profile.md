# `airfoil_profile`

Applies an airfoil designation (NACA 2412, 23012, 63-212) or another family to a profile's inputs, naming the formulas kept or left out; or names what the inputs give; or reads an airfoil file's text into a profile. Nothing changes: the airfoil and wing commands take the answer's profile.

A query of [Airfoils in a sketch › An airfoil's profile values](../topics/airfoils-in-a-sketch.md#an-airfoils-profile-values). Asked as `{"query": "airfoil_profile", …}`.

## Fields

| Field | Type | Unit | Default | Required | Description |
|---|---|---|---|---|---|
| `profile` |  |  |  | no | (optional: the inputs as they are now, `type` and the type's values, as the airfoil commands take them) |
| `family` |  |  |  | no | (optional: a `type` of the table below to change them to, or `file`) |
| `designation` |  |  |  | no | (optional: `NACA 2412` or `2412`, set into them) |
| `replace_formulas` | boolean |  | `false` | no | (default false: the designation's numbers, or with `family` alone the numbers they give now, in place of formulas) |
| `owner` |  |  |  | no | (optional: the feature whose own parameters the inputs name), or `file` alone: the text of [an airfoil file](../topics/airfoils-in-a-sketch.md#an-airfoil-from-a-file) |

The fields as the reference lists them; a blank Required means it does not say.

## Example

```json
{
  "file": "…the file's lines…",
  "query": "airfoil_profile"
}
```

## Result

`profile` (the inputs to send), `texts` (each value as a field shows it, a ratio in percent), `values` (what each gives now, `null` when it cannot be read), `designation` (of exactly these values, `null` for a custom profile), `kept` (the formulas a designation left although they give another value: `field`, `formula`, `value`, `text`, `preset`, `preset_text`), `dropped` (the formulas of values that the answer's family does not have: `field`, `formula`), `file` (of a file's section: `name`, `points`, `deviation`, and for a `file` read now `layout` and `warnings`). A designation that is none, a file that is no airfoil, and no field given, are refused in words

## Refusals and errors

- A designation that is none, a file that is no airfoil, and no field given, are refused in words

## In the reference

```json
{"query": "airfoil_profile", "designation": "2412",
 "profile": {"type": "naca_four_digit", "camber_ratio": "0 %", "camber_position_ratio": "0 %",
             "thickness_ratio": "Thick / 2"}}
{"query": "airfoil_profile", "family": "naca_five_digit",
 "profile": {"type": "naca_four_digit", "camber_ratio": "Bend", "camber_position_ratio": "40 %",
             "thickness_ratio": "Thick / 2"}}
```

## Also described in

- [Airfoils in a sketch](../topics/airfoils-in-a-sketch.md)
- [Airfoils in a sketch › An airfoil's profile values](../topics/airfoils-in-a-sketch.md#an-airfoils-profile-values)
- [Airfoils in a sketch › An airfoil from a file](../topics/airfoils-in-a-sketch.md#an-airfoil-from-a-file)
- [Wing: a solid panel from two airfoils](../topics/wing-a-solid-panel-from-two-airfoils.md)
