# 09 · App hardening: auth, cost, and legal exposure

The checklist for a project that has **accounts, a database, or metered spend**. It exists because
those three surfaces are where a mistake stops being a design problem and becomes someone else's
money or someone else's data.

**Apply it by classification, not by reflex.** Per [07 §0](07-house-rules.md), label every item
REQUIRED / RECOMMENDED / CONDITIONAL / NOT APPLICABLE against what the project actually is. A static
site has no login, no tables, and no compute bill; running this list against one produces exactly the
invented infrastructure 07 §0 forbids. Most items below are CONDITIONAL by nature: they apply **if
and only if** the surface exists.

---

## A · Accounts and sessions

### A1. Session tokens never live in `localStorage`
Anything JavaScript can read, injected JavaScript can steal, and one XSS then equals full account
takeover with no password. Put the session in a cookie the page cannot read: `HttpOnly`, `Secure`,
and `SameSite`. Choose the `SameSite` value deliberately: `Strict` is the safest default but breaks
return-from-redirect flows (OAuth callbacks, email magic links), so `Lax` is usually correct for a
session cookie and `Strict` for anything that performs a state change on its own. Scope with
`Path` and a host-only cookie rather than a wildcard `Domain`. Rotate the session id on login and on
privilege change to kill session fixation.

### A2. Authorization is decided on the server, every time
A hidden nav item is a UX decision, not a permission. Assume every client-side check is absent and
every endpoint is called directly with a forged body. Each request re-derives identity from the
session and re-checks **ownership of the specific record**, not just "is logged in" and not just
"is admin". The common breach is not a missing login wall, it is an authenticated user passing
someone else's id (IDOR).

### A3. Second factor: TOTP first, SMS last
Prefer TOTP (RFC 6238, any authenticator app): no carrier, no per-message cost, no delivery
failure. SMS is the weakest common second factor because a SIM swap defeats it, and it drags the
whole of **B4** onto you. Whatever you pick: issue single-use recovery codes at enrolment (a second
factor with no recovery path is a support queue and an account-loss generator), rate-limit code
verification as hard as the password (**A4**), and bind the code to the session attempt so a
verified code cannot be replayed.

### A4. Rate-limit authentication, and do it on two keys
`/login`, `/password-reset`, `/register`, and the 2FA verify endpoint. Throttle on **IP and on
account identifier** together: IP-only lets a botnet spray one account, account-only lets one IP
spray every account. Two design points people miss:
- **Do not leak which accounts exist.** Same response body and roughly the same timing whether or
  not the address is registered, on both login and password reset.
- **A hard lockout is a denial of service against your own user.** An attacker who knows an email
  can lock its owner out on demand. Prefer escalating delay plus a challenge over a fixed
  "locked for 10 minutes", and never lock an account purely on failures from an unseen IP.

### A5. Password rules: length and a breach check, not a character zoo
Enforce on the **server**; client rules are hints. Set a real minimum length (12+ is a reasonable
product choice) and a generous maximum (64+), accept the full Unicode range including spaces, and
**do not mandate composition classes or scheduled rotation**. This is a deliberate departure from
the common "upper + lower + number + symbol" rule: NIST SP 800-63B advises against composition and
rotation mandates because in practice they push people to `Password1!` and to predictable
increments, which lowers real entropy while feeling stricter. What actually helps is rejecting
already-breached and obviously weak choices:
- Check against a breach corpus using the **k-anonymity range API** (send only the first 5
  characters of the SHA-1, compare suffixes locally). Never send the password, and never send its
  full hash, to anyone.
- Reject site-specific obvious strings (the product name, the user's own email local-part).
- Store with a memory-hard KDF (argon2id, or bcrypt/scrypt with current parameters). Never SHA-family alone.

---

## B · Cost and legal exposure

### B1. Metered spend needs a cap that acts, not an email
An alert is a notification; a bill is a fact. For anything billed by request, bandwidth, or compute:
cache aggressively at the edge, put a WAF and rate limits in front of the expensive paths, and set a
budget control that **pauses or throttles the service**, not one that sends mail at 3am. An 80%
notice with no enforcement is how a hobby project becomes a five-figure invoice overnight. Also cap
per-object size and per-IP concurrency, because a single large object served a million times is the
same failure as a million requests.

### B2. Runaway execution
Audit for recursion with no base case, loops whose exit depends on remote data, and retries with no
ceiling. Then add the belt and braces: a hard iteration cap, an execution timeout below the
platform's own, and a circuit breaker that opens after N consecutive failures instead of retrying
forever. The specific serverless footgun worth naming: **a function that writes to a table whose
write triggers the same function**. It looks like ordinary event plumbing and it bills like an
infinite loop.

### B3. Row Level Security is default-deny or it is decoration
If the database exposes a client-facing API (Supabase and friends), RLS on **every** table, with no
exceptions for "internal" ones. Enabling RLS with no policy denies everything, which is the correct
starting point; add the narrowest policy that makes the feature work, usually scoped to the
authenticated subject's own rows. Two rules:
- **No public read on user or profile tables.** That is the classic leak, and it is usually
  introduced deliberately during a demo and never removed.
- **Separate the policies per operation.** A permissive `USING` clause that also governs writes
  hands an attacker row creation.
Prove it rather than assume it: query each table with the anonymous key expecting zero rows, then
with one user's token while asking for another user's id, expecting zero rows. A policy nobody has
tried to defeat is untested.

### B4. SMS is a compliance obligation, not a feature toggle
Do not ship outbound SMS until consent is genuinely in place: **prior express written consent**
captured per recipient, the exact disclosure text stored alongside the timestamp, double opt-in, a
working STOP/unsubscribe path, and quiet-hours handling. Under 47 U.S.C. § 227 the statutory damages
are **per message**, in the hundreds of dollars, and they multiply by every recipient in the send.
We are not lawyers: treat this as a reason to get advice before launching, not as compliance advice
itself, and flag any legal specifics as placeholders for review (07 §13).

### B5. Accessibility is also liability
Covered by [06-compliance](06-compliance.md) and 07 §8; it belongs here only to say why it is not
optional. Inaccessible commerce and service sites draw demand letters, and the frequent findings are
the cheap ones to prevent: keyboard-unreachable controls, missing or decorative-only alt text,
unlabelled form fields, contrast below WCAG AA, and focus states removed for looks. Fix them because
they exclude people; the legal exposure is simply the second reason.

---

## C · What this file does **not** change

Security and cost rules do not get to redesign the product, and a tool recommendation does not
outrank the owner's directive. [07-house-rules](07-house-rules.md) remains the source of truth.

- **Component sources.** 07 §5 already permits researching components (including via the 21st.dev
  MCP) on one condition: inspect the code, check accessibility, licensing and bundle impact, strip
  the effects, and adapt it to the existing design language. A third-party component must not
  dictate the design. Naming additional component or animation libraries does not adopt them, and
  none of them override 07 §3, which still rules out shadcn/Radix/Tailwind components shipped
  as-is, rounded-everything, generic glassmorphism, bento grids, Lucide icons, decorative hover
  animation, and motion that exists to look modern.
- **Stack.** A stack is chosen from the project's requirements (02-taste), not from a list of
  what is currently fashionable. In particular, **do not introduce a backend, a database, or an
  auth provider into a static project** (07 §0). If there is no login, Part A is NOT APPLICABLE and
  adding one to satisfy this checklist is the error, not the fix.
- **Proof.** Nothing here is done because the code looks right. Auth and rate-limit changes are
  verified by exercising them (a real 6th attempt inside the window must fail), and UI changes are
  still verified in a real browser per non-negotiable 6.

---

## Current surfaces, classified

Recorded so nobody re-derives it. Re-classify when a project gains a surface.

| Surface | Auth | Database | Metered spend | Verdict |
|---|---|---|---|---|
| arxos.uk (static, Workers assets) | none | none | bandwidth only | A: NOT APPLICABLE · B1/B2: RECOMMENDED · B5: REQUIRED |
| oxborn3.com (static, Pages) | none | none | bandwidth only | A: NOT APPLICABLE · B1: RECOMMENDED · B5: REQUIRED |
| jungle (Pages + `_worker.js` API route) | none | none | worker requests | A: NOT APPLICABLE · **B1/B2: REQUIRED** (it proxies an upstream API and can be called in a loop) · B5: REQUIRED |

The one item with real teeth today is **B1 on the jungle worker**: an unauthenticated route that
calls a paid upstream is the cheapest thing on this list to abuse, and edge caching plus a rate
limit is the whole fix.
