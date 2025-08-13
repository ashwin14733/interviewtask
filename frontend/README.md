# LanguageKonnect Frontend (React + Vite)

- React Router pages:
  - /            : Home with $19 Founder access CTA
  - /checkout    : Calls backend /create-checkout-session and redirects to Stripe
  - /profile     : Shows success toast on ?status=success
  - /contest     : Upload video + live leaderboard (sortable + auto-refresh 5 min)
  - /referral    : Raffle entry + copy/share referral
  - /terms, /privacy : Static pages

## Env
- VITE_BACKEND_URL (e.g., https://languagekonnect-backend-qvot.onrender.com)

## Run
- npm i
- npm run dev

## Build
- npm run build
- npm run preview
