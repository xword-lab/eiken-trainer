/* 古いページのためのつなぎ：TT（コイン）を、このアプリのコイン（coin.js）につなぐ。
   コインがふえるのは練習だけ。ゲームの中でコインがふえることはない。 */
(function(){
  var BK = "et_books_v1", cache = null;
  function own(){ try{ return JSON.parse(localStorage.getItem(BK)) || {}; }catch(e){ return {}; } }
  window.TT = {
    C: { BOOK_COST: 30, GAME_COST: 30 },
    get: function(){ cache = { entryYear: 1, name: "", books: own(), points: window.ET_COIN ? ET_COIN.get() : 0 }; return cache; },
    save: function(){ try{ if (cache) localStorage.setItem(BK, JSON.stringify(cache.books || {})); }catch(e){} },
    isTester: function(){ return false; },
    today: function(){ var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); },
    spend: function(n){ return window.ET_COIN ? ET_COIN.spend(n) : false; },
    addPoints: function(){ return 0; }
  };
})();
