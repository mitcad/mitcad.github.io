# Split for the print bed

`split_for_bed` cuts a body larger than the printer's bed into pieces with connectors (`connector`: `pins`, `dovetail` or `none`): see split-for-bed.md. The body is laid on the bed by its print orientation first ([A body's print orientation](../topics/a-bodys-print-orientation.md)); its pieces and pins take it as a direction, so the plates and the 3D print export lay them the same way. A body without one splits as it lies in the design (−Z down).
