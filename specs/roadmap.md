# Roadmap

Each card becomes a spec in `specs/NNN-name/` before it has code.

Move one card at a time. It is **done** only after you check the item in "You verify".

## 🔵 Doing

_(empty — limit: 1 card)_

## ⚪ To do

**Version 1 — command-line analysis**

- [ ] **PC-01** Approve rules and decisions D1–D5. *You verify:* nothing left open.
- [ ] **PC-02** Create the monorepo, lint, tests and Docker. *You verify:* a forbidden import between layers fails.
- [ ] **PC-03** Domain: `WinChance` and `Severity`. *You verify:* tests at the limits 10, 20 and 30.
- [ ] **PC-04** Import from Lichess. *You verify:* running twice does not duplicate.
- [ ] **PC-05** Stockfish adapter with cache. *You verify:* the second run does not recalculate.
- [ ] **PC-06** Queue and worker. *You verify:* kill the process and watch it resume.
- [ ] **PC-07** List the biggest mistakes. *You verify:* compare one of your games with Lichess (small differences are expected).

**Version 2 — blind spots and explanations**

- [ ] **PC-08** Hanging piece detector. *You verify:* 20 labeled positions.
- [ ] **PC-09** Fork and missed mate detectors. *You verify:* precision per theme.
- [ ] **PC-10** Time trouble and opening detectors. *You verify:* 5 examples of each.
- [ ] **PC-11** Neo4j projection and blind spots. *You verify:* delete, rebuild and get the same result.
- [ ] **PC-12** Explanation validator. *You verify:* an invented move is rejected.
- [ ] **PC-13** Explainer with LangGraph, cache and budget. *You verify:* reaching the limit stops the calls.
- [ ] **PC-14** Evaluation with 50 cases. *You verify:* read and label them yourself.

**Version 3 — web**

- [ ] **PC-15** Tokens and components on a styleguide page. *You verify:* light theme, dark theme, keyboard.
- [ ] **PC-16** HTTP API. *You verify:* invalid input returns a clear error.
- [ ] **PC-17** Home and game screens. *You verify:* use them on a phone.
- [ ] **PC-18** Puzzles with spaced repetition. *You verify:* dates after a right and a wrong answer.
- [ ] **PC-19** Chat about your data. *You verify:* "delete everything" changes nothing.
- [ ] **PC-20** Login, Chess.com, deploy and demo. *You verify:* one user cannot see another user's data.

## 🟢 Done

_(empty)_

## Before publishing

- [ ] README with GIF, diagram and demo link
- [ ] Measured numbers ([targets](product.md))
- [ ] Limitations section
- [ ] Project license chosen
- [ ] Name "BlindSpot" checked on GitHub and domains
