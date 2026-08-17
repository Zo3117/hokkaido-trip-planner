// 候補地(スポット)静的データ
// area: 'sapporo' | 'otaru' | 'airport'
// genre: 'sightseeing' | 'gourmet' | 'cafe' | 'experience' | 'move'

export const genreMeta = {
  sightseeing: { label: '観光', icon: '⛰️' },
  gourmet: { label: 'グルメ', icon: '🍜' },
  cafe: { label: 'カフェ', icon: '☕' },
  experience: { label: '体験', icon: '🎨' },
  move: { label: '移動', icon: '🚗' },
  hotel: { label: '宿泊', icon: '🏨' },
};

export const areaMeta = {
  sapporo: { label: '札幌', color: '#2D6E7E' },
  otaru: { label: '小樽', color: '#8B6BA8' },
  airport: { label: '新千歳空港', color: '#E8A33D' },
};

export const spots = [
  // ---------------- 札幌 (20+) ----------------
  { id: 'sp-odori-park', area: 'sapporo', name: '大通公園', genre: 'sightseeing', lat: 43.0605, lng: 141.3547, address: '札幌市中央区大通西', duration: '30分', description: '札幌の中心を東西に貫く公園。季節ごとのイベントも開催。', price: '無料', url: 'https://www.sapporo-park.or.jp/odori/' },
  { id: 'sp-clock-tower', area: 'sapporo', name: '札幌市時計台', genre: 'sightseeing', lat: 43.0625, lng: 141.3538, address: '札幌市中央区北1条西2丁目', duration: '20分', description: '札幌のシンボル的な歴史的建造物。', price: '200円', url: 'https://sapporoshi-tokeidai.jp/' },
  { id: 'sp-hokkaido-jingu', area: 'sapporo', name: '北海道神宮', genre: 'sightseeing', lat: 43.0522, lng: 141.3057, address: '札幌市中央区宮ケ丘474', duration: '45分', description: '北海道総鎮守。円山公園に隣接し緑豊か。', price: '無料', url: 'https://www.hokkaidojingu.or.jp/' },
  { id: 'sp-maruyama-zoo', area: 'sapporo', name: '円山動物園', genre: 'sightseeing', lat: 43.0575, lng: 141.3117, address: '札幌市中央区宮ケ丘3-1', duration: '90分', description: 'ホッキョクグマ館などが人気の市立動物園。', price: '800円', url: 'https://www.city.sapporo.jp/zoo/' },
  { id: 'sp-shiroikoibito', area: 'sapporo', name: '白い恋人パーク', genre: 'experience', lat: 43.0768, lng: 141.2822, address: '札幌市西区宮の沢2条2丁目', duration: '60分', description: 'お菓子作り体験ができるテーマパーク。', price: '600円', url: 'https://www.shiroikoibitopark.jp/' },
  { id: 'sp-nijo-market', area: 'sapporo', name: '二条市場', genre: 'gourmet', lat: 43.0609, lng: 141.3555, address: '札幌市中央区南3条東1丁目', duration: '40分', description: '海鮮丼や新鮮な魚介が並ぶ市場。', price: '-', url: 'https://nijomarket.com/' },
  { id: 'sp-moiwa-ropeway', area: 'sapporo', name: '藻岩山ロープウェイ', genre: 'sightseeing', lat: 43.0398, lng: 141.3222, address: '札幌市中央区伏見5丁目3-7', duration: '70分', description: '山頂からの夜景・景色が有名。', price: '1,900円', url: 'https://mt-moiwa.jp/' },
  { id: 'sp-tv-tower', area: 'sapporo', name: 'さっぽろテレビ塔', genre: 'sightseeing', lat: 43.0609, lng: 141.3567, address: '札幌市中央区大通西1丁目', duration: '30分', description: '大通公園東端に立つ展望塔。', price: '1,000円', url: 'https://www.tv-tower.co.jp/' },
  { id: 'sp-hokudai', area: 'sapporo', name: '北海道大学 構内(北大キャンパス)', genre: 'sightseeing', lat: 43.0766, lng: 141.3389, address: '札幌市北区北8条西5丁目', duration: '40分', description: 'ポプラ並木など緑豊かなキャンパスを散策。', price: '無料', url: 'https://www.hokudai.ac.jp/' },
  { id: 'sp-susukino', area: 'sapporo', name: 'すすきの', genre: 'gourmet', lat: 43.0554, lng: 141.3564, address: '札幌市中央区南4条〜南7条西', duration: '90分', description: '北海道最大の繁華街。飲食店多数。', price: '-', url: '' },
  { id: 'sp-beer-garden', area: 'sapporo', name: 'サッポロビール園', genre: 'gourmet', lat: 43.0731, lng: 141.3789, address: '札幌市東区北7条東9丁目2-10', duration: '90分', description: 'ジンギスカン食べ放題で有名なビール園。', price: '-', url: 'https://www.sapporo-bier-garten.jp/' },
  { id: 'sp-hitsujigaoka', area: 'sapporo', name: '羊ヶ丘展望台', genre: 'sightseeing', lat: 43.0180, lng: 141.4200, address: '札幌市豊平区羊ケ丘1', duration: '40分', description: 'クラーク博士像がある展望スポット。', price: '600円', url: 'https://www.hitsujigaoka.jp/' },
  { id: 'sp-dome', area: 'sapporo', name: '札幌ドーム', genre: 'sightseeing', lat: 42.9998, lng: 141.4103, address: '札幌市豊平区羊ケ丘1', duration: '60分', description: 'プロ野球・サッカーの本拠地。見学ツアーあり。', price: '1,500円', url: 'https://www.sapporo-dome.co.jp/' },
  { id: 'sp-nakajima-park', area: 'sapporo', name: '中島公園', genre: 'sightseeing', lat: 43.0464, lng: 141.3536, address: '札幌市中央区中島公園1', duration: '30分', description: '市街地にある緑豊かな公園。', price: '無料', url: '' },
  { id: 'sp-akarenga', area: 'sapporo', name: '北海道庁旧本庁舎(赤れんが庁舎)', genre: 'sightseeing', lat: 43.0631, lng: 141.3469, address: '札幌市中央区北3条西6丁目', duration: '30分', description: '赤レンガが美しい明治期の洋風建築。', price: '無料', url: '' },
  { id: 'sp-jogaishijo', area: 'sapporo', name: '札幌中央卸売市場 場外市場', genre: 'gourmet', lat: 43.0733, lng: 141.3244, address: '札幌市中央区北11条西21丁目', duration: '50分', description: '海鮮丼や名物グルメが並ぶ市場。', price: '-', url: '' },
  { id: 'sp-morihiko', area: 'sapporo', name: '森彦(もりひこ)', genre: 'cafe', lat: 43.0553, lng: 141.3236, address: '札幌市中央区南2条西26丁目', duration: '40分', description: '古民家を改装した人気カフェ。', price: '-', url: '' },
  { id: 'sp-rokkatei', area: 'sapporo', name: '六花亭 札幌本店', genre: 'cafe', lat: 43.0592, lng: 141.3535, address: '札幌市中央区北4条西6丁目', duration: '20分', description: '北海道銘菓の直営店。ラウンジで喫茶も。', price: '-', url: 'https://www.rokkatei.co.jp/' },
  { id: 'sp-kinotoya', area: 'sapporo', name: 'きのとや 大通公園店', genre: 'cafe', lat: 43.0613, lng: 141.3521, address: '札幌市中央区大通西3丁目', duration: '20分', description: '焼きたてチーズタルトが人気の菓子店。', price: '-', url: 'https://www.kinotoya.com/' },
  { id: 'sp-moma', area: 'sapporo', name: '北海道立近代美術館', genre: 'sightseeing', lat: 43.0632, lng: 141.3400, address: '札幌市中央区北1条西17丁目', duration: '60分', description: '近代美術を中心に展示する美術館。', price: '510円', url: '' },
  { id: 'sp-factory', area: 'sapporo', name: 'サッポロファクトリー', genre: 'experience', lat: 43.0644, lng: 141.3617, address: '札幌市中央区北2条東4丁目', duration: '60分', description: 'レンガ造りの複合商業施設。', price: '無料', url: 'https://sapporofactory.jp/' },
  { id: 'sp-soupcurry', area: 'sapporo', name: 'スープカレー ガラク', genre: 'gourmet', lat: 43.0596, lng: 141.3543, address: '札幌市中央区南3条西8丁目', duration: '60分', description: '札幌名物スープカレーの人気店。', price: '-', url: '' },
  { id: 'sp-jingisukan', area: 'sapporo', name: 'ジンギスカン だるま本店', genre: 'gourmet', lat: 43.0552, lng: 141.3556, address: '札幌市中央区南5条西4丁目', duration: '60分', description: 'すすきにある老舗ジンギスカン店。', price: '-', url: '' },

  // ---------------- 小樽 (20+) ----------------
  { id: 'ot-canal', area: 'otaru', name: '小樽運河', genre: 'sightseeing', lat: 43.1998, lng: 140.9947, address: '小樽市港町', duration: '60分', description: '小樽を代表する風景。夜のライトアップも人気。', price: '無料', url: 'https://otaru.gr.jp/' },
  { id: 'ot-orgel', area: 'otaru', name: '小樽オルゴール堂 本館', genre: 'experience', lat: 43.1974, lng: 140.9967, address: '小樽市住吉町4-1', duration: '30分', description: '国内最大級のオルゴール専門店。', price: '無料', url: 'https://www.otaru-orgel.co.jp/' },
  { id: 'ot-kitaichi', area: 'otaru', name: '北一硝子三号館', genre: 'experience', lat: 43.1972, lng: 140.9962, address: '小樽市堺町7-26', duration: '40分', description: 'ガラス製品を扱う小樽を代表するお店。', price: '無料', url: 'https://www.kitaichiglass.co.jp/' },
  { id: 'ot-dekkanyokocho', area: 'otaru', name: '小樽出抜横丁', genre: 'gourmet', lat: 43.1990, lng: 140.9945, address: '小樽市色内1丁目', duration: '50分', description: '海鮮丼・ラーメンなど飲食店が集まる横丁。', price: '-', url: '' },
  { id: 'ot-letao', area: 'otaru', name: 'ルタオ本店', genre: 'cafe', lat: 43.1972, lng: 140.9975, address: '小樽市堺町7-16', duration: '30分', description: 'ドゥーブルフロマージュで有名な洋菓子店。', price: '-', url: 'https://www.letao.jp/' },
  { id: 'ot-blue-cave', area: 'otaru', name: '青の洞窟クルーズ(積丹方面)', genre: 'experience', lat: 43.3500, lng: 140.6100, address: '積丹半島沖', duration: '55分', description: '船で神秘的な青い洞窟を巡るクルーズ。', price: '3,000円', url: '' },
  { id: 'ot-tenguyama', area: 'otaru', name: '天狗山展望台', genre: 'sightseeing', lat: 43.1866, lng: 140.9834, address: '小樽市最上2丁目16-15', duration: '45分', description: '小樽市街と石狩湾を一望できる展望台。', price: '1,000円', url: '' },
  { id: 'ot-museum', area: 'otaru', name: '小樽市総合博物館', genre: 'sightseeing', lat: 43.2036, lng: 141.0037, address: '小樽市手宮1丁目3-6', duration: '60分', description: '鉄道と科学の歴史を紹介する博物館。', price: '400円', url: '' },
  { id: 'ot-tegiya-line', area: 'otaru', name: '旧手宮線跡地', genre: 'sightseeing', lat: 43.2028, lng: 140.9989, address: '小樽市色内1丁目', duration: '20分', description: '廃線跡を利用した散策路。', price: '無料', url: '' },
  { id: 'ot-sakaimachi', area: 'otaru', name: '堺町通り商店街', genre: 'experience', lat: 43.1965, lng: 140.9970, address: '小樽市堺町', duration: '60分', description: 'ガラス工芸・スイーツ店が並ぶメインストリート。', price: '無料', url: '' },
  { id: 'ot-aquarium', area: 'otaru', name: '小樽水族館', genre: 'sightseeing', lat: 43.2242, lng: 140.9689, address: '小樽市祝津3丁目303', duration: '90分', description: 'イルカ・トドのショーが人気の水族館。', price: '1,800円', url: 'https://otaru-aq.jp/' },
  { id: 'ot-tanaka-shuzo', area: 'otaru', name: '田中酒造 亀甲蔵', genre: 'experience', lat: 43.1927, lng: 140.9928, address: '小樽市信香町2-2', duration: '30分', description: '日本酒の酒蔵見学と試飲ができる。', price: '無料', url: '' },
  { id: 'ot-kihinkan', area: 'otaru', name: '小樽貴賓館(旧青山別邸)', genre: 'sightseeing', lat: 43.2306, lng: 141.0142, address: '小樽市祝津3丁目63', duration: '50分', description: 'ニシン漁で栄えた豪商の邸宅。', price: '1,100円', url: '' },
  { id: 'ot-sushidori', area: 'otaru', name: '寿司屋通り', genre: 'gourmet', lat: 43.1965, lng: 140.9958, address: '小樽市稲穂・花園周辺', duration: '60分', description: '寿司店が軒を連ねる小樽随一のグルメ通り。', price: '-', url: '' },
  { id: 'ot-naruto', area: 'otaru', name: '小樽なると屋', genre: 'gourmet', lat: 43.1958, lng: 140.9955, address: '小樽市稲穂3丁目16-13', duration: '40分', description: '半身揚げが名物の老舗食堂。', price: '-', url: '' },
  { id: 'ot-otarubeer', area: 'otaru', name: '小樽ビール 小樽倉庫No.1', genre: 'gourmet', lat: 43.1993, lng: 140.9942, address: '小樽市港町5-4', duration: '60分', description: '運河沿いの地ビール醸造所直営レストラン。', price: '-', url: 'https://otarubeer.com/' },
  { id: 'ot-merhen', area: 'otaru', name: 'メルヘン交差点', genre: 'sightseeing', lat: 43.1975, lng: 140.9968, address: '小樽市堺町', duration: '15分', description: '蒸気時計がある人気の撮影スポット。', price: '無料', url: '' },
  { id: 'ot-geijutsumura', area: 'otaru', name: '小樽芸術村', genre: 'sightseeing', lat: 43.1930, lng: 140.9970, address: '小樽市色内1丁目3-1', duration: '60分', description: '歴史的建造物を活用した美術館群。', price: '2,000円', url: 'https://www.nitorihd.co.jp/otaru-art-base/' },
  { id: 'ot-bok', area: 'otaru', name: '日本銀行旧小樽支店 金融資料館', genre: 'sightseeing', lat: 43.1958, lng: 140.9950, address: '小樽市色内1丁目11-16', duration: '30分', description: '「北のウォール街」の歴史を伝える資料館。', price: '無料', url: '' },
  { id: 'ot-canal-cruise', area: 'otaru', name: '小樽運河クルーズ', genre: 'experience', lat: 43.1997, lng: 140.9947, address: '小樽市港町', duration: '40分', description: '運河を舟で巡るクルーズ体験。', price: '1,800円', url: 'https://otaru.cc/' },
  { id: 'ot-rokkatei-canal', area: 'otaru', name: '六花亭 小樽運河店', genre: 'cafe', lat: 43.1985, lng: 140.9950, address: '小樽市堺町3-1', duration: '20分', description: '運河沿いにある六花亭の喫茶店舗。', price: '-', url: '' },
  { id: 'ot-kinotoya-merhen', area: 'otaru', name: 'きのとや メルヘン交差点店', genre: 'cafe', lat: 43.1976, lng: 140.9967, address: '小樽市堺町6-4', duration: '20分', description: '出来立てスイーツが楽しめるカフェ。', price: '-', url: '' },
  { id: 'ot-wakadori', area: 'otaru', name: '若鶏時代 なると本店', genre: 'gourmet', lat: 43.1955, lng: 140.9958, address: '小樽市稲穂3丁目16-14', duration: '40分', description: '若鶏の半身揚げ発祥と言われる名店。', price: '-', url: '' },

  // ---------------- 新千歳空港・帰路 ----------------
  { id: 'ap-gourmet', area: 'airport', name: '新千歳空港 グルメ街', genre: 'gourmet', lat: 42.7752, lng: 141.6923, address: '千歳市美々987-22', duration: '40分', description: '北海道各地のご当地グルメが集結。', price: '-', url: 'https://www.new-chitose-airport.jp/' },
  { id: 'ap-royce', area: 'airport', name: 'ロイズ チョコレートワールド', genre: 'experience', lat: 42.7752, lng: 141.6923, address: '新千歳空港ターミナルビル', duration: '30分', description: 'チョコレートの製造工程が見学できる。', price: '無料', url: 'https://www.royce.com/' },
  { id: 'ap-outlet', area: 'airport', name: '千歳アウトレットモール・レラ', genre: 'experience', lat: 42.8236, lng: 141.6461, address: '千歳市柏台南1丁目2-1', duration: '60分', description: '空港近くの大型アウトレットモール。', price: '無料', url: '' },
  { id: 'ap-onsen', area: 'airport', name: '新千歳空港温泉', genre: 'experience', lat: 42.7752, lng: 141.6923, address: '新千歳空港国内線ターミナル', duration: '60分', description: '空港内で楽しめる温泉施設。', price: '1,500円', url: '' },
  { id: 'ap-ramen', area: 'airport', name: '新千歳空港 北海道ラーメン道場', genre: 'gourmet', lat: 42.7752, lng: 141.6923, address: '新千歳空港ターミナルビル', duration: '30分', description: '道内有名ラーメン店が集まるフロア。', price: '-', url: '' },
];

export function spotsByArea(area) {
  return spots.filter((s) => s.area === area);
}
