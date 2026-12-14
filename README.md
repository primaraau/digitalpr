# digitalpr.com.au

The DigitalPR website: one page and the privacy policy, rebuilt off Webflow (Dec 2026). It keeps DigitalPR's own look (orange, yellow and purple on cream, pixel icons, Urbane, Martel and Inter) and changes the message, from "backlinks that rock" to digital PR built on original research: earned media, the client's own channels, and AI search.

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

The ticker under the header, the masthead wall and totals, the latest coverage board and the client cards are all built from Relay's public feeds at build time (`src/lib/coverage.ts`), joined on release id so every placement has its client. Nothing is fetched in the browser.

- **Mastheads:** names, ranking and logos come from `src/lib/mastheads.ts` and `src/assets/outlets/`, copied from the primara.com.au repo so both sites agree. A new logo is a one-file drop in `src/assets/outlets/<key>.png`.
- **Clients:** `src/lib/clients.ts` sets each client's shown name, sector and quote, keyed by Relay's client name. A client gets a card once it has 2 stories and 5 placements (`CARD_MIN`). A client missing from the list still counts in the totals but gets no card. Robert approved naming clients on this site (14 Dec 2026).
- **Counting:** one placement is one masthead running one release. Aggregators and republishers are dropped. The wall shows the top 28 mastheads; the rest are counted in the note under it.
- **Outage:** if Relay is down, the build uses the snapshots in `src/data/` (14 Dec 2026), so a deploy never fails or empties.
- **Freshness:** `.github/workflows/daily-rebuild.yml` triggers a Netlify build every morning at 7:00 Sydney time. It needs the `NETLIFY_BUILD_HOOK_URL` secret (setup steps in the file).

## Analytics and indexing

One switch, as on primara.com.au: `PUBLIC_SITE_LIVE`. Unset means every page is `noindex, nofollow` and no analytics load, so the Netlify preview can't be indexed or pollute GA. Set it to `true` in Netlify for production at cutover.

GTM is DigitalPR's own container, `GTM-MBL77PC6`, deferred until first interaction or 3.5 s after load. Events pushed to the dataLayer: `get_started_click`, `book_call`, `lead_submit` and `lead_fallback`, each with `cta_id`. Set up the GA4 key event and any Google Ads conversion on `lead_submit` in GTM.

**Check before cutover:** the Webflow site had GA4 `G-HGW596BB0T`. If that came from Webflow's built-in integration rather than a GTM tag, add it to GTM as a Google Tag, or GA4 goes quiet at cutover.

## Open before launch (needs Robert)

1. **New copy awaiting approval:** everything on the home page except the testimonials and the coverage cards, plus the page title and meta description. Also the client sectors in `src/lib/clients.ts`, which were written from the client names.
2. **Privacy policy:** two additions need approval: that enquiries are handled by Primara Research Pty Limited and kept in its customer records system, and naming Google Analytics. It still names Digital PR Pty Ltd as the business. Confirm that entity is right.
3. **Airteam testimonial:** the old site credits Patrick Goffin, Executive Director. Confirm the name and title are current.
4. **Address:** changed from Level 3, 201 Miller Street to Level 9, 15 Blue St, North Sydney 2060, to match primara.com.au and Clip's DigitalPR emails.
5. **Urbane font licence:** must cover web use on this domain (same open item as primara.com.au).
6. **Dropped from the old page on purpose:** the 85% (AirOps), 73% (Edelman) and "put these logos on your website" stats (thin or dated sources), Domain Authority figures on the coverage cards, the DataRoom and PDP jargon, the WhatsApp mock-ups, and the hero background image (a film still with unclear rights).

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
