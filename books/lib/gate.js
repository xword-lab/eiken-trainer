/* 本の入口：コインで開けた本だけ読める（一度開ければずっと読める） */
window.TTGate = function (id) {
  var own = {}; try{ own = JSON.parse(localStorage.getItem("et_books_v1")) || {}; }catch(e){}
  if (own[id]) return true;
  document.addEventListener("DOMContentLoaded", function () {
    var cost = 30, have = window.ET_COIN ? ET_COIN.get() : 0;
    var d = document.createElement("div");
    d.setAttribute("role", "dialog");
    d.style.cssText = "position:fixed;inset:0;z-index:99999;background:#FBF7EF;display:flex;align-items:center;justify-content:center;padding:24px;font-family:'Klee One','Hiragino Sans','Meiryo',sans-serif;color:#2E3440";
    d.innerHTML = '<div style="max-width:420px;text-align:center;line-height:1.8">' +
      '<div style="font-size:22px;font-weight:700;margin-bottom:8px">📕 この本は、まだ開いていません</div>' +
      '<div style="font-size:16px;margin-bottom:6px">🪙 ' + cost + 'コインで開けると、ずっと読めるよ。</div>' +
      '<div style="font-size:15px;margin-bottom:18px">いまのコイン：<b>' + have + '</b></div>' +
      (have >= cost ? '<button id="gtbuy" style="font:inherit;font-weight:800;border:0;background:#ff6f91;color:#fff;border-radius:999px;padding:12px 24px;font-size:17px;margin:4px">🪙' + cost + 'で開ける</button><br>' :
        '<div style="font-size:15px;color:#b03a2e;margin-bottom:10px">あと ' + (cost - have) + ' コイン。練習でためよう！</div><a href="../../renshu/index.html" style="display:inline-block;background:#3a3530;color:#fff;text-decoration:none;border-radius:999px;padding:12px 24px;font-size:16px;margin:4px">📝 練習する</a><br>') +
      '<a href="../index.html" style="display:inline-block;color:#3B5B7A;margin-top:10px">← 本だなへもどる</a></div>';
    document.body.appendChild(d);
    document.body.style.overflow = "hidden";
    var b = document.getElementById("gtbuy");
    if (b) b.onclick = function(){ if (ET_COIN.spend(cost)){ own[id] = 1; try{ localStorage.setItem("et_books_v1", JSON.stringify(own)); }catch(e){} location.reload(); } };
  });
  return false;
};
