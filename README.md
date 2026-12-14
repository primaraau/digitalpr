# digitalpr.com.au

The DigitalPR website (research by Primara Research): one page and the privacy policy, rebuilt off Webflow (Dec 2026). It keeps DigitalPR's own look (orange, yellow and purple on cream, pixel icons) set in Urbane throughout (licensed for web) and changes the message, from "backlinks that rock" to digital PR built on original research: earned media, the client's own channels, and AI search.

Astro, static HTML, hosted on Netlify. Most of the page ships no JavaScript; the lead form has one small script.

```
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npx astro preview  # serve dist/ locally
```

## Where things are

- `src/pages/index.astro`: the page, top to bottom. Its styles sit at the bottom of the file.
- `src/lib/content.ts`: coverage cards, testimonials and FAQs. Edit words here, not in the layout.
- `src/lib/site.ts`: phone, address, socials, GTM container, the Clip endpoint and the booking link.
- `src/components/LeadForm.astro`: the enquiry form.
- `src/pages/privacy-policy/`: carried over from Webflow, with two additions (see Open).

## Leads

The form posts to Clip's existing public endpoint, `https://clip.primara.com.au/.netlify/functions/submit-lead`, with `form_type: 'digitalpr'`, exactly as `clip.primara.com.au/lead/digitalpr` does. So a lead gets the DigitalPR welcome email and SMS, the Slack card, and the DigitalPR nurture sequence. No Clip change was needed: that endpoint already allows any origin.

- `?source=...` on the page address becomes the CRM source (as on Clip's own form); without it Clip files the lead as `digitalpr-form`. Use it on Google Ads and LinkedIn links, for example `?source=google-ads-digital-pr`.
- UTM tags, gclid and the referring site are added to the lead's note.
- If Clip refuses or cannot be reached, the visitor's email app opens with everything filled in, to robert@primara.com.au. The form is never a dead end.
- `PUBLIC_CLIP_ORIGIN` overrides the Clip host for testing against a Clip deploy preview.
- Clip's `dry_run` was tested from this build on 14 Dec 2026: database, Slack and Resend all reported ok.

## Live coverage

The ticker under the header, the masthead grid and the latest coverage board are all built from Relay's public feeds at build time (`src/lib/coverage.ts`), joined on release id so every placement has its client. Nothing is fetched in the browser.

- **Masthead grid:** a fixed list in `src/components/MastheadWall.astro`, in the order Robert chose (14 Dec 2026), not computed from coverage. Edit `GRID` to change it.
- **Mastheads:** names, ranking and logos come from `src/lib/mastheads.ts` and `src/assets/outlets/`, copied from the primara.com.au repo so both sites agree. A new logo is a one-file drop in `src/assets/outlets/<key>.webp`.
- **Clients:** `src/lib/clients.ts` sets the name each client is shown under on the latest coverage board, keyed by Relay's client name, and holds the Google review quotes for the hero. Any quote that names Primara is never shown (`showQuote`). Robert approved naming clients on this site (14 Dec 2026). There are no per-client cards or counts: Robert dropped them (14 Dec 2026) so the site shows mastheads and the latest coverage, not a scorecard.
- **Counting:** one placement is one masthead running one release. Aggregators and republishers are dropped. The masthead grid shows 24 (12 on phones), with no counts on the page.
- **Outage:** if Relay is down, the build uses the snapshots in `src/data/` (14 Dec 2026), so a deploy never fails or empties.
- **Freshness:** `.github/workflows/daily-rebuild.yml` triggers a Netlify build every morning at 7:00 Sydney time. It needs the `NETLIFY_BUILD_HOOK_URL` secret (setup steps in the file).

## Analytics and indexing

One switch, as on primara.com.au: `PUBLIC_SITE_LIVE`. Unset means every page is `noindex, nofollow` and no analytics load, so the Netlify preview can't be indexed or pollute GA. Set it to `true` in Netlify for production at cutover.

GTM is DigitalPR's own container, `GTM-MBL77PC6`, deferred until first interaction or 3.5 s after load. Events pushed to the dataLayer: `get_started_click`, `book_call`, `lead_submit` and `lead_fallback`, each with `cta_id`. Set up the GA4 key event and any Google Ads conversion on `lead_submit` in GTM.

**Check before cutover:** the Webflow site had GA4 `G-HGW596BB0T`. If that came from Webflow's built-in integration rather than a GTM tag, add it to GTM as a Google Tag, or GA4 goes quiet at cutover.

## Open before launch (needs Robert)

1. **New copy awaiting approval:** everything on the home page except the testimonials and the coverage cards, plus the page title and meta description.
2. **Privacy policy:** two additions need approval: that enquiries are handled by Primara Research Pty Limited and kept in its customer records system, and naming Google Analytics. It still names Digital PR Pty Ltd as the business. Confirm that entity is right.
3. **Airteam testimonial:** the old site credits Patrick Goffin, Executive Director. Confirm the name and title are current.
4. **Address:** changed from Level 3, 201 Miller Street to Level 9, 15 Blue St, North Sydney 2060, to match primara.com.au and Clip's DigitalPR emails.
5. **The New Daily logo:** out of the masthead grid (Yahoo is in its place) until we have the real logo. Save it as `src/assets/outlets/new-daily.webp` and swap `'yahoo'` back to `'new-daily'` in `GRID`. The `new-daily` entry in `src/lib/mastheads.ts` is new here; add it to the primara.com.au copy too.
6. **"Get in market in a week":** the hero and the FAQ now promise a first story in market within a week. Confirm the team can hold that.
7. **Dropped from the old page on purpose:** the 85% (AirOps), 73% (Edelman) and "put these logos on your website" stats (thin or dated sources), Domain Authority figures on the coverage cards, the DataRoom and PDP jargon, the WhatsApp mock-ups, and the hero background image (a film still with unclear rights).

## Cutover checklist

Only on Robert's say-so, in order:

1. Create the Netlify site from this repo (suggested name `digitalpr`). Leave `PUBLIC_SITE_LIVE` unset and review it at `digitalpr.netlify.app`.
2. Do the GA4 check above.
3. In Netlify, add `www.digitalpr.com.au` as the primary domain and `digitalpr.com.au` as an alias (Netlify redirects the bare domain to www, as Webflow does now, so the canonical address doesn't change).
4. Set `PUBLIC_SITE_LIVE=true` for production and redeploy.
5. At the DNS host, point `www` (CNAME) and the bare domain at Netlify as Netlify instructs. **Change only those web records.** Leave MX, SPF, DKIM and every other TXT record alone: they carry DigitalPR's email and Clip's sending domain (`mail.digitalpr.com.au`).
6. Once the certificate is issued, uncomment the netlify.app redirect in `netlify.toml`.
7. In Google Search Console, submit `https://www.digitalpr.com.au/sitemap-index.xml` and request indexing of the home page.
8. Watch leads and GA4 for a week, then cancel the Webflow site plan.
