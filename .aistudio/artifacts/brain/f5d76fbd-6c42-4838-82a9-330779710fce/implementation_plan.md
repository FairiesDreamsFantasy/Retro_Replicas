# Opossum Ride Adventure - UI Refinement & System Integration

A set of adjustments to align *Opossum Ride Adventure* with the collection's standards, including UI text reverts, external linking, and centralized AI management.

> [!IMPORTANT]
> **Ad Policy Reversion**: As requested, the `InterstitialAd` module will be re-integrated into the Opossum game flow, appearing consistently between the Selection screen and the Play area, matching the behavior of other games in the collection.

- **Confirmed Decision 1**: Rename the internal start button to "Start Game".
- **Confirmed Decision 2**: Add a separate "Play Modern Version Of Opossum Ride Adventure" button that links to the external arcade URL.
- **Confirmed Decision 3**: Remove the footer links from the Opossum landing page.
- **Confirmed Decision 4**: Merge the modular AI logic from the Opossum folder into the root `System/AI` directory.
- **Confirmed Decision 5**: Re-introduce the `INTERSTITIAL` state and ad component into the Opossum game flow.

## 1. Overview & Core Concept
- **What It Does**: Refines the landing page UI for clarity and consistency. It also centralizes the Gemini-powered AI logic to the system root for better cross-game availability.
- **Key Value**: Ensures the Opossum game follows the collection's standard UX patterns (Ads after selection) while providing a direct link to the modern external version.

## 2. User Experience & Visual Design
- **Landing Page**:
    - **Start Game**: Triggers internal `GameState.SELECTION`.
    - **Play Modern Version...**: Opens the external URL in the same window.
    - **Clean Footer**: Only displays copyright and "100% Babylon-Free" branding.
- **Flow**: Landing Page → Selection Screen → **Interstitial Ad** → Play Area.

## 3. Key Product Decisions & Trade-Offs
- **Decision 1: AI Module Merging**:
    - *Chosen Approach*: Move `Opossum_Ride_Adventure/System/External_AI/Gemini/` contents to `src/System/AI/External/Gemini/`.
    - *Why*: User request to unify the external AI management.
- **Decision 2: Interstitial Restoration**:
    - *Chosen Approach*: Restore the `INTERSTITIAL` enum member and update `index.tsx` to handle the transition.
    - *Why*: Parity with other collection titles.

## 4. Technical Architecture & Data Strategy

```unicode
┌─────────────────────────────────────────────────────────────┐
│                    Opossum_Ride_Adventure                   │
├─────────────────────────────────────────────────────────────┤
│  ┌───────────────┐      ┌───────────────┐                   │
│  │ Landing_Page  │      │   Selection   │                   │
│  └───────┬───────┘      └───────┬───────┘                   │
│          │ (Start)              │ (Select)                  │
│          └──────────┬───────────┘                           │
│                     │                                       │
│          ┌──────────▼──────────┐                            │
│          │   InterstitialAd    │ (Restored)                 │
│          └──────────┬──────────┘                            │
│                     │ (Complete)                            │
│          ┌──────────▼──────────┐                            │
│          │      PlayArea       │                            │
│          └─────────────────────┘                            │
└─────────────────────────────────────────────────────────────┘
```

- **Security**: Updated logic will be protected by existing `agents.md` anchors.
