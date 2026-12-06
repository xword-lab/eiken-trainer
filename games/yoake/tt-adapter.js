/* 夜明けまで、あと5枚 × コインのつなぎ
   ・「交換」を決めたときだけ、コインを1回だけ使う（値段は config.js の GAME_COST）。
   ・ゲームの進み具合（切符の回数・アルバム）は、この端末の localStorage "tt_aurora_v1" に保存する。
     記録はこの端末だけ。 */
(function () {
  var KEY = "tt_aurora_v1";
  var cost = function () { return (window.TT && TT.C && TT.C.GAME_COST) || 120; };
  var model = null;
  var getModel = function () { return model ? Promise.resolve(model) : import("./model.mjs").then(function (m) { model = m; return m; }); };
  var load = function (m) {
    try { var x = JSON.parse(localStorage.getItem(KEY)); if (x && x.version === 1) return x; } catch (e) {}
    return m.fresh();
  };
  var keep = function (s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { throw new Error("保存できませんでした。もう一度お試しください。"); } };
  var out = function (s) { var o = JSON.parse(JSON.stringify(s)); o.cost = cost(); return o; };
  var busy = false;
  window.AuroraRewardStore = {
    status: function () { return getModel().then(function (m) { return out(load(m)); }); },
    action: function (_id, a) {
      return getModel().then(function (m) {
        if (busy) return out(load(m));
        busy = true;
        try {
          var s = load(m);
          if (a.type === "redeem" && !s.unlocked) {
            if (!window.TT || !TT.get || !TT.get()) throw new Error("ページを開きなおしてね。");
            if (!TT.spend(cost(), "ゲーム：夜明けまで、あと5枚")) throw new Error("コインが足りません（" + cost() + "コイン必要）。練習でコインをためよう。");
          }
          var n = m.apply(s, a);
          keep(n);
          return out(n);
        } finally { busy = false; }
      });
    }
  };
})();
