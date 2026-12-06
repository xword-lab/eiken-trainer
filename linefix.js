/* LINEの中のブラウザでは開かない：Safari／Chromeで開きなおす（記録の場所を1つにするため） */
(function(){
  if (!/ Line\//i.test(navigator.userAgent)) return;
  var u = new URL(location.href);
  if (u.searchParams.get("openExternalBrowser") !== "1"){ u.searchParams.set("openExternalBrowser", "1"); location.replace(u.toString()); return; }
  // それでもLINEの中のときは、先に進めないようにして、開き方を出す
  document.addEventListener("DOMContentLoaded", function(){
    var d = document.createElement("div");
    d.style.cssText = "position:fixed;inset:0;z-index:999999;background:#fff8ec;display:flex;align-items:center;justify-content:center;padding:24px;font:17px/1.8 'Hiragino Sans',sans-serif;color:#3a3530;text-align:center";
    d.innerHTML = '<div style="max-width:380px"><div style="font-size:46px">🧭</div><div style="font-size:22px;font-weight:800;margin:6px 0">LINEの中では開けません</div>' +
      '<p>記録とコインを守るため、<b>Safari</b>（Androidは<b>Chrome</b>）で開いてね。</p>' +
      '<p style="background:#fff;border:2px solid #eadfcd;border-radius:14px;padding:10px 12px;font-size:15px;text-align:left">① 画面の右下（または右上）の <b>︙</b> か <b>共有ボタン</b> をタップ<br>② 「<b>ブラウザで開く</b>」または「<b>Safariで開く</b>」をタップ</p>' +
      '<button id="lfcp" style="font:inherit;font-weight:800;border:0;border-radius:999px;padding:12px 22px;background:#ff6f91;color:#fff">リンクをコピーする</button><p id="lfm" style="font-size:14px;color:#7a6f64"></p></div>';
    document.body.appendChild(d); document.body.style.overflow = "hidden";
    document.getElementById("lfcp").onclick = function(){ var v = new URL(location.href); v.searchParams.delete("openExternalBrowser");
      (navigator.clipboard ? navigator.clipboard.writeText(v.toString()) : Promise.reject()).then(function(){ document.getElementById("lfm").textContent = "コピーしたよ。Safariのアドレスのところにはりつけてね。"; }, function(){ document.getElementById("lfm").textContent = v.toString(); }); };
  });
})();
