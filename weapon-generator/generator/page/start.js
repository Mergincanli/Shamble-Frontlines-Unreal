// Starts the page: what you had open last time, else one rolled gun.
(function () {
  const A = self.APP;
  let old = null;
  try {
    old = JSON.parse(localStorage.getItem(A.KEY));
  } catch {}
  function start(hot) {
    A.load(hot && hot.gun ? hot : old);
    if (!(hot && hot.gun) && !old) A.doRoll();
    else if (A.S.roll.steps === null) A.S.gun.ids.length || A.doRoll();
    A.open();
    addEventListener('hashchange', A.open);
  }
  const h = self.claude && self.claude.hot;
  if (h && h.snapshot) h.snapshot(() => A.state());
  if (h && h.ready) h.ready(start);
  else start(h && h.data);
  A.openDb();
})();
