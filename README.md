# Mutuals

See who doesn't follow you back on Instagram, using your own data export.
No login, no password, nothing uploaded.

**[Open Mutuals →](https://cthyuiii.github.io/Mutuals/)**

![Mutuals results: a to-scale diagram of who you follow and who follows you, with the list of accounts that don't follow you back](docs/screenshots/results.png)

Mutuals reads the "Followers and following" files from Instagram's official
data export and draws them as a to-scale diagram with three lists:

- **Don't follow you back**: you follow them, they don't follow you
- **You don't follow back**: they follow you, you don't follow them
- **Mutuals**: you follow each other

Everything runs in the browser. The export is never sent anywhere.

<p>
  <img src="docs/screenshots/home.png" width="68%" alt="Start screen: an empty diagram, the box to add your export, and the step-by-step guide to getting it from Instagram">
  <img src="docs/screenshots/mobile.png" width="28%" alt="Results on a phone: the diagram, three tabs, and the list">
</p>

The screenshots use the built-in sample data; those accounts are made up.

## Why an export and not an API?

Instagram has no public API that returns your followers. Its official API only
serves business and creator tools, and apps that ask for your password log in
as you, which breaks Instagram's rules and can get the account restricted. The
data export is the only official way to get these lists. The page includes a
step-by-step guide; in short:

1. Instagram → profile → menu → **Accounts Center**
2. **Your information and permissions → Export your information → Create export**
3. Choose your profile → **Export to device**
4. **Customize information**: tick only **Followers and following**
5. Date range **All time**, format **JSON** → **Start export**
6. When it's ready, download the `.zip` and add it on the page (no need to unzip)

Mutuals accepts the ZIP itself (including very large or ZIP64 archives, read in
slices) or the loose `following.json` and `followers_*.json` files. HTML-format
exports work too.

## Development

```sh
npm install
npm run dev       # local dev server
npm test          # unit tests (Vitest)
npm run lint      # oxlint
npm run build     # static site in dist/
```

Pushes to `main` deploy to GitHub Pages via `.github/workflows/pages.yml`.
The build uses a relative base path, so `dist/` works from any subpath.

## Layout

| Path | What |
| --- | --- |
| `src/lib/zip.ts` | Minimal ZIP reader (central directory + needed entries only) |
| `src/lib/parse.ts` | Export parsing, comparison, CSV |
| `src/lib/venn.ts` | Area-proportional two-circle diagram geometry |
| `src/App.tsx`, `src/Venn.tsx`, `src/Guide.tsx` | The page |
| `PRODUCT.md` | Product context for design work |

Mutuals isn't affiliated with Instagram or Meta.
