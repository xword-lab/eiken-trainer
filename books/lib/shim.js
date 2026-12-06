/* 本のための小さなつなぎ：コイン（../../coin.js）と、買った本の記録（この端末だけ） */
(function(){
  var K = "et_books_v1";
  function own(){ try{ return JSON.parse(localStorage.getItem(K)) || {}; }catch(e){ return {}; } }
  var cache = null;
  window.TT = {
    C: { BOOK_COST: 30 },
    get: function(){ cache = { entryYear: 1, books: own() }; return cache; },
    save: function(){ try{ if (cache) localStorage.setItem(K, JSON.stringify(cache.books || {})); }catch(e){} },
    isTester: function(){ return false; },
    today: function(){ var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); },
    spend: function(n){ return window.ET_COIN ? ET_COIN.spend(n) : false; }
  };
})();
