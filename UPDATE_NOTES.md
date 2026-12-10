# The Inner Circle — UI and feedback update

## Run locally
Stop the old server. Copy these files over your existing project (keep your real `.env`, `.git` and existing `node_modules`). The database schema is unchanged. No new npm dependencies were added. Run `npm start` (or `node app.js`). Use the existing `DATABASE_URL`, `SESSION_SECRET`, `MEMBER_SECRET` and a **different** `ADMIN_SECRET` in your `.env`. Do not publish these values. Do not reseed an existing database merely to use this update.

## Changes
- All seven EJS pages styled, common head/header/footer/feedback partials, responsive CSS, original IC SVG favicon/mark; no external images/fonts.
- Flash feedback via `middleware/feedback.js`, using the existing session. Sign-up now redirects to login; successful login, logout, membership, admin promotion, creation and deletion show feedback after redirect. Invalid forms retain non-secret input only. Errors are escaped in EJS.
- Login uses Passport's custom callback and `req.logIn` to give explicit feedback. Password hashing remains bcryptjs. Email normalization is consistent with registration. Generic incorrect-credentials message.
- Fixed the original admin handler checking `MEMBER_SECRET` instead of `ADMIN_SECRET`; protected POST `/join-club` with `isAuthenticated`; ensured admin promotion SQL requires membership and deletion requires both membership and admin privileges. If old test accounts were promoted incorrectly, review their role flags manually; this update does not rewrite existing data.
- Message validation results are now checked, invalid/missing message IDs get appropriate feedback, and deletion reports whether a row was removed. Author and date are removed from the data passed to public/non-member views. Added 404 and generic 500 pages.
- Added `npm start` and `.env.example`. Kept original dependency versions, routes, schema, queries structure, and PostgreSQL session store. SameSite=Lax and HttpOnly cookie settings explicitly applied.

## Verification and limitations
JavaScript syntax checked with `node --check`. An independent minimal template evaluator checked 28 page/role combinations, escaping and empty states. Mocked tests checked the 12 authorization outcomes, flash consumption, and distinct admin code. These are not tests using the real EJS/Express/Passport runtime. npm installation failed because the npm registry could not be reached (DNS EAI_AGAIN), and the local database is not available here. Run the following end-to-end checks locally before deployment:

1. Sign up (valid, invalid, duplicate email, mismatched passwords); log in with correct and incorrect credentials; refresh; log out. Confirm feedback appears once after redirects.
2. As a guest, directly POST to `/messages/new`, `/join-club`, `/join-admin` and a real `/messages/:id/delete`; confirm no protected changes occur.
3. As a non-member, publish a message but verify author/date are absent from HTML; try admin promotion using the correct admin code, verify it is blocked.
4. As a member, verify author/date, try both the member and admin passcodes on the admin page; only the admin passcode should work. Verify non-admin deletion is blocked.
5. As an admin, delete an existing test message, then attempt the same deletion again. Verify correct feedback and database state.
6. Verify mobile layout and all forms in the real app.

This is an educational application, not a production security audit. CSRF tokens, rate limiting and production HTTPS cookie/proxy configuration are not implemented by this update. Verify these before using it with real users.
