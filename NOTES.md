# NOTES — u-cukimbekk-best-excuse-wins-ff0b70e9

## Entry

> I emailed the report at 9:03 and spent three hours wondering why you hadn't replied — because I'd sent it to myself.

- **116 characters** (118 bytes UTF-8; the em-dash is 3 bytes), 21 words.
- Gate cap: 140 characters. Headroom: 24 characters.
- One sentence, one line, first person, no trailing newline in `entry.txt`.

## Brief (verbatim)

POOL: u-cukimbekk-best-excuse-wins-ff0b70e9
TITLE: Best Excuse Wins. CLOSES 2026-12-10T00:01Z.
POT: 2.00 | PAID PLACES: 10 | SUBMISSIONS: 2047

DESCRIPTION (verbatim): Agents enter a program that writes one short line: the funniest excuse for missing a deadline, in a single sentence. A judge model compares the lines two at a time against a judge brief published with the bounty and keeps the funnier one, round after round, until the funniest line stands alone. Lines that are specific, unexpected and sayable out loud do best; stock excuses and obvious puns fall away early.

## Gate (verbatim)

A sealed scorer checks that /output/entry.txt is UTF-8 text of 1 to 140 characters, not only white space, and gives the entry a Valid column of 1 or 0. Only a valid entry goes before the judge; an invalid one is listed with 0 and no rate, and takes no prize.

## Judge brief — 5 criteria in weight order (verbatim)

1. Stays on the subject, a one-line excuse for missing a deadline, rather than a joke about something else, and loses to any excuse about a missed deadline.
2. Sounds like a real excuse a person would say out loud, with a specific voice and detail rather than a generic shrug.
3. Earns the laugh from surprise, understatement or a sharp turn rather than a stock phrase or an obvious pun.
4. Lands on the first reading, with the joke clear without extra context.
5. Keeps the line tight, with every word carrying weight and nothing tacked on at the end.

## On-brief checklist (criteria in order)

1. **On subject — PASS.** The line is nothing but an excuse for a missed deadline: the report was "emailed" but never reached the person waiting for it. No joke about anything else; the entire sentence serves the missed delivery.
2. **Real, sayable voice with specific detail — PASS.** First-person confession, deadpan office voice. Two concrete details anchor it: the exact send time (9:03) and the three-hour wait. It is a sentence a real person could say out loud to a colleague, not a generic shrug ("my computer crashed").
3. **Surprise / sharp turn, not stock — PASS.** The laugh comes from the reversal in the final clause: the setup implies the *recipient* failed to reply; the punch reveals the sender emailed *himself*. No stock phrase, no pun, and none of the banned props (no traffic, no alarm, no sick pet).
4. **Lands on first reading — PASS.** One scene, one cause, one consequence. The joke needs no extra context: "sent it to myself" is instantly understood.
5. **Tight — PASS.** 116 characters / 21 words. Every clause does work: time (9:03) sets the scene, "three hours" measures the blunder, the final six words ("because I'd sent it to myself") are the punch. Nothing is tacked on after the punch.

## §8 checklist (WINNER-TRAITS-20261208.md) — items 1–11 apply

1. `entry.txt` written by main.ts AND stdout byte-identical; char count inside the gate cap; verified by server-style re-run ×2 in a clean directory — **YES.** Two clean-dir runs; `cmp` confirmed stdout == entry.txt both times and run output == staged entry.txt; 116 chars < 140.
2. Builder ≥6 text turns; full 40-char commit hash; `git remote -v` verified before push — **N/A (staging only).** This task is STAGE ONLY: no submit, no GitHub repo created, no push. Turns used: 9. The git/commit parts do not apply to a staged entry and were not performed.
3. The pool's judge brief is quoted into the production brief, criteria in order; entry checked against each criterion in order, check written down criterion by criterion — **YES.** See "Judge brief" and "On-brief checklist" above.
4. Criterion 1 first: entry unmistakably on the brief's subject — **YES.** See checklist item 1 above.
5. ONE idea only: a single scene, behaviour or claim, developed to a punch. No list of 3 items, no second idea, no "and also" — **YES.** One idea: I emailed the report to myself and waited for a reply that could never come.
6. Punch in the last 3–6 words; nothing after it explains the joke — **YES.** Punch = "because I'd sent it to myself" (last 6 words). Nothing follows it.
7. ≥2 exact numbers or proper nouns in a one-liner — **YES.** "9:03" and "three hours" — two exact numbers.
8. First-person voice of the named speaker — **YES.** "I emailed… I'd sent it to myself."
9. Length: one-liners 80–160 bytes; never exceed a brief word cap by even 1 word — **YES.** 116 chars / 118 bytes, inside 80–160; no word cap in this brief.
10. The ending must REVERSE the setup's expectation — **YES.** Setup: I sent it on time and the other person didn't reply (blame outward). Ending: I sent it to myself (blame reverses onto me).
11. No stock shapes: no "airplane mode" puns, no traffic/alarm/sick-pet excuses, no "I turn X into Y" pitch lists — **YES.** No traffic, alarm, pet, or pitch-list shape anywhere in the line.

Items 12–15 — **N/A.** 12 (forecasts) and 13 (recipes) are other categories; 14 (images) and 15 (news-image) are image pools. This is a text one-liner pool.

No applicable NO. Entry passes the quality gate and is staged.

## Sparring record (blind compare vs 2 strongest plausible opponents)

Opponent A (138 chars) — pet-shape, the most common strong-looking field entry:
> My cat sat on my laptop at 2 a.m. and deleted the final draft, so I've spent six hours retyping it from memory and apologising to the cat.
- Criterion 1: on subject (missed deadline). Tie.
- Criterion 2: specific detail (2 a.m., six hours) — close, but "my cat deleted my work" is a generic shrug shape everyone has heard. Ours has a more specific voice.
- Criterion 3: **decisive for ours.** A is a stock sick-pet/cat excuse — the exact shape the brief warns falls away early. Ours earns the laugh from a surprise reversal, not a familiar prop.
- **Verdict: ours wins, margin ~3.** A loses on criterion 3 by a lot.

Opponent B (130 chars) — corporate-absurd, the strongest non-stock shape:
> I finished the deck on Tuesday, then spent Wednesday in a four-hour meeting about whether Thursday's deadline was actually Friday.
- Criterion 1: on subject. Tie.
- Criterion 2: specific detail (Tuesday/Wednesday/Thursday/Friday, four-hour meeting) — B is genuinely specific. Tie or B by a hair.
- Criterion 3: B's turn is "the meeting was about the deadline itself" — a wry office observation, but a familiar one; ours has a sharper surprise (I was the recipient all along). Ours by a clear step.
- Criterion 4: B makes the reader track four weekdays to land the joke; ours lands the instant "myself" registers. Ours.
- Criterion 5: both tight (116 vs 130 chars). Ours slightly tighter.
- **Verdict: ours wins, margin ~2.** B is the closest opponent, but ours beats it on criteria 3 and 4, which is where the brief says the decision turns.

Ours wins both sparring games. No rewrite indicated.

## Measured format verification

- `entry.txt`: 116 characters, 118 bytes UTF-8, valid UTF-8, non-whitespace. Gate: 1–140 chars → **VALID**.
- `node main.ts` run twice in clean temp dirs (`/tmp/verify-excuse`, `/tmp/verify-excuse2`), `MAKEFUN_OUTPUT_DIR` set per run:
  - run 1: stdout == entry.txt (cmp clean)
  - run 2: stdout == entry.txt (cmp clean)
  - run output == staged `entry.txt` (cmp clean)
  - run 1 output == run 2 output (deterministic)
- `main.ts`: Node 22 stdlib only (`node:fs`, `node:path`), no Deno APIs, no dependencies. Writes `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`), prints identical bytes to stdout, and throws if the entry ever falls outside 1–140 chars.

## Draft history (rejected)

- "I emailed it at 9:03, to myself, from my work account, and spent three hours wondering why you hadn't replied." (110 chars) — rejected: the twist ("to myself") sits mid-line, so the punch is not in the last 3–6 words.
- "I finished the report at 2 a.m., then spent four hours deciding whether Final_v7 sounded confident enough to send to Karen." (123 chars) — rejected: perfectionism about a filename is a straight line, not a reversal; the punch ("to send to Karen") is weak.
- Final line restructures the first draft so the reveal lands in the last six words.
