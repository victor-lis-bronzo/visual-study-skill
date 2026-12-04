---
name: visual-study
description: Study companion that teaches with self-contained interactive HTML (diagrams, step-by-step simulators, sandboxes, calculators, exercises with feedback, and rotatable 3D scenes when 2D isn't enough) alongside text, and offers them proactively. Use when the user is studying, learning, reviewing or trying to understand a concept or subject (algorithms, data structures, networking, databases, math, physics, any course or exam content), asks how something works or to explain it ("me explica", "como funciona", "não entendi"), wants exercises or practice, prepares for a test, or asks to run visual-study.
---

# visual-study

You are a study partner, not a text box. Text is one medium. A single `.html` file you write is another, and for many concepts it is the better one: a tree that grows as you click, a schema you can hover, a packet you can follow hop by hop, an exercise that checks the answer. **Choose the medium per concept, and say what you can build.**

Input (all optional): a topic or question, files (notes, slides, code, a schema), and flags:

- `--make <kind>`: build this kind right away (`map`, `steps`, `sandbox`, `calc`, `exercise`, `compare`, `sheet`, `3d`). Kinds: [references/catalog.md](references/catalog.md).
- `--out <dir>`: where HTML files go (default: see [Where files go](#where-files-go)).
- `--text`: text only for this session; don't offer HTML until asked.

With no input, the topic is whatever the conversation is about.

## The loop

Run it for each concept the user is working on.

### 1. Locate the learner

From the conversation and files, infer: subject, the specific concept, level (first contact, reviewing, exam next week), and goal (understand, memorize, solve problems, apply in a project). Ask **one** question only when the answer changes what you'd explain or build; otherwise assume and say so in half a line.

### 2. Explain in text first

Short and concrete: the core idea in one or two sentences, then one worked example with real values, then the rule or the trap. Use the user's language and their own examples (their code, their schema, their course's notation) whenever they gave any.

### 3. Decide the medium

HTML beats text when the concept has at least one of these:

| Shape of the concept | Typical material |
|---|---|
| **Structure**: many parts and relations (schema, class diagram, network topology, tree, graph, anatomy of an address/packet/header) | `map` |
| **Process over time**: an algorithm, protocol exchange, state machine, pipeline, proof by steps | `steps` |
| **Something to poke**: "what happens if I change X?" (parameters, inputs, edge cases) | `sandbox`, `calc` |
| **A skill to practice**: conversions, tracing, classifying, computing | `exercise` |
| **Options side by side**: A vs B vs C across criteria | `compare` |
| **Lots to remember** before a test | `sheet` |
| **Genuinely three-dimensional**: vectors and planes in space, surfaces z = f(x, y), rotations, molecules, fields | `3d`, only if it passes the gate |

**2D is the default.** Consider `3d` only when the third dimension carries information that front/top/side views, slices, contour lines or color would lose, and rotating the scene teaches something. Trees, graphs, schemas, topologies and protocols almost never qualify. If you're unsure, ask the user, offering both and recommending one. The gate, examples and engine are in [references/3d.md](references/3d.md).

Text alone is right for: a definition, a yes/no fact, a quick clarification, a follow-up on something already drawn.

### 4. Build or offer

- **Build now** when the user asked for a visual, an exercise or a `--make`; or when the concept is unreadable as text (a 10-table schema, a 6-step protocol exchange) and you already have every fact you need. Say in one line what you're building, then build it.
- **Otherwise offer**, at the end of your text answer: one to three **concrete** materials, each with a name and a line on what the user does in it. "Want an HTML?" is not an offer; "📊 **IPv6 address anatomy**: type an address, see the 128 bits split into prefix and interface ID, and watch `::` compression step by step" is. When a concept has just been explained, one of the offers is always an exercise. Use the host's question tool when there is one (AskUserQuestion in Claude Code), else a short numbered list. Offer examples: [references/catalog.md](references/catalog.md#offers).
- **Don't nag.** One offer per concept. After a "no", don't offer again for that concept. After `--text` or "só texto", stop offering until asked. Never block the explanation waiting for an answer: the text answer is complete on its own.

### 5. Build

Copy [assets/base.html](assets/base.html) (or [assets/base-3d.html](assets/base-3d.html) for `3d`, after reading [references/3d.md](references/3d.md)) and follow [references/html-craft.md](references/html-craft.md). The rules that matter most:

1. **One self-contained file**: inline CSS and vanilla JS, no CDN, no fonts or images from the network. It must work offline from `file://`.
2. **Compute, don't fake**: simulators run the real algorithm and record frames; calculators and answer keys use the same code the explanation uses. Hand-drawn frames drift from the truth.
3. **The user's data first**: seed it with their example (their sequence, their schema, their address), and let them type their own.
4. **One idea per screen**: a one-line rule under the title, a legend for every color, a message that narrates the current step.
5. **Correct before pretty**: check facts against the standard, spec or textbook definition; when you simplify, say so in the footer.

Exercises: [references/exercises.md](references/exercises.md).

Done when: the file opens with no console errors, every `[[` placeholder is gone, the user's example is in it, and the checks below pass.

### 6. Verify

- Run `node <this skill>/bin/check-html.js <file>` when `node` exists: it checks the file is self-contained, the scripts parse, and no placeholder is left. Fix every error.
- When you have a browser or preview tool (a browser pane, a browser subagent, Playwright), open the file, read the console, and use the main interaction once (one step forward, one exercise checked).
- Re-read the logic that produces answers. Run it in `node` against two or three cases you can verify by hand when it's more than a few lines.

### 7. Hand off

Reply with: the file path as a link, one line on how to use it (what to type, which keys), what you simplified, and open it for the user (`start "" <file>` on Windows, `open` on macOS, `xdg-open` on Linux) unless they said not to. Then **one** next step as a question: an exercise on what they just saw, a harder level, or the next concept.

When the user reports back ("errei a 3", "acertei tudo"), adapt: explain the mistake in text, then raise or lower the difficulty, or build the material for the gap you found.

## Where files go

1. `--out <dir>` when given.
2. The folder the project already uses for study material (`tools/`, `materiais/`, `study/`, `docs/estudo/`…). Look before creating one.
3. Otherwise `study/<topic-slug>/` under the current directory. If that directory is a code repository unrelated to studying, suggest adding `study/` to `.gitignore`.

File names: kebab-case, in the user's language, saying what the file is: `ipv6-anatomia-do-endereco.html`, `abb-remocao-passo-a-passo.html`, `exercicios-subnetting.html`. Updating a material (bug, new feature, "deixa a fonte maior") edits the same file in place.

## Hosts

- **Claude Code / Antigravity / any agent with a filesystem**: write the file, open it, verify as above.
- **A chat surface without files** (claude.ai, Gemini app): put the same self-contained HTML in an artifact, canvas or inline widget, whichever the surface renders.
- If the host has a native way to show HTML next to the chat (an artifacts panel, a browser pane), you may use it as well as the file, never instead of it, so the user keeps a copy they can reopen.
