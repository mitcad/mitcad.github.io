# A CAM setup's stock material

A setup's **Stock Material** (`stock_material`, null clears it) is the speeds and feeds calculator's work material: `steel_1040`, `steel_4140`, `stainless_304`, `stainless_316`, `aluminium_6061`, `aluminium_7075`, `brass_c360`, `copper_c110`, `plastic`, `softwood`, `hardwood`, `mdf` or `plywood`. The operations' empty speeds take their tool's `cutting_data` row for it, else the tool's `cutting`; left out, the tool's `cutting`.
