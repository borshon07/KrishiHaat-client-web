# KrishiHaat (Client)

**Farm-to-Home Harvest Pre-Order Platform**

KrishiHaat is a full-stack, role-based platform where verified farmer groups sell an upcoming harvest directly to city buyers before it is picked. This repository is the **Next.js client**. The Express API lives in the [server repository](https://github.com/borshon07/KrishiHaat-server-web).

## Purpose

In Bangladesh, mangoes, lychees, aromatic rice, honey and river fish pass through 3 to 4 middlemen before they reach a city buyer. Farmers get a low price and buyers pay more for produce they cannot trace. With pre-orders, the farmer knows the demand and gets paid before harvest, and the buyer gets fresh produce at a fair price straight from the source.

## Links

| | |
|---|---|
| Live site | https://krishi-haat-web.vercel.app |
| Server API | https://krishi-haat-server-web.vercel.app |
| Client repo | https://github.com/borshon07/KrishiHaat-client-web |
| Server repo | https://github.com/borshon07/KrishiHaat-server-web |

## Demo Credentials

| Role | Email | Password |
|---|---|---|
| Admin | `admin@krishihaat.com` | `Demo1234` |
| Operator (verified) | `operator1@krishihaat.com` | `Demo1234` |
| Operator (verified) | `operator2@krishihaat.com` | `Demo1234` |
| User (Buyer) | `buyer@krishihaat.com` | `Demo1234` |

## Roles

- **User (Buyer):** browses open harvest batches, places pre-orders, pays online, tracks orders, sees payment history and uses the AI assistant.
- **Operator (Farmer group):** gets verified by the admin, creates and manages harvest batches, sees the buyer list of each batch, moves a batch through Open → Dispatched → Delivered, or cancels a failed batch.
- **Admin:** manages crops (CRUD), verifies operators, manages users, monitors all batches and transactions, and sees platform analytics.

## Key Features

- **Authentication:** Better Auth with email/password and Google login. Extra user fields (`role`, `phone`, `district`, `address`, `farmName`, `isVerified`) are stored through Better Auth `additionalFields`. The role is forced to `user` or `operator` on the server, so nobody can register as admin.
- **Role-based dashboards:** a separate dashboard layout with a collapsible, role-aware sidebar for User, Operator and Admin. Every dashboard route is protected on the server, and a logged-in user stays logged in after a reload.
- **Operator verification:** a new operator sees a clear banner and cannot open Add Batch until the admin verifies the account.
- **Harvest batches:** public listing with **server-side search, category and district filters, sorting and pagination (9 per page)**. The filters live in the URL, so a reload keeps the same results.
- **Pre-order flow:** order form with a live price summary (kg × price + delivery charge). The server recalculates the total and validates quantity, batch status and harvest date.
- **Payments:** online payment with Stripe in test mode (see the note below).
- **No overselling:** available kg is reduced with one atomic conditional update on the server. If the last kg is taken, the order becomes `cancelled` / `refund_pending` and the buyer sees a clear message.
- **Operator tools:** add, edit and delete batches, status buttons that follow the batch status rules, and a per-batch buyer list with a summary.
- **Admin tools:** crop CRUD, operator verification, all batches, all transactions, and a revenue chart built from a MongoDB aggregation.
- **AI Harvest Assistant:** see the section below.
- **UI:** responsive layout, dark and light mode, Motion animations, loading skeletons, a custom 404 page, an error page, toast notifications and confirmation modals.

> **Payment note:** SSLCommerz sandbox registration was not available, so this project uses **Stripe in test mode**.
> Test card: `4242 4242 4242 4242`, any future expiry date, any CVC.

## AI Harvest Assistant

Reachable from the navbar at `/ai-assistant` (buyer accounts).

- A buyer asks a question such as "I need 10 kg of good mango in Dhaka this month", or taps one of the suggestion pills.
- The client calls the Express API (`POST /api/ai/assistant`). The Gemini key never reaches the browser.
- The server sends up to 30 currently open batches from MongoDB together with the question to Google Gemini, with a KrishiHaat system instruction that keeps the answer on topic.
- The answer appears in a chat layout, with links to the real batches it recommends.
- A loading animation shows while the AI is thinking. A friendly message appears if the request fails or the free-tier limit is reached.

## Requirement Coverage

| Requirement | Where |
|---|---|
| Challenge 1: server-side search, filter, sort | `src/app/(main)/batches/page.tsx` (URL params) and the server `batch.service.ts` |
| Challenge 2: token and role middlewares | `src/lib/api.ts` sends the JWT. The server `middlewares/auth.ts` verifies it |
| Challenge 3: server-side pagination | 9 per page with Previous, Next and page numbers on `/batches` |
| Challenge 4: no overselling | the server `payment.service.ts` (atomic update inside a transaction) |
| Dark / light mode (optional) | navbar toggle, theme tokens in `globals.css` |

## Tech Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4, shadcn/ui, Base UI
- Better Auth with the MongoDB adapter (JWT plugin)
- Motion (framer-motion), Recharts
- Sonner (toasts), Lucide and React Icons

## NPM Packages

**Dependencies:** `next`, `react`, `react-dom`, `better-auth`, `@better-auth/mongo-adapter`, `mongodb`, `motion`, `recharts`, `sonner`, `lucide-react`, `react-icons`, `@base-ui/react`, `shadcn`, `class-variance-authority`, `clsx`, `tailwind-merge`, `tw-animate-css`

**Dev dependencies:** `typescript`, `tailwindcss`, `@tailwindcss/postcss`, `@tailwindcss/turbopack`, `eslint`, `eslint-config-next`, `@types/node`, `@types/react`, `@types/react-dom`

## Getting Started

```bash
git clone https://github.com/borshon07/KrishiHaat-client-web.git
cd KrishiHaat-client-web
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open http://localhost:3000. The server must also be running (see the server repository).

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

## Environment Variables

Create a `.env.local` file in the project root (copy `.env.example`). Never commit it.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the Express server |
| `NEXT_PUBLIC_IMGBB_API_KEY` | ImgBB key for profile photo upload |
| `BETTER_AUTH_URL` | Public URL of this client. It must match the server's `CLIENT_URL` |
| `BETTER_AUTH_SECRET` | Secret used by Better Auth. **Do not change it after first use** (see below) |
| `MONGODB_URI` | MongoDB connection string, ending with the database name |
| `GOOGLE_CLIENT_ID` | Google OAuth client id (optional) |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret (optional) |

> **Important:** Better Auth encrypts its JWT signing keys (the `jwks` collection) with `BETTER_AUTH_SECRET`. If the secret changes, `/api/auth/token` and `/api/auth/get-session` return 500. If that happens, restore the old secret or delete the documents in the `jwks` collection and log in again.

## How Authentication Works

1. The user logs in through Better Auth (`/api/auth/[...all]`).
2. The client asks Better Auth for a JWT (`authClient.token()`).
3. `src/lib/api.ts` sends it as `Authorization: Bearer <token>` to the Express server.
4. The server verifies the token against this app's `/api/auth/jwks` endpoint and then checks the user's role in MongoDB.

## Try It

1. Open the live site and browse **Harvest Batches** without logging in. Search, filter, sort and change the page, then reload.
2. Log in as `buyer@krishihaat.com`, open a batch and pre-order a few kg. Pay with the Stripe test card, then check **My Orders** and **Payments**.
3. Log in as `operator1@krishihaat.com` to see the stats, the batch list, and the buyers of a batch. Move a batch to Dispatched.
4. Log in as `admin@krishihaat.com` to see the analytics chart, manage crops, verify operators and read all transactions.
5. As a buyer, open the **AI Assistant** and tap a suggestion.

## Project Structure

```
src/
├── app/
│   ├── (main)/            # Public pages: home, batches, about, ai-assistant, login, register, payment
│   ├── api/auth/[...all]/ # Better Auth route handler
│   ├── dashboard/         # admin, operator, user, profile
│   ├── error.tsx
│   └── not-found.tsx
├── components/            # batch, dashboard, home, shared, ui
├── hooks/useApi.ts
├── lib/                   # auth, auth-client, session, api, districts, utils
├── types/
└── proxy.ts
```

## Troubleshooting

| Problem | Fix |
|---|---|
| "Failed to fetch" on pages with data | The server is not running, or `NEXT_PUBLIC_API_URL` is wrong. Open `<server>/api/batches` in the browser to check |
| "Invalid origin" when logging in | `BETTER_AUTH_URL` does not match the address in the browser (for example `localhost` against `127.0.0.1`) |
| Token or session requests return 500 | `BETTER_AUTH_SECRET` was changed. See the important note above |
| An operator stays on the "waiting for verification" banner | The session is cached for 5 minutes. Log out and log in again |

## Deployment

Deployed on Vercel.

- Add the production domain to Better Auth `trustedOrigins` and to the server's CORS allowed origins.
- Set `BETTER_AUTH_URL` here and `CLIENT_URL` on the server to the same production URL, without a trailing slash.
- Set every environment variable above in the Vercel project settings, then redeploy. `NEXT_PUBLIC_` variables are applied at build time.
- Use the same Vercel function region as the MongoDB Atlas cluster for faster responses.