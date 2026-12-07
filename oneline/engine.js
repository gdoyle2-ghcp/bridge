/* OneLine engine: declarer plays N and S. Defenders (W/E) adapt: among all
   layouts consistent with the cards played so far they choose a card that
   defeats the contract if any layout allows it. */
const Engine = (function () {
  const RANKS = "23456789TJQKA";
  const rank = c => RANKS.indexOf(c[1]);
  const suit = c => c[0];
  const NEXT = { W: "N", N: "E", E: "S", S: "W" };
  const isDef = s => s === "W" || s === "E";

  function trickWinner(trick) {
    const ls = suit(trick[0].card);
    let best = trick[0];
    for (const t of trick) if (suit(t.card) === ls && rank(t.card) > rank(best.card)) best = t;
    return best.seat;
  }
  function legalOf(h, trick) {
    if (!trick.length) return h;
    const f = h.filter(c => suit(c) === suit(trick[0].card));
    return f.length ? f : h;
  }

  function create(b) {
    const total = b.N.length;
    const memo = new Map();
    const hand = (s, st, l) => (s === "N" || s === "S" ? b[s] : b.layouts[l][s]).filter(c => !st.played.includes(c));

    function options(st) {
      const s = st.seat;
      if (!isDef(s)) return legalOf(hand(s, st, 0), st.trick).map(card => ({ card, lay: st.lay }));
      const out = [];
      for (const l of st.lay)
        for (const card of legalOf(hand(s, st, l), st.trick))
          if (!out.some(o => o.card === card)) out.push({ card, lay: st.lay.filter(m => legalOf(hand(s, st, m), st.trick).includes(card)) });
      return out;
    }
    function step(st, o) {
      const trick = st.trick.concat({ seat: st.seat, card: o.card });
      const played = st.played.concat(o.card);
      const hist = st.hist + o.card;
      if (trick.length < 4) return { played, trick, seat: NEXT[st.seat], ns: st.ns, ew: st.ew, lay: o.lay, hist, last: st.last };
      const w = trickWinner(trick), nsw = w === "N" || w === "S";
      return { played, trick: [], seat: w, ns: st.ns + (nsw ? 1 : 0), ew: st.ew + (nsw ? 0 : 1), lay: o.lay, hist,
               last: { cards: trick, winner: w } };
    }
    function win(st) {
      if (st.ns >= b.need) return true;
      if (st.ns + (total - st.ns - st.ew) < b.need) return false;
      if (memo.has(st.hist)) return memo.get(st.hist);
      const os = options(st);
      const r = isDef(st.seat) ? os.every(o => win(step(st, o))) : os.some(o => win(step(st, o)));
      memo.set(st.hist, r);
      return r;
    }
    function start() {
      const st = { played: [], trick: [], seat: "W", ns: 0, ew: 0, lay: b.layouts.map((_, i) => i), hist: "", last: null };
      return step(st, { card: b.lead, lay: st.lay.filter(l => b.layouts[l].W.includes(b.lead)) });
    }
    function defend(st) {
      const os = options(st);
      return os.find(o => !win(step(st, o))) || os[0];
    }
    const done = st => st.ns + st.ew === total;
    return { options, step, win, start, defend, done, hand, total };
  }
  return { create, suit, rank };
})();
if (typeof module !== "undefined") module.exports = Engine;
