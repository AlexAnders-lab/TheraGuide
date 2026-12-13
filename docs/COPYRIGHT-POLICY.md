# Copyright & content policy

TheraGuide is built so that **nothing protected by someone else's copyright is
copied, translated or "adapted" into it**. Every piece of content passes the
check below before it is merged.

> ⚠️ **Important: "adaptation" is not a loophole.** A reworded, shortened,
> translated or re-ordered version of a copyrighted questionnaire or book
> passage is a *derivative work* — it still needs the rights holder's
> permission. So TheraGuide does **not** adapt protected text. It writes
> **original material from scratch**, based on ideas and methods (which
> copyright does not protect), and cites books as sources.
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
| Names of instruments and references to the literature | Translations of protected instruments |

## Public scope: only what is free for public use

Decision of 2026-12-11: the public app and this repository contain **only**
what is confirmed free for public use. Everything else is left out entirely.

### ✅ In the public app
1. **Original TheraGuide content**: written from scratch by the project, with
   references to sources ("further reading"), no copied sentences, no
   chapter-by-chapter paraphrase of a single book.
2. **Instruments whose holders allow free reproduction and use in an app open
   by public link**, verified at an official source and recorded with date in
   [`THIRD_PARTY_INSTRUMENTS.md`](THIRD_PARTY_INSTRUMENTS.md): currently PHQ-9,
   GAD-7, PCL-5 and WHO-5 (non-commercial build). Embedded in full, exactly as
   published, with citation and a link to the official source.

### ⛔ Not in the public app at all
Everything else: instruments with conditions the app does not meet (e.g.
DASS-21, C-SSRS), commercial or permission-only instruments (e.g. BDI-II, BAI,
BHS, Y-BOCS), anything whose status is not confirmed, and copyrighted
literature (see "Literature" below).

For these the public app has **no item, no card, no description, no score
interpretation and no link**. A clinician who wants one obtains the official
version from its holder. The register keeps their names only as a record of
what was checked and excluded.

An instrument can move into the public scope later only after its holder's
terms are confirmed at the official source and recorded with date.

## Private personal layer

Anything outside the public scope, including material from the author's own
Drive "My CBT", is for the author's personal use only and belongs to a
separate **private personal layer**. It:

- is **never** committed to this repository, its branches, issues or pull
  requests, and never published on the public site;
- is never bundled into the public app, not even hidden or behind a switch;
- contains no patient data.

Where the private layer will live (and how it connects to the app, if at all)
is **still open** and will be decided separately.

## Original tools instead of adaptations

Where a clinician needs a form and the "classic" one is not free for public
use, TheraGuide offers an **original form** designed from the general method, e.g.:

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

Risk-related cards also carry the safety line from [`INSTRUMENT-CARDS.md`](INSTRUMENT-CARDS.md).

## Literature: same rule as instruments

Decision of 2026-12-11: books, manuals, treatment protocols and articles follow
the same rule as questionnaires.

**In the public app only:**
- literature that is **free for public use**: open-access articles under an
  open licence, public-domain works, and official free guidelines and
  protocols published by their holders for public use (e.g. national or WHO
  guidelines). Each is used under its own licence and linked to the official
  source;
- **original TheraGuide text**, written from scratch from general CBT methods
  and ideas (which copyright does not protect) and from the free sources
  above.

**Never in the public app or this repository:** copyrighted books and paid
manuals or protocols (e.g. J. Beck, Leahy, schema therapy texts), including
quotes, summaries, chapter outlines, paraphrases, reworkings, translations,
worksheets or tables taken from them. These belong only to the private
personal layer (above). Public cards link only to sources a reader can open
freely.

- Content is synthesised from several free sources and clinical practice, not
  summarised from any one book in its structure.
- Each public card lists its free sources with links.

## Translations (Hebrew / Russian)

A translation of a protected instrument is itself protected. For free
instruments we use **only official translations** published by the rights
holder (or our own translation where the licence explicitly allows it, marked
"unofficial, not validated").

## Review before merge

- [ ] Source of every non-original text recorded
- [ ] Instrument status checked in `THIRD_PARTY_INSTRUMENTS.md` (date + link)
- [ ] Literature: only free sources (open licence, public domain, official free protocols), each linked; nothing summarised or reworked from a copyrighted book
- [ ] Original forms labelled "не валидировано / not validated", no cut-offs
- [ ] Every third-party instrument is in the public scope of the register (no cards for excluded ones)
- [ ] Nothing from the private personal layer or Drive "My CBT" in the diff
- [ ] Clinical disclaimer present on every card
- [ ] Independent review (second AI or human) — 🟢/🟡/🔴 verdict

*This policy reduces risk; it is not legal advice. Before public launch the
instrument list should be reviewed by a lawyer familiar with Israeli copyright
law (חוק זכות יוצרים, התשס"ח-2007).*
