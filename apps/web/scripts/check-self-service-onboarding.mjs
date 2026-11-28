import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const start = readFileSync(resolve("app/start/page.tsx"), "utf8");
const onboarding = readFileSync(resolve("app/onboarding/page.tsx"), "utf8");
const api = readFileSync(resolve("lib/api.ts"), "utf8");
const login = readFileSync(resolve("app/login/page.tsx"), "utf8");
const authGate = readFileSync(resolve("components/auth-gate.tsx"), "utf8");
const logout = readFileSync(resolve("app/api/auth/logout/route.ts"), "utf8");
const demo = readFileSync(resolve("components/flyer-survey.tsx"), "utf8");
const gateway = readFileSync(resolve("app/api/[...path]/route.ts"), "utf8");
const publicAuthSources = [start, login, api];

assert.match(start, /identityAuthStartUrl/);
assert.match(start, /provider: "google"/);
assert.match(start, /Sign up with Google/);
assert.match(start, /name="email"/);
assert.match(start, /name="password"/);
assert.match(start, /Or sign up with email and password/);
assert.ok(
  start.indexOf("Sign up with Google") < start.indexOf('name="email"'),
  "Google must be presented before the email/password alternative",
);
assert.match(start, /registerHeardAccount/);
assert.doesNotMatch(start, /needs configuration/i);
assert.doesNotMatch(start, /name="restaurant_name"/);
assert.doesNotMatch(start, /name="location_name"/);
assert.doesNotMatch(start, /organizationName: restaurantName/);
assert.match(start, /Create your account/);
assert.match(start, /components\/public-header/);
assert.doesNotMatch(start, /createLocalRegistration|api\/v1\/auth\/local\/registration/);
assert.doesNotMatch(start, /Passage/);
assert.match(start, /No call or approval required/);
assert.match(start, /\/walkthrough/);
assert.doesNotMatch(start, /contact#walkthrough/);
assert.match(onboarding, /\/api\/v1\/onboarding\/activations/);
assert.match(onboarding, /name="restaurant_name"/);
assert.match(onboarding, /name="location_name"/);
assert.match(onboarding, /google_account_created/);
assert.match(onboarding, /That Google address is new to heard/);
assert.match(onboarding, /idempotencyKey/);
assert.match(onboarding, /\/api\/v1\/survey-campaigns/);
assert.match(onboarding, /\/api\/v1\/feedback-links/);
assert.match(onboarding, /QR generation is temporarily unavailable/);
assert.match(api, /\/api\/v1\/auth\/start/);
assert.match(api, /safeReturnTo/);
assert.match(
  api,
  /getStoredSession\(\)[\s\S]*?typeof window === "undefined" \|\| isProductionAuth\(\)/,
);
assert.match(api, /storeSession\(session: Session\)[\s\S]*?if \(isProductionAuth\(\)\) return;/);
assert.match(login, /identityAuthStartUrl/);
assert.match(login, /provider: "google"/);
assert.match(login, /Continue with Google/);
assert.match(login, /session_expired/);
assert.match(login, /sign-in window expired/);
assert.match(login, /name="email"/);
assert.match(login, /name="password"/);
assert.match(login, /loginHeardAccount/);
assert.ok(
  login.indexOf("Continue with Google") < login.indexOf('name="email"'),
  "Google must be presented before the email/password alternative",
);
assert.doesNotMatch(login, /needs configuration/i);
assert.doesNotMatch(login, /isProductionAuth\(\)\s*\?\s*\([\s\S]{0,500}Continue with Google/);
assert.match(login, /Or sign in with email and password/);
assert.match(login, /Sign in/);
assert.match(login, /components\/public-header/);
assert.doesNotMatch(login, /createLocalSession|api\/v1\/auth\/local\/session/);
assert.doesNotMatch(login, /Passage/);
for (const source of publicAuthSources) {
  assert.doesNotMatch(source, /auth\/passage/i);
}
assert.match(api, /resolveSession/);
assert.match(authGate, /resolveSession/);
assert.match(authGate, /requireOnboardingComplete/);
assert.match(logout, /heard_session/);
assert.match(gateway, /"cookie"/);
assert.doesNotMatch(
  api,
  /createPassageAuthRequest|exchangePassageCode|oauth\/token|heard-passage-pkce/,
);
assert.match(api, /provider\?: "google"/);
assert.doesNotMatch(start, /sessionStorage\.setItem\("heard-passage/);
assert.doesNotMatch(login, /sessionStorage\.setItem\("heard-passage/);
assert.match(demo, /\/register\?source=guest_demo/);
assert.match(gateway, /"idempotency-key"/);

console.log("Self-service onboarding contract and conversion paths verified.");
