# Third-party instruments — licence register

Status legend:

- 🟢 **Full** — items, response options and scoring may be embedded, with the
  holder's citation and a link to the official source.
- 🟡 **Card + link** — free, but with a condition TheraGuide does not meet yet
  (e.g. no use in public apps, safety-critical, clinical setting only). The app
  shows a card and links to the official form. Items are **not** embedded.
- 🔴 **Card only** — commercial or permission-only. The app shows: name, what
  it measures, score interpretation **in our own words**, reference and the
  publisher's link. **No items, no response options, no scoring-manual text,
  no norm tables.** Never reworded, shortened, translated or "mixed".

Card formats: [`INSTRUMENT-CARDS.md`](INSTRUMENT-CARDS.md).
Every status is re-checked at the official source before each public release;
record the date. "Public domain" is not the whole answer: the holder's **terms
of use** (e.g. "not in public apps") must be checked too.

| Instrument | Measures | Holder / terms (as found at source) | Status | In TheraGuide | Checked |
|---|---|---|---|---|---|
| **PHQ-9** | Depression severity | Printed on the form: "No permission required to reproduce, translate, display or distribute, 1999." Pfizer announced free access without copyright restriction (2010). Cite Kroenke, Spitzer & Williams (2001). | 🟢 | Full items + scoring; official translations only | 2026-12-11 |
| **GAD-7** | Generalised anxiety severity | Same statement as PHQ-9. Cite Spitzer et al. (2006). | 🟢 | Full items + scoring; official translations only | 2026-12-11 |
| **PCL-5** | PTSD symptoms (DSM-5) | US VA National Center for PTSD: "in the public domain and not copyrighted"; intended for qualified health professionals and researchers; interpretation should be made by a clinician. Cite Weathers et al. (2013). | 🟢 (was 🟡) | Full items + scoring, with the "interpretation by a clinician" note | 2026-12-11 |
| **WHO-5** | Well-being | WHO, CC BY-NC-SA 3.0 IGO: non-commercial only, cite WHO (2024), no WHO logo, no suggestion of WHO endorsement; own translations must carry WHO's translation disclaimer. | 🟢 non-commercial build only | Full items + scoring, WHO citation and licence line | 2026-12-11 |
| **DASS-21** | Depression, anxiety, stress | UNSW DASS FAQ: public domain, no permission needed, may not be sold. **But FAQ 21: may not be administered on a website or app intended for or open to members of the public**; allowed only for a defined group with results going to the clinician. | 🟡 (was 🟢) | Card + scoring explained in own words + link to the official download for paper use. Not embedded while the app is open by link. | 2026-12-11 |
| **C-SSRS** (Columbia Protocol) | Suicide risk screening | Columbia: no special permission needed to use the tools in community and healthcare settings, including embedding in health records; free training. The official page says nothing about apps. Research and industry use is licensed separately. | 🟡 (safety-critical) | Card + link to official tools and training + "follow your local safety procedure" | 2026-12-11 |
| **BDI-II** | Depression severity | © Pearson, all rights reserved; purchase requires qualification level B. | 🔴 | Card only | 2026-12-11 |
| **BAI, BHS** (Beck scales) | Anxiety; hopelessness | Sold by Pearson (commercial). Terms not yet read at source. | 🔴 | Card only | to confirm |
| **Y-BOCS** | OCD severity | © Wayne K. Goodman and colleagues, 1986; distribution not permitted without specific authorization (as quoted in CamCOPS documentation). Holder's own terms not yet read. | 🔴 | Card only | to confirm at holder |
| Hebrew / Russian translations | — | Allowed only where the holder publishes or permits the translation. | per instrument | Official translation or none | — |

## Changes on 2026-12-11

- **DASS-21 🟢 → 🟡.** The DASS FAQ says it may not be administered on a
  website or app open to the public. TheraGuide installs from a public link, so
  the items are not embedded.
- **PCL-5 🟡 → 🟢.** Public-domain status confirmed on the VA National Center
  for PTSD page.

## Sources checked

- PHQ-9 / GAD-7: statement printed on the forms (copy published by North
  Dakota HHS, hhs.nd.gov); Pfizer announcement of 23 Jul 2010
  (news-medical.net), naming phqscreeners.com as the official site.
  phqscreeners.com itself was not read on this date.
- PCL-5: https://www.ptsd.va.gov/professional/assessment/adult-sr/ptsd-checklist.asp
- WHO-5: WHO form WHO/UCN/MSD/MHE/2024.01 (cdn.who.int), licence statement on the form.
- DASS: https://www2.psy.unsw.edu.au/Dass/DASSFAQ.htm (FAQ 3, 21, 22, 25)
- C-SSRS: https://cssrs.columbia.edu/the-columbia-scale-c-ssrs/cssrs-for-communities-and-healthcare/
- BDI-II: Pearson Assessments product page (pearsonassessments.com).
- Y-BOCS: CamCOPS documentation (camcops.readthedocs.io), a secondary source.

*Not legal advice. Licences change — re-verify before every public release.*
