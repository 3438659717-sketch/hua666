import { AngleCategory, GeneratedTitle, ProductId, TargetLanguage } from "../types";

export const HM10_JAPANESE_TAGS = "#FOSMET #HM10 #スマートウォッチ #アウトドア用品 #アウトドアスポーツ";

interface HookTemplate {
  pattern: (brand: string, model: string, keyword?: string) => string;
  patternZh: (brand: string, model: string, keyword?: string) => string;
  category: AngleCategory;
  angleLabel: string;
  targetAudience: string;
}

// 50 Native Japanese Viral TikTok Hook Templates for FOSMET HM10 (X2Pro)
// Tone: 硬核实测神性价比风 (Hardcore Specs Breakdown × 神コスパ)
// Balanced across:
// (A) L1+L5 Dual-Band GPS + Offline Area Maps + GPX Route Navigation + Barometer/Altimeter + Compass
// (B) 500mAh Battery (Up to 12 Days Typical) + 5ATM Swimproof (Daily Water & Swimming; No Hot Shower/Sauna/Diving)
// (C) 100+ Sports Modes + Auto-Recognition + VO2max / Training Load / Recovery + 24h Live HR & Red/IR SpO2 + Sleep/Stress
// (D) 1.43" 466x466 AMOLED + 3 Physical Buttons (SOS/Timer/Stopwatch) + Local Music w/ BT Earbuds + BT Calls & LINE + GloryFitPro
export const HM10_JAPANESE_TEMPLATES: HookTemplate[] = [
  // 1. 户外痛点反转 (pain_point)
  {
    pattern: (b, m) => `まだ10万円の登山時計買ってるの？${b} ${m}はL1+L5デュアルGPS＆オフライン地図搭載で神コスパすぎる`,
    patternZh: (b, m) => `还在花 10 万日元买高价登山表？${b} ${m} 搭载 L1+L5 双频 GPS 与离线地图，性价比简直逆天`,
    category: "pain_point",
    angleLabel: "高額時計コスパ破壊",
    targetAudience: "登山・アウトドア検討層",
  },
  {
    pattern: (b, m) => `山の中で圏外になって道に迷う恐怖…${b} ${m}ならオフライン地図＋GPXルートナビ＋電子コンパスでスマホ不要`,
    patternZh: (b, m) => `深山没信号怕迷路？${b} ${m} 内置离线地图 + GPX 轨迹导航 + 地磁电子罗盘，无手机信号也能独立指引`,
    category: "pain_point",
    angleLabel: "圏外迷子対策",
    targetAudience: "ソロ登山・ハイカー",
  },
  {
    pattern: (b, m) => `毎晩スマートウォッチを充電するの、もう限界じゃない？${b} ${m}は500mAh大容量で最大12日間タフ稼働`,
    patternZh: (b, m) => `每天晚上给手表充电受够了吧？${b} ${m} 内置 500mAh 大电池，典型续航最长可达 12 天`,
    category: "pain_point",
    angleLabel: "毎日充電から解放",
    targetAudience: "充電ストレス層・キャンプ好き",
  },
  {
    pattern: (b, m) => `ランニングのたびに重いスマホ持ち歩くのやめた！${b} ${m}はローカル音楽保存でBluetoothイヤホン直結再生OK`,
    patternZh: (b, m) => `跑步再也不带沉重手机了！${b} ${m} 支持本地音乐存储并直连蓝牙耳机独立播放，轻装开跑`,
    category: "pain_point",
    angleLabel: "手ぶらラン革命",
    targetAudience: "ランナー・マラソン勢",
  },
  {
    pattern: (b, m) => `手袋したままタッチ操作できなくてイライラする人へ！${b} ${m}は3物理ボタン搭載でスポーツ・タイマー・SOS即起動`,
    patternZh: (b, m) => `户外戴手套触屏不好使很烦躁？${b} ${m} 配备三颗实体物理按键，运动、计时器、秒表与长按 SOS 一按即达`,
    category: "pain_point",
    angleLabel: "物理3ボタン盲操",
    targetAudience: "冬山・トレラン・バイク乗り",
  },
  {
    pattern: (b, m) => `炎天下で画面が暗くて見えない時計は卒業！${b} ${m}の1.43インチAMOLED(466×466)が屋外でもクッキリ鮮明`,
    patternZh: (b, m) => `告别强光下看不清的暗淡屏幕！${b} ${m} 搭载 1.43 英寸 466×466 AMOLED 高清圆屏，户外依旧清晰锐利`,
    category: "pain_point",
    angleLabel: "直射日光でも高視認",
    targetAudience: "サイクリスト・ゴルファー",
  },
  {
    pattern: (b, m) => `水泳や急なゲリラ豪雨で故障が怖い人必見！${b} ${m}は5ATM防水対応で日常もプールもそのままガシガシ使える`,
    patternZh: (b, m) => `怕游泳或突降暴雨弄坏手表？${b} ${m} 具备 5ATM 防水等级，日常防泼溅与泳池畅游都能安心佩戴`,
    category: "pain_point",
    angleLabel: "5ATM水泳＆雨天安心",
    targetAudience: "スイマー・アウトドア派",
  },

  // 2. 专业训练与全能效率 (efficiency)
  {
    pattern: (b, m) => `100種類以上の運動モード＆自動認識！${b} ${m}はVO2max・トレーニング負荷・回復時間まで本格解析する実力派`,
    patternZh: (b, m) => `支持 100+ 运动模式与自动运动识别！${b} ${m} 精准输出最大摄氧量 VO2max、训练负荷与恢复时间`,
    category: "efficiency",
    angleLabel: "VO2max本格解析",
    targetAudience: "マラソン・筋トレ・トレラン層",
  },
  {
    pattern: (b, m) => `登山・トレラン・ゴルフ・水泳までこれ1本！${b} ${m}の6軸センサー×専門スポーツアルゴリズムがガチで正確`,
    patternZh: (b, m) => `登山、越野、高尔夫、游泳一块全覆盖！${b} ${m} 六轴传感器搭配赛维专业运动算法，实测数据硬核精准`,
    category: "efficiency",
    angleLabel: "100+種目フル網羅",
    targetAudience: "マルチスポーツ愛好家",
  },
  {
    pattern: (b, m) => `スマホ出さずにLINE通知確認＆Bluetooth通話完結！${b} ${m}の防水スピーカー×高感度マイクが屋外でもクリア`,
    patternZh: (b, m) => `无需掏手机即可查收 LINE/Instagram 通知并蓝牙通话！${b} ${m} 防水喇叭加硅唛麦克风户外一样清晰`,
    category: "efficiency",
    angleLabel: "通話＆LINE即確認",
    targetAudience: "ビジネス×アウトドア兼用層",
  },
  {
    pattern: (b, m) => `GPXルートを事前インポートして手首だけで縦走ナビ！${b} ${m}なら標高変化も気圧高度計でリアルタイム把握`,
    patternZh: (b, m) => `提前导入 GPX 轨迹抬腕即可全程导航！${b} ${m} 同步集成气压高度计，实时掌握每一步海拔变化`,
    category: "efficiency",
    angleLabel: "GPX縦走＆高度管理",
    targetAudience: "本格登山・トレッキング勢",
  },
  {
    pattern: (b, m) => `有酸素・無酸素トレーニング効果から心拍ゾーンまで可視化！${b} ${m}で日々の走りがデータで劇的に進化する`,
    patternZh: (b, m) => `有氧/无氧训练效果与个人化心率区间一目了然！用 ${b} ${m} 让每一次训练都以专业数据科学进阶`,
    category: "efficiency",
    angleLabel: "有酸素/無酸素データ化",
    targetAudience: "市民ランナー・フィットネス層",
  },
  {
    pattern: (b, m) => `録音・音声アシスタント・電卓・世界時計・天気予報まで内蔵！${b} ${m}はアウトドアも日常も1本で完結する相棒`,
    patternZh: (b, m) => `内置录音、语音助手、计算器、世界时钟与天气预报！${b} ${m} 一块手表打通户外探险与日常全场景`,
    category: "efficiency",
    angleLabel: "日常＆屋外オールインワン",
    targetAudience: "ガジェット効率化好き",
  },
  {
    pattern: (b, m) => `左下ボタン短押しで運動即スタート、長押しでストップウォッチ！${b} ${m}の物理ショートカットが現場で神すぎる`,
    patternZh: (b, m) => `左下键短按直达运动列表、长按即开秒表，右下键还能自定义！${b} ${m} 实体快捷键户外实操太顺手`,
    category: "efficiency",
    angleLabel: "即応ショートカット操作",
    targetAudience: "トレーニング・時短派",
  },

  // 3. 硬核机身质感与结构拆解 (gadget)
  {
    pattern: (b, m) => `ガンメタ銀灰メタルベゼル×49.5mmの無骨な存在感！${b} ${m}（76g）のリアルな質感、正直カッコよすぎる件`,
    patternZh: (b, m) => `锖色/银灰金属质感表圈配 49.5mm 硬朗大表径！净重 76g 的 ${b} ${m} 上手质感简直帅到犯规`,
    category: "gadget",
    angleLabel: "ガンメタ無骨デザイン",
    targetAudience: "メンズ時計・ギア好き",
  },
  {
    pattern: (b, m) => `1.43インチAMOLED(466×466)＋常時点灯AOD＋覆って消灯！${b} ${m}のディスプレイ完成度が完全に価格破壊`,
    patternZh: (b, m) => `1.43 英寸 466×466 AMOLED 高清屏 + 息屏时钟 + 覆盖息屏！${b} ${m} 屏幕体验直接击穿同价位`,
    category: "gadget",
    angleLabel: "AMOLED＋AOD質感",
    targetAudience: "ディスプレイ重視派",
  },
  {
    pattern: (b, m) => `時計単体に2Gbメモリ内蔵！${b} ${m}はオフライン地図もローカル音楽も本体保存できるガチ仕様アウトドア機`,
    patternZh: (b, m) => `手表自带 2Gb 大内存！${b} ${m} 同时存离线区域地图与本地音乐，这才是真硬核户外装备`,
    category: "gadget",
    angleLabel: "2Gbメモリ独立保存",
    targetAudience: "ガジェットオタク・ランナー",
  },
  {
    pattern: (b, m) => `【開封ガチ検証】49.5mmタフボディ・22mmシリコンバンド・2PIN磁気充電！${b} ${m}の作り込みを細部まで徹底チェック`,
    patternZh: (b, m) => `【开箱硬核实测】49.5mm 硬朗机身、22mm 硅胶表带与 2PIN 磁吸充电！深度拆解 ${b} ${m} 每一处细节`,
    category: "gadget",
    angleLabel: "開封ハード実測",
    targetAudience: "購入前レビュー検索層",
  },
  {
    pattern: (b, m) => `内蔵10文字盤＋GloryFitProでカスタム無限大！${b} ${m}ならキャンプもスーツも手首の雰囲気を秒で切り替え`,
    patternZh: (b, m) => `内置 10 款表盘且支持 GloryFitPro 推送与自定义！${b} ${m} 露营硬派与商务通勤一秒切换`,
    category: "gadget",
    angleLabel: "文字盤カスタム自在",
    targetAudience: "ファッション×アウトドア層",
  },
  {
    pattern: (b, m) => `腕から外すと自動ロック保護！${b} ${m}は離腕パスワードロック＋SOS緊急発信まで備えた安心設計`,
    patternZh: (b, m) => `离腕自动锁屏密码保护隐私！${b} ${m} 还支持右上键长按触发 SOS 紧急呼叫，户外日常双保险`,
    category: "gadget",
    angleLabel: "離腕ロック＆SOS安心",
    targetAudience: "安全・プライバシー重視派",
  },
  {
    pattern: (b, m) => `日本語含む28言語メニュー対応！${b} ${m}×GloryFitProはiOS 9.0+・Android 9.0+両対応で設定も超スムーズ`,
    patternZh: (b, m) => `手表菜单原生支持日语等 28 种语言！${b} ${m} 配套 GloryFitPro 兼容 iOS 9.0+ 与 Android 9.0+`,
    category: "gadget",
    angleLabel: "日本語28言語＆高互換",
    targetAudience: "日本国内スマホユーザー",
  },

  // 4. 双频GPS・气压罗盘・24h活体健康黑科技 (ai_power)
  {
    pattern: (b, m) => `L1+L5デュアルバンド独立GPS(CC0258B)の測位精度をガチ検証！${b} ${m}は樹林帯でもビルの谷間でもズレにくい`,
    patternZh: (b, m) => `实测 L1+L5 双频独立 GPS（CC0258B）定位精度！${b} ${m} 在密林山谷与高楼间轨迹照样精准不漂移`,
    category: "ai_power",
    angleLabel: "L1+L5双頻GPS検証",
    targetAudience: "登山・トレラン・測位オタク",
  },
  {
    pattern: (b, m) => `気圧高度計(SPL07-003)＋地磁気コンパス(MMC5603NJ)内蔵！${b} ${m}は天候急変や標高差を手首でリアルタイム監視`,
    patternZh: (b, m) => `集成歌尔气压高度计 + 美新地磁电子罗盘！${b} ${m} 抬腕实时掌控海拔起伏与方向方位`,
    category: "ai_power",
    angleLabel: "気圧高度×電子コンパス",
    targetAudience: "登山・バックカントリー層",
  },
  {
    pattern: (b, m) => `赤色光＋赤外光センサーで24時間活体心拍＆血中酸素SpO2計測！${b} ${m}の健康トラッキングが本格的すぎる`,
    patternZh: (b, m) => `搭载活体心率与红光/红外光血氧传感器！${b} ${m} 24 小时精准守护全天心率趋势与血氧饱和度`,
    category: "ai_power",
    angleLabel: "赤色/赤外光SpO2＆活体心拍",
    targetAudience: "健康管理・高地登山層",
  },
  {
    pattern: (b, m) => `深い睡眠・浅い睡眠・覚醒回数まで毎朝まる見え！${b} ${m}はストレス検知＆呼吸トレーニングで回復力もサポート`,
    patternZh: (b, m) => `深睡、浅睡与清醒次数每晚精准分期！${b} ${m} 同步支持压力检测与呼吸训练，科学辅助体能恢复`,
    category: "ai_power",
    angleLabel: "睡眠分期＆ストレス回復",
    targetAudience: "睡眠改善・ハードワーカー",
  },
  {
    pattern: (b, m) => `エフェメリス（星暦）データ更新対応でGPS補足が爆速！${b} ${m}は走り出しの待ち時間ストレスをゼロにする`,
    patternZh: (b, m) => `支持星历数据更新，户外冷启动搜星极速锁定！${b} ${m} 让你开跑即记录，告别漫长等待`,
    category: "ai_power",
    angleLabel: "星暦更新・爆速測位",
    targetAudience: "ランナー・サイクリスト",
  },
  {
    pattern: (b, m) => `ATS3085Sチップ＋BLE5.3/BT5.0デュアルBluetooth！${b} ${m}のヌルサク動作と安定接続を徹底スペック分解`,
    patternZh: (b, m) => `ATS3085S 主控平台 + BLE5.3/BT5.0 双模蓝牙！硬核拆解 ${b} ${m} 丝滑流畅与稳定连接的底层实力`,
    category: "ai_power",
    angleLabel: "ATS3085Sチップ分解",
    targetAudience: "スペック重視ガジェット層",
  },
  {
    pattern: (b, m) => `万が一の山岳トラブルに備える右上ボタン長押しSOS！${b} ${m}はタフな相棒であり命を守る安全ギアでもある`,
    patternZh: (b, m) => `防范户外突发状况：右上键长按一键触发 SOS 紧急呼叫！${b} ${m} 更是护航安全的硬核装备`,
    category: "ai_power",
    angleLabel: "長押しSOS安全ギア",
    targetAudience: "ソロキャンパー・登山者",
  },

  // 5. 硬核实测神性价比揭秘 (secret_hack)
  {
    pattern: (b, m) => `【神コスパ暴露】L1+L5双頻GPS・オフライン地図・GPX・VO2max・ローカル音楽全部入りで${b} ${m}が反則級`,
    patternZh: (b, m) => `【神性价比揭秘】L1+L5 双频 GPS、离线地图、GPX 导航、VO2max 与本地音乐全塞进 ${b} ${m}，配置太犯规`,
    category: "secret_hack",
    angleLabel: "全部入り神コスパ暴露",
    targetAudience: "コスパ重視メンズ層",
  },
  {
    pattern: (b, m) => `高級アウトドア時計と同じ「オフライン地図＆デュアルGPS」をこの価格帯で実現した${b} ${m}、正直業界がザワつく`,
    patternZh: (b, m) => `把万元级高价户外表才有的「离线地图 + 双频 GPS」下放到亲民价位，${b} ${m} 直接震动户外圈`,
    category: "secret_hack",
    angleLabel: "価格破壊の黒船モデル",
    targetAudience: "Garmin等高額機迷い層",
  },
  {
    pattern: (b, m) => `スマホのバッテリーを温存する登山裏ワザ！${b} ${m}にGPX軌跡と音楽を入れておけばスマホは機内モードでOK`,
    patternZh: (b, m) => `户外登山省手机电量的隐藏神招！把 GPX 轨迹和本地音乐放进 ${b} ${m}，手机全程开飞行模式省电`,
    category: "secret_hack",
    angleLabel: "登山スマホ節電ハック",
    targetAudience: "縦走登山・キャンプ実践派",
  },
  {
    pattern: (b, m) => `【本音レビュー】${b} ${m}を1週間ガチ運用してわかった「買いの理由5選」と5ATM防水の正しい注意点`,
    patternZh: (b, m) => `【真实测评】连续一周深度实测 ${b} ${m}：总结 5 大必买理由以及 5ATM 游泳防水的正确使用边界（避开热水桑拿）`,
    category: "secret_hack",
    angleLabel: "本音検証＆注意点解説",
    targetAudience: "慎重な比較検討ユーザー",
  },
  {
    pattern: (b, m) => `キャンプ好き・ランナーが密かに乗り換えてる理由…${b} ${m}は「最大12日電池×独立GPS×5ATM」の最適解だった`,
    patternZh: (b, m) => `为什么露营党和跑友都在悄悄换戴 ${b} ${m}？12 天续航 × 独立双频 GPS × 5ATM 才是真正最优解`,
    category: "secret_hack",
    angleLabel: "乗り換え続出の理由",
    targetAudience: "アウトドア・ランナー層",
  },
  {
    pattern: (b, m) => `【裏ワザ設定】${b} ${m}の右下ボタンを自分専用ショートカットに割り当てたら、日常も山行も操作が爆速になった`,
    patternZh: (b, m) => `【隐藏玩法】把 ${b} ${m} 右下实体键自定义成最常用快捷功能，无论是日常还是登山操作速度直接翻倍`,
    category: "secret_hack",
    angleLabel: "カスタムボタン活用術",
    targetAudience: "既存検討者・ギア好き",
  },

  // 6. 评论互动提问钩子 (question)
  {
    pattern: (b, m) => `L1+L5デュアルGPS・オフライン地図・ローカル音楽・12日電池搭載の${b} ${m}、いくらだったら即買いする？`,
    patternZh: (b, m) => `集齐 L1+L5 双频 GPS、离线地图、本地音乐与 12 天续航的 ${b} ${m}，你觉得多少钱会直接闭眼入？`,
    category: "question",
    angleLabel: "価格予想コメント誘導",
    targetAudience: "TikTokアクティブ視聴層",
  },
  {
    pattern: (b, m) => `アウトドア時計で一番譲れないのはどれ？①L1+L5オフライン地図 ②最大12日バッテリー ③ローカル音楽直結再生（${b} ${m}は全部入り）`,
    patternZh: (b, m) => `挑户外表你最看重哪一点？①L1+L5 离线地图 ②12 天长续航 ③本地音乐直连耳机（${b} ${m} 居然全都有）`,
    category: "question",
    angleLabel: "3択投票フック",
    targetAudience: "アウトドア好きコミュニティ",
  },
  {
    pattern: (b, m) => `ぶっちゃけ、手首の時計だけで「GPX登山ナビ＋Bluetoothイヤホン音楽再生」まで完結する${b} ${m}って反則じゃない？`,
    patternZh: (b, m) => `说实话，仅靠手腕一块表就能同时搞定「GPX 登山导航 + 直连蓝牙耳机听本地音乐」，${b} ${m} 是不是有点犯规？`,
    category: "question",
    angleLabel: "共感・驚き問いかけ",
    targetAudience: "登山・ランニング好き",
  },
  {
    pattern: (b, m) => `49.5mmのガンメタ無骨ベゼル、仕事のスーツに合わせるのはアリ？ナシ？${b} ${m}の着用感をコメントで教えて`,
    patternZh: (b, m) => `49.5mm 锖色金属硬派表圈，日常搭西装通勤你觉得帅不帅？欢迎评论区聊聊 ${b} ${m} 的佩戴质感`,
    category: "question",
    angleLabel: "コーデ議論フック",
    targetAudience: "メンズファッション層",
  },
  {
    pattern: (b, m) => `100種類以上の運動モード入り${b} ${m}、あなたが真っ先に試したいのは登山・マラソン・ゴルフ・水泳のどれ？`,
    patternZh: (b, m) => `内置 100+ 运动模式的 ${b} ${m}，你最想第一时间实测登山、马拉松、高尔夫还是泳池游泳？`,
    category: "question",
    angleLabel: "種目別コメント誘導",
    targetAudience: "スポーツ実践者",
  },
  {
    pattern: (b, m) => `まだスマホ見ながらトレランしてる人いる？${b} ${m}のオフライン地図を腕元で見る快感、一度知ったら戻れないよ？`,
    patternZh: (b, m) => `越野跑还在掏手机看路线？抬腕直看 ${b} ${m} 离线区域地图的爽感，用过一次真的就回不去了！`,
    category: "question",
    angleLabel: "脱スマホ問いかけ",
    targetAudience: "トレラン・サイクリング層",
  },

  // 7. 硬核全参数拉满 (spec_power)
  {
    pattern: (b, m) => `【完全スペック表】${b} ${m}：1.43"AMOLED(466×466) / L1+L5双頻GPS / オフライン地図＆GPX / 500mAh最大12日 / 5ATM`,
    patternZh: (b, m) => `【硬核参数一图流】${b} ${m}：1.43" 466×466 AMOLED / L1+L5 双频 GPS / 离线地图与 GPX / 500mAh 12天 / 5ATM`,
    category: "spec_power",
    angleLabel: "完全スペック一挙公開",
    targetAudience: "スペック比較オタク",
  },
  {
    pattern: (b, m) => `ATS3085S×2Gbメモリ×L1+L5 GPS×気圧高度計×電子コンパス×6軸センサー！${b} ${m}のハード構成が強すぎる`,
    patternZh: (b, m) => `ATS3085S 主控 × 2Gb 内存 × L1+L5 双频 GPS × 气压高度计 × 电子罗盘 × 六轴传感器！${b} ${m} 硬件堆料太狠`,
    category: "spec_power",
    angleLabel: "チップ＆センサー総解説",
    targetAudience: "ハードウェア重視層",
  },
  {
    pattern: (b, m) => `500mAhバッテリーで典型最大12日間＋省電力モード搭載！${b} ${m}は長期キャンプでも充電ケーブルいらずのタフ機`,
    patternZh: (b, m) => `500mAh 聚合物锂电池实现典型最长 12 天续航 + 省电模式！${b} ${m} 长途露营也能告别充电线焦虑`,
    category: "spec_power",
    angleLabel: "500mAh・12日タフ駆動",
    targetAudience: "ロングトレイル・キャンパー",
  },
  {
    pattern: (b, m) => `5ATM防水（日常・水泳OK）×49.5mm厚13.7mm・76g×3物理ボタン！${b} ${m}は現場で頼れる本格アウトドア設計`,
    patternZh: (b, m) => `5ATM 日常及游泳防水 × 49.5mm 径 13.7mm 厚 76g × 三物理按键！${b} ${m} 专为硬核户外现场打造`,
    category: "spec_power",
    angleLabel: "5ATM×サイズ実測",
    targetAudience: "本格アウトドア・水泳層",
  },
  {
    pattern: (b, m) => `VO2max・トレーニング負荷・回復時間・活体心拍・赤色/赤外光SpO2・睡眠分期！${b} ${m}のデータ密度がプロ仕様`,
    patternZh: (b, m) => `VO2max、训练负荷、恢复时间、活体心率、红光/红外血氧与睡眠分期全覆盖！${b} ${m} 专业级健康运动数据密度`,
    category: "spec_power",
    angleLabel: "プロ級運動＆健康指標",
    targetAudience: "ランナー・アスリート志向",
  },
  {
    pattern: (b, m) => `BLE5.3+BT5.0通話・LINE/Instagram通知・ローカル音楽イヤホン直結・録音・SOS！${b} ${m}は機能妥協ゼロ`,
    patternZh: (b, m) => `BLE5.3+BT5.0 通话、LINE/Instagram 提醒、本地音乐直连耳机、录音与 SOS 紧急呼叫，${b} ${m} 全功能零妥协`,
    category: "spec_power",
    angleLabel: "機能妥協ゼロ宣言",
    targetAudience: "オールラウンド購入検討層",
  },
  {
    pattern: (b, m) => `GloryFitPro連携×日本語含む28言語×iOS 9.0+/Android 9.0+対応！${b} ${m}は初心者でもすぐ使いこなせる本格GPS時計`,
    patternZh: (b, m) => `GloryFitPro 生态联动 × 28 语手表菜单 × iOS 9.0+/Android 9.0+ 兼容！新手也能轻松上手的硬核双频 GPS 表 ${b} ${m}`,
    category: "spec_power",
    angleLabel: "GloryFitPro＆安心互換",
    targetAudience: "初GPSスマートウォッチ層",
  },
  {
    pattern: (b, m) => `22mmシリコンバンド(全長270.5mm)・1507防水スピーカー・2PIN磁気充電！${b} ${m}は細部パーツまでガチ設計`,
    patternZh: (b, m) => `22mm 硅胶表带（总长 270.5mm）、1507 防水喇叭与 2PIN 磁吸充电！${b} ${m} 连细节元器件都诚意拉满`,
    category: "spec_power",
    angleLabel: "細部パーツ徹底検証",
    targetAudience: "モノづくり・ギア愛好家",
  },
  {
    pattern: (b, m) => `オフライン地図＋GPXナビ＋気圧高度計＋電子コンパスを腕に凝縮！${b} ${m}はコスパ重視派の最終ゴール`,
    patternZh: (b, m) => `将离线地图、GPX 导航、气压高度计与地磁罗盘浓缩于腕间！${b} ${m} 是日区性价比户外玩家的终极答案`,
    category: "spec_power",
    angleLabel: "アウトドア四種の神器",
    targetAudience: "登山・アウトドアギア収集家",
  },
  {
    pattern: (b, m) => `自動運動認識×100+スポーツ×最大12日電池×1.43"AMOLED！${b} ${m}、このスペック構成はマジで二度見レベル`,
    patternZh: (b, m) => `自动运动识别 × 100+ 运动 × 12 天续航 × 1.43 英寸 AMOLED！看到 ${b} ${m} 的配置单忍不住反复确认`,
    category: "spec_power",
    angleLabel: "二度見級スペック衝撃",
    targetAudience: "テック＆スポーツファン",
  },
];

const HM10_JAPANESE_PREFIXES: [string, string][] = [
  ["【神コスパ】", "【极致性价比】"],
  ["【ガチ検証】", "【硬核实测】"],
  ["【スペック崩壊】", "【配置越级】"],
  ["【登山・キャンプ必見】", "【登山露营必看】"],
  ["【スマホ不要】", "【脱离手机】"],
  ["【本音レビュー】", "【真实评测】"],
  ["【価格破壊】", "【击穿底价】"],
  ["【完全保存版】", "【必存攻略】"],
  ["【衝撃スペック】", "【震撼堆料】"],
  ["【アウトドア最強】", "【户外硬核王】"],
];

export function generateHm10AlgorithmicTitles(
  category: AngleCategory,
  customKeyword?: string,
  customTags?: string,
  _batchSeed = Date.now(),
  _language: TargetLanguage = "ja"
): GeneratedTitle[] {
  const brand = "FOSMET";
  const model = "HM10";
  const activeTags = customTags && customTags.trim() ? customTags.trim() : HM10_JAPANESE_TAGS;

  let pool = HM10_JAPANESE_TEMPLATES.filter(
    (t) => category === "all_mixed" || t.category === category
  );
  if (pool.length === 0) pool = HM10_JAPANESE_TEMPLATES;

  const shuffledPool = [...pool].sort(() => Math.random() - 0.5);
  const allFallbackPool = [...HM10_JAPANESE_TEMPLATES].sort(() => Math.random() - 0.5);

  const results: GeneratedTitle[] = [];
  const seenHooks = new Set<string>();

  let idx = 0;
  let attempt = 0;

  while (results.length < 50 && attempt < 400) {
    attempt++;
    const sourcePool = idx < shuffledPool.length ? shuffledPool : allFallbackPool;
    const tpl = sourcePool[idx % sourcePool.length];
    idx++;

    let baseHook = tpl.pattern(brand, model, customKeyword);
    let hookZh = tpl.patternZh(brand, model, customKeyword);

    // Apply dynamic Japanese hardcore/cost-performance prefix for variety
    if ((attempt > sourcePool.length || Math.random() < 0.36) && !baseHook.startsWith("【")) {
      const [pfx, pfxZh] = HM10_JAPANESE_PREFIXES[attempt % HM10_JAPANESE_PREFIXES.length];
      baseHook = `${pfx}${baseHook}`;
      hookZh = `${pfxZh} ${hookZh}`;
    }

    if (
      customKeyword &&
      customKeyword.trim() &&
      !baseHook.toLowerCase().includes(customKeyword.trim().toLowerCase())
    ) {
      if (Math.random() > 0.35) {
        baseHook = `【${customKeyword.trim()}】${baseHook}`;
        hookZh = `【${customKeyword.trim()}】${hookZh}`;
      }
    }

    if (!baseHook.includes(model)) {
      baseHook = `【${brand} ${model}】${baseHook}`;
    }

    if (seenHooks.has(baseHook)) continue;
    seenHooks.add(baseHook);

    const fullTitle = `${baseHook} ${activeTags}`;

    results.push({
      id: `hm10-algo-${Date.now()}-${results.length + 1}-${Math.random().toString(36).substr(2, 4)}`,
      productId: "hm10" as ProductId,
      title: fullTitle,
      hook: baseHook,
      tags: activeTags,
      angle: tpl.angleLabel,
      angleCategory: tpl.category,
      targetAudience: tpl.targetAudience,
      charCount: fullTitle.length,
      hookCharCount: baseHook.length,
      createdAt: new Date().toISOString(),
      translationZh: hookZh,
      language: "ja",
      ctrScore: 92 + (results.length % 7),
      modelUsed: "matrix_algorithm",
    });
  }

  return results.slice(0, 50);
}
