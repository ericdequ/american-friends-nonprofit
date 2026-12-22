# American Friends for Ukraine: website

A one-page site for taking donations and showing the projects we fund.

## Run it on your computer

```bash
npm install     # first time only
npm run dev
```

Then open http://localhost:3000.

---

## ✅ Information we still need

**For the board:** [`BOARD-INFO-NEEDED.md`](BOARD-INFO-NEEDED.md) is a plain-language version of this list, with the decisions the board needs to make. Send them that file.

Everything below is a placeholder on the site right now. Each item lists **what we need**, **where it shows up**, and **the line to edit** in [`content/site.ts`](content/site.ts).

### 🔴 Needed before launch

| # | What we need | Where it shows on the site | Edit in `content/site.ts` |
| --- | --- | --- | --- |
| 1 | **Donation page link** (Zeffy, Givebutter, Donorbox, PayPal Giving Fund, etc.) and the **name of that company** | "Donate now", the $25–$500 buttons, "Other amount". The name shows on the "Privacy and cookies" page | `donate.primaryUrl` and `donate.options` → "Give online" `url`, plus `donate.provider` |
| 2 | **Monthly giving link** (often the same platform) | "Start monthly gift" button | `donate.options` → "Give monthly" `url` |
| 3 | **501(c)(3) status**: pending or approved | Donate section + footer legal line | `legal.taxStatus` (`"pending"` or `"approved"`) |
| 4 | **EIN** (federal tax ID, format XX-XXXXXXX) | Donate section + footer | `legal.ein` |
| 5 | **Board-approved mission statement** | "Our mission" section | `mission.statement` (currently a draft) |
| 6 | **Contact email** | Footer, "Email us" button | `EMAIL` near the top |
| 7 | **Mailing address** for checks | Donate section + footer | `mailingAddress` |
| 8 | **Partner organization name** (Luke's organization) | Project cards + "Our partner on the ground" | `partner.name` and each project's `partner` |
| 9 | **Partner description**: who they are, how long they've worked, what they do | "Our partner on the ground" | `partner.body` |
| 10 | **Board members**: names and roles | "Our board" | `team` |
| 11 | **Confirm the tax-deductible FAQ answer** with your accountant | FAQ | `faq` → first answer (remove "[Confirm before launch]") |

### 🟡 Medical Supply Caravan details

| # | What we need | Edit in `content/site.ts` |
| --- | --- | --- |
| 12 | Fundraising goal (e.g. "$25,000 goal") | `projects` → caravan `goal` |
| 13 | Dates and route (where it starts and which cities it reaches) | `projects` → caravan `body` |
| 14 | A caravan photo (a photo from an earlier aid delivery is shown for now) | Put it in `public/actual/`, then set the caravan's `image: "/actual/photo-name.jpg"` |
| 15 | Status once it starts: `"Upcoming"`, `"Active"` or `"Completed"` | `projects` → caravan `status` |

### 🟢 Nice to have

| # | What we need | Edit in `content/site.ts` |
| --- | --- | --- |
| 16 | Domain name (e.g. americanfriendsforukraine.org) | `siteUrl` |
| 17 | Second project: title, one or two sentences, goal | `projects` → "[Next project]" (or delete that block) |
| 18 | Partner's website | `partner.url` |
| 19 | Share of donations that goes to projects (e.g. "volunteer-run, 95% to projects") | `faq` → last answer |
| 20 | Social media links (Instagram, Facebook, X, LinkedIn) | `social` |
| 21 | Board photos (optional; the site shows initials until then) | ask your web person to add |
| 22 | Final logo, if it changes | replace `public/images/logo.webp` (same file name) |
| 23 | Google Search Console verification code (see "Google & link sharing" below) | `seo.googleVerification` |
| 24 | X / Twitter handle, if you make one | `seo.twitterHandle` |
| 25 | Check the photo captions are accurate, and add places or dates if you know them | `content/gallery.ts` (not `site.ts`) |
| 26 | Who took the "Why it matters" photos (volunteers or partners?) | `impact.body` |

**At launch:** set `showPreviewBanner: false` to remove the "Preview site" bar at the top.

---

## How to change things

**All text and links live in [`content/site.ts`](content/site.ts).** You don't need to edit any other file.

- Text in `[square brackets]` is a placeholder that still needs real info.
- Any link left as `""` shows a "Coming soon" button instead of a broken link.
- To add a project, FAQ or board member: copy one `{ ... }` block, paste it below, and change the text. Mind the commas.

**To swap a picture:** every photo on the site is a real photo from `public/actual/`, picked by file name (see the table under "Real photos" below). Change the name in `content/site.ts` or `content/gallery.ts`. Each big photo also has an `imageFocus` setting that picks which part stays in view when it's cropped: `"50% 30%"` means centered, upper third.

The earlier AI illustrations (`public/images/hero.webp`, `volunteers.webp`, `logo.webp` and the PNGs in `public/`) are no longer shown on the site. They're kept in case you want them back. `logo.webp` is still sent to Google as the organization's logo.

| File | Used for |
| --- | --- |
| `app/opengraph-image.tsx` | Preview card when the link is shared in texts, Facebook, LinkedIn, WhatsApp, etc. (1200×630) |
| `app/twitter-image.tsx` | Same preview card for X / Twitter |
| `app/ShareImage.tsx` | Shared brand-only card layout; each route exports its screen-reader description |

The original full-size artwork is kept in `public/` with its original file names, as `.webp` (about 10× smaller than the PNGs). To add a new photo, convert it to WebP first (e.g. at squoosh.app), or drop in a JPG/PNG and it still works.

**Real photos** are picked by file name. To swap one, change the name where it's listed below.

| Where on the site | Edit in | Files |
| --- | --- | --- |
| Big photo at the top | `content/site.ts` → `hero.image` | `public/actual/team-volunteers-with-stacked-aid-boxes-privacy.jpg` |
| Photo next to the mission statement | `content/site.ts` → `mission.image` | `public/actual/aid-volunteer-with-flag-at-unloaded-truck.jpg` |
| "How it works" photo | `content/site.ts` → `stepsImage` | `public/actual/team-volunteers-with-stacked-aid-boxes-privacy.jpg` |
| "Why it matters" (4 photos of war damage) | `content/site.ts` → `impact.photos` | `public/actual/damage-*.jpg` |
| Photo gallery: "Photos from Ukraine" on the home page and the `/gallery` page | `content/gallery.ts` | `public/actual/` (approved photos only) |
| Medical Supply Caravan card | `content/site.ts` → `projects` → `image` | `public/actual/aid-semi-truck-loaded-with-supplies.jpg` |
| Picture under the partner name | `content/site.ts` → `partner.image` | `public/stock/us-and-ukraine-flags-on-poles.jpg` |
| Picture next to the FAQ (computers only) | `content/site.ts` → `faqImage` | `public/stock/helping-hands-with-ukraine-flag.jpg` |
| "Spread the word" band | `content/site.ts` → `share` | `public/stock/stand-with-ukraine-ribbon-heart-banner.jpg` |
| Faint flag background in the Donate section | `app/page.tsx` | `public/stock/us-and-ukraine-flags-blended.jpg` |
| Link preview when `/gallery` is shared | — | `app/gallery/opengraph-image.tsx`, `app/gallery/twitter-image.tsx` (1200×630) |

### Media privacy

The hero, "How it works" section, and gallery use the privacy-edited group photo. Luke at the far left remains visible; the four other visible faces are blurred. The unedited group photo, its unused alternate, the logo-bearing van photo, and the van-loading video/poster are not shipped in `public/`. Keep these originals out of future deployments. The four social-preview routes use brand-only cards.

These changes do not remove prior Git history, old deployment URLs, or copies already cached by social networks or browsers. After deployment, verify old asset URLs no longer serve the media and refresh cached social previews where needed.

Run `npm run test:media`, `npm run lint`, and `npm run build` before publishing. Review the group photo at full size as well as its cropped placements.

### Privacy and cookies page (`/privacy`)

Every page links to `/privacy#cookies` as "Privacy and cookies". The page says what the site's code does: what it collects, what it keeps in the browser, and which outside companies are involved. Its donation wording follows `donate` in `content/site.ts`: "not open yet" while no link is set, and the company named in `donate.provider` once one is.

The page speaks in the organization's name, so the board should read and approve it before launch. If you add anything that changes what it says (a contact form, a sign-up, visitor statistics, an embedded video or map), update `app/privacy/page.tsx` in the same change. `npm run test:privacy` fails if the page or a link to it goes missing, if a font from Google, analytics or browser storage is added, or if a donation link is set without `donate.provider`. Run it before publishing, with the checks above.

### Photo gallery (`content/gallery.ts`)

The home page shows the first 8 photos, plus a yellow "Donate" tile. The `/gallery` page shows them all. Both have filter buttons (All, Relief & rebuilding, The damage), and tapping a photo opens a full-screen viewer with **Share** and **Donate** buttons.

- **Add a photo:** put it in `public/actual/`, then copy one `{ ... }` block in `content/gallery.ts` and change `src`, `alt`, `caption` and `category` (`"relief"` or `"damage"`).
- **Order:** photos show in the order they're listed. The first one shows big.
- **Share links:** every photo has its own link, made from its file name, e.g. `/gallery#damage-burned-cars`. `/gallery#damage` and `/gallery#relief` open the gallery with that filter on.

### Photo library (`public/actual/` and `public/stock/`)

**`public/actual/`**: real photos from Ukraine, named for what they show. The first word groups them:

| Starts with | What's in it |
| --- | --- |
| `aid-` | Trucks, vans and boxes of supplies being loaded and delivered |
| `team-` | Volunteers with supplies, at dinner, in safety gear |
| `training-` | First-aid training |
| `cleanup-` | Clearing old mattresses and furniture out of a building in the snow |
| `damage-` | Burned shopping centers, offices, apartment blocks, homes and cars |
| `kyiv-` | The display of destroyed Russian vehicles on St. Michael's Square |
| `mosque-` | A mosque with strike damage (craters, broken ceiling) |
| `memorial-`, `city-`, `misc-` | A street memorial, street views, a power-cut schedule screenshot |

Before using these on the site:

- `team-building-wooden-frames-WATERMARKED.jpg` has a photographer's watermark. Get permission, or don't use it.
- `mosque-people-praying.jpg` shows people at prayer, and `memorial-toys-and-candles-on-rubble.jpg` is a memorial with children's toys. Both are sensitive; ask before using them.
- Faces are recognizable in the `team-`, `aid-` and `training-` photos. Check that the people shown are OK with being on the site.

The raw videos are in `public/actual/videos/` and are **not** in git (about 26 MB). The van-loading video and its poster have been withdrawn from the website. Do not re-add them without approval. Don't publish the two files named `DO-NOT-USE-…`: one shows a strike, and one is TV news footage with a channel's watermark.

**`public/stock/`**: stock images. They're tiny (240 pixels tall), so they look blurry at any real size, which is why the big spots use real photos instead. The stock images only fill small spaces, where the low resolution doesn't show. To use them bigger, download the full-size versions from the stock site and check the license. The two camouflage-net images (`*-camouflage-net.jpg`) show military support, which doesn't fit a humanitarian charity.

The original WhatsApp zips and exact duplicates are in `originals/` (not in git). `originals/rename-log.tsv` lists each file's old and new name.

**Stays PNG on purpose:** `app/icon.png` and `app/apple-icon.png`. Browser tabs and iPhones need these formats. The `opengraph-image.tsx` and `twitter-image.tsx` routes generate brand-only PNG link previews without withdrawn photos.

### Brand SVGs (`public/brand/`)

Crisp vector versions of the logo that look sharp at any size. Use these for print, social profiles, email signatures, etc.

| File | What it is | Used on the site |
| --- | --- | --- |
| `mark.svg` | Heart of the U.S. and Ukrainian flags with gold stars | Header logo |
| `logo-horizontal.svg` | Heart + "American Friends for Ukraine", for light backgrounds | — (for print, email, partners) |
| `logo-horizontal-white.svg` | Same, for dark backgrounds | Footer |
| `aid-box.svg` | Aid box with a heart | Project cards with no photo yet |
| `flag-wave.svg` | Blue and yellow wave | Bottom of the donate section |
| `mark.webp`, `mark-192.webp`, `mark-maskable.webp` | WebP copies of the heart | Google logo, phone home-screen icon |
| `app/icon.svg`, `app/icon.png`, `app/apple-icon.png` | Heart without stars | Browser tab, iPhone home screen |

The original Next.js starter file names in `public/` are kept, now with brand artwork:

| File | Was | Now |
| --- | --- | --- |
| `public/next.svg` | Next.js wordmark | "American Friends for Ukraine" wordmark |
| `public/vercel.svg` | Vercel triangle | Heart logo |
| `public/file.svg` | File icon | Aid box |
| `public/globe.svg` | Globe icon | Globe in Ukraine colors with a heart pin |
| `public/window.svg` | Browser window icon | Browser window showing the heart logo |

## Google & link sharing

Already set up, nothing to install:

- **Google:** page title and description, a sitemap (`/sitemap.xml`), `robots.txt`, a canonical link, and structured data that tells Google this is a nonprofit (name, logo, contact, donate link, FAQ). Placeholder values in `[brackets]` are left out of the structured data automatically.
- **Link previews:** sharing the link in iMessage, WhatsApp, Facebook, LinkedIn, Slack or X shows the preview card, title and description.
- **Phones:** "Add to Home Screen" uses the heart icon and brand colors.

Edit the Google title and description in `content/site.ts` under `seo`.

**After launch (10 minutes):**
1. Set `siteUrl` in `content/site.ts` to your real domain. On Vercel, preview links already work before you have a domain.
2. Go to [Google Search Console](https://search.google.com/search-console), add your domain, and verify it: copy the code from the "HTML tag" option into `seo.googleVerification`, redeploy, then click Verify.
3. In Search Console, open **Sitemaps** and submit `sitemap.xml`.
4. Check the preview card with the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) and [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/). They also clear old cached previews.
5. Check the structured data with Google's [Rich Results Test](https://search.google.com/test/rich-results).
6. Create a free [Google Business Profile](https://business.google.com) for the organization. It helps people find you when they search your name.

**Colors** live at the top of `app/globals.css`.

## Donations

Every Donate button on the site opens the **donation pop-up**: a centered card on computers and a slide-up sheet on phones.

**Connecting your donation platform** (in `content/site.ts` → `donate`). Fill in **one** of these:

| Option | What to paste | Works with |
| --- | --- | --- |
| A. `embedCode` | The full "embed" / "widget" code your platform gives you (`<script>` + `<div>` or `<iframe>`) | Givebutter widgets, Donorbox, Classy, Zeffy, Every.org, PayPal Donate SDK, Fundraise Up, most others |
| B. `embedUrl` | Just the address inside the platform's `<iframe src="...">` | Zeffy, Donorbox, Givebutter, Every.org, GoFundMe Pro |
| C. `primaryUrl` | A plain checkout link | Anything, including PayPal, Stripe Payment Links, Venmo, Cash App |

- With **A or B**, the platform's own form shows inside the pop-up. It only loads when someone opens the pop-up, so the page stays fast.
- With **C**, the pop-up shows amount buttons and a "Donate $100 →" button that opens your link in a new tab. Add `monthlyUrl` for a One-time / Monthly switch, and `amountParam` if your platform can pre-fill the amount.
- With **nothing filled in** (right now), the pop-up shows "Online giving opens soon" with mail-a-check and email options.
- Edit the **"What a gift can do"** lines under `impact`. They're marked [Example] until the board confirms real figures.

**Sharing the donation form:**

| Link | What it does |
| --- | --- |
| `yoursite.org/donate` | A standalone donation page. Best for social media posts, Instagram "link in bio", QR codes and emails. |
| `yoursite.org/#give` | Opens the site with the donation pop-up already open. |
| ⧉ button in the pop-up | Opens the donation form in its own small window. |

The pop-up and `/donate` page also have share buttons: copy link, the phone's share menu, WhatsApp, Facebook, X, text message and email.

**Making any new button open the pop-up:** give the link `href="/donate"` and a `data-donate` attribute. `data-donate="Medical Supply Caravan"` shows what the gift supports, and `data-amount="50"` pre-selects $50.

## Animations and speed

- **On load:** the headline appears word by word, then the text, buttons and illustration follow.
- **On scroll:** every section has an entrance and an exit. Headings slide up with a small accent line drawing in, images open up from a rounded window, cards stagger in one after another, flag stripes draw across, and items gently fade out as they leave the top of the screen.
- **Extras:** a blue and yellow progress bar runs along the top, a floating ♥ Donate button appears once you scroll past the top, and cards lift on hover.
- **Speed:** it's all CSS with no animation library. The page is about 390 KB, and on a slow 4G phone the main image shows in under 2 seconds.
- **Reduced motion:** people who turn on "reduce motion" in their phone or computer settings see no animation.
- **Firefox:** it gets the same entrances and exits through a small backup script (`app/ScrollFx.tsx`).

## Put it online

Easiest: push this folder to GitHub, import it at vercel.com (free), then connect your domain in Vercel's settings.
