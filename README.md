# TheraGuide

**Offline CBT reference and clinical toolkit for mental-health professionals.**
Installable on iPhone and Android from a single link. Runs without a server,
stores nothing outside the device and contains no patient data.

> Status: early development. **v0.1.0** is the first app shell: thought map with
> Socratic questions, thought record and downward arrow, Russian interface.
> Content and the other modules are being built in stages. See
> [`CHANGELOG.md`](CHANGELOG.md).

---

## Who it is for

Licensed or supervised mental-health professionals and trainees: CBT therapists,
psychologists, psychiatric nurses, psychiatrists, social workers, counsellors.
TheraGuide supports clinical reasoning. It does **not** diagnose, prescribe or
replace supervision, clinical judgement or emergency procedures.

## What it does

| Module | What you get |
|---|---|
| **Protocols** | Step-by-step outlines of evidence-based CBT approaches by problem area (depression, anxiety disorders, OCD, PTSD, insomnia, etc.): phases, typical session goals, key interventions, common pitfalls |
| **Case formulation** | Guided builders for the cognitive model (Beck), maintenance cycles, longitudinal formulation; hypotheses clearly labelled as hypotheses |
| **Session planning** | Structured session plan: agenda → homework review → interventions linked to the formulation → summary → new homework |
| **Techniques library** | Socratic questioning, cognitive restructuring, behavioural activation, exposure and response prevention, behavioural experiments, problem solving, third-wave and mindfulness-based options |
| **Worksheets & tables** | Original printable/fillable forms generated on the device: thought record, activity monitoring, exposure hierarchy, behavioural experiment plan |
| **Measures** | Only instruments free for public use, in full with scoring and a link to the official source: PHQ-9, GAD-7, PCL-5, WHO-5. Nothing else is included |
| **Ask your own AI** *(optional)* | Builds a ready-made, de-identified prompt from the app's content that you can paste into your own AI assistant — nothing passes through TheraGuide |

Every card separates **evidence level**: guideline / RCT evidence / theory /
clinical practice. Patient-facing materials are kept separate from
clinician notes and written in plain, non-stigmatising language.

## Privacy by design

- **No server, no accounts, no analytics, no tracking.** The app is a static
  web app (PWA) hosted on GitHub Pages; GitHub sees only that the page was
  loaded, as any web host does.
- **No patient records.** There is no "patient file". Forms you fill stay on
  your device, can be cleared with one tap, and warn against entering
  identifying details (names, ID numbers, dates of birth, contacts).
- **No hidden network calls** — checked automatically before each release.
- Feedback is voluntary and contains only what you choose to write.

## Copyright-clean by design

- **Only what is free for public use.** Questionnaires, protocols and
  literature are included only where the holder allows public use (open
  licence, public domain, official free protocols and guidelines), with a link
  to the official source. Everything else is left out entirely: no items, no
  summaries, no cards.
- All clinical text is **original**, written from scratch for TheraGuide from
  general CBT methods and free sources. Copyrighted books and paid manuals are
  not quoted, summarised or reworked, and no disclaimer changes that.
- Own forms and tools are labelled "не валидировано / not validated".
- Material outside this scope stays in the author's **private personal layer**,
  which is never part of this repository or the public site.
- Details: [`docs/COPYRIGHT-POLICY.md`](docs/COPYRIGHT-POLICY.md) ·
  register: [`docs/THIRD_PARTY_INSTRUMENTS.md`](docs/THIRD_PARTY_INSTRUMENTS.md) ·
  card formats: [`docs/INSTRUMENT-CARDS.md`](docs/INSTRUMENT-CARDS.md)

## Install

1. Open the app link on your phone.
2. **iPhone (Safari):** Share □↑ → *Add to Home Screen*.
   **Android (Chrome):** menu ⋮ → *Install app*.
3. After the first launch it works offline.

## Development

Plain static files, no build step: `index.html`, `assets/`, `sw.js`,
`manifest.webmanifest`. Fonts are bundled (SIL OFL 1.1), so the app loads
nothing from other sites.

```sh
python3 -m http.server 8000      # then open http://localhost:8000
node tools/check-no-network.mjs  # no external URLs or network APIs
npm install && npm test          # jsdom smoke test
```

Each change goes in its own pull request with a CHANGELOG entry; releases get a
version tag (`v0.1.0`, …). Risky or heavy features sit behind a switch in
Settings (for example deep 3D, off by default). When the offline cache changes,
the cache name in `sw.js` is bumped with the version.

## Languages

Russian · Hebrew · English (clinical terms given with equivalents in all three).

## Licence

- **Code:** MIT — [`LICENSE`](LICENSE)
- **Original content:** CC BY-NC-SA 4.0 — [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md)
- **Third-party instruments:** their own terms — see the register.

## Disclaimer

> **Не заменяет клиническую оценку. Не является медицинской рекомендацией.**
> **Not a substitute for clinical assessment. Not medical advice.**

TheraGuide is an educational and clinical-support resource for professionals.
It is not a medical device, does not provide diagnosis or treatment
recommendations for individual patients, and is not intended for use by the
public as self-help. In any risk situation (suicide, violence, acute
deterioration) follow your local emergency and safety procedures.

---

## Кратко по-русски

**TheraGuide** — офлайн-справочник и набор инструментов КПТ для специалистов
психического здоровья. Устанавливается на iPhone и Android по ссылке, работает
без сервера, ничего не отправляет и не хранит данных пациентов.

Протоколы по расстройствам, концептуализация, план сессии, техники, генератор
таблиц и рабочих листов.

В публичной версии только то, что свободно для публичного использования:
шкалы PHQ-9, GAD-7, PCL-5 и WHO-5 целиком, с подсчётом и ссылкой на источник,
а также свободные статьи, официальные бесплатные протоколы и руководства.
Всё остальное (защищённые и условно свободные шкалы, книги и платные
руководства, их пересказы и переработки) в публичную версию не входит вообще.
Оно остаётся в личном закрытом слое автора, который не попадает ни в этот
репозиторий, ни на сайт.

Весь текст оригинальный, написан с нуля. Свои инструменты помечены
«не валидировано».

**Не заменяет клиническую оценку. Не является медицинской рекомендацией.**
Не заменяет супервизию и экстренную помощь.
