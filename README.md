# Providence Advisor Transitions

Corporate website for Providence Advisor Transitions built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

## Local Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Local development (`NODE_ENV=development`) remains unrestricted and does not prompt for a password.

## Website-Wide Password Protection

In production (`NODE_ENV=production`), all website routes (`/`, `/about`, `/partnership-pathways`, `/how-it-works`, `/book-worth`, `/contact`, and any other routes) are protected by a single shared password gate at `/access`.

- **Fail-Closed Production**: If `SITE_PASSWORD_HASH` or `SESSION_SECRET` is missing or malformed in production, the site refuses public access (`503`).
- **Cryptography**: Passwords are verified on the server using Node.js `crypto.scryptSync` and `crypto.timingSafeEqual`.
- **Sessions**: Signed HMAC-SHA256 `HttpOnly` cookie (`providence_session`) with a 7-day expiry, `SameSite=Lax`, and `Secure` enabled in production.

### Generating Credentials

Run the local hash generator script:

```bash
node scripts/generate-password-hash.mjs
```

You can also pass the password directly (avoiding shell history by prefixing with a space or using interactive prompt):

```bash
node scripts/generate-password-hash.mjs "your-new-password"
```

This outputs:
- `SITE_PASSWORD_HASH=scrypt$<salt>$<hash>`
- `SESSION_SECRET=<64-char-hex-secret>`

For local production-mode testing (`npm run build && npm run start`), copy `.env.example` to `.env.local` and paste the generated values. **Never commit `.env.local` or real secrets to Git.**

### Vercel Environment Configuration

1. Open your project in **Vercel → Settings → Environment Variables**.
2. Add:
   - `SITE_PASSWORD_HASH`: the `scrypt$...$...` string from `generate-password-hash.mjs`.
   - `SESSION_SECRET`: a random secret of at least 32 characters (also output by the script).
3. Apply both variables to **Production** (and **Preview** if preview deployments should also be password-protected).
4. **Redeploy** the project in Vercel (**Deployments → Redeploy**) so the new environment variables take effect.

## Changing or Recovering the Website Password

Because the website password is stored as a salted hash in `SITE_PASSWORD_HASH`, there is no public password-reset page. If you need to change or recover the password:

1. Generate a new salted hash locally using:
   ```bash
   node scripts/generate-password-hash.mjs
   ```
2. Copy the new `SITE_PASSWORD_HASH` value.
3. In **Vercel → Settings → Environment Variables**, update `SITE_PASSWORD_HASH` with the new hash (you may optionally rotate `SESSION_SECRET` as well).
4. **Redeploy** the project in Vercel (**Deployments → Redeploy**).

> **Automatic Session Invalidation**: Every session cookie embeds a SHA-256 fingerprint of `SITE_PASSWORD_HASH`. Updating `SITE_PASSWORD_HASH` and redeploying automatically invalidates all previously active 7-day sessions, requiring visitors to sign in with the new password.
