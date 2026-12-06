/* 船の旅：練習のセット数で、港から港へ進む（この端末だけ） */
(function(){
  var PORTS = [
    { id:"osaka", ja:"大阪港（日本）", en:"Osaka Port", lon:135.43, lat:34.65, say:"Our voyage starts at Osaka Port. Let's sail around the world and come back here!", w:[["voyage", "船の旅"], ["around the world", "世界一周"], ["come back", "帰ってくる"]] },
    { id:"matsuyama", ja:"松山港（愛媛県）", en:"Matsuyama, Ehime", lon:132.7, lat:33.86, say:"Ehime is famous for its oranges. Dogo Onsen in Matsuyama is a very old hot spring.", w:[["orange", "みかん"], ["hot spring", "温泉"], ["old", "古い"]] },
    { id:"beppu", ja:"別府（大分県）", en:"Beppu, Oita", lon:131.5, lat:33.28, say:"Beppu has many hot springs. You can see steam coming up all over the town.", w:[["steam", "湯気"], ["all over ～", "～のいたるところで"], ["town", "町"]] },
    { id:"kagoshima", ja:"鹿児島", en:"Kagoshima", lon:130.56, lat:31.59, say:"Kagoshima has an active volcano called Sakurajima. Sometimes ash falls on the city.", w:[["volcano", "火山"], ["active", "活動中の"], ["ash", "灰"]] },
    { id:"naha", ja:"那覇（沖縄県）", en:"Naha, Okinawa", lon:127.68, lat:26.21, say:"Naha is the capital of Okinawa. The sea around Okinawa is clear and blue.", w:[["capital", "県庁所在地・首都"], ["sea", "海"], ["clear", "すんだ"]] },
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
    { id:"cairns", ja:"ケアンズ（オーストラリア）", en:"Cairns", lon:145.77, lat:-16.92, say:"Cairns is near the Great Barrier Reef, the largest coral reef system in the world.", w:[["coral reef","サンゴ礁"],["largest","いちばん大きい"],["in the world","世界で"]] },
    { id:"sydney", ja:"シドニー（オーストラリア）", en:"Sydney", lon:151.21, lat:-33.87, say:"Sydney is famous for its Opera House and its big harbor bridge.", w:[["famous for ～", "～で有名な"], ["bridge", "橋"]] },
    { id:"auckland", ja:"オークランド（ニュージーランド）", en:"Auckland", lon:174.76, lat:-36.85, say:"Auckland is the largest city in New Zealand. It is called the City of Sails.", w:[["largest", "いちばん大きい"], ["sail", "帆"]] },
    { id:"fiji", ja:"スバ（フィジー）", en:"Suva, Fiji", lon:178.44, lat:-18.14, say:"Fiji has more than 300 islands. People say \"Bula!\" to say hello.", w:[["more than ～", "～より多い"], ["say hello", "あいさつする"]] },
    { id:"honolulu", ja:"ホノルル（ハワイ）", en:"Honolulu, Hawaii", lon:-157.86, lat:21.31, say:"Honolulu is in Hawaii. Many people enjoy surfing at Waikiki Beach.", w:[["enjoy ～ing", "～して楽しむ"], ["surfing", "サーフィン"]] },
    { id:"sanfrancisco", ja:"サンフランシスコ（アメリカ）", en:"San Francisco", lon:-122.42, lat:37.77, say:"San Francisco has a famous red bridge, the Golden Gate Bridge.", w:[["red", "赤い"], ["famous", "有名な"]] },
    { id:"panama", ja:"パナマ運河（パナマ）", en:"Panama Canal", lon:-79.92, lat:9.08, say:"The Panama Canal connects the Pacific Ocean and the Atlantic Ocean.", w:[["connect", "つなぐ"], ["ocean", "大洋"]] },
    { id:"newyork", ja:"ニューヨーク（アメリカ）", en:"New York", lon:-74.01, lat:40.71, say:"New York is a huge city. The Statue of Liberty welcomes ships to the port.", w:[["huge", "とても大きい"], ["welcome", "迎える"]] },
    { id:"london", ja:"ロンドン（イギリス）", en:"London", lon:-0.13, lat:51.51, say:"London is the capital of the U.K. Big Ben is a famous clock tower.", w:[["capital", "首都"], ["clock tower", "時計台"]] },
    { id:"barcelona", ja:"バルセロナ（スペイン）", en:"Barcelona", lon:2.17, lat:41.39, say:"Barcelona is in Spain. The church called Sagrada Familia is still being built.", w:[["church", "教会"], ["be being built", "建設中である"]] },
    { id:"rome", ja:"ローマ（イタリア）", en:"Rome", lon:12.5, lat:41.9, say:"Rome is a city with a long history. The Colosseum is about 2,000 years old.", w:[["history", "歴史"], ["～ years old", "～年前の・～歳の"]] },
    { id:"athens", ja:"アテネ（ギリシャ）", en:"Athens", lon:23.73, lat:37.98, say:"Athens is the capital of Greece. The first modern Olympic Games were held here.", w:[["modern", "近代の"], ["be held", "開かれる"]] },
    { id:"egypt", ja:"スエズ運河（エジプト）", en:"Suez Canal, Egypt", lon:32.55, lat:29.97, say:"Ships go through the Suez Canal. The pyramids of Egypt are not far away.", w:[["go through ～", "～を通る"], ["pyramid", "ピラミッド"]] },
    { id:"dubai", ja:"ドバイ（アラブ首長国連邦）", en:"Dubai", lon:55.27, lat:25.2, say:"Dubai has the tallest building in the world. It is very hot in summer.", w:[["tallest", "いちばん高い"], ["hot", "暑い"]] },
    { id:"mumbai", ja:"ムンバイ（インド）", en:"Mumbai", lon:72.88, lat:19.08, say:"Mumbai is a big city in India. Many movies are made here.", w:[["movie", "映画"], ["be made", "作られる"]] },
    { id:"colombo", ja:"コロンボ（スリランカ）", en:"Colombo", lon:79.86, lat:6.93, say:"Sri Lanka is famous for its tea. Colombo is its biggest port.", w:[["tea", "紅茶"], ["biggest", "いちばん大きい"]] },
    { id:"shanghai", ja:"上海（中国）", en:"Shanghai", lon:121.47, lat:31.23, say:"Shanghai is one of the largest cities in the world. Its night view is beautiful.", w:[["one of the ～", "～のうちの1つ"], ["night view", "夜景"]] },
    { id:"busan", ja:"釜山（韓国）", en:"Busan", lon:129.08, lat:35.18, say:"Busan is a port city in South Korea. It is close to Japan.", w:[["close to ～", "～に近い"], ["port city", "港町"]] },
    { id:"osaka_goal", ja:"大阪港（ゴール！）", en:"Osaka Port (Goal)", lon:135.43, lat:34.65, say:"Welcome home! You sailed all the way around the world. Great job!", w:[["welcome home", "おかえり"], ["all the way", "はるばる"], ["Great job!", "よくがんばったね！"]] }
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
    img: function(p, base){ return (base || "") + "img/voyage/" + (p.id === "osaka_goal" ? "osaka" : p.id) + ".webp"; }
  };
})();
