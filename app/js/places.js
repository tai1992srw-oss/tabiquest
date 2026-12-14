// 名所データ。名所ごとに1つの設定を持つ
// kind: 'dot'＝Canva の見本を写し取ったドット絵、'photo'＝ドット絵ができるまでの仮の写真
// 緯度・経度と半径は仮の値（到着と判定する距離はまだ決めていない）
import { PHOTO_PLACES } from './photo_places.js';
import { PLAIN_PLACES } from './plain_places.js';
import { BONUS, SHOP } from './rewards.js';

export const CATEGORIES = ['神社・寺', '城・史跡', '自然・絶景', '街並み・港', '夜景', '温泉', '食・市場', 'テーマパーク・施設'];

const DOT = [
  {
    id: 'minatomirai', kind: 'dot', no: '014-01', name: 'みなとみらい', pref: '神奈川県', city: '横浜市西区',
    lat: 35.4556, lng: 139.6360, radius: 500, categories: ['街並み・港', '夜景'],
    scene: 'minatomirai', times: ['day', 'morning', 'evening', 'night'],
    welcome: 'ようこそ、みなとみらいへ！',
    title: { lines: ['みなと', 'みらい'], size: 20, x: [35.4, 25.6] },   // 題字：ランドマークタワーにかからないよう右に寄せる（単位は cqw。ui.js の titleHTML）
    item: { id: 'mm-wheel', name: '観覧車のミニチュア（仮）' },
    alt: 'みなとみらいの海ぞいの遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    id: 'chukagai', kind: 'dot', no: '014-02', name: '横浜中華街', pref: '神奈川県', city: '横浜市中区',
    lat: 35.4437, lng: 139.6466, radius: 400, categories: ['食・市場', '街並み・港'],
    scene: 'chukagai', times: ['day', 'morning', 'evening', 'night'],
    welcome: 'ようこそ、横浜中華街へ！',
    title: { lines: ['横浜中華街'], top: 6.6 },   // 題字：門にかからないよう、1行にして空のところへ
    item: { id: 'ck-nikuman', name: 'ほかほか肉まん（仮）' },
    alt: '横浜中華街の門の前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex で作った昼の1枚（みなとみらいの絵を見本にした）。朝・夕暮れ・夜は色づけだけ
    id: 'kamakura-koukoumae', kind: 'dot', no: '014-11', name: '鎌倉高校前の踏切', pref: '神奈川県', city: '鎌倉市',
    lat: 35.3067, lng: 139.5003, radius: 250, categories: ['自然・絶景', '街並み・港'],
    scene: 'kamakura', times: ['day', 'morning', 'evening', 'night'],
    welcome: 'ようこそ、鎌倉高校前へ！',
    title: { lines: ['鎌倉', '高校前'] },
    item: { id: 'kk-signal', name: '踏切のキーホルダー（仮）' },
    alt: '海の見える鎌倉高校前の踏切の坂に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。芝生から見上げる構図。夕暮れに灯り、夜はライトアップ
    id: 'tokyotower', kind: 'dot', no: '013-01', name: '東京タワー', pref: '東京都', city: '港区',
    lat: 35.658611, lng: 139.745556, radius: 250, categories: ['夜景', '街並み・港'],
    scene: 'tokyotower', times: ['day', 'morning', 'evening', 'night'],
    blurb: '1958年にできた高さ333mの電波塔。夜のライトアップが見どころ',
    welcome: 'ようこそ、東京タワーへ！',
    title: { tate: [['東京', 13.3, 21.5], ['タワー', 63.6, 16.9]], top: 12, yk: [7.7, -11.3], he: [78.5, 42] },   // 題字：主役がまん中に立つので、たて書きで両わきに（[文字, 左, 大きさ]）
    item: { id: 'tokyotower-omiyage', name: '東京タワーの置物（仮）' },
    alt: '芝生から見上げる東京タワーの前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。実物の写真を形の見本にした三ツ鳥居とオオカミの像
    id: 'saitama-014', kind: 'dot', no: '011-14', name: '三峯神社', pref: '埼玉県', city: '秩父市',
    lat: 35.925431, lng: 138.930397, radius: 400, categories: ['神社・寺'],
    scene: 'mitsumine', times: ['day', 'morning', 'evening', 'night'],
    blurb: '奥秩父の山の上の神社。三ツ鳥居とオオカミの狛犬',
    welcome: 'ようこそ、三峯神社へ！',
    title: { lines: ['三峯神社'], top: 6.6 },   // 題字：鳥居にかからないよう、1行にして木と空のところへ
    item: { id: 'saitama-014-omiyage', name: 'オオカミの置物（仮）' },
    alt: '三峯神社の三ツ鳥居の前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。実物の写真を形の見本にした権現造の社殿。夕暮れ・夜は中から灯る
    id: 'saitama-013', kind: 'dot', no: '011-13', name: '秩父神社', pref: '埼玉県', city: '秩父市',
    lat: 35.997876, lng: 139.083999, radius: 250, categories: ['神社・寺'],
    scene: 'chichibu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '秩父の総社。12月の秩父夜祭',
    welcome: 'ようこそ、秩父神社へ！',
    title: { lines: ['秩父神社'], top: 6.6 },
    item: { id: 'saitama-013-omiyage', name: '子育ての虎の置物（仮）' },
    alt: '秩父神社の社殿の前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。実物の写真を形の見本にした、竜の彫刻と白い柱の社殿。夕暮れ・夜は灯籠が灯る
    id: 'saitama-012', kind: 'dot', no: '011-12', name: '宝登山神社', pref: '埼玉県', city: '長瀞町',
    lat: 36.093222, lng: 139.103097, radius: 300, categories: ['神社・寺'],
    scene: 'hodosan', times: ['day', 'morning', 'evening', 'night'],
    blurb: '長瀞の宝登山のふもとの神社。色あざやかな彫刻',
    welcome: 'ようこそ、宝登山神社へ！',
    title: { lines: ['宝登山神社'], top: 6.6 },
    item: { id: 'saitama-012-omiyage', name: '宝登山のお守り（仮）' },
    alt: '宝登山神社の石段の下に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚と、ライン下りの舟）。実物の写真を形の見本にした岩畳と対岸の崖
    id: 'saitama-011', kind: 'dot', no: '011-11', name: '長瀞の岩畳', pref: '埼玉県', city: '長瀞町',
    lat: 36.091783, lng: 139.116997, radius: 400, categories: ['自然・絶景'],
    scene: 'nagatoro', times: ['day', 'morning', 'evening', 'night'],
    blurb: '荒川ぞいに広がる岩の河原。ライン下りの舟',
    welcome: 'ようこそ、長瀞の岩畳へ！',
    title: { lines: ['長瀞の岩畳'], top: 6.6 },
    item: { id: 'saitama-011-omiyage', name: 'ライン下りの舟の模型（仮）' },
    alt: '長瀞の岩畳の上に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。実物の写真を形の見本にした芝桜の丘と武甲山。芝桜は春だけ咲く
    id: 'saitama-015', kind: 'dot', no: '011-15', name: '羊山公園', pref: '埼玉県', city: '秩父市',
    lat: 35.985556, lng: 139.08875, radius: 400, categories: ['自然・絶景'],
    scene: 'hitsujiyama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '秩父の丘の公園。春は芝桜の丘',
    welcome: 'ようこそ、羊山公園へ！',
    title: { lines: ['羊山公園'], top: 6.6 },
    item: { id: 'saitama-015-omiyage', name: '芝桜のしおり（仮）' },
    alt: '羊山公園の芝桜の丘の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。赤レンガ倉庫を広場からななめに見る
    id: 'akarenga', kind: 'dot', no: '014-03', name: '横浜赤レンガ倉庫', pref: '神奈川県', city: '横浜市中区',
    lat: 35.4522, lng: 139.643, radius: 250, categories: ['街並み・港', '夜景', '城・史跡'],
    scene: 'akarenga', times: ['day', 'morning', 'evening', 'night'],
    blurb: '明治・大正の倉庫を使った商業施設。季節のイベント',
    welcome: 'ようこそ、横浜赤レンガ倉庫へ！',
    item: { id: 'akarenga-omiyage', name: 'レンガのキーホルダー（仮）' },
    alt: '横浜赤レンガ倉庫の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。山下公園の遊歩道から氷川丸を見る
    id: 'yamashita', kind: 'dot', no: '014-04', name: '山下公園', pref: '神奈川県', city: '横浜市中区',
    lat: 35.445778, lng: 139.64975, radius: 350, categories: ['街並み・港', '自然・絶景'],
    scene: 'yamashita', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海沿いの公園。氷川丸が係留されている。秋はバラ',
    welcome: 'ようこそ、山下公園へ！',
    item: { id: 'yamashita-omiyage', name: '氷川丸の模型（仮）' },
    alt: '山下公園の海ぞいの遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大さん橋の屋上（くじらのせなか）から、みなとみらいを見る
    id: 'osanbashi', kind: 'dot', no: '014-05', name: '大さん橋', pref: '神奈川県', city: '横浜市中区',
    lat: 35.4517, lng: 139.648, radius: 300, categories: ['街並み・港', '夜景'],
    scene: 'osanbashi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '船の形の客船ターミナル。屋上から港の夜景',
    welcome: 'ようこそ、大さん橋へ！',
    item: { id: 'osanbashi-omiyage', name: '客船の模型（仮）' },
    alt: '大さん橋の屋上の板張りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大池ごしに三重塔を見る
    id: 'sankeien', kind: 'dot', no: '014-06', name: '三溪園', pref: '神奈川県', city: '横浜市中区',
    lat: 35.41695, lng: 139.660042, radius: 400, categories: ['自然・絶景', '城・史跡'],
    scene: 'sankeien', times: ['day', 'morning', 'evening', 'night'],
    blurb: '歴史的建造物を移した日本庭園。三重塔',
    welcome: 'ようこそ、三溪園へ！',
    item: { id: 'sankeien-omiyage', name: '三重塔の置物（仮）' },
    alt: '三溪園の大池のほとりに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。阿字ヶ池にかかる赤い反橋と金堂
    id: 'kanagawa-070', kind: 'dot', no: '014-40', name: '称名寺（金沢文庫）', pref: '神奈川県', city: '横浜市金沢区',
    lat: 35.344181, lng: 139.630392, radius: 250, categories: ['神社・寺', '自然・絶景', '城・史跡'],
    scene: 'shomyoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '鎌倉時代の浄土庭園。となりに県立金沢文庫',
    welcome: 'ようこそ、称名寺（金沢文庫）へ！',
    item: { id: 'kanagawa-070-omiyage', name: '赤い橋の置物（仮）' },
    alt: '称名寺の池のほとりに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。舞殿・大石段・本宮を正面から
    id: 'tsurugaoka', kind: 'dot', no: '014-07', name: '鶴岡八幡宮', pref: '神奈川県', city: '鎌倉市',
    lat: 35.326081, lng: 139.556417, radius: 350, categories: ['神社・寺', '城・史跡'],
    scene: 'tsurugaoka', times: ['day', 'morning', 'evening', 'night'],
    blurb: '鎌倉幕府ゆかりの神社。若宮大路の先にある',
    welcome: 'ようこそ、鶴岡八幡宮へ！',
    item: { id: 'tsurugaoka-omiyage', name: '鳩のお守り（仮）' },
    alt: '鶴岡八幡宮の舞殿の前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。高徳院の大仏を正面から見上げる
    id: 'daibutsu', kind: 'dot', no: '014-08', name: '鎌倉大仏（高徳院）', pref: '神奈川県', city: '鎌倉市',
    lat: 35.316861, lng: 139.535722, radius: 200, categories: ['神社・寺', '城・史跡'],
    scene: 'daibutsu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高さ約11mの国宝の阿弥陀如来像',
    welcome: 'ようこそ、鎌倉大仏（高徳院）へ！',
    item: { id: 'daibutsu-omiyage', name: '大仏の置物（仮）' },
    alt: '鎌倉大仏の前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。石段の上の観音堂と、両わきのあじさい
    id: 'kanagawa-034', kind: 'dot', no: '014-14', name: '長谷寺（鎌倉）', pref: '神奈川県', city: '鎌倉市',
    lat: 35.312464, lng: 139.532995, radius: 200, categories: ['神社・寺', '自然・絶景'],
    scene: 'hasedera', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海を見下ろす寺。6月のあじさい',
    welcome: 'ようこそ、長谷寺（鎌倉）へ！',
    item: { id: 'kanagawa-034-omiyage', name: 'あじさいのしおり（仮）' },
    alt: '長谷寺の石段の下に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。建長寺の三門を正面から
    id: 'kanagawa-049', kind: 'dot', no: '014-21', name: '建長寺', pref: '神奈川県', city: '鎌倉市',
    lat: 35.331789, lng: 139.555347, radius: 300, categories: ['神社・寺'],
    scene: 'kenchoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '鎌倉五山の第一位の禅寺',
    welcome: 'ようこそ、建長寺へ！',
    item: { id: 'kanagawa-049-omiyage', name: '三門の置物（仮）' },
    alt: '建長寺の三門の前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。石段の上の山門を木立の中から見上げる
    id: 'kanagawa-050', kind: 'dot', no: '014-22', name: '円覚寺', pref: '神奈川県', city: '鎌倉市',
    lat: 35.337704, lng: 139.547498, radius: 300, categories: ['神社・寺'],
    scene: 'engakuji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '北鎌倉駅前の禅寺。国宝の舎利殿',
    welcome: 'ようこそ、円覚寺へ！',
    item: { id: 'kanagawa-050-omiyage', name: '山門の置物（仮）' },
    alt: '円覚寺の石段の下に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。報国寺の竹の庭
    id: 'kanagawa-051', kind: 'dot', no: '014-23', name: '報国寺（竹の寺）', pref: '神奈川県', city: '鎌倉市',
    lat: 35.32, lng: 139.5693, radius: 150, categories: ['神社・寺', '自然・絶景'],
    scene: 'hokokuji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '竹林の庭で抹茶がいただける寺',
    welcome: 'ようこそ、報国寺（竹の寺）へ！',
    item: { id: 'kanagawa-051-omiyage', name: '竹の茶しゃく（仮）' },
    alt: '報国寺の竹林の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。片瀬の砂浜から江の島と灯台を見る
    id: 'enoshima', kind: 'dot', no: '014-09', name: '江の島（江島神社）', pref: '神奈川県', city: '藤沢市',
    lat: 35.299331, lng: 139.480908, radius: 600, categories: ['自然・絶景', '神社・寺', '夜景'],
    scene: 'enoshima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '橋で渡れる島。江島神社と展望灯台。冬は夜のイルミネーション',
    welcome: 'ようこそ、江の島（江島神社）へ！',
    item: { id: 'enoshima-omiyage', name: '貝がらのお守り（仮）' },
    alt: '江の島を望む砂浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。城ヶ島の馬の背洞門
    id: 'kanagawa-054', kind: 'dot', no: '014-26', name: '城ヶ島', pref: '神奈川県', city: '三浦市',
    lat: 35.133889, lng: 139.618611, radius: 800, categories: ['自然・絶景'],
    scene: 'jogashima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '三浦半島の先の島。馬の背洞門と夕日',
    welcome: 'ようこそ、城ヶ島へ！',
    item: { id: 'kanagawa-054-omiyage', name: '洞門の絵はがき（仮）' },
    alt: '城ヶ島の岩場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。猿島の要塞跡の切通しとレンガのトンネル
    id: 'kanagawa-055', kind: 'dot', no: '014-27', name: '猿島', pref: '神奈川県', city: '横須賀市',
    lat: 35.286111, lng: 139.694167, radius: 300, categories: ['自然・絶景', '城・史跡'],
    scene: 'sarushima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '東京湾の無人島。旧日本軍の要塞跡。船で渡る',
    welcome: 'ようこそ、猿島へ！',
    item: { id: 'kanagawa-055-omiyage', name: 'レンガの文鎮（仮）' },
    alt: '猿島の切通しの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。本丸広場から天守を見上げる
    id: 'odawarajo', kind: 'dot', no: '014-10', name: '小田原城', pref: '神奈川県', city: '小田原市',
    lat: 35.250833, lng: 139.153611, radius: 300, categories: ['城・史跡'],
    scene: 'odawarajo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '北条氏の城。天守閣は1960年の再建。春は桜',
    welcome: 'ようこそ、小田原城へ！',
    item: { id: 'odawarajo-omiyage', name: '天守の置物（仮）' },
    alt: '小田原城の本丸広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。芦ノ湖に立つ平和の鳥居を岸から見る
    id: 'kanagawa-036', kind: 'dot', no: '014-15', name: '箱根神社', pref: '神奈川県', city: '箱根町',
    lat: 35.203889, lng: 139.025556, radius: 250, categories: ['神社・寺'],
    scene: 'hakonejinja', times: ['day', 'morning', 'evening', 'night'],
    blurb: '芦ノ湖のほとりの神社。湖に立つ「平和の鳥居」',
    welcome: 'ようこそ、箱根神社へ！',
    item: { id: 'kanagawa-036-omiyage', name: '鳥居のお守り（仮）' },
    alt: '箱根神社の平和の鳥居の前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大涌谷の噴気地帯
    id: 'kanagawa-037', kind: 'dot', no: '014-16', name: '大涌谷', pref: '神奈川県', city: '箱根町',
    lat: 35.241916, lng: 139.020667, radius: 400, categories: ['自然・絶景', '温泉'],
    scene: 'owakudani', times: ['day', 'morning', 'evening', 'night'],
    blurb: '噴煙が上がる火山の谷。黒たまご。火山の状態で立入規制あり',
    welcome: 'ようこそ、大涌谷へ！',
    item: { id: 'kanagawa-037-omiyage', name: '黒たまご（仮）' },
    alt: '大涌谷の展望台に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。元箱根から芦ノ湖・平和の鳥居・富士山を見る
    id: 'kanagawa-038', kind: 'dot', no: '014-17', name: '芦ノ湖（元箱根港）', pref: '神奈川県', city: '箱根町',
    lat: 35.200972, lng: 139.03, radius: 400, categories: ['自然・絶景', '街並み・港'],
    scene: 'ashinoko', times: ['day', 'morning', 'evening', 'night'],
    blurb: '箱根のカルデラ湖。海賊船の港。晴れると富士山',
    welcome: 'ようこそ、芦ノ湖（元箱根港）へ！',
    item: { id: 'kanagawa-038-omiyage', name: '海賊船の模型（仮）' },
    alt: '芦ノ湖の元箱根の湖畔に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大山阿夫利神社の下社と大山の森
    id: 'kanagawa-052', kind: 'dot', no: '014-24', name: '大山阿夫利神社（下社）', pref: '神奈川県', city: '伊勢原市',
    lat: 35.432131, lng: 139.238074, radius: 250, categories: ['神社・寺', '自然・絶景'],
    scene: 'oyama', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ケーブルカーで行ける大山の中腹の神社。相模湾を見下ろす',
    welcome: 'ようこそ、大山阿夫利神社（下社）へ！',
    item: { id: 'kanagawa-052-omiyage', name: '大山こま（仮）' },
    alt: '大山阿夫利神社の下社の前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。川崎大師の大本堂と八角五重塔
    id: 'kanagawa-048', kind: 'dot', no: '014-20', name: '川崎大師（平間寺）', pref: '神奈川県', city: '川崎市川崎区',
    lat: 35.533741, lng: 139.729483, radius: 300, categories: ['神社・寺', '食・市場'],
    scene: 'kawasakidaishi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '厄除けで知られる寺。参道のくず餅と飴',
    welcome: 'ようこそ、川崎大師（平間寺）へ！',
    item: { id: 'kanagawa-048-omiyage', name: 'だるま（仮）' },
    alt: '川崎大師の大本堂の前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。巣鴨地蔵通り商店街から、高岩寺（とげぬき地蔵）の門を見る。額の「高岩寺」はフォントで入れた
    id: 'tokyo-032', kind: 'dot', no: '013-32', name: '巣鴨地蔵通り商店街', pref: '東京都', city: '豊島区',
    lat: 35.7357, lng: 139.73565, radius: 300, categories: ['街並み・港', '食・市場'],
    scene: 'sugamo', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'とげぬき地蔵の高岩寺へ続く、古い店が並ぶ商店街。食べ歩きができる',
    welcome: 'ようこそ、巣鴨地蔵通り商店街へ！',
    item: { id: 'tokyo-032-omiyage', name: 'とげぬき地蔵のお守り（仮）' },
    alt: '巣鴨地蔵通り商店街の、高岩寺の門の前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。サンシャイン水族館の屋上の「天空のペンギン」（空を飛ぶように泳ぐ水そう）
    id: 'tokyo-033', kind: 'dot', no: '013-33', name: 'サンシャイン水族館', pref: '東京都', city: '豊島区',
    lat: 35.72896, lng: 139.71957, radius: 150, categories: ['テーマパーク・施設'],
    scene: 'sunshineaq', times: ['day', 'morning', 'evening', 'night'],
    blurb: '池袋のビルの屋上にある水族館。ペンギンが空を飛ぶように泳ぐ水そうが有名',
    welcome: 'ようこそ、サンシャイン水族館へ！',
    item: { id: 'tokyo-033-omiyage', name: 'ペンギンのぬいぐるみ（仮）' },
    alt: 'サンシャイン水族館の屋上の庭に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。渋谷駅の上の高層ビルの屋上から、スクランブル交差点を見下ろす
    id: 'tokyo-034', kind: 'dot', no: '013-34', name: '渋谷の屋上展望台', pref: '東京都', city: '渋谷区',
    lat: 35.65828, lng: 139.70161, radius: 80, categories: ['夜景', '街並み・港'],
    scene: 'shibuyasky', times: ['day', 'morning', 'evening', 'night'],
    blurb: '渋谷駅の上の高層ビルの屋上。スクランブル交差点を真上から見下ろせる',
    welcome: 'ようこそ、渋谷の屋上展望台へ！',
    item: { id: 'tokyo-034-omiyage', name: '展望台の記念メダル（仮）' },
    alt: '渋谷の屋上展望台の木の床に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。歩道橋の上から、表参道のけやき並木を見る
    id: 'tokyo-035', kind: 'dot', no: '013-35', name: '表参道', pref: '東京都', city: '渋谷区',
    lat: 35.667, lng: 139.7085, radius: 400, categories: ['街並み・港'],
    scene: 'omotesando', times: ['day', 'morning', 'evening', 'night'],
    blurb: '明治神宮へ続くけやき並木の大通り。冬はイルミネーション',
    welcome: 'ようこそ、表参道へ！',
    item: { id: 'tokyo-035-omiyage', name: 'けやきのしおり（仮）' },
    alt: '表参道の歩道橋の上に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。ハチ公広場から、渋谷スクランブル交差点を地上の高さで見る
    id: 'shibuya-scramble', kind: 'dot', no: '013-05', name: '渋谷スクランブル交差点', pref: '東京都', city: '渋谷区',
    lat: 35.659503, lng: 139.700544, radius: 150, categories: ['街並み・港', '夜景'],
    scene: 'scramble', times: ['day', 'morning', 'evening', 'night'],
    blurb: '一度に数千人が渡ると言われる交差点',
    welcome: 'ようこそ、渋谷スクランブル交差点へ！',
    item: { id: 'shibuya-scramble-omiyage', name: 'ハチ公のキーホルダー（仮）' },
    alt: 'ハチ公広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。砂の道の先に青島の赤い鳥居、両わきに鬼の洗濯板
    id: 'miyazaki-002', kind: 'dot', no: '045-02', name: '青島神社', pref: '宮崎県', city: '宮崎市',
    lat: 31.804667, lng: 131.474861, radius: 400, categories: ['神社・寺', '自然・絶景'],
    scene: 'aoshima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「鬼の洗濯板」とよばれる岩に囲まれた小さな島の神社',
    welcome: 'ようこそ、青島神社へ！',
    item: { id: 'miyazaki-002-omiyage', name: '青島のビロウ樹のしおり（仮）' },
    alt: '青島の鳥居の前の砂の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。堀切峠の展望所から、日南海岸と国道220号・道の駅フェニックスを見下ろす
    id: 'miyazaki-010', kind: 'dot', no: '045-10', name: '堀切峠（道の駅フェニックス）', pref: '宮崎県', city: '宮崎市',
    lat: 31.77682, lng: 131.48216, radius: 300, categories: ['自然・絶景'],
    scene: 'horikiri', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「鬼の洗濯板」の海岸とフェニックスの並木を見下ろす峠',
    welcome: 'ようこそ、堀切峠（道の駅フェニックス）へ！',
    item: { id: 'miyazaki-010-omiyage', name: 'フェニックスのキーホルダー（仮）' },
    alt: '堀切峠の展望所に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。宮崎の飲み屋街ニシタチの細い通り。看板とちょうちんが並ぶ
    id: 'miyazaki-025', kind: 'dot', no: '045-25', name: 'ニシタチ（西橘通り）', pref: '宮崎県', city: '宮崎市',
    lat: 31.91463, lng: 131.42166, radius: 300, categories: ['食・市場', '夜景'],
    scene: 'nishitachi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '宮崎の飲み屋街。チキン南蛮や地鶏の炭火焼き',
    welcome: 'ようこそ、ニシタチ（西橘通り）へ！',
    item: { id: 'miyazaki-025-omiyage', name: '地鶏の炭火焼きのストラップ（仮）' },
    alt: 'ニシタチの飲み屋街の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。海べの柱のような岩の上に立つ大御神社を、下の岩場から見上げる
    id: 'miyazaki-024', kind: 'dot', no: '045-24', name: '大御神社', pref: '宮崎県', city: '日向市',
    lat: 32.411, lng: 131.64942, radius: 300, categories: ['神社・寺', '自然・絶景'],
    scene: 'omijinja', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日向灘に面した岩の上の神社',
    welcome: 'ようこそ、大御神社へ！',
    item: { id: 'miyazaki-024-omiyage', name: '大御神社のさざれ石のお守り（仮）' },
    alt: '大御神社の下の岩場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。馬ヶ背の展望台から、70mのがけにはさまれた谷と海を見下ろす
    id: 'miyazaki-017', kind: 'dot', no: '045-17', name: '馬ヶ背', pref: '宮崎県', city: '日向市',
    lat: 32.42539, lng: 131.68425, radius: 300, categories: ['自然・絶景'],
    scene: 'umagase', times: ['day', 'morning', 'evening', 'night'],
    blurb: '柱のような岩の断崖が海に切れ落ちる岬',
    welcome: 'ようこそ、馬ヶ背へ！',
    item: { id: 'miyazaki-017-omiyage', name: '馬ヶ背の柱状岩のキーホルダー（仮）' },
    alt: '馬ヶ背の展望台に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。高千穂峡の遊歩道から、真名井の滝と柱のような岩の谷を見る
    id: 'miyazaki-001', kind: 'dot', no: '045-01', name: '高千穂峡', pref: '宮崎県', city: '高千穂町',
    lat: 32.700833, lng: 131.300556, radius: 400, categories: ['自然・絶景'],
    scene: 'takachiho', times: ['day', 'morning', 'evening', 'night'],
    blurb: '柱のような岩の峡谷に落ちる真名井の滝。貸しボート',
    welcome: 'ようこそ、高千穂峡へ！',
    item: { id: 'miyazaki-001-omiyage', name: '真名井の滝のしおり（仮）' },
    alt: '高千穂峡の遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。天岩戸神社の天安河原。積み石の並ぶ大きな洞くつと、手前の岩戸川
    id: 'miyazaki-007', kind: 'dot', no: '045-07', name: '天岩戸神社', pref: '宮崎県', city: '高千穂町',
    lat: 32.73444, lng: 131.35056, radius: 300, categories: ['神社・寺', '自然・絶景'],
    scene: 'amanoiwato', times: ['day', 'morning', 'evening', 'night'],
    blurb: '天照大神がこもった岩戸をまつる神社。川ぞいに天安河原',
    welcome: 'ようこそ、天岩戸神社へ！',
    item: { id: 'miyazaki-007-omiyage', name: '天安河原の石のお守り（仮）' },
    alt: '天安河原の川べりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。飫肥城の大手門。苔むした石垣と、飫肥杉・楠の大木
    id: 'miyazaki-003', kind: 'dot', no: '045-03', name: '飫肥城', pref: '宮崎県', city: '日南市',
    lat: 31.629015, lng: 131.350376, radius: 400, categories: ['城・史跡', '街並み・港'],
    scene: 'obi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '石垣と武家屋敷の残る城下町',
    welcome: 'ようこそ、飫肥城へ！',
    item: { id: 'miyazaki-003-omiyage', name: '飫肥杉のしおり（仮）' },
    alt: '飫肥城の大手門の前の石畳に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。海べの洞くつの中に建つ朱塗りの本殿
    id: 'miyazaki-004', kind: 'dot', no: '045-04', name: '鵜戸神宮', pref: '宮崎県', city: '日南市',
    lat: 31.650278, lng: 131.466667, radius: 300, categories: ['神社・寺', '自然・絶景'],
    scene: 'udo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海に面した洞くつの中に朱色の本殿がある',
    welcome: 'ようこそ、鵜戸神宮へ！',
    item: { id: 'miyazaki-004-omiyage', name: '鵜戸神宮の運玉のお守り（仮）' },
    alt: '鵜戸神宮の洞くつの前の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。草原に古墳がならぶ西都原古墳群。春は桜と菜の花
    id: 'miyazaki-005', kind: 'dot', no: '045-05', name: '西都原古墳群', pref: '宮崎県', city: '西都市',
    lat: 32.117778, lng: 131.389444, radius: 800, categories: ['城・史跡', '自然・絶景'],
    scene: 'saitobaru', times: ['day', 'morning', 'evening', 'night'],
    blurb: '300あまりの古墳が並ぶ台地。春は桜と菜の花',
    welcome: 'ようこそ、西都原古墳群へ！',
    item: { id: 'miyazaki-005-omiyage', name: '西都原の埴輪のキーホルダー（仮）' },
    alt: '西都原古墳群の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。杉の大木にかこまれた高千穂神社の社殿
    id: 'miyazaki-006', kind: 'dot', no: '045-06', name: '高千穂神社', pref: '宮崎県', city: '高千穂町',
    lat: 32.70667, lng: 131.30167, radius: 300, categories: ['神社・寺'],
    scene: 'takachihojinja', times: ['day', 'morning', 'evening', 'night'],
    blurb: '杉の大木に囲まれた神社。夜に観光客向けの高千穂神楽',
    welcome: 'ようこそ、高千穂神社へ！',
    item: { id: 'miyazaki-006-omiyage', name: '夫婦杉のお守り（仮）' },
    alt: '高千穂神社の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。国見ヶ丘から、高千穂の盆地と阿蘇の山なみを見わたす
    id: 'miyazaki-008', kind: 'dot', no: '045-08', name: '国見ヶ丘', pref: '宮崎県', city: '高千穂町',
    lat: 32.71856, lng: 131.27782, radius: 300, categories: ['自然・絶景'],
    scene: 'kunimigaoka', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高千穂の盆地を見下ろす展望所。雲海の名所',
    welcome: 'ようこそ、国見ヶ丘へ！',
    item: { id: 'miyazaki-008-omiyage', name: '国見ヶ丘の雲海のしおり（仮）' },
    alt: '国見ヶ丘の展望所に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。神宮の森にかこまれた宮崎神宮の社殿
    id: 'miyazaki-009', kind: 'dot', no: '045-09', name: '宮崎神宮', pref: '宮崎県', city: '宮崎市',
    lat: 31.93861, lng: 131.42333, radius: 400, categories: ['神社・寺'],
    scene: 'miyazakijingu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '神武天皇をまつる、森の中の神社',
    welcome: 'ようこそ、宮崎神宮へ！',
    item: { id: 'miyazaki-009-omiyage', name: '宮崎神宮のお守り（仮）' },
    alt: '宮崎神宮の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。太平洋を背に7体のモアイ像がならぶ丘
    id: 'miyazaki-011', kind: 'dot', no: '045-11', name: 'サンメッセ日南', pref: '宮崎県', city: '日南市',
    lat: 31.66297, lng: 131.46101, radius: 500, categories: ['テーマパーク・施設', '自然・絶景'],
    scene: 'sunmesse', times: ['day', 'morning', 'evening', 'night'],
    blurb: '太平洋を見下ろす丘に、7体のモアイ像が並ぶ',
    welcome: 'ようこそ、サンメッセ日南へ！',
    item: { id: 'miyazaki-011-omiyage', name: 'モアイのキーホルダー（仮）' },
    alt: 'サンメッセ日南の芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。都井岬の草原と白い灯台。野生の御崎馬
    id: 'miyazaki-012', kind: 'dot', no: '045-12', name: '都井岬', pref: '宮崎県', city: '串間市',
    lat: 31.36456, lng: 131.34739, radius: 600, categories: ['自然・絶景'],
    scene: 'toimisaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '野生の御崎馬が草をはむ岬と灯台',
    welcome: 'ようこそ、都井岬へ！',
    item: { id: 'miyazaki-012-omiyage', name: '御崎馬のぬいぐるみ（仮）' },
    alt: '都井岬の草原に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。照葉樹林の深い谷にかかる綾の照葉大吊橋
    id: 'miyazaki-013', kind: 'dot', no: '045-13', name: '綾の照葉大吊橋', pref: '宮崎県', city: '綾町',
    lat: 32.02984, lng: 131.19427, radius: 300, categories: ['自然・絶景'],
    scene: 'aya', times: ['day', 'morning', 'evening', 'night'],
    blurb: '照葉樹の森の谷にかかる、高いつり橋',
    welcome: 'ようこそ、綾の照葉大吊橋へ！',
    item: { id: 'miyazaki-013-omiyage', name: '照葉樹の葉のしおり（仮）' },
    alt: '綾の照葉大吊橋のたもとに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。霧島の山なみのえびの高原。ススキの草原と池、硫黄山
    id: 'miyazaki-014', kind: 'dot', no: '045-14', name: 'えびの高原', pref: '宮崎県', city: 'えびの市',
    lat: 32.0423, lng: 130.81593, radius: 500, categories: ['自然・絶景'],
    scene: 'ebino', times: ['day', 'morning', 'evening', 'night'],
    blurb: '霧島の山々に囲まれた高原と池めぐりの道',
    welcome: 'ようこそ、えびの高原へ！',
    item: { id: 'miyazaki-014-omiyage', name: '硫黄山の石のお守り（仮）' },
    alt: 'えびの高原の岩場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。平和台公園の石の塔と大階段
    id: 'miyazaki-019', kind: 'dot', no: '045-19', name: '平和台公園', pref: '宮崎県', city: '宮崎市',
    lat: 31.9478, lng: 131.414, radius: 500, categories: ['城・史跡'],
    scene: 'heiwadai', times: ['day', 'morning', 'evening', 'night'],
    blurb: '石を積んだ大きな平和の塔と、はにわが並ぶはにわ園',
    welcome: 'ようこそ、平和台公園へ！',
    item: { id: 'miyazaki-019-omiyage', name: '平和の塔のキーホルダー（仮）' },
    alt: '平和台公園の塔の下の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。石積みの岸と石橋の油津・堀川運河
    id: 'miyazaki-020', kind: 'dot', no: '045-20', name: '油津の堀川運河', pref: '宮崎県', city: '日南市',
    lat: 31.58676, lng: 131.39626, radius: 300, categories: ['街並み・港'],
    scene: 'aburatsu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '飫肥杉を運んだ運河。石の橋と古い商家',
    welcome: 'ようこそ、油津の堀川運河へ！',
    item: { id: 'miyazaki-020-omiyage', name: '堀川運河の飫肥杉の小舟（仮）' },
    alt: '堀川運河の石の岸に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。椎葉村の山あいに建つ、大きな屋根の古い屋敷
    id: 'miyazaki-021', kind: 'dot', no: '045-21', name: '鶴富屋敷', pref: '宮崎県', city: '椎葉村',
    lat: 32.46444, lng: 131.15472, radius: 200, categories: ['城・史跡'],
    scene: 'tsurutomi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '平家の落人の伝説が残る、山の村の古い家',
    welcome: 'ようこそ、鶴富屋敷へ！',
    item: { id: 'miyazaki-021-omiyage', name: '鶴富屋敷のしおり（仮）' },
    alt: '鶴富屋敷の前の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。生駒高原の花畑と霧島の山なみ
    id: 'miyazaki-023', kind: 'dot', no: '045-23', name: '生駒高原', pref: '宮崎県', city: '小林市',
    lat: 31.97944, lng: 130.90598, radius: 400, categories: ['自然・絶景'],
    scene: 'ikoma', times: ['day', 'morning', 'evening', 'night'],
    blurb: '霧島連山を望む花の高原',
    welcome: 'ようこそ、生駒高原へ！',
    item: { id: 'miyazaki-023-omiyage', name: '生駒高原の花のしおり（仮）' },
    alt: '生駒高原の花畑の上の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。太宰府天満宮の本殿。檜皮ぶきの大屋根と朱塗りの正面、右に飛梅、うしろに楠の大木
    id: 'fukuoka-001', kind: 'dot', no: '040-01', name: '太宰府天満宮', pref: '福岡県', city: '太宰府市',
    lat: 33.521433, lng: 130.535002, radius: 400, categories: ['神社・寺'],
    scene: 'dazaifu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '菅原道真をまつる学問の神さま。梅の名所',
    welcome: 'ようこそ、太宰府天満宮へ！',
    item: { id: 'fukuoka-001-omiyage', name: '飛梅の枝' },
    alt: '太宰府天満宮の本殿の前の玉砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。門司港レトロ。赤れんがの旧門司税関と港、跳ね橋ブルーウィングもじ、遠くに関門橋
    id: 'fukuoka-002', kind: 'dot', no: '040-02', name: '門司港レトロ', pref: '福岡県', city: '北九州市門司区',
    lat: 33.948432, lng: 130.964143, radius: 400, categories: ['街並み・港', '夜景'],
    scene: 'mojiko', times: ['day', 'morning', 'evening', 'night'],
    blurb: '明治・大正のレンガや木造の建物が残る港町。木造の門司港駅',
    welcome: 'ようこそ、門司港レトロへ！',
    item: { id: 'fukuoka-002-omiyage', name: '駅舎のポーチ' },
    alt: '門司港の岸の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。那珂川ぞいの中洲の歩道。夜は屋台がならび、ネオンが川に映る
    id: 'fukuoka-003', kind: 'dot', no: '040-03', name: '中洲の屋台', pref: '福岡県', city: '福岡市博多区',
    lat: 33.592194, lng: 130.40675, radius: 250, categories: ['食・市場', '夜景'],
    scene: 'nakasu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '那珂川ぞいに屋台が並ぶ。ラーメンや焼き鳥',
    welcome: 'ようこそ、中洲の屋台へ！',
    item: { id: 'fukuoka-003-omiyage', name: '屋台のとんこつラーメン' },
    alt: '中洲の那珂川ぞいの歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。シーサイドももちの浜と、鏡ばりの福岡タワー
    id: 'fukuoka-005', kind: 'dot', no: '040-05', name: '福岡タワー', pref: '福岡県', city: '福岡市早良区',
    lat: 33.593306, lng: 130.3515, radius: 250, categories: ['夜景'],
    scene: 'fukuokatower', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高さ234mの、鏡張りの海ぞいのタワー',
    welcome: 'ようこそ、福岡タワーへ！',
    item: { id: 'fukuoka-005-omiyage', name: '鏡のタワーのペンライト' },
    alt: 'シーサイドももちの浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。福岡城跡（舞鶴公園）。高い石垣と白い櫓、お堀
    id: 'fukuoka-008', kind: 'dot', no: '040-08', name: '福岡城跡（舞鶴公園）', pref: '福岡県', city: '福岡市中央区',
    lat: 33.58438, lng: 130.3831, radius: 500, categories: ['城・史跡'],
    scene: 'fukuokajo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '黒田長政が築いた城の跡。高い石垣と櫓が残る',
    welcome: 'ようこそ、福岡城跡（舞鶴公園）へ！',
    item: { id: 'fukuoka-008-omiyage', name: '舞鶴の扇' },
    alt: '福岡城跡のお堀ばたの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。能古島アイランドパークの花畑と博多湾、むこうに福岡の街
    id: 'fukuoka-009', kind: 'dot', no: '040-09', name: '能古島（アイランドパーク）', pref: '福岡県', city: '福岡市西区',
    lat: 33.62083, lng: 130.30333, radius: 800, categories: ['自然・絶景'],
    scene: 'nokonoshima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '博多湾に浮かぶ島。丘の上の公園から海と街を見わたす花畑',
    welcome: 'ようこそ、能古島（アイランドパーク）へ！',
    item: { id: 'fukuoka-009-omiyage', name: '花畑の麦わら帽子' },
    alt: '能古島アイランドパークの花畑の上の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。志賀島の金印公園。金印の記念碑と、博多湾と能古島
    id: 'fukuoka-010', kind: 'dot', no: '040-10', name: '志賀島（金印公園）', pref: '福岡県', city: '福岡市東区',
    lat: 33.675, lng: 130.3, radius: 600, categories: ['城・史跡', '自然・絶景'],
    scene: 'shikanoshima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「漢委奴国王」の金印が見つかった島。海の中道で陸とつながる',
    welcome: 'ようこそ、志賀島（金印公園）へ！',
    item: { id: 'fukuoka-010-omiyage', name: '金印のペンダント' },
    alt: '金印公園の石のテラスに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。海の中道海浜公園の花畑と大観覧車
    id: 'fukuoka-011', kind: 'dot', no: '040-11', name: '海の中道海浜公園', pref: '福岡県', city: '福岡市東区',
    lat: 33.65922, lng: 130.35347, radius: 800, categories: ['テーマパーク・施設', '自然・絶景'],
    scene: 'uminonakamichi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '博多湾と玄界灘の間の砂州にある大きな公園。花畑と動物の森',
    welcome: 'ようこそ、海の中道海浜公園へ！',
    item: { id: 'fukuoka-011-omiyage', name: 'ひまわりの一輪' },
    alt: '海の中道海浜公園の花畑の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。宮地嶽神社の石段の上から、海へまっすぐのびる参道（光の道）
    id: 'fukuoka-012', kind: 'dot', no: '040-12', name: '宮地嶽神社', pref: '福岡県', city: '福津市',
    lat: 33.77972, lng: 130.48611, radius: 300, categories: ['神社・寺'],
    scene: 'miyajidake', times: ['day', 'morning', 'evening', 'night'],
    blurb: '参道の先の海に夕日が沈む「光の道」と、大きなしめ縄',
    welcome: 'ようこそ、宮地嶽神社へ！',
    item: { id: 'fukuoka-012-omiyage', name: '光の道のスカーフ' },
    alt: '宮地嶽神社の石段の上に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。柳川の掘割。柳と白かべの蔵、むこうに御花の洋館
    id: 'fukuoka-004', kind: 'dot', no: '040-04', name: '柳川（御花・川下り）', pref: '福岡県', city: '柳川市',
    lat: 33.157969, lng: 130.398292, radius: 500, categories: ['街並み・港'],
    scene: 'yanagawa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '城下町の掘割を「どんこ舟」でめぐる',
    welcome: 'ようこそ、柳川（御花・川下り）へ！',
    item: { id: 'fukuoka-004-omiyage', name: 'さげもんの飾り' },
    alt: '柳川の掘割ぞいの石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。櫛田神社の拝殿と大銀杏、右に飾り山笠
    id: 'fukuoka-006', kind: 'dot', no: '040-06', name: '櫛田神社', pref: '福岡県', city: '福岡市博多区',
    lat: 33.59311, lng: 130.41069, radius: 300, categories: ['神社・寺'],
    scene: 'kushida', times: ['day', 'morning', 'evening', 'night'],
    blurb: '博多の総鎮守。境内に博多祇園山笠の飾り山が一年じゅう立つ',
    welcome: 'ようこそ、櫛田神社へ！',
    item: { id: 'fukuoka-006-omiyage', name: '山笠のねじりはちまき' },
    alt: '櫛田神社の拝殿の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大濠公園の大きな池と、浮見堂・島の橋
    id: 'fukuoka-007', kind: 'dot', no: '040-07', name: '大濠公園', pref: '福岡県', city: '福岡市中央区',
    lat: 33.58586, lng: 130.37625, radius: 500, categories: ['自然・絶景'],
    scene: 'ohori', times: ['day', 'morning', 'evening', 'night'],
    blurb: '福岡城の外堀だった大きな池の公園。池の中の島を橋でわたる',
    welcome: 'ようこそ、大濠公園へ！',
    item: { id: 'fukuoka-007-omiyage', name: '白鳥ボートのリュック' },
    alt: '大濠公園の池のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。世界遺産・宗像大社の辺津宮の拝殿と本殿、神宿る森
    id: 'fukuoka-013', kind: 'dot', no: '040-13', name: '宗像大社（辺津宮）', pref: '福岡県', city: '宗像市',
    lat: 33.83083, lng: 130.51417, radius: 400, categories: ['神社・寺'],
    scene: 'munakata', times: ['day', 'morning', 'evening', 'night'],
    blurb: '世界遺産「神宿る島」宗像・沖ノ島の神社。本土にある辺津宮',
    welcome: 'ようこそ、宗像大社（辺津宮）へ！',
    item: { id: 'fukuoka-013-omiyage', name: '大漁旗の小旗' },
    alt: '宗像大社の拝殿の前の玉砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。小倉城の天守（唐造り）と石垣、庭の池
    id: 'fukuoka-014', kind: 'dot', no: '040-14', name: '小倉城', pref: '福岡県', city: '北九州市小倉北区',
    lat: 33.88444, lng: 130.87426, radius: 400, categories: ['城・史跡'],
    scene: 'kokura', times: ['day', 'morning', 'evening', 'night'],
    blurb: '細川忠興が築いた城。天守は昭和の再建',
    welcome: 'ようこそ、小倉城へ！',
    item: { id: 'fukuoka-014-omiyage', name: '小倉織のマフラー' },
    alt: '小倉城の庭の池ぞいの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。「北九州の台所」旦過市場の、屋根のある古い市場の通り
    id: 'fukuoka-015', kind: 'dot', no: '040-15', name: '旦過市場', pref: '福岡県', city: '北九州市小倉北区',
    lat: 33.88139, lng: 130.87944, radius: 200, categories: ['食・市場'],
    scene: 'tanga', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「北九州の台所」とよばれる、川ぞいの古い市場',
    welcome: 'ようこそ、旦過市場へ！',
    item: { id: 'fukuoka-015-omiyage', name: '市場の大学丼' },
    alt: '旦過市場の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。皿倉山の山頂から、北九州の街と洞海湾、若戸大橋を見下ろす
    id: 'fukuoka-016', kind: 'dot', no: '040-16', name: '皿倉山（展望台）', pref: '福岡県', city: '北九州市八幡東区',
    lat: 33.84639, lng: 130.79639, radius: 300, categories: ['夜景', '自然・絶景'],
    scene: 'sarakura', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ケーブルカーで登れる山。北九州の街と洞海湾の夜景',
    welcome: 'ようこそ、皿倉山（展望台）へ！',
    item: { id: 'fukuoka-016-omiyage', name: 'ケーブルカーのポシェット' },
    alt: '皿倉山の山頂の展望デッキに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。河内藤園の藤のトンネル（4月下旬〜5月上旬に満開）
    id: 'fukuoka-017', kind: 'dot', no: '040-17', name: '河内藤園', pref: '福岡県', city: '北九州市八幡東区',
    lat: 33.83222, lng: 130.79222, radius: 300, categories: ['自然・絶景'],
    scene: 'kawachi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '藤の花のトンネルで知られる私営の庭園',
    welcome: 'ようこそ、河内藤園へ！',
    item: { id: 'fukuoka-017-omiyage', name: '藤の花房' },
    alt: '河内藤園の藤のトンネルの入口に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。秋月城跡の黒門と石段、もみじのトンネル
    id: 'fukuoka-018', kind: 'dot', no: '040-18', name: '秋月（秋月城跡）', pref: '福岡県', city: '朝倉市',
    lat: 33.46556, lng: 130.69556, radius: 500, categories: ['城・史跡', '街並み・港'],
    scene: 'akizuki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「筑前の小京都」とよばれる城下町。桜と紅葉の杉の馬場',
    welcome: 'ようこそ、秋月（秋月城跡）へ！',
    item: { id: 'fukuoka-018-omiyage', name: '紅葉の和傘' },
    alt: '秋月城跡の黒門の石段の下に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。筑後川と原鶴温泉の宿
    id: 'fukuoka-019', kind: 'dot', no: '040-19', name: '原鶴温泉', pref: '福岡県', city: '朝倉市',
    lat: 33.35173, lng: 130.78125, radius: 600, categories: ['温泉'],
    scene: 'harazuru', times: ['day', 'morning', 'evening', 'night'],
    blurb: '筑後川ぞいの温泉地。夏は鵜飼い',
    welcome: 'ようこそ、原鶴温泉へ！',
    item: { id: 'fukuoka-019-omiyage', name: '鵜のぬいぐるみ' },
    alt: '筑後川の川原の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。九州国立博物館の、波の形の屋根のガラスの建物
    id: 'fukuoka-020', kind: 'dot', no: '040-20', name: '九州国立博物館', pref: '福岡県', city: '太宰府市',
    lat: 33.51836, lng: 130.5383, radius: 300, categories: ['テーマパーク・施設'],
    scene: 'kyuhaku', times: ['day', 'morning', 'evening', 'night'],
    blurb: '太宰府天満宮の裏手の、波の形のガラス張りの博物館',
    welcome: 'ようこそ、九州国立博物館へ！',
    item: { id: 'fukuoka-020-omiyage', name: '波屋根のカチューシャ' },
    alt: '九州国立博物館の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。竈門神社の鳥居と石段、もみじと楠の大木
    id: 'fukuoka-021', kind: 'dot', no: '040-21', name: '竈門神社', pref: '福岡県', city: '太宰府市',
    lat: 33.52883, lng: 130.55245, radius: 300, categories: ['神社・寺'],
    scene: 'kamado', times: ['day', 'morning', 'evening', 'night'],
    blurb: '宝満山のふもとの、縁結びの神社',
    welcome: 'ようこそ、竈門神社へ！',
    item: { id: 'fukuoka-021-omiyage', name: 'もみじ参道のヘアピン' },
    alt: '竈門神社の鳥居の前の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。海に立つ白い鳥居と、しめ縄で結ばれた夫婦岩
    id: 'fukuoka-022', kind: 'dot', no: '040-22', name: '桜井二見ヶ浦（夫婦岩）', pref: '福岡県', city: '糸島市',
    lat: 33.63814, lng: 130.19617, radius: 300, categories: ['自然・絶景'],
    scene: 'futamigaura', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海に立つ夫婦岩と白い鳥居。夕日の名所',
    welcome: 'ようこそ、桜井二見ヶ浦（夫婦岩）へ！',
    item: { id: 'fukuoka-022-omiyage', name: '夕日の夫婦岩ペンダント' },
    alt: '桜井二見ヶ浦の砂浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。修験の山・英彦山神宮の奉幣殿と杉の大木
    id: 'fukuoka-023', kind: 'dot', no: '040-23', name: '英彦山神宮（奉幣殿）', pref: '福岡県', city: '添田町',
    lat: 33.48017, lng: 130.92622, radius: 400, categories: ['神社・寺', '自然・絶景'],
    scene: 'hikosan', times: ['day', 'morning', 'evening', 'night'],
    blurb: '修験道の山・英彦山の神社。奉幣殿までスロープカーで行ける',
    welcome: 'ようこそ、英彦山神宮（奉幣殿）へ！',
    item: { id: 'fukuoka-023-omiyage', name: '英彦山の土鈴' },
    alt: '英彦山神宮の奉幣殿の前の玉砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。和布刈公園から見下ろす関門海峡と関門橋
    id: 'fukuoka-024', kind: 'dot', no: '040-24', name: '和布刈公園（関門海峡）', pref: '福岡県', city: '北九州市門司区',
    lat: 33.95833, lng: 130.96861, radius: 400, categories: ['自然・絶景', '夜景'],
    scene: 'mekari', times: ['day', 'morning', 'evening', 'night'],
    blurb: '関門海峡と関門橋を上から見下ろす公園',
    welcome: 'ようこそ、和布刈公園（関門海峡）へ！',
    item: { id: 'fukuoka-024-omiyage', name: 'わかめのかんざし' },
    alt: '和布刈公園の展望広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。キャナルシティ博多の運河と噴水、曲線の建物
    id: 'fukuoka-025', kind: 'dot', no: '040-25', name: 'キャナルシティ博多', pref: '福岡県', city: '福岡市博多区',
    lat: 33.59111, lng: 130.41056, radius: 300, categories: ['テーマパーク・施設'],
    scene: 'canalcity', times: ['day', 'morning', 'evening', 'night'],
    blurb: '建物の間に運河が流れる大きな商業施設。噴水のショー',
    welcome: 'ようこそ、キャナルシティ博多へ！',
    item: { id: 'fukuoka-025-omiyage', name: '噴水のバトン' },
    alt: 'キャナルシティ博多の運河ぞいのテラスに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。八女中央大茶園の、丘一面の茶畑と防霜ファン
    id: 'fukuoka-026', kind: 'dot', no: '040-26', name: '八女中央大茶園', pref: '福岡県', city: '八女市',
    lat: 33.21143, lng: 130.55815, radius: 400, categories: ['自然・絶景'],
    scene: 'yame', times: ['day', 'morning', 'evening', 'night'],
    blurb: '丘一面の茶畑を見わたす展望所',
    welcome: 'ようこそ、八女中央大茶園へ！',
    item: { id: 'fukuoka-026-omiyage', name: '茶つみかご' },
    alt: '八女中央大茶園の展望の丘に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。救世慈母大観音像と、龍の柱の開運門
    id: 'fukuoka-027', kind: 'dot', no: '040-27', name: '成田山久留米分院', pref: '福岡県', city: '久留米市',
    lat: 33.28494, lng: 130.53522, radius: 300, categories: ['神社・寺'],
    scene: 'narita', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高さ62mの白い救世慈母大観音像が立つ寺',
    welcome: 'ようこそ、成田山久留米分院へ！',
    item: { id: 'fukuoka-027-omiyage', name: '久留米絣のスカーフ' },
    alt: '成田山久留米分院の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。三池炭鉱・宮原坑のれんがの巻揚機室と鉄のやぐら
    id: 'fukuoka-028', kind: 'dot', no: '040-28', name: '宮原坑', pref: '福岡県', city: '大牟田市',
    lat: 33.0137, lng: 130.45679, radius: 200, categories: ['城・史跡'],
    scene: 'miyanohara', times: ['day', 'morning', 'evening', 'night'],
    blurb: '三池炭鉱の坑口の跡。れんがの建物と鉄のやぐら。世界遺産',
    welcome: 'ようこそ、宮原坑へ！',
    item: { id: 'fukuoka-028-omiyage', name: 'ヘッドランプのヘルメット' },
    alt: '宮原坑の砂利の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。白い石灰岩が羊の群れのようにならぶ平尾台のカルスト台地
    id: 'fukuoka-029', kind: 'dot', no: '040-29', name: '平尾台', pref: '福岡県', city: '北九州市小倉南区',
    lat: 33.76583, lng: 130.90611, radius: 600, categories: ['自然・絶景'],
    scene: 'hiraodai', times: ['day', 'morning', 'evening', 'night'],
    blurb: '白い石灰岩が羊の群れのように並ぶカルスト台地',
    welcome: 'ようこそ、平尾台へ！',
    item: { id: 'fukuoka-029-omiyage', name: 'ひつじ岩の耳あて' },
    alt: '平尾台の草原の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。「博多の台所」柳橋連合市場の、魚屋のならぶ通り
    id: 'fukuoka-030', kind: 'dot', no: '040-30', name: '柳橋連合市場', pref: '福岡県', city: '福岡市中央区',
    lat: 33.58306, lng: 130.40833, radius: 200, categories: ['食・市場'],
    scene: 'yanagibashi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「博多の台所」とよばれる、魚屋の並ぶ市場',
    welcome: 'ようこそ、柳橋連合市場へ！',
    item: { id: 'fukuoka-030-omiyage', name: '明太子のおにぎり' },
    alt: '柳橋連合市場の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。南蔵院の、ブロンズの大きな釈迦涅槃像
    id: 'fukuoka-031', kind: 'dot', no: '040-31', name: '南蔵院', pref: '福岡県', city: '篠栗町',
    lat: 33.61975, lng: 130.57283, radius: 250, categories: ['神社・寺'],
    scene: 'nanzoin', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ブロンズ製では世界最大級の、ねている大仏（釈迦涅槃像）の寺',
    welcome: 'ようこそ、南蔵院へ！',
    item: { id: 'fukuoka-031-omiyage', name: '涅槃像の金のねまくら' },
    alt: '南蔵院の涅槃像の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。山の斜面にならぶ朱色の鳥居と、筑後平野の眺め
    id: 'fukuoka-032', kind: 'dot', no: '040-32', name: '浮羽稲荷神社', pref: '福岡県', city: 'うきは市',
    lat: 33.32297, lng: 130.79168, radius: 200, categories: ['神社・寺', '自然・絶景'],
    scene: 'ukiha', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山の斜面に赤い鳥居が続き、上から筑後平野とうきはの町を見わたす',
    welcome: 'ようこそ、浮羽稲荷神社へ！',
    item: { id: 'fukuoka-032-omiyage', name: '三本鳥居の朱のかんざし' },
    alt: '浮羽稲荷神社の鳥居ぞいの石段に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。筑後川にかかる朱色の昇開橋（旧筑後川橋梁）
    id: 'fukuoka-033', kind: 'dot', no: '040-33', name: '筑後川昇開橋', pref: '福岡県', city: '大川市',
    lat: 33.21414, lng: 130.36337, radius: 250, categories: ['城・史跡', '街並み・港'],
    scene: 'shokaikyo', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'まん中の橋げたが上下する、国の重要文化財の鉄の橋。いまは歩いてわたれる',
    welcome: 'ようこそ、筑後川昇開橋へ！',
    item: { id: 'fukuoka-033-omiyage', name: '昇開橋の赤い肩かけかばん' },
    alt: '筑後川の岸の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。筥崎宮の朱塗りの楼門（額は無地）
    id: 'fukuoka-034', kind: 'dot', no: '040-34', name: '筥崎宮', pref: '福岡県', city: '福岡市東区',
    lat: 33.61469, lng: 130.42289, radius: 200, categories: ['神社・寺'],
    scene: 'hakozaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日本三大八幡のひとつ。楼門の「敵国降伏」の額と、海へまっすぐのびる参道',
    welcome: 'ようこそ、筥崎宮へ！',
    item: { id: 'fukuoka-034-omiyage', name: '放生会のチャンポン' },
    alt: '筥崎宮の楼門の前の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。高さ24mの白糸の滝と滝つぼ、もみじの森
    id: 'fukuoka-035', kind: 'dot', no: '040-35', name: '白糸の滝（糸島）', pref: '福岡県', city: '糸島市',
    lat: 33.48008, lng: 130.17549, radius: 250, categories: ['自然・絶景'],
    scene: 'shiraito', times: ['day', 'morning', 'evening', 'night'],
    blurb: '羽金山の中腹の高さ24mの滝。夏はそうめん流し、初夏はあじさい',
    welcome: 'ようこそ、白糸の滝（糸島）へ！',
    item: { id: 'fukuoka-035-omiyage', name: '白糸の滝のそうめん箸' },
    alt: '白糸の滝の前の見物の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。玄武岩の柱がならぶ芥屋の大門の海の洞くつ
    id: 'fukuoka-036', kind: 'dot', no: '040-36', name: '芥屋の大門', pref: '福岡県', city: '糸島市',
    lat: 33.59652, lng: 130.10778, radius: 300, categories: ['自然・絶景'],
    scene: 'keya', times: ['day', 'morning', 'evening', 'night'],
    blurb: '玄武岩の柱が並ぶ、日本一大きな海の洞くつ。遊覧船で入口まで行く',
    welcome: 'ようこそ、芥屋の大門へ！',
    item: { id: 'fukuoka-036-omiyage', name: '大門の六角柱のペン' },
    alt: '芥屋の大門の岩の岸に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。素盞嗚神社の、樹齢600年の黒木の大藤
    id: 'fukuoka-037', kind: 'dot', no: '040-37', name: '黒木の大藤', pref: '福岡県', city: '八女市',
    lat: 33.21297, lng: 130.67325, radius: 200, categories: ['自然・絶景', '神社・寺'],
    scene: 'kurogi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '素盞嗚神社の境内の、樹齢600年をこえる国の天然記念物の藤',
    welcome: 'ようこそ、黒木の大藤へ！',
    item: { id: 'fukuoka-037-omiyage', name: '六百年の藤のショール' },
    alt: '黒木の大藤の藤棚の下に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。小石原焼の窯元の登り窯と、器のならぶ店
    id: 'fukuoka-041', kind: 'dot', no: '040-41', name: '小石原焼の里', pref: '福岡県', city: '東峰村',
    lat: 33.46975, lng: 130.81258, radius: 800, categories: ['街並み・港', 'テーマパーク・施設'],
    scene: 'koishiwara', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山あいに窯元がならぶ焼き物の里。とびかんなの模様の器',
    welcome: 'ようこそ、小石原焼の里へ！',
    item: { id: 'fukuoka-041-omiyage', name: 'とびかんなの小鉢ポシェット' },
    alt: '小石原焼の里の坂道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。ねこの島・相島の漁港と漁船
    id: 'fukuoka-039', kind: 'dot', no: '040-39', name: '相島', pref: '福岡県', city: '新宮町',
    lat: 33.76236, lng: 130.36514, radius: 1500, categories: ['自然・絶景', '街並み・港'],
    scene: 'ainoshima', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ねこの島として知られる玄界灘の島。港や路地でねこがくらす',
    welcome: 'ようこそ、相島へ！',
    item: { id: 'fukuoka-039-omiyage', name: '相島のねこ耳ずきん' },
    alt: '相島の漁港の岸に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。海の下の関門トンネル人道と、床の県境の線
    id: 'fukuoka-040', kind: 'dot', no: '040-40', name: '関門トンネル人道', pref: '福岡県', city: '北九州市門司区',
    lat: 33.96129, lng: 130.96305, radius: 200, categories: ['テーマパーク・施設', '街並み・港'],
    scene: 'kanmontunnel', times: ['day'],
    blurb: '海の下を歩いて山口県へわたれるトンネル。まん中の床に県境の線',
    welcome: 'ようこそ、関門トンネル人道へ！',
    item: { id: 'fukuoka-040-omiyage', name: '県境またぎの記念スニーカー' },
    alt: '関門トンネル人道の県境の線の前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。星の文化館の白いドームと、山の茶畑
    id: 'fukuoka-042', kind: 'dot', no: '040-42', name: '星野村（星の文化館）', pref: '福岡県', city: '八女市',
    lat: 33.24394, lng: 130.76003, radius: 400, categories: ['自然・絶景', 'テーマパーク・施設'],
    scene: 'hoshino', times: ['day', 'morning', 'evening', 'night'],
    blurb: '星空と玉露の村。大きな望遠鏡の天文台と、山の茶畑',
    welcome: 'ようこそ、星野村（星の文化館）へ！',
    item: { id: 'fukuoka-042-omiyage', name: '星野村の星座の髪どめ' },
    alt: '星野村の展望所に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。石積みの棚田が谷に重なる、つづら棚田
    id: 'fukuoka-038', kind: 'dot', no: '040-38', name: 'つづら棚田', pref: '福岡県', city: 'うきは市',
    lat: 33.2678, lng: 130.82441, radius: 300, categories: ['自然・絶景'],
    scene: 'tsuzura', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山の谷に石積みの棚田が300枚ほど重なる。秋はひがん花が赤くふちどる',
    welcome: 'ようこそ、つづら棚田へ！',
    item: { id: 'fukuoka-038-omiyage', name: '棚田の石積みのリュック' },
    alt: 'つづら棚田の上の農道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。十間橋から北十間川ごしに見る東京スカイツリー
    id: 'skytree', kind: 'dot', no: '013-02', name: '東京スカイツリー', pref: '東京都', city: '墨田区',
    lat: 35.710056, lng: 139.810722, radius: 300, categories: ['夜景', 'テーマパーク・施設'],
    scene: 'skytree', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高さ634mの電波塔。展望台と、ふもとの東京ソラマチ',
    welcome: 'ようこそ、東京スカイツリーへ！',
    item: { id: 'skytree-omiyage', name: '江戸紫のスカーフ' },
    alt: '十間橋の上に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。赤れんがの東京駅丸の内駅舎と、うしろの高いビル
    id: 'tokyo-station', kind: 'dot', no: '013-06', name: '東京駅丸の内駅舎', pref: '東京都', city: '千代田区',
    lat: 35.680833, lng: 139.766944, radius: 250, categories: ['城・史跡', '街並み・港', '夜景'],
    scene: 'tokyostation', times: ['day', 'morning', 'evening', 'night'],
    blurb: '1914年の赤レンガ駅舎。2012年に創建時の姿へ復原。夜のライトアップ',
    welcome: 'ようこそ、東京駅丸の内駅舎へ！',
    item: { id: 'tokyo-station-omiyage', name: 'ドーム天井の日傘' },
    alt: '丸の内駅前広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。築地場外市場の、小さな店がならぶ細い通り
    id: 'tokyo-010', kind: 'dot', no: '013-10', name: '築地場外市場', pref: '東京都', city: '中央区',
    lat: 35.665388, lng: 139.770473, radius: 250, categories: ['食・市場'],
    scene: 'tsukiji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '市場が豊洲へ移ったあとも残る、食べ歩きの商店街',
    welcome: 'ようこそ、築地場外市場へ！',
    item: { id: 'tokyo-010-omiyage', name: '玉子焼きの串' },
    alt: '築地場外市場の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。新宿御苑の池と桜、うしろにドコモタワー
    id: 'tokyo-007', kind: 'dot', no: '013-09', name: '新宿御苑', pref: '東京都', city: '新宿区',
    lat: 35.687169, lng: 139.710644, radius: 600, categories: ['自然・絶景'],
    scene: 'shinjukugyoen', times: ['day', 'morning', 'evening', 'night'],
    blurb: '新宿の大きな庭園。桜と紅葉の名所。有料・月曜休園',
    welcome: 'ようこそ、新宿御苑へ！',
    item: { id: 'tokyo-007-omiyage', name: 'プラタナスの葉のブローチ' },
    alt: '新宿御苑の池のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。芝浦から横に見るレインボーブリッジと東京湾
    id: 'tokyo-013', kind: 'dot', no: '013-13', name: 'レインボーブリッジ', pref: '東京都', city: '港区',
    lat: 35.636389, lng: 139.763611, radius: 500, categories: ['夜景', '街並み・港'],
    scene: 'rainbow', times: ['day', 'morning', 'evening', 'night'],
    blurb: '芝浦とお台場を結ぶ吊り橋。歩道で歩いて渡れる',
    welcome: 'ようこそ、レインボーブリッジへ！',
    item: { id: 'tokyo-013-omiyage', name: '虹色の光のバトン' },
    alt: '芝浦の岸の遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。湯島天満宮の本殿と、絵馬かけ
    id: 'tokyo-019', kind: 'dot', no: '013-19', name: '湯島天満宮（湯島天神）', pref: '東京都', city: '文京区',
    lat: 35.707772, lng: 139.768225, radius: 200, categories: ['神社・寺'],
    scene: 'yushima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '学問の神様・菅原道真をまつる。2月は梅まつり',
    welcome: 'ようこそ、湯島天満宮（湯島天神）へ！',
    item: { id: 'tokyo-019-omiyage', name: '白梅の枝' },
    alt: '湯島天神の本殿の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。増上寺の大殿と、うしろにそびえる東京タワー
    id: 'tokyo-020', kind: 'dot', no: '013-20', name: '増上寺', pref: '東京都', city: '港区',
    lat: 35.657479, lng: 139.748376, radius: 300, categories: ['神社・寺', '夜景'],
    scene: 'zojoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '徳川家の菩提寺。境内から東京タワーが見える',
    welcome: 'ようこそ、増上寺へ！',
    item: { id: 'tokyo-020-omiyage', name: '朱の三門のがまぐち' },
    alt: '増上寺の大殿の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。六義園の大きな池と中の島、石の橋と茶屋
    id: 'tokyo-022', kind: 'dot', no: '013-22', name: '六義園', pref: '東京都', city: '文京区',
    lat: 35.733056, lng: 139.746667, radius: 300, categories: ['自然・絶景'],
    scene: 'rikugien', times: ['day', 'morning', 'evening', 'night'],
    blurb: '江戸時代の大名庭園。しだれ桜と紅葉のライトアップ',
    welcome: 'ようこそ、六義園へ！',
    item: { id: 'tokyo-022-omiyage', name: 'しだれ桜のショール' },
    alt: '六義園の池のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。夕やけだんだんの石段から見下ろす谷中銀座商店街
    id: 'tokyo-017', kind: 'dot', no: '013-17', name: '谷中銀座商店街', pref: '東京都', city: '台東区',
    lat: 35.727669, lng: 139.765317, radius: 200, categories: ['街並み・港', '食・市場'],
    scene: 'yanaka', times: ['day', 'morning', 'evening', 'night'],
    blurb: '下町の商店街。階段「夕やけだんだん」からの夕景',
    welcome: 'ようこそ、谷中銀座商店街へ！',
    item: { id: 'tokyo-017-omiyage', name: '夕やけねこのマフラー' },
    alt: '夕やけだんだんの上に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。都民広場から見上げる東京都庁の双子の塔
    id: 'tokyo-014', kind: 'dot', no: '013-14', name: '東京都庁', pref: '東京都', city: '新宿区',
    lat: 35.68951, lng: 139.69171, radius: 250, categories: ['夜景', 'テーマパーク・施設'],
    scene: 'tocho', times: ['day', 'morning', 'evening', 'night'],
    blurb: '地上202mの南北展望室が無料。夜景と晴れた日の富士山',
    welcome: 'ようこそ、東京都庁へ！',
    item: { id: 'tokyo-014-omiyage', name: '双子の塔の双眼鏡' },
    alt: '都民広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。浅草寺の雷門と大ちょうちん、門のむこうに仲見世
    id: 'sensoji', kind: 'dot', no: '013-03', name: '浅草寺', pref: '東京都', city: '台東区',
    lat: 35.714556, lng: 139.796639, radius: 300, categories: ['神社・寺', '街並み・港'],
    scene: 'sensoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '雷門と仲見世で知られる都内最古の寺。早朝は人が少ない',
    welcome: 'ようこそ、浅草寺へ！',
    item: { id: 'sensoji-omiyage', name: '雷門の大提灯' },
    alt: '雷門の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。明治神宮の森の参道と、白木の大鳥居
    id: 'meijijingu', kind: 'dot', no: '013-04', name: '明治神宮', pref: '東京都', city: '渋谷区',
    lat: 35.676111, lng: 139.699167, radius: 600, categories: ['神社・寺', '自然・絶景'],
    scene: 'meijijingu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '原宿の森の中の神社。初詣の参拝者数で全国有数',
    welcome: 'ようこそ、明治神宮へ！',
    item: { id: 'meijijingu-omiyage', name: '夫婦楠の葉の髪どめ' },
    alt: '明治神宮の参道の玉砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。昭和記念公園のみんなの原っぱと、まん中の大ケヤキ
    id: 'tokyo-023', kind: 'dot', no: '013-23', name: '国営昭和記念公園', pref: '東京都', city: '昭島市',
    lat: 35.707417, lng: 139.394306, radius: 1000, categories: ['自然・絶景'],
    scene: 'showakinen', times: ['day', 'morning', 'evening', 'night'],
    blurb: '立川の広い国営公園。花畑・紅葉・イチョウ並木',
    welcome: 'ようこそ、国営昭和記念公園へ！',
    item: { id: 'tokyo-023-omiyage', name: 'イチョウのリュック' },
    alt: 'みんなの原っぱのはしに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。小河内ダムの上から見る奥多摩湖と山
    id: 'tokyo-024', kind: 'dot', no: '013-24', name: '奥多摩湖（小河内ダム）', pref: '東京都', city: '奥多摩町',
    lat: 35.789945, lng: 139.051295, radius: 500, categories: ['自然・絶景'],
    scene: 'okutama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '都民の水がめ。ダムの上を歩ける。秋の紅葉',
    welcome: 'ようこそ、奥多摩湖（小河内ダム）へ！',
    item: { id: 'tokyo-024-omiyage', name: 'ダム湖の水筒' },
    alt: '小河内ダムの上に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。東京国立博物館の本館と前の池、大きなユリノキ
    id: 'tokyo-025', kind: 'dot', no: '013-25', name: '東京国立博物館', pref: '東京都', city: '台東区',
    lat: 35.718889, lng: 139.776389, radius: 300, categories: ['テーマパーク・施設', '城・史跡'],
    scene: 'tohaku', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日本でいちばん古い博物館。国宝・重要文化財が多い',
    welcome: 'ようこそ、東京国立博物館へ！',
    item: { id: 'tokyo-025-omiyage', name: '土偶のサングラス' },
    alt: '東京国立博物館の前庭に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。秋葉原の中央通りと、色とりどりの看板のビル、総武線の高架
    id: 'tokyo-026', kind: 'dot', no: '013-26', name: '秋葉原電気街', pref: '東京都', city: '千代田区',
    lat: 35.698333, lng: 139.773056, radius: 500, categories: ['街並み・港'],
    scene: 'akiba', times: ['day', 'morning', 'evening', 'night'],
    blurb: '電気・アニメ・ゲームの街',
    welcome: 'ようこそ、秋葉原電気街へ！',
    item: { id: 'tokyo-026-omiyage', name: '基板もようのヘッドホン' },
    alt: '中央通りの歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。原宿の竹下通りの入口のアーチと、パステルの店
    id: 'tokyo-027', kind: 'dot', no: '013-27', name: '竹下通り（原宿）', pref: '東京都', city: '渋谷区',
    lat: 35.67125, lng: 139.70481, radius: 200, categories: ['街並み・港', '食・市場'],
    scene: 'takeshita', times: ['day', 'morning', 'evening', 'night'],
    blurb: '原宿の若者向けの通り。クレープの食べ歩き',
    welcome: 'ようこそ、竹下通り（原宿）へ！',
    item: { id: 'tokyo-027-omiyage', name: 'いちごのクレープ' },
    alt: '竹下通りの入口に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。井の頭池と七井橋、池にかかる桜の木
    id: 'tokyo-031', kind: 'dot', no: '013-31', name: '井の頭恩賜公園', pref: '東京都', city: '三鷹市',
    lat: 35.698289, lng: 139.571469, radius: 500, categories: ['自然・絶景'],
    scene: 'inokashira', times: ['day', 'morning', 'evening', 'night'],
    blurb: '吉祥寺の池の公園。ボートと桜',
    welcome: 'ようこそ、井の頭恩賜公園へ！',
    item: { id: 'tokyo-031-omiyage', name: 'スワンボートのリュック' },
    alt: '井の頭池のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。浜離宮の潮入の池と中島の御茶屋、うしろに汐留のビル
    id: 'tokyo-021', kind: 'dot', no: '013-21', name: '浜離宮恩賜庭園', pref: '東京都', city: '中央区',
    lat: 35.66, lng: 139.762, radius: 500, categories: ['自然・絶景', '城・史跡'],
    scene: 'hamarikyu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海水を引いた池のある大名庭園。ビル群との対比',
    welcome: 'ようこそ、浜離宮恩賜庭園へ！',
    item: { id: 'tokyo-021-omiyage', name: '茶屋の抹茶わん' },
    alt: '浜離宮の潮入の池のほとりに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。上野公園の不忍池の蓮と、島の弁天堂
    id: 'tokyo-006', kind: 'dot', no: '013-08', name: '上野恩賜公園', pref: '東京都', city: '台東区',
    lat: 35.712222, lng: 139.771111, radius: 600, categories: ['自然・絶景', 'テーマパーク・施設'],
    scene: 'ueno', times: ['day', 'morning', 'evening', 'night'],
    blurb: '美術館・博物館・動物園が集まる公園。春は桜の名所',
    welcome: 'ようこそ、上野恩賜公園へ！',
    item: { id: 'tokyo-006-omiyage', name: 'パンダのうちわ' },
    alt: '不忍池のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。柴又帝釈天の二天門と、門のむこうの松
    id: 'tokyo-016', kind: 'dot', no: '013-16', name: '柴又帝釈天（題経寺）', pref: '東京都', city: '葛飾区',
    lat: 35.7584, lng: 139.8782, radius: 250, categories: ['神社・寺', '街並み・港'],
    scene: 'shibamata', times: ['day', 'morning', 'evening', 'night'],
    blurb: '映画「男はつらいよ」の舞台。参道に草だんごの店',
    welcome: 'ようこそ、柴又帝釈天（題経寺）へ！',
    item: { id: 'tokyo-016-omiyage', name: '草だんごの串' },
    alt: '帝釈天の参道の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。根津神社の朱塗りの楼門と、つつじの植えこみ
    id: 'tokyo-018', kind: 'dot', no: '013-18', name: '根津神社', pref: '東京都', city: '文京区',
    lat: 35.720226, lng: 139.760717, radius: 250, categories: ['神社・寺'],
    scene: 'nezu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '千本鳥居とつつじ（4月）で知られる神社',
    welcome: 'ようこそ、根津神社へ！',
    item: { id: 'tokyo-018-omiyage', name: 'つつじの花の枝' },
    alt: '根津神社の楼門の前の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。お台場の砂浜と自由の女神の像、レインボーブリッジ
    id: 'tokyo-012', kind: 'dot', no: '013-12', name: 'お台場海浜公園', pref: '東京都', city: '港区',
    lat: 35.630806, lng: 139.776611, radius: 400, categories: ['街並み・港', '夜景'],
    scene: 'odaiba', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'レインボーブリッジを望む人工の浜辺。夕景・夜景がきれい',
    welcome: 'ようこそ、お台場海浜公園へ！',
    item: { id: 'tokyo-012-omiyage', name: '夕焼けの貝の首かざり' },
    alt: 'お台場の砂浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。豊洲市場の屋上から見る運河と、晴海・月島の高いビル
    id: 'tokyo-011', kind: 'dot', no: '013-11', name: '豊洲市場', pref: '東京都', city: '江東区',
    lat: 35.644167, lng: 139.783611, radius: 400, categories: ['食・市場'],
    scene: 'toyosu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '2018年に築地から移った中央卸売市場。見学通路からマグロのせりが見られる',
    welcome: 'ようこそ、豊洲市場へ！',
    item: { id: 'tokyo-011-omiyage', name: 'マグロのだき枕' },
    alt: '豊洲市場の屋上の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。皇居東御苑の本丸の芝生と、江戸城の天守台の石垣
    id: 'tokyo-005', kind: 'dot', no: '013-07', name: '皇居東御苑（江戸城跡）', pref: '東京都', city: '千代田区',
    lat: 35.6875, lng: 139.7575, radius: 500, categories: ['城・史跡', '自然・絶景'],
    scene: 'kokyo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '江戸城の本丸・二の丸の跡。天守台が残る。月・金曜などは休園',
    welcome: 'ようこそ、皇居東御苑（江戸城跡）へ！',
    item: { id: 'tokyo-005-omiyage', name: '天守台の石垣ポーチ' },
    alt: '本丸の芝生のはしに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。高尾山の山頂から見る山なみと富士山
    id: 'tokyo-015', kind: 'dot', no: '013-15', name: '高尾山（山頂）', pref: '東京都', city: '八王子市',
    lat: 35.625278, lng: 139.243611, radius: 300, categories: ['自然・絶景', '神社・寺'],
    scene: 'takao', times: ['day', 'morning', 'evening', 'night'],
    blurb: '都心から1時間の山。山頂から富士山。薬王院がある',
    welcome: 'ようこそ、高尾山（山頂）へ！',
    item: { id: 'tokyo-015-omiyage', name: '天狗のお面' },
    alt: '高尾山の山頂の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。伊豆大島の三原山の火口と溶岩の原、遠くの海
    id: 'tokyo-028', kind: 'dot', no: '013-28', name: '三原山（伊豆大島）', pref: '東京都', city: '大島町',
    lat: 34.724444, lng: 139.394722, radius: 800, categories: ['自然・絶景'],
    scene: 'mihara', times: ['day', 'morning', 'evening', 'night'],
    blurb: '伊豆大島の活火山。火口を一周する遊歩道',
    welcome: 'ようこそ、三原山（伊豆大島）へ！',
    item: { id: 'tokyo-028-omiyage', name: '溶岩の首かざり' },
    alt: '火口をめぐる遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。深大寺の茅ぶきの山門と、わき水の小川・そば屋
    id: 'tokyo-029', kind: 'dot', no: '013-29', name: '深大寺', pref: '東京都', city: '調布市',
    lat: 35.667525, lng: 139.550472, radius: 250, categories: ['神社・寺', '食・市場'],
    scene: 'jindaiji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '奈良時代に開かれた寺。門前の深大寺そば',
    welcome: 'ようこそ、深大寺へ！',
    item: { id: 'tokyo-029-omiyage', name: '深大寺そばのざる' },
    alt: '深大寺の山門の前の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。御岳山の上の武蔵御嶽神社の朱の拝殿と、オオカミの像
    id: 'tokyo-030', kind: 'dot', no: '013-30', name: '武蔵御嶽神社（御岳山）', pref: '東京都', city: '青梅市',
    lat: 35.782833, lng: 139.15, radius: 250, categories: ['神社・寺', '自然・絶景'],
    scene: 'mitake', times: ['day', 'morning', 'evening', 'night'],
    blurb: '標高929mの御岳山の山上にある神社。ケーブルカーで行ける',
    welcome: 'ようこそ、武蔵御嶽神社（御岳山）へ！',
    item: { id: 'tokyo-030-omiyage', name: 'レンゲショウマの髪かざり' },
    alt: '御嶽神社の拝殿の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。下北沢の、古着屋が路地にならぶ通り
    id: 'tokyo-036', kind: 'dot', no: '013-36', name: '下北沢（古着の街）', pref: '東京都', city: '世田谷区',
    lat: 35.66224, lng: 139.66716, radius: 350, categories: ['街並み・港'],
    scene: 'shimokita', times: ['day', 'morning', 'evening', 'night'],
    blurb: '古着屋・小さな劇場・ライブハウスが路地にならぶ若者の街',
    welcome: 'ようこそ、下北沢（古着の街）へ！',
    item: { id: 'tokyo-036-omiyage', name: '古着のバンダナ' },
    alt: '下北沢の路地に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。線路のあとにできた、低い建物と緑の商店街 BONUS TRACK
    id: 'tokyo-037', kind: 'dot', no: '013-37', name: '下北線路街 BONUS TRACK', pref: '東京都', city: '世田谷区',
    lat: 35.65921, lng: 139.66405, radius: 250, categories: ['街並み・港', '食・市場'],
    scene: 'bonustrack', times: ['day', 'morning', 'evening', 'night'],
    blurb: '小田急線の線路のあとにできた、低い建物の小さな商店街',
    welcome: 'ようこそ、下北線路街 BONUS TRACKへ！',
    item: { id: 'tokyo-037-omiyage', name: 'ボーナストラックのレコード' },
    alt: 'BONUS TRACK の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大泉のアニメのスタジオと、ミュージアムのガラスのかべ
    id: 'tokyo-038', kind: 'dot', no: '013-38', name: '大泉のアニメのミュージアム', pref: '東京都', city: '練馬区',
    lat: 35.75217, lng: 139.59425, radius: 250, categories: ['テーマパーク・施設'],
    scene: 'toeianime', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'アニメをつくるスタジオの中にある、アニメの展示の館（2023年〜）',
    welcome: 'ようこそ、大泉のアニメのミュージアムへ！',
    item: { id: 'tokyo-038-omiyage', name: 'セル画のしおり' },
    alt: 'ミュージアムの前の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。としまえんのあとの、映画のスタジオツアーの大きな建物
    id: 'tokyo-039', kind: 'dot', no: '013-39', name: '豊島園の映画のスタジオツアー', pref: '東京都', city: '練馬区',
    lat: 35.74565, lng: 139.64504, radius: 400, categories: ['テーマパーク・施設'],
    scene: 'warner', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'としまえんのあとにできた、映画のセットを歩くスタジオツアー（2023年〜）',
    welcome: 'ようこそ、豊島園の映画のスタジオツアーへ！',
    item: { id: 'tokyo-039-omiyage', name: '映画のカチンコ' },
    alt: 'スタジオツアーの前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。石神井公園の三宝寺池と、島の小さな朱の社、武蔵野の森
    id: 'tokyo-040', kind: 'dot', no: '013-40', name: '石神井公園', pref: '東京都', city: '練馬区',
    lat: 35.73882, lng: 139.5968, radius: 600, categories: ['自然・絶景'],
    scene: 'shakujii', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ボート池と三宝寺池のある、武蔵野の森の公園',
    welcome: 'ようこそ、石神井公園へ！',
    item: { id: 'tokyo-040-omiyage', name: 'カワセミの髪どめ' },
    alt: '三宝寺池の木道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。牧野記念庭園の、たくさんの植物がしげる庭と記念館
    id: 'tokyo-041', kind: 'dot', no: '013-41', name: '牧野記念庭園', pref: '東京都', city: '練馬区',
    lat: 35.7462, lng: 139.5856, radius: 200, categories: ['自然・絶景', '城・史跡'],
    scene: 'makino', times: ['day', 'morning', 'evening', 'night'],
    blurb: '植物学者・牧野富太郎の家と庭のあと。300種より多い植物',
    welcome: 'ようこそ、牧野記念庭園へ！',
    item: { id: 'tokyo-041-omiyage', name: 'スエコザサの髪かざり' },
    alt: '庭の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。千鳥ヶ淵のお堀と、水の上にのびる桜の木
    id: 'tokyo-042', kind: 'dot', no: '013-42', name: '千鳥ヶ淵', pref: '東京都', city: '千代田区',
    lat: 35.6904, lng: 139.74622, radius: 500, categories: ['自然・絶景'],
    scene: 'chidorigafuchi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '皇居のお堀ぞいの桜の名所。春はボートから桜を見る',
    welcome: 'ようこそ、千鳥ヶ淵へ！',
    item: { id: 'tokyo-042-omiyage', name: 'お堀の桜のかんざし' },
    alt: 'お堀の上の遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。銀座四丁目の交差点と、時計塔のある角の建物
    id: 'tokyo-043', kind: 'dot', no: '013-43', name: '銀座', pref: '東京都', city: '中央区',
    lat: 35.6716, lng: 139.76483, radius: 400, categories: ['街並み・港'],
    scene: 'ginza', times: ['day', 'morning', 'evening', 'night'],
    blurb: '時計塔の建物が立つ、銀座四丁目の交差点と中央通り',
    welcome: 'ようこそ、銀座へ！',
    item: { id: 'tokyo-043-omiyage', name: '時計塔のペンダント' },
    alt: '銀座四丁目の歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。両国国技館の緑の大屋根と、色とりどりののぼり
    id: 'tokyo-045', kind: 'dot', no: '013-45', name: '両国国技館', pref: '東京都', city: '墨田区',
    lat: 35.69719, lng: 139.79245, radius: 250, categories: ['テーマパーク・施設'],
    scene: 'kokugikan', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大相撲の場所が開かれる国技館。緑の大屋根',
    welcome: 'ようこそ、両国国技館へ！',
    item: { id: 'tokyo-045-omiyage', name: '番付のうちわ' },
    alt: '国技館の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。桃山風の大屋根の歌舞伎座と、うしろのタワー
    id: 'tokyo-044', kind: 'dot', no: '013-44', name: '歌舞伎座', pref: '東京都', city: '中央区',
    lat: 35.6693, lng: 139.76765, radius: 200, categories: ['テーマパーク・施設', '城・史跡'],
    scene: 'kabukiza', times: ['day', 'morning', 'evening', 'night'],
    blurb: '歌舞伎の劇場。桃山風の屋根の正面',
    welcome: 'ようこそ、歌舞伎座へ！',
    item: { id: 'tokyo-044-omiyage', name: '隈取りの手ぬぐい' },
    alt: '歌舞伎座の前の歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。白い屋根の東京ドームと、ホテルの塔
    id: 'tokyo-046', kind: 'dot', no: '013-46', name: '東京ドーム', pref: '東京都', city: '文京区',
    lat: 35.70315, lng: 139.75215, radius: 350, categories: ['テーマパーク・施設'],
    scene: 'tokyodome', times: ['day', 'morning', 'evening', 'night'],
    blurb: '野球とライブの白い屋根のドーム',
    welcome: 'ようこそ、東京ドームへ！',
    item: { id: 'tokyo-046-omiyage', name: '応援のメガホン' },
    alt: 'ドームのまわりの歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。石の二重アーチの日本橋と麒麟の像、上を通る首都高
    id: 'tokyo-047', kind: 'dot', no: '013-47', name: '日本橋', pref: '東京都', city: '中央区',
    lat: 35.68386, lng: 139.7737, radius: 250, categories: ['城・史跡', '街並み・港'],
    scene: 'nihonbashi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '五街道の起点の石の橋。麒麟の像',
    welcome: 'ようこそ、日本橋へ！',
    item: { id: 'tokyo-047-omiyage', name: '麒麟の像のブローチ' },
    alt: '日本橋川ぞいの歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。神田明神の朱の随神門
    id: 'tokyo-048', kind: 'dot', no: '013-48', name: '神田明神', pref: '東京都', city: '千代田区',
    lat: 35.70145, lng: 139.76752, radius: 250, categories: ['神社・寺'],
    scene: 'kandamyojin', times: ['day', 'morning', 'evening', 'night'],
    blurb: '江戸の総鎮守。朱の随神門と神田祭',
    welcome: 'ようこそ、神田明神へ！',
    item: { id: 'tokyo-048-omiyage', name: '神輿の鈴のお守り' },
    alt: '随神門の前の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。靖国神社の大きな鉄の鳥居と、参道のイチョウ並木
    id: 'tokyo-049', kind: 'dot', no: '013-49', name: '靖国神社', pref: '東京都', city: '千代田区',
    lat: 35.69441, lng: 139.74281, radius: 400, categories: ['神社・寺'],
    scene: 'yasukuni', times: ['day', 'morning', 'evening', 'night'],
    blurb: '九段の大きな鳥居と、参道のイチョウ並木',
    welcome: 'ようこそ、靖国神社へ！',
    item: { id: 'tokyo-049-omiyage', name: 'イチョウ並木のしおり' },
    alt: '大鳥居の下の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。六本木ヒルズの森タワー
    id: 'tokyo-050', kind: 'dot', no: '013-50', name: '六本木ヒルズ', pref: '東京都', city: '港区',
    lat: 35.66021, lng: 139.7292, radius: 350, categories: ['夜景', '街並み・港'],
    scene: 'roppongi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '森タワーの展望台から東京タワーと都心の夜景',
    welcome: 'ようこそ、六本木ヒルズへ！',
    item: { id: 'tokyo-050-omiyage', name: '夜景のきらきらイヤリング' },
    alt: '六本木ヒルズの広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。東京ビッグサイトの逆さピラミッド
    id: 'tokyo-051', kind: 'dot', no: '013-51', name: '東京ビッグサイト', pref: '東京都', city: '江東区',
    lat: 35.63051, lng: 139.79231, radius: 400, categories: ['テーマパーク・施設'],
    scene: 'bigsight', times: ['day', 'morning', 'evening', 'night'],
    blurb: '逆さピラミッドの会議棟。大きなイベントの会場',
    welcome: 'ようこそ、東京ビッグサイトへ！',
    item: { id: 'tokyo-051-omiyage', name: '逆さピラミッドのリュック' },
    alt: 'ビッグサイトの前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。葛西臨海公園の大観覧車と東京湾
    id: 'tokyo-052', kind: 'dot', no: '013-52', name: '葛西臨海公園', pref: '東京都', city: '江戸川区',
    lat: 35.64077, lng: 139.85533, radius: 800, categories: ['自然・絶景', 'テーマパーク・施設'],
    scene: 'kasai', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海ぞいの公園。大観覧車と水族園',
    welcome: 'ようこそ、葛西臨海公園へ！',
    item: { id: 'tokyo-052-omiyage', name: '大観覧車のキーホルダー' },
    alt: '葛西臨海公園の芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。新宿の思い出横丁の、焼き鳥の小さな店がならぶ路地
    id: 'tokyo-053', kind: 'dot', no: '013-53', name: '思い出横丁', pref: '東京都', city: '新宿区',
    lat: 35.69336, lng: 139.6993, radius: 150, categories: ['食・市場', '街並み・港'],
    scene: 'omoide', times: ['day', 'morning', 'evening', 'night'],
    blurb: '新宿駅西口の、焼き鳥の小さな店がならぶ横丁',
    welcome: 'ようこそ、思い出横丁へ！',
    item: { id: 'tokyo-053-omiyage', name: '焼き鳥の串' },
    alt: '思い出横丁の入口に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。アーケードのむこうの中野ブロードウェイの入口
    id: 'tokyo-054', kind: 'dot', no: '013-54', name: '中野ブロードウェイ', pref: '東京都', city: '中野区',
    lat: 35.70992, lng: 139.66566, radius: 250, categories: ['街並み・港'],
    scene: 'nakanobw', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'まんが・フィギュア・レトロなおもちゃの店が集まるビル',
    welcome: 'ようこそ、中野ブロードウェイへ！',
    item: { id: 'tokyo-054-omiyage', name: 'カプセルトイのポシェット' },
    alt: '中野サンモールのアーケードに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。豪徳寺の招き猫がならぶ棚と、三重塔
    id: 'tokyo-055', kind: 'dot', no: '013-55', name: '豪徳寺', pref: '東京都', city: '世田谷区',
    lat: 35.64767, lng: 139.6472, radius: 250, categories: ['神社・寺'],
    scene: 'gotokuji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '招き猫発祥の地といわれる寺。たくさんの招き猫',
    welcome: 'ようこそ、豪徳寺へ！',
    item: { id: 'tokyo-055-omiyage', name: '招き猫' },
    alt: '豪徳寺の境内の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。小石川後楽園の円月橋
    id: 'tokyo-056', kind: 'dot', no: '013-56', name: '小石川後楽園', pref: '東京都', city: '文京区',
    lat: 35.70483, lng: 139.74765, radius: 300, categories: ['自然・絶景', '城・史跡'],
    scene: 'koishikawa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '水戸徳川家の大名庭園。朱の通天橋と円月橋',
    welcome: 'ようこそ、小石川後楽園へ！',
    item: { id: 'tokyo-056-omiyage', name: '円月橋の手鏡' },
    alt: '庭園の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。清澄庭園の大きな池と磯わたり、池の上の涼亭
    id: 'tokyo-057', kind: 'dot', no: '013-57', name: '清澄庭園', pref: '東京都', city: '江東区',
    lat: 35.68113, lng: 139.79717, radius: 250, categories: ['自然・絶景'],
    scene: 'kiyosumi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '池に飛び石（磯わたり）がある回遊式の庭園',
    welcome: 'ようこそ、清澄庭園へ！',
    item: { id: 'tokyo-057-omiyage', name: '磯わたりの石のポーチ' },
    alt: '清澄庭園の池のほとりに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。等々力渓谷の小川と木かげの道、上をわたる赤い橋
    id: 'tokyo-058', kind: 'dot', no: '013-58', name: '等々力渓谷', pref: '東京都', city: '世田谷区',
    lat: 35.60486, lng: 139.64635, radius: 400, categories: ['自然・絶景'],
    scene: 'todoroki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '23区でただ1つの渓谷。谷沢川ぞいの木かげの道',
    welcome: 'ようこそ、等々力渓谷へ！',
    item: { id: 'tokyo-058-omiyage', name: '渓谷のこけのブローチ' },
    alt: '谷沢川ぞいの小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。月島のもんじゃストリートと、うしろの高い塔のマンション
    id: 'tokyo-059', kind: 'dot', no: '013-59', name: '月島もんじゃストリート', pref: '東京都', city: '中央区',
    lat: 35.66302, lng: 139.78117, radius: 300, categories: ['食・市場', '街並み・港'],
    scene: 'tsukishima', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'もんじゃ焼きの店がならぶ西仲通り',
    welcome: 'ようこそ、月島もんじゃストリートへ！',
    item: { id: 'tokyo-059-omiyage', name: 'もんじゃのヘラ' },
    alt: '西仲通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。浅草花やしきのレトロな乗り物と、遠くのスカイツリー
    id: 'tokyo-060', kind: 'dot', no: '013-60', name: '浅草花やしき', pref: '東京都', city: '台東区',
    lat: 35.71519, lng: 139.79498, radius: 150, categories: ['テーマパーク・施設'],
    scene: 'hanayashiki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日本でいちばん古いといわれる遊園地。レトロなコースター',
    welcome: 'ようこそ、浅草花やしきへ！',
    item: { id: 'tokyo-060-omiyage', name: 'レトロな風車' },
    alt: '花やしきの中の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。高幡不動尊の五重塔と、山あじさい
    id: 'tokyo-061', kind: 'dot', no: '013-61', name: '高幡不動尊', pref: '東京都', city: '日野市',
    lat: 35.66016, lng: 139.40958, radius: 300, categories: ['神社・寺'],
    scene: 'takahata', times: ['day', 'morning', 'evening', 'night'],
    blurb: '五重塔のある寺。6月はあじさい',
    welcome: 'ようこそ、高幡不動尊へ！',
    item: { id: 'tokyo-061-omiyage', name: 'あじさいの傘' },
    alt: '高幡不動尊の境内の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。八丈島の八丈富士と黒い溶岩の海岸
    id: 'tokyo-062', kind: 'dot', no: '013-62', name: '八丈島', pref: '東京都', city: '八丈町',
    lat: 33.1086, lng: 139.794, radius: 7000, categories: ['自然・絶景'],
    scene: 'hachijo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '黒潮の島。八丈富士と黄八丈の島',
    welcome: 'ようこそ、八丈島へ！',
    item: { id: 'tokyo-062-omiyage', name: '黄八丈のマフラー' },
    alt: '海ぞいの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。父島の展望台から見るボニンブルーの海
    id: 'tokyo-063', kind: 'dot', no: '013-63', name: '小笠原（父島）', pref: '東京都', city: '小笠原村',
    lat: 27.0947, lng: 142.1937, radius: 5000, categories: ['自然・絶景'],
    scene: 'chichijima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '世界自然遺産の島。船で24時間。ザトウクジラとボニンブルーの海',
    welcome: 'ようこそ、小笠原（父島）へ！',
    item: { id: 'tokyo-063-omiyage', name: 'クジラのしっぽの髪どめ' },
    alt: 'ウェザーステーション展望台に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。多摩の丘の、虹色のアーチの入口の白いお城のような建物
    id: 'tokyo-064', kind: 'dot', no: '013-64', name: '多摩のキャラクターのテーマパーク', pref: '東京都', city: '多摩市',
    lat: 35.62462, lng: 139.42932, radius: 300, categories: ['テーマパーク・施設'],
    scene: 'puro', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'かわいいキャラクターたちに会える、屋根の下のテーマパーク',
    welcome: 'ようこそ、多摩のキャラクターのテーマパークへ！',
    item: { id: 'tokyo-064-omiyage', name: 'リボンのヘアクリップ' },
    alt: 'テーマパークの入口の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。井の頭公園の森の中の、ツタのからむ色とりどりの美術館
    id: 'tokyo-065', kind: 'dot', no: '013-65', name: '三鷹の森のアニメの美術館', pref: '東京都', city: '三鷹市',
    lat: 35.69638, lng: 139.57002, radius: 200, categories: ['テーマパーク・施設'],
    scene: 'ghibli', times: ['day', 'morning', 'evening', 'night'],
    blurb: '井の頭公園の森の中の、アニメ映画の美術館。ツタの家のような建物',
    welcome: 'ようこそ、三鷹の森のアニメの美術館へ！',
    item: { id: 'tokyo-065-omiyage', name: 'ステンドグラスのブローチ' },
    alt: '美術館の前の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。豊洲のデジタルアートの館の中の、水の床に虹色の光が広がる暗い部屋
    id: 'tokyo-066', kind: 'dot', no: '013-66', name: '豊洲のデジタルアートの館', pref: '東京都', city: '江東区',
    lat: 35.64888, lng: 139.79002, radius: 250, categories: ['テーマパーク・施設'],
    scene: 'teamlab', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'はだしで水の中を歩く、虹色の光のデジタルアートの館',
    welcome: 'ようこそ、豊洲のデジタルアートの館へ！',
    item: { id: 'tokyo-066-omiyage', name: '光る花のヘアピン' },
    alt: '水の床の部屋のはしに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。川越の時の鐘と、蔵造りの町並み
    id: 'saitama-001', kind: 'dot', no: '011-01', name: '時の鐘（川越）', pref: '埼玉県', city: '川越市',
    lat: 35.923489, lng: 139.483314, radius: 300, categories: ['街並み・港', '城・史跡'],
    scene: 'tokinokane', times: ['day', 'morning', 'evening', 'night'],
    blurb: '蔵造りの町並みに立つ木の鐘つき堂。小江戸・川越の目印',
    welcome: 'ようこそ、時の鐘（川越）へ！',
    item: { id: 'saitama-001-omiyage', name: '時の鐘の帯かざり' },
    alt: '鐘つき通りの石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。川越の菓子屋横丁の、駄菓子屋がならぶ細い路地
    id: 'saitama-002', kind: 'dot', no: '011-02', name: '菓子屋横丁（川越）', pref: '埼玉県', city: '川越市',
    lat: 35.924611, lng: 139.481056, radius: 150, categories: ['食・市場', '街並み・港'],
    scene: 'kashiya', times: ['day', 'morning', 'evening', 'night'],
    blurb: '駄菓子の店が並ぶ石畳の横丁。食べ歩き',
    welcome: 'ようこそ、菓子屋横丁（川越）へ！',
    item: { id: 'saitama-002-omiyage', name: '長いふ菓子' },
    alt: '菓子屋横丁の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。喜多院の慈恵堂と、両わきのしだれ桜
    id: 'saitama-003', kind: 'dot', no: '011-03', name: '喜多院', pref: '埼玉県', city: '川越市',
    lat: 35.917525, lng: 139.489067, radius: 300, categories: ['神社・寺'],
    scene: 'kitain', times: ['day', 'morning', 'evening', 'night'],
    blurb: '徳川家ゆかりの寺。江戸城から移した客殿と五百羅漢',
    welcome: 'ようこそ、喜多院へ！',
    item: { id: 'saitama-003-omiyage', name: '羅漢さんの石ブローチ' },
    alt: '慈恵堂の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。川越氷川神社の木の大鳥居と、奥の神門
    id: 'saitama-004', kind: 'dot', no: '011-04', name: '川越氷川神社', pref: '埼玉県', city: '川越市',
    lat: 35.927586, lng: 139.488532, radius: 250, categories: ['神社・寺'],
    scene: 'kawagoehikawa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '縁結びの神社。夏は縁むすび風鈴',
    welcome: 'ようこそ、川越氷川神社へ！',
    item: { id: 'saitama-004-omiyage', name: '縁むすびの風鈴' },
    alt: '大鳥居の下の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。川越城本丸御殿の大きな唐破風の玄関
    id: 'saitama-005', kind: 'dot', no: '011-05', name: '川越城本丸御殿', pref: '埼玉県', city: '川越市',
    lat: 35.924514, lng: 139.491503, radius: 200, categories: ['城・史跡'],
    scene: 'honmaru', times: ['day', 'morning', 'evening', 'night'],
    blurb: '川越城の本丸御殿の一部が残る。大きな唐破風の玄関',
    welcome: 'ようこそ、川越城本丸御殿へ！',
    item: { id: 'saitama-005-omiyage', name: '唐破風のリュック' },
    alt: '本丸御殿の前の玉砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。武蔵一宮 氷川神社の朱色の楼門と、神池にかかる神橋
    id: 'saitama-006', kind: 'dot', no: '011-06', name: '武蔵一宮 氷川神社', pref: '埼玉県', city: 'さいたま市大宮区',
    lat: 35.917037, lng: 139.629461, radius: 400, categories: ['神社・寺'],
    scene: 'omiyahikawa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '武蔵国の一宮。大宮の名の由来とされ、長い参道がある',
    welcome: 'ようこそ、武蔵一宮 氷川神社へ！',
    item: { id: 'saitama-006-omiyage', name: '八雲のショール' },
    alt: '神池のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大宮公園の舟遊池と、池をかこむ木々
    id: 'saitama-007', kind: 'dot', no: '011-07', name: '大宮公園', pref: '埼玉県', city: 'さいたま市大宮区',
    lat: 35.919, lng: 139.631, radius: 500, categories: ['自然・絶景'],
    scene: 'omiyapark', times: ['day', 'morning', 'evening', 'night'],
    blurb: '氷川神社のとなりの県営公園。桜の名所。小さな動物園も',
    welcome: 'ようこそ、大宮公園へ！',
    item: { id: 'saitama-007-omiyage', name: '花見ぼんぼり' },
    alt: '舟遊池のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。鉄道博物館の建物と蒸気機関車、うしろの新幹線の高架
    id: 'saitama-008', kind: 'dot', no: '011-08', name: '鉄道博物館', pref: '埼玉県', city: 'さいたま市大宮区',
    lat: 35.920556, lng: 139.618333, radius: 250, categories: ['テーマパーク・施設'],
    scene: 'tetsudo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '実物の車両が並ぶ鉄道の博物館。運転シミュレータ',
    welcome: 'ようこそ、鉄道博物館へ！',
    item: { id: 'saitama-008-omiyage', name: '運転士の帽子' },
    alt: '鉄道博物館の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大宮盆栽村の盆栽園。棚にならぶ盆栽と、奥の日本家屋
    id: 'saitama-009', kind: 'dot', no: '011-09', name: '大宮盆栽村', pref: '埼玉県', city: 'さいたま市北区',
    lat: 35.927763, lng: 139.631513, radius: 400, categories: ['街並み・港'],
    scene: 'bonsai', times: ['day', 'morning', 'evening', 'night'],
    blurb: '盆栽園が集まる町。近くにさいたま市大宮盆栽美術館',
    welcome: 'ようこそ、大宮盆栽村へ！',
    item: { id: 'saitama-009-omiyage', name: '盆栽のかんざし' },
    alt: '盆栽園の砂利の庭に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。調神社の拝殿と、狛犬のかわりのうさぎの像
    id: 'saitama-010', kind: 'dot', no: '011-10', name: '調神社', pref: '埼玉県', city: 'さいたま市浦和区',
    lat: 35.853628, lng: 139.655575, radius: 150, categories: ['神社・寺'],
    scene: 'tsuki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '狛犬のかわりに、うさぎの像が並ぶ神社',
    welcome: 'ようこそ、調神社へ！',
    item: { id: 'saitama-010-omiyage', name: '三日月うさぎのポシェット' },
    alt: '拝殿の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。首都圏外郭放水路の調圧水槽。巨大な柱がならぶ地下の空間
    id: 'saitama-016', kind: 'dot', no: '011-16', name: '首都圏外郭放水路', pref: '埼玉県', city: '春日部市',
    lat: 35.9975, lng: 139.811667, radius: 300, categories: ['テーマパーク・施設'],
    scene: 'gaikaku', times: ['day', 'morning', 'evening', 'night'],
    blurb: '地下の大きな放水路。「地下神殿」と呼ばれる調圧水槽を見学できる',
    welcome: 'ようこそ、首都圏外郭放水路へ！',
    item: { id: 'saitama-016-omiyage', name: '見学のヘルメット' },
    alt: '調圧水槽の床に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。吉見百穴の、横穴がたくさんあいた岩山
    id: 'saitama-017', kind: 'dot', no: '011-17', name: '吉見百穴', pref: '埼玉県', city: '吉見町',
    lat: 36.0392, lng: 139.422, radius: 200, categories: ['城・史跡'],
    scene: 'yoshimi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '古墳時代の横穴のお墓が、丘の斜面にたくさん並ぶ史跡',
    welcome: 'ようこそ、吉見百穴へ！',
    item: { id: 'saitama-017-omiyage', name: 'ヒカリゴケ色の首かざり' },
    alt: '百穴の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。さきたま古墳公園の丸墓山古墳と稲荷山古墳、手前の堀
    id: 'saitama-018', kind: 'dot', no: '011-18', name: '埼玉古墳群（さきたま古墳公園）', pref: '埼玉県', city: '行田市',
    lat: 36.128333, lng: 139.479444, radius: 500, categories: ['城・史跡'],
    scene: 'sakitama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大きな前方後円墳が集まる古墳群。丸墓山古墳に登れる',
    welcome: 'ようこそ、埼玉古墳群（さきたま古墳公園）へ！',
    item: { id: 'saitama-018-omiyage', name: '金文字の鉄剣' },
    alt: '古墳のまわりの芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。忍城の御三階櫓と、お堀にかかる橋
    id: 'saitama-019', kind: 'dot', no: '011-19', name: '忍城', pref: '埼玉県', city: '行田市',
    lat: 36.1371, lng: 139.453, radius: 250, categories: ['城・史跡'],
    scene: 'oshi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「浮き城」と呼ばれた城。御三階櫓は再建',
    welcome: 'ようこそ、忍城へ！',
    item: { id: 'saitama-019-omiyage', name: '白足袋のポーチ' },
    alt: 'お堀ばたの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。古代蓮の里の蓮池と、展望タワー
    id: 'saitama-020', kind: 'dot', no: '011-20', name: '古代蓮の里', pref: '埼玉県', city: '行田市',
    lat: 36.132056, lng: 139.500083, radius: 400, categories: ['自然・絶景'],
    scene: 'kodaihasu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '古代の蓮が咲く公園。夏の朝が見ごろ',
    welcome: 'ようこそ、古代蓮の里へ！',
    item: { id: 'saitama-020-omiyage', name: '蓮の葉の傘' },
    alt: '蓮池の前の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。武蔵丘陵森林公園の広い芝生と、雑木林
    id: 'saitama-021', kind: 'dot', no: '011-21', name: '国営武蔵丘陵森林公園', pref: '埼玉県', city: '滑川町',
    lat: 36.0863, lng: 139.37, radius: 800, categories: ['自然・絶景'],
    scene: 'shinrin', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日本で最初の国営公園。丘の森と花畑が広がる',
    welcome: 'ようこそ、国営武蔵丘陵森林公園へ！',
    item: { id: 'saitama-021-omiyage', name: 'どんぐりリュック' },
    alt: '芝生の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。巾着田の高麗川と、あいあい橋、遠くの日和田山
    id: 'saitama-022', kind: 'dot', no: '011-22', name: '巾着田', pref: '埼玉県', city: '日高市',
    lat: 35.881444, lng: 139.310389, radius: 400, categories: ['自然・絶景'],
    scene: 'kinchakuda', times: ['day', 'morning', 'evening', 'night'],
    blurb: '川が巾着の形に曲がった平地。秋は曼珠沙華の群生',
    welcome: 'ようこそ、巾着田へ！',
    item: { id: 'saitama-022-omiyage', name: '曼珠沙華のかんざし' },
    alt: '高麗川ぞいの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。高麗神社の拝殿と、両わきの将軍標
    id: 'saitama-023', kind: 'dot', no: '011-23', name: '高麗神社', pref: '埼玉県', city: '日高市',
    lat: 35.898583, lng: 139.322806, radius: 200, categories: ['神社・寺'],
    scene: 'koma', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高句麗から来た人びとをまつる神社。出世明神',
    welcome: 'ようこそ、高麗神社へ！',
    item: { id: 'saitama-023-omiyage', name: '将軍標の杖' },
    alt: '鳥居の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。所沢航空記念公園の芝生と、展示の古い輸送機、管制塔
    id: 'saitama-024', kind: 'dot', no: '011-24', name: '所沢航空記念公園', pref: '埼玉県', city: '所沢市',
    lat: 35.798056, lng: 139.474167, radius: 500, categories: ['自然・絶景', 'テーマパーク・施設'],
    scene: 'kokuu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日本で最初の飛行場の跡の公園。航空発祥記念館がある',
    welcome: 'ようこそ、所沢航空記念公園へ！',
    item: { id: 'saitama-024-omiyage', name: '飛行士のゴーグル' },
    alt: '芝生の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。角川武蔵野ミュージアムの岩のような建物と、水盤
    id: 'saitama-025', kind: 'dot', no: '011-25', name: '所沢の出版社のミュージアム', pref: '埼玉県', city: '所沢市',
    lat: 35.797194, lng: 139.507194, radius: 300, categories: ['テーマパーク・施設'],
    scene: 'kadokawa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大きな岩のような建物の博物館。本棚に囲まれた本棚劇場',
    welcome: 'ようこそ、所沢の出版社のミュージアムへ！',
    item: { id: 'saitama-025-omiyage', name: '岩の表紙の大きな本' },
    alt: '水盤のまえの広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。東武動物公園の大観覧車と遊園地、手前の池
    id: 'saitama-026', kind: 'dot', no: '011-26', name: '宮代の動物公園', pref: '埼玉県', city: '宮代町',
    lat: 36.020083, lng: 139.719722, radius: 600, categories: ['テーマパーク・施設'],
    scene: 'tobuzoo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '動物園と遊園地がいっしょになった施設',
    welcome: 'ようこそ、宮代の動物公園へ！',
    item: { id: 'saitama-026-omiyage', name: '白いトラのぬいぐるみ' },
    alt: '池のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。権現堂桜堤の、長くつづく桜並木
    id: 'saitama-027', kind: 'dot', no: '011-27', name: '権現堂桜堤', pref: '埼玉県', city: '幸手市',
    lat: 36.090417, lng: 139.725556, radius: 500, categories: ['自然・絶景'],
    scene: 'gongendo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '約1kmの桜並木と菜の花。秋は曼珠沙華',
    welcome: 'ようこそ、権現堂桜堤へ！',
    item: { id: 'saitama-027-omiyage', name: '菜の花と桜のブーケ' },
    alt: '堤の下の芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。西武園ゆうえんちの昭和の町なみと観覧車
    id: 'saitama-028', kind: 'dot', no: '011-28', name: '所沢の昭和の遊園地', pref: '埼玉県', city: '所沢市',
    lat: 35.768306, lng: 139.442194, radius: 500, categories: ['テーマパーク・施設'],
    scene: 'seibuen', times: ['day', 'morning', 'evening', 'night'],
    blurb: '昭和の商店街の街並みを再現した遊園地',
    welcome: 'ようこそ、所沢の昭和の遊園地へ！',
    item: { id: 'saitama-028-omiyage', name: '昭和のラムネびん' },
    alt: '昭和の商店街の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。草加松原の松並木と、綾瀬川にかかる矢立橋
    id: 'saitama-029', kind: 'dot', no: '011-29', name: '草加松原', pref: '埼玉県', city: '草加市',
    lat: 35.841028, lng: 139.805278, radius: 500, categories: ['街並み・港', '自然・絶景'],
    scene: 'sokamatsubara', times: ['day', 'morning', 'evening', 'night'],
    blurb: '旧日光街道の松並木。太鼓橋の矢立橋',
    welcome: 'ようこそ、草加松原へ！',
    item: { id: 'saitama-029-omiyage', name: '手焼きせんべい' },
    alt: '松並木の遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。妻沼聖天山（歓喜院）の聖天堂。極彩色の彫刻
    id: 'saitama-030', kind: 'dot', no: '011-30', name: '妻沼聖天山（歓喜院）', pref: '埼玉県', city: '熊谷市',
    lat: 36.228194, lng: 139.374722, radius: 300, categories: ['神社・寺'],
    scene: 'menuma', times: ['day', 'morning', 'evening', 'night'],
    blurb: '国宝の本殿。極彩色の彫刻がびっしりとほどこされている',
    welcome: 'ようこそ、妻沼聖天山（歓喜院）へ！',
    item: { id: 'saitama-030-omiyage', name: '極彩色の彫刻ブローチ' },
    alt: '聖天堂の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。牛島の藤の大きな藤棚と古い幹、池
    id: 'saitama-031', kind: 'dot', no: '011-31', name: '牛島の藤', pref: '埼玉県', city: '春日部市',
    lat: 35.985, lng: 139.773194, radius: 200, categories: ['自然・絶景'],
    scene: 'ushijima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '樹齢1200年といわれる特別天然記念物の藤。4月中旬から5月上旬に咲く',
    welcome: 'ようこそ、牛島の藤へ！',
    item: { id: 'saitama-031-omiyage', name: '藤の花のかんざし' },
    alt: '藤棚の前の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。あしがくぼの沢と斜面、斜面の下を通る西武秩父線
    id: 'saitama-032', kind: 'dot', no: '011-32', name: 'あしがくぼの氷柱', pref: '埼玉県', city: '横瀬町',
    lat: 35.9768, lng: 139.131, radius: 400, categories: ['自然・絶景'],
    scene: 'ashigakubo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '沢の斜面に水をまいて作る大きな氷柱。1月から2月、夜はライトアップ',
    welcome: 'ようこそ、あしがくぼの氷柱へ！',
    item: { id: 'saitama-032-omiyage', name: '氷柱のティアラ' },
    alt: '沢ぞいの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。美の山公園の山の上から見下ろす秩父の盆地と武甲山
    id: 'saitama-033', kind: 'dot', no: '011-33', name: '美の山公園', pref: '埼玉県', city: '皆野町',
    lat: 36.057389, lng: 139.112972, radius: 500, categories: ['自然・絶景'],
    scene: 'minoyama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '秩父の盆地を見下ろす山の上の公園。春の桜・夏のあじさい・秋の雲海',
    welcome: 'ようこそ、美の山公園へ！',
    item: { id: 'saitama-033-omiyage', name: 'あじさいの日傘' },
    alt: '山の上の芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。宮沢湖のほとりの北欧風の木の家と、白樺の森
    id: 'saitama-034', kind: 'dot', no: '011-34', name: '飯能の北欧の森のテーマパーク', pref: '埼玉県', city: '飯能市',
    lat: 35.8725, lng: 139.329333, radius: 500, categories: ['テーマパーク・施設'],
    scene: 'hokuou', times: ['day', 'morning', 'evening', 'night'],
    blurb: '宮沢湖のほとりの、北欧の森と童話の世界の公園',
    welcome: 'ようこそ、飯能の北欧の森のテーマパークへ！',
    item: { id: 'saitama-034-omiyage', name: '白樺のかご' },
    alt: '湖ぞいの木道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。渋沢栄一の生家「中の家」の大きな養蚕農家の主屋
    id: 'saitama-035', kind: 'dot', no: '011-35', name: '渋沢栄一の生家「中の家」', pref: '埼玉県', city: '深谷市',
    lat: 36.2349, lng: 139.2614, radius: 300, categories: ['城・史跡'],
    scene: 'shibusawa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '新しい一万円札の人、渋沢栄一の生家。大きな養蚕農家の主屋',
    welcome: 'ようこそ、渋沢栄一の生家「中の家」へ！',
    item: { id: 'saitama-035-omiyage', name: '深谷ねぎの手さげ' },
    alt: '前庭の玉砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。嵐山渓谷の槻川と岩畳、両岸の木々
    id: 'saitama-036', kind: 'dot', no: '011-36', name: '嵐山渓谷', pref: '埼玉県', city: '嵐山町',
    lat: 36.0469, lng: 139.302, radius: 500, categories: ['自然・絶景'],
    scene: 'ranzan', times: ['day', 'morning', 'evening', 'night'],
    blurb: '槻川の渓谷。岩畳と清流、秋の紅葉',
    welcome: 'ようこそ、嵐山渓谷へ！',
    item: { id: 'saitama-036-omiyage', name: 'もみじの髪かざり' },
    alt: '川ぞいの岩畳に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。中津峡の深い谷と崖、中津川の流れ
    id: 'saitama-037', kind: 'dot', no: '011-37', name: '中津峡', pref: '埼玉県', city: '秩父市',
    lat: 35.9981, lng: 138.8262, radius: 800, categories: ['自然・絶景'],
    scene: 'nakatsu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '中津川がきざんだ山奥の深い渓谷。秋の紅葉',
    welcome: 'ようこそ、中津峡へ！',
    item: { id: 'saitama-037-omiyage', name: '紅葉のケープ' },
    alt: '川べりの大きな岩に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。鴻巣の荒川の河川敷に広がる畑と、遠くの長い橋
    id: 'saitama-038', kind: 'dot', no: '011-38', name: '鴻巣のポピー畑（馬室）', pref: '埼玉県', city: '鴻巣市',
    lat: 36.0573, lng: 139.496, radius: 600, categories: ['自然・絶景'],
    scene: 'konosu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '荒川の河川敷に広がる日本一広いポピー畑。5月中旬から下旬。秋はコスモス',
    welcome: 'ようこそ、鴻巣のポピー畑（馬室）へ！',
    item: { id: 'saitama-038-omiyage', name: 'ポピーの花かんむり' },
    alt: '畑のふちの草の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。狭山湖（山口貯水池）と、ドーム屋根の取水塔
    id: 'saitama-039', kind: 'dot', no: '011-39', name: '狭山湖', pref: '埼玉県', city: '所沢市',
    lat: 35.777778, lng: 139.415278, radius: 600, categories: ['自然・絶景'],
    scene: 'sayamako', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山口貯水池。湖ごしに富士山が見える',
    welcome: 'ようこそ、狭山湖へ！',
    item: { id: 'saitama-039-omiyage', name: '取水塔のポシェット' },
    alt: '堤の上の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。さいたま新都心の大きなアリーナと、けやきの広場
    id: 'saitama-040', kind: 'dot', no: '011-40', name: 'さいたま新都心の大きなアリーナ', pref: '埼玉県', city: 'さいたま市中央区',
    lat: 35.894889, lng: 139.630722, radius: 400, categories: ['テーマパーク・施設'],
    scene: 'arena', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ライブやスポーツで全国から人が集まる大きなアリーナ',
    welcome: 'ようこそ、さいたま新都心の大きなアリーナへ！',
    item: { id: 'saitama-040-omiyage', name: 'ペンライト' },
    alt: 'けやきの広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。所沢の山の中の屋根つき球場
    id: 'saitama-041', kind: 'dot', no: '011-41', name: '所沢の屋根つき球場', pref: '埼玉県', city: '所沢市',
    lat: 35.7685, lng: 139.4205, radius: 400, categories: ['テーマパーク・施設'],
    scene: 'dome', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山の中の、屋根をかぶせた野球場。野球とライブで人が集まる',
    welcome: 'ようこそ、所沢の屋根つき球場へ！',
    item: { id: 'saitama-041-omiyage', name: '応援のメガホン' },
    alt: '球場の外の歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。成田山新勝寺の大本堂と三重塔、香炉
    id: 'chiba-001', kind: 'dot', no: '012-01', name: '成田山新勝寺', pref: '千葉県', city: '成田市',
    lat: 35.78608, lng: 140.31831, radius: 400, categories: ['神社・寺', '街並み・港'],
    scene: 'naritasan', times: ['day', 'morning', 'evening', 'night'],
    blurb: '成田のお不動さま。参道にうなぎの店が並ぶ',
    welcome: 'ようこそ、成田山新勝寺へ！',
    item: { id: 'chiba-001-omiyage', name: 'うなぎのかば焼き串' },
    alt: '大本堂の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。犬吠埼の白い灯台と、太平洋の荒波
    id: 'chiba-003', kind: 'dot', no: '012-03', name: '犬吠埼灯台', pref: '千葉県', city: '銚子市',
    lat: 35.707778, lng: 140.868611, radius: 300, categories: ['自然・絶景'],
    scene: 'inubo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '太平洋に突き出た岬の白い灯台。初日の出の名所',
    welcome: 'ようこそ、犬吠埼灯台へ！',
    item: { id: 'chiba-003-omiyage', name: '灯台のステッキ' },
    alt: '岬の下の岩場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。佐原の小野川と柳、古い商家の町並み、じゃあじゃあ橋
    id: 'chiba-004', kind: 'dot', no: '012-04', name: '佐原の町並み', pref: '千葉県', city: '香取市',
    lat: 35.888556, lng: 140.498808, radius: 300, categories: ['街並み・港', '城・史跡'],
    scene: 'sawara', times: ['day', 'morning', 'evening', 'night'],
    blurb: '小野川ぞいに古い商家が並ぶ水郷の町',
    welcome: 'ようこそ、佐原の町並みへ！',
    item: { id: 'chiba-004-omiyage', name: '伊能忠敬の地図' },
    alt: '小野川ぞいの石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。養老渓谷の粟又の滝。広い岩をすべり落ちる滝
    id: 'chiba-005', kind: 'dot', no: '012-05', name: '養老渓谷（粟又の滝）', pref: '千葉県', city: '大多喜町',
    lat: 35.219806, lng: 140.18225, radius: 400, categories: ['自然・絶景', '温泉'],
    scene: 'awamata', times: ['day', 'morning', 'evening', 'night'],
    blurb: '房総の渓谷。紅葉と、ゆるやかに流れる粟又の滝',
    welcome: 'ようこそ、養老渓谷（粟又の滝）へ！',
    item: { id: 'chiba-005-omiyage', name: 'もみじのケープ' },
    alt: '滝つぼのそばの岩に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。香取神宮の黒うるしの拝殿と、杉の森
    id: 'chiba-006', kind: 'dot', no: '012-06', name: '香取神宮', pref: '千葉県', city: '香取市',
    lat: 35.88621, lng: 140.52852, radius: 400, categories: ['神社・寺'],
    scene: 'katori', times: ['day', 'morning', 'evening', 'night'],
    blurb: '下総国一宮。黒うるしの本殿と杉の森',
    welcome: 'ようこそ、香取神宮へ！',
    item: { id: 'chiba-006-omiyage', name: '黒うるしの髪どめ' },
    alt: '拝殿の前の玉砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。海の前の水族館の、シャチのプールと太平洋
    id: 'chiba-007', kind: 'dot', no: '012-07', name: '鴨川の海の水族館', pref: '千葉県', city: '鴨川市',
    lat: 35.11614, lng: 140.12058, radius: 300, categories: ['テーマパーク・施設'],
    scene: 'kamogawasw', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'シャチのパフォーマンスで知られる海辺の水族館',
    welcome: 'ようこそ、鴨川の海の水族館へ！',
    item: { id: 'chiba-007-omiyage', name: 'シャチのうきわ' },
    alt: 'プールのそばの通路に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大山千枚田の、山の斜面にかさなる棚田
    id: 'chiba-008', kind: 'dot', no: '012-08', name: '大山千枚田', pref: '千葉県', city: '鴨川市',
    lat: 35.12972, lng: 139.97417, radius: 400, categories: ['自然・絶景'],
    scene: 'senmaida', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山の斜面に小さな田がつらなる棚田',
    welcome: 'ようこそ、大山千枚田へ！',
    item: { id: 'chiba-008-omiyage', name: '稲穂の束' },
    alt: '棚田の上の土の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。山の上の牧場の、広い牧草地と赤い屋根の小屋、遠くの東京湾
    id: 'chiba-010', kind: 'dot', no: '012-10', name: '富津の山の牧場', pref: '千葉県', city: '富津市',
    lat: 35.24603, lng: 139.93483, radius: 700, categories: ['テーマパーク・施設', '自然・絶景'],
    scene: 'motherfarm', times: ['day', 'morning', 'evening', 'night'],
    blurb: '鹿野山の大きな牧場。季節の花畑と動物とのふれあい',
    welcome: 'ようこそ、富津の山の牧場へ！',
    item: { id: 'chiba-010-omiyage', name: 'ひつじの耳あて' },
    alt: '牧草地の前の草の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。富津岬の、五葉松の形の白い展望塔と、東京湾
    id: 'chiba-011', kind: 'dot', no: '012-11', name: '富津岬（展望塔）', pref: '千葉県', city: '富津市',
    lat: 35.3127, lng: 139.787, radius: 300, categories: ['自然・絶景'],
    scene: 'futtsu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '東京湾に突き出た岬。五葉松の形の展望塔から富士山が見える',
    welcome: 'ようこそ、富津岬（展望塔）へ！',
    item: { id: 'chiba-011-omiyage', name: '五葉松の扇' },
    alt: '岬の砂浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。ドイツ風の村の、木組みの家と教会の塔、観覧車、花だん
    id: 'chiba-012', kind: 'dot', no: '012-12', name: '袖ケ浦のドイツ風の村', pref: '千葉県', city: '袖ケ浦市',
    lat: 35.40556, lng: 140.05944, radius: 700, categories: ['テーマパーク・施設', '夜景'],
    scene: 'germanvil', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ドイツの田舎を思わせる公園。冬は大きなイルミネーション',
    welcome: 'ようこそ、袖ケ浦のドイツ風の村へ！',
    item: { id: 'chiba-012-omiyage', name: 'ドイツの羽つき帽' },
    alt: '芝生の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。東京湾のまん中の海ほたるから見る、海へのびるアクアラインの橋
    id: 'chiba-013', kind: 'dot', no: '012-13', name: '海ほたる', pref: '千葉県', city: '木更津市',
    lat: 35.46444, lng: 139.87444, radius: 300, categories: ['夜景', '街並み・港'],
    scene: 'umihotaru', times: ['day', 'morning', 'evening', 'night'],
    blurb: '東京湾アクアラインの海の上のパーキングエリア。海と夕日の見晴らし',
    welcome: 'ようこそ、海ほたるへ！',
    item: { id: 'chiba-013-omiyage', name: '海ほたるの光るポーチ' },
    alt: '海の上の展望デッキに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。九十九里浜の、まっすぐにつづく砂浜と太平洋の波
    id: 'chiba-014', kind: 'dot', no: '012-14', name: '九十九里浜（片貝海岸）', pref: '千葉県', city: '九十九里町',
    lat: 35.529, lng: 140.452, radius: 500, categories: ['自然・絶景'],
    scene: 'kujukuri', times: ['day', 'morning', 'evening', 'night'],
    blurb: '約66km続く砂浜の中ほどの海岸。海からの日の出',
    welcome: 'ようこそ、九十九里浜（片貝海岸）へ！',
    item: { id: 'chiba-014-omiyage', name: 'サーフボード' },
    alt: 'どこまでもつづく砂浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。濃溝の滝の、亀岩の洞くつと、水面に映るハートの形の光
    id: 'chiba-015', kind: 'dot', no: '012-15', name: '濃溝の滝（亀岩の洞窟）', pref: '千葉県', city: '君津市',
    lat: 35.18539, lng: 140.06008, radius: 250, categories: ['自然・絶景'],
    scene: 'nomizo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '洞窟にさしこむ朝の光が水に映り、ハートの形に見える',
    welcome: 'ようこそ、濃溝の滝（亀岩の洞窟）へ！',
    item: { id: 'chiba-015-omiyage', name: 'ハートの光のブローチ' },
    alt: '洞くつの前の岩に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。城山の上の館山城と、館山湾
    id: 'chiba-016', kind: 'dot', no: '012-16', name: '館山城（城山公園）', pref: '千葉県', city: '館山市',
    lat: 34.98156, lng: 139.85531, radius: 400, categories: ['城・史跡', '自然・絶景'],
    scene: 'tateyamajo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '城山の上に建てられた天守。南総里見八犬伝の博物館',
    welcome: 'ようこそ、館山城（城山公園）へ！',
    item: { id: 'chiba-016-omiyage', name: '八犬伝の珠の首かざり' },
    alt: '城山の上の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。房総半島の南のはしの野島埼灯台と、岩の岬
    id: 'chiba-017', kind: 'dot', no: '012-17', name: '野島埼灯台', pref: '千葉県', city: '南房総市',
    lat: 34.90167, lng: 139.88833, radius: 300, categories: ['自然・絶景'],
    scene: 'nojima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '房総半島の南のはしに立つ白い灯台。上に登れる',
    welcome: 'ようこそ、野島埼灯台へ！',
    item: { id: 'chiba-017-omiyage', name: '海女の磯手ぬぐい' },
    alt: '岬の遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。勝浦朝市の、パラソルの下に魚や野菜の店がならぶ通り
    id: 'chiba-018', kind: 'dot', no: '012-18', name: '勝浦朝市', pref: '千葉県', city: '勝浦市',
    lat: 35.14847, lng: 140.31472, radius: 300, categories: ['食・市場', '街並み・港'],
    scene: 'katsuura', times: ['day', 'morning', 'evening', 'night'],
    blurb: '400年以上続くといわれる朝市。魚や野菜の店が道に並ぶ',
    welcome: 'ようこそ、勝浦朝市へ！',
    item: { id: 'chiba-018-omiyage', name: '朝市の竹かご' },
    alt: '朝市の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。保田漁港の、漁船と港の食堂、うしろの鋸山
    id: 'chiba-019', kind: 'dot', no: '012-19', name: '保田漁港（ばんや）', pref: '千葉県', city: '鋸南町',
    lat: 35.1322, lng: 139.83893, radius: 250, categories: ['食・市場', '街並み・港'],
    scene: 'hota', times: ['day', 'morning', 'evening', 'night'],
    blurb: '漁協の大きな食堂「ばんや」がある漁港',
    welcome: 'ようこそ、保田漁港（ばんや）へ！',
    item: { id: 'chiba-019-omiyage', name: '大漁旗' },
    alt: '岸壁に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。城山の上の大多喜城と、その下を通る黄色いローカル線
    id: 'chiba-020', kind: 'dot', no: '012-20', name: '大多喜城', pref: '千葉県', city: '大多喜町',
    lat: 35.2859, lng: 140.239, radius: 300, categories: ['城・史跡'],
    scene: 'otaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '本多忠勝ゆかりの城の跡。天守の形の博物館が立つ',
    welcome: 'ようこそ、大多喜城へ！',
    item: { id: 'chiba-020-omiyage', name: '鹿の角のかぶと' },
    alt: '線路の手前の草はらに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。屏風ケ浦の、海にそそり立つ白い崖
    id: 'chiba-021', kind: 'dot', no: '012-21', name: '屏風ケ浦', pref: '千葉県', city: '銚子市',
    lat: 35.70767, lng: 140.79164, radius: 500, categories: ['自然・絶景'],
    scene: 'byobu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高さ40〜50mのがけが約10km続く海岸',
    welcome: 'ようこそ、屏風ケ浦へ！',
    item: { id: 'chiba-021-omiyage', name: '地層のしまスカーフ' },
    alt: '海ぞいの遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。銚子漁港の、ならんだ漁船と大きな市場の屋根
    id: 'chiba-022', kind: 'dot', no: '012-22', name: '銚子漁港（ウオッセ21）', pref: '千葉県', city: '銚子市',
    lat: 35.73778, lng: 140.83639, radius: 300, categories: ['食・市場', '街並み・港'],
    scene: 'choshiko', times: ['day', 'morning', 'evening', 'night'],
    blurb: '水揚げの多い漁港。そばの市場で海産物と食事',
    welcome: 'ようこそ、銚子漁港（ウオッセ21）へ！',
    item: { id: 'chiba-022-omiyage', name: 'いわしの群れのマフラー' },
    alt: '港の岸壁に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。空港の展望デッキから見る、滑走路と旅客機
    id: 'chiba-023', kind: 'dot', no: '012-23', name: '成田空港（展望デッキ）', pref: '千葉県', city: '成田市',
    lat: 35.7649, lng: 140.38845, radius: 400, categories: ['テーマパーク・施設'],
    scene: 'naritaair', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ターミナルの展望デッキから飛行機の離着陸を見られる',
    welcome: 'ようこそ、成田空港（展望デッキ）へ！',
    item: { id: 'chiba-023-omiyage', name: 'パイロット帽' },
    alt: '展望デッキに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。房総のむらの、江戸のころの商家がならぶ町並み
    id: 'chiba-024', kind: 'dot', no: '012-24', name: '房総のむら', pref: '千葉県', city: '栄町',
    lat: 35.82286, lng: 140.27317, radius: 500, categories: ['城・史跡', 'テーマパーク・施設'],
    scene: 'bosonomura', times: ['day', 'morning', 'evening', 'night'],
    blurb: '江戸時代の商家や農家を再現した、体験のできる博物館',
    welcome: 'ようこそ、房総のむらへ！',
    item: { id: 'chiba-024-omiyage', name: '江戸のそろばん' },
    alt: '商家の町並みの土の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。佐倉城あとの空堀の土手と、歴史の博物館
    id: 'chiba-025', kind: 'dot', no: '012-25', name: '国立歴史民俗博物館（佐倉城址）', pref: '千葉県', city: '佐倉市',
    lat: 35.7245, lng: 140.21908, radius: 400, categories: ['テーマパーク・施設', '城・史跡'],
    scene: 'rekimin', times: ['day', 'morning', 'evening', 'night'],
    blurb: '佐倉城の跡に立つ、日本の歴史の博物館',
    welcome: 'ようこそ、国立歴史民俗博物館（佐倉城址）へ！',
    item: { id: 'chiba-025-omiyage', name: '和とじの歴史帳' },
    alt: '佐倉城あとの芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。印旛沼のほとりの、オランダ風の風車と畑
    id: 'chiba-026', kind: 'dot', no: '012-26', name: '佐倉ふるさと広場（風車）', pref: '千葉県', city: '佐倉市',
    lat: 35.74083, lng: 140.20194, radius: 400, categories: ['自然・絶景'],
    scene: 'sakurafusha', times: ['day', 'morning', 'evening', 'night'],
    blurb: '印旛沼のほとりのオランダ風車と花畑',
    welcome: 'ようこそ、佐倉ふるさと広場（風車）へ！',
    item: { id: 'chiba-026-omiyage', name: 'オランダ風車のかざぐるま' },
    alt: '芝生の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。千葉ポートタワーと、千葉港
    id: 'chiba-027', kind: 'dot', no: '012-27', name: '千葉ポートタワー', pref: '千葉県', city: '千葉市中央区',
    lat: 35.60017, lng: 140.09806, radius: 250, categories: ['夜景', '街並み・港'],
    scene: 'chibaport', times: ['day', 'morning', 'evening', 'night'],
    blurb: '千葉港の海辺に立つ高さ125mのガラスのタワー',
    welcome: 'ようこそ、千葉ポートタワーへ！',
    item: { id: 'chiba-027-omiyage', name: 'ガラスの塔の髪どめ' },
    alt: '海ぞいの芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。デンマーク風の公園の、大きな風車とかやぶき屋根の家、池
    id: 'chiba-029', kind: 'dot', no: '012-29', name: 'ふなばしアンデルセン公園', pref: '千葉県', city: '船橋市',
    lat: 35.75999, lng: 140.06294, radius: 600, categories: ['テーマパーク・施設', '自然・絶景'],
    scene: 'andersen', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'デンマークの風車や花畑がある大きな公園',
    welcome: 'ようこそ、ふなばしアンデルセン公園へ！',
    item: { id: 'chiba-029-omiyage', name: '童話の絵本' },
    alt: '池のそばの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。中山法華経寺の朱ぬりの門と、五重塔
    id: 'chiba-030', kind: 'dot', no: '012-30', name: '中山法華経寺', pref: '千葉県', city: '市川市',
    lat: 35.72083, lng: 139.94917, radius: 300, categories: ['神社・寺'],
    scene: 'hokekyoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日蓮宗の大本山。五重塔と大きな山門',
    welcome: 'ようこそ、中山法華経寺へ！',
    item: { id: 'chiba-030-omiyage', name: '赤門のがま口' },
    alt: '参道の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。鋸山の地獄のぞき。切り立った岩がけの先につき出た岩場と、眼下の東京湾
    id: 'chiba-002', kind: 'dot', no: '012-02', name: '鋸山（日本寺）', pref: '千葉県', city: '鋸南町',
    lat: 35.156408, lng: 139.832111, radius: 500, categories: ['自然・絶景', '神社・寺'],
    scene: 'nokogiri', times: ['day', 'morning', 'evening', 'night'],
    blurb: '切り立った岩山。「地獄のぞき」と大仏がある',
    welcome: 'ようこそ、鋸山（日本寺）へ！',
    item: { id: 'chiba-002-omiyage', name: '地獄のぞきのペンダント' },
    alt: '山の上の岩の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。江川海岸の、浅い海にどこまでもならぶ電柱
    id: 'chiba-032', kind: 'dot', no: '012-32', name: '江川海岸', pref: '千葉県', city: '木更津市',
    lat: 35.40344, lng: 139.90194, radius: 400, categories: ['自然・絶景'],
    scene: 'egawa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '遠浅の海に電柱がならぶ。夕日が水面に映り「千葉のウユニ塩湖」とも呼ばれる',
    welcome: 'ようこそ、江川海岸へ！',
    item: { id: 'chiba-032-omiyage', name: '海の電柱のペンダント' },
    alt: '浅い海のふちに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。原岡海岸の、海へのびる木の桟橋と街灯
    id: 'chiba-033', kind: 'dot', no: '012-33', name: '原岡桟橋', pref: '千葉県', city: '南房総市',
    lat: 35.04417, lng: 139.83139, radius: 300, categories: ['自然・絶景', '街並み・港'],
    scene: 'haraoka', times: ['day', 'morning', 'evening', 'night'],
    blurb: '木の桟橋に街灯がならぶ。むこうに富士山、夕日の名所',
    welcome: 'ようこそ、原岡桟橋へ！',
    item: { id: 'chiba-033-omiyage', name: '桟橋の街灯ランタン' },
    alt: '砂浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。犬吠駅の白い駅舎と、小さな電車の線路
    id: 'chiba-035', kind: 'dot', no: '012-35', name: '犬吠駅と小さな電車', pref: '千葉県', city: '銚子市',
    lat: 35.70628, lng: 140.86106, radius: 300, categories: ['街並み・港'],
    scene: 'choden', times: ['day', 'morning', 'evening', 'night'],
    blurb: '銚子の海辺を走る小さなローカル線の、白いポルトガル風の駅',
    welcome: 'ようこそ、犬吠駅と小さな電車へ！',
    item: { id: 'chiba-035-omiyage', name: 'レトロな切符いれ' },
    alt: '駅前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。亀山湖の、山にかこまれた湖と赤いつり橋
    id: 'chiba-036', kind: 'dot', no: '012-36', name: '亀山湖', pref: '千葉県', city: '君津市',
    lat: 35.23, lng: 140.0856, radius: 600, categories: ['自然・絶景'],
    scene: 'kameyama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山あいのダム湖。11月下旬から12月はじめに、湖をかこむ山が紅葉する',
    welcome: 'ようこそ、亀山湖へ！',
    item: { id: 'chiba-036-omiyage', name: '紅葉のカヌーのパドル' },
    alt: '湖の桟橋に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。鯛の浦の、岩にかこまれた澄んだ入り江と、水の中の鯛の群れ
    id: 'chiba-039', kind: 'dot', no: '012-39', name: '鯛の浦', pref: '千葉県', city: '鴨川市',
    lat: 35.11833, lng: 140.19111, radius: 300, categories: ['自然・絶景'],
    scene: 'tainoura', times: ['day', 'morning', 'evening', 'night'],
    blurb: '遊覧船の上から、海に群れる鯛を見る。特別天然記念物',
    welcome: 'ようこそ、鯛の浦へ！',
    item: { id: 'chiba-039-omiyage', name: '遊覧船の船長帽' },
    alt: '入り江の岸に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大福寺の崖観音。岩がけにはりつくように建つ朱ぬりのお堂
    id: 'chiba-038', kind: 'dot', no: '012-38', name: '大福寺の崖観音', pref: '千葉県', city: '館山市',
    lat: 35.0005, lng: 139.8233, radius: 300, categories: ['神社・寺'],
    scene: 'gakekannon', times: ['day', 'morning', 'evening', 'night'],
    blurb: '岩の崖にはりつくように建つ朱色の観音堂。館山の海を見下ろす',
    welcome: 'ようこそ、大福寺の崖観音へ！',
    item: { id: 'chiba-038-omiyage', name: '崖のお堂の朱の扇' },
    alt: '石段の下に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。水郷のあやめパークの、花しょうぶの田と水路、太鼓橋
    id: 'chiba-040', kind: 'dot', no: '012-40', name: '水郷佐原あやめパーク', pref: '千葉県', city: '香取市',
    lat: 35.92802, lng: 140.52431, radius: 400, categories: ['自然・絶景'],
    scene: 'ayame', times: ['day', 'morning', 'evening', 'night'],
    blurb: '400品種のあやめと花しょうぶ。6月はさっぱ舟で池をめぐる',
    welcome: 'ようこそ、水郷佐原あやめパークへ！',
    item: { id: 'chiba-040-omiyage', name: '花しょうぶのかんざし' },
    alt: '水路ぞいの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。飯給駅の、田んぼの中の小さな駅とローカル線
    id: 'chiba-041', kind: 'dot', no: '012-41', name: '飯給駅（菜の花の駅）', pref: '千葉県', city: '市原市',
    lat: 35.32064, lng: 140.14222, radius: 300, categories: ['自然・絶景'],
    scene: 'kominato', times: ['day', 'morning', 'evening', 'night'],
    blurb: '春は菜の花と桜にかこまれる、田んぼの中の小さな駅',
    welcome: 'ようこそ、飯給駅（菜の花の駅）へ！',
    item: { id: 'chiba-041-omiyage', name: '菜の花の髪かざり' },
    alt: '田んぼのあぜ道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。いなげの浜の白い砂浜と、海へのびる桟橋
    id: 'chiba-028', kind: 'dot', no: '012-28', name: '稲毛海浜公園（いなげの浜）', pref: '千葉県', city: '千葉市美浜区',
    lat: 35.61806, lng: 140.06472, radius: 600, categories: ['自然・絶景'],
    scene: 'inage', times: ['day', 'morning', 'evening', 'night'],
    blurb: '人工の白い砂浜がある海辺の公園。夕日と富士山',
    welcome: 'ようこそ、稲毛海浜公園（いなげの浜）へ！',
    item: { id: 'chiba-028-omiyage', name: '白い貝がらの首かざり' },
    alt: '白い砂浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。誕生寺の大きな仁王門と、門の奥の本堂
    id: 'chiba-009', kind: 'dot', no: '012-09', name: '誕生寺', pref: '千葉県', city: '鴨川市',
    lat: 35.11817, lng: 140.1988, radius: 300, categories: ['神社・寺'],
    scene: 'tanjoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日蓮の生まれた地に建つ寺。大きな仁王門',
    welcome: 'ようこそ、誕生寺へ！',
    item: { id: 'chiba-009-omiyage', name: '鯛のぬいぐるみ' },
    alt: '仁王門の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。浦安の夢の国。海ぞいのお城と火山、宙を走るモノレール
    id: 'chiba-031', kind: 'dot', no: '012-31', name: '浦安の夢の国', pref: '千葉県', city: '浦安市',
    lat: 35.6305, lng: 139.8822, radius: 800, categories: ['テーマパーク・施設'],
    scene: 'maihama', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'お城の国と海の国、2つの大きなテーマパークがならぶ夢の国',
    welcome: 'ようこそ、浦安の夢の国へ！',
    item: { id: 'chiba-031-omiyage', name: 'お城のかたちのカチューシャ' },
    alt: '入口の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。燈籠坂大師の切通し。高い岩かべにはさまれた細い道
    id: 'chiba-034', kind: 'dot', no: '012-34', name: '燈籠坂大師の切通し', pref: '千葉県', city: '富津市',
    lat: 35.2215, lng: 139.8378, radius: 300, categories: ['神社・寺', '自然・絶景'],
    scene: 'toronzaka', times: ['day', 'morning', 'evening', 'night'],
    blurb: '岩をけずった細く高い切通しの道。奥にお大師さまのお堂',
    welcome: 'ようこそ、燈籠坂大師の切通しへ！',
    item: { id: 'chiba-034-omiyage', name: '燈籠のランプ' },
    alt: '切通しの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。山の上に立つ白い東京湾観音と、東京湾
    id: 'chiba-037', kind: 'dot', no: '012-37', name: '東京湾観音', pref: '千葉県', city: '富津市',
    lat: 35.26342, lng: 139.86244, radius: 400, categories: ['神社・寺'],
    scene: 'wankannon', times: ['day', 'morning', 'evening', 'night'],
    blurb: '丘の上に立つ高さ56mの白い観音像。中を登って東京湾を見わたせる',
    welcome: 'ようこそ、東京湾観音へ！',
    item: { id: 'chiba-037-omiyage', name: '白い観音さまのお守り' },
    alt: '石段の下の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。宮崎ブーゲンビリア空港の白いターミナルと、ヤシの木
    id: 'miyazaki-026', kind: 'dot', no: '045-26', name: '宮崎ブーゲンビリア空港', pref: '宮崎県', city: '宮崎市',
    lat: 31.8772, lng: 131.4479, radius: 1500, categories: ['テーマパーク・施設'],
    scene: 'mzairport', times: ['day', 'morning', 'evening', 'night'],
    blurb: '宮崎の空の玄関。ヤシの木が並ぶ南国の空港',
    welcome: 'ようこそ、宮崎ブーゲンビリア空港へ！',
    item: { id: 'miyazaki-026-omiyage', name: '宮崎ブーゲンビリア空港のおみやげ（仮）' },
    alt: 'ターミナルの前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。道の駅から見る、深い谷にかかる白いアーチの青雲橋
    id: 'miyazaki-027', kind: 'dot', no: '045-27', name: '青雲橋（道の駅青雲橋）', pref: '宮崎県', city: '日之影町',
    lat: 32.66, lng: 131.3893, radius: 600, categories: ['自然・絶景'],
    scene: 'seiunkyo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '谷から137mの高さにかかる長さ410mのアーチ橋。たもとの道の駅からながめられる',
    welcome: 'ようこそ、青雲橋（道の駅青雲橋）へ！',
    item: { id: 'miyazaki-027-omiyage', name: '青雲橋（道の駅青雲橋）のおみやげ（仮）' },
    alt: '道の駅の展望の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Antigravity のナノバナナ3（10の層に分けた昼と、夜・雪）。モノレールが真横に走って駅ビルへ入っていく小倉駅
    id: 'fukuoka-043', kind: 'dot', no: '040-43', name: '小倉駅', pref: '福岡県', city: '北九州市小倉北区',
    lat: 33.88676, lng: 130.88218, radius: 500, categories: ['街並み・港'],
    scene: 'kokuraeki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '新幹線と在来線、モノレールが駅ビルに乗り入れる北九州の玄関',
    welcome: 'ようこそ、小倉駅へ！',
    item: { id: 'fukuoka-043-omiyage', name: '小倉駅のおみやげ（仮）' },
    alt: 'モノレールが駅ビルへ入っていく小倉駅のデッキに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。伊勢山皇大神宮の大きな白木の鳥居と石段、神明造りの社殿
    id: 'iseyama', kind: 'dot', no: '014-12', name: '伊勢山皇大神宮', pref: '神奈川県', city: '横浜市西区',
    lat: 35.450278, lng: 139.626111, radius: 150, categories: ['神社・寺'],
    scene: 'iseyama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「関東のお伊勢さま」。桜木町駅から坂を上ってすぐ',
    welcome: 'ようこそ、伊勢山皇大神宮へ！',
    item: { id: 'iseyama-omiyage', name: '千木と鰹木の髪かざり' },
    alt: '大鳥居の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。野毛山動物園の、フラミンゴの池とキリン
    id: 'nogeyama-zoo', kind: 'dot', no: '014-13', name: '野毛山動物園', pref: '神奈川県', city: '横浜市西区',
    lat: 35.446556, lng: 139.622873, radius: 200, categories: ['テーマパーク・施設', '自然・絶景'],
    scene: 'nogeyama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '入園無料の動物園。レッサーパンダ。月曜休園',
    welcome: 'ようこそ、野毛山動物園へ！',
    item: { id: 'nogeyama-zoo-omiyage', name: 'レッサーパンダのしっぽ' },
    alt: '園内の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。箱根湯本の早川と石の橋、川ぞいの温泉宿
    id: 'kanagawa-039', kind: 'dot', no: '014-18', name: '箱根湯本温泉', pref: '神奈川県', city: '箱根町',
    lat: 35.233371, lng: 139.103664, radius: 600, categories: ['温泉', '街並み・港'],
    scene: 'yumoto', times: ['day', 'morning', 'evening', 'night'],
    blurb: '箱根の玄関口の温泉街。日帰り温泉と商店街',
    welcome: 'ようこそ、箱根湯本温泉へ！',
    item: { id: 'kanagawa-039-omiyage', name: '寄木細工のポシェット' },
    alt: '早川ぞいの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。八景島の、ガラスのピラミッドの水族館とジェットコースター、海
    id: 'kanagawa-047', kind: 'dot', no: '014-19', name: '八景島の海の遊園地', pref: '神奈川県', city: '横浜市金沢区',
    lat: 35.337442, lng: 139.647333, radius: 500, categories: ['テーマパーク・施設'],
    scene: 'hakkeijima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '島まるごとの水族館と遊園地',
    welcome: 'ようこそ、八景島の海の遊園地へ！',
    item: { id: 'kanagawa-047-omiyage', name: 'シロイルカの浮き輪' },
    alt: '島の海ぞいの遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。宮ヶ瀬ダムの大きなコンクリートの壁と、観光放流
    id: 'kanagawa-053', kind: 'dot', no: '014-25', name: '宮ヶ瀬湖（宮ヶ瀬ダム）', pref: '神奈川県', city: '愛川町',
    lat: 35.540472, lng: 139.252611, radius: 500, categories: ['自然・絶景'],
    scene: 'miyagase', times: ['day', 'morning', 'evening', 'night'],
    blurb: '神奈川の水がめのダム湖。ダムの放流見学と、冬のイルミネーション',
    welcome: 'ようこそ、宮ヶ瀬湖（宮ヶ瀬ダム）へ！',
    item: { id: 'kanagawa-053-omiyage', name: 'ツリーの光の首かざり' },
    alt: 'ダムの下の公園に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。寒川神社の大きな神門と、門のむこうの御社殿
    id: 'kanagawa-056', kind: 'dot', no: '014-28', name: '寒川神社', pref: '神奈川県', city: '寒川町',
    lat: 35.37979, lng: 139.383612, radius: 300, categories: ['神社・寺'],
    scene: 'samukawa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '相模国一之宮。八方除けの神社',
    welcome: 'ようこそ、寒川神社へ！',
    item: { id: 'kanagawa-056-omiyage', name: '八方位のペンダント' },
    alt: '神門の前の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。湯河原の千歳川と木の橋、川ぞいの古い温泉宿
    id: 'kanagawa-057', kind: 'dot', no: '014-29', name: '湯河原温泉', pref: '神奈川県', city: '湯河原町',
    lat: 35.145278, lng: 139.074444, radius: 600, categories: ['温泉'],
    scene: 'yugawara', times: ['day', 'morning', 'evening', 'night'],
    blurb: '万葉集にも詠まれた温泉。「独歩の湯」など',
    welcome: 'ようこそ、湯河原温泉へ！',
    item: { id: 'kanagawa-057-omiyage', name: 'たぬきの湯おけ帽' },
    alt: '千歳川ぞいの石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。新横浜のラーメンの博物館の中の、昭和の夕暮れの町なみ
    id: 'kanagawa-058', kind: 'dot', no: '014-30', name: '新横浜のラーメンの博物館', pref: '神奈川県', city: '横浜市港北区',
    lat: 35.509874, lng: 139.614537, radius: 150, categories: ['食・市場', 'テーマパーク・施設'],
    scene: 'ramen', times: ['day', 'morning', 'evening', 'night'],
    blurb: '昭和33年の街並みを再現した館内でご当地ラーメン',
    welcome: 'ようこそ、新横浜のラーメンの博物館へ！',
    item: { id: 'kanagawa-058-omiyage', name: 'ミニラーメンのどんぶり' },
    alt: '昭和の町なみの路地に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。みなとみらいの、赤茶色の四角いカップめんの博物館と、うしろの観覧車
    id: 'kanagawa-059', kind: 'dot', no: '014-31', name: 'みなとみらいのカップめんの博物館', pref: '神奈川県', city: '横浜市中区',
    lat: 35.455475, lng: 139.638867, radius: 150, categories: ['テーマパーク・施設'],
    scene: 'cupnoodle', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'オリジナルのカップめんが作れる博物館',
    welcome: 'ようこそ、みなとみらいのカップめんの博物館へ！',
    item: { id: 'kanagawa-059-omiyage', name: '空気ぶくろのカップ麺' },
    alt: '博物館の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。港の見える丘公園から見る、横浜の港とベイブリッジ
    id: 'kanagawa-060', kind: 'dot', no: '014-32', name: '港の見える丘公園', pref: '神奈川県', city: '横浜市中区',
    lat: 35.439889, lng: 139.655, radius: 250, categories: ['夜景', '自然・絶景'],
    scene: 'minatonomieru', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山手の丘の上の公園。ベイブリッジの眺め。バラ園',
    welcome: 'ようこそ、港の見える丘公園へ！',
    item: { id: 'kanagawa-060-omiyage', name: 'バラのかご' },
    alt: '展望台の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。掃部山公園の井伊直弼の銅像と、うしろのランドマークタワー
    id: 'kanagawa-062', kind: 'dot', no: '014-33', name: '掃部山公園', pref: '神奈川県', city: '横浜市西区',
    lat: 35.453056, lng: 139.625556, radius: 150, categories: ['自然・絶景', '城・史跡'],
    scene: 'kamonyama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '井伊直弼の銅像がある小さな公園。桜',
    welcome: 'ようこそ、掃部山公園へ！',
    item: { id: 'kanagawa-062-omiyage', name: '赤い軍配' },
    alt: '銅像の前の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。横浜橋通商店街のアーケードと、ならぶ八百屋・魚屋
    id: 'kanagawa-064', kind: 'dot', no: '014-34', name: '横浜橋通商店街', pref: '神奈川県', city: '横浜市南区',
    lat: 35.436861, lng: 139.628306, radius: 200, categories: ['食・市場', '街並み・港'],
    scene: 'yokohamabashi', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'アーケードの下町商店街。総菜と食材の店',
    welcome: 'ようこそ、横浜橋通商店街へ！',
    item: { id: 'kanagawa-064-omiyage', name: '揚げたての紙袋' },
    alt: 'アーケードの入口に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。六角橋商店街の、古い店がならぶせまいアーケード
    id: 'kanagawa-065', kind: 'dot', no: '014-35', name: '六角橋商店街', pref: '神奈川県', city: '横浜市神奈川区',
    lat: 35.487788, lng: 139.626222, radius: 200, categories: ['食・市場', '街並み・港'],
    scene: 'rokkakubashi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '昭和の雰囲気の細い路地「ふれあい通り」。夏の夜は「ドッキリヤミ市場」',
    welcome: 'ようこそ、六角橋商店街へ！',
    item: { id: 'kanagawa-065-omiyage', name: '裸電球のランプ' },
    alt: 'アーケードの中のれんがの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。弘明寺の、緑の銅板の屋根の本堂と山門、石段
    id: 'kanagawa-066', kind: 'dot', no: '014-36', name: '弘明寺', pref: '神奈川県', city: '横浜市南区',
    lat: 35.424167, lng: 139.597417, radius: 200, categories: ['神社・寺', '街並み・港'],
    scene: 'gumyoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '横浜でいちばん古い寺と言われる。門前に弘明寺商店街',
    welcome: 'ようこそ、弘明寺へ！',
    item: { id: 'kanagawa-066-omiyage', name: 'なた彫りの首かざり' },
    alt: '石段の下に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。師岡熊野神社の石の鳥居と社殿
    id: 'kanagawa-067', kind: 'dot', no: '014-37', name: '師岡熊野神社', pref: '神奈川県', city: '横浜市港北区',
    lat: 35.524167, lng: 139.635556, radius: 150, categories: ['神社・寺'],
    scene: 'morooka', times: ['day', 'morning', 'evening', 'night'],
    blurb: '熊野三山の流れをくむ古い神社。サッカーの神様（八咫烏）',
    welcome: 'ようこそ、師岡熊野神社へ！',
    item: { id: 'kanagawa-067-omiyage', name: '八咫烏のボール' },
    alt: '鳥居の前の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。本牧山頂公園の丘から見る、横浜の港とベイブリッジ
    id: 'kanagawa-068', kind: 'dot', no: '014-38', name: '本牧山頂公園', pref: '神奈川県', city: '横浜市中区',
    lat: 35.425472, lng: 139.660639, radius: 400, categories: ['自然・絶景'],
    scene: 'honmoku', times: ['day', 'morning', 'evening', 'night'],
    blurb: '丘の上の広い公園。春は横浜緋桜',
    welcome: 'ようこそ、本牧山頂公園へ！',
    item: { id: 'kanagawa-068-omiyage', name: '横浜緋桜の髪どめ' },
    alt: '丘の上の芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。洪福寺松原商店街の、三角の旗がつらなる道と、ならぶ店
    id: 'kanagawa-069', kind: 'dot', no: '014-39', name: '洪福寺松原商店街', pref: '神奈川県', city: '横浜市保土ケ谷区',
    lat: 35.457528, lng: 139.605333, radius: 250, categories: ['食・市場', '街並み・港'],
    scene: 'kofukuji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「ハマのアメ横」と呼ばれる安さの商店街',
    welcome: 'ようこそ、洪福寺松原商店街へ！',
    item: { id: 'kanagawa-069-omiyage', name: '呼びこみのメガホン' },
    alt: '商店街の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。岡村天満宮の朱ぬりの社殿と朱の灯籠、牛の像
    id: 'kanagawa-071', kind: 'dot', no: '014-41', name: '岡村天満宮', pref: '神奈川県', city: '横浜市磯子区',
    lat: 35.415972, lng: 139.613139, radius: 150, categories: ['神社・寺'],
    scene: 'okamura', times: ['day', 'morning', 'evening', 'night'],
    blurb: '磯子の丘の天満宮。梅と学業成就',
    welcome: 'ようこそ、岡村天満宮へ！',
    item: { id: 'kanagawa-071-omiyage', name: 'なで牛の角カチューシャ' },
    alt: '参道の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。三ツ池公園の池と、まわりの桜の木
    id: 'kanagawa-072', kind: 'dot', no: '014-42', name: '県立三ツ池公園', pref: '神奈川県', city: '横浜市鶴見区',
    lat: 35.522889, lng: 139.660306, radius: 500, categories: ['自然・絶景'],
    scene: 'mitsuike', times: ['day', 'morning', 'evening', 'night'],
    blurb: '3つの池のある県立公園。「日本さくら名所100選」',
    welcome: 'ようこそ、県立三ツ池公園へ！',
    item: { id: 'kanagawa-072-omiyage', name: '三つ池のポシェット' },
    alt: '池のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大阪城の内堀と高い石垣、その上の天守閣
    id: 'osaka-001', kind: 'dot', no: '027-01', name: '大阪城', pref: '大阪府', city: '大阪市中央区',
    lat: 34.687222, lng: 135.525833, radius: 500, categories: ['城・史跡'],
    scene: 'osakajo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '豊臣秀吉が築いた城。いまの天守は昭和の再建',
    welcome: 'ようこそ、大阪城へ！',
    item: { id: 'osaka-001-omiyage', name: '千成びょうたんの腰かざり' },
    alt: '内堀ぞいの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。道頓堀川と戎橋、両岸にならぶ大きな看板（文字なし）
    id: 'osaka-002', kind: 'dot', no: '027-02', name: '道頓堀（戎橋）', pref: '大阪府', city: '大阪市中央区',
    lat: 34.669056, lng: 135.501361, radius: 300, categories: ['食・市場', '街並み・港', '夜景'],
    scene: 'dotonbori', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大きな看板とネオンが並ぶ川ぞいの繁華街。たこ焼きなどの店',
    welcome: 'ようこそ、道頓堀（戎橋）へ！',
    item: { id: 'osaka-002-omiyage', name: '舟皿のたこ焼き' },
    alt: '川ぞいの遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。新世界の串かつの店がならぶ通りと、そのおくの通天閣
    id: 'osaka-003', kind: 'dot', no: '027-03', name: '通天閣', pref: '大阪府', city: '大阪市浪速区',
    lat: 34.652222, lng: 135.506111, radius: 250, categories: ['夜景', '街並み・港'],
    scene: 'tsutenkaku', times: ['day', 'morning', 'evening', 'night'],
    blurb: '新世界に立つ展望塔。串かつの店が並ぶ',
    welcome: 'ようこそ、通天閣へ！',
    item: { id: 'osaka-003-omiyage', name: '串かつ' },
    alt: '新世界の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。住吉大社の、半円のように高くそった朱色の反橋と池、奥の本殿
    id: 'osaka-004', kind: 'dot', no: '027-04', name: '住吉大社', pref: '大阪府', city: '大阪市住吉区',
    lat: 34.612513, lng: 135.492934, radius: 300, categories: ['神社・寺'],
    scene: 'sumiyoshi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '全国の住吉神社の総本社。赤い反橋',
    welcome: 'ようこそ、住吉大社へ！',
    item: { id: 'osaka-004-omiyage', name: '反橋のカチューシャ' },
    alt: '池のほとりの石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。万博記念公園の太陽の塔（金色の顔・白い体・赤いすじ）
    id: 'osaka-005', kind: 'dot', no: '027-05', name: '太陽の塔（万博記念公園）', pref: '大阪府', city: '吹田市',
    lat: 34.8096, lng: 135.532, radius: 400, categories: ['テーマパーク・施設', '城・史跡'],
    scene: 'taiyonoto', times: ['day', 'morning', 'evening', 'night'],
    blurb: '1970年の大阪万博のシンボルの塔',
    welcome: 'ようこそ、太陽の塔（万博記念公園）へ！',
    item: { id: 'osaka-005-omiyage', name: '万博の記念メダル' },
    alt: '太陽の塔の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。海遊館の太平洋の大水そう（屋内）
    id: 'osaka-006', kind: 'dot', no: '027-06', name: '海遊館', pref: '大阪府', city: '大阪市港区',
    lat: 34.65447, lng: 135.42889, radius: 300, categories: ['テーマパーク・施設', '街並み・港'],
    scene: 'kaiyukan', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ジンベエザメの泳ぐ大きな水槽のある水族館。となりに大観覧車',
    welcome: 'ようこそ、海遊館へ！',
    item: { id: 'osaka-006-omiyage', name: 'ジンベエザメのリュック' },
    alt: '大水そうの前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。梅田スカイビルの、上でつながった2つの塔と空中庭園
    id: 'osaka-007', kind: 'dot', no: '027-07', name: '梅田スカイビル（空中庭園）', pref: '大阪府', city: '大阪市北区',
    lat: 34.70528, lng: 135.48972, radius: 200, categories: ['夜景', 'テーマパーク・施設'],
    scene: 'umedasky', times: ['day', 'morning', 'evening', 'night'],
    blurb: '2つのビルを上でつないだ展望台から、大阪の夜景を見る',
    welcome: 'ようこそ、梅田スカイビル（空中庭園）へ！',
    item: { id: 'osaka-007-omiyage', name: '双子ビルのヘアクリップ' },
    alt: '足もとの庭の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。天王寺の駅前から見上げる、段々のガラスのあべのハルカス
    id: 'osaka-008', kind: 'dot', no: '027-08', name: 'あべのハルカス', pref: '大阪府', city: '大阪市阿倍野区',
    lat: 34.64595, lng: 135.51427, radius: 200, categories: ['夜景', 'テーマパーク・施設'],
    scene: 'harukas', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高さ300mのビル。最上階の展望台「ハルカス300」',
    welcome: 'ようこそ、あべのハルカスへ！',
    item: { id: 'osaka-008-omiyage', name: '段々ビルのブローチ' },
    alt: '天王寺の駅前の歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。黒門市場の、魚屋と果物屋がならぶアーケード
    id: 'osaka-009', kind: 'dot', no: '027-09', name: '黒門市場', pref: '大阪府', city: '大阪市中央区',
    lat: 34.66533, lng: 135.50698, radius: 300, categories: ['食・市場'],
    scene: 'kuromon', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「大阪の台所」と呼ばれる、魚や果物の店が並ぶ屋根つきの市場',
    welcome: 'ようこそ、黒門市場へ！',
    item: { id: 'osaka-009-omiyage', name: '大トロの串' },
    alt: '市場のアーケードの中に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。四天王寺の五重塔と金堂、青銅の香炉
    id: 'osaka-010', kind: 'dot', no: '027-10', name: '四天王寺', pref: '大阪府', city: '大阪市天王寺区',
    lat: 34.6539, lng: 135.51645, radius: 400, categories: ['神社・寺'],
    scene: 'shitennoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '聖徳太子が建てたと伝わる寺。五重塔と石の鳥居',
    welcome: 'ようこそ、四天王寺へ！',
    item: { id: 'osaka-010-omiyage', name: '太子さまの笏' },
    alt: '中心伽藍の白い砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。土佐堀川ごしに見る、中之島の赤れんがの中央公会堂
    id: 'osaka-011', kind: 'dot', no: '027-11', name: '中之島（中央公会堂）', pref: '大阪府', city: '大阪市北区',
    lat: 34.69353, lng: 135.504, radius: 300, categories: ['街並み・港', '夜景'],
    scene: 'nakanoshima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '川にはさまれた中之島に立つ、赤れんがの公会堂',
    welcome: 'ようこそ、中之島（中央公会堂）へ！',
    item: { id: 'osaka-011-omiyage', name: '赤れんが洋館のバッグ' },
    alt: '川ぞいの遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大阪天満宮の朱色の表大門と、方位の干支の円盤
    id: 'osaka-012', kind: 'dot', no: '027-12', name: '大阪天満宮（天神橋筋商店街）', pref: '大阪府', city: '大阪市北区',
    lat: 34.69602, lng: 135.51262, radius: 300, categories: ['神社・寺', '食・市場'],
    scene: 'tenmangu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「天満の天神さん」。そばに約2.6km続く天神橋筋商店街',
    welcome: 'ようこそ、大阪天満宮（天神橋筋商店街）へ！',
    item: { id: 'osaka-012-omiyage', name: '天神祭の手持ち花火' },
    alt: '表大門の前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。鶴橋の高架の駅と、その下の焼肉の店と市場の入口
    id: 'osaka-013', kind: 'dot', no: '027-13', name: '鶴橋（焼肉と市場の町）', pref: '大阪府', city: '大阪市天王寺区',
    lat: 34.6653, lng: 135.53, radius: 300, categories: ['食・市場', '街並み・港'],
    scene: 'tsuruhashi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '駅の前に焼肉の店と、韓国料理・食べ物の市場の路地が広がる',
    welcome: 'ようこそ、鶴橋（焼肉と市場の町）へ！',
    item: { id: 'osaka-013-omiyage', name: 'ホットク' },
    alt: '駅の前の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。仁徳天皇陵古墳の拝所の鳥居と濠、森におおわれた大きな古墳
    id: 'osaka-014', kind: 'dot', no: '027-14', name: '仁徳天皇陵（大仙陵古墳）', pref: '大阪府', city: '堺市堺区',
    lat: 34.56392, lng: 135.4873, radius: 600, categories: ['城・史跡'],
    scene: 'nintoku', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日本でいちばん大きな前方後円墳。世界遺産',
    welcome: 'ようこそ、仁徳天皇陵（大仙陵古墳）へ！',
    item: { id: 'osaka-014-omiyage', name: '前方後円墳ポシェット' },
    alt: '拝所の前の砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。箕面大滝と滝つぼ、まわりのもみじの山
    id: 'osaka-015', kind: 'dot', no: '027-15', name: '箕面大滝', pref: '大阪府', city: '箕面市',
    lat: 34.85389, lng: 135.47194, radius: 300, categories: ['自然・絶景', '食・市場'],
    scene: 'minoo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '渓谷の道の奥の落差33mの滝。もみじの天ぷらの店が並ぶ',
    welcome: 'ようこそ、箕面大滝へ！',
    item: { id: 'osaka-015-omiyage', name: 'もみじの天ぷら' },
    alt: '滝の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。勝尾寺の朱色の本堂へのぼる石段と、ならんだ小さなだるま、池
    id: 'osaka-016', kind: 'dot', no: '027-16', name: '勝尾寺', pref: '大阪府', city: '箕面市',
    lat: 34.86585, lng: 135.49106, radius: 300, categories: ['神社・寺'],
    scene: 'katsuoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「勝ちだるま」の寺。境内のあちこちにだるまが置かれる',
    welcome: 'ようこそ、勝尾寺へ！',
    item: { id: 'osaka-016-omiyage', name: '赤いだるま' },
    alt: '山門の前の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。岸和田城の白い天守と石垣、手前の堀
    id: 'osaka-017', kind: 'dot', no: '027-17', name: '岸和田城', pref: '大阪府', city: '岸和田市',
    lat: 34.45882, lng: 135.37078, radius: 300, categories: ['城・史跡'],
    scene: 'kishiwada', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'だんじり祭の町の城。天守は昭和の再建',
    welcome: 'ようこそ、岸和田城へ！',
    item: { id: 'osaka-017-omiyage', name: 'だんじりのはちまき' },
    alt: '堀ばたの広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。さきしまコスモタワーの展望台から見る、大阪湾と港の街
    id: 'osaka-018', kind: 'dot', no: '027-18', name: 'さきしまコスモタワー展望台', pref: '大阪府', city: '大阪市住之江区',
    lat: 34.63833, lng: 135.415, radius: 200, categories: ['夜景', '街並み・港'],
    scene: 'cosmotower', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大阪湾のそばの高いビルの上の展望台。港と夕日と夜景',
    welcome: 'ようこそ、さきしまコスモタワー展望台へ！',
    item: { id: 'osaka-018-omiyage', name: '湾のパノラマめがね' },
    alt: '展望台のまどべに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。ほしだ園地の、森の谷にかかる長い赤い吊り橋
    id: 'osaka-019', kind: 'dot', no: '027-19', name: '星のブランコ（ほしだ園地）', pref: '大阪府', city: '交野市',
    lat: 34.75285, lng: 135.68532, radius: 400, categories: ['自然・絶景'],
    scene: 'hoshinoburanko', times: ['day', 'morning', 'evening', 'night'],
    blurb: '森の谷にかかる長さ約280mの人が歩く吊り橋',
    welcome: 'ようこそ、星のブランコ（ほしだ園地）へ！',
    item: { id: 'osaka-019-omiyage', name: '星のかけらステッキ' },
    alt: '吊り橋の手前の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。金剛山の山頂の広場から見る、大阪平野と山なみ
    id: 'osaka-020', kind: 'dot', no: '027-20', name: '金剛山（山頂）', pref: '大阪府', city: '千早赤阪村',
    lat: 34.40569, lng: 135.66258, radius: 500, categories: ['自然・絶景', '神社・寺'],
    scene: 'kongosan', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大阪府でいちばん高い山。山頂近くに葛木神社と転法輪寺',
    welcome: 'ようこそ、金剛山（山頂）へ！',
    item: { id: 'osaka-020-omiyage', name: 'かんじきのリュック' },
    alt: '山頂の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。観心寺の朱色の金堂と香炉、まわりの杉の森
    id: 'osaka-021', kind: 'dot', no: '027-21', name: '観心寺', pref: '大阪府', city: '河内長野市',
    lat: 34.43722, lng: 135.59833, radius: 300, categories: ['神社・寺'],
    scene: 'kanshinji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '楠木正成ゆかりの寺。国宝の金堂',
    welcome: 'ようこそ、観心寺へ！',
    item: { id: 'osaka-021-omiyage', name: '菊水の旗' },
    alt: '金堂の前の境内に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。富田林寺内町の、白かべと格子の古い町家がならぶ通り
    id: 'osaka-022', kind: 'dot', no: '027-22', name: '富田林寺内町', pref: '大阪府', city: '富田林市',
    lat: 34.50033, lng: 135.60275, radius: 400, categories: ['街並み・港'],
    scene: 'tondabayashi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '江戸時代の町家が残る、寺を中心にした古い町並み',
    welcome: 'ようこそ、富田林寺内町へ！',
    item: { id: 'osaka-022-omiyage', name: 'いぶし瓦のヘアクリップ' },
    alt: '町なみの石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。日本でいちばん古いダム式のため池、狭山池と堤の桜並木
    id: 'osaka-023', kind: 'dot', no: '027-23', name: '狭山池', pref: '大阪府', city: '大阪狭山市',
    lat: 34.50295, lng: 135.5496, radius: 500, categories: ['自然・絶景', '城・史跡'],
    scene: 'sayamaike', times: ['day', 'morning', 'evening', 'night'],
    blurb: '飛鳥時代につくられたといわれるため池。堤は桜並木',
    welcome: 'ようこそ、狭山池へ！',
    item: { id: 'osaka-023-omiyage', name: '桜堤のピクニックかご' },
    alt: '池の堤の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。造幣局の桜の通り抜けの並木と、れんがの古い建物
    id: 'osaka-024', kind: 'dot', no: '027-24', name: '造幣局（桜の通り抜け）', pref: '大阪府', city: '大阪市北区',
    lat: 34.6968, lng: 135.521, radius: 300, categories: ['テーマパーク・施設', '自然・絶景'],
    scene: 'zoheikyoku', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'お金をつくる造幣局。春は構内の桜並木を通り抜けられる',
    welcome: 'ようこそ、造幣局（桜の通り抜け）へ！',
    item: { id: 'osaka-024-omiyage', name: '桜の金貨の首かざり' },
    alt: '通り抜けの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。犬鳴山の行者の滝と赤い橋、山の中の七宝瀧寺
    id: 'osaka-025', kind: 'dot', no: '027-25', name: '犬鳴山温泉', pref: '大阪府', city: '泉佐野市',
    lat: 34.3385, lng: 135.37594, radius: 500, categories: ['温泉', '神社・寺'],
    scene: 'inunaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '修験道の七宝瀧寺がある渓谷の温泉',
    welcome: 'ようこそ、犬鳴山温泉へ！',
    item: { id: 'osaka-025-omiyage', name: '義犬のぬいぐるみ' },
    alt: '渓流ぞいの参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。道明寺天満宮の石の鳥居と本殿
    id: 'osaka-026', kind: 'dot', no: '027-26', name: '道明寺天満宮', pref: '大阪府', city: '藤井寺市',
    lat: 34.56931, lng: 135.61761, radius: 300, categories: ['神社・寺'],
    scene: 'domyoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '菅原道真ゆかりの天満宮。梅園で知られる',
    welcome: 'ようこそ、道明寺天満宮へ！',
    item: { id: 'osaka-026-omiyage', name: '道明寺の桜餅' },
    alt: '鳥居の前の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。新大阪駅のガラスの駅舎と、まわりのビル
    id: 'osaka-027', kind: 'dot', no: '027-27', name: '新大阪駅', pref: '大阪府', city: '大阪市淀川区',
    lat: 34.7334, lng: 135.5, radius: 500, categories: ['街並み・港'],
    scene: 'shinosaka', times: ['day', 'morning', 'evening', 'night'],
    blurb: '東海道新幹線と山陽新幹線がつながる大阪の新幹線の玄関',
    welcome: 'ようこそ、新大阪駅へ！',
    item: { id: 'osaka-027-omiyage', name: '新大阪駅のおみやげ' },
    alt: '駅前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。伊丹空港の展望デッキから見る、滑走路と旅客機、奥の山
    id: 'osaka-028', kind: 'dot', no: '027-28', name: '大阪国際空港（伊丹空港）', pref: '大阪府', city: '豊中市',
    lat: 34.78398, lng: 135.43904, radius: 1500, categories: ['テーマパーク・施設'],
    scene: 'itami', times: ['day', 'morning', 'evening', 'night'],
    blurb: '町なかの空港。展望デッキから飛行機が近くに見える',
    welcome: 'ようこそ、大阪国際空港（伊丹空港）へ！',
    item: { id: 'osaka-028-omiyage', name: '大阪国際空港（伊丹空港）のおみやげ' },
    alt: '展望デッキに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。海の上の関西空港の、長いターミナルと滑走路、大阪湾
    id: 'osaka-029', kind: 'dot', no: '027-29', name: '関西国際空港', pref: '大阪府', city: '泉佐野市',
    lat: 34.4342, lng: 135.22252, radius: 2500, categories: ['テーマパーク・施設'],
    scene: 'kix', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海の上につくった島の空港',
    welcome: 'ようこそ、関西国際空港へ！',
    item: { id: 'osaka-029-omiyage', name: '関西国際空港のおみやげ' },
    alt: '展望ホールの前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大阪の映画のテーマパークの、ラグーンとジェットコースター、古い町なみ
    id: 'osaka-030', kind: 'dot', no: '027-30', name: '大阪の映画のテーマパーク', pref: '大阪府', city: '大阪市此花区',
    lat: 34.6654, lng: 135.4323, radius: 800, categories: ['テーマパーク・施設'],
    scene: 'usj', times: ['day', 'morning', 'evening', 'night'],
    blurb: '映画の世界の乗り物とショーが集まる、海ぞいの大きなテーマパーク',
    welcome: 'ようこそ、大阪の映画のテーマパークへ！',
    item: { id: 'osaka-030-omiyage', name: 'ポップコーンのバケツ' },
    alt: 'ラグーンぞいの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。天保山の大観覧車と、海遊館の建物、港
    id: 'osaka-031', kind: 'dot', no: '027-31', name: '天保山大観覧車', pref: '大阪府', city: '大阪市港区',
    lat: 34.6563, lng: 135.4317, radius: 400, categories: ['夜景', '街並み・港'],
    scene: 'tempozan', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海遊館のとなりの港に立つ大きな観覧車。夜は灯りの色で次の日の天気を知らせる',
    welcome: 'ようこそ、天保山大観覧車へ！',
    item: { id: 'osaka-031-omiyage', name: '天気の灯りのヘアピン' },
    alt: '港ぞいの広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。アメリカ村の、カラフルな店と三角公園、ビルの上の自由の女神
    id: 'osaka-032', kind: 'dot', no: '027-32', name: '心斎橋・アメリカ村', pref: '大阪府', city: '大阪市中央区',
    lat: 34.6727, lng: 135.4995, radius: 500, categories: ['食・市場', '街並み・港'],
    scene: 'shinsaibashi', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'アーケードの心斎橋筋と、古着の店が集まるアメリカ村の三角公園',
    welcome: 'ようこそ、心斎橋・アメリカ村へ！',
    item: { id: 'osaka-032-omiyage', name: '古着のバケットハット' },
    alt: '三角公園のそばの通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。法善寺横丁の、苔におおわれた水かけ不動と、ちょうちん
    id: 'osaka-033', kind: 'dot', no: '027-33', name: '法善寺横丁', pref: '大阪府', city: '大阪市中央区',
    lat: 34.6679, lng: 135.5021, radius: 300, categories: ['神社・寺', '食・市場'],
    scene: 'hozenji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '石だたみの細い横丁と、水をかけてお参りする苔むしたお不動さん',
    welcome: 'ようこそ、法善寺横丁へ！',
    item: { id: 'osaka-033-omiyage', name: '苔のお不動さんのお守り' },
    alt: '横丁の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。今宮戎神社の朱色の表門と、両わきの赤いちょうちん
    id: 'osaka-034', kind: 'dot', no: '027-34', name: '今宮戎神社', pref: '大阪府', city: '大阪市浪速区',
    lat: 34.6578, lng: 135.4986, radius: 300, categories: ['神社・寺'],
    scene: 'imamiya', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「えべっさん」とよばれる商売の神さま。1月の十日戎は福笹を求める人でにぎわう',
    welcome: 'ようこそ、今宮戎神社へ！',
    item: { id: 'osaka-034-omiyage', name: '福笹' },
    alt: '表門の前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。うめきた公園（大阪駅前）の芝生と大屋根、まわりのガラスのビル
    id: 'osaka-035', kind: 'dot', no: '027-35', name: 'うめきた公園（大阪駅前）', pref: '大阪府', city: '大阪市北区',
    lat: 34.7058, lng: 135.4935, radius: 500, categories: ['自然・絶景', '夜景'],
    scene: 'umekita', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大阪駅の北にできた、ビルにかこまれた大きな芝生の公園',
    welcome: 'ようこそ、うめきた公園（大阪駅前）へ！',
    item: { id: 'osaka-035-omiyage', name: '芝生のレジャーシート' },
    alt: '公園の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。天王寺動物園のキリンの草原と池、奥の通天閣
    id: 'osaka-036', kind: 'dot', no: '027-36', name: '天王寺動物園', pref: '大阪府', city: '大阪市天王寺区',
    lat: 34.651, lng: 135.5086, radius: 500, categories: ['テーマパーク・施設'],
    scene: 'tennojizoo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '通天閣が見える町なかの動物園。キリンやカバのいる広い園',
    welcome: 'ようこそ、天王寺動物園へ！',
    item: { id: 'osaka-036-omiyage', name: 'キリンのリュック' },
    alt: '園内の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。奥の院から見る、清水の舞台と本堂、もみじの谷
    id: 'kyoto-001', kind: 'dot', no: '026-01', name: '清水寺', pref: '京都府', city: '京都市東山区',
    lat: 34.994831, lng: 135.785003, radius: 400, categories: ['神社・寺'],
    scene: 'kiyomizu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '崖にせり出した「清水の舞台」で知られる寺。世界遺産',
    welcome: 'ようこそ、清水寺へ！',
    item: { id: 'kyoto-001-omiyage', name: '音羽の滝のひしゃく' },
    alt: '奥の院の舞台に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。伏見稲荷大社の、朱色の鳥居がつづく千本鳥居
    id: 'kyoto-002', kind: 'dot', no: '026-02', name: '伏見稲荷大社', pref: '京都府', city: '京都市伏見区',
    lat: 34.967202, lng: 135.773386, radius: 500, categories: ['神社・寺'],
    scene: 'fushimiinari', times: ['day', 'morning', 'evening', 'night'],
    blurb: '朱色の鳥居が山の上まで続く千本鳥居',
    welcome: 'ようこそ、伏見稲荷大社へ！',
    item: { id: 'kyoto-002-omiyage', name: 'きつねのお面' },
    alt: '千本鳥居の中の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。傘松公園から見下ろす、海を分ける松の砂州（天橋立）
    id: 'kyoto-003', kind: 'dot', no: '026-03', name: '天橋立', pref: '京都府', city: '宮津市',
    lat: 35.558041, lng: 135.185499, radius: 600, categories: ['自然・絶景'],
    scene: 'amanohashidate', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海を分けるようにのびる松の砂州。日本三景の一つ',
    welcome: 'ようこそ、天橋立へ！',
    item: { id: 'kyoto-003-omiyage', name: '飛龍観のせんす' },
    alt: '展望台に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。鏡湖池にうつる金閣（鹿苑寺の舎利殿）
    id: 'kyoto-004', kind: 'dot', no: '026-04', name: '金閣寺（鹿苑寺）', pref: '京都府', city: '京都市北区',
    lat: 35.0395, lng: 135.7285, radius: 300, categories: ['神社・寺'],
    scene: 'kinkakuji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '金箔をはった舎利殿が池に映る寺。世界遺産',
    welcome: 'ようこそ、金閣寺（鹿苑寺）へ！',
    item: { id: 'kyoto-004-omiyage', name: '金閣のかんざし' },
    alt: '鏡湖池のほとりに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。桂川にかかる渡月橋と、うしろの嵐山
    id: 'kyoto-005', kind: 'dot', no: '026-05', name: '嵐山（渡月橋）', pref: '京都府', city: '京都市右京区',
    lat: 35.012806, lng: 135.677722, radius: 400, categories: ['自然・絶景', '街並み・港'],
    scene: 'togetsukyo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '桂川にかかる渡月橋と、桜・紅葉の山',
    welcome: 'ようこそ、嵐山（渡月橋）へ！',
    item: { id: 'kyoto-005-omiyage', name: '渡る月のブローチ' },
    alt: '桂川の河原に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。銀閣（慈照寺の観音殿）と、白い砂の銀沙灘・向月台
    id: 'kyoto-006', kind: 'dot', no: '026-06', name: '銀閣寺（慈照寺）', pref: '京都府', city: '京都市左京区',
    lat: 35.02667, lng: 135.79833, radius: 300, categories: ['神社・寺'],
    scene: 'ginkakuji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '足利義政の山荘だった寺。銀閣と白い砂の庭。世界遺産',
    welcome: 'ようこそ、銀閣寺（慈照寺）へ！',
    item: { id: 'kyoto-006-omiyage', name: '向月台の帽子' },
    alt: '庭の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。南禅寺の、れんがのアーチがならぶ水路閣
    id: 'kyoto-007', kind: 'dot', no: '026-07', name: '南禅寺', pref: '京都府', city: '京都市左京区',
    lat: 35.01111, lng: 135.79417, radius: 400, categories: ['神社・寺'],
    scene: 'nanzenji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大きな三門と、れんがのアーチの水路閣がある禅寺',
    welcome: 'ようこそ、南禅寺へ！',
    item: { id: 'kyoto-007-omiyage', name: '湯豆腐の土鍋' },
    alt: '水路閣の前の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。永観堂の、もみじの山の上の多宝塔と放生池
    id: 'kyoto-008', kind: 'dot', no: '026-08', name: '永観堂（禅林寺）', pref: '京都府', city: '京都市左京区',
    lat: 35.01452, lng: 135.79529, radius: 300, categories: ['神社・寺', '自然・絶景'],
    scene: 'eikando', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「もみじの永観堂」と呼ばれる紅葉の名所の寺',
    welcome: 'ようこそ、永観堂（禅林寺）へ！',
    item: { id: 'kyoto-008-omiyage', name: '見返りもみじのかさ' },
    alt: '放生池のほとりに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。平安神宮の、朱と緑の大極殿と左右の楼
    id: 'kyoto-009', kind: 'dot', no: '026-09', name: '平安神宮', pref: '京都府', city: '京都市左京区',
    lat: 35.01667, lng: 135.78222, radius: 400, categories: ['神社・寺'],
    scene: 'heianjingu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '朱色の大鳥居と、平安京の宮殿をまねた社殿',
    welcome: 'ようこそ、平安神宮へ！',
    item: { id: 'kyoto-009-omiyage', name: '平安の檜扇' },
    alt: '白い砂利の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。四条通の東のはしに立つ、八坂神社の朱色の西楼門
    id: 'kyoto-010', kind: 'dot', no: '026-10', name: '八坂神社', pref: '京都府', city: '京都市東山区',
    lat: 35.00364, lng: 135.77853, radius: 300, categories: ['神社・寺', '夜景'],
    scene: 'yasakajinja', times: ['day', 'morning', 'evening', 'night'],
    blurb: '祇園の「八坂さん」。朱色の楼門。となりは円山公園',
    welcome: 'ようこそ、八坂神社へ！',
    item: { id: 'kyoto-010-omiyage', name: '山鉾の小旗' },
    alt: '石段の下に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。祇園の花見小路の、お茶屋の町家がならぶ石だたみの通り
    id: 'kyoto-011', kind: 'dot', no: '026-11', name: '祇園（花見小路）', pref: '京都府', city: '京都市東山区',
    lat: 35.00469, lng: 135.7784, radius: 250, categories: ['街並み・港'],
    scene: 'hanamikoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '石畳の通りに、お茶屋の町家が並ぶ祇園の通り',
    welcome: 'ようこそ、祇園（花見小路）へ！',
    item: { id: 'kyoto-011-omiyage', name: '舞妓さんの花かんざし' },
    alt: '花見小路の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。石だたみの坂の上に立つ、八坂の塔（法観寺の五重塔）
    id: 'kyoto-012', kind: 'dot', no: '026-12', name: '八坂の塔（法観寺）', pref: '京都府', city: '京都市東山区',
    lat: 34.99855, lng: 135.77924, radius: 250, categories: ['神社・寺', '街並み・港'],
    scene: 'yasakanoto', times: ['day', 'morning', 'evening', 'night'],
    blurb: '石畳の坂の町並みに立つ五重塔。産寧坂・二年坂のそば',
    welcome: 'ようこそ、八坂の塔（法観寺）へ！',
    item: { id: 'kyoto-012-omiyage', name: '五重塔のポシェット' },
    alt: '八坂通の坂に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。三十三間堂の、とても長い本堂
    id: 'kyoto-013', kind: 'dot', no: '026-13', name: '三十三間堂', pref: '京都府', city: '京都市東山区',
    lat: 34.98788, lng: 135.77171, radius: 300, categories: ['神社・寺'],
    scene: 'sanjusangendo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '1001体の千手観音像が並ぶ、長さ約120mのお堂',
    welcome: 'ようこそ、三十三間堂へ！',
    item: { id: 'kyoto-013-omiyage', name: '通し矢の和弓' },
    alt: 'お堂のよこの砂利道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。京都駅の前に立つ、ろうそくのような白い京都タワー
    id: 'kyoto-014', kind: 'dot', no: '026-14', name: '京都タワー', pref: '京都府', city: '京都市下京区',
    lat: 34.9875, lng: 135.75917, radius: 200, categories: ['夜景', 'テーマパーク・施設'],
    scene: 'kyototower', times: ['day', 'morning', 'evening', 'night'],
    blurb: '京都駅の前に立つ白い展望タワー',
    welcome: 'ようこそ、京都タワーへ！',
    item: { id: 'kyoto-014-omiyage', name: 'ろうそくタワーの灯' },
    alt: '京都駅の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。東寺の木造の五重塔と、瓢箪池
    id: 'kyoto-015', kind: 'dot', no: '026-15', name: '東寺', pref: '京都府', city: '京都市南区',
    lat: 34.98056, lng: 135.74778, radius: 400, categories: ['神社・寺'],
    scene: 'toji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '空海ゆかりの寺。高さ約55mの木造の五重塔。世界遺産',
    welcome: 'ようこそ、東寺へ！',
    item: { id: 'kyoto-015-omiyage', name: '弘法市のがま口' },
    alt: '瓢箪池のほとりに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。西本願寺の大きな御影堂と、大いちょう
    id: 'kyoto-016', kind: 'dot', no: '026-16', name: '西本願寺', pref: '京都府', city: '京都市下京区',
    lat: 34.99205, lng: 135.75161, radius: 400, categories: ['神社・寺'],
    scene: 'nishihonganji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '浄土真宗本願寺派の本山。大きな御影堂と大いちょう。世界遺産',
    welcome: 'ようこそ、西本願寺へ！',
    item: { id: 'kyoto-016-omiyage', name: '大いちょうの葉っぱ' },
    alt: '白い砂利の境内に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。京都御所の建礼門と、五本線の白い築地塀
    id: 'kyoto-017', kind: 'dot', no: '026-17', name: '京都御所', pref: '京都府', city: '京都市上京区',
    lat: 35.02528, lng: 135.76222, radius: 500, categories: ['城・史跡'],
    scene: 'gosho', times: ['day', 'morning', 'evening', 'night'],
    blurb: '天皇の住まいだった御所。まわりは広い京都御苑',
    welcome: 'ようこそ、京都御所へ！',
    item: { id: 'kyoto-017-omiyage', name: '平安の釵子' },
    alt: '御苑の砂利道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。二条城の東大手門と隅櫓、石垣と外堀
    id: 'kyoto-018', kind: 'dot', no: '026-18', name: '二条城', pref: '京都府', city: '京都市中京区',
    lat: 35.01417, lng: 135.7475, radius: 500, categories: ['城・史跡'],
    scene: 'nijojo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '徳川家康が建てた城。将軍の御殿だった二の丸御殿。世界遺産',
    welcome: 'ようこそ、二条城へ！',
    item: { id: 'kyoto-018-omiyage', name: 'うぐいす張りの笛' },
    alt: '外堀ぞいの歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。錦市場の、色ガラスの屋根の下の細い市場の通り
    id: 'kyoto-019', kind: 'dot', no: '026-19', name: '錦市場', pref: '京都府', city: '京都市中京区',
    lat: 35.00503, lng: 135.76614, radius: 300, categories: ['食・市場'],
    scene: 'nishiki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「京の台所」と呼ばれる、魚・漬物・惣菜の店が並ぶ屋根つきの通り',
    welcome: 'ようこそ、錦市場へ！',
    item: { id: 'kyoto-019-omiyage', name: 'だし巻きたまごの串' },
    alt: '錦市場の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。先斗町の、ちょうちんがならぶ細い石だたみの路地
    id: 'kyoto-020', kind: 'dot', no: '026-20', name: '先斗町', pref: '京都府', city: '京都市中京区',
    lat: 35.00796, lng: 135.77111, radius: 250, categories: ['街並み・港', '食・市場'],
    scene: 'pontocho', times: ['day', 'morning', 'evening', 'night'],
    blurb: '鴨川ぞいの細い石畳の路地に、料理屋が並ぶ',
    welcome: 'ようこそ、先斗町へ！',
    item: { id: 'kyoto-020-omiyage', name: '千鳥の小提灯' },
    alt: '先斗町の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。下鴨神社の朱色の楼門と、糺の森
    id: 'kyoto-021', kind: 'dot', no: '026-21', name: '下鴨神社', pref: '京都府', city: '京都市左京区',
    lat: 35.03907, lng: 135.77301, radius: 400, categories: ['神社・寺', '自然・絶景'],
    scene: 'shimogamo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '糺の森の奥の神社。世界遺産',
    welcome: 'ようこそ、下鴨神社へ！',
    item: { id: 'kyoto-021-omiyage', name: 'みたらし団子' },
    alt: '参道の砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。上賀茂神社の細殿と、円すいの立砂
    id: 'kyoto-022', kind: 'dot', no: '026-22', name: '上賀茂神社', pref: '京都府', city: '京都市北区',
    lat: 35.06051, lng: 135.75275, radius: 400, categories: ['神社・寺'],
    scene: 'kamigamo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '円すいの形の立砂が並ぶ神社。世界遺産',
    welcome: 'ようこそ、上賀茂神社へ！',
    item: { id: 'kyoto-022-omiyage', name: '葵の葉のかんざし' },
    alt: '白い砂の庭に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。龍安寺の、白い砂に石を置いた石庭と土塀
    id: 'kyoto-023', kind: 'dot', no: '026-23', name: '龍安寺', pref: '京都府', city: '京都市右京区',
    lat: 35.03444, lng: 135.71833, radius: 300, categories: ['神社・寺'],
    scene: 'ryoanji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '白い砂に15の石を置いた石庭の寺。世界遺産',
    welcome: 'ようこそ、龍安寺へ！',
    item: { id: 'kyoto-023-omiyage', name: '石庭もようの帯かざり' },
    alt: '方丈の縁側に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。北野天満宮の三光門と、梅の木と牛の像
    id: 'kyoto-024', kind: 'dot', no: '026-24', name: '北野天満宮', pref: '京都府', city: '京都市上京区',
    lat: 35.0292, lng: 135.73501, radius: 300, categories: ['神社・寺'],
    scene: 'kitanotenmangu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '菅原道真をまつる天満宮。梅の名所',
    welcome: 'ようこそ、北野天満宮へ！',
    item: { id: 'kyoto-024-omiyage', name: '紅白梅の枝' },
    alt: '参道の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。嵯峨野の、背の高い竹にかこまれた小径
    id: 'kyoto-025', kind: 'dot', no: '026-25', name: '竹林の小径（嵯峨野）', pref: '京都府', city: '京都市右京区',
    lat: 35.0168, lng: 135.67127, radius: 300, categories: ['自然・絶景'],
    scene: 'chikurin', times: ['day', 'morning', 'evening', 'night'],
    blurb: '天龍寺の北の、背の高い竹にかこまれた道',
    welcome: 'ようこそ、竹林の小径（嵯峨野）へ！',
    item: { id: 'kyoto-025-omiyage', name: '竹かごのリュック' },
    alt: '竹林の小径に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。保津川の渓谷と、岩のあいだを流れる川
    id: 'kyoto-026', kind: 'dot', no: '026-26', name: '保津川下り（亀岡の乗船場）', pref: '京都府', city: '亀岡市',
    lat: 35.01721, lng: 135.58693, radius: 300, categories: ['自然・絶景'],
    scene: 'hozugawa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '亀岡から嵐山まで、渓谷を舟で下る。乗り場は亀岡',
    welcome: 'ようこそ、保津川下り（亀岡の乗船場）へ！',
    item: { id: 'kyoto-026-omiyage', name: '川下りのさお' },
    alt: '川ぞいの岩に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大原の三千院の、苔の庭とわらべ地蔵、往生極楽院
    id: 'kyoto-027', kind: 'dot', no: '026-27', name: '三千院', pref: '京都府', city: '京都市左京区',
    lat: 35.11972, lng: 135.83444, radius: 300, categories: ['神社・寺', '自然・絶景'],
    scene: 'sanzenin', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大原の里の寺。苔の庭と小さなわらべ地蔵',
    welcome: 'ようこそ、三千院へ！',
    item: { id: 'kyoto-027-omiyage', name: '苔のベレー帽' },
    alt: '苔の庭の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。貴船神社の、朱色の灯籠がならぶ石段
    id: 'kyoto-028', kind: 'dot', no: '026-28', name: '貴船神社', pref: '京都府', city: '京都市左京区',
    lat: 35.12173, lng: 135.76299, radius: 300, categories: ['神社・寺', '自然・絶景'],
    scene: 'kifune', times: ['day', 'morning', 'evening', 'night'],
    blurb: '赤い灯籠が並ぶ石段の、水の神の神社',
    welcome: 'ようこそ、貴船神社へ！',
    item: { id: 'kyoto-028-omiyage', name: '川床の流しそうめん' },
    alt: '石段の下に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。鞍馬山の、鞍馬寺の朱色の仁王門と石段
    id: 'kyoto-029', kind: 'dot', no: '026-29', name: '鞍馬寺', pref: '京都府', city: '京都市左京区',
    lat: 35.11806, lng: 135.77074, radius: 400, categories: ['神社・寺', '自然・絶景'],
    scene: 'kurama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '鞍馬山の中の寺。牛若丸（源義経）が修行したと伝わる',
    welcome: 'ようこそ、鞍馬寺へ！',
    item: { id: 'kyoto-029-omiyage', name: '天狗の羽うちわ' },
    alt: '門の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。醍醐寺の古い五重塔と、まわりの桜ともみじ
    id: 'kyoto-030', kind: 'dot', no: '026-30', name: '醍醐寺', pref: '京都府', city: '京都市伏見区',
    lat: 34.95111, lng: 135.81944, radius: 500, categories: ['神社・寺'],
    scene: 'daigoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '豊臣秀吉の「醍醐の花見」で知られる寺。国宝の五重塔。世界遺産',
    welcome: 'ようこそ、醍醐寺へ！',
    item: { id: 'kyoto-030-omiyage', name: '花見の三段重' },
    alt: '境内の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。伏見の濠川と、白かべと焼き板の酒蔵、柳
    id: 'kyoto-031', kind: 'dot', no: '026-31', name: '伏見の酒蔵（寺田屋）', pref: '京都府', city: '京都市伏見区',
    lat: 34.93029, lng: 135.75956, radius: 400, categories: ['街並み・港', '城・史跡'],
    scene: 'fushimi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '酒蔵の並ぶ伏見の町。坂本龍馬ゆかりの寺田屋と、濠川の十石舟',
    welcome: 'ようこそ、伏見の酒蔵（寺田屋）へ！',
    item: { id: 'kyoto-031-omiyage', name: '酒蔵の前かけ' },
    alt: '濠川ぞいの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。阿字池にうつる平等院鳳凰堂
    id: 'kyoto-032', kind: 'dot', no: '026-32', name: '平等院', pref: '京都府', city: '宇治市',
    lat: 34.88944, lng: 135.80778, radius: 300, categories: ['神社・寺'],
    scene: 'byodoin', times: ['day', 'morning', 'evening', 'night'],
    blurb: '10円玉の絵の鳳凰堂が池に映る寺。世界遺産',
    welcome: 'ようこそ、平等院へ！',
    item: { id: 'kyoto-032-omiyage', name: '鳳凰の髪かざり' },
    alt: '阿字池のほとりに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。臥雲橋から見る、もみじの谷にかかる東福寺の通天橋
    id: 'kyoto-033', kind: 'dot', no: '026-33', name: '東福寺（通天橋）', pref: '京都府', city: '京都市東山区',
    lat: 34.97571, lng: 135.77368, radius: 400, categories: ['神社・寺', '自然・絶景'],
    scene: 'tofukuji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '谷にかかる通天橋から、もみじの谷を見下ろす禅寺',
    welcome: 'ようこそ、東福寺（通天橋）へ！',
    item: { id: 'kyoto-033-omiyage', name: '通天もみじのブローチ' },
    alt: '臥雲橋の上に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。京都鉄道博物館の、扇形車庫にならぶ蒸気機関車
    id: 'kyoto-034', kind: 'dot', no: '026-34', name: '京都鉄道博物館', pref: '京都府', city: '京都市下京区',
    lat: 34.98722, lng: 135.7425, radius: 300, categories: ['テーマパーク・施設'],
    scene: 'tetsudohaku', times: ['day', 'morning', 'evening', 'night'],
    blurb: '扇形の車庫に蒸気機関車が並ぶ、鉄道の博物館',
    welcome: 'ようこそ、京都鉄道博物館へ！',
    item: { id: 'kyoto-034-omiyage', name: '機関士の帽子' },
    alt: '転車台のそばに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。仁和寺の五重塔と、背の低い御室桜
    id: 'kyoto-035', kind: 'dot', no: '026-35', name: '仁和寺', pref: '京都府', city: '京都市右京区',
    lat: 35.03111, lng: 135.71389, radius: 400, categories: ['神社・寺'],
    scene: 'ninnaji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '背の低い遅咲きの「御室桜」で知られる寺。世界遺産',
    welcome: 'ようこそ、仁和寺へ！',
    item: { id: 'kyoto-035-omiyage', name: '御室桜の花かご' },
    alt: '境内の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。伊根湾ぞいにならぶ舟屋
    id: 'kyoto-037', kind: 'dot', no: '026-37', name: '伊根の舟屋', pref: '京都府', city: '伊根町',
    lat: 35.6752, lng: 135.2867, radius: 500, categories: ['街並み・港'],
    scene: 'ine', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海ぎわに、1階が舟のしまい場の家が並ぶ漁村',
    welcome: 'ようこそ、伊根の舟屋へ！',
    item: { id: 'kyoto-037-omiyage', name: '舟屋のリュック' },
    alt: '小さな桟橋に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。美山の、かやぶき屋根の家がならぶ山里
    id: 'kyoto-038', kind: 'dot', no: '026-38', name: '美山かやぶきの里', pref: '京都府', city: '南丹市',
    lat: 35.31112, lng: 135.62195, radius: 400, categories: ['街並み・港'],
    scene: 'miyama', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'かやぶき屋根の家が数十軒集まる山里',
    welcome: 'ようこそ、美山かやぶきの里へ！',
    item: { id: 'kyoto-038-omiyage', name: 'かやぶき屋根の帽子' },
    alt: '坂の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。福知山城の天守と石垣
    id: 'kyoto-039', kind: 'dot', no: '026-39', name: '福知山城', pref: '京都府', city: '福知山市',
    lat: 35.29675, lng: 135.12963, radius: 300, categories: ['城・史跡'],
    scene: 'fukuchiyama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '明智光秀が築いた城。天守は昭和の再建',
    welcome: 'ようこそ、福知山城へ！',
    item: { id: 'kyoto-039-omiyage', name: '桔梗の髪かざり' },
    alt: '城山のふもとの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。日本海に面した夕日ヶ浦の砂浜
    id: 'kyoto-040', kind: 'dot', no: '026-40', name: '夕日ヶ浦温泉', pref: '京都府', city: '京丹後市',
    lat: 35.661, lng: 134.966, radius: 600, categories: ['温泉', '自然・絶景'],
    scene: 'yuhigaura', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日本海に夕日が沈む浜の温泉地',
    welcome: 'ようこそ、夕日ヶ浦温泉へ！',
    item: { id: 'kyoto-040-omiyage', name: '夕日色のショール' },
    alt: '砂浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。光明寺の、もみじのトンネルの参道
    id: 'kyoto-041', kind: 'dot', no: '026-41', name: '光明寺（長岡京）', pref: '京都府', city: '長岡京市',
    lat: 34.93847, lng: 135.67519, radius: 300, categories: ['神社・寺', '自然・絶景'],
    scene: 'komyoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'もみじのトンネルになる参道で知られる寺',
    welcome: 'ようこそ、光明寺（長岡京）へ！',
    item: { id: 'kyoto-041-omiyage', name: 'もみじ参道のマント' },
    alt: '参道の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。男山の上の、石清水八幡宮の朱色の楼門
    id: 'kyoto-042', kind: 'dot', no: '026-42', name: '石清水八幡宮', pref: '京都府', city: '八幡市',
    lat: 34.87972, lng: 135.7, radius: 400, categories: ['神社・寺'],
    scene: 'iwashimizu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '男山の上の八幡宮。ケーブルカーで登れる。国宝の本殿',
    welcome: 'ようこそ、石清水八幡宮へ！',
    item: { id: 'kyoto-042-omiyage', name: '竹の電球' },
    alt: '楼門の前の砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。三室戸寺の、つつじとあじさいの大きな庭園と杉の山
    id: 'kyoto-043', kind: 'dot', no: '026-43', name: '三室戸寺', pref: '京都府', city: '宇治市',
    lat: 34.90048, lng: 135.81919, radius: 300, categories: ['神社・寺'],
    scene: 'mimurotoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「あじさい寺」とも呼ばれる、花の庭の寺',
    welcome: 'ようこそ、三室戸寺へ！',
    item: { id: 'kyoto-043-omiyage', name: 'あじさいの花まり' },
    alt: '庭園の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。将軍塚青龍殿の大舞台から見下ろす京都の街
    id: 'kyoto-044', kind: 'dot', no: '026-44', name: '将軍塚青龍殿', pref: '京都府', city: '京都市山科区',
    lat: 35.00224, lng: 135.78743, radius: 300, categories: ['夜景', '神社・寺'],
    scene: 'shogunzuka', times: ['day', 'morning', 'evening', 'night'],
    blurb: '東山の上の大きな木の舞台から、京都の街を見わたす',
    welcome: 'ようこそ、将軍塚青龍殿へ！',
    item: { id: 'kyoto-044-omiyage', name: '青龍のかんむり' },
    alt: '大舞台に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。高雄の神護寺の、もみじにかこまれた長い石段と楼門
    id: 'kyoto-045', kind: 'dot', no: '026-45', name: '神護寺', pref: '京都府', city: '京都市右京区',
    lat: 35.05502, lng: 135.67087, radius: 400, categories: ['神社・寺', '自然・絶景'],
    scene: 'jingoji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高雄の山の上の寺。長い石段ともみじ',
    welcome: 'ようこそ、神護寺へ！',
    item: { id: 'kyoto-045-omiyage', name: 'かわらけの首かざり' },
    alt: '石段の下に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。舞鶴の、赤れんがの倉庫がならぶ港
    id: 'kyoto-036', kind: 'dot', no: '026-36', name: '舞鶴赤れんがパーク', pref: '京都府', city: '舞鶴市',
    lat: 35.47556, lng: 135.38285, radius: 400, categories: ['街並み・港', '城・史跡'],
    scene: 'maizuru', times: ['day', 'morning', 'evening', 'night'],
    blurb: '明治・大正に海軍が建てた赤れんがの倉庫が並ぶ港',
    welcome: 'ようこそ、舞鶴赤れんがパークへ！',
    item: { id: 'kyoto-036-omiyage', name: '海軍さんの水兵帽' },
    alt: 'れんがの広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。筑紫口から見る博多駅の大きな駅ビルと、上の階の新幹線のホーム
    id: 'fukuoka-044', kind: 'dot', no: '040-44', name: '博多駅', pref: '福岡県', city: '福岡市博多区',
    lat: 33.5898, lng: 130.4205, radius: 500, categories: ['街並み・港'],
    scene: 'hakataeki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '九州新幹線と山陽新幹線がつながる九州いちばんの駅。駅ビルの屋上に広場がある',
    welcome: 'ようこそ、博多駅へ！',
    item: { id: 'fukuoka-044-omiyage', name: '博多駅のおみやげ' },
    alt: '筑紫口の駅前広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。久留米駅の赤れんがのアーチの入口と、からくり時計、大きなタイヤのモニュメント、上を通る新幹線の高架
    id: 'fukuoka-045', kind: 'dot', no: '040-45', name: '久留米駅', pref: '福岡県', city: '久留米市',
    lat: 33.32064, lng: 130.5014, radius: 400, categories: ['街並み・港'],
    scene: 'kurumeeki', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'とんこつラーメン発祥の町・久留米の新幹線の駅',
    welcome: 'ようこそ、久留米駅へ！',
    item: { id: 'fukuoka-045-omiyage', name: '久留米駅のおみやげ' },
    alt: '東口の駅前広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。筑後広域公園の芝生から見る、筑後船小屋駅の長い高架と九州芸文館のとがった屋根
    id: 'fukuoka-046', kind: 'dot', no: '040-46', name: '筑後船小屋駅', pref: '福岡県', city: '筑後市',
    lat: 33.17815, lng: 130.49244, radius: 400, categories: ['街並み・港'],
    scene: 'funagoya', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大きな公園（筑後広域公園）の中にある新幹線の駅',
    welcome: 'ようこそ、筑後船小屋駅へ！',
    item: { id: 'fukuoka-046-omiyage', name: '筑後船小屋駅のおみやげ' },
    alt: '公園の芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。新大牟田駅の白い波のもようのかべと、上の階の新幹線のホーム、うしろの山
    id: 'fukuoka-047', kind: 'dot', no: '040-47', name: '新大牟田駅', pref: '福岡県', city: '大牟田市',
    lat: 33.0712, lng: 130.48876, radius: 400, categories: ['街並み・港'],
    scene: 'shinomuta', times: ['day', 'morning', 'evening', 'night'],
    blurb: '炭鉱の町・大牟田の新幹線の駅',
    welcome: 'ようこそ、新大牟田駅へ！',
    item: { id: 'fukuoka-047-omiyage', name: '新大牟田駅のおみやげ' },
    alt: '駅前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。福岡空港の展望デッキから見る、滑走路と旅客機、すぐむこうの福岡の街
    id: 'fukuoka-048', kind: 'dot', no: '040-48', name: '福岡空港', pref: '福岡県', city: '福岡市博多区',
    lat: 33.5868, lng: 130.44739, radius: 2000, categories: ['テーマパーク・施設'],
    scene: 'fukuokaap', times: ['day', 'morning', 'evening', 'night'],
    blurb: '博多駅から地下鉄で約5分。町にとても近い空港',
    welcome: 'ようこそ、福岡空港へ！',
    item: { id: 'fukuoka-048-omiyage', name: '福岡空港のおみやげ' },
    alt: '展望デッキに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。海の上の北九州空港の、滑走路と旅客機、むこうの海と山
    id: 'fukuoka-049', kind: 'dot', no: '040-49', name: '北九州空港', pref: '福岡県', city: '北九州市小倉南区',
    lat: 33.83774, lng: 131.03353, radius: 1500, categories: ['テーマパーク・施設'],
    scene: 'kitakyushuap', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海の上の島につくった、24時間使える空港',
    welcome: 'ようこそ、北九州空港へ！',
    item: { id: 'fukuoka-049-omiyage', name: '北九州空港のおみやげ' },
    alt: '展望デッキに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。三の丸広場から見上げる、白い姫路城の大天守と小天守
    id: 'hyogo-001', kind: 'dot', no: '028-01', name: '姫路城', pref: '兵庫県', city: '姫路市',
    lat: 34.839444, lng: 134.693611, radius: 500, categories: ['城・史跡'],
    scene: 'himeji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '白い壁の天守が残る城。国宝・世界遺産',
    welcome: 'ようこそ、姫路城へ！',
    item: { id: 'hyogo-001-omiyage', name: '白い天守の髪かざり' },
    alt: '三の丸広場の芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。メリケンパークの、赤い神戸ポートタワーと白い海洋博物館
    id: 'hyogo-002', kind: 'dot', no: '028-02', name: 'メリケンパーク（神戸ポートタワー）', pref: '兵庫県', city: '神戸市中央区',
    lat: 34.681667, lng: 135.188333, radius: 400, categories: ['街並み・港', '夜景'],
    scene: 'meriken', times: ['day', 'morning', 'evening', 'night'],
    blurb: '神戸港の公園。赤いポートタワーと夜景',
    welcome: 'ようこそ、メリケンパーク（神戸ポートタワー）へ！',
    item: { id: 'hyogo-002-omiyage', name: 'ポートタワーのスカーフ' },
    alt: '岸壁の遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。城崎温泉の、柳がならぶ大谿川と石の太鼓橋、木造の宿
    id: 'hyogo-003', kind: 'dot', no: '028-03', name: '城崎温泉', pref: '兵庫県', city: '豊岡市',
    lat: 35.626162, lng: 134.809533, radius: 500, categories: ['温泉', '街並み・港'],
    scene: 'kinosaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '柳並木の川ぞいの温泉街。浴衣で外湯をめぐる',
    welcome: 'ようこそ、城崎温泉へ！',
    item: { id: 'hyogo-003-omiyage', name: '外湯めぐりの湯かご' },
    alt: '大谿川ぞいの石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。山の上にのびる、竹田城跡の石垣
    id: 'hyogo-005', kind: 'dot', no: '028-05', name: '竹田城跡', pref: '兵庫県', city: '朝来市',
    lat: 35.3005, lng: 134.829, radius: 300, categories: ['城・史跡', '自然・絶景'],
    scene: 'takeda', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山の上の石垣の城跡。秋の朝は雲海に浮かんで見えることがある',
    welcome: 'ようこそ、竹田城跡へ！',
    item: { id: 'hyogo-005-omiyage', name: '雲海のマフラー' },
    alt: '本丸の芝に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。北野の、とがった塔に風見鶏がのる赤れんがの館
    id: 'hyogo-006', kind: 'dot', no: '028-06', name: '北野異人館（風見鶏の館）', pref: '兵庫県', city: '神戸市中央区',
    lat: 34.70141, lng: 135.18949, radius: 300, categories: ['街並み・港', '城・史跡'],
    scene: 'kitano', times: ['day', 'morning', 'evening', 'night'],
    blurb: '坂の町に明治の洋館が並ぶ北野。屋根に風見鶏のある赤れんがの館',
    welcome: 'ようこそ、北野異人館（風見鶏の館）へ！',
    item: { id: 'hyogo-006-omiyage', name: '風見鶏の帽子' },
    alt: '館の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。三宮の街なかの、生田神社の朱色の楼門と生田の森
    id: 'hyogo-008', kind: 'dot', no: '028-08', name: '生田神社', pref: '兵庫県', city: '神戸市中央区',
    lat: 34.69477, lng: 135.19069, radius: 300, categories: ['神社・寺'],
    scene: 'ikuta', times: ['day', 'morning', 'evening', 'night'],
    blurb: '三宮の街なかの朱色の神社。奥に生田の森',
    welcome: 'ようこそ、生田神社へ！',
    item: { id: 'hyogo-008-omiyage', name: 'えびらの髪かざり' },
    alt: '参道の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。六甲山の上の、石の館と、見下ろす神戸の街と大阪湾
    id: 'hyogo-009', kind: 'dot', no: '028-09', name: '六甲ガーデンテラス', pref: '兵庫県', city: '神戸市灘区',
    lat: 34.76361, lng: 135.24611, radius: 300, categories: ['夜景', '自然・絶景'],
    scene: 'rokko', times: ['day', 'morning', 'evening', 'night'],
    blurb: '六甲山の上の展望台と店。神戸と大阪湾を見わたす',
    welcome: 'ようこそ、六甲ガーデンテラスへ！',
    item: { id: 'hyogo-009-omiyage', name: '夜景のマント' },
    alt: '展望テラスに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。摩耶山の掬星台から見下ろす、神戸の街と港
    id: 'hyogo-010', kind: 'dot', no: '028-10', name: '摩耶山（掬星台）', pref: '兵庫県', city: '神戸市灘区',
    lat: 34.73395, lng: 135.2067, radius: 300, categories: ['夜景', '自然・絶景'],
    scene: 'maya', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ロープウェーで登る山の上の展望広場。神戸の街の夜景',
    welcome: 'ようこそ、摩耶山（掬星台）へ！',
    item: { id: 'hyogo-010-omiyage', name: '星すくいのひしゃく' },
    alt: '掬星台の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。舞子公園から見る、明石海峡大橋と淡路島
    id: 'hyogo-012', kind: 'dot', no: '028-12', name: '舞子公園（明石海峡大橋）', pref: '兵庫県', city: '神戸市垂水区',
    lat: 34.63125, lng: 135.03572, radius: 400, categories: ['自然・絶景', '夜景'],
    scene: 'maiko', times: ['day', 'morning', 'evening', 'night'],
    blurb: '明石海峡大橋のたもとの海の公園。夜は橋がライトアップ',
    welcome: 'ようこそ、舞子公園（明石海峡大橋）へ！',
    item: { id: 'hyogo-012-omiyage', name: '大橋のヘアバンド' },
    alt: '海ぞいの遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。明石の魚の棚商店街の、魚の店がならぶ屋根つきの通り
    id: 'hyogo-013', kind: 'dot', no: '028-13', name: '魚の棚商店街', pref: '兵庫県', city: '明石市',
    lat: 34.64708, lng: 134.99208, radius: 250, categories: ['食・市場'],
    scene: 'uonotana', times: ['day', 'morning', 'evening', 'night'],
    blurb: '明石だこや魚の店と、明石焼の店が並ぶ屋根つきの商店街',
    welcome: 'ようこそ、魚の棚商店街へ！',
    item: { id: 'hyogo-013-omiyage', name: '明石焼の板' },
    alt: '魚の棚のアーケードに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。東経135度の子午線の上に立つ、明石市立天文科学館の時計塔
    id: 'hyogo-014', kind: 'dot', no: '028-14', name: '明石市立天文科学館', pref: '兵庫県', city: '明石市',
    lat: 34.64939, lng: 135.00148, radius: 200, categories: ['テーマパーク・施設'],
    scene: 'tenmonkan', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日本の時刻の基準、東経135度の子午線の上に立つ科学館',
    welcome: 'ようこそ、明石市立天文科学館へ！',
    item: { id: 'hyogo-014-omiyage', name: '子午線の時計ペンダント' },
    alt: '線路の下の歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。伊弉諾神宮の本殿と、夫婦大楠
    id: 'hyogo-016', kind: 'dot', no: '028-16', name: '伊弉諾神宮', pref: '兵庫県', city: '淡路市',
    lat: 34.4602, lng: 134.8525, radius: 300, categories: ['神社・寺'],
    scene: 'izanagi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '国生みの神、伊弉諾尊をまつる淡路島の神社',
    welcome: 'ようこそ、伊弉諾神宮へ！',
    item: { id: 'hyogo-016-omiyage', name: '国生みのしずく' },
    alt: '参道の砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。西宮神社の朱色の表大門と、長い大練塀
    id: 'hyogo-018', kind: 'dot', no: '028-18', name: '西宮神社', pref: '兵庫県', city: '西宮市',
    lat: 34.73573, lng: 135.33458, radius: 300, categories: ['神社・寺'],
    scene: 'nishinomiya', times: ['day', 'morning', 'evening', 'night'],
    blurb: '全国のえびす神社の総本社。1月の福男選びで知られる',
    welcome: 'ようこそ、西宮神社へ！',
    item: { id: 'hyogo-018-omiyage', name: '大きな鯛のぬいぐるみ' },
    alt: '表大門の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。赤穂城跡の大手門と隅櫓、石垣と堀
    id: 'hyogo-020', kind: 'dot', no: '028-20', name: '赤穂城跡（大石神社）', pref: '兵庫県', city: '赤穂市',
    lat: 34.74567, lng: 134.38898, radius: 400, categories: ['城・史跡', '神社・寺'],
    scene: 'ako', times: ['day', 'morning', 'evening', 'night'],
    blurb: '忠臣蔵の赤穂藩の城の跡。四十七士をまつる大石神社',
    welcome: 'ようこそ、赤穂城跡（大石神社）へ！',
    item: { id: 'hyogo-020-omiyage', name: '討ち入りの陣太鼓' },
    alt: '堀ぞいの石の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。出石の、時計のついた辰鼓楼と城下町
    id: 'hyogo-022', kind: 'dot', no: '028-22', name: '出石（辰鼓楼）', pref: '兵庫県', city: '豊岡市',
    lat: 35.46056, lng: 134.87417, radius: 400, categories: ['街並み・港', '食・市場'],
    scene: 'izushi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '時計台の辰鼓楼が目印の城下町。名物は出石皿そば',
    welcome: 'ようこそ、出石（辰鼓楼）へ！',
    item: { id: 'hyogo-022-omiyage', name: '出石皿そば' },
    alt: '城下町の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。谷の上を高くわたる余部橋梁と、下の村と日本海
    id: 'hyogo-024', kind: 'dot', no: '028-24', name: '余部橋梁（空の駅）', pref: '兵庫県', city: '香美町',
    lat: 35.64965, lng: 134.5601, radius: 300, categories: ['自然・絶景', '城・史跡'],
    scene: 'amarube', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海のそばの谷にかかる鉄道の橋。駅の展望施設「空の駅」',
    welcome: 'ようこそ、余部橋梁（空の駅）へ！',
    item: { id: 'hyogo-024-omiyage', name: '鉄橋もようのベルト' },
    alt: '橋の下の公園に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。篠山城跡の高い石垣と大書院、外堀
    id: 'hyogo-025', kind: 'dot', no: '028-25', name: '篠山城跡', pref: '兵庫県', city: '丹波篠山市',
    lat: 35.07325, lng: 135.21772, radius: 400, categories: ['城・史跡', '街並み・港'],
    scene: 'sasayama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '石垣と堀が残る城跡。再建された大書院と城下町',
    welcome: 'ようこそ、篠山城跡へ！',
    item: { id: 'hyogo-025-omiyage', name: '黒枝豆の枝' },
    alt: '堀ぞいの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。須磨の海の水族館の、海の前のシャチのプール
    id: 'hyogo-026', kind: 'dot', no: '028-26', name: '須磨の海の水族館', pref: '兵庫県', city: '神戸市須磨区',
    lat: 34.64417, lng: 135.12861, radius: 300, categories: ['テーマパーク・施設'],
    scene: 'sumasea', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'シャチのショーが見られる、須磨の海ぞいの水族館',
    welcome: 'ようこそ、須磨の海の水族館へ！',
    item: { id: 'hyogo-026-omiyage', name: 'シャチのかぶり物' },
    alt: 'スタジアムのいちばん上の席に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。生野銀山の、石づくりの坑道の入口
    id: 'hyogo-028', kind: 'dot', no: '028-28', name: '生野銀山', pref: '兵庫県', city: '朝来市',
    lat: 35.17168, lng: 134.81965, radius: 300, categories: ['城・史跡', 'テーマパーク・施設'],
    scene: 'ikuno', times: ['day', 'morning', 'evening', 'night'],
    blurb: '江戸時代から続いた銀山。坑道の中を歩ける',
    welcome: 'ようこそ、生野銀山へ！',
    item: { id: 'hyogo-028-omiyage', name: '坑道のカンテラ' },
    alt: '坑道の入口の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。清荒神清澄寺の本堂と、大きな香炉
    id: 'hyogo-029', kind: 'dot', no: '028-29', name: '清荒神清澄寺', pref: '兵庫県', city: '宝塚市',
    lat: 34.82214, lng: 135.35258, radius: 300, categories: ['神社・寺'],
    scene: 'kiyoshikojin', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「荒神さん」と呼ばれる、かまどの神の寺。参道に店が並ぶ',
    welcome: 'ようこそ、清荒神清澄寺へ！',
    item: { id: 'hyogo-029-omiyage', name: 'かまどの火吹き竹' },
    alt: '境内の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。有馬温泉の天神泉源と、古い温泉街
    id: 'hyogo-004', kind: 'dot', no: '028-04', name: '有馬温泉', pref: '兵庫県', city: '神戸市北区',
    lat: 34.798056, lng: 135.2475, radius: 400, categories: ['温泉'],
    scene: 'arima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '六甲山の北側の古い温泉。茶色の「金泉」',
    welcome: 'ようこそ、有馬温泉へ！',
    item: { id: 'hyogo-004-omiyage', name: '炭酸せんべい' },
    alt: '温泉街の坂道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。南京町の広場のあずまやと、赤いちょうちんがならぶ通り
    id: 'hyogo-007', kind: 'dot', no: '028-07', name: '南京町', pref: '兵庫県', city: '神戸市中央区',
    lat: 34.68811, lng: 135.18838, radius: 250, categories: ['食・市場', '街並み・港'],
    scene: 'nankinmachi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '中華料理と屋台の店が並ぶ神戸の中華街',
    welcome: 'ようこそ、南京町へ！',
    item: { id: 'hyogo-007-omiyage', name: '豚まん' },
    alt: '南京町の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。布引の滝（雄滝）と、滝つぼ
    id: 'hyogo-011', kind: 'dot', no: '028-11', name: '布引の滝', pref: '兵庫県', city: '神戸市中央区',
    lat: 34.70774, lng: 135.19457, radius: 300, categories: ['自然・絶景'],
    scene: 'nunobiki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '新幹線の新神戸駅の裏から歩いて行ける滝',
    welcome: 'ようこそ、布引の滝へ！',
    item: { id: 'hyogo-011-omiyage', name: '布引のストール' },
    alt: '滝の前の岩に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。淡路夢舞台の、山の斜面にならぶ百の花壇「百段苑」
    id: 'hyogo-015', kind: 'dot', no: '028-15', name: '淡路夢舞台', pref: '兵庫県', city: '淡路市',
    lat: 34.56148, lng: 135.00878, radius: 400, categories: ['テーマパーク・施設', '自然・絶景'],
    scene: 'yumebutai', times: ['day', 'morning', 'evening', 'night'],
    blurb: '安藤忠雄が設計した建物と、斜面に花壇が並ぶ「百段苑」',
    welcome: 'ようこそ、淡路夢舞台へ！',
    item: { id: 'hyogo-015-omiyage', name: '百段苑の花ポシェット' },
    alt: '百段苑の下の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。つたにおおわれた、甲子園の古い野球場
    id: 'hyogo-017', kind: 'dot', no: '028-17', name: '甲子園の野球場', pref: '兵庫県', city: '西宮市',
    lat: 34.72139, lng: 135.36167, radius: 300, categories: ['テーマパーク・施設'],
    scene: 'koshien', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'つたにおおわれた古い野球場。高校野球の大会で知られる',
    welcome: 'ようこそ、甲子園の野球場へ！',
    item: { id: 'hyogo-017-omiyage', name: 'つたのキャップ' },
    alt: '球場の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。書写山圓教寺の、木の柱にささえられた摩尼殿
    id: 'hyogo-019', kind: 'dot', no: '028-19', name: '書写山圓教寺', pref: '兵庫県', city: '姫路市',
    lat: 34.88877, lng: 134.65909, radius: 500, categories: ['神社・寺', '自然・絶景'],
    scene: 'shosha', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ロープウェイで登る山の上の寺。大きな木の舞台の摩尼殿',
    welcome: 'ようこそ、書写山圓教寺へ！',
    item: { id: 'hyogo-019-omiyage', name: 'ロープウェイのポシェット' },
    alt: '森の石の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。龍野の、白かべとしょうゆ蔵がのこる城下町
    id: 'hyogo-021', kind: 'dot', no: '028-21', name: 'たつの（龍野の城下町）', pref: '兵庫県', city: 'たつの市',
    lat: 34.8688, lng: 134.54483, radius: 400, categories: ['街並み・港', '城・史跡'],
    scene: 'tatsuno', times: ['day', 'morning', 'evening', 'night'],
    blurb: '白壁としょうゆ蔵が残る城下町。童謡「赤とんぼ」の町',
    welcome: 'ようこそ、たつの（龍野の城下町）へ！',
    item: { id: 'hyogo-021-omiyage', name: '赤とんぼの羽' },
    alt: '城下町の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。湯村温泉の、98度の湯がわく荒湯と春来川
    id: 'hyogo-023', kind: 'dot', no: '028-23', name: '湯村温泉', pref: '兵庫県', city: '新温泉町',
    lat: 35.55017, lng: 134.48748, radius: 400, categories: ['温泉'],
    scene: 'yumura', times: ['day', 'morning', 'evening', 'night'],
    blurb: '98度の湯がわく「荒湯」で、温泉たまごをゆでられる温泉地',
    welcome: 'ようこそ、湯村温泉へ！',
    item: { id: 'hyogo-023-omiyage', name: '荒湯の温泉たまご' },
    alt: '春来川ぞいの石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。灘五郷の、焼き杉板と白かべの古い酒蔵と、杉玉
    id: 'hyogo-027', kind: 'dot', no: '028-27', name: '灘の酒蔵（灘五郷）', pref: '兵庫県', city: '神戸市東灘区',
    lat: 34.69404, lng: 135.19104, radius: 500, categories: ['街並み・港', '食・市場'],
    scene: 'nadagogo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '酒蔵が集まる酒どころ。資料館で酒づくりを見られる',
    welcome: 'ようこそ、灘の酒蔵（灘五郷）へ！',
    item: { id: 'hyogo-027-omiyage', name: '酒樽のリュック' },
    alt: '酒蔵の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。尼崎城の白い天守
    id: 'hyogo-030', kind: 'dot', no: '028-30', name: '尼崎城', pref: '兵庫県', city: '尼崎市',
    lat: 34.71438, lng: 135.42056, radius: 300, categories: ['城・史跡'],
    scene: 'amagasaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '2019年に建てなおされた白い天守',
    welcome: 'ようこそ、尼崎城へ！',
    item: { id: 'hyogo-030-omiyage', name: 'しゃちほこクッション' },
    alt: '公園の芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。鏡池ごしに見る、東大寺の大仏殿と中門
    id: 'nara-001', kind: 'dot', no: '029-01', name: '東大寺', pref: '奈良県', city: '奈良市',
    lat: 34.689167, lng: 135.839722, radius: 500, categories: ['神社・寺'],
    scene: 'todaiji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '奈良の大仏と大仏殿。奈良公園のシカ。世界遺産',
    welcome: 'ようこそ、東大寺へ！',
    item: { id: 'nara-001-omiyage', name: '大仏殿の鴟尾かざり' },
    alt: '鏡池のほとりの草地に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。法隆寺の西院伽藍の、五重塔と金堂
    id: 'nara-002', kind: 'dot', no: '029-02', name: '法隆寺', pref: '奈良県', city: '斑鳩町',
    lat: 34.614444, lng: 135.734167, radius: 400, categories: ['神社・寺', '城・史跡'],
    scene: 'horyuji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '世界でもっとも古い木造建築といわれる金堂と五重塔。世界遺産',
    welcome: 'ようこそ、法隆寺へ！',
    item: { id: 'nara-002-omiyage', name: '柿のポシェット' },
    alt: '西院伽藍の白い砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。吉野山の尾根の上の、金峯山寺の蔵王堂と山いちめんの木
    id: 'nara-003', kind: 'dot', no: '029-03', name: '吉野山（金峯山寺）', pref: '奈良県', city: '吉野町',
    lat: 34.368378, lng: 135.858135, radius: 800, categories: ['自然・絶景', '神社・寺'],
    scene: 'yoshino', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山いちめんの桜で知られる。金峯山寺の蔵王堂',
    welcome: 'ようこそ、吉野山（金峯山寺）へ！',
    item: { id: 'nara-003-omiyage', name: '千本桜の花かんむり' },
    alt: '花矢倉の展望台に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。春日大社の朱色の南門と、苔むした石灯籠の並び
    id: 'nara-004', kind: 'dot', no: '029-04', name: '春日大社', pref: '奈良県', city: '奈良市',
    lat: 34.681336, lng: 135.848348, radius: 400, categories: ['神社・寺'],
    scene: 'kasuga', times: ['day', 'morning', 'evening', 'night'],
    blurb: '朱色の社殿とたくさんの灯籠。世界遺産',
    welcome: 'ようこそ、春日大社へ！',
    item: { id: 'nara-004-omiyage', name: '吊り灯籠のランタン' },
    alt: '南門の前の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大きな石を積んだ、飛鳥の石舞台古墳
    id: 'nara-005', kind: 'dot', no: '029-05', name: '石舞台古墳', pref: '奈良県', city: '明日香村',
    lat: 34.466849, lng: 135.826144, radius: 250, categories: ['城・史跡'],
    scene: 'ishibutai', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大きな石を積んだ古墳。飛鳥の目印',
    welcome: 'ようこそ、石舞台古墳へ！',
    item: { id: 'nara-005-omiyage', name: '石舞台のリュック' },
    alt: '芝生の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。奈良公園の鷺池にうかぶ六角形のお堂、浮見堂
    id: 'nara-006', kind: 'dot', no: '029-06', name: '奈良公園（浮見堂）', pref: '奈良県', city: '奈良市',
    lat: 34.68545, lng: 135.84341, radius: 300, categories: ['自然・絶景'],
    scene: 'ukimido', times: ['day', 'morning', 'evening', 'night'],
    blurb: '鷺池に浮かぶ六角形のお堂。まわりにシカ',
    welcome: 'ようこそ、奈良公園（浮見堂）へ！',
    item: { id: 'nara-006-omiyage', name: '鹿の角カチューシャ' },
    alt: '鷺池のほとりに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。猿沢池ごしに見る、興福寺の五重塔と柳
    id: 'nara-007', kind: 'dot', no: '029-07', name: '興福寺', pref: '奈良県', city: '奈良市',
    lat: 34.68321, lng: 135.8313, radius: 400, categories: ['神社・寺'],
    scene: 'kofukunara', times: ['day', 'morning', 'evening', 'night'],
    blurb: '猿沢池のそばの寺。国宝の五重塔と阿修羅像。世界遺産',
    welcome: 'ようこそ、興福寺へ！',
    item: { id: 'nara-007-omiyage', name: '南円堂の藤の花房' },
    alt: '猿沢池のほとりの石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。格子の町家がならぶ、ならまちの細い通り
    id: 'nara-008', kind: 'dot', no: '029-08', name: 'ならまち', pref: '奈良県', city: '奈良市',
    lat: 34.67584, lng: 135.82998, radius: 400, categories: ['街並み・港'],
    scene: 'naramachi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '格子の町家が並ぶ古い町並み。元興寺のまわり',
    welcome: 'ようこそ、ならまちへ！',
    item: { id: 'nara-008-omiyage', name: '蚊帳生地のストール' },
    alt: 'ならまちの細い通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。若草山の山頂から見下ろす、大仏殿の屋根と奈良の街
    id: 'nara-009', kind: 'dot', no: '029-09', name: '若草山（山頂）', pref: '奈良県', city: '奈良市',
    lat: 34.69111, lng: 135.85444, radius: 400, categories: ['夜景', '自然・絶景'],
    scene: 'wakakusa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '芝生の山。山頂から奈良の街と大仏殿を見下ろす',
    welcome: 'ようこそ、若草山（山頂）へ！',
    item: { id: 'nara-009-omiyage', name: '三笠山のスカーフ' },
    alt: '山頂の芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。薬師寺の金堂と、東塔・西塔の2つの三重塔
    id: 'nara-010', kind: 'dot', no: '029-10', name: '薬師寺', pref: '奈良県', city: '奈良市',
    lat: 34.66836, lng: 135.78431, radius: 400, categories: ['神社・寺'],
    scene: 'yakushiji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '東塔と西塔の2つの三重塔が並ぶ寺。世界遺産',
    welcome: 'ようこそ、薬師寺へ！',
    item: { id: 'nara-010-omiyage', name: 'ふたつの塔のヘアピン' },
    alt: '白い砂利の庭に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。唐招提寺の、太い柱がならぶ金堂
    id: 'nara-011', kind: 'dot', no: '029-11', name: '唐招提寺', pref: '奈良県', city: '奈良市',
    lat: 34.67559, lng: 135.78483, radius: 300, categories: ['神社・寺'],
    scene: 'toshodaiji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '鑑真が開いた寺。太い柱が並ぶ国宝の金堂。世界遺産',
    welcome: 'ようこそ、唐招提寺へ！',
    item: { id: 'nara-011-omiyage', name: 'ハートのうちわ' },
    alt: '南大門からの砂利の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。平城宮跡の広い原っぱと、復元された朱色の大極殿
    id: 'nara-012', kind: 'dot', no: '029-12', name: '平城宮跡（大極殿）', pref: '奈良県', city: '奈良市',
    lat: 34.69111, lng: 135.79556, radius: 600, categories: ['城・史跡'],
    scene: 'heijokyu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '奈良時代の都の宮殿の跡。復元された大極殿と朱雀門',
    welcome: 'ようこそ、平城宮跡（大極殿）へ！',
    item: { id: 'nara-012-omiyage', name: '朱雀の赤い羽' },
    alt: '宮跡の広い原っぱに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。長谷寺の、屋根つきの長い石段（登廊）とつり灯籠
    id: 'nara-013', kind: 'dot', no: '029-13', name: '長谷寺', pref: '奈良県', city: '桜井市',
    lat: 34.53583, lng: 135.90694, radius: 400, categories: ['神社・寺'],
    scene: 'hasenara', times: ['day', 'morning', 'evening', 'night'],
    blurb: '屋根つきの長い石段の登廊と、木の舞台の本堂',
    welcome: 'ようこそ、長谷寺へ！',
    item: { id: 'nara-013-omiyage', name: 'ぼたんの花かんざし' },
    alt: '登廊の下の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。室生寺の、杉の森の中の小さな五重塔
    id: 'nara-014', kind: 'dot', no: '029-14', name: '室生寺', pref: '奈良県', city: '宇陀市',
    lat: 34.53789, lng: 136.04062, radius: 400, categories: ['神社・寺', '自然・絶景'],
    scene: 'muroji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「女人高野」と呼ばれる山の寺。小さな国宝の五重塔',
    welcome: 'ようこそ、室生寺へ！',
    item: { id: 'nara-014-omiyage', name: 'しゃくなげのブーケ' },
    alt: '石段の下に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大神神社の大鳥居と、うしろの三輪山
    id: 'nara-015', kind: 'dot', no: '029-15', name: '大神神社', pref: '奈良県', city: '桜井市',
    lat: 34.5291, lng: 135.85305, radius: 400, categories: ['神社・寺'],
    scene: 'omiwa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '三輪山そのものをご神体とする神社。大きな鳥居',
    welcome: 'ようこそ、大神神社へ！',
    item: { id: 'nara-015-omiyage', name: '杉玉のポシェット' },
    alt: '参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。談山神社の、もみじにかこまれた木の十三重塔
    id: 'nara-016', kind: 'dot', no: '029-16', name: '談山神社', pref: '奈良県', city: '桜井市',
    lat: 34.46581, lng: 135.86165, radius: 300, categories: ['神社・寺', '自然・絶景'],
    scene: 'tanzan', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山の中の神社。木造の十三重塔ともみじ',
    welcome: 'ようこそ、談山神社へ！',
    item: { id: 'nara-016-omiyage', name: '蹴鞠のまり' },
    alt: '境内の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。橿原神宮の外拝殿と、うしろの畝傍山
    id: 'nara-017', kind: 'dot', no: '029-17', name: '橿原神宮', pref: '奈良県', city: '橿原市',
    lat: 34.48802, lng: 135.78758, radius: 400, categories: ['神社・寺'],
    scene: 'kashihara', times: ['day', 'morning', 'evening', 'night'],
    blurb: '畝傍山のふもと、神武天皇をまつる広い神宮',
    welcome: 'ようこそ、橿原神宮へ！',
    item: { id: 'nara-017-omiyage', name: '金のとびのブローチ' },
    alt: '白い砂利の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。江戸時代の町家が残る、今井町の通り
    id: 'nara-018', kind: 'dot', no: '029-18', name: '今井町', pref: '奈良県', city: '橿原市',
    lat: 34.5071, lng: 135.78651, radius: 400, categories: ['街並み・港'],
    scene: 'imaicho', times: ['day', 'morning', 'evening', 'night'],
    blurb: '江戸時代の町家が多く残る、堀にかこまれた寺内町',
    welcome: 'ようこそ、今井町へ！',
    item: { id: 'nara-018-omiyage', name: '町家の行灯' },
    alt: '今井町の細い通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。飛鳥寺の本堂と、入鹿の首塚の五輪塔
    id: 'nara-019', kind: 'dot', no: '029-19', name: '飛鳥寺（飛鳥大仏）', pref: '奈良県', city: '明日香村',
    lat: 34.47873, lng: 135.82021, radius: 250, categories: ['神社・寺', '城・史跡'],
    scene: 'asukadera', times: ['day', 'morning', 'evening', 'night'],
    blurb: '飛鳥時代に建った寺。飛鳥大仏がまつられている',
    welcome: 'ようこそ、飛鳥寺（飛鳥大仏）へ！',
    item: { id: 'nara-019-omiyage', name: '飛鳥のいにしえ鍋' },
    alt: '田んぼのあぜ道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。十津川の谷にかかる、長い谷瀬の吊り橋
    id: 'nara-020', kind: 'dot', no: '029-20', name: '谷瀬の吊り橋', pref: '奈良県', city: '十津川村',
    lat: 34.10129, lng: 135.76312, radius: 300, categories: ['自然・絶景'],
    scene: 'tanize', times: ['day', 'morning', 'evening', 'night'],
    blurb: '十津川にかかる長さ297mの生活用の吊り橋',
    welcome: 'ようこそ、谷瀬の吊り橋へ！',
    item: { id: 'nara-020-omiyage', name: '山のしょいこ' },
    alt: '高い川岸の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。十津川温泉の足湯と、エメラルド色の湖
    id: 'nara-021', kind: 'dot', no: '029-21', name: '十津川温泉', pref: '奈良県', city: '十津川村',
    lat: 33.94097, lng: 135.76864, radius: 500, categories: ['温泉'],
    scene: 'totsukawa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山の奥の、源泉かけ流しの温泉',
    welcome: 'ようこそ、十津川温泉へ！',
    item: { id: 'nara-021-omiyage', name: '柚子のゆべし' },
    alt: '足湯のわきの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。洞川温泉の、ちょうちんがならぶ木造の宿の通り
    id: 'nara-022', kind: 'dot', no: '029-22', name: '洞川温泉', pref: '奈良県', city: '天川村',
    lat: 34.26869, lng: 135.87986, radius: 400, categories: ['温泉', '街並み・港'],
    scene: 'dorogawa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大峯山のふもとの、木造の旅館が並ぶ温泉街',
    welcome: 'ようこそ、洞川温泉へ！',
    item: { id: 'nara-022-omiyage', name: '洞川の宿の提灯' },
    alt: '温泉街の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。曽爾高原の、山いちめんのすすきとお亀池
    id: 'nara-023', kind: 'dot', no: '029-23', name: '曽爾高原', pref: '奈良県', city: '曽爾村',
    lat: 34.52022, lng: 136.16206, radius: 500, categories: ['自然・絶景'],
    scene: 'soni', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山の斜面いちめんにススキが広がる高原',
    welcome: 'ようこそ、曽爾高原へ！',
    item: { id: 'nara-023-omiyage', name: 'ススキの穂の束' },
    alt: '高原の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。生駒山の上の古い遊園地の、飛行機の乗り物の塔と観覧車
    id: 'nara-024', kind: 'dot', no: '029-24', name: '生駒山上遊園地', pref: '奈良県', city: '生駒市',
    lat: 34.67956, lng: 135.67886, radius: 400, categories: ['テーマパーク・施設', '夜景'],
    scene: 'ikomasanjo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '生駒山の上の古い遊園地。大阪と奈良の両方を見わたす',
    welcome: 'ようこそ、生駒山上遊園地へ！',
    item: { id: 'nara-024-omiyage', name: '飛行塔の飛行帽' },
    alt: '遊園地の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。宝山寺の、大きな岩山の前にたつお堂と石灯籠の石段
    id: 'nara-025', kind: 'dot', no: '029-25', name: '宝山寺', pref: '奈良県', city: '生駒市',
    lat: 34.68431, lng: 135.68621, radius: 300, categories: ['神社・寺'],
    scene: 'hozanji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「生駒の聖天さん」。岩山を背にした寺。参道は石段',
    welcome: 'ようこそ、宝山寺へ！',
    item: { id: 'nara-025-omiyage', name: '宝の巾着' },
    alt: '石段の下に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。信貴山朝護孫子寺の大きな張り子の虎と、のぼりの参道
    id: 'nara-026', kind: 'dot', no: '029-26', name: '信貴山朝護孫子寺', pref: '奈良県', city: '平群町',
    lat: 34.6094, lng: 135.67, radius: 400, categories: ['神社・寺'],
    scene: 'shigisan', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大きな張り子の虎がいる、毘沙門天の寺',
    welcome: 'ようこそ、信貴山朝護孫子寺へ！',
    item: { id: 'nara-026-omiyage', name: '張り子の大とら' },
    alt: '参道の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大和葛城山の山頂の、つつじの株がならぶ斜面
    id: 'nara-027', kind: 'dot', no: '029-27', name: '大和葛城山', pref: '奈良県', city: '御所市',
    lat: 34.45849, lng: 135.68697, radius: 500, categories: ['自然・絶景'],
    scene: 'katsuragi', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ロープウェイで登る山。5月は山頂がツツジで赤くなる',
    welcome: 'ようこそ、大和葛城山へ！',
    item: { id: 'nara-027-omiyage', name: 'ツツジのストール' },
    alt: '山頂の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。當麻寺の本堂と、東と西の2つの三重塔
    id: 'nara-028', kind: 'dot', no: '029-28', name: '當麻寺', pref: '奈良県', city: '葛城市',
    lat: 34.51608, lng: 135.69464, radius: 300, categories: ['神社・寺'],
    scene: 'taimadera', times: ['day', 'morning', 'evening', 'night'],
    blurb: '東と西の2つの三重塔が残る寺。ぼたんの名所',
    welcome: 'ようこそ、當麻寺へ！',
    item: { id: 'nara-028-omiyage', name: '蓮糸のショール' },
    alt: '境内の砂利の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。郡山城跡の堀と石垣、追手門と追手向櫓
    id: 'nara-029', kind: 'dot', no: '029-29', name: '郡山城跡', pref: '奈良県', city: '大和郡山市',
    lat: 34.65192, lng: 135.77894, radius: 400, categories: ['城・史跡'],
    scene: 'koriyama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '石垣と堀が残る城跡。金魚の町',
    welcome: 'ようこそ、郡山城跡へ！',
    item: { id: 'nara-029-omiyage', name: '金魚のちょうちん' },
    alt: '堀ぞいの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大台ケ原の、深い谷につき出た大蛇嵓の岩
    id: 'nara-030', kind: 'dot', no: '029-30', name: '大台ケ原', pref: '奈良県', city: '上北山村',
    lat: 34.11, lng: 136.03, radius: 500, categories: ['自然・絶景'],
    scene: 'odaigahara', times: ['day', 'morning', 'evening', 'night'],
    blurb: '雨の多い山の上の高原。断崖の大蛇嵓',
    welcome: 'ようこそ、大台ケ原へ！',
    item: { id: 'nara-030-omiyage', name: '雨つぶのレインハット' },
    alt: '尾根の岩の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。木にかこまれた、白い板かべと赤い屋根の札幌市時計台
    id: 'hokkaido-001', kind: 'dot', no: '001-01', name: '札幌市時計台', pref: '北海道', city: '札幌市中央区',
    lat: 43.062602, lng: 141.353681, radius: 200, categories: ['城・史跡', '街並み・港'],
    scene: 'tokeidai', times: ['day', 'morning', 'evening', 'night'],
    blurb: '札幌農学校の演武場として1878年に建った、白い壁と赤い屋根の時計台',
    welcome: 'ようこそ、札幌市時計台へ！',
    item: { id: 'hokkaido-001-omiyage', name: '時計台の髪どめ' },
    alt: '時計台の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。函館山の山頂から見下ろす、両側を海にはさまれた函館の街
    id: 'hokkaido-002', kind: 'dot', no: '001-02', name: '函館山（山頂展望台）', pref: '北海道', city: '函館市',
    lat: 41.758889, lng: 140.704444, radius: 300, categories: ['夜景', '自然・絶景'],
    scene: 'hakodateyama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '函館の街と両側の海を見下ろす山。夜景で知られる。ロープウェイで登れる',
    welcome: 'ようこそ、函館山（山頂展望台）へ！',
    item: { id: 'hokkaido-002-omiyage', name: '夜景のランタン' },
    alt: '山頂の展望台に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。石づくりの倉庫がならぶ小樽運河と、ガス灯の遊歩道
    id: 'hokkaido-003', kind: 'dot', no: '001-03', name: '小樽運河', pref: '北海道', city: '小樽市',
    lat: 43.199722, lng: 141.001667, radius: 300, categories: ['街並み・港', '夜景'],
    scene: 'otaruunga', times: ['day', 'morning', 'evening', 'night'],
    blurb: '石造りの倉庫が並ぶ運河。夕方からガス灯がともる',
    welcome: 'ようこそ、小樽運河へ！',
    item: { id: 'hokkaido-003-omiyage', name: '浮き玉のポシェット' },
    alt: '運河ぞいの石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。黄色や白の岩はだがむき出しの、登別温泉の地獄谷
    id: 'hokkaido-004', kind: 'dot', no: '001-04', name: '登別温泉（地獄谷）', pref: '北海道', city: '登別市',
    lat: 42.495056, lng: 141.144056, radius: 400, categories: ['温泉', '自然・絶景'],
    scene: 'jigokudani', times: ['day', 'morning', 'evening', 'night'],
    blurb: '湯けむりの上がる地獄谷で知られる温泉地',
    welcome: 'ようこそ、登別温泉（地獄谷）へ！',
    item: { id: 'hokkaido-004-omiyage', name: 'ひぐまの耳つき帽' },
    alt: '展望のデッキに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。青い水の中に枯れた木が立つ、美瑛の青い池
    id: 'hokkaido-005', kind: 'dot', no: '001-05', name: '青い池（白金青い池）', pref: '北海道', city: '美瑛町',
    lat: 43.493583, lng: 142.614028, radius: 250, categories: ['自然・絶景'],
    scene: 'aoiike', times: ['day', 'morning', 'evening', 'night'],
    blurb: '立ち枯れの木が並ぶ青い池',
    welcome: 'ようこそ、青い池（白金青い池）へ！',
    item: { id: 'hokkaido-005-omiyage', name: '青い池のかさ' },
    alt: '池のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大通公園の噴水と花だん、さっぽろテレビ塔
    id: 'hokkaido-006', kind: 'dot', no: '001-06', name: '大通公園', pref: '北海道', city: '札幌市中央区',
    lat: 43.05972, lng: 141.34639, radius: 500, categories: ['街並み・港', '自然・絶景'],
    scene: 'odorikoen', times: ['day', 'morning', 'evening', 'night'],
    blurb: '札幌の街の真ん中を東西に約1.5km続く公園。端にさっぽろテレビ塔',
    welcome: 'ようこそ、大通公園へ！',
    item: { id: 'hokkaido-006-omiyage', name: 'ライラックの花の枝' },
    alt: '公園のまんなかの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。赤れんがの北海道庁旧本庁舎と、前庭の池
    id: 'hokkaido-007', kind: 'dot', no: '001-07', name: '北海道庁旧本庁舎（赤れんが庁舎）', pref: '北海道', city: '札幌市中央区',
    lat: 43.06394, lng: 141.348, radius: 200, categories: ['城・史跡'],
    scene: 'akarengadocho', times: ['day', 'morning', 'evening', 'night'],
    blurb: '1888年にできた赤れんがの洋風の庁舎。前庭に池と木々',
    welcome: 'ようこそ、北海道庁旧本庁舎（赤れんが庁舎）へ！',
    item: { id: 'hokkaido-007-omiyage', name: '赤れんがのブローチ' },
    alt: '前庭のれんがの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。かにやいくら、うにがならぶ札幌の二条市場
    id: 'hokkaido-008', kind: 'dot', no: '001-08', name: '二条市場', pref: '北海道', city: '札幌市中央区',
    lat: 43.05831, lng: 141.35847, radius: 200, categories: ['食・市場'],
    scene: 'nijoichiba', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'カニやウニなどの店と食堂が並ぶ札幌の街なかの市場',
    welcome: 'ようこそ、二条市場へ！',
    item: { id: 'hokkaido-008-omiyage', name: '毛ガニの帽子' },
    alt: '市場の前の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。かにや貝の店がずらりとならぶ、札幌の場外市場
    id: 'hokkaido-009', kind: 'dot', no: '001-09', name: '札幌場外市場', pref: '北海道', city: '札幌市中央区',
    lat: 43.07317, lng: 141.32094, radius: 250, categories: ['食・市場'],
    scene: 'jogaiichiba', times: ['day', 'morning', 'evening', 'night'],
    blurb: '中央卸売市場のとなりに海産物の店と食堂が集まる市場',
    welcome: 'ようこそ、札幌場外市場へ！',
    item: { id: 'hokkaido-009-omiyage', name: 'メロンのポシェット' },
    alt: '市場の前の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。色とりどりのネオンの看板がかさなる、すすきの交差点
    id: 'hokkaido-010', kind: 'dot', no: '001-10', name: 'すすきの（すすきの交差点）', pref: '北海道', city: '札幌市中央区',
    lat: 43.0549, lng: 141.35338, radius: 300, categories: ['夜景', '食・市場'],
    scene: 'susukino', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ネオンの看板が並ぶ北日本有数の繁華街。ラーメン横丁がある',
    welcome: 'ようこそ、すすきの（すすきの交差点）へ！',
    item: { id: 'hokkaido-010-omiyage', name: 'ネオンのサングラス' },
    alt: '交差点の歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。藻岩山の山頂の「幸せの鐘」と、見下ろす札幌の街
    id: 'hokkaido-011', kind: 'dot', no: '001-11', name: '藻岩山（山頂展望台）', pref: '北海道', city: '札幌市南区',
    lat: 43.01903, lng: 141.33041, radius: 300, categories: ['夜景', '自然・絶景'],
    scene: 'moiwayama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '札幌の街を見下ろす山。ロープウェイとミニケーブルカーで山頂へ',
    welcome: 'ようこそ、藻岩山（山頂展望台）へ！',
    item: { id: 'hokkaido-011-omiyage', name: 'ゴンドラの手さげ' },
    alt: '山頂の展望台に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。円山の森にかこまれた、木のつくりの北海道神宮
    id: 'hokkaido-012', kind: 'dot', no: '001-12', name: '北海道神宮', pref: '北海道', city: '札幌市中央区',
    lat: 43.05423, lng: 141.3077, radius: 300, categories: ['神社・寺'],
    scene: 'hokkaidojingu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '円山公園のとなりの森の中の神社。北海道の総鎮守',
    welcome: 'ようこそ、北海道神宮へ！',
    item: { id: 'hokkaido-012-omiyage', name: '桜と梅のかんざし' },
    alt: '参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。モエレ沼公園のガラスのピラミッドと、円すい形のモエレ山
    id: 'hokkaido-013', kind: 'dot', no: '001-13', name: 'モエレ沼公園', pref: '北海道', city: '札幌市東区',
    lat: 43.12447, lng: 141.42991, radius: 600, categories: ['テーマパーク・施設', '自然・絶景'],
    scene: 'moerenuma', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'イサム・ノグチが設計した公園。ガラスのピラミッドと山',
    welcome: 'ようこそ、モエレ沼公園へ！',
    item: { id: 'hokkaido-013-omiyage', name: 'ピラミッドのリュック' },
    alt: '広い芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。定山渓温泉の、豊平川にかかる赤いつり橋（二見吊橋）
    id: 'hokkaido-014', kind: 'dot', no: '001-14', name: '定山渓温泉', pref: '北海道', city: '札幌市南区',
    lat: 42.96528, lng: 141.1625, radius: 600, categories: ['温泉'],
    scene: 'jozankei', times: ['day', 'morning', 'evening', 'night'],
    blurb: '豊平川の渓谷にそった札幌の奥座敷の温泉街',
    welcome: 'ようこそ、定山渓温泉へ！',
    item: { id: 'hokkaido-014-omiyage', name: 'かっぱのお面' },
    alt: '川ぞいの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。小樽の古いれんがのオルゴールの店と、蒸気時計
    id: 'hokkaido-015', kind: 'dot', no: '001-15', name: '小樽のオルゴールの店（堺町通り）', pref: '北海道', city: '小樽市',
    lat: 43.1906, lng: 141.00777, radius: 250, categories: ['街並み・港', 'テーマパーク・施設'],
    scene: 'orgeldo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '石造りの建物のオルゴール店。前に蒸気時計。堺町通りの端',
    welcome: 'ようこそ、小樽のオルゴールの店（堺町通り）へ！',
    item: { id: 'hokkaido-015-omiyage', name: 'オルゴールの小箱' },
    alt: '建物の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。余市の、石づくりのウイスキー蒸溜所の正門と赤い屋根
    id: 'hokkaido-016', kind: 'dot', no: '001-16', name: '余市のウイスキー蒸溜所', pref: '北海道', city: '余市町',
    lat: 43.1875, lng: 140.79167, radius: 300, categories: ['テーマパーク・施設', '城・史跡'],
    scene: 'yoichi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '赤い屋根の石の建物がならぶ、古いウイスキーの蒸溜所',
    welcome: 'ようこそ、余市のウイスキー蒸溜所へ！',
    item: { id: 'hokkaido-016-omiyage', name: 'ポットスチルの水筒' },
    alt: '正門の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。海に長くつき出た積丹の神威岬と、神威岩
    id: 'hokkaido-017', kind: 'dot', no: '001-17', name: '神威岬', pref: '北海道', city: '積丹町',
    lat: 43.33329, lng: 140.34721, radius: 500, categories: ['自然・絶景'],
    scene: 'kamuimisaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '積丹半島の先の岬。尾根の遊歩道の先に神威岩と青い海',
    welcome: 'ようこそ、神威岬へ！',
    item: { id: 'hokkaido-017-omiyage', name: '積丹ブルーのうきわ' },
    alt: '尾根の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。かにやいか、うにの店がならぶ函館朝市
    id: 'hokkaido-018', kind: 'dot', no: '001-18', name: '函館朝市', pref: '北海道', city: '函館市',
    lat: 41.77255, lng: 140.72538, radius: 300, categories: ['食・市場'],
    scene: 'hakodateasaichi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '函館駅のそばの朝市。海鮮の店と朝ごはんの丼の店が並ぶ',
    welcome: 'ようこそ、函館朝市へ！',
    item: { id: 'hokkaido-018-omiyage', name: 'いかの帽子' },
    alt: '市場の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。函館の港にならぶ赤レンガ倉庫と、うしろの函館山
    id: 'hokkaido-019', kind: 'dot', no: '001-19', name: '函館港の赤レンガ倉庫', pref: '北海道', city: '函館市',
    lat: 41.76614, lng: 140.71757, radius: 300, categories: ['街並み・港', '夜景'],
    scene: 'kanemori', times: ['day', 'morning', 'evening', 'night'],
    blurb: '函館港にそった赤れんがの倉庫群。中は店とレストラン',
    welcome: 'ようこそ、函館港の赤レンガ倉庫へ！',
    item: { id: 'hokkaido-019-omiyage', name: 'れんが倉庫のかばん' },
    alt: '岸壁の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。タワーの上から見下ろす、星の形の五稜郭
    id: 'hokkaido-020', kind: 'dot', no: '001-20', name: '五稜郭（五稜郭タワー）', pref: '北海道', city: '函館市',
    lat: 41.79694, lng: 140.75694, radius: 500, categories: ['城・史跡', '自然・絶景'],
    scene: 'goryokaku', times: ['day', 'morning', 'evening', 'night'],
    blurb: '星の形の西洋式の城あと。となりのタワーから形が見える',
    welcome: 'ようこそ、五稜郭（五稜郭タワー）へ！',
    item: { id: 'hokkaido-020-omiyage', name: '星形のブローチ' },
    alt: 'タワーの展望室に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。函館の港までまっすぐ下る八幡坂
    id: 'hokkaido-021', kind: 'dot', no: '001-21', name: '八幡坂', pref: '北海道', city: '函館市',
    lat: 41.76472, lng: 140.71274, radius: 250, categories: ['街並み・港'],
    scene: 'hachimanzaka', times: ['day', 'morning', 'evening', 'night'],
    blurb: '函館港へまっすぐ下る石畳の坂。元町の教会群のそば',
    welcome: 'ようこそ、八幡坂へ！',
    item: { id: 'hokkaido-021-omiyage', name: '港のセーラーえり' },
    alt: '坂の上の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。湯の川温泉の、電停のそばの足湯
    id: 'hokkaido-022', kind: 'dot', no: '001-22', name: '湯の川温泉', pref: '北海道', city: '函館市',
    lat: 41.78004, lng: 140.78517, radius: 600, categories: ['温泉'],
    scene: 'yunokawa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '函館空港に近い海ぞいの温泉街。熱帯植物園のサルの温泉',
    welcome: 'ようこそ、湯の川温泉へ！',
    item: { id: 'hokkaido-022-omiyage', name: '湯ざるのぬいぐるみ' },
    alt: '足湯の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大沼の湖にうかぶ小さな島と、駒ヶ岳
    id: 'hokkaido-023', kind: 'dot', no: '001-23', name: '大沼公園', pref: '北海道', city: '七飯町',
    lat: 41.98085, lng: 140.67008, radius: 500, categories: ['自然・絶景'],
    scene: 'onumakoen', times: ['day', 'morning', 'evening', 'night'],
    blurb: '駒ヶ岳を背に小島の浮かぶ大沼。橋でつながる島めぐりの道',
    welcome: 'ようこそ、大沼公園へ！',
    item: { id: 'hokkaido-023-omiyage', name: '駒ヶ岳のカチューシャ' },
    alt: '湖のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。白いかべに銅の屋根の松前城と、石垣
    id: 'hokkaido-024', kind: 'dot', no: '001-24', name: '松前城', pref: '北海道', city: '松前町',
    lat: 41.42983, lng: 140.10839, radius: 400, categories: ['城・史跡'],
    scene: 'matsumaejo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日本の北のはしの城下町の城。復元の天守と桜の公園',
    welcome: 'ようこそ、松前城へ！',
    item: { id: 'hokkaido-024-omiyage', name: '松前の天守の髪どめ' },
    alt: '城の公園の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。洞爺湖にうかぶ中島と、遠くの羊蹄山
    id: 'hokkaido-025', kind: 'dot', no: '001-25', name: '洞爺湖温泉', pref: '北海道', city: '洞爺湖町',
    lat: 42.56417, lng: 140.81778, radius: 600, categories: ['温泉', '自然・絶景'],
    scene: 'toyako', times: ['day', 'morning', 'evening', 'night'],
    blurb: '洞爺湖の南の岸の温泉街。湖に中島が浮かぶ',
    welcome: 'ようこそ、洞爺湖温泉へ！',
    item: { id: 'hokkaido-025-omiyage', name: '湖の花火うちわ' },
    alt: '湖畔の遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。赤茶色の岩はだがむき出しの、昭和新山
    id: 'hokkaido-026', kind: 'dot', no: '001-26', name: '昭和新山', pref: '北海道', city: '壮瞥町',
    lat: 42.5425, lng: 140.86444, radius: 400, categories: ['自然・絶景'],
    scene: 'showashinzan', times: ['day', 'morning', 'evening', 'night'],
    blurb: '1940年代に畑がもり上がってできた赤い火山。有珠山ロープウェイの駅がある',
    welcome: 'ようこそ、昭和新山へ！',
    item: { id: 'hokkaido-026-omiyage', name: '赤い火山の帽子' },
    alt: 'ふもとの広場の草地に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。支笏湖の赤い鉄の橋（山線鉄橋）と、風不死岳・樽前山
    id: 'hokkaido-027', kind: 'dot', no: '001-27', name: '支笏湖（支笏湖温泉）', pref: '北海道', city: '千歳市',
    lat: 42.75, lng: 141.33333, radius: 500, categories: ['自然・絶景', '温泉'],
    scene: 'shikotsuko', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山に囲まれた深く澄んだカルデラ湖。湖畔に赤い山線鉄橋',
    welcome: 'ようこそ、支笏湖（支笏湖温泉）へ！',
    item: { id: 'hokkaido-027-omiyage', name: '氷濤のかんむり' },
    alt: '湖畔の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。高いがけの先に白い灯台が立つ、室蘭の地球岬
    id: 'hokkaido-028', kind: 'dot', no: '001-28', name: '地球岬', pref: '北海道', city: '室蘭市',
    lat: 42.30167, lng: 141.00194, radius: 300, categories: ['自然・絶景'],
    scene: 'chikyumisaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高い崖と白い灯台、太平洋が丸く見える室蘭の岬',
    welcome: 'ようこそ、地球岬へ！',
    item: { id: 'hokkaido-028-omiyage', name: '地球のビーチボール' },
    alt: '展望台に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。ウポポイの、かやぶきのチセ（アイヌの家）とポロト湖
    id: 'hokkaido-029', kind: 'dot', no: '001-29', name: 'ウポポイ（民族共生象徴空間）', pref: '北海道', city: '白老町',
    lat: 42.56028, lng: 141.36553, radius: 500, categories: ['テーマパーク・施設', '城・史跡'],
    scene: 'upopoy', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'アイヌ文化の博物館と、伝統のおどりや家を見られる施設',
    welcome: 'ようこそ、ウポポイ（民族共生象徴空間）へ！',
    item: { id: 'hokkaido-029-omiyage', name: 'アイヌ文様のポーチ' },
    alt: '湖のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。海へ長くのびる岩の列と、白い灯台の襟裳岬
    id: 'hokkaido-030', kind: 'dot', no: '001-30', name: '襟裳岬', pref: '北海道', city: 'えりも町',
    lat: 41.92461, lng: 143.24909, radius: 400, categories: ['自然・絶景'],
    scene: 'erimomisaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日高山脈が海へ落ちる岬。岩礁が沖へ続き、アザラシがいる',
    welcome: 'ようこそ、襟裳岬へ！',
    item: { id: 'hokkaido-030-omiyage', name: 'アザラシのぬいぐるみ' },
    alt: '岬の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。旭山動物園のぺんぎん館と、ペンギンのプール
    id: 'hokkaido-031', kind: 'dot', no: '001-31', name: '旭山動物園', pref: '北海道', city: '旭川市',
    lat: 43.76805, lng: 142.47978, radius: 400, categories: ['テーマパーク・施設'],
    scene: 'asahiyamazoo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '動物の動きを見せる展示で知られる動物園。ペンギンの散歩',
    welcome: 'ようこそ、旭山動物園へ！',
    item: { id: 'hokkaido-031-omiyage', name: 'ペンギンのリュック' },
    alt: '園内の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。柱のような岩のがけを落ちる、層雲峡の銀河の滝と流星の滝
    id: 'hokkaido-032', kind: 'dot', no: '001-32', name: '層雲峡', pref: '北海道', city: '上川町',
    lat: 43.7284, lng: 142.95, radius: 600, categories: ['自然・絶景', '温泉'],
    scene: 'sounkyo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大雪山の柱のような崖が続く峡谷と温泉街。銀河・流星の滝',
    welcome: 'ようこそ、層雲峡へ！',
    item: { id: 'hokkaido-032-omiyage', name: '氷瀑の氷のつえ' },
    alt: '滝を見る広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。北海道でいちばん高い旭岳と、山をうつす姿見の池
    id: 'hokkaido-033', kind: 'dot', no: '001-33', name: '旭岳（ロープウェイ姿見駅）', pref: '北海道', city: '東川町',
    lat: 43.66389, lng: 142.85472, radius: 400, categories: ['自然・絶景'],
    scene: 'asahidake', times: ['day', 'morning', 'evening', 'night'],
    blurb: '北海道でいちばん高い山。ロープウェイで上がると噴気と池の散策路',
    welcome: 'ようこそ、旭岳（ロープウェイ姿見駅）へ！',
    item: { id: 'hokkaido-033-omiyage', name: 'ナキウサギの耳あて' },
    alt: '姿見の池のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。中富良野の丘のラベンダー畑と、十勝岳の山なみ
    id: 'hokkaido-034', kind: 'dot', no: '001-34', name: '中富良野のラベンダー農園', pref: '北海道', city: '中富良野町',
    lat: 43.41889, lng: 142.42658, radius: 400, categories: ['自然・絶景'],
    scene: 'lavenderfarm', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ラベンダー畑で知られる花の農園',
    welcome: 'ようこそ、中富良野のラベンダー農園へ！',
    item: { id: 'hokkaido-034-omiyage', name: 'ラベンダーの花たば' },
    alt: '花畑のはしの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。美瑛の丘に花の帯がつづく、広い花畑
    id: 'hokkaido-035', kind: 'dot', no: '001-35', name: '美瑛の丘の花畑', pref: '北海道', city: '美瑛町',
    lat: 43.52914, lng: 142.46436, radius: 500, categories: ['自然・絶景'],
    scene: 'shikisai', times: ['day', 'morning', 'evening', 'night'],
    blurb: '美瑛の丘に色ちがいの花が帯のように植えられた花畑',
    welcome: 'ようこそ、美瑛の丘の花畑へ！',
    item: { id: 'hokkaido-035-omiyage', name: '花の帯のスカーフ' },
    alt: '丘の上の草の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。茶色いモール温泉の足湯と、十勝川にかかる白い橋、日高山脈
    id: 'hokkaido-036', kind: 'dot', no: '001-36', name: '十勝川温泉', pref: '北海道', city: '音更町',
    lat: 42.93417, lng: 143.29611, radius: 600, categories: ['温泉'],
    scene: 'tokachigawa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '植物由来の茶色いモール温泉で知られる十勝の温泉地',
    welcome: 'ようこそ、十勝川温泉へ！',
    item: { id: 'hokkaido-036-omiyage', name: 'ハクチョウの羽かざり' },
    alt: '足湯のそばの石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。ピンクのきっぷがかべいちめんにはられた幸福駅と、オレンジ色の古い列車
    id: 'hokkaido-037', kind: 'dot', no: '001-37', name: '幸福駅', pref: '北海道', city: '帯広市',
    lat: 42.74528, lng: 143.16167, radius: 200, categories: ['城・史跡'],
    scene: 'kofukueki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '廃線の駅舎が残る「幸福」の名の駅。きっぷが記念品',
    welcome: 'ようこそ、幸福駅へ！',
    item: { id: 'hokkaido-037-omiyage', name: '幸福きっぷのペンダント' },
    alt: '駅舎の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。帯広の、小さな屋台がならぶ北の屋台
    id: 'hokkaido-038', kind: 'dot', no: '001-38', name: '北の屋台', pref: '北海道', city: '帯広市',
    lat: 42.92103, lng: 143.20343, radius: 200, categories: ['食・市場', '街並み・港'],
    scene: 'kitanoyatai', times: ['day', 'morning', 'evening', 'night'],
    blurb: '小さな屋台の店が並ぶ帯広の街なかの屋台村',
    welcome: 'ようこそ、北の屋台へ！',
    item: { id: 'hokkaido-038-omiyage', name: '豚丼のどんぶり' },
    alt: '屋台村の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大きな木のフクロウの門がむかえる、阿寒湖アイヌコタン
    id: 'hokkaido-039', kind: 'dot', no: '001-39', name: '阿寒湖温泉（アイヌコタン）', pref: '北海道', city: '釧路市',
    lat: 43.43292, lng: 144.09256, radius: 600, categories: ['温泉', '街並み・港'],
    scene: 'akankotan', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'マリモの阿寒湖のそばの温泉街。アイヌの工芸の店が並ぶコタン',
    welcome: 'ようこそ、阿寒湖温泉（アイヌコタン）へ！',
    item: { id: 'hokkaido-039-omiyage', name: 'マリモの毛糸玉' },
    alt: 'ゆるい坂の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。深い青の摩周湖と、まんなかの小さなカムイッシュ島、摩周岳
    id: 'hokkaido-040', kind: 'dot', no: '001-40', name: '摩周湖（第一展望台）', pref: '北海道', city: '弟子屈町',
    lat: 43.58333, lng: 144.51667, radius: 300, categories: ['自然・絶景'],
    scene: 'mashuko', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高い崖に囲まれた青い湖。霧が出やすい',
    welcome: 'ようこそ、摩周湖（第一展望台）へ！',
    item: { id: 'hokkaido-040-omiyage', name: '霧のベール' },
    alt: '第一展望台に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。美幌峠から見下ろす、屈斜路湖と中島
    id: 'hokkaido-041', kind: 'dot', no: '001-41', name: '美幌峠', pref: '北海道', city: '美幌町',
    lat: 43.64828, lng: 144.24796, radius: 300, categories: ['自然・絶景'],
    scene: 'bihorotoge', times: ['day', 'morning', 'evening', 'night'],
    blurb: '屈斜路湖と中島を見下ろす峠の展望台',
    welcome: 'ようこそ、美幌峠へ！',
    item: { id: 'hokkaido-041-omiyage', name: 'あげいもの串' },
    alt: '峠の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。どこまでもつづく釧路湿原と、まがりくねる川
    id: 'hokkaido-042', kind: 'dot', no: '001-42', name: '釧路湿原（釧路市湿原展望台）', pref: '北海道', city: '釧路市',
    lat: 43.07175, lng: 144.38856, radius: 400, categories: ['自然・絶景'],
    scene: 'kushiroshitsugen', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日本でいちばん広い湿原を見わたす展望台と遊歩道',
    welcome: 'ようこそ、釧路湿原（釧路市湿原展望台）へ！',
    item: { id: 'hokkaido-042-omiyage', name: 'タンチョウのマフラー' },
    alt: '展望台のテラスに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。魚やいくらがならぶ、釧路の和商市場と勝手丼
    id: 'hokkaido-043', kind: 'dot', no: '001-43', name: '和商市場', pref: '北海道', city: '釧路市',
    lat: 42.98917, lng: 144.38, radius: 200, categories: ['食・市場'],
    scene: 'washoichiba', times: ['day', 'morning', 'evening', 'night'],
    blurb: '釧路駅のそばの市場。ご飯に好きな海鮮をのせる「勝手丼」',
    welcome: 'ようこそ、和商市場へ！',
    item: { id: 'hokkaido-043-omiyage', name: 'いくらの首かざり' },
    alt: '市場の中の通路に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。知床連山をうつす知床五湖の一湖と、高架木道
    id: 'hokkaido-044', kind: 'dot', no: '001-44', name: '知床五湖', pref: '北海道', city: '斜里町',
    lat: 44.12556, lng: 145.08111, radius: 600, categories: ['自然・絶景'],
    scene: 'shiretokogoko', times: ['day', 'morning', 'evening', 'night'],
    blurb: '知床連山を映す5つの湖と、高架木道',
    welcome: 'ようこそ、知床五湖へ！',
    item: { id: 'hokkaido-044-omiyage', name: '五湖のリュック' },
    alt: '高架木道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。2すじにわかれて落ちる、知床のオシンコシンの滝
    id: 'hokkaido-045', kind: 'dot', no: '001-45', name: 'オシンコシンの滝', pref: '北海道', city: '斜里町',
    lat: 44.03819, lng: 144.93536, radius: 200, categories: ['自然・絶景'],
    scene: 'oshinkoshin', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ウトロへの道ぞいの、2つに分かれて落ちる滝',
    welcome: 'ようこそ、オシンコシンの滝へ！',
    item: { id: 'hokkaido-045-omiyage', name: '二筋の滝のリボン' },
    alt: '滝の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。赤れんがの塀と丸い塔の、博物館網走監獄の正門
    id: 'hokkaido-046', kind: 'dot', no: '001-46', name: '博物館網走監獄', pref: '北海道', city: '網走市',
    lat: 43.99569, lng: 144.22928, radius: 400, categories: ['テーマパーク・施設', '城・史跡'],
    scene: 'abashirikangoku', times: ['day', 'morning', 'evening', 'night'],
    blurb: '明治からの網走刑務所の建物を移して見せる博物館',
    welcome: 'ようこそ、博物館網走監獄へ！',
    item: { id: 'hokkaido-046-omiyage', name: '監獄の大きな鍵' },
    alt: '正門の前の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。本土でいちばん東の、納沙布岬の白い灯台
    id: 'hokkaido-047', kind: 'dot', no: '001-47', name: '納沙布岬', pref: '北海道', city: '根室市',
    lat: 43.38529, lng: 145.81682, radius: 300, categories: ['自然・絶景'],
    scene: 'nosappu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '北海道本島の東のはしの岬。灯台と北方領土を望む施設',
    welcome: 'ようこそ、納沙布岬へ！',
    item: { id: 'hokkaido-047-omiyage', name: 'いちばんの朝日の旗' },
    alt: '岬の草の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。日本のいちばん北の、宗谷岬の三角の碑
    id: 'hokkaido-048', kind: 'dot', no: '001-48', name: '宗谷岬', pref: '北海道', city: '稚内市',
    lat: 45.52277, lng: 141.93665, radius: 300, categories: ['自然・絶景', '城・史跡'],
    scene: 'soyamisaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日本の北のはしの碑がある岬。晴れた日はサハリンが見える',
    welcome: 'ようこそ、宗谷岬へ！',
    item: { id: 'hokkaido-048-omiyage', name: '北極星のステッキ' },
    alt: '海の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。海からそびえる利尻山と、鴛泊の港・ペシ岬
    id: 'hokkaido-049', kind: 'dot', no: '001-49', name: '利尻島（鴛泊港）', pref: '北海道', city: '利尻富士町',
    lat: 45.19194, lng: 141.2225, radius: 800, categories: ['自然・絶景'],
    scene: 'rishiri', times: ['day', 'morning', 'evening', 'night'],
    blurb: '島の真ん中に利尻山がそびえる島。港の上にペシ岬',
    welcome: 'ようこそ、利尻島（鴛泊港）へ！',
    item: { id: 'hokkaido-049-omiyage', name: '利尻昆布のマフラー' },
    alt: '港の岸壁に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。花の島・礼文島の丘と、海のむこうの利尻山
    id: 'hokkaido-050', kind: 'dot', no: '001-50', name: '礼文島（香深港）', pref: '北海道', city: '礼文町',
    lat: 45.36861, lng: 141.01528, radius: 800, categories: ['自然・絶景'],
    scene: 'rebun', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高山植物が海の近くで咲く「花の浮島」',
    welcome: 'ようこそ、礼文島（香深港）へ！',
    item: { id: 'hokkaido-050-omiyage', name: '花の浮島のブーケ' },
    alt: '丘の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。よみがえった朱色の首里城の正殿と、向かい合う石の龍の柱
    id: 'okinawa-001', kind: 'dot', no: '047-01', name: '首里城', pref: '沖縄県', city: '那覇市',
    lat: 26.217031, lng: 127.719475, radius: 400, categories: ['城・史跡'],
    scene: 'shurijo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '2026年の秋によみがえった、朱色の正殿',
    welcome: 'ようこそ、首里城へ！',
    item: { id: 'okinawa-001-omiyage', name: '琉球の花笠' },
    alt: '正殿の前の御庭に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。沖縄美ら海水族館の「黒潮の海」の大水そう（屋内）
    id: 'okinawa-002', kind: 'dot', no: '047-02', name: '沖縄美ら海水族館', pref: '沖縄県', city: '本部町',
    lat: 26.694389, lng: 127.877944, radius: 400, categories: ['テーマパーク・施設'],
    scene: 'churaumi', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ジンベエザメの泳ぐ大きな水槽',
    welcome: 'ようこそ、沖縄美ら海水族館へ！',
    item: { id: 'okinawa-002-omiyage', name: 'ジンベエザメのぬいぐるみ' },
    alt: '大水そうの前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。象の鼻の形をした、万座毛のがけと青い海
    id: 'okinawa-003', kind: 'dot', no: '047-03', name: '万座毛', pref: '沖縄県', city: '恩納村',
    lat: 26.505, lng: 127.850278, radius: 300, categories: ['自然・絶景'],
    scene: 'manzamo', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ゾウの鼻の形の岩と、崖の上の芝生。夕日の名所',
    welcome: 'ようこそ、万座毛へ！',
    item: { id: 'okinawa-003-omiyage', name: 'ゾウ岩のポシェット' },
    alt: '岬の遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。新しくなった第一牧志公設市場と、店先の南の魚や果物
    id: 'okinawa-004', kind: 'dot', no: '047-04', name: '第一牧志公設市場', pref: '沖縄県', city: '那覇市',
    lat: 26.214528, lng: 127.688278, radius: 200, categories: ['食・市場', '街並み・港'],
    scene: 'makishi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '国際通りのそばの「那覇の台所」。色あざやかな魚',
    welcome: 'ようこそ、第一牧志公設市場へ！',
    item: { id: 'okinawa-004-omiyage', name: '青い魚のぬいぐるみ' },
    alt: '市場の前の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。白い砂浜とエメラルドの海、小さな島がならぶ川平湾
    id: 'okinawa-005', kind: 'dot', no: '047-05', name: '川平湾', pref: '沖縄県', city: '石垣市',
    lat: 24.461329, lng: 124.143035, radius: 400, categories: ['自然・絶景'],
    scene: 'kabira', times: ['day', 'morning', 'evening', 'night'],
    blurb: '石垣島の、色の変わる青い入り江',
    welcome: 'ようこそ、川平湾へ！',
    item: { id: 'okinawa-005-omiyage', name: '青のグラデーションサングラス' },
    alt: '公園の展望の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。焼きものの店とシーサーがならぶ、壺屋やちむん通り
    id: 'okinawa-006', kind: 'dot', no: '047-06', name: '壺屋やちむん通り', pref: '沖縄県', city: '那覇市',
    lat: 26.21291, lng: 127.69181, radius: 300, categories: ['街並み・港'],
    scene: 'yachimun', times: ['day', 'morning', 'evening', 'night'],
    blurb: '石畳の道に、焼き物「やちむん」の店と窯元が並ぶ',
    welcome: 'ようこそ、壺屋やちむん通りへ！',
    item: { id: 'okinawa-006-omiyage', name: 'やちむんのマカイ' },
    alt: '石だたみの通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。がけの上にたつ波上宮と、なぎさの白い砂浜
    id: 'okinawa-007', kind: 'dot', no: '047-07', name: '波上宮', pref: '沖縄県', city: '那覇市',
    lat: 26.22064, lng: 127.67135, radius: 300, categories: ['神社・寺', '自然・絶景'],
    scene: 'naminoue', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海に面した崖の上の神社。琉球八社の一つ',
    welcome: 'ようこそ、波上宮へ！',
    item: { id: 'okinawa-007-omiyage', name: 'ハイビスカスの髪かざり' },
    alt: 'がけの下の砂浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。石のアーチ橋と六角堂が池にうつる、琉球の庭・識名園
    id: 'okinawa-008', kind: 'dot', no: '047-08', name: '識名園', pref: '沖縄県', city: '那覇市',
    lat: 26.20417, lng: 127.71528, radius: 400, categories: ['城・史跡', '自然・絶景'],
    scene: 'shikinaen', times: ['day', 'morning', 'evening', 'night'],
    blurb: '琉球王家の別邸の庭園。池と石橋。世界遺産',
    welcome: 'ようこそ、識名園へ！',
    item: { id: 'okinawa-008-omiyage', name: '六角堂のちょうちん' },
    alt: '池のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。琉球石灰岩の石がきにはさまれた、首里金城町の石だたみ道
    id: 'okinawa-009', kind: 'dot', no: '047-09', name: '首里金城町石畳道', pref: '沖縄県', city: '那覇市',
    lat: 26.21454, lng: 127.71436, radius: 300, categories: ['街並み・港', '城・史跡'],
    scene: 'kinjo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '琉球石灰岩の石畳の坂道。赤瓦の家と石垣',
    welcome: 'ようこそ、首里金城町石畳道へ！',
    item: { id: 'okinawa-009-omiyage', name: '赤瓦の家のショルダー' },
    alt: '石だたみの坂に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。南の魚がならぶ、泊いゆまちの市場の中
    id: 'okinawa-010', kind: 'dot', no: '047-10', name: '泊いゆまち', pref: '沖縄県', city: '那覇市',
    lat: 26.23007, lng: 127.68025, radius: 200, categories: ['食・市場'],
    scene: 'iyumachi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '泊漁港の魚市場。マグロや色あざやかな魚',
    welcome: 'ようこそ、泊いゆまちへ！',
    item: { id: 'okinawa-010-omiyage', name: 'イラブチャーのポーチ' },
    alt: '市場の中の通路に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。2つの大きな岩が寄りかかる、斎場御嶽の三庫理
    id: 'okinawa-011', kind: 'dot', no: '047-11', name: '斎場御嶽', pref: '沖縄県', city: '南城市',
    lat: 26.17333, lng: 127.82667, radius: 300, categories: ['神社・寺', '城・史跡'],
    scene: 'sefa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '琉球王国の最高の聖地。三角形の岩のすき間の奥の拝所',
    welcome: 'ようこそ、斎場御嶽へ！',
    item: { id: 'okinawa-011-omiyage', name: '三角岩の光のペンダント' },
    alt: '森の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。天井いちめんに鍾乳石がさがる玉泉洞と、青い地底の川
    id: 'okinawa-012', kind: 'dot', no: '047-12', name: '玉泉洞と琉球の村', pref: '沖縄県', city: '南城市',
    lat: 26.13944, lng: 127.75043, radius: 500, categories: ['テーマパーク・施設'],
    scene: 'gyokusendo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '鍾乳洞の玉泉洞と、琉球の古い町並みのテーマパーク',
    welcome: 'ようこそ、玉泉洞と琉球の村へ！',
    item: { id: 'okinawa-012-omiyage', name: 'エイサーのパーランクー' },
    alt: '洞くつの中の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。木立の中の、白いゆりの彫りもののある石の塔
    id: 'okinawa-013', kind: 'dot', no: '047-13', name: 'ひめゆりの塔', pref: '沖縄県', city: '糸満市',
    lat: 26.09635, lng: 127.69034, radius: 200, categories: ['城・史跡'],
    scene: 'himeyuri', times: ['day', 'morning', 'evening', 'night'],
    blurb: '沖縄戦で亡くなった学徒隊の慰霊碑と資料館',
    welcome: 'ようこそ、ひめゆりの塔へ！',
    item: { id: 'okinawa-013-omiyage', name: '白いゆりの花束' },
    alt: '塔の前の参道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。黒い石の礎と平和の火、そのむこうに広がる海
    id: 'okinawa-014', kind: 'dot', no: '047-14', name: '平和祈念公園（平和の礎）', pref: '沖縄県', city: '糸満市',
    lat: 26.09278, lng: 127.69333, radius: 600, categories: ['城・史跡', '自然・絶景'],
    scene: 'heiwakinen', times: ['day', 'morning', 'evening', 'night'],
    blurb: '沖縄戦の終わった摩文仁の丘の、海を見下ろす公園',
    welcome: 'ようこそ、平和祈念公園（平和の礎）へ！',
    item: { id: 'okinawa-014-omiyage', name: '海色のリボン' },
    alt: '海へつづく道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。色とりどりの建物がならぶ、海ぞいの美浜アメリカンビレッジ
    id: 'okinawa-015', kind: 'dot', no: '047-15', name: '美浜アメリカンビレッジ', pref: '沖縄県', city: '北谷町',
    lat: 26.31618, lng: 127.75667, radius: 400, categories: ['街並み・港', '夜景'],
    scene: 'mihama', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'アメリカの町のような店が並ぶ海ぞいの町。夕日のサンセットビーチ',
    welcome: 'ようこそ、美浜アメリカンビレッジへ！',
    item: { id: 'okinawa-015-omiyage', name: '電球ガーランドの首かざり' },
    alt: '海ぞいの板の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。曲線の石がきとアーチの門、海をのぞむ中城城跡
    id: 'okinawa-016', kind: 'dot', no: '047-16', name: '中城城跡', pref: '沖縄県', city: '中城村',
    lat: 26.28389, lng: 127.80139, radius: 500, categories: ['城・史跡'],
    scene: 'nakagusuku', times: ['day', 'morning', 'evening', 'night'],
    blurb: '曲線の石垣の美しいグスク。世界遺産',
    welcome: 'ようこそ、中城城跡へ！',
    item: { id: 'okinawa-016-omiyage', name: '曲線石垣の帯' },
    alt: '城あとの芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。丘の上に石がきが段々にかさなる勝連城跡と、海にうかぶ島
    id: 'okinawa-017', kind: 'dot', no: '047-17', name: '勝連城跡', pref: '沖縄県', city: 'うるま市',
    lat: 26.32981, lng: 127.87888, radius: 400, categories: ['城・史跡'],
    scene: 'katsuren', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海を見下ろす丘の上のグスク。世界遺産',
    welcome: 'ようこそ、勝連城跡へ！',
    item: { id: 'okinawa-017-omiyage', name: '段々グスクのペンダント' },
    alt: '城あとへ上る道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。アーチの石門と、波のようにうねる座喜味城跡の石がき
    id: 'okinawa-018', kind: 'dot', no: '047-18', name: '座喜味城跡', pref: '沖縄県', city: '読谷村',
    lat: 26.40833, lng: 127.74194, radius: 300, categories: ['城・史跡'],
    scene: 'zakimi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '護佐丸が築いたグスク。アーチの石門。世界遺産',
    welcome: 'ようこそ、座喜味城跡へ！',
    item: { id: 'okinawa-018-omiyage', name: 'アーチ石門のカチューシャ' },
    alt: '城あとの芝生に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。丘の上をうねる今帰仁城跡の長い石がきと、東シナ海
    id: 'okinawa-019', kind: 'dot', no: '047-19', name: '今帰仁城跡', pref: '沖縄県', city: '今帰仁村',
    lat: 26.69083, lng: 127.93028, radius: 500, categories: ['城・史跡'],
    scene: 'nakijin', times: ['day', 'morning', 'evening', 'night'],
    blurb: '長い石垣の続くグスク。冬に寒緋桜が咲く。世界遺産',
    welcome: 'ようこそ、今帰仁城跡へ！',
    item: { id: 'okinawa-019-omiyage', name: '寒緋桜の枝' },
    alt: '城あとの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。海の上をまっすぐのびる海中道路と、船の形の海の駅
    id: 'okinawa-020', kind: 'dot', no: '047-20', name: '海中道路（海の駅あやはし館）', pref: '沖縄県', city: 'うるま市',
    lat: 26.3319, lng: 127.9326, radius: 400, categories: ['自然・絶景'],
    scene: 'kaichudoro', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海の上を島へのびる約5kmの道。とちゅうに海の駅',
    welcome: 'ようこそ、海中道路（海の駅あやはし館）へ！',
    item: { id: 'okinawa-020-omiyage', name: '海の道のたこ' },
    alt: '道のわきの砂浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。切り立った黒いがけにたつ、残波岬の白い灯台
    id: 'okinawa-021', kind: 'dot', no: '047-21', name: '残波岬', pref: '沖縄県', city: '読谷村',
    lat: 26.43972, lng: 127.71417, radius: 400, categories: ['自然・絶景'],
    scene: 'zanpa', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高い断崖と白い灯台の岬',
    welcome: 'ようこそ、残波岬へ！',
    item: { id: 'okinawa-021-omiyage', name: '大シーサーのかぶりもの' },
    alt: '岬の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。がけの下に青の洞窟が光る、真栄田岬とサンゴの海
    id: 'okinawa-022', kind: 'dot', no: '047-22', name: '真栄田岬', pref: '沖縄県', city: '恩納村',
    lat: 26.44544, lng: 127.77139, radius: 300, categories: ['自然・絶景'],
    scene: 'maeda', times: ['day', 'morning', 'evening', 'night'],
    blurb: '「青の洞窟」へのダイビングの入り口になる岬',
    welcome: 'ようこそ、真栄田岬へ！',
    item: { id: 'okinawa-022-omiyage', name: '青の洞窟のシュノーケル' },
    alt: '岬の展望の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。エメラルドの海をまっすぐわたる古宇利大橋と古宇利島
    id: 'okinawa-023', kind: 'dot', no: '047-23', name: '古宇利大橋（古宇利島）', pref: '沖縄県', city: '今帰仁村',
    lat: 26.70425, lng: 128.01809, radius: 400, categories: ['自然・絶景'],
    scene: 'kouri', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'エメラルド色の海をわたる約2kmの橋と、古宇利島',
    welcome: 'ようこそ、古宇利大橋（古宇利島）へ！',
    item: { id: 'okinawa-023-omiyage', name: 'ハート岩のヘアピン' },
    alt: '橋の見える砂浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。海までつづく備瀬のフクギ並木と、白い砂の道
    id: 'okinawa-024', kind: 'dot', no: '047-24', name: '備瀬のフクギ並木', pref: '沖縄県', city: '本部町',
    lat: 26.70169, lng: 127.88445, radius: 400, categories: ['街並み・港', '自然・絶景'],
    scene: 'bise', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'フクギの木の並木道が続く、海ぞいの集落',
    welcome: 'ようこそ、備瀬のフクギ並木へ！',
    item: { id: 'okinawa-024-omiyage', name: 'フクギの葉のヘアバンド' },
    alt: 'フクギの並木道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。沖縄本島のいちばん北、太平洋と東シナ海が出会う辺戸岬
    id: 'okinawa-025', kind: 'dot', no: '047-25', name: '辺戸岬', pref: '沖縄県', city: '国頭村',
    lat: 26.87278, lng: 128.26389, radius: 400, categories: ['自然・絶景'],
    scene: 'hedo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '沖縄本島のいちばん北の岬。晴れると与論島が見える',
    welcome: 'ようこそ、辺戸岬へ！',
    item: { id: 'okinawa-025-omiyage', name: 'ヤンバルクイナのリュック' },
    alt: '岬の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。まっ白な砂浜がどこまでもつづく、宮古島の与那覇前浜
    id: 'okinawa-026', kind: 'dot', no: '047-26', name: '与那覇前浜', pref: '沖縄県', city: '宮古島市',
    lat: 24.73611, lng: 125.26111, radius: 400, categories: ['自然・絶景'],
    scene: 'maehama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '白い砂浜が長く続く宮古島の浜',
    welcome: 'ようこそ、与那覇前浜へ！',
    item: { id: 'okinawa-026-omiyage', name: '白い浜のパラソル' },
    alt: '砂浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。海に細長くのびる東平安名崎と、白い灯台
    id: 'okinawa-027', kind: 'dot', no: '047-27', name: '東平安名崎', pref: '沖縄県', city: '宮古島市',
    lat: 24.71889, lng: 125.46889, radius: 400, categories: ['自然・絶景'],
    scene: 'higashihenna', times: ['day', 'morning', 'evening', 'night'],
    blurb: '太平洋へ細長くのびる岬と灯台',
    welcome: 'ようこそ、東平安名崎へ！',
    item: { id: 'okinawa-027-omiyage', name: '宮古上布のスカーフ' },
    alt: '岬の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。青い海の上をゆるやかにのびる、伊良部大橋
    id: 'okinawa-028', kind: 'dot', no: '047-28', name: '伊良部大橋', pref: '沖縄県', city: '宮古島市',
    lat: 24.83527, lng: 125.18604, radius: 400, categories: ['自然・絶景'],
    scene: 'irabu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '宮古島と伊良部島をむすぶ、約3.5kmの海の上の橋',
    welcome: 'ようこそ、伊良部大橋へ！',
    item: { id: 'okinawa-028-omiyage', name: '宮古のマンゴー' },
    alt: '海べの砂浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。赤がわらの家とサンゴの石がき、白い砂の道の竹富島の集落
    id: 'okinawa-029', kind: 'dot', no: '047-29', name: '竹富島（集落）', pref: '沖縄県', city: '竹富町',
    lat: 24.32472, lng: 124.08778, radius: 700, categories: ['街並み・港'],
    scene: 'taketomi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '赤瓦の家と白い砂の道の集落。水牛車',
    welcome: 'ようこそ、竹富島（集落）へ！',
    item: { id: 'okinawa-029-omiyage', name: '水牛車の三線' },
    alt: '白い砂の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜の2枚）。海をのぞむ丘に、白い店が段々にかさなる瀬長島
    id: 'okinawa-030', kind: 'dot', no: '047-30', name: '瀬長島の白いテラス', pref: '沖縄県', city: '豊見城市',
    lat: 26.175, lng: 127.6425, radius: 300, categories: ['食・市場', '街並み・港'],
    scene: 'umikaji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '那覇空港のそばの島の斜面に、白い店が並ぶ',
    welcome: 'ようこそ、瀬長島の白いテラスへ！',
    item: { id: 'okinawa-030-omiyage', name: '飛行機のサングラス' },
    alt: '海ぞいの白い道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。黒い砂の浜に松がつづく三保の松原と、海ごしの富士山
    id: 'shizuoka-001', kind: 'dot', no: '022-01', name: '三保の松原', pref: '静岡県', city: '静岡市清水区',
    lat: 34.995, lng: 138.522778, radius: 500, categories: ['自然・絶景'],
    scene: 'miho', times: ['day', 'morning', 'evening', 'night'],
    blurb: '松林と海ごしの富士山。世界遺産「富士山」の一部',
    welcome: 'ようこそ、三保の松原へ！',
    item: { id: 'shizuoka-001-omiyage', name: '天女の羽衣' },
    alt: '砂利の浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。朱色の二階づくりの富士山本宮浅間大社の本殿と、わき水の湧玉池
    id: 'shizuoka-002', kind: 'dot', no: '022-02', name: '富士山本宮浅間大社', pref: '静岡県', city: '富士宮市',
    lat: 35.227395, lng: 138.610167, radius: 300, categories: ['神社・寺'],
    scene: 'sengentaisha', times: ['day', 'morning', 'evening', 'night'],
    blurb: '全国の浅間神社の総本宮。境内に湧玉池',
    welcome: 'ようこそ、富士山本宮浅間大社へ！',
    item: { id: 'shizuoka-002-omiyage', name: '湧玉池の水玉ヘアゴム' },
    alt: '湧玉池のほとりに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。ヤシの並木と砂浜、山の斜面にホテルがならぶ熱海の海
    id: 'shizuoka-003', kind: 'dot', no: '022-03', name: '熱海温泉（熱海サンビーチ）', pref: '静岡県', city: '熱海市',
    lat: 35.098083, lng: 139.076694, radius: 500, categories: ['温泉', '街並み・港', '夜景'],
    scene: 'atami', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海ぞいの温泉の町。砂浜は夜にライトアップされる',
    welcome: 'ようこそ、熱海温泉（熱海サンビーチ）へ！',
    item: { id: 'shizuoka-003-omiyage', name: '花火もようの浮き輪' },
    alt: 'ヤシの並木の遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。桂川の中の独鈷の湯と、赤い橋、竹の林の修善寺温泉
    id: 'shizuoka-004', kind: 'dot', no: '022-04', name: '修善寺温泉', pref: '静岡県', city: '伊豆市',
    lat: 34.970472, lng: 138.927528, radius: 400, categories: ['温泉', '神社・寺'],
    scene: 'shuzenji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '桂川ぞいの温泉街。竹林の小径と修禅寺',
    welcome: 'ようこそ、修善寺温泉へ！',
    item: { id: 'shizuoka-004-omiyage', name: '竹の葉の扇子' },
    alt: '川ぞいの石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。エメラルド色の湖にかかる、寸又峡の細い夢の吊橋
    id: 'shizuoka-005', kind: 'dot', no: '022-05', name: '寸又峡（夢の吊橋）', pref: '静岡県', city: '川根本町',
    lat: 35.181028, lng: 138.112278, radius: 300, categories: ['自然・絶景'],
    scene: 'sumatakyo', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'エメラルド色の湖にかかる細いつり橋',
    welcome: 'ようこそ、寸又峡（夢の吊橋）へ！',
    item: { id: 'shizuoka-005-omiyage', name: '吊橋のハートのステッキ' },
    alt: '谷の山道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。黒うるしと朱色に、金と色とりどりの彫り物がかがやく久能山東照宮の社殿
    id: 'shizuoka-006', kind: 'dot', no: '022-06', name: '久能山東照宮', pref: '静岡県', city: '静岡市駿河区',
    lat: 34.96474, lng: 138.46764, radius: 300, categories: ['神社・寺'],
    scene: 'kunozan', times: ['day', 'morning', 'evening', 'night'],
    blurb: '徳川家康が最初にまつられた神社。社殿は国宝',
    welcome: 'ようこそ、久能山東照宮へ！',
    item: { id: 'shizuoka-006-omiyage', name: '石垣いちごのかご' },
    alt: '石段の下の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。木組みの八角形の展望台と回廊、清水港ごしの富士山
    id: 'shizuoka-007', kind: 'dot', no: '022-07', name: '日本平夢テラス', pref: '静岡県', city: '静岡市清水区',
    lat: 34.97431, lng: 138.4655, radius: 300, categories: ['自然・絶景', '夜景'],
    scene: 'nihondaira', times: ['day', 'morning', 'evening', 'night'],
    blurb: '日本平の山頂の展望施設。富士山と清水港が見える',
    welcome: 'ようこそ、日本平夢テラスへ！',
    item: { id: 'shizuoka-007-omiyage', name: '富士と港のスカーフ' },
    alt: '芝生の庭に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。まぐろや桜えびがならぶ清水港の市場と、港のむこうの富士山
    id: 'shizuoka-008', kind: 'dot', no: '022-08', name: '清水港（河岸の市）', pref: '静岡県', city: '静岡市清水区',
    lat: 35.00917, lng: 138.49611, radius: 300, categories: ['食・市場', '街並み・港'],
    scene: 'shimizuko', times: ['day', 'morning', 'evening', 'night'],
    blurb: '清水港の魚市場。マグロの店や食事処が並ぶ',
    welcome: 'ようこそ、清水港（河岸の市）へ！',
    item: { id: 'shizuoka-008-omiyage', name: 'マグロのかぶり物' },
    alt: '岸ぺきの市場の前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。お堀の石垣の上に白い巽櫓と東御門がならぶ駿府城公園
    id: 'shizuoka-009', kind: 'dot', no: '022-09', name: '駿府城公園', pref: '静岡県', city: '静岡市葵区',
    lat: 34.97917, lng: 138.38333, radius: 500, categories: ['城・史跡'],
    scene: 'sunpujo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '徳川家康が晩年を過ごした城の跡。巽櫓と東御門が復元されている',
    welcome: 'ようこそ、駿府城公園へ！',
    item: { id: 'shizuoka-009-omiyage', name: '鷹狩りの鷹のぬいぐるみ' },
    alt: 'お堀ばたの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。赤いちょうちんと黒いおでんの鍋がならぶ、青葉おでん街の横丁
    id: 'shizuoka-010', kind: 'dot', no: '022-10', name: '青葉おでん街', pref: '静岡県', city: '静岡市葵区',
    lat: 34.97357, lng: 138.38036, radius: 150, categories: ['食・市場'],
    scene: 'aobaoden', times: ['day', 'morning', 'evening', 'night'],
    blurb: '静岡おでんの小さな店が並ぶ横丁',
    welcome: 'ようこそ、青葉おでん街へ！',
    item: { id: 'shizuoka-010-omiyage', name: '黒いおでんの串' },
    alt: '横丁の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。がけ一面から白い糸のような水がおちる、富士宮の白糸の滝
    id: 'shizuoka-011', kind: 'dot', no: '022-11', name: '白糸の滝（富士宮）', pref: '静岡県', city: '富士宮市',
    lat: 35.3125, lng: 138.58889, radius: 300, categories: ['自然・絶景'],
    scene: 'fujishiraito', times: ['day', 'morning', 'evening', 'night'],
    blurb: '溶岩の崖から富士山のわき水が幅150mにわたって落ちる滝',
    welcome: 'ようこそ、白糸の滝（富士宮）へ！',
    item: { id: 'shizuoka-011-omiyage', name: '白糸の滝のマント' },
    alt: '滝つぼのほとりに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。田貫湖のしずかな水面にうつる、さかさ富士
    id: 'shizuoka-012', kind: 'dot', no: '022-12', name: '田貫湖', pref: '静岡県', city: '富士宮市',
    lat: 35.34361, lng: 138.56056, radius: 500, categories: ['自然・絶景'],
    scene: 'tanukiko', times: ['day', 'morning', 'evening', 'night'],
    blurb: '湖ごしに富士山を見る湖。ダイヤモンド富士で知られる',
    welcome: 'ようこそ、田貫湖へ！',
    item: { id: 'shizuoka-012-omiyage', name: 'ダイヤ富士のティアラ' },
    alt: '湖畔の木のデッキに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。高い通路でつながった2本の塔の水門「びゅうお」と、ひものの店がならぶ沼津港
    id: 'shizuoka-013', kind: 'dot', no: '022-13', name: '沼津港', pref: '静岡県', city: '沼津市',
    lat: 35.08394, lng: 138.85607, radius: 300, categories: ['食・市場', '街並み・港'],
    scene: 'numazuko', times: ['day', 'morning', 'evening', 'night'],
    blurb: '干物や海鮮の店が並ぶ港。深海魚の水族館がある',
    welcome: 'ようこそ、沼津港へ！',
    item: { id: 'shizuoka-013-omiyage', name: 'あんこうのちょうちん' },
    alt: '内港の岸ぺきに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。ほりものの美しい三嶋大社の社殿と、金木犀の大きな木
    id: 'shizuoka-014', kind: 'dot', no: '022-14', name: '三嶋大社', pref: '静岡県', city: '三島市',
    lat: 35.12266, lng: 138.9187, radius: 300, categories: ['神社・寺'],
    scene: 'mishimataisha', times: ['day', 'morning', 'evening', 'night'],
    blurb: '伊豆国一宮。源頼朝が祈ったといわれる。境内にキンモクセイの大木',
    welcome: 'ようこそ、三嶋大社へ！',
    item: { id: 'shizuoka-014-omiyage', name: '金木犀の小枝' },
    alt: '参道の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。谷をまたぐ空色の長いつり橋と、富士山と駿河湾
    id: 'shizuoka-015', kind: 'dot', no: '022-15', name: '三島の長いつり橋', pref: '静岡県', city: '三島市',
    lat: 35.15228, lng: 138.98064, radius: 300, categories: ['テーマパーク・施設', '自然・絶景'],
    scene: 'mishimatsuri', times: ['day', 'morning', 'evening', 'night'],
    blurb: '長さ400mの歩行者用のつり橋。富士山と駿河湾が見える',
    welcome: 'ようこそ、三島の長いつり橋へ！',
    item: { id: 'shizuoka-015-omiyage', name: '空の散歩のふうせん' },
    alt: '展望のデッキに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。鉄の枠を組んだ韮山反射炉の煙突と、茶畑
    id: 'shizuoka-016', kind: 'dot', no: '022-16', name: '韮山反射炉', pref: '静岡県', city: '伊豆の国市',
    lat: 35.03936, lng: 138.96203, radius: 200, categories: ['城・史跡'],
    scene: 'nirayama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '幕末に大砲をつくるために建った炉。世界遺産',
    welcome: 'ようこそ、韮山反射炉へ！',
    item: { id: 'shizuoka-016-omiyage', name: '煙突のれんが帽子' },
    alt: '茶畑のあいだの草の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。樹齢二千年をこえる、來宮神社のとても大きなくすの木
    id: 'shizuoka-017', kind: 'dot', no: '022-17', name: '來宮神社', pref: '静岡県', city: '熱海市',
    lat: 35.1001, lng: 139.06788, radius: 200, categories: ['神社・寺'],
    scene: 'kinomiya', times: ['day', 'morning', 'evening', 'night'],
    blurb: '樹齢2000年をこえるといわれる大楠がある神社',
    welcome: 'ようこそ、來宮神社へ！',
    item: { id: 'shizuoka-017-omiyage', name: '大楠の葉の首かざり' },
    alt: '木のデッキに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。黒い溶岩のがけのあいだにかかる、城ヶ崎海岸の門脇つり橋と灯台
    id: 'shizuoka-018', kind: 'dot', no: '022-18', name: '城ヶ崎海岸（門脇吊橋）', pref: '静岡県', city: '伊東市',
    lat: 34.876, lng: 139.12571, radius: 300, categories: ['自然・絶景'],
    scene: 'jogasaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '溶岩の断崖の海岸。高さ23mのつり橋がかかる',
    welcome: 'ようこそ、城ヶ崎海岸（門脇吊橋）へ！',
    item: { id: 'shizuoka-018-omiyage', name: '荒波の巻き貝' },
    alt: '溶岩のがけの上に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。おわんをふせたような、まるい草の山の大室山とリフト
    id: 'shizuoka-019', kind: 'dot', no: '022-19', name: '大室山', pref: '静岡県', city: '伊東市',
    lat: 34.90314, lng: 139.09476, radius: 400, categories: ['自然・絶景'],
    scene: 'omuroyama', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'お椀をふせたような形の山。リフトで登り、火口のまわりを歩ける',
    welcome: 'ようこそ、大室山へ！',
    item: { id: 'shizuoka-019-omiyage', name: '大室山の形のぼうし' },
    alt: '芝生の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。松川ぞいに立つ、木造三階建ての古い温泉宿の東海館
    id: 'shizuoka-020', kind: 'dot', no: '022-20', name: '伊東温泉（東海館）', pref: '静岡県', city: '伊東市',
    lat: 34.9904, lng: 139.08402, radius: 500, categories: ['温泉', '街並み・港'],
    scene: 'tokaikan', times: ['day', 'morning', 'evening', 'night'],
    blurb: '松川ぞいの温泉街。木造3階建ての元旅館・東海館',
    welcome: 'ようこそ、伊東温泉（東海館）へ！',
    item: { id: 'shizuoka-020-omiyage', name: 'たらいの舟' },
    alt: '川ぞいの遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。河津川ぞいにつづく、河津桜の並木
    id: 'shizuoka-021', kind: 'dot', no: '022-21', name: '河津桜並木（河津川）', pref: '静岡県', city: '河津町',
    lat: 34.7852, lng: 138.94521, radius: 500, categories: ['自然・絶景'],
    scene: 'kawazu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '河津川ぞいに、早咲きの河津桜が並ぶ',
    welcome: 'ようこそ、河津桜並木（河津川）へ！',
    item: { id: 'shizuoka-021-omiyage', name: '河津桜とめじろの髪どめ' },
    alt: '川ぞいの桜並木の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。石の柱がならぶ岩のあいだから落ちる、河津七滝の釜滝
    id: 'shizuoka-022', kind: 'dot', no: '022-22', name: '河津七滝', pref: '静岡県', city: '河津町',
    lat: 34.79354, lng: 138.93447, radius: 500, categories: ['自然・絶景'],
    scene: 'nanadaru', times: ['day', 'morning', 'evening', 'night'],
    blurb: '河津川の上流の7つの滝をめぐる遊歩道',
    welcome: 'ようこそ、河津七滝へ！',
    item: { id: 'shizuoka-022-omiyage', name: '踊子の小太鼓' },
    alt: '滝の前の木のデッキに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。しだのたれるがけをまっすぐ落ちる浄蓮の滝と、わさび田
    id: 'shizuoka-023', kind: 'dot', no: '022-23', name: '浄蓮の滝', pref: '静岡県', city: '伊豆市',
    lat: 34.87181, lng: 138.92214, radius: 200, categories: ['自然・絶景'],
    scene: 'joren', times: ['day', 'morning', 'evening', 'night'],
    blurb: '天城の山の中の高さ25mの滝。そばにわさび田がある',
    welcome: 'ようこそ、浄蓮の滝へ！',
    item: { id: 'shizuoka-023-omiyage', name: 'わさびのおろし板' },
    alt: '滝の前の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。柳のゆれる小さな川と、なまこ壁の家がならぶ下田のペリーロード
    id: 'shizuoka-024', kind: 'dot', no: '022-24', name: '下田 ペリーロード', pref: '静岡県', city: '下田市',
    lat: 34.66902, lng: 138.94164, radius: 300, categories: ['街並み・港', '城・史跡'],
    scene: 'perryroad', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'なまこ壁の家と柳が並ぶ小川ぞいの道。黒船のペリーが歩いた',
    welcome: 'ようこそ、下田 ペリーロードへ！',
    item: { id: 'shizuoka-024-omiyage', name: '黒船の帽子' },
    alt: '石だたみの小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。伊豆のいちばん南の石廊崎の岩の岬と、白い灯台、がけの小さなお社
    id: 'shizuoka-025', kind: 'dot', no: '022-25', name: '石廊崎', pref: '静岡県', city: '南伊豆町',
    lat: 34.60195, lng: 138.84605, radius: 400, categories: ['自然・絶景'],
    scene: 'irozaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '伊豆半島の南のはしの岬。岩の間に石室神社が立つ',
    welcome: 'ようこそ、石廊崎へ！',
    item: { id: 'shizuoka-025-omiyage', name: '岬の風車' },
    alt: '岬の石だたみの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。天井の大きな穴から光がさしこむ、堂ヶ島の天窓洞
    id: 'shizuoka-026', kind: 'dot', no: '022-26', name: '堂ヶ島（天窓洞）', pref: '静岡県', city: '西伊豆町',
    lat: 34.78271, lng: 138.76609, radius: 400, categories: ['自然・絶景'],
    scene: 'dogashima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '天井に穴があいた海の洞窟。遊覧船で中に入る',
    welcome: 'ようこそ、堂ヶ島（天窓洞）へ！',
    item: { id: 'shizuoka-026-omiyage', name: '天窓の光のペンダント' },
    alt: '洞くつの中の岩に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。山とホテルにかこまれた、舘山寺温泉の浜名湖
    id: 'shizuoka-027', kind: 'dot', no: '022-27', name: '舘山寺温泉', pref: '静岡県', city: '浜松市中央区',
    lat: 34.76161, lng: 137.61592, radius: 600, categories: ['温泉'],
    scene: 'kanzanji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '浜名湖に面した温泉街',
    welcome: 'ようこそ、舘山寺温泉へ！',
    item: { id: 'shizuoka-027-omiyage', name: 'うなぎ巻きの帽子' },
    alt: '湖ぞいの遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。自然の石を積んだ石垣の上に立つ、浜松城の天守と天守門
    id: 'shizuoka-028', kind: 'dot', no: '022-28', name: '浜松城', pref: '静岡県', city: '浜松市中央区',
    lat: 34.7118, lng: 137.72496, radius: 300, categories: ['城・史跡'],
    scene: 'hamamatsujo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '徳川家康が若いころ住んだ城。「出世城」と呼ばれる',
    welcome: 'ようこそ、浜松城へ！',
    item: { id: 'shizuoka-028-omiyage', name: '出世城の凧' },
    alt: '石垣の下の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大井川ぞいのローカル線の、木の駅舎の新金谷駅と茶畑の丘
    id: 'shizuoka-029', kind: 'dot', no: '022-29', name: '大井川のSLの駅（新金谷駅）', pref: '静岡県', city: '島田市',
    lat: 34.82618, lng: 138.137, radius: 300, categories: ['テーマパーク・施設'],
    scene: 'shinkanaya', times: ['day', 'morning', 'evening', 'night'],
    blurb: '昔の客車の列車が走る、大井川ぞいのローカル線の駅',
    welcome: 'ようこそ、大井川のSLの駅（新金谷駅）へ！',
    item: { id: 'shizuoka-029-omiyage', name: 'SLの機関士帽' },
    alt: '古いホームに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大井川をまっすぐわたる、世界一長い木の歩道橋の蓬莱橋
    id: 'shizuoka-030', kind: 'dot', no: '022-30', name: '蓬莱橋', pref: '静岡県', city: '島田市',
    lat: 34.82158, lng: 138.18615, radius: 300, categories: ['自然・絶景', '城・史跡'],
    scene: 'horaibashi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大井川にかかる長さ約900mの木の歩道橋',
    welcome: 'ようこそ、蓬莱橋へ！',
    item: { id: 'shizuoka-030-omiyage', name: '長い木の橋のマフラー' },
    alt: '橋の上に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。みどり色の湖をわたる赤い鉄橋と、森の中の奥大井湖上駅
    id: 'shizuoka-031', kind: 'dot', no: '022-31', name: '奥大井湖上駅', pref: '静岡県', city: '川根本町',
    lat: 35.16792, lng: 138.18094, radius: 300, categories: ['自然・絶景'],
    scene: 'okuoikojo', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ダム湖に突き出た半島の上の駅。赤い鉄橋で湖を渡る',
    welcome: 'ようこそ、奥大井湖上駅へ！',
    item: { id: 'shizuoka-031-omiyage', name: 'トロッコ列車のリュック' },
    alt: '湖を見おろす山道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。まぐろ・かつお・桜えびがならぶ、焼津の魚の市場の中
    id: 'shizuoka-032', kind: 'dot', no: '022-32', name: '焼津の魚の市場', pref: '静岡県', city: '焼津市',
    lat: 34.88036, lng: 138.30333, radius: 300, categories: ['食・市場'],
    scene: 'yaizu', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'マグロやカツオなど海産物の店が並ぶ大きな市場',
    welcome: 'ようこそ、焼津の魚の市場へ！',
    item: { id: 'shizuoka-032-omiyage', name: 'かつお節けずり箱' },
    alt: '市場の中の通路に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。太平洋をのぞむ岬に立つ、白い御前崎灯台
    id: 'shizuoka-033', kind: 'dot', no: '022-33', name: '御前崎灯台', pref: '静岡県', city: '御前崎市',
    lat: 34.59583, lng: 138.22572, radius: 300, categories: ['自然・絶景'],
    scene: 'omaezaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '遠州灘と駿河湾の境の岬に立つ、上れる白い灯台',
    welcome: 'ようこそ、御前崎灯台へ！',
    item: { id: 'shizuoka-033-omiyage', name: '白い灯台のペンライト' },
    alt: '岬の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。丘の上に立つ白い掛川城の天守と、逆川
    id: 'shizuoka-034', kind: 'dot', no: '022-34', name: '掛川城', pref: '静岡県', city: '掛川市',
    lat: 34.77542, lng: 138.01473, radius: 300, categories: ['城・史跡'],
    scene: 'kakegawajo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山内一豊が整えた城。木で復元した天守がある',
    welcome: 'ようこそ、掛川城へ！',
    item: { id: 'shizuoka-034-omiyage', name: '深むし茶の湯のみ' },
    alt: '川ぞいの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。宮川にかかる赤い橋と、杉の森の小國神社
    id: 'shizuoka-035', kind: 'dot', no: '022-35', name: '小國神社', pref: '静岡県', city: '森町',
    lat: 34.8475, lng: 137.89917, radius: 400, categories: ['神社・寺'],
    scene: 'okunijinja', times: ['day', 'morning', 'evening', 'night'],
    blurb: '遠江国一宮。川ぞいのもみじと杉の森の神社',
    welcome: 'ようこそ、小國神社へ！',
    item: { id: 'shizuoka-035-omiyage', name: '花しょうぶの髪かざり' },
    alt: '川のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。金のしゃちほこがかがやく、緑の銅の屋根の名古屋城
    id: 'aichi-001', kind: 'dot', no: '023-01', name: '名古屋城', pref: '愛知県', city: '名古屋市中区',
    lat: 35.185556, lng: 136.898611, radius: 400, categories: ['城・史跡'],
    scene: 'nagoyajo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '金のしゃちほこで知られる城。本丸御殿が復元されている',
    welcome: 'ようこそ、名古屋城へ！',
    item: { id: 'aichi-001-omiyage', name: '金のしゃちほこ帽子' },
    alt: '天守の前の砂利の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。深い森にかこまれた、白木づくりの熱田神宮の本宮と大きな楠
    id: 'aichi-002', kind: 'dot', no: '023-02', name: '熱田神宮', pref: '愛知県', city: '名古屋市熱田区',
    lat: 35.126509, lng: 136.908698, radius: 400, categories: ['神社・寺'],
    scene: 'atsuta', times: ['day', 'morning', 'evening', 'night'],
    blurb: '草薙剣をまつる神社。大きな森に囲まれる',
    welcome: 'ようこそ、熱田神宮へ！',
    item: { id: 'aichi-002-omiyage', name: 'きしめんのどんぶり' },
    alt: '本宮の前の玉砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。もみじの山と巴川にかかる、赤い待月橋
    id: 'aichi-003', kind: 'dot', no: '023-03', name: '香嵐渓', pref: '愛知県', city: '豊田市',
    lat: 35.131842, lng: 137.313369, radius: 400, categories: ['自然・絶景'],
    scene: 'korankei', times: ['day', 'morning', 'evening', 'night'],
    blurb: '巴川ぞいの紅葉の名所。赤い待月橋',
    welcome: 'ようこそ、香嵐渓へ！',
    item: { id: 'aichi-003-omiyage', name: 'もみじのかんむり' },
    alt: '巴川の河原に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。木曽川のがけの上に小さくたつ、国宝の犬山城
    id: 'aichi-004', kind: 'dot', no: '023-04', name: '犬山城', pref: '愛知県', city: '犬山市',
    lat: 35.388333, lng: 136.939167, radius: 300, categories: ['城・史跡'],
    scene: 'inuyamajo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '木曽川ぞいの丘の上の国宝の天守',
    welcome: 'ようこそ、犬山城へ！',
    item: { id: 'aichi-004-omiyage', name: '国宝天守のリュック' },
    alt: '木曽川の岸の草の上に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。久屋大通公園の水に映る、銀色の鉄骨の塔
    id: 'aichi-005', kind: 'dot', no: '023-05', name: '名古屋のテレビ塔', pref: '愛知県', city: '名古屋市中区',
    lat: 35.172381, lng: 136.908403, radius: 250, categories: ['夜景', '街並み・港'],
    scene: 'miraitower', times: ['day', 'morning', 'evening', 'night'],
    blurb: '久屋大通公園にたつ、1954年生まれの鉄の塔',
    welcome: 'ようこそ、名古屋のテレビ塔へ！',
    item: { id: 'aichi-005-omiyage', name: '電波塔のカチューシャ' },
    alt: '公園の水ぎわに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。朱色の柱と大きな赤いちょうちんの大須観音
    id: 'aichi-006', kind: 'dot', no: '023-06', name: '大須観音（大須商店街）', pref: '愛知県', city: '名古屋市中区',
    lat: 35.1598, lng: 136.9, radius: 300, categories: ['神社・寺', '食・市場'],
    scene: 'osukannon', times: ['day', 'morning', 'evening', 'night'],
    blurb: '朱色の本堂の寺。門前に食べ歩きの店が多い大須商店街',
    welcome: 'ようこそ、大須観音（大須商店街）へ！',
    item: { id: 'aichi-006-omiyage', name: '大きなからあげカップ' },
    alt: '本堂の前の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。高いビルの屋上の回廊から見下ろす名古屋の街
    id: 'aichi-007', kind: 'dot', no: '023-07', name: '名古屋駅前の屋上の展望台', pref: '愛知県', city: '名古屋市中村区',
    lat: 35.17056, lng: 136.885, radius: 200, categories: ['夜景'],
    scene: 'midland', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高さ220mをこえる、空にひらいた屋上の回廊',
    welcome: 'ようこそ、名古屋駅前の屋上の展望台へ！',
    item: { id: 'aichi-007-omiyage', name: 'ほおの星のペイント' },
    alt: '屋上の回廊に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。うしろに高いビルがそびえる、駅前の魚の市場
    id: 'aichi-008', kind: 'dot', no: '023-08', name: '柳橋中央市場', pref: '愛知県', city: '名古屋市中村区',
    lat: 35.16994, lng: 136.88786, radius: 200, categories: ['食・市場'],
    scene: 'meiekiichiba', times: ['day', 'morning', 'evening', 'night'],
    blurb: '名古屋駅の近くの、海鮮の店が集まる市場',
    welcome: 'ようこそ、柳橋中央市場へ！',
    item: { id: 'aichi-008-omiyage', name: '市場の前かけ' },
    alt: '市場の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼だけ。屋内）。赤レンガの紡績工場のあとにならぶ、木と鉄の古い織機
    id: 'aichi-009', kind: 'dot', no: '023-09', name: '赤レンガの織機と車の博物館', pref: '愛知県', city: '名古屋市西区',
    lat: 35.1832, lng: 136.876, radius: 250, categories: ['テーマパーク・施設'],
    scene: 'sangyokan', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'もとの紡績工場で、古い織機がいまも動く',
    welcome: 'ようこそ、赤レンガの織機と車の博物館へ！',
    item: { id: 'aichi-009-omiyage', name: '織機のシャトル' },
    alt: '工場のあとの大広間に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大きな池と岩と滝の、尾張徳川家の庭・徳川園
    id: 'aichi-010', kind: 'dot', no: '023-10', name: '徳川園（徳川美術館）', pref: '愛知県', city: '名古屋市東区',
    lat: 35.18444, lng: 136.93258, radius: 300, categories: ['城・史跡', '自然・絶景'],
    scene: 'tokugawaen', times: ['day', 'morning', 'evening', 'night'],
    blurb: '尾張徳川家の屋敷の跡の日本庭園。となりに国宝の源氏物語絵巻を持つ美術館',
    welcome: 'ようこそ、徳川園（徳川美術館）へ！',
    item: { id: 'aichi-010-omiyage', name: '初音の蒔絵の小箱' },
    alt: '池のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。コアラと、丘の上のスカイタワー、植物園の古い温室
    id: 'aichi-011', kind: 'dot', no: '023-11', name: '東山動植物園', pref: '愛知県', city: '名古屋市千種区',
    lat: 35.15833, lng: 136.97778, radius: 600, categories: ['テーマパーク・施設'],
    scene: 'higashiyamazoo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '動物園と植物園と東山スカイタワーがある大きな公園',
    welcome: 'ようこそ、東山動植物園へ！',
    item: { id: 'aichi-011-omiyage', name: 'コアラの耳あて' },
    alt: 'コアラのいる所の前の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。大きなプールと港をのぞむ、名古屋港水族館
    id: 'aichi-012', kind: 'dot', no: '023-12', name: '名古屋港水族館', pref: '愛知県', city: '名古屋市港区',
    lat: 35.0906, lng: 136.8782, radius: 300, categories: ['テーマパーク・施設'],
    scene: 'nagoyaminato', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'シャチやイルカがいる、名古屋港の大きな水族館',
    welcome: 'ようこそ、名古屋港水族館へ！',
    item: { id: 'aichi-012-omiyage', name: 'シャチのぬいぐるみ' },
    alt: 'プールの見える客席に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。白いしっくいと格子の商家がならぶ、絞り染めの町・有松
    id: 'aichi-013', kind: 'dot', no: '023-13', name: '有松の町並み', pref: '愛知県', city: '名古屋市緑区',
    lat: 35.06731, lng: 136.97168, radius: 400, categories: ['街並み・港'],
    scene: 'arimatsu', times: ['day', 'morning', 'evening', 'night'],
    blurb: '東海道の、有松絞の商家が並ぶ町並み',
    welcome: 'ようこそ、有松の町並みへ！',
    item: { id: 'aichi-013-omiyage', name: '有松絞りの巾着' },
    alt: '東海道の古い通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。池に映る、帝国ホテルの中央玄関（明治村）
    id: 'aichi-014', kind: 'dot', no: '023-14', name: '博物館明治村', pref: '愛知県', city: '犬山市',
    lat: 35.34191, lng: 136.98927, radius: 700, categories: ['テーマパーク・施設', '城・史跡'],
    scene: 'meijimura', times: ['day', 'morning', 'evening', 'night'],
    blurb: '明治時代の建物を移した野外博物館。帝国ホテルの玄関がある',
    welcome: 'ようこそ、博物館明治村へ！',
    item: { id: 'aichi-014-omiyage', name: 'ハイカラリボン' },
    alt: '線路のそばに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。古い窯の道具を積みあげたもようの壁がつづく、瀬戸の小道
    id: 'aichi-015', kind: 'dot', no: '023-15', name: '瀬戸 窯垣の小径', pref: '愛知県', city: '瀬戸市',
    lat: 35.22539, lng: 137.11181, radius: 300, categories: ['街並み・港'],
    scene: 'kamagaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '焼き物の窯道具を積んだ壁が続く小道',
    welcome: 'ようこそ、瀬戸 窯垣の小径へ！',
    item: { id: 'aichi-015-omiyage', name: '染付のブローチ' },
    alt: '窯垣の小径に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。土管と焼酎びんの壁にはさまれた、常滑の坂とれんがの煙突
    id: 'aichi-016', kind: 'dot', no: '023-16', name: '常滑やきもの散歩道', pref: '愛知県', city: '常滑市',
    lat: 34.89049, lng: 136.83903, radius: 400, categories: ['街並み・港'],
    scene: 'tokoname', times: ['day', 'morning', 'evening', 'night'],
    blurb: '土管や焼酎びんを埋めた坂道が続く焼き物の町',
    welcome: 'ようこそ、常滑やきもの散歩道へ！',
    item: { id: 'aichi-016-omiyage', name: '招き猫のお面' },
    alt: '土管坂の下に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。海の上のまっすぐな滑走路と、伊勢湾のむこうの山なみ
    id: 'aichi-017', kind: 'dot', no: '023-17', name: '中部国際空港 セントレア', pref: '愛知県', city: '常滑市',
    lat: 34.85833, lng: 136.80528, radius: 500, categories: ['テーマパーク・施設'],
    scene: 'centrair', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海の上の空港。展望デッキと飛行機の展示館がある',
    welcome: 'ようこそ、中部国際空港 セントレアへ！',
    item: { id: 'aichi-017-omiyage', name: '飛行機のつばさ' },
    alt: '空港の展望デッキに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。黒い板壁の蔵がならぶ半田運河
    id: 'aichi-018', kind: 'dot', no: '023-18', name: '半田運河', pref: '愛知県', city: '半田市',
    lat: 34.89403, lng: 136.93353, radius: 300, categories: ['街並み・港'],
    scene: 'handaunga', times: ['day', 'morning', 'evening', 'night'],
    blurb: '黒い板壁の蔵が並ぶ運河。酢の博物館がある',
    welcome: 'ようこそ、半田運河へ！',
    item: { id: 'aichi-018-omiyage', name: 'すし桶のにぎりずし' },
    alt: '運河ぞいの石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。伊勢湾の岸にたつ、白い野間埼灯台
    id: 'aichi-019', kind: 'dot', no: '023-19', name: '野間埼灯台', pref: '愛知県', city: '美浜町',
    lat: 34.75778, lng: 136.84453, radius: 200, categories: ['自然・絶景'],
    scene: 'nomasaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '伊勢湾に沈む夕日を見られる白い灯台',
    welcome: 'ようこそ、野間埼灯台へ！',
    item: { id: 'aichi-019-omiyage', name: '南京錠のペンダント' },
    alt: '灯台の前の浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。たこのモニュメントと干しだこの、日間賀島の港
    id: 'aichi-020', kind: 'dot', no: '023-20', name: '日間賀島', pref: '愛知県', city: '南知多町',
    lat: 34.705, lng: 137.005, radius: 800, categories: ['自然・絶景', '食・市場'],
    scene: 'himakajima', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'タコとフグで知られる三河湾の小さな島',
    welcome: 'ようこそ、日間賀島へ！',
    item: { id: 'aichi-020-omiyage', name: 'たこの足のマフラー' },
    alt: '港の岸壁に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。黒い板壁の家がならぶ佐久島の道と、その先の海
    id: 'aichi-021', kind: 'dot', no: '023-21', name: '佐久島', pref: '愛知県', city: '西尾市',
    lat: 34.72944, lng: 137.0425, radius: 800, categories: ['自然・絶景', '街並み・港'],
    scene: 'sakushima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '黒壁の集落と、島じゅうに置かれた現代アートの島',
    welcome: 'ようこそ、佐久島へ！',
    item: { id: 'aichi-021-omiyage', name: 'アートのパレット' },
    alt: '黒壁の集落の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。赤い神橋とお堀の上にたつ岡崎城
    id: 'aichi-022', kind: 'dot', no: '023-22', name: '岡崎城', pref: '愛知県', city: '岡崎市',
    lat: 34.95639, lng: 137.15889, radius: 400, categories: ['城・史跡'],
    scene: 'okazakijo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '徳川家康が生まれた城。岡崎公園の中にある',
    welcome: 'ようこそ、岡崎城へ！',
    item: { id: 'aichi-022-omiyage', name: '三つ葉葵の印籠' },
    alt: 'お堀のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。木おけに石を積んだ、八丁味噌の蔵がならぶ道
    id: 'aichi-023', kind: 'dot', no: '023-23', name: '八丁味噌の蔵の町（八帖町）', pref: '愛知県', city: '岡崎市',
    lat: 34.95825, lng: 137.15268, radius: 200, categories: ['食・市場', '街並み・港'],
    scene: 'hatcho', times: ['day', 'morning', 'evening', 'night'],
    blurb: '木おけに石を積んで、二夏二冬ねかせる味噌の蔵',
    welcome: 'ようこそ、八丁味噌の蔵の町（八帖町）へ！',
    item: { id: 'aichi-023-omiyage', name: 'みそ田楽の串' },
    alt: '蔵通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。秋に咲く四季桜と、もみじの里・小原
    id: 'aichi-024', kind: 'dot', no: '023-24', name: '小原の四季桜', pref: '愛知県', city: '豊田市',
    lat: 35.2331, lng: 137.28776, radius: 500, categories: ['自然・絶景'],
    scene: 'shikizakura', times: ['day', 'morning', 'evening', 'night'],
    blurb: '春と秋の2回咲く桜。秋は紅葉といっしょに見られる',
    welcome: 'ようこそ、小原の四季桜へ！',
    item: { id: 'aichi-024-omiyage', name: '四季桜ともみじの花輪' },
    alt: '里山の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。長い橋でつながる、緑の森の竹島
    id: 'aichi-025', kind: 'dot', no: '023-25', name: '竹島', pref: '愛知県', city: '蒲郡市',
    lat: 34.81111, lng: 137.23167, radius: 400, categories: ['自然・絶景', '神社・寺'],
    scene: 'takeshima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '長い橋で渡る小さな島。八百富神社がある',
    welcome: 'ようこそ、竹島へ！',
    item: { id: 'aichi-025-omiyage', name: '竹島の竹のよこぶえ' },
    alt: '竹島海岸の浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。赤い前かけの石のきつねが、数百もならぶ豊川稲荷の霊狐塚
    id: 'aichi-026', kind: 'dot', no: '023-26', name: '豊川稲荷', pref: '愛知県', city: '豊川市',
    lat: 34.82452, lng: 137.39201, radius: 400, categories: ['神社・寺', '食・市場'],
    scene: 'toyokawainari', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'キツネの像がたくさん並ぶ霊狐塚がある寺。門前に稲荷寿司の店',
    welcome: 'ようこそ、豊川稲荷へ！',
    item: { id: 'aichi-026-omiyage', name: 'きつねのしっぽチャーム' },
    alt: '霊狐塚の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。広いアジアゾウの広場と、観覧車と展望塔
    id: 'aichi-027', kind: 'dot', no: '023-27', name: 'のんほいパーク', pref: '愛知県', city: '豊橋市',
    lat: 34.72111, lng: 137.43194, radius: 600, categories: ['テーマパーク・施設'],
    scene: 'nonhoi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '動物園・植物園・自然史博物館がまとまった公園',
    welcome: 'ようこそ、のんほいパークへ！',
    item: { id: 'aichi-027-omiyage', name: 'ゾウのじょうろ' },
    alt: 'ゾウの広場の前の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。波うちぎわの白い伊良湖岬灯台と、長い恋路ヶ浜、沖の神島
    id: 'aichi-028', kind: 'dot', no: '023-28', name: '伊良湖岬（恋路ヶ浜）', pref: '愛知県', city: '田原市',
    lat: 34.58119, lng: 137.01538, radius: 500, categories: ['自然・絶景'],
    scene: 'iragomisaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '渥美半島の先の岬。白い砂浜の恋路ヶ浜と灯台',
    welcome: 'ようこそ、伊良湖岬（恋路ヶ浜）へ！',
    item: { id: 'aichi-028-omiyage', name: '椰子の実のポシェット' },
    alt: '恋路ヶ浜に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。杉の大木にかこまれた鳳来寺山の石段と仁王門、うしろの鏡岩
    id: 'aichi-029', kind: 'dot', no: '023-29', name: '鳳来寺（鳳来寺山）', pref: '愛知県', city: '新城市',
    lat: 34.97874, lng: 137.58619, radius: 400, categories: ['神社・寺', '自然・絶景'],
    scene: 'horaiji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '1425段の石段の先にある山の寺。近くに東照宮',
    welcome: 'ようこそ、鳳来寺（鳳来寺山）へ！',
    item: { id: 'aichi-029-omiyage', name: 'コノハズクの帽子' },
    alt: '長い石段の下に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex（昼・夜・雪の3枚）。愛知でいちばん高い茶臼山高原と、かさなる山なみ
    id: 'aichi-030', kind: 'dot', no: '023-30', name: '茶臼山高原', pref: '愛知県', city: '豊根村',
    lat: 35.225, lng: 137.66111, radius: 500, categories: ['自然・絶景'],
    scene: 'chausuyama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '愛知県でいちばん高い所の高原。芝桜の丘がある',
    welcome: 'ようこそ、茶臼山高原へ！',
    item: { id: 'aichi-030-omiyage', name: '芝桜のポンポン' },
    alt: '山の上の小道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。五十鈴川の岸から横に見る、内宮の白木の宇治橋と鳥居
    id: 'mie-001', kind: 'dot', no: '024-01', name: '伊勢神宮 内宮', pref: '三重県', city: '伊勢市',
    lat: 34.454982, lng: 136.725163, radius: 500, categories: ['神社・寺'],
    scene: 'isenaiku', times: ['day', 'morning', 'evening', 'night'],
    blurb: '天照大御神をまつる。五十鈴川にかかる宇治橋を渡って参拝する',
    welcome: 'ようこそ、伊勢神宮 内宮へ！',
    item: { id: 'mie-001-omiyage', name: '宇治橋の髪どめ' },
    alt: '五十鈴川の岸に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。内堀から見上げる、高い石垣の上の白い伊賀上野城
    id: 'mie-002', kind: 'dot', no: '024-02', name: '伊賀上野城', pref: '三重県', city: '伊賀市',
    lat: 34.770091, lng: 136.127194, radius: 300, categories: ['城・史跡'],
    scene: 'igaueno', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高い石垣で知られる城。忍者の里・伊賀にある',
    welcome: 'ようこそ、伊賀上野城へ！',
    item: { id: 'mie-002-omiyage', name: '忍者のずきん' },
    alt: '内堀のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。池のほとりの2つの白いチャペルと、広い花畑
    id: 'mie-003', kind: 'dot', no: '024-03', name: '長島の花と光の庭', pref: '三重県', city: '桑名市',
    lat: 35.081111, lng: 136.703556, radius: 400, categories: ['テーマパーク・施設', '夜景'],
    scene: 'nabana', times: ['day', 'morning', 'evening', 'night'],
    blurb: '花の公園。冬のイルミネーションで知られる',
    welcome: 'ようこそ、長島の花と光の庭へ！',
    item: { id: 'mie-003-omiyage', name: '光の花のランタン' },
    alt: '花ひろばの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。太いしめなわで結ばれた大小2つの夫婦岩と、伊勢湾
    id: 'mie-004', kind: 'dot', no: '024-04', name: '夫婦岩（二見興玉神社）', pref: '三重県', city: '伊勢市',
    lat: 34.50895, lng: 136.78782, radius: 250, categories: ['神社・寺', '自然・絶景'],
    scene: 'meotoiwa', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'しめ縄で結ばれた、海の中の2つの岩',
    welcome: 'ようこそ、夫婦岩（二見興玉神社）へ！',
    item: { id: 'mie-004-omiyage', name: '夫婦岩と朝日のヘアピン' },
    alt: '岩の前の岸に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。横山展望台から見下ろす、島と真珠いかだの英虞湾
    id: 'mie-005', kind: 'dot', no: '024-05', name: '横山展望台（英虞湾）', pref: '三重県', city: '志摩市',
    lat: 34.324417, lng: 136.788028, radius: 300, categories: ['自然・絶景'],
    scene: 'yokoyama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '入り組んだ英虞湾と島々を見下ろす展望台',
    welcome: 'ようこそ、横山展望台（英虞湾）へ！',
    item: { id: 'mie-005-omiyage', name: '英虞湾の島の地図' },
    alt: '展望台の木のテラスに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。切妻の木の家がならぶ、内宮の門前町おはらい町
    id: 'mie-006', kind: 'dot', no: '024-06', name: 'おはらい町（内宮の門前町）', pref: '三重県', city: '伊勢市',
    lat: 34.46319, lng: 136.72309, radius: 400, categories: ['食・市場', '街並み・港'],
    scene: 'oharaimachi', times: ['day', 'morning', 'evening', 'night'],
    blurb: '内宮の前に続く通り。伊勢うどんや和菓子の店が並ぶ',
    welcome: 'ようこそ、おはらい町（内宮の門前町）へ！',
    item: { id: 'mie-006-omiyage', name: 'おかげ犬のポシェット' },
    alt: '石だたみの通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。まがたま池と奉納舞台、うしろに外宮の森
    id: 'mie-007', kind: 'dot', no: '024-07', name: '伊勢神宮 外宮', pref: '三重県', city: '伊勢市',
    lat: 34.48722, lng: 136.70333, radius: 400, categories: ['神社・寺'],
    scene: 'isegeku', times: ['day', 'morning', 'evening', 'night'],
    blurb: '衣食住の神・豊受大御神をまつる。外宮から先にお参りするのがならわし',
    welcome: 'ようこそ、伊勢神宮 外宮へ！',
    item: { id: 'mie-007-omiyage', name: 'まがたまの首かざり' },
    alt: '池のほとりの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。朝熊山の山頂の赤いポストと足湯、見下ろす伊勢湾の島々
    id: 'mie-008', kind: 'dot', no: '024-08', name: '朝熊山頂展望台（伊勢志摩スカイライン）', pref: '三重県', city: '伊勢市',
    lat: 34.46111, lng: 136.78056, radius: 300, categories: ['自然・絶景'],
    scene: 'asamayama', times: ['day', 'morning', 'evening', 'night'],
    blurb: '伊勢湾を見下ろす山の上の展望台。足湯がある',
    welcome: 'ようこそ、朝熊山頂展望台（伊勢志摩スカイライン）へ！',
    item: { id: 'mie-008-omiyage', name: '天空のポストのかばん' },
    alt: '山頂のテラスに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。海草の水そうを、ジュゴンが泳ぐ鳥羽の水族館
    id: 'mie-009', kind: 'dot', no: '024-09', name: '鳥羽の水族館', pref: '三重県', city: '鳥羽市',
    lat: 34.48201, lng: 136.84533, radius: 300, categories: ['テーマパーク・施設'],
    scene: 'tobasuikan', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ジュゴンなど約1200種の生き物がいる水族館',
    welcome: 'ようこそ、鳥羽の水族館へ！',
    item: { id: 'mie-009-omiyage', name: 'ジュゴンのだき枕' },
    alt: '大きな水そうの前に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。鳥羽の海にうかぶ真珠の島と、島へわたる橋
    id: 'mie-010', kind: 'dot', no: '024-10', name: '鳥羽の真珠の島', pref: '三重県', city: '鳥羽市',
    lat: 34.48333, lng: 136.84694, radius: 300, categories: ['テーマパーク・施設', '自然・絶景'],
    scene: 'shinjushima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '真珠の養殖が始まった島。海女の実演がある',
    welcome: 'ようこそ、鳥羽の真珠の島へ！',
    item: { id: 'mie-010-omiyage', name: '真珠の首かざり' },
    alt: '海ぞいの遊歩道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。漁師の家がぎっしりならぶ、答志島の港
    id: 'mie-011', kind: 'dot', no: '024-11', name: '答志島', pref: '三重県', city: '鳥羽市',
    lat: 34.5203, lng: 136.878, radius: 800, categories: ['街並み・港', '食・市場'],
    scene: 'toshijima', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海女と漁師の島。路地の家の壁に「八」の字が書かれる',
    welcome: 'ようこそ、答志島へ！',
    item: { id: 'mie-011-omiyage', name: '「八」の字のバッジ' },
    alt: '港の岸壁に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。海女の町・相差の、森の中の小さな石神さん
    id: 'mie-012', kind: 'dot', no: '024-12', name: '相差（石神さん）', pref: '三重県', city: '鳥羽市',
    lat: 34.38874, lng: 136.9018, radius: 300, categories: ['神社・寺', '街並み・港'],
    scene: 'ishigami', times: ['day', 'morning', 'evening', 'night'],
    blurb: '海女の町・相差の神社。女性の願いを一つかなえるといわれる石神さん',
    welcome: 'ようこそ、相差（石神さん）へ！',
    item: { id: 'mie-012-omiyage', name: '海女の磯頭巾' },
    alt: '参道の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。だいだい色のかべの広場とふん水、丘の上の石の城
    id: 'mie-013', kind: 'dot', no: '024-13', name: '志摩のスペインの町のテーマパーク', pref: '三重県', city: '志摩市',
    lat: 34.36181, lng: 136.84428, radius: 700, categories: ['テーマパーク・施設'],
    scene: 'shimaspain', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'スペインの町並みを再現したテーマパーク',
    welcome: 'ようこそ、志摩のスペインの町のテーマパークへ！',
    item: { id: 'mie-013-omiyage', name: 'フラメンコのカスタネット' },
    alt: 'スペインの町の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。がけの上に白い大王埼灯台が立つ、波切の岬
    id: 'mie-014', kind: 'dot', no: '024-14', name: '大王埼灯台', pref: '三重県', city: '志摩市',
    lat: 34.27611, lng: 136.89944, radius: 300, categories: ['自然・絶景', '街並み・港'],
    scene: 'daiozaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '波切の漁港の町の上に立つ、上れる白い灯台',
    welcome: 'ようこそ、大王埼灯台へ！',
    item: { id: 'mie-014-omiyage', name: '絵かきのベレー帽' },
    alt: '向かいの岬の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。杉の大木の参道と、白木の鳥居の瀧原宮
    id: 'mie-015', kind: 'dot', no: '024-15', name: '瀧原宮', pref: '三重県', city: '大紀町',
    lat: 34.36605, lng: 136.42591, radius: 400, categories: ['神社・寺'],
    scene: 'takihara', times: ['day', 'morning', 'evening', 'night'],
    blurb: '皇大神宮の別宮。杉の大木の参道が続く',
    welcome: 'ようこそ、瀧原宮へ！',
    item: { id: 'mie-015-omiyage', name: '杉の葉のケープ' },
    alt: '参道の玉砂利に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。苔むした石だたみが、ひのきの森をのぼる馬越峠
    id: 'mie-016', kind: 'dot', no: '024-16', name: '熊野古道 馬越峠', pref: '三重県', city: '紀北町',
    lat: 34.09186, lng: 136.20164, radius: 400, categories: ['城・史跡', '自然・絶景'],
    scene: 'magose', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'ヒノキの森の中に江戸時代の石畳が続く、熊野古道の峠道',
    welcome: 'ようこそ、熊野古道 馬越峠へ！',
    item: { id: 'mie-016-omiyage', name: 'めはりずし' },
    alt: '石だたみの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。波と風がけずった大きな岩のくぼみの鬼ヶ城と、熊野の海
    id: 'mie-017', kind: 'dot', no: '024-17', name: '鬼ヶ城', pref: '三重県', city: '熊野市',
    lat: 33.89029, lng: 136.11636, radius: 400, categories: ['自然・絶景'],
    scene: 'onigajo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '波と風がけずった岩のくぼみが続く海岸。世界遺産の一部',
    welcome: 'ようこそ、鬼ヶ城へ！',
    item: { id: 'mie-017-omiyage', name: '鬼のつのカチューシャ' },
    alt: '岩の広場に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。高さ45mの大きな岩をまつる、花の窟（社殿はない）
    id: 'mie-018', kind: 'dot', no: '024-18', name: '花の窟神社', pref: '三重県', city: '熊野市',
    lat: 33.87986, lng: 136.09333, radius: 200, categories: ['神社・寺'],
    scene: 'hananoiwaya', times: ['day', 'morning', 'evening', 'night'],
    blurb: '高さ約45mの大きな岩をまつる神社。日本書紀にも出てくる',
    welcome: 'ようこそ、花の窟神社へ！',
    item: { id: 'mie-018-omiyage', name: '七里御浜の小石の首かざり' },
    alt: '白い玉砂利の庭に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。山の斜面に1300枚をこえる田んぼがかさなる、丸山千枚田
    id: 'mie-019', kind: 'dot', no: '024-19', name: '丸山千枚田', pref: '三重県', city: '熊野市',
    lat: 33.875, lng: 135.95556, radius: 400, categories: ['自然・絶景'],
    scene: 'maruyamasenmaida', times: ['day', 'morning', 'evening', 'night'],
    blurb: '山の斜面に1300枚をこえる小さな田んぼが重なる棚田',
    welcome: 'ようこそ、丸山千枚田へ！',
    item: { id: 'mie-019-omiyage', name: '千枚田の稲穂のたば' },
    alt: '棚田を見下ろす道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。白い布のようにまっすぐ落ちる、赤目四十八滝の布曳滝
    id: 'mie-020', kind: 'dot', no: '024-20', name: '赤目四十八滝', pref: '三重県', city: '名張市',
    lat: 34.55917, lng: 136.09167, radius: 500, categories: ['自然・絶景'],
    scene: 'akame', times: ['day', 'morning', 'evening', 'night'],
    blurb: '渓谷ぞいの遊歩道で次々に滝が見られる',
    welcome: 'ようこそ、赤目四十八滝へ！',
    item: { id: 'mie-020-omiyage', name: '忍者の巻物' },
    alt: '滝つぼのほとりに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。格子窓と白いしっくいの町家がつづく関宿と、鈴鹿の山
    id: 'mie-021', kind: 'dot', no: '024-21', name: '関宿', pref: '三重県', city: '亀山市',
    lat: 34.85166, lng: 136.40035, radius: 500, categories: ['街並み・港', '城・史跡'],
    scene: 'sekijuku', times: ['day', 'morning', 'evening', 'night'],
    blurb: '東海道の宿場町。約1.8kmにわたり古い家並みが残る',
    welcome: 'ようこそ、関宿へ！',
    item: { id: 'mie-021-omiyage', name: '東海道の道中笠' },
    alt: '東海道の通りに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。長い直線コースとピットの建物、うしろに白い観覧車
    id: 'mie-022', kind: 'dot', no: '024-22', name: '鈴鹿の国際レースコース', pref: '三重県', city: '鈴鹿市',
    lat: 34.84167, lng: 136.53889, radius: 800, categories: ['テーマパーク・施設'],
    scene: 'suzukacircuit', times: ['day', 'morning', 'evening', 'night'],
    blurb: '世界のレースが開かれるコース。遊園地もある',
    welcome: 'ようこそ、鈴鹿の国際レースコースへ！',
    item: { id: 'mie-022-omiyage', name: 'チェッカーフラッグ' },
    alt: '客席の前の通路に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。杉の大木の参道と、椿大神社の拝殿、小さな滝
    id: 'mie-023', kind: 'dot', no: '024-23', name: '椿大神社', pref: '三重県', city: '鈴鹿市',
    lat: 34.9643, lng: 136.45203, radius: 300, categories: ['神社・寺'],
    scene: 'tsubaki', times: ['day', 'morning', 'evening', 'night'],
    blurb: '猿田彦大神をまつる、鈴鹿山脈のふもとの神社',
    welcome: 'ようこそ、椿大神社へ！',
    item: { id: 'mie-023-omiyage', name: '椿の花の髪かざり' },
    alt: '参道の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。御在所岳の谷にそびえる、高さ61mの白い鉄塔
    id: 'mie-024', kind: 'dot', no: '024-24', name: '湯の山温泉のロープウエイ（御在所岳）', pref: '三重県', city: '菰野町',
    lat: 35.01825, lng: 136.43525, radius: 400, categories: ['自然・絶景', '温泉'],
    scene: 'gozaisho', times: ['day', 'morning', 'evening', 'night'],
    blurb: '湯の山温泉から御在所岳の山上へ登るロープウエイ',
    welcome: 'ようこそ、湯の山温泉のロープウエイ（御在所岳）へ！',
    item: { id: 'mie-024-omiyage', name: '樹氷の耳あて' },
    alt: '山の上の展望台に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。川ごしに見る、大きなコースターと観覧車の遊園地
    id: 'mie-025', kind: 'dot', no: '024-25', name: '長島の大きな遊園地', pref: '三重県', city: '桑名市',
    lat: 35.0297, lng: 136.73001, radius: 800, categories: ['テーマパーク・施設', '温泉'],
    scene: 'nagashimapark', times: ['day', 'morning', 'evening', 'night'],
    blurb: '大きなジェットコースターのある遊園地。長島温泉のそば',
    welcome: 'ようこそ、長島の大きな遊園地へ！',
    item: { id: 'mie-025-omiyage', name: '観覧車のポシェット' },
    alt: '川の堤防の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。展望室の大きな窓から見下ろす、四日市の港とコンビナート
    id: 'mie-026', kind: 'dot', no: '024-26', name: '四日市港ポートビル（うみてらす14）', pref: '三重県', city: '四日市市',
    lat: 34.9933, lng: 136.658, radius: 200, categories: ['夜景'],
    scene: 'yokkaichiport', times: ['day', 'morning', 'evening', 'night'],
    blurb: '14階の展望台から、四日市のコンビナートの工場夜景が見える',
    welcome: 'ようこそ、四日市港ポートビル（うみてらす14）へ！',
    item: { id: 'mie-026-omiyage', name: '工場夜景のヘルメット' },
    alt: '14階の展望室に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。しだれ梅がならぶ、結城神社の庭と拝殿
    id: 'mie-027', kind: 'dot', no: '024-27', name: '結城神社', pref: '三重県', city: '津市',
    lat: 34.6977, lng: 136.515, radius: 300, categories: ['神社・寺'],
    scene: 'yukijinja', times: ['day', 'morning', 'evening', 'night'],
    blurb: 'たくさんのしだれ梅で知られる神社',
    welcome: 'ようこそ、結城神社へ！',
    item: { id: 'mie-027-omiyage', name: 'しだれ梅の帯どめ' },
    alt: 'しだれ梅の庭の道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。大きな屋根の御影堂と如来堂がならぶ、専修寺の境内
    id: 'mie-028', kind: 'dot', no: '024-28', name: '高田本山専修寺', pref: '三重県', city: '津市',
    lat: 34.76211, lng: 136.50359, radius: 400, categories: ['神社・寺'],
    scene: 'senjuji', times: ['day', 'morning', 'evening', 'night'],
    blurb: '真宗高田派の本山。国宝の御影堂と如来堂',
    welcome: 'ようこそ、高田本山専修寺へ！',
    item: { id: 'mie-028-omiyage', name: '大屋根の瓦のポーチ' },
    alt: '広い境内の石だたみに分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。槇垣と武士の長屋がつづく御城番屋敷と、松坂城跡の石垣
    id: 'mie-029', kind: 'dot', no: '024-29', name: '松坂城跡（御城番屋敷）', pref: '三重県', city: '松阪市',
    lat: 34.57449, lng: 136.52735, radius: 400, categories: ['城・史跡', '街並み・港'],
    scene: 'matsusakajo', times: ['day', 'morning', 'evening', 'night'],
    blurb: '蒲生氏郷が築いた城の石垣と、武士の長屋の御城番屋敷',
    welcome: 'ようこそ、松坂城跡（御城番屋敷）へ！',
    item: { id: 'mie-029-omiyage', name: '松阪もめんの手さげ' },
    alt: '石だたみの道に分身キャラが立つ、動くドット絵カード',
  },
  {
    // 絵は Codex。大きな木の屋根の市場がならぶ、丘の上の食と温泉の村
    id: 'mie-030', kind: 'dot', no: '024-30', name: '多気の食と温泉の村', pref: '三重県', city: '多気町',
    lat: 34.45883, lng: 136.51408, radius: 800, categories: ['食・市場', 'テーマパーク・施設'],
    scene: 'takivillage', times: ['day', 'morning', 'evening', 'night'],
    blurb: '食の店や温泉が集まる大きな商業リゾート',
    welcome: 'ようこそ、多気の食と温泉の村へ！',
    item: { id: 'mie-030-omiyage', name: '薬草のブーケ' },
    alt: 'まんなかの通りに分身キャラが立つ、動くドット絵カード',
  },
];

// 写真の名所は、時間帯の色づけをコードで行う（形は変えない）ので4つの時間帯すべてを持つ
const PHOTO = PHOTO_PLACES.filter(p => !DOT.some(d => d.id === p.id)).map(p => ({   // ドット絵ができた名所は、写真のほうを外す
  ...p, kind: 'photo', scene: 'photo:' + p.id, times: ['morning', 'day', 'evening', 'night'],
  welcome: `ようこそ、${p.name}へ！`,
  item: { id: `${p.id}-omiyage`, name: `${p.name}のおみやげ（仮）` },
  alt: `${p.name}の写真に分身キャラが立つ、仮のカード`,
}));

// 絵も写真もまだの名所：背景は景色を描かない無地（空色の上下のぼかし）にして、時間帯の色づけだけする
export const PLAIN_BG = 'assets/photos/plain.png';
const PLAIN = PLAIN_PLACES.filter(p => !DOT.some(d => d.id === p.id)).map(p => ({   // ドット絵ができた名所は、無地のほうを外す
  ...p, kind: 'plain', scene: 'plain:' + p.id, times: ['morning', 'day', 'evening', 'night'],
  welcome: `ようこそ、${p.name}へ！`,
  item: { id: `${p.id}-omiyage`, name: `${p.name}のおみやげ（仮）` },
  alt: `${p.name}の仮のカード（絵はまだ）`,
}));

export const PLACES = [...DOT, ...PHOTO, ...PLAIN];
// 到着ボーナス（2026-12-02 くりた「到着報酬つくっていかないとね」）：はじめて着いたときにもらえる、その名所だけの身につける品。名前は名所帳の bonus（rewards.js）
//   品の番号は 'r_<名所の id>'（小物カタログ acc/catalog.json の id と同じ。絵のある品は、お着替えの「小物」で着けられる）。oldId：前の「○○のおみやげ（仮）」の番号（記録を読みかえる）
for (const p of PLACES) { const b = BONUS[p.id], old = p.item?.id; p.item = { id: 'r_' + p.id, name: b ? b[0] : p.item?.name || `${p.name}のおみやげ`, slot: b?.[1] || '', why: b?.[2] || '', oldId: old }; p.shop = (SHOP[p.id] || []).map(([name, slot]) => ({ name, slot })); }   // shop：現地ショップの品（いまはデータだけ）
export const placeById = id => PLACES.find(p => p.id === id);

export const LABEL = {
  time: { morning: '朝', day: '昼', evening: '夕暮れ', night: '夜' },
  weather: { clear: '晴れ', cloudy: '曇り', rain: '雨', snow: '雪', unknown: '天気不明' },
  season: { spring: '春', summer: '夏', autumn: '秋', winter: '冬' },
};
export const CHIP_COLOR = { time: '#FFC857', weather: '#3ED6C4', season: '#FF9A8A' };
export const TIMES = ['morning', 'day', 'evening', 'night'];
export const WEATHERS = ['clear', 'cloudy', 'rain', 'snow'];

export function seasonOf(d = new Date()) {
  const m = d.getMonth() + 1;
  return m <= 2 || m === 12 ? 'winter' : m <= 5 ? 'spring' : m <= 8 ? 'summer' : 'autumn';
}
