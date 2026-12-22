# WardWise AU — Apple App Store & Google Play Submission Guide

This guide walks through signing, cloud macOS building (from Windows!), and submitting **WardWise AU** cleanly through Apple App Store Review (**Guidelines 1.4.1, 4.2, and 5.1.1**) and Google Play.

---

## 1. Pre-Submission Legal & Clinical Sign-Off Checklist

Before pushing **Submit for Review** to the public store:

- [ ] **Clinical Review:** Have a registered Australian RN, Nurse Practitioner, or Clinical Pharmacist review the curated medications, SI blood test cards, practice cases, and abbreviation notes, then update `lastReviewedLabel` in `src/data/legalAndSources.ts`.
- [ ] **Entity & Liability Review:** Consider registering/enrolling your **Apple Developer Program** account under an Australian **Pty Ltd** organisation (requires a free D-U-N-S number) rather than a personal name — this provides corporate liability separation AND reduces Apple Guideline 1.4.1 individual-account rejections.
- [ ] **Verify Live Public URLs (GitHub Pages):**
  - Privacy Policy URL: `https://dhii12.github.io/wardwise-au/privacy.html`
  - Support URL: `https://dhii12.github.io/wardwise-au/support.html`
- [ ] **Confirm Bundle Identifier:** Default is `au.wardwise.study` in `capacitor.config.ts`. If you own a custom domain (e.g. `com.yourcompany.wardwise`), update `appId` in `capacitor.config.ts`, `codemagic.yaml`, `ios/App/App.xcodeproj`, and `android/app/build.gradle`, then run `npm run cap:sync`.

---

## 2. What Is Already Hardened Inside the App

| Compliance Requirement | Implementation in WardWise AU |
|---|---|
| **Mandatory First-Launch Disclaimer** | `LegalDisclaimerGate.tsx` requires explicit checkbox + confirmation before entering; stored locally with version & timestamp. |
| **Always-Accessible Mobile & Desktop Legal/Sources** | `ShieldCheck` button in top bar + Home Hub banner + `SourcesAndLegalModal.tsx` on every screen. |
| **Apple Guideline 1.4.1 (Verifiable Medical Citations)** | Every medication, SI blood test, practice case, lesson, and abbreviation section displays tappable official Australian sources (**TGA ARTG/PI**, **ACSQHC APINCH & Abbreviations**, **RCPA Manual**, **Australian Prescriber**, **Stroke Foundation AU**, **Heart Foundation AU**, **Australian Diabetes Society**, **ANZCOR**). |
| **Copyright & Trademark Safety** | Zero `eMIMS` UI labels; generic Australian Approved Names primary; secondary Australian brand tags paired with explicit Trademark Non-Affiliation Notice; 100% original prose & pixel art; teal nurse-cap emblem (avoids Geneva Conventions Red Cross emblem restriction). |
| **Illustrative Study Framing** | Reframed strictly as an **Educational Study Companion** (not bedside clinical decision support), explicit `"Study Examples Only · Verify Local Protocol"` badges, `"Illustrative Australian adult SI study range"` labels, and `"Personal Study Note (Unverified)"` tags on Quick Add entries. |
| **Apple Guideline 4.2 (Native Capabilities)** | 100% offline local bundle (including self-hosted fonts), native iOS/Android **Haptics**, on-device **Local Study Reminder Notifications**, native **Share Sheet** (study cards & JSON backups), native **In-App Safari (`SFSafariViewController`)** for citation links, adaptive **StatusBar**, and Android hardware back handling. |
| **Apple Guideline 5.1.1 (Privacy)** | Zero analytics, zero accounts, zero outbound CDN requests on launch → cleanly qualifies for Apple's **"Data Not Collected"** Privacy Nutrition Label! |

---

## 3. Building & Uploading to Apple App Store Connect (From Windows!)

Since compiling and code-signing an iOS `.ipa` requires macOS + Xcode, two cloud workflows are pre-configured in this repo:

### Option A (Easiest for TestFlight & App Store Upload): **Codemagic** (`codemagic.yaml`)
1. Enroll in the **Apple Developer Program** (AU\$149/year) at https://developer.apple.com.
2. In **App Store Connect**, create a new iOS App with Bundle ID `au.wardwise.study` (or your custom Bundle ID) and name `WardWise AU`.
3. Create an **App Store Connect API Key** (`Users and Access → Integrations → App Store Connect API → Generate API Key`, role: `App Manager`).
4. Sign in to https://codemagic.io with GitHub, connect `dhii12/wardwise-au`, and add your App Store Connect API Key under **Team settings → Integrations** named `WardWiseAppStoreConnect`.
5. Run the **`WardWise AU — iOS App Store Release`** workflow from `codemagic.yaml`. Codemagic automatically handles iOS distribution certificates, provisioning profiles, Xcode archival, and uploads the signed `.ipa` directly to **TestFlight**!

### Option B (Automated Free Build Verification): **GitHub Actions** (`.github/workflows/ios-build.yml`)
- Trigger **Actions → Build iOS App (macOS Cloud Verification) → Run workflow** anytime in GitHub to verify your Xcode project compiles cleanly on `macos-latest` right from Windows.

### Option C (If Using a Mac Locally)
```bash
npm ci
npm run cap:sync
npm run cap:ios
```
In Xcode: select your **Team** under `Signing & Capabilities`, set version/build (`1.0.0`), choose **Any iOS Device (arm64)**, and click **Product → Archive → Distribute App → App Store Connect**.

---

## 4. Ready-to-Paste App Store Connect Metadata

- **App Name:** `WardWise AU`
- **Subtitle:** `AU Nursing Study & Lab Trainer`
- **Primary Category:** **`Education`** *(Important: choose Education as Primary, NOT Medical!)*
- **Secondary Category:** `Reference` (optional)
- **Privacy Policy URL:** `https://dhii12.github.io/wardwise-au/privacy.html`
- **Support URL:** `https://dhii12.github.io/wardwise-au/support.html`
- **App Privacy (Nutrition Label):** Select **"No, we do not collect data from this app"** (`Data Not Collected`).
- **Age Rating:** Complete questionnaire truthfully (`Frequent/Intense Medical/Treatment Information` → usually yields `12+` or `17+` depending on Apple's current matrix).
- **Keywords:** `nursing,australia,pharmacology,blood tests,SI units,abbreviations,ACSQHC,flashcards,study,quiz`

### Promotional / App Store Description (Legally Hardened Copy)
> **Master Australian nursing pharmacology concepts, SI blood tests, and hospital abbreviations — offline, approachable, and built for study.**
>
> WardWise AU is an independent Australian nursing education and exam-revision companion designed for nursing students, graduate nurses, and health learners.
>
> **What's inside:**
> • **Guided Start-to-Finish Course:** 12 structured lessons covering Australian medication charts, ACSQHC APINCH high-risk safety concepts, specialty drug classes, SI pathology basics, and ward handover literacy.
> • **67 Curated Medication Study Cards:** Australian Approved Names (generics), plain-English categories, common Australian brand tags, S2–S8 schedules, key safety checks, red-flag adverse effects, reversal agents, flashcards, hide/restore, typo-tolerant search, and Quick Add for your own personal study notes.
> • **31 Illustrative SI Blood Test Guides:** Visual normal/abnormal/critical study scales across UEC, FBC, LFTs, Coags, Cardiac/Sepsis, CMP & Blood Gases — explaining what high vs. low patterns mean conceptually.
> • **15 Multi-Stage Pathology Practice Cases + Rapid Drill:** Test your clinical reasoning with realistic Australian SI lab panels and Challenge Mode.
> • **89 Hospital Abbreviations & Hard Acronym Quiz:** Includes ACSQHC Error-Prone ("Do Not Use") safety rules plus an acronym-matched multiple-choice drill and Quick Add.
> • **100% Offline & Private:** Works anywhere with zero accounts, zero tracking, optional on-device daily study reminders, native shareable JSON backups, and direct links to official Australian references (TGA, ACSQHC, RCPA Manual, Australian Prescriber).
>
> **Important Educational Disclaimer:** WardWise AU is strictly an educational study and revision aid — not a medical device or clinical decision-making tool. Do not rely on this app for real-time patient care, dosing, or infusion setup. Always verify medications, doses, reference ranges, and protocols against official Australian clinical references (TGA Product Information, AMH, AIDH, Therapeutic Guidelines) and local hospital policy.

### Ready-to-Paste **App Review Notes** (Helps Pass Guidelines 1.4.1 & 4.2 First Try!)
> Hello App Review Team,
>
> Thank you for reviewing WardWise AU. Please note the following compliance details:
>
> 1. **Educational Study Companion Only (Guideline 1.4.1):** WardWise AU is an offline educational study, flashcard, and quiz app for Australian nursing students and learners. It does NOT collect patient data, calculate patient doses, provide clinical diagnoses, or function as a medical device. On first launch, users must explicitly acknowledge our Educational Study Disclaimer (`LegalDisclaimerGate`). Verifiable citations linking directly to official public Australian authorities (Therapeutic Goods Administration ARTG/PI, ACSQHC, Royal College of Pathologists of Australasia Manual, Australian Prescriber, Stroke Foundation Australia, Heart Foundation Australia, Australian Diabetes Society, and ANZCOR) are displayed on every lesson, medication card, blood test profile, quiz case, and inside the top-bar "Sources" modal.
> 2. **Offline Native Experience (Guideline 4.2):** All study content, graphics, and fonts are bundled 100% locally inside the app binary (works completely offline in Airplane Mode). Native iOS features include tactile Haptics across quizzes/flashcards/navigation, on-device Local Notifications for customizable daily study reminders (Saved tab → Daily Study Reminder), native iOS Share Sheet for study cards & JSON backups, and in-app Safari (`SFSafariViewController`) when tapping official reference links.
> 3. **Privacy (Guideline 5.1.1):** No account or login is required, and zero user data or analytics are collected or transmitted.
>
> Test flow: Acknowledge the first-launch educational disclaimer → explore Home Hub → tap Learn / Meds / Blood Tests / Quiz / Abbr → tap any entry to view verifiable Australian citations at the bottom → open Saved tab to test Daily Study Reminder & Share Backup.

---

## 5. Regenerating Native Icons & Splash Screens

Whenever you tweak the pixel-art mascot, run:
```bash
npm run assets:generate
npm run cap:sync
```
This regenerates crisp nearest-neighbour PNG icons (1024×1024 opaque iOS AppIcon, 2732×2732 iOS Splash, Android mipmaps/splash, and PWA PNGs).
