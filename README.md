# VELARI TRENDS — Vercel storefront

A mobile-first fashion storefront featuring the VELARI crown-and-VT artwork supplied for the brand, an editorial font pairing, animated intro and slideshow, product filters, shopping bag, WhatsApp ordering, light/dark theme toggle, and Paystack checkout.

## Deploy on Vercel

1. Extract this ZIP.
2. Upload the project to a GitHub repository.
3. Sign in at https://vercel.com and select **Add New → Project**.
4. Import the GitHub repository.
5. Framework preset: **Other**. Leave the build command empty. The site is static HTML/CSS/JS, with a Vercel Function in `/api`.
6. In **Project → Settings → Environment Variables**, add `PAYSTACK_SECRET_KEY` with your Paystack secret key. Start with the test secret key.
7. Deploy. Vercel serves the storefront and automatically deploys `/api/verify-payment.js` as a serverless function.
8. After adding/changing environment variables, redeploy.

You do not need to configure an Express server on Vercel. The `server.js` file is only for local preview; Vercel uses the `/api` function.

## Paystack setup

1. Copy your Paystack **test public key** from the Paystack dashboard.
2. In `script.js`, replace `pk_test_REPLACE_WITH_YOUR_PAYSTACK_PUBLIC_KEY` with the public test key.
3. Add the matching secret test key as `PAYSTACK_SECRET_KEY` in Vercel Environment Variables.
4. Test the complete payment flow in Paystack test mode.
5. Only use live keys after your Paystack account is approved and the order process is tested on your HTTPS domain.

Never put the secret key in browser JavaScript, HTML, GitHub, or any public file. The API function recalculates the order amount from its own server-side catalogue and verifies the Paystack transaction status, currency, amount and customer email.

**Important before accepting real orders:** the function currently logs verified order details. Connect it to a database and order notification (email/WhatsApp provider) so paid orders are durably recorded and the store is notified. Do not fulfil orders based only on the browser callback or a payment screenshot.

## Local preview

Install Node.js, then run:

```bash
npm install
cp .env.example .env
npm start
```

Open http://localhost:3000. Add a Paystack test secret to `.env` for local payment verification. On Windows PowerShell, copy the example with `Copy-Item .env.example .env`.

## Change products and prices

Edit the `products` array in `script.js`. The server-side price list is in `api/verify-payment.js` under `CATALOGUE`. Keep both in sync when changing prices or product IDs; otherwise verification will reject payments.

Current product names, photos and prices are placeholders, not confirmed VELARI inventory. Replace them with the shop's actual products, stock and prices before launch.

## Store details to verify

The supplied TikTok profile shows:
- Abibu Oki Street, Uchendu Tower, Mandilas, Lagos Island
- 08122752997
- TikTok: @velaritrends

Confirm the address, number, Instagram account, delivery fees, return policy and stock with the owner before publishing.
