# Joins that touch only another component's body

A feature changes only the bodies of its own component: a Join (an extrusion's, a revolution's, any feature whose `operation` is `join`) with `participants` empty works on all of its component's own bodies, and a body of another component listed there fails as before (`body F9.b0 (from Extrude1) belongs to Bracket; a feature works on the bodies of its own component …`). Joining into a component placed inside the feature's is not supported: the body belongs to that component's definition, which every occurrence of it shows.

When the tool touches none of its participants (or the component has no bodies of its own) but touches a body of a component placed inside the feature's, through any occurrence on any depth, the error names it:

```text
the extrusion does not touch any participant body of Brace; it touches body F9.b0
(from Extrude1) in Bracket:1, a body of another component, and a feature of Brace
joins only Brace's own bodies: choose New Body, or activate Bracket and add the
feature there
```

(`there is no body of Brace to join; …` for a component without bodies; at most three bodies are named, then `N more`). Without such a body the error stays `the extrusion does not touch any participant body`. The application's panel shows the message (app/COMMANDS.md, *Extrude in a turned occurrence*).

The `sketch` query's `frame` is in the sketch's component's coordinates (as the bodies of the component are); a client that draws a direction from it in the design moves it by the `world` placement of the occurrence it shows the sketch at (the `components` query).
