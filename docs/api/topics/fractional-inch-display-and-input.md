# Fractional inch display and input

A design keeps how it shows lengths, apart from its length unit (`set_units`, which typed bare numbers are read in): `decimal`, decimals of the unit (the default: designs saved before, and new designs), `fractional_inches` (`122 1/2"`) or `feet_inches` (`10' 2 1/2"`). It is saved with the design (file field `length_display`, left out for decimals; a name a later version wrote that this one does not know opens as decimals with a warning). The display changes only texts: the unit, the stored lengths, the expressions as typed and their values stay as they are.

| Command | Fields | Result |
|---|---|---|
| `set_length_display` | `display`: `decimal`, `fractional_inches` or `feet_inches` | `{"display"}`; undo step `Length Display` (nothing to recompute), none when nothing changes; another name refused (`“eighths” is not a display of lengths: one of decimal, fractional_inches, feet_inches`) |

- **The `document` query's `units`** has the display as `length_display`, beside `length` and `angle`.
- **The application's texts** (sketch dimension values and their tooltips, the dimensions shown outside sketch mode, Measure's lengths and distances): rounded to the nearest 1/64 inch, the fraction in lowest terms and a space before it (`1 5/8"`, `3/4"`, `12"`); with feet from a whole foot up (`2 1/2"`, `1' 0"`, a length that rounds up to a foot carries: 11.999 in is `1' 0"`); a sign in front of a negative length (`-10' 2 1/2"`); zero, and what rounds to it, `0"`. Each text typed back reads as the length shown. Areas, volumes and coordinates stay decimals of the unit.
- They bind as one number does: in an inch design `1 5/8 - 7/8` and `(1 1/2)/2` are 0.75 in. A fraction without the inch mark is a division as before (`5/8`, `1/2 in` is one over two inches), a hyphen subtracts (`1-5/8` is `1 - 5/8`), decimals make no mixed number, and decimal feet and inches (`3' 6.5"`) read as before. Only right after a foot mark, with no space before it, a hyphen joins the inches with the inch mark that follow, as `.f3d` designs write feet and inches and store their values: `0'- 3/4"` is 0.75 in, `10'-2 1/2"` 122.5 in, `3'-6"` 42 in; `3' - 6"` and `3'-6` subtract. A parameter keeps its expression as typed and recalculates from it.
- An exported script sets it with `set_length_display` after `set_units`.

The dialog: app/COMMANDS.md.
