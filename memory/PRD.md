# STRIDO — Product Requirements Document

## Overview
**App Name:** STRIDO  
**Type:** Progressive Web App (Mobile-first)  
**Purpose:** Structured study session system for Indian high school students (Class 10-12, CBSE/JKBOSE)  
**Date Started:** February 2026  
**Status:** Base MVP Complete

---

## Brand System

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Purple | #8B5CF6 | Structure, active states, brand |
| CTA Orange | #F97316 | Action buttons only |
| Signal Green | #86C78A | Success, exam signal tags |
| Text Primary | #374151 | Body text |
| Text Secondary | #6B7280 | Captions, labels |
| Background | #F9FAFB | Page background |
| Card | #FFFFFF | Card surfaces |
| Border | #E5E7EB | Dividers, card borders |

**Font:** Inter (400, 500, 600, 700)  
**Logo:** CDN-hosted Strido logo (orange + purple + green S marks)

---

## Architecture

### Frontend
- React + Tailwind CSS + Shadcn UI
- React Router DOM v7 for routing
- framer-motion for animations
- localStorage for user profile persistence
- sessionStorage for current session subject

### Backend
- FastAPI (prepared but not connected yet)
- MongoDB (prepared but not used yet)

### Data
- All data is MOCKED via `/src/data/mockData.js`
- No backend API calls currently

---

## Routes

| Route | Description |
|-------|-------------|
| `/onboarding` | 4-step user setup flow |
| `/dashboard` | Subject cards with session access |
| `/session` | Three-window study session |
| `/privacy` | Privacy policy page |
| `/settings` | User profile and app settings |

---

## Core Requirements (Static)

1. **Mobile-first PWA** — manifest.json prepared, installable structure ready
2. **Brand compliance** — Orange CTAs only, Purple for structure, Green for signals
3. **No gamification** — No streaks, XP, badges, leaderboards
4. **Calm, minimal UI** — Inter font, neutral palette, subtle shadows
5. **No backend yet** — Mock data, localStorage for state
6. **No AI yet** — Placeholder windows for future AI integration

---

## User Personas

**Primary:** Indian Class 10-12 student (CBSE/JKBOSE) preparing for board exams  
**Goal:** Focused, structured study with learn → test → doubt workflow  
**Pain Point:** Distraction-heavy study apps, inconsistent session structure

---

## What's Been Implemented (February 2026)

## What's Been Implemented (February 2026)

### Auth Pages (UI-only)
- **Login** (`/login`): Email + password with show/hide toggle, orange Continue CTA, link to Sign Up. Navigates to /onboarding (placeholder).
- **Signup** (`/signup`): Email + password + confirm password, password mismatch validation, orange Create Account CTA, link to Log In. Navigates to /onboarding (placeholder).
- Both pages use the Logo component with new icon mark.

### Logo Component (`src/components/Logo.jsx`)
- Centralized logo: swappable via single `LOGO_MARK_URL` constant.
- Displays new icon mark (40px) + "strido" text side by side.
- Used in: Layout nav, Onboarding header, Session header, Login/Signup pages.

### Onboarding (`/onboarding`)
- 4-step flow for Class 11/12: Board → Class → Stream → Subjects + Privacy
- **3-step flow for Class 10**: Board → Class → Confirm (subjects auto-assigned)
  - Auto-assigns: Science, Mathematics, Social Science, English
  - Stream selection is skipped entirely
  - Step progress bar dynamically shows 3 or 4 steps based on class
- Animated step progress bar with framer-motion transitions
- Animated step progress bar with framer-motion transitions
- Multi-select subjects (per stream: Science/Commerce/Humanities)
- Privacy Policy checkbox with link to `/privacy`
- Saves to `localStorage['strido_user']`
- Redirects to `/dashboard` on completion

### Dashboard (`/dashboard`)
- Reads user profile from localStorage
- Shows subjects for selected stream
- **First 2 subjects**: Active with progress bar + orange "Start Session" CTA
- **Remaining subjects**: Locked state with "Join Early Access" button
- Early Access Modal: Email input → success message "You're on the early access list."
- Redirects to `/onboarding` if no user data found

### Session Improvements (February 2026)
- **Block-by-block Learn flow**: ONE block visible at a time, animated transitions (framer-motion). Next Block → button advances. Progress bar shows X/4 and %.
- **Locked window progression**: TEST locked until "Ready for Test", DOUBT locked until "Submit Test". Desktop: lock overlays. Mobile: disabled tabs with lock icon.
- **"Preparing for a Test?" CTA**: Purple outline button in session header → opens "Rapid Revision Mode" modal (UI placeholder).
- **Visual block**: 16:9 placeholder container (purple border, "Visual will appear here") shown when revealed.
- **Exam Signal badge**: Bright green (#22C55E) rounded badge inside exam signal blocks.
- **Submit Test button**: Added to TestWindow footer to unlock Doubt window.

### Dashboard (February 2026)
- Subject cards now show **Mastery %** (subtle gray text) and **Unclear Topics** count (amber) below subject name.
- **Desktop**: 3-column split layout (Learn | Test | Doubt)
- **Mobile**: Tab navigation switching between windows
- **Learn Window**: 4 block types:
  - `explanation_segment` — Concept text block
  - `visual_moment` — Tap-triggered reveal
  - `prediction_prompt` — Prediction question with hint
  - `exam_signal` — Green board exam signal
  - "Ready for Test" orange CTA (switches to Test tab)
- **Test Window**: MCQ cards (3 questions) + Descriptive questions (2) with textareas
- **Doubt Window**: Free-form doubt text area (AI coming soon placeholder)

### Privacy (`/privacy`)
- Clean minimal layout with 5 policy sections
- Back button navigation

### Settings (`/settings`)
- Displays user profile: Board, Class, Stream, Subjects
- Subject tags with purple accent
- Privacy policy link
- Reset profile button (clears localStorage → returns to onboarding)

### Shared Layout
- Top navbar: Strido logo (left) + nav links Dashboard/Study/Settings (desktop right)
- Mobile: Bottom tab navigation bar (Dashboard | Study | Settings)

### PWA
- `manifest.json` configured: name, theme_color (#8B5CF6), background_color (#F9FAFB), start_url
- Inter font loaded via Google Fonts

---

## Mock Data

### Subjects by Stream
- **Science:** Physics, Chemistry, Mathematics, Biology, English
- **Commerce:** Accountancy, Business Studies, Economics, Mathematics, English
- **Humanities:** History, Political Science, Geography, Economics, English

### Session Mock (Physics — Laws of Motion)
- Learn blocks: Explanation, Visual Moment, Prediction Prompt, Exam Signal
- Test: 3 MCQs + 2 Descriptive questions

---

## Prioritized Backlog

### P0 — Next Phase (Backend + Auth)
- [ ] Connect Supabase for user authentication
- [ ] Store user profiles in database
- [ ] Save session progress (topics completed, test scores)
- [ ] Early access email capture to database

### P1 — AI Integration
- [ ] AI-powered learn content generation per chapter
- [ ] AI answer evaluation for descriptive questions
- [ ] AI doubt resolution in Doubt Window
- [ ] Dynamic session content (not hardcoded mock)

### P2 — Feature Depth
- [ ] Multiple chapters per subject with navigation
- [ ] Session history and review
- [ ] Onboarding edit (change stream/subjects from settings)
- [ ] Offline support (Service Worker)
- [ ] Push notifications for study reminders
- [ ] Full subject unlock flow (paid / waitlist)

---

## Test Status (February 2026)
- Testing pass rate: **98%** (all critical flows pass)
- Minor fix: Privacy checkbox click interaction improved (separated checkbox div from Link)
- Session dual-render (mobile/desktop CSS toggle): Working as designed
