# The same design, the same STEP file

`export` to a STEP file (and every STEP file MitCad writes: the Drawing Pack's, a component tree's) writes the same design to the same DATA section every time; only the HEADER's time of writing differs. The assembly's occurrences (`NEXT_ASSEMBLY_USAGE_OCCURRENCE`) are numbered 1, 2, … in each file, in the file's order. A program that names an unnamed instance by its occurrence's number now reads the same names from every export. Their contents, the colours, names, units and structure are unchanged.
