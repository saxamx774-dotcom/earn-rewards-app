# Earn Rewards App

## Current State
New project. Empty Motoko backend (main.mo stub) and no frontend pages yet.

## Requested Changes (Diff)

### Add
- **Authentication**: Internet Identity (WebAuthn-based), with welcome bonus on first signup
- **Home Dashboard**: Balance display, trending affiliate products, Quick Earning Cards (Daily Reward, Referral, Tasks, Spin Wheel, Ads, Scratch Card)
- **Daily Reward**: ₹1/day claim, streak tracking, streak bonus milestones
- **Referral System**: Level 1 (₹5) and Level 2 (₹2) referral rewards; unique referral link; referral tree view
- **Affiliate Section**: Amazon/Flipkart product listings (sample data), share links, click/conversion earning simulation
- **Tasks / Offer Wall**: Surveys, App installs, Read News, Quizzes — reward + completion status per task
- **Spin Wheel**: Animated daily spin with reward tiers; 1 spin/day limit
- **Scratch Card**: Animated daily scratch card reveal; 1 card/day
- **Rewarded Video Ads**: Simulated watch-and-earn flow
- **Mini Games / Quizzes**: Quiz game with rewards; number/memory mini game
- **Leaderboards & Contests**: Top Earners, Top Referrers leaderboards; weekly contest panel
- **Wallet**: Earnings breakdown by source, pending earnings, withdrawal progress bar
- **Withdraw**: UPI and Paytm options, ₹100 minimum, KYC-gated (Mini vs Full KYC)
- **KYC**: Mini KYC (phone + info), Full KYC (Aadhaar, PAN, selfie upload); status tracking
- **Ads**: Banner ad placeholders, rewarded ad flow integration points
- **Anti-Fraud**: Daily earning caps, device fingerprint simulation, CAPTCHA UI before high-value actions
- **Notifications**: In-app notification center for all events
- **Profile / Settings**: Edit name/photo/phone, language toggle EN/HI, KYC status
- **Help & Legal**: FAQ accordion, How It Works, Privacy Policy, Terms & Conditions
- **Admin Dashboard** (`/admin`, password-protected): Users table, Products management, Withdrawals queue, Fraud panel, Analytics (DAU, earnings, top earners, conversions)
- **i18n**: English and Hindi string support across all UI

### Modify
- Motoko main.mo: replace stub with full backend logic

### Remove
- Nothing (new project)

## Implementation Plan
1. Motoko backend: User records, balance ledger, daily reward + streak, referral tree, tasks, spin/scratch state, withdrawal requests, KYC records, leaderboard queries, notification log, admin queries
2. Select `authorization` and `blob-storage` components for auth and KYC selfie uploads
3. Frontend: React Router with routes for all sections; mobile-first Tailwind UI; i18n context for EN/HI; all feature pages as described
4. Admin route `/admin` with password gate
5. Sample affiliate product data in frontend
