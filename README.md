# visual-study

> Study with an AI that draws, not only one that types.

`visual-study` is an agent skill for **Claude Code** and **Google Antigravity (`agy`)**. When you're studying something, the agent explains it in text and then **builds or offers a self-contained interactive HTML**: a schema you can hover, a binary tree that grows one comparison at a time, the 128 bits of an IPv6 address split into prefix and interface ID, an exercise that generates new questions and corrects your answer.

The agent picks the medium per concept. A definition stays text. Structure, processes, things you want to poke at, and skills you need to practice get an HTML file you keep, reopen and share.

```
/visual-study como funciona o endereçamento IPv6?
/visual-study --make steps remoção em árvore binária de busca
/visual-study --make map packages/db/prisma/schema.prisma
/visual-study --make exercise subnetting /24 a /30
/visual-study                       # uses whatever you're studying in the conversation
/visual-study-3d produto vetorial e regra da mão direita
```

You don't need the slash command: the skill triggers on its own when you're studying ("me explica", "não entendi", "tenho prova de redes", "quero praticar").

## What a turn looks like

> **You:** tô estudando redes, como funciona um endereço IPv6?
>
> **Agent:** *(short text explanation: 128 bits, 8 groups of 16 bits in hex, prefix + interface ID, the two compression rules, one worked example)*
>
> Quer um material para fixar isso?
> 1. 📊 **Anatomia do endereço IPv6**: digite um endereço e veja os 128 bits divididos em prefixo e interface ID, com o tipo do endereço.
> 2. ▶️ **Compressão passo a passo**: do endereço completo até a forma com `::`, um passo por vez.
> 3. ✏️ **Exercícios**: comprimir, expandir e classificar endereços gerados na hora, com dica e correção.

Pick one (or all) and you get `study/ipv6/ipv6-anatomia-do-endereco.html`, opened in your browser. The result for this exact conversation is in [`examples/ipv6-anatomia-do-endereco.html`](examples/ipv6-anatomia-do-endereco.html); download it and open it.

## What it builds

| Kind | For | Example |
|---|---|---|
| `map` | structure: schemas, topologies, headers, trees | a Prisma schema with relations colored by `onDelete`, hover to highlight |
| `steps` | processes: algorithms, protocols, state machines | BST insertion, one comparison per step, with narration |
| `sandbox` | free play with live derived facts | draw a tree, see height, traversals, "is it a valid BST?" |
| `calc` | a computation shown with its work | subnetting, base conversion, IPv6 compression |
| `exercise` | practice: generated, corrected, with hints | "remove 15 from this tree", "compress this address" |
| `compare` | A vs B vs C on concrete criteria | TCP vs UDP; three sorts on the same array |
| `sheet` | a printable review page before a test | IPv6 in one page, with self-test answers folded |
| `3d` | concepts that are truly three-dimensional | cross product with the right-hand rule, three planes meeting at a point |

Every file is **one self-contained HTML**: inline CSS and vanilla JS, no CDN, works offline by double-click, light and dark mode. Simulators run the real algorithm and record the steps (nothing is hand-drawn), and exercises use the same code for the answer key.

## 3D, only when it earns it

2D is the default, and for trees, schemas, networks and protocols it is the better choice. The agent considers 3D only when the third dimension carries information that front/top/side views, slices or contour lines would lose, **and** rotating the scene teaches something. Typical cases are vectors and planes in space, surfaces z = f(x, y), rotations, molecules and fields. When it's unsure, it asks, offering both and recommending one.

`/visual-study-3d <topic>` asks for 3D directly. It still checks the gate first and tells you when 2D would show the idea better.

3D scenes use a small engine (about 250 lines) inlined in the file, so they also work offline: drag to rotate, scroll to zoom, Frente/Topo/Lado buttons to compare with the flat views, hover for values, click to select. Example: [`examples/produto-vetorial-3d.html`](examples/produto-vetorial-3d.html).

Real materials made this way: [BST insertion step by step](https://github.com/victor-lis-bronzo/estrutura-de-dados/blob/main/tools/abb-insercao-passo-a-passo.html), [BST removal step by step](https://github.com/victor-lis-bronzo/estrutura-de-dados/blob/main/tools/abb-remocao-passo-a-passo.html), [tree drawer](https://github.com/victor-lis-bronzo/estrutura-de-dados/blob/main/tools/desenhador-de-arvores.html).

## Install

Pick one.

### 1. `npx skills` (Claude Code + Antigravity in one go)

```bash
npx skills add victor-lis-bronzo/visual-study-skill --skill visual-study --skill visual-study-3d -g -a claude-code -a antigravity-cli -y
```

Drop `-g` to install into the current project instead. Add `-a antigravity` for the Antigravity IDE, or `--copy` to copy files rather than symlink.

### 2. Claude Code plugin

```bash
claude plugin marketplace add victor-lis-bronzo/visual-study-skill
claude plugin install visual-study@visual-study-skill
```

Plugin skills are namespaced: invoke as `/visual-study:visual-study` and `/visual-study:visual-study-3d`.

### 3. Antigravity plugin

```bash
git clone https://github.com/victor-lis-bronzo/visual-study-skill
agy plugin install ./visual-study-skill
```

Run `agy plugin list` to see the exact name, then type `/visual-study` in the `agy` TUI or just start studying.

### 4. Install script

```powershell
# Windows (PowerShell)
git clone https://github.com/victor-lis-bronzo/visual-study-skill; cd visual-study-skill
./scripts/install.ps1                    # global, Claude + Antigravity
./scripts/install.ps1 -Claude            # Claude only
./scripts/install.ps1 -Agy               # Antigravity only
./scripts/install.ps1 -Project C:\path\to\repo
./scripts/install.ps1 -Link              # symlink: `git pull` updates the skill
./scripts/install.ps1 -Uninstall
```

```bash
# macOS / Linux / Git Bash
./scripts/install.sh                     # global, Claude + Antigravity
./scripts/install.sh --agy
./scripts/install.sh --project ~/code/my-course
./scripts/install.sh --link
./scripts/install.sh --uninstall
```

### Manual

Copy `skills/visual-study/` and `skills/visual-study-3d/` to:

| Where | Claude Code | Antigravity |
|---|---|---|
| Global | `~/.claude/skills/` | `~/.gemini/config/skills/` |
| Project | `.claude/skills/` | `.agents/skills/` |

`visual-study-3d` is a thin entry point that loads `visual-study`, so install both. Manual, script and `npx skills` installs invoke as plain `/visual-study` and `/visual-study-3d`.

### Optional

`node` lets the agent run `bin/check-html.js` on each file it builds (self-contained? scripts parse? placeholders left?). Without it the skill still works and skips that check.

## Usage

| Input | Example |
|---|---|
| A question | `/visual-study o que é a forma normal de Boyce-Codd?` |
| A file | `/visual-study notas/aula-07-roteamento.md` |
| A kind, built right away | `/visual-study --make steps Dijkstra` |
| 3D, if it's worth it | `/visual-study-3d planos e sistemas lineares 3×3` |
| Text only for now | `/visual-study --text` |
| A different output folder | `/visual-study --out materiais/` |
| Nothing | `/visual-study` after talking about a topic |

Where files go: `--out` if given; else the folder your project already uses for study material (`tools/`, `materiais/`, `study/`…); else `study/<topic>/`. Asking for a change ("deixa os nós maiores", "adiciona o caso de dois filhos") edits the same file.

The agent offers at most once per concept and drops it after a "no". Output language follows the conversation.

## How it works

The skill is a loop per concept (full text in [`skills/visual-study/SKILL.md`](skills/visual-study/SKILL.md)):

1. **Locate the learner**: subject, concept, level, goal.
2. **Explain in text**: core idea, one worked example, the trap.
3. **Decide the medium**: structure, process, something to poke, a skill to practice → HTML; a definition → text.
4. **Build or offer**: build when asked or when text can't carry it; otherwise offer 1–3 concrete materials, an exercise among them.
5. **Build** from [`assets/base.html`](skills/visual-study/assets/base.html) (tokens, dark mode, stepper, exercise engine) or [`assets/base-3d.html`](skills/visual-study/assets/base-3d.html) (inline 3D engine) following [`references/html-craft.md`](skills/visual-study/references/html-craft.md).
6. **Verify**: `check-html.js`, open it, read the console, run the answer logic against hand-checked cases.
7. **Hand off**: link, how to use it, and one next step (usually an exercise).

## Releasing

The version lives in both `plugin.json` (repo root, for agy) and `.claude-plugin/plugin.json` (Claude). Bump both.

## License

MIT
