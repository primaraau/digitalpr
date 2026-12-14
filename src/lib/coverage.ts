/*
  Coverage: every placement our clients' research has had, read at BUILD time from Relay's two
  public feeds (the same ones primara.com.au reads):
    /api/releases          each release's public headline, date and CLIENT name
    /api/release-pickups   each landed release's placements (outlet, domain, url, date, reach)
  joined on the release id. Nothing is fetched in the browser and the site holds no keys.

  If either feed is down or malformed, the build uses the snapshot in src/data/ (14 Dec 2026), so a
  Relay outage never fails or empties a deploy. A daily rebuild (README) keeps it fresh.

  Counting rules:
  - A placement is one masthead running one release. Syndication to the same masthead counts once;
    the same story in eleven different News Corp mastheads counts eleven times, because it ran in
    eleven mastheads. Aggregators and republishers are dropped (lib/mastheads.ts).
  - Masthead names, ranks and logos come from lib/mastheads.ts, shared with primara.com.au.
  - Headlines are the release's public media headline, never a clip's own headline.
*/
import relFallback from '../data/releases-fallback.json';
import pkFallback from '../data/pickups-fallback.json';
import { mastheadFor, compareMastheads, hasLogo, type Masthead } from './mastheads';
import { CLIENTS, HIDDEN_CLIENTS, CARD_MIN } from './clients';

const REL_API = process.env.RELEASES_FEED_URL || 'https://relay.primara.com.au/api/releases';
const PK_API = process.env.PICKUPS_FEED_URL || 'https://relay.primara.com.au/api/release-pickups';
const STAMP = Date.now().toString(36);
const fresh = (u: string) => u + (u.includes('?') ? '&' : '?') + 'build=' + STAMP;

interface FeedRelease { id: string; media_headline: string | null; release_date: string | null; client?: { name?: string | null } | null }
interface FeedPickup { outlet: string | null; domain: string | null; url?: string | null; published_at: string | null; audience: number | null; domain_rank: number | null }
interface FeedLanded { id: string; pickups: FeedPickup[] }

export interface Placement {
  releaseId: string; headline: string; client: string; clientKey: string;
  m: Masthead; date: string; url: string | null; audience: number; rank: number;
}
export interface ClientCoverage {
  key: string; name: string; sector: string;
  stories: number; placements: number; mastheads: Masthead[];
  latest: Placement; best: Placement[];
}
export interface Coverage {
  placements: Placement[];
  totals: { placements: number; stories: number; mastheads: number; clients: number; since: string };
  wall: { m: Masthead; count: number }[];
  clients: ClientCoverage[];
  live: boolean;
}

async function getJson(url: string) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(fresh(url), { signal: ctrl.signal, headers: { accept: 'application/json' } });
    if (!res.ok) throw new Error(String(res.status));
    return await res.json();
  } finally { clearTimeout(t); }
}

// No long dashes on the site, including in headlines that arrive with them.
const tidy = (s: string) => s.replace(/\s*\u2014\s*/g, ' - ').replace(/\u2013/g, '-').trim();
const httpUrl = (u: unknown) => { try { const x = new URL(String(u)); return /^https?:$/.test(x.protocol) ? x.href : null; } catch { return null; } };

let cached: Promise<Coverage> | null = null;
export function getCoverage(): Promise<Coverage> {
  if (!cached) cached = build();
  return cached;
}

async function build(): Promise<Coverage> {
  let rel: FeedRelease[] = relFallback as FeedRelease[];
  let pk: FeedLanded[] = (pkFallback as { releases: FeedLanded[] }).releases;
  let live = false;
  try {
    const [r, p] = await Promise.all([getJson(REL_API), getJson(PK_API)]);
    if (Array.isArray(r) && r.length && Array.isArray(p?.releases) && p.releases.length) { rel = r; pk = p.releases; live = true; }
    else console.warn('[coverage] feed malformed, using snapshot');
  } catch (e) { console.warn('[coverage] feed unreachable, using snapshot:', (e as Error).message); }

  const byId = new Map(rel.map((r) => [r.id, r]));
  const placements: Placement[] = [];
  for (const landed of pk) {
    const r = byId.get(landed.id);
    if (!r) continue; // draft, hidden or deleted on Relay
    const clientKey = (r.client?.name || '').trim();
    if (HIDDEN_CLIENTS.has(clientKey)) continue;
    const info = CLIENTS[clientKey];
    const headline = tidy(r.media_headline || '');
    if (!headline) continue;
    const seen = new Map<string, Placement>();
    for (const p of landed.pickups) {
      const m = mastheadFor(p.outlet, p.domain);
      if (!m) continue;
      const date = (p.published_at || r.release_date || '').slice(0, 10);
      if (!date) continue;
      const pl: Placement = {
        releaseId: r.id, headline, client: info?.name || clientKey, clientKey, m, date,
        url: httpUrl(p.url), audience: p.audience ?? 0, rank: p.domain_rank ?? 0,
      };
      const prev = seen.get(m.key);
      if (!prev || date > prev.date || (!prev.url && pl.url)) seen.set(m.key, prev ? { ...pl, url: pl.url || prev.url } : pl);
    }
    placements.push(...seen.values());
  }
  placements.sort((a, b) => b.date.localeCompare(a.date) || compareMastheads(a, b));

  // The wall: every masthead with a logo, best first, then the rest by name count.
  const counts = new Map<string, { m: Masthead; count: number; audience: number; rank: number }>();
  for (const p of placements) {
    const c = counts.get(p.m.key) || { m: p.m, count: 0, audience: p.audience, rank: p.rank };
    c.count++; c.audience = Math.max(c.audience, p.audience); c.rank = Math.max(c.rank, p.rank);
    counts.set(p.m.key, c);
  }
  const wall = [...counts.values()].filter((c) => hasLogo(c.m.key)).sort((a, b) => compareMastheads(a, b)).map(({ m, count }) => ({ m, count }));

  // Per client.
  const groups = new Map<string, Placement[]>();
  for (const p of placements) groups.set(p.clientKey, [...(groups.get(p.clientKey) || []), p]);
  const clients: ClientCoverage[] = [];
  for (const [key, list] of groups) {
    const info = CLIENTS[key];
    if (!info) continue;
    const stories = new Set(list.map((p) => p.releaseId)).size;
    if (stories < CARD_MIN.stories || list.length < CARD_MIN.placements) continue;
    const ms = new Map<string, Placement>();
    for (const p of list) if (!ms.has(p.m.key) || compareMastheads(p, ms.get(p.m.key)!) < 0) ms.set(p.m.key, p);
    const ranked = [...ms.values()].sort(compareMastheads);
    // Best stories: each release's lead masthead, best first, one per release.
    const perRelease = new Map<string, Placement>();
    for (const p of list) { const q = perRelease.get(p.releaseId); if (!q || compareMastheads(p, q) < 0) perRelease.set(p.releaseId, p); }
    clients.push({
      key, name: info.name, sector: info.sector, stories, placements: list.length,
      mastheads: ranked.map((p) => p.m), latest: list[0],
      best: [...perRelease.values()].sort(compareMastheads).slice(0, 3),
    });
  }
  clients.sort((a, b) => b.placements - a.placements || a.name.localeCompare(b.name));

  const since = placements.length ? placements[placements.length - 1].date : '';
  return {
    placements, wall, clients, live,
    totals: {
      placements: placements.length,
      stories: new Set(placements.map((p) => p.releaseId)).size,
      mastheads: counts.size,
      clients: new Set(placements.map((p) => p.clientKey)).size,
      since,
    },
  };
}

export function shortDate(iso: string) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Australia/Sydney' });
}
export function monthYear(iso: string) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-AU', { month: 'long', year: 'numeric', timeZone: 'Australia/Sydney' });
}
