---
name: visual-study-3d
description: Study a concept with a rotatable 3D HTML scene (vectors and planes in space, surfaces, rotations, molecules, fields), after checking that 3D really beats 2D. Runs visual-study with the 3D path first.
disable-model-invocation: true
---

Call the Skill tool for "visual-study". If it isn't found, try "visual-study:visual-study". If neither exists, tell the user to install it (`npx skills add victor-lis-bronzo/visual-study-skill --skill visual-study`) and stop.

Then run its loop for the user's topic (the text after the command, or the conversation), treating the request as `--make 3d`:

1. Read its `references/3d.md` and apply **the gate** honestly. The user asked for 3D, but asking isn't proof that 3D helps.
   - Passes: build it from `assets/base-3d.html`.
   - Fails (a tree, a schema, a protocol, a 1D or 2D function…): say in one or two lines why 2D shows it better, and ask which one they want, recommending 2D. Build whichever they pick.
   - Unsure: ask, offering both with what each one shows.
2. Explain in text as usual, build, verify (including a screenshot when a browser tool exists), and hand off.
