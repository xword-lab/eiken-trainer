/* コイン（この端末だけ）：練習でためて、ゲームで使う */
(function(){
  var K = "et_coin_v1", COST = 20, FREE = 1;
  function ls(v){ try{ if (v === undefined) return JSON.parse(localStorage.getItem(K)) || { c:0, d:"", f:{} }; localStorage.setItem(K, JSON.stringify(v)); }catch(e){ return { c:0, d:"", f:{} }; } }
  function today(){ var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function st(){ var s = ls(); if (s.d !== today()){ s.d = today(); s.f = {}; ls(s); } return s; }
  function toast(t){ var d = document.createElement("div"); d.textContent = t; d.style.cssText = "position:fixed;left:50%;bottom:18px;transform:translateX(-50%);background:#3a3530;color:#fff;border-radius:999px;padding:8px 18px;font-weight:800;z-index:98;white-space:nowrap;box-shadow:0 6px 18px rgba(0,0,0,.2)"; document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 1800); }
  window.ET_COIN = {
    COST: COST, FREE: FREE,
    master: function(){ try{ return localStorage.getItem("et_master") === "1"; }catch(e){ return false; } },
    get: function(){ return this.master() ? 9999 : st().c; },
    add: function(n, why){ if (!n) return; var s = st(); s.c += n; ls(s); toast("🪙 +" + n + (why ? "　" + why : "")); },
    spend: function(n){ if (this.master()) return true; var s = st(); if (s.c < n) return false; s.c -= n; ls(s); toast("🪙 -" + n); return true; },
    /* 少しずつ払う（1イニングごと など）：今日の無料があれば無料、なければ n コイン */
    pay: function(g, n){ if (this.master()) return "coin"; var s = st(); if ((s.f[g] || 0) < FREE){ s.f[g] = (s.f[g] || 0) + 1; ls(s); return "free"; } if (s.c >= n){ s.c -= n; ls(s); toast("🪙 -" + n); return "coin"; } return false; },
    freeLeft: function(g){ return Math.max(0, FREE - (st().f[g] || 0)); },
    /* 遊ぶ：今日の無料があれば無料、なければコインを使う。できなければ false */
    play: function(g){ var s = st(); if ((s.f[g] || 0) < FREE){ s.f[g] = (s.f[g] || 0) + 1; ls(s); return "free"; } if (s.c >= COST){ s.c -= COST; ls(s); return "coin"; } return false; }
  };
})();
