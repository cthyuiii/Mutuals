# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + a framework (user's choice). Framework delegated: React + TypeScript, chosen as the most widely known option for a small single-page tool; Vitest for tests, ESLint for lint, to satisfy the repo CI's `npm run lint` / `npm test` steps. Static build, no server.

## Users

Anyone with an Instagram account, including non-technical people sent a link by a friend. They want to know who doesn't follow them back, usually on a phone, often mid-scroll on Instagram itself.

## Product Purpose

Mutuals compares the "followers" and "following" lists from a person's own Instagram data export and shows three lists: not following you back, fans (follow you, you don't follow back), and mutuals. Success: a first-time visitor gets their export, drops it in, and reads the result without help.

## Positioning

No login, no password, no API, no upload to a server. Instagram offers no public API for follower lists, so third-party "unfollower" apps ask for credentials and risk the account. Mutuals reads only the official export file, entirely in the browser.

## Operating Context

The data comes from Meta's Accounts Center → "Download your information". The export takes minutes to hours to be ready and arrives as a ZIP (JSON or HTML format). Followers are split across `followers_1.json`, `followers_2.json`, … inside `connections/followers_and_following/`. The guide for getting the export is part of the product, not an afterthought.

## Capabilities and Constraints

- Accepts the downloaded ZIP directly, or the individual JSON/HTML files.
- Parses both Meta shapes (top-level dict `relationships_following`, top-level array for followers); username from `title`, then `string_list_data[0].value`, then the `href`.
- Lists link to each profile; results can be downloaded as CSV.
- A Python CLI (`instagram_follow_analyzer.py`) exists locally but is gitignored, not shipped.
- Data never leaves the device; nothing is stored.

## Brand Commitments

Name: **Mutuals**. Must not imitate Instagram's or Meta's branding, logo, or gradient.

## Evidence on Hand

None. No users, testimonials, or stats exist; do not invent any.

## Product Principles

1. Privacy is the product: never ask for credentials, never send data anywhere.
2. The guide is the hardest part of the job; make getting the export foolproof.
3. Say plainly what a list means; an unfollow is a social moment, not a scoreboard.

## Accessibility & Inclusion

Mobile-first; usable with keyboard and screen reader; no information by colour alone.
