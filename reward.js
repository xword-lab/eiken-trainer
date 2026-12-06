/* ひみつのごほうび（家ごとに設定できる・この端末の記録だけで動く） */
(function(){
  var GK = "et_gift_v2", LK = "et_gifts_v1", MK = "et_map_v1";
  var BUILTIN = [{"h": "9d00fa01651ffcaf", "t": "1ubt1ueG1+bi0LGHh+KwguXahuKj2+KS1rX7gbSSguC40OCS17bZ0ua+RApUU1SEv+SD6b8=", "x": "3MbY1uWW1+TC0LO2h+Oygubqg/6u2+G11rfPh5uhguKf0OK417Tj0uSgh7vpgObz0cTtgrjAgrOOhrGwhrjigrXn", "g": 100}, {"h": "4d36cc8dd04e3667", "t": "hbfqhuHR1ubi1ruA1eW41uCPheCj0buS1eet0eHH1Oa5hrGd1OGKhbXsEwYCAAjTs7XXvLM=", "x": "j5ffhuPB1uTC1rmx1eS61uO/gPyu0bi11eWZ18701OSehrO31OOwhbfy0Le/07qk3ZW517TF17Ld1eDs2+S11ua2", "g": 100}, {"h": "a95812cc93170a22", "t": "h7e70LrS17az2ueH2+G9geXf1Lr0heCYgbX+0bLA1eGwgreb27eI1OexEgVRVFWE5LSBv7Y=", "x": "jZeO0LjC17ST2uW22+C/gebv0ab5heO/gbfK153z1eOXgrWx27Wy1OWv0bTsh+fzipTv1LGT1uXb1OfthuW02uS2", "g": 100}, {"h": "9fe4fde8282a6523", "t": "0eK60rKE1Lq/0eKKgbXoh7KN2rak0rWe0rb8gLeQ0rWwgrfPgbGF0ra8QlYCBFOD4+Dcv7I=", "x": "28KP0rCU1Lif0eC7gbTqh7G936qp0ra50rTIhpij0reXgrXlgbO/0rSigee/1+H0jcCy1LWS1LmNhue8gbi127Lj", "g": 100}, {"h": "01c15ca0b0507903", "t": "hrvo0uHQ1efggreChefrgOfa0reugbCfh+L7h7Oc27S+0+bJ1rLY17rvRgZUCAfTvuWHubU=", "x": "jJvd0uPA1eXAgrWzhebpgOTq16ujgbO4h+DPgZyv27aZ0+Tj1rDi17jxhbfp27Wk0MXp0rKT2raNgrvp1uS10eW6", "g": 100}, {"h": "c6376a301d4b6b39", "t": "0bPvgbeG1rey27uLgLG/0rXZh7Ok0bqb0LGr0LCW0rS72uGe2rfe0bfvEAYHAQLSsbOGsbE=", "x": "25PagbWW1rWS27m6gLC90rbpgq+p0bm80LOf1p+l0rac2uO02rXk0bXx07e60rCl35Po2raQ2rCP1LuxhuW+gbKy", "g": 100}, {"h": "7f3bc4e92c30a6e0", "t": "1Lfo0uGF27e31ruGgOW80LHdhrf10uLOgeH41+SQ2rK92rvJ0rGN2rWwElcIB1GE5LeD67c=", "x": "3pfd0uOV27WX1rm3gOS+0LLtg6v40uHpgePM0cuj2rCa2rnj0rO32reu0ea11OPzipftgLCX17Dd2+e62+Pl1Le2", "g": 100}, {"h": "5c625648c64a0170", "t": "1bOy1OLS0uKygrbR2+DthruIgrP21uad07up1ebHgOKwgePI1LXY1rOxRAQHUwTc5+DX7rc=", "x": "35OH1ODC0uCSgrTg2+Hvhri4h6/71uW607md08n0gOCXgeHi1Lfi1rGvh7W6gLaricC5hbDA27mH2uG+1LXihbay", "g": 100}, {"h": "f16cc26d0e84056b", "t": "27K6heDVgeG11eHX1ba61reNgbugheHP07urh+HB1uHrheOf1rKO17frQQQFVgeHsb6Ev7c=", "x": "0ZKPheLFgeOV1ePm1be41rS9hKetheLo07mfgc7y1uPMheG11rC017X1grW4hbXw357q1LCX2raMhrO7h+O1gLiz", "g": 100}];
  function ls(k, v){ try{ if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); }catch(e){ return null; } }
  function list(){ return BUILTIN.concat(ls(LK) || []); }
  function act(){ return ls(GK); }               /* {h, k} 名前が合ったとき */
  function entry(){ var a = act(); if (!a) return null; var l = list(); for (var i = l.length - 1; i >= 0; i--) if (l[i].h === a.h) return l[i]; return null; }
  function on(){ return !!entry(); }
  function map(){ return ls(MK) || { s:{}, p:0 }; }
  function goal(){ var e = entry(); return e ? (e.g || 100) : 100; }
  function norm(t){ return String(t || "").normalize("NFKC").replace(/[\s・.,、。-]/g, "").toLowerCase(); }
  async function sha(t){ var b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return Array.from(new Uint8Array(b)).map(function(x){ return x.toString(16).padStart(2, "0"); }).join(""); }
  function xd(s, k){ var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i) ^ k.charCodeAt(i % k.length); return new TextDecoder().decode(u); }
  function xe(s, k){ var u = new TextEncoder().encode(s), o = ""; for (var i = 0; i < u.length; i++) o += String.fromCharCode(u[i] ^ k.charCodeAt(i % k.length)); return btoa(o); }
  function prize(){ var e = entry(); return e ? xd(e.t, act().k) : ""; }
  function place(){ var e = entry(); return e ? xd(e.x, act().k) : ""; }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]; }); }

  /* 保護者のリンク（#g=...）を受けとる */
  (function(){
    var m = location.hash.match(/[#&]g=([A-Za-z0-9_\-]+)/); if (!m) return;
    try{
      var j = JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g, "+").replace(/_/g, "/")))));
      var arr = Array.isArray(j) ? j : [j], l = ls(LK) || [];
      arr.forEach(function(e){ if (e && e.h && e.t && e.x){ l = l.filter(function(o){ return o.h !== e.h; }); l.push({ h:e.h, t:e.t, x:e.x, g:+e.g || 100 }); window.__ET_GOT = 1; } });
      ls(LK, l);
    }catch(e){}
    history.replaceState(null, "", location.pathname + location.search);
  })();

  var ORDER = function(G){ var a = [], s = 7; for (var i = 0; i < G; i++) a.push(i); for (var j = G - 1; j > 0; j--){ s = (s * 9301 + 49297) % 233280; var r = Math.floor(s / 233280 * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; };
  function mapSVG(n, G){
    var cols = 10, rows = Math.ceil(G / cols), cw = 300 / cols, ch = 200 / rows, cells = "", shown = {}, o = ORDER(G);
    for (var i = 0; i < Math.min(n, G); i++) shown[o[i]] = 1;
    for (var c = 0; c < G; c++) if (!shown[c]) cells += '<rect x="' + (c % cols) * cw + '" y="' + Math.floor(c / cols) * ch + '" width="' + (cw + .5) + '" height="' + (ch + .5) + '" fill="#7a5c3e"/>';
    return '<svg viewBox="0 0 300 200" style="width:100%;border-radius:12px;display:block;border:3px solid #7a5c3e">' +
      '<rect width="300" height="200" fill="#f3dfb3"/><path d="M40 150 Q20 90 70 60 Q120 20 190 40 Q270 55 262 120 Q255 175 170 172 Q90 185 40 150Z" fill="#a9d38c" stroke="#6b8f4e" stroke-width="3"/>' +
      '<circle cx="95" cy="80" r="14" fill="#6aa84f"/><circle cx="112" cy="92" r="10" fill="#6aa84f"/><path d="M200 70 l14 -24 l14 24z" fill="#9c8a6a"/><path d="M215 60 l10 -16 l10 16z" fill="#b8a582"/>' +
      '<path d="M60 140 C100 120 110 150 140 125 S190 110 205 135" fill="none" stroke="#c0392b" stroke-width="3" stroke-dasharray="6 6"/>' +
      '<path d="M198 128 l16 16 M214 128 l-16 16" stroke="#c0392b" stroke-width="5" stroke-linecap="round"/>' +
      '<g transform="translate(262 34)"><circle r="18" fill="#fff8e6" stroke="#7a5c3e" stroke-width="2"/><path d="M0 -14 L4 0 L0 14 L-4 0Z" fill="#c0392b"/><text y="-19" text-anchor="middle" font-size="9" font-weight="800" fill="#7a5c3e">N</text></g>' +
      cells + '</svg>';
  }
  var css = ".gift{background:linear-gradient(135deg,#fff3c4,#ffd9e6);border:2px solid #f3c77a;border-radius:18px;padding:14px 16px;margin:12px 0;text-align:center}" +
   ".gift h3{margin:0 0 6px;font-size:19px}.gift button{font:inherit;font-weight:800;border:0;border-radius:14px;padding:12px 20px;background:#ff6f91;color:#fff;cursor:pointer;margin-top:10px}" +
   ".gcard{width:min(300px,80%);aspect-ratio:85/54;margin:14px auto;border-radius:14px;background:repeating-linear-gradient(45deg,#e60012 0 14px,#ff4a5a 14px 28px);display:grid;place-items:center;color:#fff;font-weight:900;font-size:24px;box-shadow:0 10px 30px rgba(0,0,0,.25);animation:gspin 1.6s ease-in-out 1}" +
   "@keyframes gspin{0%{transform:rotateY(0) scale(.4)}60%{transform:rotateY(540deg) scale(1.1)}100%{transform:rotateY(720deg) scale(1)}}" +
   ".gwhite{background:#fffdf8;color:#3a3530;border:3px dashed #f3c77a;font-size:17px;padding:10px;line-height:1.6}" +
   ".gcount{font-size:90px;font-weight:900;color:#ff6f91;margin:10px 0;animation:gpop .9s ease-out}@keyframes gpop{0%{transform:scale(2.4);opacity:0}100%{transform:scale(1);opacity:1}}" +
   ".gtoast{position:fixed;left:50%;top:14px;transform:translateX(-50%);background:#fff3c4;border:2px solid #f3c77a;border-radius:999px;padding:8px 18px;font-weight:800;z-index:99;box-shadow:0 6px 18px rgba(0,0,0,.15);animation:gpop .5s ease-out;white-space:nowrap}" +
   ".gbonus{background:linear-gradient(90deg,#ffe066,#ff9ec4);border-radius:14px;padding:8px 12px;font-weight:900;text-align:center;margin-bottom:10px;animation:gpop .6s ease-out}" +
   ".gname{margin:18px 0 0;padding:12px 14px;border-radius:16px;background:#fff;border:2px dashed #eadfcd;font-size:15px}.gname input{font:inherit;font-size:16px;padding:8px 10px;border-radius:10px;border:2px solid #eadfcd;width:min(220px,60%)}.gname button{font:inherit;font-weight:800;border:0;border-radius:10px;padding:9px 14px;margin-left:6px;background:#3a3530;color:#fff}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  function toast(t){ var d = document.createElement("div"); d.className = "gtoast"; d.textContent = t; document.body.appendChild(d); setTimeout(function(){ d.remove(); }, 2200); }
  if (window.__ET_GOT) setTimeout(function(){ toast("📩 受けとりました"); }, 300);

  window.ET_GIFT = {
    on: on, toast: toast,
    /* はじめから入っている子（この端末の持ち主）かどうか：QRバトルで、だれの端末からも外れない「親」になる */
    host: function(){ var a = act(); return !!(a && BUILTIN.some(function(e){ return e.h === a.h; })); }, norm: norm, sha: sha, xe: xe,
    pieces: function(){ return Math.min(map().p, goal()); },
    bonusRoll: function(qid){ return on() && !map().s[qid] && map().p < goal() && Math.random() < 0.18; },
    award: function(qid, ok, bonus){
      if (!on() || !ok) return 0; var m = map(), G = goal(); if (m.s[qid] || m.p >= G) return 0;
      var g = bonus ? 2 : 1; m.s[qid] = 1; m.p = Math.min(G, m.p + g); ls(MK, m);
      toast(m.p >= G ? "🗺️ 地図が完成した！！" : "🗺️ 地図のかけら +" + g + "（あと " + (G - m.p) + " まい）");
      return g;
    },
    bonusBanner: function(){ return '<div class="gbonus">⚡ ボーナス問題！ 正解すると地図のかけら ×2</div>'; },
    box: function(){
      if (!on()) return "";
      var G = goal(), n = this.pieces(), pz = esc(prize());
      if (n >= G) return '<div class="gift"><h3>🗺️ 宝の地図が完成！</h3>' + mapSVG(n, G) + '<p style="margin:10px 0 0">' + pz + 'が…いま、ここに！</p><button onclick="ET_GIFT.show(this)">🎁 受けとる</button><div class="gres"></div></div>';
      return '<div class="gift"><h3>🗺️ 宝の地図をあつめよう</h3><p style="margin:0 0 8px">地図が完成したら<br><b>' + pz + '</b>がもらえる！</p>' + mapSVG(n, G) +
        '<p style="margin:8px 0 0;font-size:14px">地図のかけら：<b>' + n + ' / ' + G + '</b><br>はじめて正解した問題で1まい。⚡ボーナス問題なら2まい！<br>完成した瞬間、この画面にプレゼントが登場するよ。</p></div>';
    },
    show: function(btn){
      var pl = esc(place()), box = btn.parentNode.querySelector(".gres"); btn.remove();
      var n = 3; box.innerHTML = '<div class="gcount">3</div>';
      var iv = setInterval(function(){ n--; if (n > 0){ box.innerHTML = '<div class="gcount">' + n + '</div>'; return; } clearInterval(iv);
        box.innerHTML = '<div class="gcount" style="font-size:60px">ドン！</div><div class="gcard">🎁</div>';
        setTimeout(function(){ box.innerHTML = '<div class="gcard gwhite">…あれ？<br>中身が、ない！？</div>';
          setTimeout(function(){ box.innerHTML = '<p style="font-size:18px;font-weight:800;margin:10px 0">プレゼントは、画面の中じゃない。ほんものが、もうかくしてある！</p><p style="font-size:22px;font-weight:900;color:#d7262f;margin:6px 0">' + pl + '</p>'; }, 2500);
        }, 2200);
      }, 900);
    },
    nameBox: function(id){
      var el = document.getElementById(id); if (!el) return; if (on()){ el.innerHTML = ""; return; }
      el.innerHTML = '<div class="gname">🔑 名前を入れてね<br><input id="gnm" autocomplete="off"><button id="gok">OK</button><div id="gmsg" style="font-size:14px;margin-top:6px"></div></div>';
      var go = async function(){ var v = document.getElementById("gnm"), n = norm(v.value); v.value = ""; if (!n) return;
        var h = (await sha("et|" + n)).slice(0, 16), l = list();
        for (var i = 0; i < l.length; i++) if (l[i].h === h){ ls(GK, { h:h, k:await sha("k|" + n) }); location.reload(); return; }
        document.getElementById("gmsg").textContent = "この名前のひみつは、まだないみたい。"; };
      document.getElementById("gok").onclick = go;
      document.getElementById("gnm").onkeydown = function(e){ if (e.key === "Enter") go(); };
    }
  };
})();
