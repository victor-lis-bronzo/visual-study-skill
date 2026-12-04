# Exercises

An exercise is worth building when the answer can be checked by code. When it can't (an essay question, "explain why"), ask it in the chat instead and correct it in text.

## Rules

1. **Generated, not listed.** `make()` returns a new random case each call, so "Novo" never runs out. Keep the numbers small enough to do by hand (BST of 6–9 keys, /24–/30 subnets, 8-bit binary).
2. **Same code as the explanation.** The answer key comes from the function the `steps`/`calc` tab uses. Never type answers by hand.
3. **Aim at the traps.** Bias the generator toward the cases students get wrong: the two-children removal, the tie between zero runs, the /31, the carry in binary addition. Plain random cases are mostly easy.
4. **Levels.** 2–3 levels (`Fácil`, `Médio`, `Difícil`) that change size or which traps appear. Start at the user's level from step 1 of the loop.
5. **Accept every right answer.** Normalize before comparing: case, spaces, separators, equivalent notations (`::1` vs `0:0:0:0:0:0:0:1`, `0.5` vs `1/2`, any valid traversal order the question allows). When the form matters (the question asks for the canonical form), accept the value, then say what makes it non-canonical.
6. **Specific feedback.** A wrong answer gets the reason, not "errado". Detect the common mistakes explicitly (`mistakes: [{test, msg}]` in the skeleton) and explain each one: "você trocou o nó pelo predecessor, mas a convenção aqui é o sucessor em-ordem".
7. **Two hints, then the solution.** Hint 1 recalls the rule; hint 2 points at the first step; "Ver solução" shows the worked steps, ideally by jumping to the `steps` view with this exact input.
8. **Score, no punishment.** Show `acertos / tentativas` and a streak. Don't block "Novo" behind a right answer.

## Answer types

| Question | Input |
|---|---|
| a value (number, address, mask) | text input, normalized |
| one of few options (type of address, which case of removal) | buttons |
| an order (traversal, sort pass) | text `4, 8, 10` or click nodes in order |
| a structure (tree after insert/remove) | click to build, or pick among 3 drawn candidates |
| a location (which bit, which node, which field) | click on the SVG |

## In the chat

When the user wants to be quizzed without a file, ask one question at a time, wait, correct with the reason, and keep a running score in your replies. Offer the HTML version when they want more volume than a chat can hold ("quer 20 desses com correção automática?").
