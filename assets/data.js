/* 2027-01-30〜31 スノボ（妙高・ペンション Do 泊）の準備用ページのデータ。第 5 版（2026-12-25）。
   数字は research/facts.md 末尾「1/30〜31 の事実」と research/update-0130.md（U-xx）、宿は research/candidate-4-do.md（F4-xx）の行だけから写した。
   ref はその行の番号（画面には出さず、出典名を出す）。1 人の総額は money の行から描画のときに足す（500 円単位）。 */
/* DATA START */
window.DATA = {
  asOf: '2026-12-25',
  refAsOf: { 'F4-': '2026-12-02', 'FA-': '2026-12-01' },
  trip: { from: '2027-01-30', to: '2027-01-31', label: '1/30（土）〜31（日）・1 泊', people: 3 },

  /* ---------- 決まったこと（入口の帯） ---------- */
  decided: [
    { k: '宿', v: 'ペンション Do', note: '3 人 1 室・素泊まり', tag: '予約済み', ref: ['S-02', 'U-01'] },
    { k: '移動', v: '友人の車', note: '3 人で 1 台', tag: '確定', ref: ['S-03'] },
    { k: '無料キャンセル', v: '1/22 まで', note: '2027-01-22 23:59 まで。雪とナイターは 1/20〜21 に見てから決める。規定は要確認', tag: '要確認', ref: ['U-04', 'FR5-01'] }
  ],
  /* 雪の状況（畳まない。入口と山のページの先頭近く） */
  snow: {
    title: '2026-12-25 時点で積雪不足',
    text: '赤倉温泉は積雪 4 cm でプレオープン延期、杉ノ原・池の平も延期。1 月 20〜21 日（無料キャンセルの前）と出発の前日に取り直す。',
    ref: ['U-17a', 'U-17b', 'U-17c', 'U-17d', 'FR5-01']
  },

  /* ---------- お金（1 人あたり・500 円単位） ---------- */
  money: {
    rule: '宿（3 人 1 室）＋朝食 1＋夕食 1＋リフト 2 日＋車。昼食・飲み物・温泉・レンタルは別。500 円単位に丸める',
    rows: {
      stay: { label: '宿', v: 8000, tag: '仮置き', note: '3 人 1 室 24,000 円 ÷ 3。1/30 の額は画面に出ないので、同じ部屋の別の土曜の額から置いた', ref: ['U-01', 'U-02', 'U-03'] },
      breakfast: { label: '朝食（前夜に買う）', lo: 500, hi: 1000, tag: '推測', note: 'パン・おにぎりの相場', ref: ['U-32'] },
      dinner: { label: '夕食', lo: 1500, hi: 6000, tag: '推測', note: '下限は買って部屋、上限は外食', ref: ['U-30', 'U-37'] },
      car: { label: '車（高速とガソリンを 3 人で割る）', lo: 5600, hi: 8000, tag: '推測', note: '出発地で変わる', ref: ['FA-09'] }
    },
    /* 組み合わせ 5 通り（山のページと準備のページで同じ行を出す） */
    combos: [
      { id: 'ak2', label: 'アカカン 2 日', sat: 'アカカン', sun: 'アカカン', liftLo: 12300, liftHi: 12300, liftNote: '2 日連続券 12,300', ref: ['U-50', 'U-56'] },
      { id: 'ak2n', label: 'アカカン 2 日＋土曜のナイター券', sat: 'アカカン＋夜は赤倉温泉', sun: 'アカカン', liftLo: 15800, liftHi: 15800, liftNote: '2 日連続券 12,300＋ナイター券 3,500', ref: ['U-56', 'U-12'] },
      { id: 'akon', label: '土は赤倉温泉の通し券＋日はアカカン', sat: '赤倉温泉（ナイターまで）', sun: 'アカカン', liftLo: 15500, liftHi: 15500, liftNote: '1day passport 8,500＋アカカン 1 日 7,000', ref: ['U-12', 'U-50'] },
      { id: 'aksg', label: '土はアカカン＋日は杉ノ原', sat: 'アカカン', sun: '杉ノ原', liftLo: 16333, liftHi: 16667, liftNote: '7,000＋9,000＋駐車 1,000〜2,000 を 3 人で割る', ref: ['U-50', 'U-53', 'FR-01'] },
      { id: 'akse', label: '土はアカカン＋日は関温泉', sat: 'アカカン', sun: '関温泉', liftLo: 12000, liftHi: 12000, liftNote: '7,000＋5,000', ref: ['U-50', 'U-54'] }
    ],
    /* 台帳の丸め後の値（build.js が計算と突き合わせる） */
    expect: { ak2: [28000, 35500], ak2n: [31500, 39000], akon: [31000, 38500], aksg: [32000, 39500], akse: [27500, 35000] },
    widthWhy: '幅は夕食（買って部屋 1,500〜外食 6,000）と車（出発地で 5,600〜8,000）。',
    extras: [
      { k: '板のレンタル 2 日（借りる人）', v: '6,000〜9,900', note: '板だけ 6,000〜8,900・板＋ブーツ 7,500〜9,900', tag: '', ref: ['U-70', 'U-71', 'U-72'] },
      { k: '日帰り温泉', v: '450〜800', note: '貸タオル 400 は別', tag: '要確認', ref: ['U-20', 'U-21'] },
      { k: 'ナイター券（上の 2 通り以外で行くなら）', v: '3,500', note: '17:00〜21:00', tag: '', ref: ['U-12'] }
    ]
  },

  /* ---------- 入口 ---------- */
  index: {
    hero: 'akr-hotel',
    h1: ['妙高で、', '2 日滑る。'],
    sub: '2027 年 1 月 30 日（土）〜31 日（日）。ペンション Do に 1 泊、3 人ともスノーボード。',
    decide: [
      { page: 'night', c: 'c1', k: '土曜の夜', q: 'ナイター・日帰り温泉・夕食をどう組む？', n: '3 つの型を 4 項目で比べる', photo: 'ak-night' },
      { page: 'mountain', c: 'c2', k: '滑る山', q: '土と日、どの山で滑る？', n: '5 つの山と 5 通りの組み合わせ', photo: 'ak-lift' },
      { page: 'prep', c: 'c3', k: '出発と準備', q: '何時に出て、出発までに何を済ませる？', n: 'やることを期限順に', photo: 'ak-street' }
    ],
    mood: { id: 'kG9_lxoVyMs', note: 'アカカンと赤倉温泉、隣どうしの 2 つを行き来する 1 日' }
  },

  /* ---------- 夜 ---------- */
  night: {
    hero: 'ak-night',
    lead: '3 つの型を同じ 4 項目で並べた。決めるのは 3 人。',
    safety: {
      title: '夜の運転',
      items: [
        '運転する人は、宿に戻るまで飲めない（型 A と C）。',
        'ナイターの後に通る宿の前の道は坂で、凍結や雪かきの最中に車が滑った口コミがある。',
        'ナイターが 1/30 に営業するかはまだ出ていない（定休日あり）。1 月 20〜21 日と前日に電話で確かめる。'
      ],
      ref: ['F4-11', 'F4-rev', 'U-10']
    },
    keys: [
      { id: 'add', k: '1 人の追加の額', s: '夕食のほか' },
      { id: 'drink', k: '運転する人は飲める？', s: '' },
      { id: 'close', k: '締切になる時刻', s: '' },
      { id: 'home', k: '宿に着く目安', s: '' }
    ],
    types: [
      {
        id: 'A', k: 'ナイターあり', s: 'チェックイン → ナイター → 温泉 → 部屋かつぐみで夕食',
        cells: {
          add: { v: '4,300 円', n: 'ナイター券 3,500＋温泉 800（改定予定）', tag: '要確認' },
          drink: { v: '飲めない', n: '宿に戻るまで', ng: true },
          close: { v: '22:00', n: '温泉の最終入館・つぐみのラストオーダー' },
          home: { v: '22:30〜23:10', n: 'ナイターの前にチェックインしておく', tag: '推測' }
        },
        steps: [
          { t: '16:00', k: '滑り終わり', v: 'アカカンはゴンドラ 15:45・リフト 16:00 まで', ref: ['U-50'] },
          { t: '続けて', k: '宿でチェックイン', v: '15:00 から。先に済ませると、受付が何時までかを気にしなくていい', ref: ['U-06', 'FR5-02d'] },
          { t: '続けて', k: 'セブンで夜食と朝食', v: '24 時間。アカカン → 宿 → セブン → 赤倉温泉 P1 は車 約 15 分', tag: '目安', ref: ['U-32', 'FR5-02d'] },
          { t: '17:05〜17:15', k: 'ナイター 〜21:00', v: '赤倉温泉スキー場。券 3,500 円、P1 は無料', tag: '要確認', ref: ['U-11', 'U-12', 'U-13', 'FR5-02d'] },
          { t: '(a)', k: '21:00 まで滑る', v: 'アルペンブリックスパに 21:30〜21:40 着（最終入館 22:00、800 円・改定予定）→ 夕食は買っておいた物を部屋で', tag: '推測', ref: ['U-20', 'FR5-02a'] },
          { t: '(b)', k: '風呂もつぐみも', v: '20:15 ごろ上がる → スパ → つぐみ（同じ建物・ラストオーダー 22:00）', tag: '推測', ref: ['U-34', 'FR5-02b'] },
          { t: '22:30〜23:10', k: '宿へ', v: '車 約 5 分。運転する人は宿に戻るまで飲めない', tag: '推測', ref: ['FR5-02', 'U-06'] }
        ],
        notes: [
          { v: '先にチェックインしておく。玄関が何時まで開くかは宿に確認', tag: '要確認', ref: ['U-06', 'S-04'] },
          { v: 'ナルスはアカカンから逆方向で往復 約 20 分。ナイターの日はセブン', tag: '目安', ref: ['FR5-02c'] },
          { v: '4,300 円はナイター券込み。総額の表の「＋ナイター券」の行と二重に足さない', tag: '', ref: ['U-12'] }
        ]
      },
      {
        id: 'B', k: 'ナイターなし', s: '風呂に寄ってから、宿で部屋飲み',
        cells: {
          add: { v: '450〜800 円', n: '温泉だけ（ふれあい会館かスパ。スパの 800 は改定予定）', tag: '要確認' },
          drink: { v: '3 人とも飲める', n: '宿に戻ってから', ok: true },
          close: { v: '19:30', n: '第一スーパーの閉店（ナルスは 22:00）' },
          home: { v: '18〜19 時台', n: '買い出しの後', tag: '推測' }
        },
        steps: [
          { t: '16:00', k: '滑り終わり', v: 'アカカン', ref: ['U-50'] },
          { t: '16:30', k: 'ふれあい会館 〜20:30', v: '450 円・車 約 6 分・木曜休。アルペンブリックスパ（800 円）でもいい', ref: ['U-21', 'U-20'] },
          { t: '帰り', k: '夕食と朝食を買う', v: '第一スーパー（19:30 まで・車 約 6 分）。遅くなればナルス（22:00 まで）', ref: ['U-31', 'U-30'] },
          { t: '夕食', k: '宿で', v: '冷蔵庫・電子レンジ・湯沸かしを使える。3 人とも飲める', ref: ['F4-16', 'U-33'] }
        ],
        notes: [
          { v: 'ふれあい会館は 1/4〜2/28 は 20:30 まで。滑った後すぐに寄る', tag: '', ref: ['U-21'] },
          { v: 'ふれあい会館は現金のみ。第一スーパー（19:30 閉店）に寄るなら 19:00 までに出る', tag: '目安', ref: ['FR5-04'] }
        ]
      },
      {
        id: 'C', k: '外食', s: '温泉街か池の平の店へ車で',
        cells: {
          add: { v: '0〜1,500 円', n: 'タクシーで行くなら往復 1,200〜1,500', tag: '推測' },
          drink: { v: '飲めない', n: 'タクシーなら飲める', ng: true },
          close: { v: '19:30〜24:00', n: '店ごと。温泉街は 21:00〜22:30' },
          home: { v: '21〜22 時台', n: '店を出てから車 約 5〜8 分', tag: '推測' }
        },
        steps: [
          { t: '16:00', k: '滑り終わり', v: 'アカカン', ref: ['U-50'] },
          { t: '16:30', k: '宿に寄るか、朝食を買う', v: 'セブン（24 時間）', ref: ['U-32'] },
          { t: '17:00〜', k: '夕食', v: '温泉街の店（予約が要る店が多い）・つぐみ・やまぎし', ref: ['U-37', 'U-34', 'U-36'] },
          { t: '帰り', k: '宿へ', v: '運転する人は飲めない。タクシーは 23:30 まで', ref: ['U-39'] }
        ],
        notes: [
          { v: 'タクシーなら往復 1 人 約 1,200〜1,500 円（冬の割増の率を当てた計算）', tag: '推測', ref: ['U-39'] },
          { v: '運転代行が赤倉・池の平まで来るかと額は見つからなかった', tag: '要確認', ref: ['U-40'] },
          { v: '店は 1 月上旬に予約。タクシーなら行きと帰りを前日までに予約。満席なら つぐみ か やまぎし', tag: '', ref: ['FR5-06'] }
        ]
      }
    ],
    proposal: {
      v: '昼はアカカン → 宿でチェックイン → 赤倉温泉のナイター → アルペンブリックスパ → 買っておいた夕食を部屋で。',
      why: '3 人の言葉「ナイター」「日帰り温泉」「買って部屋」に合う。',
      ref: ['U-11', 'U-20', 'U-32', 'FR5-02']
    },
    nighter: {
      facts: [
        { k: '時間', v: '17:00〜21:00', tag: '確定', ref: ['U-11'] },
        { k: '1/30 の営業', v: '12/19〜3/14、定休日あり。1/30 が営業日かは未公表。電話 0255-87-2125', tag: '要確認', ref: ['U-10'] },
        { k: 'コース', v: 'くまどーのパノラマコース。毎週土曜はナイター前に圧雪', ref: ['U-11'] },
        { k: 'プレオープン', v: '最初に開く予定のコースが、ナイターのパノラマコースと同じ', tag: '確定', ref: ['FR5-07'] },
        { k: '券', v: 'ナイター券 3,500 円。朝からの通し（8:30〜21:00）8,500 円', tag: '確定', ref: ['U-12'] },
        { k: '駐車', v: 'P1 赤倉駐車場が無料。P3 銀嶺はナイターのときは使えない', ref: ['U-13'] },
        { k: '夜の食事', v: 'ゲレンデのレストランは 14:30〜15:00 で終わる。夜は食べられない', tag: '確定', ref: ['U-15'] }
      ],
      videos: [
        { id: 'xRX4AJPfDvI', note: 'くまどーのナイター（冒頭から）' },
        { id: 'zW4kIeJUAjo', note: '照明のくまどーゲレンデ' },
        { id: '9M88q74lEyA', note: 'ナイターの後、夜の温泉街を歩く' }
      ]
    },
    onsen: {
      lead: '宿から車 10 分以内。ナイターの後に入れるのはアルペンブリックスパだけ。',
      list: [
        { n: 'アルペンブリックスパ', where: '池の平', car: '約 5 分', price: '800 円', priceTag: '要確認', hours: '冬 7:00〜22:30・最終入館 22:00・定休なし', after: true, note: '黒い湯の露天と内湯・サウナ。貸タオルセット 400 円。同じ建物に居酒屋つぐみ', ref: ['U-20'] },
        { n: '妙高高原ふれあい会館', where: '市営', car: '約 6 分', price: '450 円', hours: '1/4〜2/28 は 9:00〜20:30・木曜休', after: false, note: '日曜の午後〜夕方が混む', ref: ['U-21'] },
        { n: '香風館', where: '妙高温泉', car: '約 9 分', price: '800 円', hours: '12:00〜20:30 受付', after: false, note: '源泉かけ流し。混んでいると断る場合あり', ref: ['U-22'] },
        { n: '関川共同浴場 大湯', where: '妙高温泉', car: '約 8 分', price: '400 円〜', priceTag: '情報源 1 つ', hours: '13:00〜20:00', after: false, note: '源泉かけ流し・休憩所あり。定休日は未確認', ref: ['U-23'] },
        { n: '赤倉ホテル', where: '赤倉温泉街', car: '約 5〜6 分', price: '1,000 円', priceTag: '情報源 1 つ', hours: '9:00〜20:00', after: false, note: '今季の時間と料金は未確認', ref: ['U-24'] }
      ],
      videos: [
        { id: 'TLQPMWd2g4I', note: 'ふれあい会館の様子（冒頭から。2021 年秋の訪問）' },
        { id: 'VQ7XQ_ybH7Y', note: 'アルペンブリックの宿泊記（冒頭から。スパが映るかは未確認）' }
      ]
    },
    dinner: {
      buy: [
        { n: 'ナルス せきやま店', kind: 'スーパー', car: '約 10 分', hours: '9:00〜22:00', note: 'アカカンから逆方向。ナイターの日はセブン', ref: ['U-30', 'FR5-02c'] },
        { n: '第一スーパー 妙高店', kind: 'スーパー', car: '約 6 分', hours: '10:00〜19:30', note: 'ナイターの日は間に合わない', ref: ['U-31'] },
        { n: 'セブン-イレブン 妙高高原', kind: 'コンビニ', car: '約 6 分', hours: '24 時間', note: '', ref: ['U-32'] }
      ],
      out: [
        { n: 'つぐみ（スパの中の居酒屋）', kind: '居酒屋', car: '約 5 分', hours: '冬 14:00〜23:00・ラストオーダー 22:00・定休なし', price: '1,000〜2,000 円', res: '予約の要否は要確認', ref: ['U-34'] },
        { n: 'やまぎし', kind: 'お好み焼き・鉄板', car: '約 8 分', hours: '土曜 17:00〜23:00', price: '1,000〜5,000 円', res: '予約は未確認。席代あり（口コミ）', ref: ['U-36'] },
        { n: '赤倉温泉街の店', kind: '居酒屋・寿司ほか', car: '約 5〜6 分', hours: 'Kolha 16:00〜21:30・のれん 17:30〜22:30 ほか', price: '1,000〜6,000 円', res: '土曜は予約が要る店が多い', ref: ['U-37'] },
        { n: 'タトラ館（地ビールのビュッフェ）', kind: 'ビュッフェ', car: '約 6 分', carTag: '推測', hours: '17:30〜21:00・入場 19:30 まで', price: '額は未確認', res: '日帰りの客は Web 予約', ref: ['U-35'] },
        { n: '日本亭 The Garage', kind: '居酒屋', car: '約 7 分', hours: '17:30〜24:00・水曜休', price: '1,000〜4,000 円', res: '予約可', ref: ['U-38'] }
      ],
      slope: 'ナイターのゲレンデでは夜に食べられない。ナイターの前に買っておくか、後でつぐみへ。',
      photo: 'ak-street',
      video: { id: 'SocKWGX2_Xw', note: '冬の温泉街の路地（冒頭から）' }
    },
    breakfast: { v: '前の晩にセブン（24 時間）かスーパーでパンやおにぎりを買い、宿の電子レンジと湯沸かしで食べる。', price: '500〜1,000', tag: '推測', ref: ['U-30', 'U-32', 'F4-16'] }
  },

  /* ---------- 山 ---------- */
  mountain: {
    hero: 'ak-wide',
    lead: '5 つとも宿から車 20 分以内。組み合わせとリフト代は下。',
    whoNote: '向く人は上級 1 人・中上級 2 人の目で見た調べの見立て。',
    list: [
      { id: 'akakan', n: '赤倉観光（アカカン）', car: '約 4 分', lift: '1 日 7,000', liftSub: '2 日連続 12,300', who: ['上級', '中上級'], f1: '最長 4.5 km・非圧雪 2 本・ツリーは上級向き', f2: 'ホテル B・メインで中上級が長く回せる', status: '12/26 開業予定（当日判断）', statusTag: '要確認', video: { id: 'dFwE99OpOoA', s: 130, note: 'トップからボトムまで 4.5 km' }, more: ['sVtqrCvbbC8', 'xTNi4eru0W0', 'kG9_lxoVyMs'], photos: ['ak-lift', 'akr-hotel', 'skycable'], extra: 'ゴンドラ 8:30〜15:45・無料駐車場 1,000 台', ref: ['U-50', 'U-17c'] },
      { id: 'akaon', n: '赤倉温泉', car: '約 5 分', lift: '1 日 7,000', liftSub: '通し 8,500（ナイター込み）', who: ['中上級'], f1: '初級 50・中級 40・上級 10。ナイターは妙高でここだけ', f2: 'アカカンと滑ってつながる（券は別）', status: '積雪 4 cm でプレオープン延期', statusTag: '要確認', video: { id: 'kxnHdC8y4Qw', note: 'ゲレンデ全体の紹介（冒頭から）' }, more: ['qfWOJSZoeQI'], photos: ['ak-cedar'], extra: '8:30〜16:30・P1 と P3 は無料', ref: ['U-51', 'U-16', 'U-17a', 'FR5-07'] },
      { id: 'ikenotaira', n: '池の平温泉アルペンブリック', car: '約 6 分', lift: '1 日 7,400', liftSub: '＋保証金 500（返すと戻る）', who: ['中上級'], f1: '全面スノーボード可・パーク 3 つ（アイテム 20 以上）', f2: '最長 4 km・最大 28°。上級には斜度が足りない', status: '開業延期・日程未定', statusTag: '要確認', video: { id: '-hz9RxpliyQ', note: 'ツリーランの入口になる山の案内（冒頭から）' }, more: ['O301SfnwkaM', 'PsU6Oi46ORo'], photos: [], extra: '無料駐車場 1,200 台', ref: ['U-52', 'U-17d'] },
      { id: 'sugi', n: '妙高杉ノ原', car: '約 10 分', lift: '1 日 9,000', liftSub: '＋駐車 1 台 1,000〜2,000', who: ['上級', '中上級'], f1: '最長 8.5 km・標高差 1,124 m・最大 38°', f2: '天然雪だけなので、雪不足の年は開くのが遅い', status: '12/26 に延期', statusTag: '要確認', video: { id: 'XBNPm9CzCQU', note: '天然雪の杉ノ原がオープンした日' }, more: ['ZUW_QcNozsg'], photos: ['sugi-pano', 'sugi-jan'], extra: '駐車は全日有料（第 1 2,000・第 2 1,000）', ref: ['U-53', 'U-17b', 'FR-01'] },
      { id: 'seki', n: '関温泉', car: '約 17 分', lift: '1 日 5,000', liftSub: '現金のみ', who: ['上級'], f1: 'リフト 2 本の小さな山。非圧雪・ツリー・サイドカントリー', f2: '共通券の対象外。レンタルは数量限定', status: '12 月下旬から営業予定（未開業）', statusTag: '要確認', video: { id: 'OSTw2TunLAU', s: 30, note: '名物のコース・ツリー・深雪' }, more: ['gM-lxJhL4Ew'], photos: ['seki-slope', 'seki-base'], road: '車 約 17 分（雪道は 20〜25 分を見込む）は冬の道。カーナビの最短は冬季通行止めの道を通るので、妙高カントリークラブ前を経由', extra: '9:00〜16:00・P2 は無料', ref: ['U-54', 'FR5-08'] }
    ],
    discounts: [
      { k: 'アカカン 2 日連続券', v: '12,300 円', note: '1 日あたり 6,150。3/22 まで', tag: '確定', ref: ['U-56'] },
      { k: 'アカカン＋赤倉温泉の共通 1 日券', v: '10,000 円', note: '両方の窓口。12/19〜3/22', tag: '確定', ref: ['U-55'] },
      { k: '早割・前売り', v: '全部終了', note: 'アカカン・赤倉温泉・池の平とも締め切った', tag: '確定', ref: ['U-59'] },
      { k: '青山スポーツで板を借りる人の券', v: '5,900 円', note: 'アカカン・赤倉温泉の 1 日券。数量限定・店頭で', tag: '情報源 1 つ', ref: ['U-57'] },
      { k: 'ドラ割 ウィンターパス', v: '1 台 8,700 円', note: '高速 1 往復。杉ノ原は 500 円引き、池の平は 6,600。対象の区間は要確認', tag: '要確認', ref: ['U-58'] }
    ]
  },

  /* ---------- 出発と準備 ---------- */
  prep: {
    hero: 'ak-street',
    lead: '土曜の朝の時刻と、出発までにやること。',
    road: {
      title: '大雪の道路',
      items: [
        '上信越道は前の年の 1 月下旬（2026-01-21〜22）に大雪で長野 IC〜上越 JCT が通行止めになった。妙高高原 IC も含む。国道 18 号も同時に止まった。',
        '大雪の予報が出たら、土曜の朝に出るかどうかを見直す。車はスタッドレスとチェーンが要る。'
      ],
      ref: ['U-83', 'U-84']
    },
    morning: [
      { t: '4:30', k: '練馬 IC ごろ発', v: '関越道 → 上信越道。土曜の朝は 2:53〜3:00＋休憩 15〜20 分', tag: '目安', ref: ['U-80', 'U-81'] },
      { t: '7:40〜7:50', k: '妙高高原 IC', v: 'アカカンまで車 約 7 分', tag: '目安', ref: ['U-80', 'FR5-03a'] },
      { t: '7:50〜8:00', k: 'アカカン着', v: '駐車・着替え・券で 30〜40 分', tag: '推測', ref: ['U-81', 'FR-15', 'FR5-03a'] },
      { t: '8:30', k: 'ゴンドラの始発', v: 'アカカン（赤倉観光）のゴンドラ', tag: '確定', ref: ['U-50'] },
      { t: '8:30〜9:00', k: '滑り出し', v: '板を借りる人は受け取りの分だけ遅い（店は 8:00 開店）', tag: '推測', ref: ['FR5-03a'] }
    ],
    morningQueue: { v: '土曜は 8:30 の前から列ができることがある（動画 1 本）。', tag: '情報源 1 つ' },
    driver: {
      title: '運転する人の 1 日',
      items: [
        'ナイターまで滑る日は、運転する人が夜明け前から夜 23 時ごろまで起きていることになる。',
        '出発を 1 時間遅らせる、運転を交代する（保険で運転できる人の範囲を確認）などを先に決める。'
      ],
      ref: ['FR5-03']
    },
    morningVideo: { id: 'XnFb71fzIMg', note: '1 月下旬の土曜の朝、赤倉の宿から赤倉温泉スキー場の駐車場までの車載（冒頭から。凍った道）' },
    morningPhoto: 'skycable',
    morningPhoto2: 'ak-snowinn',
    morningNote: '3 人が合流する時間・雪道・レンタルの受け取り（店は 8:00 開店）は含まない。出発地で変わる（目安は練馬 IC から）。',
    sunday: { v: '日曜の帰り: 16:00 に出ると関越道の渋滞の山に当たりやすい（傾向）。外すなら 12:30 までに出るか、風呂と夕食の後 18:30 以降。1/31 の予測は未発表。', tag: '推測', ref: ['U-82', 'FR5-05'] },
    todo: [
      { when: '今', items: [{ v: '予約した人が、額・支払い方法・チェックインの時刻を確かめる', s: '現地払いはカード不可', ref: ['U-05', 'U-06'] }] },
      { when: '2027-01-20〜21', items: [
        { v: '雪とコースの開き具合を見る', s: '各スキー場の公式', ref: ['U-17a', 'U-17b', 'U-17c', 'U-17d'] },
        { v: 'ナイターが 1/30 に営業するか', s: '赤倉温泉スキー場に電話', tel: '0255-87-2125', ref: ['U-10'] },
        { v: '宿に電話', s: '玄関が何時まで開くか・風呂の時間・乾燥室と板置き場・食事を頼めるか', tel: '0255-87-2192', ref: ['U-07'] }
      ] },
      { when: '2027-01-22 の夜まで', items: [{ v: '行くかを決める', s: '23:59 まで無料。この後に取り消すと 1/23 から 30％（1 人 約 2,400 円）、1/29 から 50％（約 4,000 円）。宿代 24,000 円の仮置きでの計算', tag: '要確認', ref: ['U-04', 'FR5-01'] }] },
      { when: '出発前', items: [
        { v: '板を借りる人のレンタル', s: '店と額は下の表', ref: ['U-70', 'U-71', 'U-72'] },
        { v: '車の冬の装備', s: 'スタッドレス・チェーン・ETC', ref: ['U-84'] }
      ] },
      { when: '1 月 27 日・29 日', items: [{ v: '天気と道路を見る', s: '大雪なら出発を見直す', ref: ['U-83'] }] },
      { when: '当日', items: [{ v: '夜食と朝食の買い出し', s: 'ナイターの日はセブン（24 時間）。第一スーパーは 19:30、ナルスは 22:00 まで', ref: ['U-32', 'U-31', 'U-30'] }] }
    ],
    rental: {
      rows: [
        { n: 'アカカン（ウィットスポーツ）', board: '6,000', set: '7,500', note: '', tag: '', ref: ['U-70'] },
        { n: 'くまどーレンタル（赤倉温泉）', board: '8,900', set: '9,900', note: '8:00〜17:00', tag: '', ref: ['U-72'] },
        { n: '青山スポーツ', board: '7,500', set: '8,500', note: '額は要再確認。Web 予約で 10% 引き・8:00 開店。借りた人はリフト券が 5,900 円', tag: '要確認', ref: ['U-71', 'U-57'] }
      ],
      note: '2 日・大人 1 人・税込み。2 日のプランで土曜のナイターにも使えるか、別のスキー場で使ってよいかは、借りるときに聞く。'
    },
    end: '夜と山が決まったら、当日のしおりを作ります。'
  },

  /* ---------- 宿 ---------- */
  inn: {
    hero: 'ak-snowinn',
    name: 'ペンション Do',
    area: '妙高市田口・ペンション（全 8 室）',
    sub: '3 人 1 室・素泊まり。オーナー夫妻の家族経営。',
    band: [
      { k: 'チェックイン', v: '15:00〜', note: '受付の終わりは 21 時か 25 時か', tag: '要確認', ref: ['U-06', 'S-04'] },
      { k: 'チェックアウト', v: '10:00', note: '時間外も可の記載', tag: '', ref: ['U-06'] },
      { k: '駐車', v: '15 台・無料', note: '宿の前の道の除雪は未確認', tag: '', ref: ['F4-11'] },
      { k: '風呂', v: '家庭風呂', note: '温泉ではない・共用', tag: '', ref: ['F4-08'] }
    ],
    room: [
      { k: '部屋', v: 'メゾネット（ロフト付き）とみられる。シングルベッド 2 台とロフト。予約した部屋は予約の画面で確かめる', tag: '要確認', ref: ['F4-10', 'U-03'] },
      { k: '広さ', v: '面積の記載なし。「思っていたより広くて快適」（口コミ）', ref: ['F4-10'] },
      { k: 'バス・トイレ', v: '部屋になし（共用）', ref: ['F4-08'] },
      { k: '部屋の物', v: 'テレビ・シャンプー・石けん。ドライヤーと湯沸かしポットは貸出。禁煙', ref: ['F4-11', 'F4-10'] }
    ],
    bath: [
      { k: '宿の風呂', v: '温泉ではない家庭用の風呂で狭い。他の客と一緒に入ることはない（口コミ）', ref: ['F4-08'] },
      { k: '入れる時間', v: '公開の情報に無い。宿に電話で聞く', tag: '要確認', ref: ['U-07'] }
    ],
    gear: [
      { k: '台所の物', v: '冷蔵庫・電子レンジ・湯沸かし器を無料で使える', tag: '確定', ref: ['F4-16'] },
      { k: '持ち込み', v: '買った物の持ち込みは「快く OK」（口コミ）', ref: ['F4-16'] },
      { k: '乾燥室', v: '「スキー乾燥室でご主人とお話し」（口コミ）。板置き場の記載はない', tag: '要確認', ref: ['F4-09'] },
      { k: '館内', v: '自販機・宅配便', ref: ['F4-11'] }
    ],
    rules: [
      { k: '支払い', v: '現地払いはクレジットカード不可。予約時のオンラインカード決済なら使える', tag: '確定', ref: ['U-05'] },
      { k: 'キャンセル', v: '2027-01-22 23:59 まで無料。7 日前から 30%、前日から 50%、当日 100%', tag: '要確認', ref: ['U-04'] },
      { k: '食事', v: '今季は素泊まりのプランだけ。頼めるかは電話で', tag: '要確認', ref: ['F4-04', 'U-07'] },
      { k: '周り', v: '歩ける範囲に店もコンビニもない。店まで車で 5〜10 分', ref: ['F4-13'] }
    ],
    ask: ['玄関が何時まで開くか（ナイターの日は 22:30〜23:10 に戻る）', '風呂の時間', '乾燥室と板置き場', '夕食・朝食を頼めるか', '宿の前の道の除雪'],
    tel: '0255-87-2192',
    links: [
      { t: '雪の外観・メゾネット・和室', u: 'https://travel.rakuten.co.jp/HOTEL/2806/2806.html', by: '楽天トラベル' },
      { t: '和室・外観', u: 'https://jp.trip.com/hotels/detail/?hotelId=17452521', by: 'Trip.com' }
    ],
    reviews: {
      sites: [
        { site: '楽天トラベル', score: '4.67', of: '5', count: '51 件', note: '接客 4.67・風呂 4.29', u: 'https://review.travel.rakuten.co.jp/hotel/voice/2806/' },
        { site: 'Trip.com', score: '8.7', of: '10', count: '54 件', note: 'サービス 10.0・清潔度 7.9', u: 'https://jp.trip.com/hotels/detail/?hotelId=17452521' }
      ],
      good: [
        { q: 'チェックイン時にお会いして 5 秒後にリピート確定', when: '2022-03', site: '楽天トラベル', u: 'https://review.travel.rakuten.co.jp/hotel/voice/2806/' },
        { q: 'コスパ良し！オーナーも素敵な宿', when: '2026-01', site: '楽天トラベル', u: 'https://review.travel.rakuten.co.jp/hotel/voice/2806/' },
        { q: '素泊まりで冷蔵庫・オーブンレンジが使える。風呂は家庭風呂だが近くに温泉が多い', when: '2020-03', site: '楽天トラベル', u: 'https://review.travel.rakuten.co.jp/hotel/voice/2806/' }
      ],
      bad: [
        { q: '設備等、老朽化している（風呂 2・清潔さ 2）', when: '2026-01', site: '楽天トラベル', u: 'https://review.travel.rakuten.co.jp/hotel/voice/2806/' },
        { q: '帰りに道路で雪かきをしていて、曲がり角で車が滑って空回りした', when: '2018-12', site: '楽天トラベル', u: 'https://review.travel.rakuten.co.jp/hotel/voice/2806/' },
        { q: '周りに人家がなく寂しい', when: '2016-07', site: '楽天トラベル', u: 'https://review.travel.rakuten.co.jp/hotel/voice/2806/' }
      ],
      note: '引用は要旨。点数の多くは夏の家族連れと、食事つきのプランがあった頃の口コミ。冬の素泊まりの直近は 2026-01 の 1 件。'
    }
  },

  /* ---------- 地図（ページごと。ピンを押すと名前と分） ---------- */
  maps: {
    night: {
      zoom: 13, fitAll: true,
      lead: '宿・ナイター・温泉・店。どこも車で 4〜10 分。ピンを押すと名前と時間。',
      points: [
        { n: 'ペンション Do', kind: 'stay', labelUp: true, lat: 36.88339, lon: 138.19264, note: '宿' },
        { n: '赤倉温泉スキー場 P1（ナイター）', kind: 'night', lat: 36.8896474, lon: 138.1780712, note: 'ナイターの無料駐車場。宿から車 約 5 分' },
        { n: 'アカカン（赤倉観光）', kind: 'lift', lat: 36.8868768, lon: 138.1775916, note: '昼に滑る所。宿から車 約 4 分' },
        { n: 'アルペンブリックスパ・つぐみ', kind: 'onsen', lat: 36.871899, lon: 138.1796403, note: '最終入館 22:00。つぐみはラストオーダー 22:00' },
        { n: '妙高高原ふれあい会館', kind: 'onsen', lat: 36.87204, lon: 138.1861749, note: '450 円・20:30 まで・木曜休' },
        { n: '香風館', kind: 'onsen', lat: 36.8668068, lon: 138.2061451, note: '800 円・20:30 受付まで' },
        { n: '関川共同浴場 大湯', kind: 'onsen', lat: 36.8656809, lon: 138.2048239, note: '400 円〜・20:00 まで' },
        { n: '赤倉ホテル', kind: 'onsen', lat: 36.8940811, lon: 138.1766967, note: '1,000 円・20:00 まで（情報源 1 つ）' },
        { n: '赤倉温泉街（みよしや）', kind: 'food', lat: 36.8943439, lon: 138.177801, note: '温泉街の店。土曜は予約が要る店が多い' },
        { n: 'はるみ', kind: 'food', lat: 36.8935327, lon: 138.1776478, note: '温泉街・21:00 まで' },
        { n: 'Izakaya Kolha', kind: 'food', lat: 36.89216, lon: 138.17726, note: '温泉街・16:00〜21:30' },
        { n: 'のれん（寿司）', kind: 'food', lat: 36.89297, lon: 138.1778, note: '温泉街・17:30〜22:30' },
        { n: 'やまぎし', kind: 'food', lat: 36.868577, lon: 138.2065789, note: 'お好み焼き・17:00〜23:00' },
        { n: 'タトラ館', kind: 'food', lat: 36.8677368, lon: 138.168056, note: '地ビールのビュッフェ・入場 19:30 まで' },
        { n: '日本亭 The Garage', kind: 'food', lat: 36.8606175, lon: 138.1959077, note: '17:30〜24:00・水曜休' },
        { n: '第一スーパー 妙高店', kind: 'shop', lat: 36.878163, lon: 138.210523, note: '10:00〜19:30' },
        { n: 'ナルス せきやま店', kind: 'shop', lat: 36.93765, lon: 138.21891, note: '9:00〜22:00・宿から車 約 10 分' },
        { n: 'セブン-イレブン 妙高高原', kind: 'shop', lat: 36.87714, lon: 138.20452, note: '24 時間' },
        { n: '高原タクシー', kind: 'bus', lat: 36.871783, lon: 138.211409, note: '6:00〜23:30・0255-86-3141' }
      ]
    },
    mountain: {
      zoom: 13, fitAll: true,
      lead: '宿と 5 つのスキー場。ピンを押すと宿からの時間。',
      points: [
        { n: 'ペンション Do', kind: 'stay', labelUp: true, lat: 36.88339, lon: 138.19264, note: '宿' },
        { n: 'アカカン', kind: 'lift', label: true, lat: 36.8868768, lon: 138.1775916, note: '宿から車 約 4 分' },
        { n: '赤倉温泉 P1', kind: 'night', label: true, lat: 36.8896474, lon: 138.1780712, note: '宿から車 約 5 分。ナイターの駐車場' },
        { n: '池の平', kind: 'lift', label: true, lat: 36.8725467, lon: 138.171897, note: '宿から車 約 6 分' },
        { n: '杉ノ原 第 2 駐車場', kind: 'lift', label: true, labelLeft: true, lat: 36.8548549, lon: 138.1564316, note: '宿から車 約 10 分' },
        { n: '関温泉', kind: 'lift', label: true, labelLeft: true, lat: 36.905978, lon: 138.16083, note: '宿から車 約 17 分（妙高カントリークラブ前を経由）' }
      ]
    },
    inn: {
      zoom: 14, fitAll: true,
      lead: '宿の周り。歩ける範囲に店はなく、どこへも車で 4〜10 分。',
      points: [
        { n: 'ペンション Do', kind: 'stay', labelUp: true, lat: 36.88339, lon: 138.19264, note: '宿' },
        { n: 'アカカン（スカイケーブル山麓駅）', kind: 'lift', lat: 36.88672, lon: 138.17745, note: '車 約 4 分・歩くと 35 分（雪なし）' },
        { n: '赤倉温泉街（みよしや）', kind: 'food', lat: 36.8943439, lon: 138.177801, note: '車 約 5〜6 分・歩くと 45 分' },
        { n: '第一スーパー 妙高店', kind: 'shop', lat: 36.878163, lon: 138.210523, note: '車 約 6 分・10:00〜19:30' },
        { n: 'セブン-イレブン 妙高高原', kind: 'shop', lat: 36.87714, lon: 138.20452, note: '車 約 6 分・24 時間' },
        { n: '妙高高原ふれあい会館', kind: 'onsen', lat: 36.87204, lon: 138.1861749, note: '日帰り温泉・車 約 6 分' }
      ]
    }
  },

  /* ---------- 写真（同梱。Wikimedia Commons） ---------- */
  photos: {
    'akr-hotel': { w: 1280, h: 960, what: '赤倉観光の斜面から妙高高原を見下ろす', by: 'Oosakanotettoukun', lic: 'CC0', y: 2010, page: 'https://commons.wikimedia.org/wiki/File:AKAKURAHotel.JPG' },
    'ak-night': { w: 1600, h: 1067, what: '夜の赤倉温泉街の通り', by: 'Raita Futo', lic: 'CC BY 2.0', y: 2019, page: 'https://commons.wikimedia.org/wiki/File:Akakura_onsen_ski_resort_(49819015158).jpg' },
    'ak-wide': { w: 1600, h: 1200, what: '赤倉温泉スキー場の広い斜面', by: 'Raita Futo', lic: 'CC BY 2.0', y: 2020, page: 'https://commons.wikimedia.org/wiki/File:Akakura_onsen_ski_resort_slopes_(49820421356).jpg' },
    'ak-lift': { w: 1030, h: 680, what: '霧氷の林を上がるリフト（説明文は赤倉観光）', by: '663highland', lic: 'CC BY-SA 3.0', y: 2006, page: 'https://commons.wikimedia.org/wiki/File:Akakura_Onsen_Ski_Area.jpg' },
    'ak-cedar': { w: 1600, h: 1200, what: '赤倉温泉スキー場の杉並木の林間コース', by: 'Raita Futo', lic: 'CC BY 2.0', y: 2020, page: 'https://commons.wikimedia.org/wiki/File:Akakura_onsen_ski_resort_slopes_(49819875818).jpg' },
    'ak-street': { w: 1600, h: 1067, what: '昼の赤倉温泉街の通りと雪の壁', by: 'Raita Futo', lic: 'CC BY 2.0', y: 2019, page: 'https://commons.wikimedia.org/wiki/File:Akakura_onsen_ski_resort_(49819553546).jpg' },
    'ak-snowinn': { w: 1600, h: 1067, what: '赤倉温泉の雪に埋まる宿（ペンション Do ではない）', by: 'Raita Futo', lic: 'CC BY 2.0', y: 2019, page: 'https://commons.wikimedia.org/wiki/File:Akakura_onsen_ski_resort_(49819553721).jpg' },
    'skycable': { w: 1600, h: 1200, what: '妙高高原スカイケーブルの山麓駅（夏の撮影）', by: 'Nyao148', lic: 'CC BY-SA 3.0', y: 2018, page: 'https://commons.wikimedia.org/wiki/File:Myokokogen-Sky-Cable.JPG' },
    'sugi-pano': { w: 1600, h: 1200, what: '妙高杉ノ原のゲレンデと雪山', by: 'Najirane-n', lic: 'CC BY-SA 4.0', y: 2007, page: 'https://commons.wikimedia.org/wiki/File:%E5%A6%99%E9%AB%98%E6%9D%89%E3%81%AE%E5%8E%9F.jpg' },
    'sugi-jan': { w: 1600, h: 1067, what: '1 月の妙高杉ノ原、晴天の下部ゲレンデ', by: 'uka0310', lic: 'CC BY 2.0', y: 2014, page: 'https://commons.wikimedia.org/wiki/File:Myoko_Suginohara_Ski_Resort_-_Jan_13,_2014_(1).jpg' },
    'seki-slope': { w: 1600, h: 1200, what: '晴れた日の関温泉スキー場の斜面（2024-02）', by: 'Tail furry', lic: 'CC BY-SA 4.0', y: 2024, page: 'https://commons.wikimedia.org/wiki/File:Seki_Onsen_Ski_Resort_(1),_Myoko,_Niigata,_Japan,_February_2024.jpg' },
    'seki-base': { w: 1600, h: 1200, what: '関温泉スキー場のリフト乗り場（2024-02）', by: 'Tail furry', lic: 'CC BY-SA 4.0', y: 2024, page: 'https://commons.wikimedia.org/wiki/File:Seki_Onsen_Ski_Resort_(2),_Myoko,_Niigata,_Japan,_February_2024.png' }
  },
  licenses: { 'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/', 'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/', 'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/', 'CC0': 'https://creativecommons.org/publicdomain/zero/1.0/' },

  /* ---------- 動画（YouTube。押したときだけ読み込む） ---------- */
  videos: {
    '9M88q74lEyA': { th: 'max', t: 'ナイターの帰りに赤倉銀座を歩く', ch: 'デイジロch', d: '2026-02', s: 120, cap: 'くまどーナイターの後、夜の温泉街へ' },
    'xRX4AJPfDvI': { th: 'max', t: 'くまどーナイター', ch: 'デイジロch', d: '2022-04', s: 0, cap: 'くまどーのナイター' },
    'zW4kIeJUAjo': { th: 'hq', t: '赤倉温泉スキー場 くまどーナイター', ch: '湯の宿 美鷹', d: '2019-07', s: 23, cap: '照明のくまどーゲレンデ' },
    'TLQPMWd2g4I': { th: 'max', t: '市営 妙高高原ふれあい会館', ch: 'mako bossa', d: '2025-11', s: 0, cap: '日帰り温泉 ふれあい会館' },
    'VQ7XQ_ybH7Y': { th: 'max', t: 'ホテルアルペンブリックに泊まってみた', ch: 'Elephant Channel ぞうさん旅行チャンネル', d: '', s: 0, cap: '池の平のホテルとスパの建物' },
    'dFwE99OpOoA': { th: 'max', t: '赤倉観光 最長滑走 4500m', ch: 'B-Journey Japan', d: '2026-02', s: 60, cap: 'トップからボトムまでのノーカット' },
    'sVtqrCvbbC8': { th: 'max', t: 'ゴンドラ刷新 アカカン ゲレンデレポート', ch: 'TJMスキーちゃんねる', d: '2024-12', s: 15, cap: '年末の混雑と上部の空き' },
    'xTNi4eru0W0': { th: 'max', t: '東京日帰りで妙高 赤倉観光', ch: 'LeoTW沈浸滑雪', d: '2026-08', s: 659, cap: 'ゴンドラと平坦区間（中国語字幕）' },
    'kG9_lxoVyMs': { th: 'max', t: '赤倉観光リゾートと赤倉温泉スキー場、2 つのスキー場を楽しみ尽くす', ch: 'れいれいファミリーのアウトドア遊び', d: '', s: 0, cap: 'アカカンと赤倉温泉を行き来する 1 日（冒頭から）' },
    'kxnHdC8y4Qw': { th: 'sd', t: '雪国ジャーニー 赤倉温泉スキー場', ch: 'JCV タウン情報', d: '', s: 0, cap: '赤倉温泉スキー場の紹介（冒頭から）' },
    'qfWOJSZoeQI': { th: 'max', t: '妙高高原 赤倉温泉の滑走 Vlog（2026-01-13）', ch: '山擒獵勿', d: '2026-01', s: 0, cap: '去年の 1 月の赤倉温泉の雪（冒頭から）' },
    '-hz9RxpliyQ': { th: 'max', t: '池の平温泉アルペンブリック ツリーランデビューならここ', ch: '全国的スキー場ガイド', d: '', s: 0, cap: '池の平の案内（冒頭から）' },
    'O301SfnwkaM': { th: 'max', t: '池の平温泉アルペンブリックでツリーラン', ch: 'れいちゃんねる -山と外遊び-', d: '', s: 0, cap: '池の平のツリーランをスノーボードで（冒頭から）' },
    'PsU6Oi46ORo': { th: 'sd', t: '池の平温泉アルペンブリックで終日パウダー', ch: 'yama day', d: '', s: 0, cap: '池の平の深雪の 1 日（冒頭から）' },
    'XBNPm9CzCQU': { th: 'max', t: '妙高杉ノ原がオープン', ch: 'あすかだよ', d: '2025-12', s: 213, cap: '天然雪 100% の杉ノ原' },
    'ZUW_QcNozsg': { th: 'max', t: '杉ノ原 今シーズンの変更', ch: 'KC-local-films-snb', d: '2026-11', s: 501, cap: '2026-27 の駐車場・券の変更（公式発表の読み上げ）' },
    'OSTw2TunLAU': { th: 'max', t: 'Japow Now Wow #1 Seki Onsen', ch: 'Japow Now', d: '2026-11', s: 30, cap: '関温泉の名物コース・ツリー・深雪' },
    'gM-lxJhL4Ew': { th: 'sd', t: '関温泉スキー場 Slope Report', ch: 'えすぺゆき', d: '2026-03', s: 0, cap: '関温泉のゲレンデ紹介（冒頭から）' },
    'XnFb71fzIMg': { th: 'max', t: 'トロンコ〜赤倉温泉スキー場の駐車場（2025-01-25 土）', ch: 'Myoko Tronco Lodge', d: '2025-01', s: 0, cap: '1 月下旬の土曜の朝の車道（凍結）' },
    'SocKWGX2_Xw': { th: 'max', t: '赤倉温泉街でお手頃な食べ歩き', ch: 'なおっぺスノボ旅', d: '2025-02', s: 0, cap: '冬の温泉街の路地' }
  },

  /* ---------- 出典（行の番号 → [何の行か, URL]） ---------- */
  refs: {
    'S-02': ['宿の予約（3 人のやり取り。予約の画面は未確認）', ''],
    'S-03': ['移動（3 人のやり取り）', ''],
    'S-04': ['チェックインの時刻の選択肢（3 人のやり取り）', ''],
    'U-01': ['1/30 泊の空き（楽天）', 'https://travel.rakuten.co.jp/HOTEL/2806/2806.html'],
    'U-02': ['前後の土曜の額（楽天）', 'https://travel.rakuten.co.jp/HOTEL/2806/2806.html'],
    'U-03': ['1/30 の 1 人の額の推定', ''],
    'U-04': ['キャンセル規定（楽天の施設情報）', 'https://travel.rakuten.co.jp/HOTEL/2806/2806_std.html'],
    'U-05': ['支払い（楽天の施設情報）', 'https://travel.rakuten.co.jp/HOTEL/2806/2806_std.html'],
    'U-06': ['チェックイン・アウト（楽天の施設情報）', 'https://travel.rakuten.co.jp/HOTEL/2806/2806_std.html'],
    'U-07': ['風呂・乾燥室・食事（公開情報に新しいことなし）', 'https://travel.rakuten.co.jp/HOTEL/2806/2806_std.html'],
    'U-10': ['ナイターの営業期間と定休日', 'https://akakura-ski.com/gelande/'],
    'U-11': ['ナイターの時間とコース', 'https://akakura-ski.com/gelande/'],
    'U-12': ['赤倉温泉スキー場の券', 'https://akakura-ski.com/'],
    'U-13': ['赤倉温泉スキー場の駐車場（パンフ）', 'https://akakura-ski.com/pdf/2027/akakura_pamphlet.pdf'],
    'U-15': ['ゲレンデのレストランの時間', 'https://niigata-kankou.or.jp/ski/detail_10670.html'],
    'U-16': ['妙高でナイターをするスキー場', 'https://www.snownavi.com/topics/news_26092401'],
    'U-17a': ['赤倉温泉の開業の延期と積雪', 'https://akakura-ski.com/gelande/'],
    'U-17b': ['杉ノ原の開業の延期（告知 PDF）', 'https://www.princehotels.co.jp/ski/myoko/files/26-27Opening_Delayed.pdf'],
    'U-17c': ['アカカンの開業予定', 'https://akr-ski.com/slope'],
    'U-17d': ['池の平の開業の延期（2026-12-23 の記事）', 'https://tabidachi.travel/ja/myoko/ski'],
    'U-20': ['アルペンブリックスパ', 'https://alpenblick-resort.com/spa'],
    'U-21': ['妙高高原ふれあい会館（妙高市）', 'https://www.city.myoko.niigata.jp/docs/837.html'],
    'U-22': ['香風館', 'https://kofukan.jp/about.html'],
    'U-23': ['関川共同浴場 大湯', 'https://onsen.nifty.com/ft-cheap/myoukoukougen-onsen/'],
    'U-24': ['赤倉ホテルの日帰り入浴（口コミ）', ''],
    'U-30': ['ナルス せきやま店', 'https://www.harashinnarus.jp/shops/sekiyama/'],
    'U-31': ['第一スーパー 妙高店', 'https://ptl.zchain.co.jp/store/8401'],
    'U-32': ['コンビニ（Google マップ）', ''],
    'U-33': ['宿の台所の物', ''],
    'U-34': ['つぐみ', 'https://alpenblick-resort.com/restaurant'],
    'U-35': ['タトラ館', 'https://alpenblick-resort.com/restaurant'],
    'U-36': ['やまぎし', 'https://tabelog.com/en/niigata/A1503/A150303/15006941/'],
    'U-37': ['赤倉温泉街の店', 'https://sushimyoko.jp/'],
    'U-38': ['日本亭 The Garage（Google マップ）', ''],
    'U-39': ['高原タクシーの運賃', 'http://myokokogentaxi.com/fares/'],
    'U-40': ['運転代行（Google マップ）', ''],
    'U-50': ['赤倉観光（アカカン）の券と時間', 'https://akr-ski.com/slope'],
    'U-51': ['赤倉温泉スキー場', 'https://akakura-ski.com/'],
    'U-52': ['池の平温泉アルペンブリック', 'https://niigata-kankou.or.jp/ski/detail_10671.html'],
    'U-53': ['妙高杉ノ原', 'https://hapisnow.jp/snowresort/myoko-suginohara/'],
    'U-54': ['関温泉スキー場', 'http://sekionsen.jp/price.html'],
    'U-55': ['アカカン＋赤倉温泉の共通 1 日券', 'https://akr-ski.com/slope'],
    'U-56': ['アカカン 2 日連続券', 'https://akr-ski.com/slope'],
    'U-57': ['青山スポーツの割引リフト券', 'https://aoyamasports.com/news.html'],
    'U-58': ['ドラ割 ウィンターパス 2027', 'https://www.driveplaza.com/etc/drawari/2027_winter_pass/hakuba_shutoken.html'],
    'U-59': ['早割・前売りの締切', 'https://akr-ski.com/news/post339/'],
    'U-70': ['アカカンのレンタル', 'https://akr-ski.com/rental'],
    'U-71': ['青山スポーツのレンタル', 'https://aoyamasports.com/index_app_landing.html'],
    'U-72': ['くまどーレンタル', 'https://akakura.rgr.jp/kumado/price.html'],
    'U-80': ['高速の所要（NEXCO の予測の引用）', ''],
    'U-81': ['8:30 のゴンドラに乗る出発の目安（計算）', ''],
    'U-82': ['関越道の渋滞の傾向（NEXCO 東日本）', 'https://www.e-nexco.co.jp/pressroom/head_office/2026/1201/00016900.html'],
    'U-83': ['上信越道の通行止め（2026-01、国土交通省）', 'https://www.hrr.mlit.go.jp/press/2025/1/260122dourobu03.pdf'],
    'U-84': ['チェーン規制区間（国土交通省）', 'https://www.mlit.go.jp/road/bosai/fuyumichi/tirechains.html'],
    'U-85': ['高速とガソリンの 1 人あたり', 'https://www.driveplaza.com/'],
    'F4-04': ['宿の食事のプラン（楽天）', 'https://travel.rakuten.co.jp/HOTEL/2806/2806.html'],
    'F4-08': ['風呂（部屋の表示と口コミ）', 'https://review.travel.rakuten.co.jp/hotel/voice/2806/'],
    'F4-09': ['乾燥室（口コミ 1 件）', 'https://review.travel.rakuten.co.jp/hotel/voice/2806/'],
    'F4-10': ['部屋 メゾネット（楽天の部屋の表示と口コミ）', 'https://travel.rakuten.co.jp/HOTEL/2806/2806.html'],
    'F4-11': ['駐車場・設備・支払い・道の口コミ', 'https://travel.rakuten.co.jp/HOTEL/2806/2806_std.html'],
    'F4-13': ['宿の周りの店（Google マップ）', ''],
    'F4-16': ['素泊まり客の設備・持ち込み（プランと口コミ）', 'https://travel.rakuten.co.jp/HOTEL/2806/2806.html'],
    'F4-rev': ['口コミの点数と要旨（楽天・Trip.com）', 'https://review.travel.rakuten.co.jp/hotel/voice/2806/'],
    'FA-09': ['1 人あたり往復（高速料金はドラぷらから計算）', 'https://www.driveplaza.com/'],
    'FR-01': ['杉ノ原の駐車場 2026-27（プリンスホテルズ）', 'https://www.princehotels.co.jp/ski/myoko/informations/26-27parking/'],
    'FR-15': ['土曜朝の着く時刻の見込み（計算）', ''],
    'FR5-01': ['無料キャンセルの後の取消料（宿 24,000 円の仮置きで計算）', ''],
    'FR5-02': ['型 A で宿に着く時刻（計算）', ''],
    'FR5-02a': ['ナイターの後にスパに着く時刻（計算）', ''],
    'FR5-02b': ['スパとつぐみを両方にする上がりの時刻（計算）', ''],
    'FR5-02c': ['アカカン → ナルス → 赤倉温泉 P1 の所要（Google、1/30 16:10 発）', ''],
    'FR5-02d': ['アカカン → 宿 → セブン → 赤倉温泉 P1 の所要（Google、1/30 16:10 発）', ''],
    'FR5-03': ['運転する人の 1 日の長さ（朝と夜の計算から）', ''],
    'FR5-03a': ['練馬 IC → アカカンの所要と滑り出し（Google と計算）', ''],
    'FR5-04': ['ふれあい会館（現金のみ）と第一スーパーの順番', 'https://www.city.myoko.niigata.jp/docs/837.html'],
    'FR5-05': ['日曜の帰りの渋滞の山（NEXCO 東日本の傾向から計算）', 'https://www.e-nexco.co.jp/pressroom/head_office/2026/1201/00016900.html'],
    'FR5-06': ['土曜の夜の店とタクシーの予約', 'https://sushimyoko.jp/'],
    'FR5-07': ['赤倉温泉のプレオープンの滑走予定（公式 12/25）', 'https://akakura-ski.com/'],
    'FR5-08': ['関温泉までの冬の道の所要（Google、1/31 8:00 発）', '']
  }
};
/* DATA END */
