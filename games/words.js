/* ゲーム用の単語（練習の「解き方チェック」の単語から作る） */
(function(){
  var E = window.KYU_EXP || {}, m = {};
  Object.keys(E).forEach(function(k){
    var lv = (k.match(/^[a-z]+(p2|\d)/) || [])[1] || "3";
    (E[k].w || []).forEach(function(p){
      var en = p[0], ja = p[1];
      if (!/^[A-Za-z][A-Za-z '\-]{1,18}$/.test(en) || /[～~(（]/.test(ja) || ja.length > 10 || /'s$/.test(en)) return;
      if (/^[ァ-ヶー・]+$/.test(ja)) return; // カタカナだけの意味は、答えが分かってしまうので使わない
      if (/ /.test(en) && /^(could|would|will|can|should|must|have|has|had|is|are|was|were|be|did|do|does|what|how|why|when|where|who|i|you|it|let's|don't)\b/i.test(en)) return;
      if (/のに$|ている$|ましょう$/.test(ja)) return;
      var key = en.toLowerCase(); if (!m[key]) m[key] = { en: en, ja: ja, lv: lv };
    });
  });
  var all = Object.keys(m).map(function(k){ return m[k]; });
  function shuf(a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  window.ET_WORDS = {
    all: all,
    /* 1問：答え＋まちがい2つ（意味がかぶらないもの） */
    q: function(used){
      var pool = all.filter(function(w){ return !used || !used[w.en]; }); if (pool.length < 10) pool = all;
      var a = pool[Math.floor(Math.random() * pool.length)], o = [a];
      shuf(all.slice()).some(function(w){ if (o.length >= 3) return true; if (w.en !== a.en && w.ja !== a.ja && o.every(function(x){ return x.en.toLowerCase() !== w.en.toLowerCase(); })) o.push(w); });
      if (used) used[a.en] = 1;
      return { a: a, o: shuf(o) };
    },
    say: function(t){ try{ if (!("speechSynthesis" in window)) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .9; speechSynthesis.speak(u); }catch(e){} }
  };
})();
