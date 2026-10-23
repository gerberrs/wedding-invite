# Wedding e-invite

A single-page wedding invitation: intro screen, scroll-driven photo collage, love story, live countdown, venue, RSVP form (saved to a Google Sheet) and a closing quote.

Built with Vite, React, TypeScript, Tailwind CSS, GSAP ScrollTrigger and Lenis. Mobile-first, respects "reduce motion" settings, and deploys to Vercel as a static site.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # preview the production build
```

Requires Node 20.19+ or 22.12+.

---

## 1. Edit the details: `src/config.ts`

Everything you need to change is in **`src/config.ts`**. You shouldn't need to touch any other file.

| Field | What it is |
| --- | --- |
| `couple.partnerOne`, `couple.partnerTwo` | Names, shown in the intro, hero, date section and footer |
| `date` | Ceremony date and time in ISO format **with the venue's UTC offset**, e.g. `2027-07-23T16:00:00+08:00`. The countdown counts to this moment. |
| `timeZone` | Time zone used to display the date, e.g. `Asia/Manila` |
| `venue.name`, `venue.address` | Shown under the venue photo |
| `venue.mapsUrl` | Optional Google Maps link for "Get directions". If empty, one is built from the name and address. |
| `inviteLine` | The line that darkens word by word as you scroll |
| `story.heading`, `story.text` | Love story heading and a short paragraph |
| `story.photos` | 5–6 polaroids. The first one is on top. `caption` is optional. |
| `quote` | Closing quote over the black-and-white photo |
| `rsvp.deadline` | Reply-by date, `YYYY-MM-DD` |
| `rsvp.maxGuests` | Max guests per reply |
| `rsvp.scriptUrl` | Your Google Apps Script web app URL (step 3) |
| `images.*` | Hero, the 4 collage photos, the date polaroid, the closing photo |
| `music` | Path to optional background music (step 4) |
| `meta.*` | Page title, description and preview image for link sharing (step 5) |

Text is styled in lowercase by design, so you can write it normally.

## 2. Add your photos: `public/images/`

1. Put your photos in **`public/images/`**, e.g. `public/images/hero.jpg`.
2. Point `config.ts` at them with paths that start at `/images/`:
   ```ts
   hero: { src: '/images/hero.jpg', alt: 'Amelia and Julian at the beach' },
   ```
3. Write a short `alt` for each photo (read aloud by screen readers).

Tips for fast loading on phones:

- **Resize before adding.** About **1600px** on the long side for the hero, venue and closing photos, and **800–1000px** for polaroids. Export as JPEG (quality ~80) or WebP. Aim for under ~300 KB each. [Squoosh](https://squoosh.app) does this in the browser.
- Hero, venue and closing photos look best in **landscape**. Polaroids are cropped to **4:5 portrait**.
- The closing photo is turned black and white automatically.
- Photos below the first screen load lazily as guests scroll.

## 3. RSVPs to Google Sheets

The form sends each reply to a Google Apps Script web app, which adds a row to your sheet. It's free and needs no server.

1. Create a new Google Sheet (e.g. "Wedding RSVPs").
2. In the sheet, open **Extensions → Apps Script**.
3. Delete the sample code, paste in everything from **[`docs/google-apps-script.js`](docs/google-apps-script.js)**, and click **Save**.
4. Click **Deploy → New deployment**.
   - Click the gear icon next to "Select type" and choose **Web app**.
   - **Execute as:** Me
   - **Who has access:** **Anyone** (this is required so guests can submit without a Google account)
   - Click **Deploy**, then **Authorize access** and approve the permissions. If you see "Google hasn't verified this app", click **Advanced → Go to (project name)**. It's your own script.
5. Copy the **Web app URL** (it ends in `/exec`) and paste it into `config.ts`:
   ```ts
   rsvp: { ..., scriptUrl: 'https://script.google.com/macros/s/XXXXXXXX/exec' },
   ```
6. Test it: submit the form on your site. A new **RSVPs** tab appears with a header row and your reply.

Each row has: submitted at, full name, email, attending, guests, dietary notes, message.

**If you change the script later**, use **Deploy → Manage deployments → (pencil) Edit → Version: New version → Deploy**. That keeps the same URL. Creating a *new* deployment gives a new URL, which you'd need to paste into `config.ts` again.

Until `scriptUrl` is set, the form shows an error instead of pretending to send, so no replies get lost.

## 4. Background music (optional)

Put an MP3 at **`public/music.mp3`**. A small music button appears in the bottom-right corner. Music is **off by default** and only plays when a guest taps the button. If the file isn't there, the button is hidden.

## 5. Link preview (Messenger, WhatsApp, etc.)

The page title and Open Graph tags are generated from `config.meta` at build time:

- `meta.title`: e.g. `Amelia & Julian · July 23, 2027`
- `meta.description`: one or two sentences
- `meta.image`: preview image, ideally **1200×630** JPEG. Use a full URL, or a `/images/...` path.
- `meta.siteUrl`: your live address, e.g. `https://amelia-and-julian.vercel.app`. Required for `/images/...` preview paths to work. On Vercel it falls back to your production domain automatically, but setting it is safest.

After deploying, paste your link into the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) and click **Scrape Again** to refresh Messenger's cached preview.

## 6. Deploy on Vercel

1. Push this repo to GitHub (already done if you're reading this there).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel detects **Vite** automatically. Keep the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. You'll get a URL like `https://wedding-invite-xxxx.vercel.app`.
5. Optional: rename the project or add a custom domain under **Settings → Domains**, then update `meta.siteUrl`.

Every push to `main` redeploys automatically. Changing `config.ts` and pushing is all it takes to update the site.

---

## How it's put together

```
src/
  config.ts              ← all editable content
  App.tsx                ← section order, Lenis smooth scroll, scroll lock until "enter"
  components/
    Intro.tsx            1. typing intro overlay
    HeroCollage.tsx      2–3. hero photo → pinned collage
    InviteLine.tsx       4. word-by-word reveal
    LoveStory.tsx        5. pinned polaroid stack
    DateCountdown.tsx    6. date, live countdown, confetti
    Venue.tsx            7. venue photo with torn edges, directions
    Rsvp.tsx             7. RSVP form → Google Apps Script
    Closing.tsx          8. black-and-white photo + quote, footer
    MusicToggle.tsx      optional music button
  lib/                   gsap setup, image srcsets, date formatting
docs/google-apps-script.js
```

- Scroll animations are GSAP ScrollTrigger timelines scrubbed to the scroll position. Lenis smooths wheel scrolling on desktop; phones keep native scrolling.
- With "reduce motion" turned on (iOS: Settings → Accessibility → Motion), the site shows every section statically, with no pinning or animation.
- The placeholder photos come from [picsum.photos](https://picsum.photos) and are random. Replace them before sharing.
