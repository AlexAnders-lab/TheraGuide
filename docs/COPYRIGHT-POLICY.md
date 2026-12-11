# Copyright & content policy

TheraGuide is built so that **nothing protected by someone else's copyright is
copied, translated or "adapted" into it**. Every piece of content passes the
check below before it is merged.

> ⚠️ **Important: "adaptation" is not a loophole.** A reworded, shortened,
> translated or re-ordered version of a copyrighted questionnaire or book
> passage is a *derivative work* — it still needs the rights holder's
> permission. So for anything uncertain, TheraGuide does **not** adapt the
> protected text. It writes **original material from scratch**, based on ideas
> and methods (which copyright does not protect), and links to the original.
>
> **A disclaimer does not fix this either.** Labels such as "unofficial",
> "personal use only" or "own interpretation" do not make copying or adapting
> a protected scale legal: a public repository or a site opened by link is
> already publication. TheraGuide's disclaimers are about clinical use only.

## What copyright protects — and what it does not

| Not protected (free to describe in our own words) | Protected (never copied or adapted) |
|---|---|
| Therapeutic ideas, principles and methods: cognitive restructuring, behavioural activation, exposure, Socratic questioning, the cognitive model, schema concepts | The exact text of books, manuals, handouts and worksheets |
| General structure of evidence-based treatment (e.g. "psychoeducation → monitoring → intervention → relapse prevention") | Item wording, response options and layout of commercial scales |
| Facts and research findings, including published severity ranges (with citation) | Scoring-manual text, norm tables, interpretation text copied or paraphrased from a manual |
| Names of instruments, references and where to obtain them | Translations of protected instruments |

## Traffic-light check for every item

### 🟢 Green — may be included
1. **Original TheraGuide content**: written from scratch by the project, with
   references to sources ("further reading"), no copied sentences, no
   chapter-by-chapter paraphrase of a single book.
2. **Instruments whose holders explicitly allow free reproduction**, verified
   at an official source and recorded with date in
   `THIRD_PARTY_INSTRUMENTS.md` (e.g. PHQ-9, GAD-7, PCL-5, WHO-5 for the
   non-commercial build). The holder's **terms of use** must allow use in an
   app open by public link, not only copying. Embedded in full, with citation.

### 🟡 Yellow — link or conditional use only
Free to use **under conditions** TheraGuide does not meet yet (e.g. no use in
public apps, clinical setting only, training required, safety-critical, unclear
translation rights), e.g. DASS-21 and C-SSRS. **Not embedded**: the app shows a
card with name, purpose, score interpretation in our own words, reference and
the official link. Embedding later only after the condition is documented as met.

### 🔴 Red — never included, never adapted
Commercial or permission-only instruments (e.g. BDI-II, BAI, BHS, Y-BOCS) and
copyrighted books/manuals/worksheets. The app shows **only**: name, what it
measures, how scores are interpreted **in our own words**, reference, and the
publisher's link to obtain a licensed copy. No items, no response options, no
manual text, no norm tables. Card format and rules for "own words":
[`INSTRUMENT-CARDS.md`](INSTRUMENT-CARDS.md).

## Original tools instead of adaptations

Where a clinician needs a form and the "classic" one is protected, TheraGuide
offers an **original form** designed from the general method, e.g.:

- thought record (situation → automatic thought → emotion → evidence →
  balanced thought) — a generic CBT method, our own layout and wording;
- activity/mood monitoring, exposure hierarchy, problem list, safety-behaviour
  log, behavioural experiment plan.

Rules for original forms:
- labelled **"TheraGuide original — не валидировано / not a validated instrument"**;
- carry the clinical disclaimer (below);
- **no cut-offs, norms or diagnostic interpretation**;
- must not imitate the item order or wording of a protected scale.

## Clinical disclaimer

Every measure card, protocol card, the app's start screen and the README carry:

> Не заменяет клиническую оценку. Не является медицинской рекомендацией.
> Not a substitute for clinical assessment. Not medical advice.

Risk-related cards also carry the safety line from `INSTRUMENT-CARDS.md`.

## Books and literature

- Books (e.g. J. Beck, Leahy, Young) are **cited as sources**, never quoted
  beyond a short, attributed phrase when wording matters.
- Content is synthesised from several sources and clinical practice, not
  summarised from one book in its structure.
- Each card lists references so readers can go to the original.

## Translations (Hebrew / Russian)

A translation of a protected instrument is itself protected. For free
instruments we use **only official translations** published by the rights
holder (or our own translation where the licence explicitly allows it, marked
"unofficial, not validated").

## Review before merge

- [ ] Source of every non-original text recorded
- [ ] Instrument status checked in `THIRD_PARTY_INSTRUMENTS.md` (date + link)
- [ ] No copied sentences from books (spot-check against the cited source)
- [ ] Original forms labelled "не валидировано / not validated", no cut-offs
- [ ] 🔴 cards contain no items, response options or manual text
- [ ] Clinical disclaimer present on every card
- [ ] Independent review (second AI or human) — 🟢/🟡/🔴 verdict

*This policy reduces risk; it is not legal advice. Before public launch the
instrument list should be reviewed by a lawyer familiar with Israeli copyright
law (חוק זכות יוצרים, התשס"ח-2007).*
