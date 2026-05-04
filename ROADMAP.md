# ResumeIQ 🚀

This is an AI-powered resume analysis project. The goal is to provide a high-value ATS scoring tool for candidates.

---

## ✅ Phase 0: Cleanup & Archiving (DONE)
*   [x] Audit the legacy codebase.
*   [x] Remove duplicate/junk files.
*   [x] Archive core logic into `legacy_v1/`.

---

## 🏗️ Phase 1: BizFlows Integration & UI
*   [ ] **Sub-path Setup:** Prepare the project to be hosted at `bizflows.in/resumetrics`.
*   [ ] **Theming:** Copy the BizFlows "Premium Tech" aesthetic (Colors, Fonts, Glassmorphism).
*   [ ] **Monorepo Init:** `/frontend` (Next.js) and `/backend` (FastAPI).
*   [ ] **Landing Page:** Ad-optimized high-conversion landing page showing "Before vs After" scores.

---

## 🧠 Phase 2: Deterministic AI Engine
*   [ ] **Consistent Scoring:** Implement a rule-based AI prompt where scores are calculated mathematically (e.g., specific points for keywords, formatting, impact).
*   [ ] **Improvement Logic:** AI must give actionable steps (e.g., "Add Python", "Quantify your achievements").
*   [ ] **Verification:** Ensure that if a candidate follows an instruction, their score **actually increases**.

---

## 💰 Phase 3: B2C Monetization (Revenue Engine)
*   [ ] **Pricing Tiers:**
    *   **One-time Scan:** ₹49 (Single detailed report).
    *   **Monthly Pro:** ₹199/month (Unlimited scans + Resume Enhancer).
*   [ ] **Payment Gateway:** Integrate Razorpay (for India) or Stripe.
*   [ ] **PDF Generation:** Allow candidates to download their score report as a PDF.

---

## 📈 Phase 4: Ads & Growth
*   [ ] **Meta Ads Integration:** Add Pixel and tracking for conversion-optimized ads.
*   [ ] **Affiliate Loop:** "Share with a friend to get 1 free scan."
*   [ ] **LinkedIn Sync:** One-click profile import to save user time.

---

### 🛠️ Tech Stack Approved:
- **Frontend:** Next.js, TailwindCSS (BizFlows Theme).
- **Backend:** Python FastAPI.
- **AI:** Gemini 3.1 Pro (via Google AI Studio).
- **Payments:** Razorpay / Stripe.
- **Database:** MongoDB Atlas.
