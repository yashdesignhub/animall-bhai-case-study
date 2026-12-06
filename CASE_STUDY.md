# Animall Bhai — Driving Repeat Consultations from 5% to 50%

> **Live Figma File (Design System + 5 High-Fidelity Screens):** [Open in Figma](https://www.figma.com/design/5mx30wXR29MOycn0xZocdU/Untitled?node-id=4-5)

> [!IMPORTANT]
> **Core Reframe:** Users in this funnel **already converted to a paid quarterly plan** after their ₹1 trial consultation. That proves willingness-to-pay and initial trust are **not** the primary bottlenecks. A ~5% repeat rate among paying quarterly subscribers is a **Post-Call Discontinuity & Mental-Model Problem**: Animall Bhai behaves like an anonymous emergency helpline rather than an ongoing herd-care and milk-income partner.

---

## 1. Problem Understanding & Key Insights

### Understanding the User (Dairy & Cattle Farmer Reality)
- **Who they are:** Smallholder dairy farmers (typically owning 2–6 cows/buffaloes) in Tier-3/4 towns and rural India; primary income depends on daily milk yield (litres + Fat/SNF) and timely calving cycles.
- **Tech & Literacy Context:** Vernacular/Hindi-first, low-to-moderate reading fluency with English medical terms, WhatsApp-native, cost-sensitive, and time-constrained around morning/evening milking windows (5–8 AM & 5–8 PM).
- **Offline Alternative:** Local paravets (*jhola-chaap*), dairy cooperative peers, or local veterinary medical stores—all of whom know the farmer's animal by name and require zero onboarding friction.

### Why ~95% of Quarterly Subscribers Don't Return for Call #2

| # | Root Cause | User Behavior & Psychology | Product Gap Today |
|---|---|---|---|
| **1** | **"Emergency ER" Mental Model** | Farmers associate vet calls only with visible crises (fever, bloat, stopped eating). Once Call #1 solves the crisis, they see no reason to call again for 60–90 days. | The product positions itself around *solving problems* rather than **protecting daily milk income & breeding cycles** (routine feed, fat%, heat detection). |
| **2** | **The "Post-Call Black Hole"** | Call #1 ends with verbal instructions (English medicine names, dosage, "observe for 3 days"). Farmers forget names at the chemist, lose confidence, and never close the treatment loop. | No structured **post-call prescription artifact**, no audio summary, and no built-in recovery follow-up with the same doctor. |
| **3** | **Zero Animal Memory ("Starting from Scratch")** | Farmers manage individual animals (*Ganga*, *Bhuri*), each with distinct lactation/pregnancy stages. Re-explaining history to a random new expert feels exhausting. | Calls are stateless transactions; the app does not remember which cow was treated, what medicine was given, or which doctor spoke to the farmer. |
| **4** | **Invisible Profit Leaks & Plan Value Blindness** | Farmers lose significant income to silent issues (missed 21-day heat cycles, post-fever 20% milk drop, sub-optimal mineral mix), yet hesitate to "bother a doctor" for small questions—and forget they already paid for a quarterly plan. | No discovery of non-emergency consultation topics and no visible tracker showing unused quarterly plan benefits. |
| **5** | **Literacy & Tech-Fluency Barrier** | Illiterate or semi-literate farmers rely on faces, animal recognition, color coding, and WhatsApp voice notes. Text-heavy dashboards create cognitive overload and anxiety. | Current interfaces assume reading fluency; lack audio-assisted navigation, visual dosing grids, and voice/photo-first pre-call input. |

---

## 2. Solution Approach & Hypothesis

### Strategic Concept: **The "Pashu Sehat & Dudh Care Loop"**
Shift Animall Bhai from a **stateless emergency call button** to a **closed-loop herd care system** built on three tightly connected pillars—**without** relying on spammy generic push notifications.

#### Pillar 1: Closed-Loop "Pashu Parchi" + Day-3 Recovery Arc
- **Hypothesis:** *If every acute consultation automatically generates a visual, voice-backed "Pashu Parchi" (Care Card) and schedules a 1-tap Day-3 recovery check with the same doctor, farmers will experience Call #1 as Step 1 of a 2-part treatment—driving immediate acute repeat calls and building trust.*
- **Mechanism:**
  - Right after Call #1, the vet taps quick templates to publish a **Chemist-Ready Visual Parchi** (medicine names + morning/evening dosage icons) + a **30–45s Hindi voice summary**.
  - The Parchi is viewable in-app and shareable to WhatsApp in 1 tap.
  - At **48–72 hours**, a single-tap recovery check asks: *"How is Ganga now?"* across 3 clinical states (*Better Now / Same / Worse*).
    - *Same / Worse* -> 1-tap **Free Follow-up Call with the same doctor** (who already sees the Day 0 Parchi).
    - *Better* -> Celebrates recovery and prompts a **2-minute Milk Yield Restoration Check** ("Fever reduces milk by 15–20%—ask Dr. Sharma how to bring Ganga back to 12L/day").

#### Pillar 2: 15-Second "Meri Gaay / Bhains" Herd Card & Lifecycle Triggers
- **Hypothesis:** *If we capture a lightweight animal profile (Name, Cow/Buffalo, Stage, Daily Milk) right after Call #1, we unlock high-value, income-linked care milestones (21-day Heat Watch, 60-day Pregnancy Check, Seasonal Fat% Review) that naturally pull farmers back every 2–3 weeks.*
- **Mechanism:**
  - Zero lengthy forms: 3 taps or voice confirmation post-call creates **Ganga's Care Card**.
  - Stage-specific timeline translates biology directly into **rupees/litres**:
    - *Milking:* Day-15 Milk & Fat% optimization check.
    - *Post-AI / Open:* Day-21 Heat window watch ("Catching heat on time saves 21 days of lost milk").
    - *Pregnant (Month 7–8):* Pre-calving & udder protection consult.

#### Pillar 3: "Aapke Doctor" Continuity & Quarterly Suraksha Meter
- **Hypothesis:** *If farmers see their familiar doctor by name, discover non-illness call topics visually, and see an active "Monthly Free Checkup Ready" meter, psychological friction drops and loss aversion drives proactive monthly usage.*
- **Mechanism:**
  - **Doctor Continuity:** Surface *"Your Doctor: Dr. Rajesh Sharma (spoke 3 days ago about Ganga)"* with 1-tap reconnect.
  - **Situation-First Topic Cards:** Replace generic "Call Vet" with concrete daily triggers (*Milk & Fat*, *Heat / AI*, *Fever / Care*, *Feed Mix*).
  - **10-Second Pre-Call Context:** Before Call #2+, farmer picks the animal + topic tile + optional 10s voice/photo so they never repeat history.

### Ideation & Trade-Off Matrix (Beyond Notifications)

| Concept Explored | Impact on Repeat Rate | Low-Literacy Fit | Decision & Product Reasoning |
|---|---|---|---|
| **Generic Push Notification Reminders** | Low | Low | **Rejected:** Easily muted/ignored; feels like spam when disconnected from an active treatment or animal goal. |
| **Detailed Text Symptom Intake Forms** | Medium | Very Low | **Rejected:** Creates immediate drop-off for non-reading users; replaced by tap-photo + hold-to-speak audio. |
| **Gamified Points / Badges** | Low | Low | **Rejected:** Abstract badges don't motivate rural dairy farmers; real motivation is daily milk yield (litres/fat%) and herd safety. |
| **Pashu Parchi + Day-3 Recovery Arc** | **High** | **High** | **Selected (Pillar 1):** Converts acute Call #1 into a 2-step care loop with visual dosing and same-doctor follow-up. |
| **15-Sec Animal Card + Yield/Heat Milestones** | **Very High** | **High** | **Selected (Pillar 2):** Anchors recurring 21-day heat & 15-day fat% consultations directly to farmer cash flow. |
| **Doctor Continuity + Visual Topic Hub** | **High** | **High** | **Selected (Pillar 3):** Eliminates "starting from zero" and normalizes calling for everyday yield/nutrition questions. |

---

## 3. End-to-End User Flow & Journey

1. **Day 0 (Post-Call #1):** Vet tags visual medicines + records 42s Hindi audio summary -> generates **Pashu Parchi** + confirms 15s **Animal Card**.
2. **Day 3 (Acute Loop):** 3-state **Day-3 Recovery Check** bridges *Same/Worse* to same-doctor review and *Better* to a 2-min **Milk Recovery** call.
3. **Day 15–60 (Yield & Breeding):** **Herd Card** surfaces *Heat Cycle Watch (21d)* and *Fat% Ration Check*, pulling farmers back proactively.
4. **Ongoing (Zero-Friction Call #2+):** Farmer taps Animal + Topic + optional Voice Note / Photo -> connects at ₹0 with full history attached.

---

## 4. Key UI Screens & Visual-First Interaction Design

- **Live Figma File:** [Design System & 5 High-Fidelity Screens](https://www.figma.com/design/5mx30wXR29MOycn0xZocdU/Untitled?node-id=4-5)
- **Interactive Web Prototype:** [index.html](./index.html)

1. **Screen 1 — Visual Care Hub Home:** Doctor-to-Animal continuity hero card, herd avatar cards with alert indicators, and 2x2 illustrated dairy topic tiles.
2. **Screen 2 — Visual "Pashu Parchi":** Audio waveform summary player (0:42), Sun/Moon visual dosage grid with chemist-ready labels, and Day-3 follow-up CTA.
3. **Screen 3 — Day-3 Recovery Check-In:** 3 clinical color-coded status cards (`Better Now`, `Same / Weak`, `Worse / Urgent`) bridging straight to a free same-doctor call.
4. **Screen 4 — Herd Card & Care Milestones:** Tabular dairy metrics (`12 L Daily`, `2nd Lactation`, `3d Last Call`) + icon-led milestone stepper.
5. **Screen 5 — Tap-Photo & Speak Pre-Call:** Zero-keyboard selection (Animal + Topic + Voice Note / Add Photo) with pre-attached history strip.

---

## 5. Expected Impact, Funnel Math & Measurement

### Bottom-Up Path from ~5% to ~50% Repeat Consultation Rate (per 100 Quarterly Subscribers)

| Mechanism | Target Segment | Expected Conversion | Net Incremental Repeat Callers |
|---|---|---|---|
| **Baseline (Current)** | Organic emergency repeat callers | ~5% | **5 farmers** |
| **1. Pashu Parchi + Day-3 Acute & Milk-Recovery Loop** | ~45% acute Call #1 cases | ~35–40% complete Day-3 or Milk Restoration call | **+16 to +18 farmers** |
| **2. Animal Card + 21/60-Day Lifecycle Milestones** | ~78 active dairy herd owners | ~25–30% engage on Heat, Pregnancy, or Fat% checks | **+19 to +23 farmers** |
| **3. Continuity + Illustrated Non-Illness Discovery** | Passive quarterly subscribers | ~10–12% convert via topic discovery | **+8 to +10 farmers** |
| **Projected 90-Day Repeat Rate** | **Total Cohort (net of overlap)** | **~47% – 55%** | **~50 farmers (Target Met)** |

### Guardrails & Phased Rollout
- **Guardrail:** Pre-attached *Pashu Parchi* + 10s voice context reduces repeat call handle time (~40% shorter) so vet capacity scales cleanly.
- **Rollout:** Phase 1 (Pashu Parchi + Day-3 Check A/B test) -> Phase 2 (Animal Card + Doctor Continuity) -> Phase 3 (Lifecycle Triggers + Quarterly Value Meter).
