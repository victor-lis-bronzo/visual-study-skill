# Catalog of materials

Each kind below is a starting shape, not a template to fill blindly. Mix them: most good materials are a `map` or `steps` with a **Praticar** tab (`exercise`) next to it, which is what [../assets/base.html](../assets/base.html) sets up.

## map: structure you can explore

**When**: many parts and the relations between them. Database schema, class diagram, network topology, OSI/TCP-IP layers, a packet or header layout, an address split into fields, a tree or graph, a system's components.

**Shape**: boxes or nodes laid out on an SVG or an absolutely positioned canvas; edges between them; hover or click to highlight one part and everything it touches (dim the rest); a legend for every color, line style and badge; a short note on each part.

**Must have**: the real names (table names, field names, header fields with their bit widths); a way to focus on one part; the cardinality or direction of every relation shown, not implied.

Examples:
- Prisma schema of a project: one card per model (fields, PK/FK/UQ badges, optional `?`), edges colored by `onDelete`, ● on the many side and ◆ on the one side, hover a table to highlight its relations, enums listed below.
- IPv6 header: the 40 bytes as a 32-bit-wide grid, click a field to see its size, purpose and an example value.
- A network: hosts, switches, routers with interface addresses; click a host to see its routing table.

## steps: a process you walk through

**When**: something happens in order. Sorting and search algorithms, tree/graph operations (insert, remove, rotate, BFS/DFS, Dijkstra), recursion and the call stack, a protocol exchange (TCP handshake, DHCP, NDP, TLS, DNS resolution), a state machine, a compiler or CPU pipeline, a proof.

**Shape**: an input field seeded with the user's example; `simulate(input)` runs the real algorithm and returns frames; ⏮ ← → buttons and arrow keys; the current element highlighted (amber = now, green = done, gray = untouched); a message that narrates **why** this step happens ("12 < 15, então vai para a esquerda"); "Passo 3 / 11".

**Must have**: frames produced by code, never typed by hand; a narration on every frame; the final frame states the result and how to check it (e.g. "in-order: 4, 8, 10, 12 … sorted, as in any BST").

For a protocol exchange, use a sequence diagram: one vertical lane per participant, one arrow per message, the message's key fields on the arrow, and the step narration below.

Examples:
- BST insertion step by step: type `15, 8, 20, 4, 12, 25, 10`, watch each key walk down comparing at every node.
- BST removal: the three cases (leaf, one child, two children → in-order successor) each in its own preset.
- IPv6 SLAAC: router solicitation → router advertisement → address built from prefix + interface ID → DAD with a neighbor solicitation.

## sandbox: free play

**When**: the user learns by building or breaking things. Draw a tree and see its properties, add/remove edges and watch a graph algorithm re-run, edit a regex and see matches, change array contents and see the heap.

**Shape**: direct manipulation (click to add, drag, type) and live derived facts (height, balance factor, traversals, is-it-a-BST, complexity). Undo/reset. Presets for interesting cases.

**Must have**: the derived facts recomputed on every change; a way to get back to a known state.

Example: a tree drawer: type values or click to add nodes, see height, depth of each node, pre/in/post-order, and whether it is a valid BST, AVL, complete or full.

## calc: a calculator or converter that shows its work

**When**: a computation the user must learn to do by hand. Subnetting (CIDR → mask, network, broadcast, host range), base conversion, IPv6 compression, floating point (IEEE 754), checksum/CRC, Big-O of a loop, a physics formula.

**Shape**: inputs on top; the answer; **then the work**, the intermediate steps laid out as the user would write them on paper, with the bits/digits involved highlighted.

**Must have**: the work shown, not only the result; validation with clear errors; edge cases (/31, /32, `::`, negative zero) handled or explicitly rejected.

## exercise: practice with feedback

**When**: after any explanation, and whenever the user says they have a test or "quero praticar". Usually a tab next to a `map`, `steps` or `calc`.

See [exercises.md](exercises.md) for the rules. Shape in short: generated questions, a "Novo" button, levels, check → specific feedback, two hints, "Ver solução" with the worked steps, a score.

## compare: options side by side

**When**: A vs B vs C. TCP vs UDP, IPv4 vs IPv6, SQL vs NoSQL, sorting algorithms, normal forms.

**Shape**: a table with toggles to show/hide criteria; optionally the same input run through each option side by side (the same array through bubble, insertion and merge sort, with comparison counters).

**Must have**: concrete criteria with values, not adjectives; a "when to pick which" line per option.

## sheet: a one-page review sheet

**When**: before a test, or at the end of a topic. Printable.

**Shape**: dense, sectioned, with small diagrams; `@media print` styles (white background, no buttons, page breaks between sections); a "self-test" section with collapsible answers (`<details>`).

## 3d: a scene you can rotate

**When**: rarely. Only when the concept is truly three-dimensional and passes the gate in [3d.md](3d.md): vectors and planes in space, surfaces z = f(x, y), rotations and 3D transforms, molecular geometry, fields. Most "spatial" ideas (trees, graphs, schemas, networks) are `map`s in 2D.

**Shape**: the inline `Scene3D` canvas from [../assets/base-3d.html](../assets/base-3d.html), with the 3D/Frente/Topo/Lado view buttons; a side panel with parameters (sliders, inputs, presets) and a readout of the computed values; hover for values, click to select.

**Must have**: a readable starting angle; the flat views compared with the 3D view in the narration; every number shown computed by code; a legend for every color.

Examples:
- Cross product: a, b and a × b as arrows, the parallelogram whose area is |a × b|, presets i × j = k and j × i = −k.
- Linear system with 3 unknowns: three translucent planes and their intersection point (or line, or nothing), with the equations editable.
- Gradient descent on z = f(x, y): the surface, the path of the iterates, and the learning rate as a slider.

## Offers

Good offers name the thing and what the user **does** in it. Two or three at most, the exercise always among them once a concept was explained.

> Quer um material para fixar isso?
> 1. 📊 **Anatomia do endereço IPv6**: digite um endereço e veja os 128 bits divididos em prefixo e interface ID, com o tipo do endereço.
> 2. ▶️ **Compressão passo a passo**: do endereço completo até a forma com `::`, um passo por vez.
> 3. ✏️ **Exercícios**: comprimir, expandir e classificar endereços gerados na hora, com dica e correção.

> Esse schema tem 11 tabelas, fica mais fácil ver do que ler. Vou montar um diagrama interativo: passe o mouse numa tabela para destacar as relações dela.

> Quer praticar remoção? Monto um exercício: eu gero uma árvore, você diz como ela fica depois de remover um nó, e eu corrijo mostrando o caso (folha, um filho, dois filhos).

Bad offers: "Quer que eu faça um HTML?", "Posso criar uma visualização interativa.", or five options.
