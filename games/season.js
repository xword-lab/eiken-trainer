/* シーズン戦：勝つと次の相手へ。6チームに勝てば優勝。優勝するたびに、もっと強いシーズンへ */
(function(){
  var T = {
    baseball: ["ひよこーズ","グリーンフロッグス","ブルーシャークス","サンダーバッツ","レッドドラゴンズ","ワールドスターズ"],
    soccer: ["ペンギンFC","タイガーFC","ファルコンズ","ウルフズ","ギャラクシーFC","レジェンズ"],
    tennis: ["ルーキー・ケン","スピード・ミア","サウスポー・レオ","パワー・ノア","ドラゴン・リン","キング・マックス"]
  };
  function ls(g, v){ var k = "et_season_" + g; try{ if (v === undefined) return JSON.parse(localStorage.getItem(k)) || { st:0, lap:0, w:0, l:0, champ:0, hr:0, goal:0, save:0 }; localStorage.setItem(k, JSON.stringify(v)); }catch(e){ return { st:0, lap:0, w:0, l:0, champ:0, hr:0, goal:0, save:0 }; } }
  window.ET_SEASON = {
    get: function(g){ return ls(g); },
    team: function(g){ var s = ls(g); return T[g][s.st]; },
    stage: function(g){ var s = ls(g); return s.st + 1; },
    /* むずかしさ 0〜： 相手が進むほど、シーズンが進むほど強くなる */
    power: function(g){ var s = ls(g); return s.st + s.lap * 2; },
    lapName: function(g){ var s = ls(g); return s.lap ? (s.lap + 1) + "シーズン目" : "1シーズン目"; },
    add: function(g, key, n){ var s = ls(g); s[key] = (s[key] || 0) + n; ls(g, s); },
    result: function(g, win){ var s = ls(g), out = { champ:false };
      if (win){ s.w++; s.st++; if (s.st >= T[g].length){ s.st = 0; s.lap++; s.champ++; out.champ = true; } } else s.l++;
      ls(g, s); out.s = s; out.next = T[g][s.st]; return out; },
    ladder: function(g){ var s = ls(g); return T[g].map(function(n, i){ return '<span style="display:inline-block;margin:2px;padding:3px 8px;border-radius:999px;font-size:13px;font-weight:800;' +
      (i < s.st ? 'background:#2bb673;color:#fff' : i === s.st ? 'background:#ff6f91;color:#fff' : 'background:#eee;color:#888') + '">' + (i < s.st ? "✔ " : i === s.st ? "▶ " : "") + n + '</span>'; }).join(""); },
    titles: function(g){ var s = ls(g), t = [];
      if (s.champ >= 1) t.push("🏆 チャンピオン" + (s.champ > 1 ? "×" + s.champ : ""));
      if (g === "baseball"){ if (s.hr >= 30) t.push("👑 ホームラン王"); else if (s.hr >= 10) t.push("💪 スラッガー"); else if (s.hr >= 1) t.push("⚾ 初ホームラン"); }
      if (g === "soccer"){ if (s.goal >= 30) t.push("👑 得点王"); else if (s.goal >= 10) t.push("⚡ ストライカー"); if (s.save >= 20) t.push("🧤 守護神"); else if (s.save >= 5) t.push("🧱 好セーブ"); }
      if (g === "tennis"){ if (s.win >= 30) t.push("👑 ウィナー王"); else if (s.win >= 10) t.push("🎾 ショットメーカー"); if (s.rally >= 15) t.push("🔁 ラリーの鬼"); }
      if (s.w >= 20) t.push("🔥 20勝"); else if (s.w >= 5) t.push("✨ 5勝");
      return t; }
  };
})();
