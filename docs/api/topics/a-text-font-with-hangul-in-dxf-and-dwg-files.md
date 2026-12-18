# A text font with Hangul in DXF and DWG files

The files now name a font by the text's script (Korean when a text has Hangul, else Japanese when it has kana, else Chinese when it has other full-width characters):

| Text with | Style | Font file |
|---|---|---|
| Hangul | `Korean` | `malgun.ttf` (Malgun Gothic) |
| kana, no Hangul | `Japanese` | `msgothic.ttc` (MS Gothic) |
| other full-width characters only (ideographs, CJK punctuation, full-width forms) | `Chinese` | `simsun.ttc` (SimSun) |
| none of these | `Standard` | `txt` |

The STYLE table lists `Standard` and then only the styles the drawing's texts use; a TEXT in another style than `Standard` carries its name in group 7. A drawing of Latin texts is written byte for byte as before. The DWG writer lists the same styles (handles after the layers', before the entities') and points each TEXT to its style; a text of several lines keeps its style on every line. R12 DXF names the same fonts.

The user guide: "Text fonts in DXF and DWG files", and its section "KS drawings and Korean text" names the font (in `user-guide.ko.md` too).
