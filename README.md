# WardWise AU

An offline-ready, mobile-first Australian nursing educational reference and clinical lab trainer covering common and specialty hospital medications, SI blood test interpretation, multi-stage pathology case quizzes, and hospital medical abbreviations.

[**Open Live App**](https://dhii12.github.io/wardwise-au/) · [**View Source**](https://github.com/dhii12/wardwise-au)

## What it does

- **Guided Start-to-Finish Course (`Learn` tab)**: 5 modules / 12 progressive lessons walking systematically through Australian medication charts, APINCH high-alert drugs, Med-Surg & specialty ward pharmacology, SI blood test interpretation, and handover shorthand — complete with comparison tables, interactive checks, and tracked completion.
- **Australian Medications Guide (54 drugs + Quick Add)**: Covers 38 common ward medications and 16 less-common/specialty medications across General Med-Surg, Neuro & Stroke, Spinal & Rehab, Acute/ED/ICU, and Clinic & Mental Health, plus an inline **Quick Add Medication** form so nurses can add their own ward drugs directly into the searchable list.
- **Blood Tests & SI Reference Guide (31 analytes)**: Covers UEC, FBC, LFTs, Coags, Cardiac/Sepsis, CMP/Endocrine, and ABG/VBG using Australian SI units (`mmol/L`, `g/L`, `µmol/L`, `ng/L`). Includes visual normal/critical range bars, interactive **If HIGH** vs **If LOW** care-change tabs explaining bedside nursing actions and escalation triggers, specimen collection pearls, and linked medications.
- **Case-Based Blood Test Quizzes (15 clinical cases · 31 questions + Rapid Drill)**: Presents realistic hospital handover vignettes, observations, charted medications, and SI pathology tables with an optional **Challenge Mode (Hide H/L Flags)** toggle. Guides step-by-step clinical reasoning from result interpretation to medication holds and priority escalation, with full rationales for every choice.
- **Hospital Medical Abbreviations (89 entries + Quick Add & Hard Acronym Quiz)**: Searchable ward glossary across medication orders, charting/observations, diagnoses, pathology/imaging, and **12 highlighted ACSQHC Error-Prone ("Do Not Use")** traps, an inline **Quick Add Term** form, and a hard multiple-choice quiz where every distractor matches the exact initials of the target abbreviation.
- **Global Search & Local Study Hub**: Instant unified search (`Ctrl+K`) across lessons, drugs, brands, labs, cases, and abbreviations; clean pure-white clinical handbook default (with optional Night Shift dark toggle); bookmarks, *Confident / Needs Review* queues, personal ward notes, and JSON export/import backup stored locally on device.

## How it is made

WardWise AU is a single-page React 19 + TypeScript application bundled with Vite 8 and styled with Tailwind CSS v4. All clinical datasets live as strictly typed static TypeScript modules under `src/data/` with cross-referenced IDs linking medications, blood tests, and clinical cases bidirectionally so a nurse can jump from a medication directly to the electrolytes it alters (or from a blood test straight into a matching clinical case).

User state (bookmarks, mastery flags, personal notes, custom ward entries, quiz scores, and Day/Night Shift theme) persists locally in `localStorage` with zero login or backend required, and can be exported/imported as JSON. In production builds, `public/sw.js` caches the app shell and assets so the entire clinical reference and quiz engine remains usable offline on wards with poor mobile reception.

## Run locally

Requires Node.js 22+ and npm.

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite (defaults to `http://localhost:5173/wardwise-au/`).

Other commands:

```bash
npm run lint      # Runs oxlint across src/
npm run build     # Runs tsc -b && vite build -> dist/
npm run preview   # Previews the production dist/ bundle locally
```

### Runtime & network notes

- **Offline capability**: All reference data, quizzes, icons, and scripts are bundled locally and cached by `public/sw.js`.
- **Optional web fonts**: `index.html` loads `Inter` and `JetBrains Mono` from Google Fonts when online, falling back cleanly to system sans-serif and monospace fonts when offline.

## Project structure

```text
wardwise-au/
├── .github/workflows/deploy.yml   # Official Vite GitHub Pages build & deploy workflow
├── public/
│   ├── icon.svg                   # PWA maskable app icon
│   ├── manifest.webmanifest       # Web App Manifest for mobile home-screen install
│   └── sw.js                      # Offline-first Service Worker
├── src/
│   ├── components/
│   │   ├── AbbreviationsView.tsx  # Glossary, ACSQHC error-prone traps & quiz drill
│   │   ├── AppShell.tsx           # Desktop sidebar + mobile bottom tab bar shell
│   │   ├── BloodTestsView.tsx     # SI reference bars, High/Low care changes & links
│   │   ├── GlobalSearchModal.tsx  # Ctrl+K unified search across all datasets
│   │   ├── LabQuizView.tsx        # 15 multi-stage clinical cases + Rapid Lab Drill
│   │   ├── MedicationsView.tsx    # Layered bedside guide, deep dive & flashcards
│   │   ├── StudyControls.tsx      # Bookmark, mastery & personal ward note controls
│   │   └── StudyHubView.tsx       # Review queue, custom notes & JSON backup
│   ├── data/
│   │   ├── abbreviations.ts       # 80 AU hospital & ACSQHC error-prone abbreviations
│   │   ├── labQuizCases.ts        # 15 multi-stage SI pathology reasoning cases
│   │   ├── labs/                  # 31 SI blood tests (core & acute/gas panels)
│   │   └── medications/           # 54 AU medications (Med-Surg & specialty wards)
│   ├── hooks/useStudyState.ts     # Local persistence + JSON export/import
│   ├── types/clinical.ts          # Domain TypeScript interfaces
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Clinical disclaimer & attribution

- **Educational use only**: WardWise AU is an original educational study tool and is **not** a substitute for official clinical decision support or hospital protocols. Always verify medication doses, dilutions, contraindications, and patient-specific management against official Australian clinical references (**eMIMS**, **Australian Medicines Handbook (AMH)**, **Australian Injectable Drugs Handbook (AIDH)**, **Therapeutic Guidelines**) and your local hospital guidelines.
- **Independence**: Content is independently authored for study purposes inspired by Australian nursing workflows and ACSQHC medication safety frameworks (APINCH and national terminology/abbreviation safety recommendations). This project is not affiliated with or endorsed by MIMS Australia, AMH, or ACSQHC, and reproduces no proprietary database text.
