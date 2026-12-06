/* 船の旅：練習のセット数で、港から港へ進む（この端末だけ） */
(function(){
  var PORTS = [
    { id:"yonaguni", ja:"与那国島（日本）", en:"Yonaguni Island", lon:123.0, lat:24.45, say:"Yonaguni is the westernmost island of Japan. On clear days, you can see Taiwan from here.", w:[["island","島"],["west","西"],["clear","晴れた"]] },
    { id:"keelung", ja:"基隆（台湾）", en:"Keelung", lon:121.74, lat:25.13, say:"Keelung is a port city in northern Taiwan. Its night market is famous for seafood.", w:[["port","港"],["night market","夜市"],["seafood","海産物"]] },
    { id:"xiamen", ja:"厦門（中国）", en:"Xiamen", lon:118.09, lat:24.48, say:"Xiamen is a port city in southeast China. Many people visit a small island with beautiful old buildings.", w:[["southeast","南東"],["visit","訪れる"],["building","建物"]] },
    { id:"hongkong", ja:"香港", en:"Hong Kong", lon:114.17, lat:22.32, say:"Hong Kong has a beautiful harbor. At night, the tall buildings are full of lights.", w:[["harbor","港・湾"],["tall","高い"],["light","明かり"]] },
    { id:"haiphong", ja:"ハイフォン → ハノイ（ベトナム）", en:"Hai Phong and Hanoi", lon:106.68, lat:20.86, say:"From the port of Hai Phong, we go to Hanoi, the capital of Vietnam. Many people ride motorbikes there.", w:[["capital","首都"],["ride","乗る"],["motorbike","バイク"]] },
    { id:"hcmc", ja:"ホーチミン（ベトナム）", en:"Ho Chi Minh City", lon:106.70, lat:10.78, say:"Ho Chi Minh City is the largest city in Vietnam. The Mekong Delta is not far from here.", w:[["largest","いちばん大きい"],["not far from ～","～から遠くない"]] },
    { id:"phnompenh", ja:"プノンペン（カンボジア）", en:"Phnom Penh", lon:104.92, lat:11.56, say:"We sail up the Mekong River to Phnom Penh, the capital of Cambodia.", w:[["sail","船で行く"],["river","川"],["capital","首都"]] },
    { id:"bangkok", ja:"バンコク（タイ）", en:"Bangkok", lon:100.50, lat:13.76, say:"Bangkok is the capital of Thailand. Boats carry people along the Chao Phraya River.", w:[["boat","ボート"],["carry","運ぶ"],["along ～","～にそって"]] },
    { id:"penang", ja:"ペナン（マレーシア）", en:"Penang", lon:100.33, lat:5.41, say:"Penang is an island in Malaysia. Its old town is famous for street art.", w:[["old town","旧市街"],["famous for ～","～で有名な"],["street art","ストリートアート"]] },
    { id:"kl", ja:"クアラルンプール（マレーシア）", en:"Kuala Lumpur", lon:101.69, lat:3.14, say:"Kuala Lumpur is the capital of Malaysia. The Petronas Twin Towers are very tall.", w:[["twin","ふたごの"],["tower","タワー"]] },
    { id:"singapore", ja:"シンガポール", en:"Singapore", lon:103.82, lat:1.35, say:"Singapore is a small country with a big port. It is clean and green.", w:[["country","国"],["clean","きれいな"],["green","緑が多い"]] },
    { id:"jakarta", ja:"ジャカルタ（インドネシア）", en:"Jakarta", lon:106.85, lat:-6.21, say:"Jakarta is the capital of Indonesia. Indonesia has more than 17,000 islands.", w:[["more than ～","～より多い"],["thousand","千"]] },
    { id:"bali", ja:"バリ島（インドネシア）", en:"Bali", lon:115.19, lat:-8.65, say:"Bali is an island in Indonesia. It is famous for its beaches and rice terraces.", w:[["beach","浜辺"],["rice terrace","棚田"]] },
    { id:"darwin", ja:"ダーウィン（オーストラリア）", en:"Darwin", lon:130.84, lat:-12.46, say:"Darwin is a city in northern Australia. It is warm all year round.", w:[["northern","北の"],["warm","あたたかい"],["all year round","一年中"]] },
    { id:"cairns", ja:"ケアンズ（オーストラリア）", en:"Cairns", lon:145.77, lat:-16.92, say:"Cairns is near the Great Barrier Reef, the largest coral reef system in the world.", w:[["coral reef","サンゴ礁"],["largest","いちばん大きい"],["in the world","世界で"]] }
  ];
  var PER = 2, K = "et_voyage_v1"; // 練習2セットで次の港へ
  function sets(){ try{ var r = JSON.parse(localStorage.getItem("et_kyu_v1")) || {}, st = r.stats || {}, n = 0; for (var k in st) n += st[k].sets || 0; return n; }catch(e){ return 0; } }
  function seen(){ try{ return JSON.parse(localStorage.getItem(K)) || { arr:0 }; }catch(e){ return { arr:0 }; } }
  window.ET_VOYAGE = {
    PORTS: PORTS, PER: PER,
    at: function(){ return Math.min(PORTS.length - 1, Math.floor(sets() / PER)); },
    toNext: function(){ var s = sets(); return this.at() >= PORTS.length - 1 ? 0 : PER - (s % PER); },
    /* 新しく着いた港（まだ見ていない）を返す。見たら記録 */
    newArrival: function(){ var a = this.at(), v = seen(); if (a > v.arr){ v.arr = a; try{ localStorage.setItem(K, JSON.stringify(v)); }catch(e){} return PORTS[a]; } return null; },
    img: function(p, base){ return (base || "") + "img/voyage/" + p.id + ".webp"; }
  };
})();
