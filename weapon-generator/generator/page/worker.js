// Runs the self-test for one family and side in the background, so the page stays quick.
importScripts('../../levels/page/rules.js', '../../levels/page/cards.js', 'tricks.js', 'soft.js', 'more-cards.js', 'parts.js', 'check.js');
onmessage = (e) => {
  const [family, side] = e.data,
    rows = CHECK.run(family, side, (x) => postMessage({ at: x }));
  postMessage({ all: rows.map((r) => Math.round(r.all * 1000)), bad: rows.filter((r) => r.bad).length });
};
