// Copied from the primara.com.au repo (website/src/lib/mastheads.ts, 14 Dec 2026). Keep the two in step:
// a masthead added there should be added here, and its logo dropped in src/assets/outlets/.
/*
  Mastheads: who ran a pickup, what they are called, how they rank and which
  logo they show. The ONE place outlet identity is decided on this site (Home's
  release list, the hero Latest pickups board and the header ticker all read it
  through lib/pickups.ts).

  Why a table: `clips.outlet` is free text typed at several entry points, so
  one masthead arrives as "The Courier-Mail", "The Courier Mail",
  "couriermail.com.au" or "Realestate (The Courier-Mail)". Each entry lists the
  article domains and the outlet spellings that mean it.

  Identity, in order (first hit wins):
    1. Junk is dropped: aggregators (Google News, MSN) and republishers that
       copy a release verbatim or roll it into a digest (DROP_DOMAINS), and a
       pickup with no outlet at all.
    2. The article's DOMAIN, when it is a known one. It cannot be mistyped, and
       it says where the story actually ran: "Realestate (The Daily Telegraph)"
       on realestate.com.au is a realestate.com.au pickup, and SkyNews on
       news24.com.au is a News24 pickup.
    3. The outlet NAME, compared whole (case, punctuation and "www." ignored)
       against each entry's spellings. Whole, not "contains": "The Advertiser"
       must not swallow "Geelong Advertiser" or "The Daily Advertiser".
    4. Anything else is kept under its own name (a URL-ish outlet such as
       "https://www.lifestylenews.com.au/" is shown as its domain), in tier 3.

  Ranking (the lead masthead of a release is its best-ranked pickup):
    tier 1  national and capital-city mastheads (AFR, The Australian, SMH, The
            Age, The Daily Telegraph, Herald Sun, The Courier-Mail, The
            Advertiser, The West Australian, The Canberra Times, Capital Brief)
    tier 2  national digital and broadcast news (news.com.au, ABC, SBS, 7NEWS,
            9News, Sky News, Daily Mail, Yahoo, The Nightly, Brisbane Times,
            WAtoday) and the AAP newswire
    tier 3  syndicated regionals (News Corp's Mercury, NT News, Gold Coast
            Bulletin and the rest), trade titles, and anything not listed
    tier 4  property verticals (realestate.com.au, apartments.com.au, view.com.au)
  Within a tier: publications.monthly_audience, then publications.domain_rank
  (both from Relay's /api/release-pickups), then the name.

  Logos: one file per masthead in src/assets/mastheads/, named by the entry's
  `key` (svg, png, webp or jpg). Adding a missing logo is a one-file drop: save
  it as src/assets/mastheads/<key>.webp (or .svg) and it shows on the next
  build; `h` below is its shown height on the list and board. With no file the
  masthead's name is set as text (the design's own fallback, 13px/600). Always
  the masthead's own colours, whole: never cropped or recoloured.
*/
import { getImage } from 'astro:assets';

export interface Masthead {
  key: string;
  name: string;
  tier: 1 | 2 | 3 | 4;
  /** Article domains (www. stripped). A domain matches itself and its subdomains. */
  domains?: string[];
  /** Outlet spellings, compared whole after flattening. */
  names?: string[];
  /** Shown logo height in px on the release list and the hero board. */
  h?: number;
}

export const MASTHEADS: Masthead[] = [
  // Tier 1: national and capital-city mastheads.
  { key: 'afr', name: 'The Australian Financial Review', tier: 1, domains: ['afr.com'], names: ['the australian financial review', 'australian financial review', 'financial review', 'afr'], h: 13 },
  { key: 'the-australian', name: 'The Australian', tier: 1, domains: ['theaustralian.com.au'], names: ['the australian', 'the weekend australian'], h: 11 },
  { key: 'smh', name: 'The Sydney Morning Herald', tier: 1, domains: ['smh.com.au'], names: ['the sydney morning herald', 'sydney morning herald', 'smh'], h: 15 },
  { key: 'the-age', name: 'The Age', tier: 1, domains: ['theage.com.au'], names: ['the age'], h: 15 },
  { key: 'daily-telegraph', name: 'The Daily Telegraph', tier: 1, domains: ['dailytelegraph.com.au'], names: ['the daily telegraph', 'daily telegraph'], h: 16 },
  { key: 'herald-sun', name: 'Herald Sun', tier: 1, domains: ['heraldsun.com.au'], names: ['herald sun', 'the herald sun', 'sunday herald sun'], h: 18 },
  { key: 'courier-mail', name: 'The Courier-Mail', tier: 1, domains: ['couriermail.com.au'], names: ['the courier mail', 'courier mail', 'the sunday mail brisbane'], h: 18 },
  { key: 'advertiser', name: 'The Advertiser', tier: 1, domains: ['adelaidenow.com.au'], names: ['the advertiser', 'adelaide advertiser', 'the adelaide advertiser'], h: 16 },
  { key: 'west-australian', name: 'The West Australian', tier: 1, domains: ['thewest.com.au'], names: ['the west australian', 'west australian', 'the west', 'thewest com au'], h: 16 },
  { key: 'canberra-times', name: 'The Canberra Times', tier: 1, domains: ['canberratimes.com.au'], names: ['the canberra times', 'canberra times'], h: 18 },
  { key: 'capital-brief', name: 'Capital Brief', tier: 1, domains: ['capitalbrief.com'], names: ['capital brief'], h: 12 },

  // Tier 2: national digital and broadcast news.
  { key: 'news-com-au', name: 'news.com.au', tier: 2, domains: ['news.com.au'], names: ['news com au', 'newscomau'], h: 16 },
  { key: 'abc-news', name: 'ABC News', tier: 2, domains: ['abc.net.au'], names: ['abc news', 'abc'], h: 16 },
  { key: 'sbs-news', name: 'SBS News', tier: 2, domains: ['sbs.com.au'], names: ['sbs news', 'sbs'], h: 24 },
  { key: '7news', name: '7NEWS', tier: 2, domains: ['7news.com.au'], names: ['7news', '7news com au', '7 news'], h: 18 },
  { key: '9news', name: '9News', tier: 2, domains: ['9news.com.au', 'nine.com.au'], names: ['9news', '9news com au', '9 news', 'nine news'], h: 18 },
  { key: 'sky-news', name: 'Sky News', tier: 2, domains: ['skynews.com.au'], names: ['sky news', 'skynews com au', 'sky news australia'], h: 24 },
  { key: 'daily-mail', name: 'Daily Mail', tier: 2, domains: ['dailymail.com', 'dailymail.co.uk', 'dailymail.com.au'], names: ['daily mail', 'daily mail australia', 'the daily mail'], h: 16 },
  { key: 'yahoo', name: 'Yahoo', tier: 2, domains: ['yahoo.com'], names: ['yahoo', 'yahoo news australia', 'yahoo finance australia', 'yahoo australia'], h: 15 },
  { key: 'the-nightly', name: 'The Nightly', tier: 2, domains: ['thenightly.com.au'], names: ['the nightly'], h: 12 },
  { key: 'brisbane-times', name: 'Brisbane Times', tier: 2, domains: ['brisbanetimes.com.au'], names: ['brisbane times', 'the brisbane times'], h: 16 },
  { key: 'watoday', name: 'WAtoday', tier: 2, domains: ['watoday.com.au'], names: ['watoday', 'wa today'], h: 18 },
  { key: 'aap', name: 'AAP', tier: 2, domains: ['aap.com.au'], names: ['aap', 'australian associated press', 'aap news', 'aapnews'], h: 14 },

  // Tier 3: syndicated regionals and trade titles (unlisted outlets land here too).
  { key: 'new-daily', name: 'The New Daily', tier: 2, domains: ['thenewdaily.com.au'], names: ['the new daily', 'new daily', 'thenewdaily com au'], h: 16 },
  { key: 'news24', name: 'News24', tier: 3, domains: ['news24.com.au'], names: ['news24', 'news24 com au'], h: 18 },
  { key: 'mercury', name: 'The Mercury', tier: 3, domains: ['themercury.com.au'], names: ['the mercury', 'the mercury hobart', 'themercury com au'], h: 20 },
  { key: 'nt-news', name: 'NT News', tier: 3, domains: ['ntnews.com.au'], names: ['nt news', 'ntnews com au'], h: 16 },
  { key: 'gold-coast-bulletin', name: 'Gold Coast Bulletin', tier: 3, domains: ['goldcoastbulletin.com.au'], names: ['gold coast bulletin'], h: 18 },
  { key: 'townsville-bulletin', name: 'Townsville Bulletin', tier: 3, domains: ['townsvillebulletin.com.au'], names: ['townsville bulletin'], h: 24 },
  { key: 'cairns-post', name: 'Cairns Post', tier: 3, domains: ['cairnspost.com.au'], names: ['cairns post'], h: 16 },
  { key: 'geelong-advertiser', name: 'Geelong Advertiser', tier: 3, domains: ['geelongadvertiser.com.au'], names: ['geelong advertiser'], h: 18 },
  { key: 'weekly-times', name: 'The Weekly Times', tier: 3, domains: ['weeklytimesnow.com.au'], names: ['the weekly times', 'weekly times'], h: 15 },
  { key: 'newcastle-herald', name: 'Newcastle Herald', tier: 3, domains: ['newcastleherald.com.au'], names: ['newcastle herald'], h: 16 },
  { key: 'illawarra-mercury', name: 'Illawarra Mercury', tier: 3, domains: ['illawarramercury.com.au'], names: ['illawarra mercury', 'illawarramercury com au'], h: 15 },
  { key: 'the-examiner', name: 'The Examiner', tier: 3, domains: ['examiner.com.au'], names: ['the examiner', 'the examiner launceston'], h: 14 },
  { key: 'the-chronicle', name: 'The Chronicle', tier: 3, domains: ['thechronicle.com.au'], names: ['the chronicle', 'the chronicle toowoomba'] },
  { key: 'daily-advertiser', name: 'The Daily Advertiser', tier: 3, domains: ['dailyadvertiser.com.au'], names: ['the daily advertiser'], h: 14 },
  { key: 'elite-agent', name: 'Elite Agent', tier: 3, domains: ['eliteagent.com'], names: ['elite agent', 'eliteagent com'], h: 20 },
  { key: 'australian-broker', name: 'Australian Broker', tier: 3, domains: ['brokernews.com.au'], names: ['australian broker', 'brokernews com au'], h: 12 },
  { key: 'the-adviser', name: 'The Adviser', tier: 3, domains: ['theadviser.com.au'], names: ['the adviser', 'theadviser com au'], h: 15 },
  { key: 'macrobusiness', name: 'MacroBusiness', tier: 3, domains: ['macrobusiness.com.au'], names: ['macrobusiness'], h: 12 },
  { key: 'cyber-daily', name: 'Cyber Daily', tier: 3, domains: ['cyberdaily.au'], names: ['cyber daily'], h: 16 },
  { key: 'startup-daily', name: 'Startup Daily', tier: 3, domains: ['startupdaily.net'], names: ['startup daily'], h: 16 },
  { key: 'the-energy', name: 'The Energy', tier: 3, domains: ['theenergy.co'], names: ['the energy'], h: 15 },
  { key: 'government-news', name: 'Government News', tier: 3, domains: ['governmentnews.com.au'], names: ['government news', 'governmentnews com au'], h: 13 },
  // Added with their logos (design/Logos.zip, 13 Nov 2026); domains and spellings as stored in clips.
  { key: 'sunshine-coast-news', name: 'Sunshine Coast News', tier: 3, domains: ['sunshinecoastnews.com.au'], names: ['sunshine coast news'], h: 11 },
  { key: 'australian-fintech', name: 'Australian Fintech', tier: 3, domains: ['australianfintech.com.au'], names: ['australian fintech'], h: 13 },
  { key: 'inside-small-business', name: 'Inside Small Business', tier: 3, domains: ['insidesmallbusiness.com.au'], names: ['inside small business'], h: 16 },
  { key: 'internet-retailing', name: 'Internet Retailing', tier: 3, domains: ['internetretailing.com.au'], names: ['internet retailing', 'internetretailing com au'], h: 22 },
  { key: 'retail-world', name: 'Retail World Magazine', tier: 3, domains: ['retailworldmagazine.com.au'], names: ['retail world magazine', 'retail world'], h: 15 },
  { key: 'retail-beauty', name: 'Retail Beauty', tier: 3, domains: ['retailbeauty.com.au'], names: ['retail beauty'], h: 13 },
  { key: 'payday-news', name: 'PayDay News', tier: 3, domains: ['paydaynews.com.au'], names: ['payday news', 'paydaynews com au'], h: 20 },
  { key: 'yourlifechoices', name: 'YourLifeChoices', tier: 3, domains: ['yourlifechoices.com.au'], names: ['yourlifechoices', 'your life choices'], h: 14 },
  { key: 'man-of-many', name: 'Man of Many', tier: 3, domains: ['manofmany.com'], names: ['man of many', 'manofmany', 'manofmany com'], h: 11 },
  { key: 'bushletter', name: 'Bushletter', tier: 3, domains: ['bushletter.com'], names: ['bushletter', 'bushletter com'], h: 20 },

  // Tier 4: property verticals.
  { key: 'realestate', name: 'realestate.com.au', tier: 4, domains: ['realestate.com.au'], names: ['realestate com au', 'realestate'], h: 18 },
  { key: 'apartments', name: 'apartments.com.au', tier: 4, domains: ['apartments.com.au'], names: ['apartments com au'], h: 16 },
  { key: 'view', name: 'view.com.au', tier: 4, domains: ['view.com.au'], h: 18 },
];

/**
 * Never a masthead: news aggregators, and sites that republish a release
 * verbatim or roll it into a digest (checked by hand, 10 Nov 2026:
 * homebuildbudget.com reprints the release headline word for word, Daily
 * Straits is a "News in brief" roundup, propertynoise.co.nz a video page).
 * A pickup whose DOMAIN is an aggregator but whose outlet names a real
 * masthead (a Google News link stored as "The Courier Mail") is kept by name.
 */
const AGGREGATOR_DOMAINS = ['news.google.com', 'google.com', 'msn.com'];
const DROP_DOMAINS = ['dailystraits.com', 'homebuildbudget.com', 'propertynoise.co.nz'];
const DROP_NAMES = ['news google com', 'google news', 'msn', 'msn com', 'daily straits', 'dailystraits com'];

/** Lowercase words only: "The Courier-Mail" and "the courier mail" compare equal. */
export const flat = (s: string | null | undefined) =>
  String(s ?? '').toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/+$/, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();

const onDomain = (dom: string, list: string[]) => list.some((d) => dom === d || dom.endsWith('.' + d));

const byKey = new Map(MASTHEADS.map((m) => [m.key, m]));
const byName = new Map<string, Masthead>();
for (const m of MASTHEADS) for (const n of [m.name, ...(m.names ?? [])]) byName.set(flat(n), m);

/**
 * The masthead a pickup belongs to, or null when it should not be shown.
 * Unlisted outlets come back as a tier 3 entry under their own name.
 */
export function mastheadFor(outlet: string | null, domain: string | null): Masthead | null {
  const dom = String(domain ?? '').toLowerCase().replace(/^www\./, '');
  const name = String(outlet ?? '').trim();
  if (!name) return null;
  if (DROP_NAMES.includes(flat(name))) return null;
  if (dom && onDomain(dom, DROP_DOMAINS)) return null;
  if (dom && !onDomain(dom, AGGREGATOR_DOMAINS)) {
    const hit = MASTHEADS.find((m) => m.domains && onDomain(dom, m.domains));
    if (hit) return hit;
  }
  const hit = byName.get(flat(name));
  if (hit) return hit;
  // Unlisted: a URL-ish outlet shows as its bare domain, anything else as typed.
  const shown = /^https?:\/\//i.test(name) || /^www\./i.test(name)
    ? name.replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/.*$/, '')
    : name;
  const key = flat(shown).replace(/ /g, '-');
  return { key, name: shown, tier: 3 };
}

/** Lower sorts first: tier, then reach (audience, domain rank), then name. */
export function compareMastheads(
  a: { m: Masthead; audience: number; rank: number },
  b: { m: Masthead; audience: number; rank: number },
) {
  return a.m.tier - b.m.tier || b.audience - a.audience || b.rank - a.rank || a.m.name.localeCompare(b.m.name);
}

// The logo files: src/assets/mastheads/<key>.<ext>, found at build.
const FILES = import.meta.glob<ImageMetadata>('../assets/outlets/*.{svg,png,webp,jpg,jpeg}', { eager: true, import: 'default' });
const LOGO = new Map<string, ImageMetadata>();
for (const [path, img] of Object.entries(FILES)) LOGO.set(path.replace(/^.*\//, '').replace(/\.[a-z]+$/, ''), img);

export const hasLogo = (key: string) => LOGO.has(key);

export interface Logo { src: string; w: number; h: number }
const logoCache = new Map<string, Promise<Logo | null>>();

/**
 * A masthead's logo at `scale` times its list height, ready for an <img>
 * (width and height set, so nothing shifts). Rasters go through astro:assets
 * as WebP at 2x, alpha kept; an SVG ships as is. Null when there is no file.
 */
export function mastheadLogo(key: string, scale = 1): Promise<Logo | null> {
  const id = `${key}@${scale}`;
  if (!logoCache.has(id)) {
    logoCache.set(id, (async () => {
      const img = LOGO.get(key);
      if (!img) return null;
      const h = Math.round((byKey.get(key)?.h ?? 16) * scale * 10) / 10;
      const w = Math.round((img.width / img.height) * h);
      const src = img.format === 'svg' ? img.src : (await getImage({ src: img, width: w * 2, format: 'webp' })).src;
      return { src, w, h };
    })());
  }
  return logoCache.get(id)!;
}
