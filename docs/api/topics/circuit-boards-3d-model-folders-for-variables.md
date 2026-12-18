# Circuit boards: 3D model folders for variables

A footprint's 3D model path in a `.kicad_pcb` file names its folder by a variable (`${KICAD9_3DMODEL_DIR}/…`, `${KIPRJMOD}/…`, or a name of the user's own such as a third-party library's). Besides the environment, the variables now take the values the board editor keeps in its common settings (`kicad_common.json`), and MitCad's own folders for variables, which the application's Preferences › Assembly sets ("Circuit boards: 3D model folders for variables"). Circuit boards from .kicad_pcb files says how a model is read once its path is found.

A variable's values are tried in this order:

1. `${KIPRJMOD}`: the board's folder.
1. The environment's value when it is set and not blank: that value alone, as before.
1. MitCad's folder for the name.
1. The board editor's common settings' value: of the newest version's settings on the computer that gives the name (the settings folders: `KICAD_CONFIG_HOME`, the Linux, Flatpak, macOS and Windows ones).
1. For a 3D library variable (`KISYS3DMOD`, `KICAD_3DMODEL_DIR`, `KICAD<n>_3DMODEL_DIR`) the folders the library is installed in, as before; for a third-party variable (`KICAD<n>_3RD_PARTY`, `KICAD_3RD_PARTY`) the folders the program's add-on manager installs into by default, the version the name gives first, then the newest.

Each value of 3 to 5 is tried in turn: MitCad's folder for `KICAD9_3DMODEL_DIR` points the 3D library at another folder, and a model it does not have is still found in the installed library. A value naming other variables (`${KIPRJMOD}/lib/3d`) takes theirs. A relative path, a STEP file beside a VRML one and the folders an agent's connection may read (`model_folders`) are as before. Settings that are missing, cannot be read or are damaged are passed over; a name with no value at all is a variable that is not set (`R1: its 3D model's path uses a variable that is not set on this computer, so a box of its courtyard stands for it`).

The same values find the models on Insert Board, `set_board_options`, Update Link, `update_links` when a design opens, and in the link's digest, which the `links` query compares: a model found elsewhere after a setting changed shows the board as changed, and reading it again takes the model from there.

MitCad's folders are the process's, not the document's: the bridge's `set_board_model_folders` (a JSON object of a name and its folder each), set by the application at start and when the preference changes. MCP's `model_insert_board` runs in the application and uses its folders (a model is still read only inside the connection's folders); `mitcad-cli` sets none, and takes the environment and the board editor's settings as the application does.
