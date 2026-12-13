import { CHARACTERS, EVENTS, LOC_COORDS, TRACK_SUPPLEMENTS } from "./wiki-data";
import { TENURES, tenureFac } from "./posts-data";
import { SHOCKS, ECHOES } from "./echoes-data";
import { facName, charName, eventTitle, placeName } from "./i18n/content";
import { tenureTitleTx, tenureNoteTx } from "./i18n/posts-content";
import { arcNoteText, modeText, shockTitle } from "./i18n/echoes-tx";

// The chronology supplies the filing month. Notes qualify it without moving the entry.
function dating(title) {
  if (/六七月间|九至十月考课/.test(title)) return 1;
  if (/月份推定|岚川云护送晁衡奔彭/.test(title)) return 2;
  if (/暂系于此/.test(title)) return 3;
  if (/月份待核/.test(title)) return 4;
  if (/月份不详/.test(title)) return 5;
  return 0;
}

// Resolve translations only after the site's English overlay is ready.
export function yearRecords() {
  const P = Object.fromEntries(CHARACTERS.map(c =>
    [c.id, [c.name, charName("en", c), c.birth, c.death]]));
  const E = EVENTS.filter(e => e.year >= 715 && e.year <= 800).map(e => ({
    y: e.year, m: e.month, q: e.seq, h: e.fac.includes("史实"),
    l: e.loc, z: e.title, e: eventTitle("en", e), c: e.chars,
    f: dating(e.title), t: e.tloc || {},
  }));
  const T = TENURES.filter(t => t.y0 || t.y1).map(t => [
    t.who, t.y0, t.m0, t.y1, t.m1, t.kind,
    tenureTitleTx("zh", t)[0], tenureTitleTx("en", t)[0], !!t.approx?.length, t.post,
    { fac: tenureFac(t), facEn: facName("en", tenureFac(t)), draft: !!t.draft, zh: t.note, en: tenureNoteTx("en", t.note)[0] },
  ]);
  const L = Object.fromEntries(Object.entries(LOC_COORDS).map(([key, p]) =>
    [key, [placeName("en", key), p.x, p.y]]));
  const S = Object.entries(TRACK_SUPPLEMENTS).flatMap(([id, points]) =>
    points.map(p => [id, p.year, p.month, p.loc]));
  const H = Object.fromEntries(SHOCKS.map(s =>
    [s.id, [s.year, s.month, s.title, shockTitle("en", s)]]));
  const R = ECHOES.flatMap(e => e.arc.map(a => [
    e.shock, e.who, a.y, a.m, a.q || "", a.note, arcNoteText("en", a.note)[0],
    !!a.card, !!e.draft, e.mode, modeText("en", e.mode),
  ]));
  return {P, E, T, L, S, H, R};
}
