import { AngleCategory, GeneratedTitle, ProductId, ProductConfig, TargetLanguage } from "../types";
import { generateQs40AlgorithmicTitles, QS40_FIXED_TAGS } from "./qs40Templates";
import { generateT20AlgorithmicTitles, T20_FIXED_TAGS } from "./t20Templates";
import { generateKt80AlgorithmicTitles, KT80_SPANISH_TAGS, KT80_GERMAN_TAGS } from "./kt80Templates";
import { generateE12AlgorithmicTitles, E12_FIXED_TAGS } from "./e12Templates";
import { generateE05AlgorithmicTitles, E05_FIXED_TAGS } from "./e05Templates";
import { generateE09AlgorithmicTitles, E09_FIXED_TAGS } from "./e09Templates";
import { generateE09BAlgorithmicTitles, E09B_FIXED_TAGS } from "./e09bTemplates";
import { generateG58AlgorithmicTitles, G58_SPANISH_TAGS, G58_GERMAN_TAGS } from "./g58Templates";
import { generateI109AlgorithmicTitles, I109_SPANISH_TAGS, I109_GERMAN_TAGS } from "./i109Templates";
import { generateG53AlgorithmicTitles, G53_SPANISH_TAGS, G53_GERMAN_TAGS } from "./g53Templates";
import { generateG2AlgorithmicTitles, G2_FIXED_TAGS } from "./g2Templates";
import { generateFos10AlgorithmicTitles, FOS10_FIXED_TAGS } from "./fos10Templates";
import { generateI228AlgorithmicTitles, I228_FIXED_TAGS } from "./i228Templates";
import { generateV18proAlgorithmicTitles, V18PRO_FIXED_TAGS } from "./v18proTemplates";
import { generateV17maxAlgorithmicTitles, V17MAX_FIXED_TAGS } from "./v17maxTemplates";
import { generateT40AlgorithmicTitles, T40_SPANISH_TAGS, T40_GERMAN_TAGS } from "./t40Templates";
import { generateC32proAlgorithmicTitles, C32PRO_SPANISH_TAGS, C32PRO_GERMAN_TAGS } from "./c32proTemplates";
import { generateR21AlgorithmicTitles, R21_ENGLISH_TAGS } from "./r21Templates";
import { generateE82AlgorithmicTitles, E82_ENGLISH_TAGS } from "./e82Templates";
import { generateCs2proAlgorithmicTitles, CS2PRO_SPANISH_TAGS } from "./cs2proTemplates";
import { generateS01AlgorithmicTitles, S01_ENGLISH_TAGS } from "./s01Templates";
import { generateHm10AlgorithmicTitles, HM10_JAPANESE_TAGS } from "./hm10Templates";
import { getChineseTranslation } from "../utils/translator";
import { getHolidayById } from "./holidays";

export const FIXED_TAGS = "#FOSMET #REC10 #AIレコーダー #ChatGPT #プロモーションの仕事";
export const REC10_FIXED_TAGS = FIXED_TAGS;

export const PRODUCTS_CONFIG: Record<ProductId, ProductConfig> = {
  rec10: {
    id: "rec10",
    brand: "FOSMET",
    model: "REC10",
    name: "FOSMET REC10",
    japaneseType: "AIボイスレコーダー / AI録音カード",
    shortDesc: "伪装成极简名片的桌面效率引擎 (35h续航 / 64GB / ChatGPT×Gemini双AI)",
    fixedTags: "#FOSMET #REC10 #AIレコーダー #ChatGPT #プロモーションの仕事",
    badge: "AI录音卡片",
    accentColor: "#3B82F6",
    tiktokFormula: "反常识痛点钩子 + 无剧情硬核展示 + 效率结果前置",
    specs: [
      { label: "外观与材质", value: "超薄名片尺寸・航空级铝合金高级质感" },
      { label: "使用形态", value: "手机背面MagSafe磁吸 ＆ 桌面光明正大极简平放" },
      { label: "电池与续航", value: "400mAh大电池 / 35小时连续录音 / 超长待机66天" },
      { label: "存储容量", value: "64GB 超大机身内置存储" },
      { label: "双AI大模型", value: "ChatGPT ＆ Gemini 双AI模型协同驱动 (DOWAY App)" },
      { label: "核心AI能力", value: "实时高精度转写・一秒生成精炼会议纪要・自动输出思维导图" },
      { label: "行业专属模板", value: "商务谈判/日常会议/课堂讲座/采访/医疗/法律等31种场景模板" },
      { label: "固定标签", value: "#FOSMET #REC10 #AIレコーダー #ChatGPT #プロモーションの仕事" },
    ],
    highlights: [
      "极简名片级薄度，手机磁吸与桌面平放无违和",
      "双AI大模型 (ChatGPT×Gemini) 瞬间完成会议纪要与思维导图",
      "35小时超长录音与64GB大容量，彻底告别电量与内存焦虑",
    ],
  },
  qs40: {
    id: "qs40",
    brand: "FOSMET",
    model: "QS40",
    name: "FOSMET QS40 (Series III)",
    japaneseType: "次世代AIスマートウォッチ",
    shortDesc: "极具高级感洗练银色金属腕表・ChatGPT对腕语音交互・不到1万日元破天荒性价比",
    fixedTags: "#FOSMET #QS40 #スマートウォッチ #健康管理者 #ai",
    badge: "次世代AI智能手表",
    accentColor: "#8B5CF6",
    tiktokFormula: "价格/打字痛点反转 + 9.8mm洗练银色硬核实机 + ChatGPT秒级解答/健康管理前置",
    specs: [
      { label: "外观厚度与重量", value: "厚度仅9.8mm（薄7.5%）/ 超轻32.3g（轻10%）/ 洗练银色金属机身" },
      { label: "佩戴贴合度", value: "专为亚洲人手腕形状定制贴合感 / 24小时无感佩戴" },
      { label: "屏幕与显示", value: "AMOLED视网膜级高清屏 / 1400nit超高亮度 / 461 PPI / ΔE<2高彩度" },
      { label: "核心AI功能", value: "ChatGPT语音交互助手（对腕发声秒获解答）/ 创新AI文字盘语音定制" },
      { label: "续航与急速快充", value: "急速充电30分钟55% / 通常使用8-10天 / AOD常亮2-3天 / 待机21天" },
      { label: "24h健康守护", value: "精准心率、血氧、压力监测、女性周期管理、呼吸训练" },
      { label: "科学睡眠监测", value: "24h休息守护，连午休/小憩 (仮眠まで逃さず) 都能精准记录与阶段分析" },
      { label: "运动与防水", value: "150+种运动模式 / GPS联动记录 / 紧急SOS / 3ATM专业日常防水" },
      { label: "智能通信", value: "Bluetooth蓝牙高清通话 / 邮件与LINE/SNS通知一览 / 自定义下按键快捷键" },
      { label: "固定标签", value: "#FOSMET #QS40 #スマートウォッチ #健康管理者 #ai" },
    ],
    highlights: [
      "ChatGPT智能语音交互：对腕发声秒获解答，彻底终结小屏幕打字烦恼",
      "9.8mm超薄极轻32.3g + 洗练银色高级金属外观 + 不到1万日元破天荒超高性价比",
      "AMOLED 1400nit高清屏 + 创新AI表盘语音生成 + 30分钟急速快充55% + 24h午休深度睡眠监测",
    ],
  },
  t20: {
    id: "t20",
    brand: "FOSMET",
    model: "T20",
    name: "FOSMET T20 (C32 Pro)",
    japaneseType: "アウトドア＆スポーツ 本格派スマートウォッチ",
    shortDesc: "户外探索＆硬核运动专业级仪表盘・多星GNSS脱机轨迹・电子指南针/气压高度计・智能物理排水",
    fixedTags: "#FOSMET #T20 #スマートウォッチ #屋外 #スポーツ",
    badge: "专业户外运动手表",
    accentColor: "#10B981",
    tiktokFormula: "高额户外表/水没痛点反转 + 独立多星GNSS/物理智能排水硬核展示 + 100+运动/腕上本格计器直给",
    specs: [
      { label: "户外环境感知", value: "内置高精度电子指南针(方位角) ＆ 气压传感器(过去24h记录) ＆ 高度计" },
      { label: "独立卫星定位", value: "多星GNSS (マルチGNSS) 独立脱机路线定位与轨迹记录，无需携带手机" },
      { label: "黑科技排水", value: "智能物理排水功能（高频震动瞬间从麦克风/扬声器孔排出内部积水）" },
      { label: "运动模式", value: "100+种专业运动模式（跑步、骑行、游泳、登山、徒步、跳绳等）" },
      { label: "专属操作按键", value: "三组物理按键：电源键、自定义功能键（长按语音助手）、一键运动专属按键" },
      { label: "24h健康管家", value: "全天候心率连续监测、血氧饱和度监测、压力测量、呼吸训练、女性生理周期" },
      { label: "科学睡眠追踪", value: "深睡/浅睡/清醒阶段精确分析、睡眠品质评分" },
      { label: "全能互联与通话", value: "Bluetooth 5.3蓝牙通话（手表直接拨号接听）、AI智能语音助手、LINE/SNS通知" },
      { label: "日常工具生态", value: "音乐控制、实时天气、遥控拍照、手机查找、计算器、闹钟/秒表/计时器" },
      { label: "固定标签", value: "#FOSMET #T20 #スマートウォッチ #屋外 #スポーツ" },
    ],
    highlights: [
      "多星GNSS脱机独立定位 + 高精度电子指南针与气压高度传感器，户外探索不迷路",
      "强力智能物理排水功能：涉水游泳暴汗后瞬间震动排水，极限抗造军规级品质",
      "100+种运动模式一键直达 + Bluetooth蓝牙高清通话 + 24小时心率血氧睡眠全天守护",
    ],
  },
  c32pro: {
    id: "c32pro",
    brand: "FOSMET",
    model: "C32PRO",
    name: "FOSMET C32PRO",
    japaneseType: "Reloj Inteligente Outdoor / Outdoor-Sportuhr",
    shortDesc: "户外探索＆硬核运动专业级仪表盘・多星GNSS脱机轨迹・电子指南针/气压高度计・智能声波排水",
    fixedTags: "#FOSMET #C32PRO #smartwatch #outdoor #táctico",
    defaultLanguage: "es",
    supportedLanguages: ["es", "de", "fr", "it"],
    badge: "专业户外运动手表",
    accentColor: "#F59E0B",
    tiktokFormula: "高额户外表/水没痛点反转 + 独立多星GNSS/物理智能排水硬核展示 + 100+运动/腕上本格计器直给",
    specs: [
      { label: "户外环境感知", value: "内置高精度电子指南针(方位角) ＆ 气压传感器(过去24h记录) ＆ 高度计" },
      { label: "独立卫星定位", value: "多星GNSS (Multi-GNSS) 独立脱机路线定位与轨迹记录，无需携带手机" },
      { label: "黑科技排水", value: "智能物理声波排水功能（高频震动瞬间从麦克风/扬声器孔排出内部积水）" },
      { label: "运动模式", value: "100+种专业运动模式（跑步、骑行、游泳、登山、徒步、跳绳等）" },
      { label: "专属操作按键", value: "三组物理按键：电源键、自定义功能键（长按语音助手）、一键运动专属按键" },
      { label: "24h健康管家", value: "全天候心率连续监测、血氧饱和度监测、压力测量、呼吸训练、女性生理周期" },
      { label: "科学睡眠追踪", value: "深睡/浅睡/清醒阶段精确分析、睡眠品质评分" },
      { label: "全能互联与通话", value: "Bluetooth 5.3蓝牙通话（手表直接拨号接听）、AI智能语音助手、SNS通知" },
      { label: "日常工具生态", value: "音乐控制、实时天气、遥控拍照、手机查找、计算器、闹钟/秒表/计时器" },
      { label: "固定标签(四语)", value: "ES: #FOSMET #C32PRO #smartwatch #outdoor #táctico | DE: #FOSMET #C32PRO #Smartwatch #Outdoor Smartwatch #Werkzeug | FR: #FOSMET #C32PRO #montreconnectee #outdoor #gps | IT: #FOSMET #C32PRO #smartwatch #outdoor #gps" },
    ],
    highlights: [
      "多星GNSS脱机独立定位 + 高精度电子指南针与气压高度传感器，荒野探险不迷路",
      "强力智能物理声波排水功能：涉水游泳暴汗后瞬间高频排水，极限抗造军规级品质",
      "100+种运动模式一键直达 + Bluetooth 5.3高清通话 + 24小时心率血氧全天守护",
    ],
  },
  kt80: {
    id: "kt80",
    brand: "FOSMET",
    model: "KT80",
    name: "FOSMET KT80",
    japaneseType: "Reloj Inteligente Outdoor / Outdoor-Smartwatch",
    shortDesc: "1.46\"大屏・坚固银色金属・800mAh超大电池・5ATM潜水级防水・侧边LED强光手电筒",
    fixedTags: "#FOSMET #KT80 #reloj inteligente #Relojes para exteriores #herramienta",
    defaultLanguage: "es",
    supportedLanguages: ["es", "de", "fr", "it"],
    badge: "户外全能工具表",
    accentColor: "#F59E0B",
    tiktokFormula: "暗夜探索/电量痛点反转 + 1.46\"大屏/坚固银色金属硬核展示 + 侧边LED手电/800mAh/5ATM潜水直给",
    specs: [
      { label: "屏幕与显示", value: "1.46 英寸超清触控大屏，极高抗造属性与视网膜级清晰度" },
      { label: "机身材质与做工", value: "极其坚固的高强度银色金属机身，抗跌落与防刮擦" },
      { label: "电池与极限续航", value: "800 mAh 超大容量电池，为多场景户外提供持久电力" },
      { label: "防水等级", value: "真正的 5ATM 潜水级防水（游泳、洗澡及严苛涉水环境直接佩戴）" },
      { label: "实用工具黑科技", value: "侧边创新集成一键开启高亮 LED 强光手电筒" },
      { label: "通信与通话", value: "全面支持高清蓝牙接打电话，腕上双向清晰通话" },
      { label: "健康管理", value: "24/7 全天候心率连续监测、血氧饱和度监测与科学睡眠分析" },
      { label: "运动追踪", value: "100+ 种专业运动模式全面记录" },
      { label: "固定标签(西语)", value: "#FOSMET #KT80 #reloj inteligente #Relojes para exteriores #herramienta" },
      { label: "固定标签(德语)", value: "#FOSMET #KT80 #Smartwatch #Outdoor Smartwatch #Werkzeug" },
      { label: "固定标签(法语)", value: "#FOSMET #KT80 #montreconnectee #outdoor #survie" },
      { label: "固定标签(意语)", value: "#FOSMET #KT80 #smartwatch #outdoor #torciaLED" },
    ],
    highlights: [
      "800 mAh 超大容量电池 + 真正的 5ATM 潜水级防水，极限续航无惧涉水",
      "侧边创新集成一键高亮 LED 手电筒，户外夜行与应急救援实用利器",
      "1.46 英寸超清大屏 + 坚固银色金属机身 + 蓝牙高清通话与 100+ 运动模式",
    ],
  },
  e12: {
    id: "e12",
    brand: "FOSMET",
    model: "E12",
    name: "FOSMET E12",
    japaneseType: "AI搭載スポーツヘッドホン（カメラ付き） / オープンイヤーAIイヤホン",
    shortDesc: "开放式零压佩戴 ✕ 16mm大喇叭HiFi音质 ✕ 内置摄像头与OpenAI助手 ✕ 语音Vlog与拍照识物",
    fixedTags: "#FOSMET #E12 #Bluetoothヘッドホン #デイリーレコード #AIイヤホン",
    defaultLanguage: "ja",
    supportedLanguages: ["ja"],
    badge: "AI摄像头蓝牙耳机",
    accentColor: "#06B6D4",
    tiktokFormula: "手持拍照/入耳压迫痛点反转 + 耳机内置SONY摄像头/16mm大振膜硬核实机 + 语音Vlog/拍照识物/同时通译结果直给",
    specs: [
      { label: "佩戴形态与舒适度", value: "オープンイヤー型 (开放式不入耳) / 全天佩戴零压力 / 运动狂甩不掉" },
      { label: "音频与扬声器", value: "16mm 超大口径 HiFi 动圈扬声器 (大迫力重低音与宽广声场)" },
      { label: "内置摄像头影像", value: "SONY IMX219 800万画素 / 1080P 30fps 高清录像 / 软件电子防抖" },
      { label: "核心硬件平台", value: "DH98562+JL7018F / DDR3 1G / FLASH 128Mbit / 8GB 内置存储" },
      { label: "超级AI大模型", value: "OpenAI 深度集成驱动 / 语音唤醒「Hi Luma」/ 拍照识物解答「これ何？」" },
      { label: "跨语言与办公", value: "リアルタイム同時通訳 (实时同传)、会話翻訳 (对话翻译)、会議メモ (会议记录)" },
      { label: "录像与操控按键", value: "1按拍照、2按录像(最大10分)、3按录音 / 触控区域滑动手势调节音量与切歌" },
      { label: "麦克风与降噪", value: "アレイ3マイク (3麦克风阵列 / 2718封装 38dB 降噪通话)" },
      { label: "数据传输与充电", value: "Wi-Fi 高速直连手机传输写真与视频 / 2PIN 磁吸快速充电 / 220mAh 电池" },
      { label: "隐私与状态指示", value: "3色LED状态指示灯 + 专属白色微闪拍摄隐私提示灯 (エチケット設計)" },
      { label: "固定标签", value: "#FOSMET #E12 #Bluetoothヘッドホン #デイリーレコード #AIイヤホン" },
    ],
    highlights: [
      "颠覆性内置 SONY 800万画素摄像头：耳边一键或语音「Hi Luma」即可拍摄第一视角日常 Vlog 与 1080P 视频",
      "OpenAI 超级助手赋能：语音拍照识物「这是什么？」即问即答，更支持多国语言实时同传翻译与会议记录",
      "开放式零压佩戴 + 16mm 超大口径 HiFi 音质：震撼重低音与环境感知安全兼得，告别手机依赖",
    ],
  },
  e05: {
    id: "e05",
    brand: "FOSMET",
    model: "E05",
    name: "FOSMET E05",
    japaneseType: "4段階調光スマートオーディオグラス / AIスマートメガネ",
    shortDesc: "极简穿搭美学 ✕ 4档电致变色镜片 ✕ ENC双麦降噪 ✕ AI智能问答与实时同传",
    fixedTags: "#FOSMET #E05 #スマートグラス #服装 #イヤホン",
    defaultLanguage: "ja",
    supportedLanguages: ["ja"],
    badge: "4档变色智能眼镜",
    accentColor: "#F43F5E",
    tiktokFormula: "穿搭/墨镜切换痛点反转 + 4档指尖丝滑调光/TR90超轻机身硬核实机 + AI同传/ENC开放音频直给",
    specs: [
      { label: "调光镜片技术", value: "エレクトロクロミックレンズ (4段階調光电致变色) / 指尖轻触专属感应区瞬时切换 / 长按5s启闭" },
      { label: "镜架材质与佩戴", value: "TR90 超轻高韧性材质镜框与镜腿 / 极度轻盈舒适 / 极简穿搭美学 (极简コーデ・高颜值)" },
      { label: "防护等级", value: "IP65 级防尘防水防汗 (运动暴汗、雨天出行全天候无忧)" },
      { label: "核心AI功能", value: "内置强大的 AI 智能问答 ＆ 多语言实时同传翻译 (打破语言壁垒・耳边随身智能助手)" },
      { label: "音频与降噪", value: "ENC 双麦克风通话降噪 (ノイズキャンセリングマイク) ＆ 开放式指向性扬声器" },
      { label: "手势触控交互", value: "镜腿触控区滑动调节音量 (前滑UP/后滑DOWN) ＆ 轻触切歌、播放/暂停、通话接挂" },
      { label: "电池与续航", value: "连续听歌 8 小时超长音乐续航 / 7 天以上超长待机 / 专用磁吸充电" },
      { label: "产品形态", value: "智能音频眼镜 (スマートオーディオグラス) / 解放双手、无缝陪伴的未来智能生活新体验" },
      { label: "固定标签", value: "#FOSMET #E05 #スマートグラス #服装 #イヤホン" },
    ],
    highlights: [
      "指尖丝滑 4 档电致变色 (4段階調光)：告别眼镜与墨镜频繁更换，室内透明/户外遮阳一秒切换",
      "极简穿搭美学 ✕ TR90 超轻舒适镜架：时尚百搭高颜值单品，IP65 防尘防水，羽量无感佩戴",
      "AI 智能问答 ＆ 实时同传翻译 + ENC 双麦降噪通话 + 8 小时听歌长续航，彻底解放双手",
    ],
  },
  e09: {
    id: "e09",
    brand: "FOSMET",
    model: "E09",
    name: "FOSMET E09",
    japaneseType: "カメラ搭載スマートグラス / AI録画撮影メガネ",
    shortDesc: "40g極軽量 ✕ SONY 800万画素POVカメラ ✕ 透明防蓝光护眼 ✕ 专属物理按键10分录像 ✕ 开放式双扬声器＆AI语音",
    fixedTags: "#FOSMET #E09 #スマートグラス #服装 #デイリーレコード",
    defaultLanguage: "ja",
    supportedLanguages: ["ja"],
    badge: "AI拍照录像眼镜",
    accentColor: "#38BDF8",
    tiktokFormula: "手持手机拍照/入耳压迫痛点反转 + 40g超轻/SONY 800万画素/透明防蓝光硬核实机 + 物理按键10分POV录像/AI语音对战直给",
    specs: [
      { label: "机身重量与材质", value: "裸机仅 40g 超轻设计 / PC+ABS 轻量高耐久材质镜框与镜腿 / 极致舒适无感佩戴" },
      { label: "镜片光学设计", value: "透明防蓝光护眼镜片 (透明ブルーライトカットレンズ) / 日常办公与出街百搭极简外观" },
      { label: "摄像头与影像", value: "SONY IMX219 800万像素高清摄像头 / 1080P 30fps 视频录制 / 软件电子防抖" },
      { label: "专属物理操控键", value: "单击拍照、双击开始/停止录像 (单次最长10分钟)、三击录音、长按开/关机" },
      { label: "音频与通话", value: "开放式双喇叭 (デュアルスピーカー) ＆ 阵列麦克风 (アレイマイク / 指向性降噪)" },
      { label: "镜腿触控手势", value: "单击播放/暂停/接挂电话、前后滑动调节音量、双击/三击切歌、4击唤醒手机AI助手" },
      { label: "AI智能与互联", value: "Hi Luma APP / 手机端 AI 语音对话助手 (ChatGPT/AI会話) 快速唤醒问答" },
      { label: "状态指示与安全", value: "配备工作指示灯与摄影补光灯，录制状态一目了然" },
      { label: "使用场景", value: "解放双手的 POV 第一人称日常 Vlog、骑行、烹饪、带娃、出游记录、工作与生活无缝衔接" },
      { label: "固定标签", value: "#FOSMET #E09 #スマートグラス #服装 #デイリーレコード" },
    ],
    highlights: [
      "40g 极轻机身 ✕ PC+ABS 高耐久材质：透明防蓝光镜片，羽量级护眼舒适佩戴，告别沉重压鼻梁",
      "SONY IMX219 800万画素 POV 摄像头：1080P 30fps 软件防抖，专属物理按键一键拍摄与最高10分钟录像",
      "开放式双喇叭 ✕ 阵列麦克风 ✕ 4击唤醒AI助手：免入耳听歌通话，解放双手的次世代随身设备",
    ],
  },
  e09b: {
    id: "e09b",
    brand: "FOSMET",
    model: "E09B",
    name: "FOSMET E09B",
    japaneseType: "カメラ搭載半枠スマートグラス / AI録画・翻訳・画像認識メガネ",
    shortDesc: "45g極軽量 ✕ 商务轻奢半框 ✕ SONY 800万画素POV ✕ AI看图识物 ✕ 实时多语种翻译 ✕ 专属物理按键10分录像",
    fixedTags: "#FOSMET #E09 #スマートグラス #服装 #デイリーレコード",
    defaultLanguage: "ja",
    supportedLanguages: ["ja"],
    badge: "半框AI摄影翻译镜",
    accentColor: "#0EA5E9",
    tiktokFormula: "半框知性高颜值 + 45g超轻无感/SONY 800万画素 + AI看图识物/实时同传翻译 + 物理按键10分POV录像",
    specs: [
      { label: "机身重量与材质", value: "裸机仅 45g 超轻设计 / 经典半框轻奢设计 (半枠ハーフリム) / 高耐久PC+轻质合金 / 极致舒适无感佩戴" },
      { label: "镜片光学设计", value: "半框透明防蓝光护眼镜片 (半枠透明ブルーライトカットレンズ) / 日常商务办公与出街百搭知性外观" },
      { label: "摄像头与影像", value: "SONY IMX219 800万像素高清摄像头 / 1080P 30fps 视频录制 / 软件电子防抖" },
      { label: "AI识物与视觉感知", value: "搭载 AI 视觉感知大模型 (AI画像認識・物体認識)，拍摄画面瞬间识别百科、地标、动植物、卡路里与文字" },
      { label: "实时同传多语翻译", value: "内置多语种实时翻译系统 (リアルタイム多言語翻訳・通訳)，出境旅游与跨国商务无障碍语音互译" },
      { label: "专属物理操控键", value: "单击拍照/AI识物、双击开始/停止录像 (单次最长10分钟)、三击录音、长按开/关机" },
      { label: "音频与通话", value: "开放式双喇叭 (デュアルスピーカー) ＆ 阵列麦克风 (アレイマイク / 指向性降噪)" },
      { label: "镜腿触控手势", value: "单击播放/暂停/接挂电话、前后滑动调节音量、双击/三击切歌、4击唤醒手机AI助手" },
      { label: "AI智能与互联", value: "Hi Luma APP / 手机端 AI 语音对话助手 (ChatGPT/AI会話) 快速唤醒问答" },
      { label: "状态指示与安全", value: "配备工作指示灯与摄影补光灯，录制与AI识别状态一目了然" },
      { label: "使用场景", value: "解放双手的 POV 第一人称日常 Vlog、商务出差同传翻译、旅游看图识物、骑行、烹饪、带娃、日常办公护眼" },
      { label: "固定标签", value: "#FOSMET #E09 #スマートグラス #服装 #デイリーレコード" },
    ],
    highlights: [
      "45g 极轻机身 ✕ 商务轻奢半框设计：透明防蓝光镜片，知性优雅高颜值，羽量级护眼舒适佩戴",
      "AI 看图识物 ✕ 实时多语同传翻译：所见即所得百科解析，打破跨语言沟通壁垒，随身AI视听助理",
      "SONY IMX219 800万画素 POV 镜头 ✕ 物理按键10分录像：1080P 30fps 软件防抖，开放式双喇叭免入耳听音",
    ],
  },
  g58: {
    id: "g58",
    brand: "FOSMET",
    model: "G58",
    name: "FOSMET G58",
    japaneseType: "レディース ファッション スマートウォッチ / Reloj Inteligente Elegante para Mujer",
    shortDesc: "1.27\" 390×390 HD触控屏 ✕ 98%高屏占比 ✕ 女性生理周期管理 ✕ 24/7健康监测 ✕ 120+运动模式 ✕ 蓝牙5.3高清通话 ✕ 米兰尼斯+硅胶双表带",
    fixedTags: "#FOSMET #G58 #reloj inteligente #Atuendo #Salud de la mujer",
    defaultLanguage: "es",
    supportedLanguages: ["es", "de"],
    badge: "女性时尚智能手表",
    accentColor: "#EC4899",
    tiktokFormula: "笨重手表/穿搭难痛点反转 + 1.27\" 390x390高清屏/米兰尼斯与硅胶双表带时尚展示 + 女性经期排卵管理/蓝牙通话/120+运动直给",
    specs: [
      { label: "屏幕与显示", value: "1.27 英寸高清触控屏 / 390×390 分辨率 / 约98% 屏占比 / 高硬度玻璃与防指纹涂层" },
      { label: "外观与双表带", value: "轻盈时尚设计，标配 米兰尼斯金属表带 ＆ 亲肤硅胶表带 自由更换" },
      { label: "女性专属健康", value: "女性生理周期管理：经期记录、排卵期/安全期预测、经期提醒及孕期记录" },
      { label: "24/7 全天候健康", value: "全天候心率连续监测、SpO₂血氧饱和度、血压测量、科学睡眠监测(21:30-次日12:00)、压力、情绪与呼吸训练" },
      { label: "运动追踪", value: "120+ 种运动模式（步数、距离、卡路里，涵盖跑步、瑜伽、健身等场景）" },
      { label: "蓝牙高清通话", value: "Bluetooth 5.3 蓝牙通话（腕上直接拨号/接听、内置扬声器、100个常用联系人存储、数字拨号盘）" },
      { label: "语音助手与SOS", value: "双击上按键快速唤醒 AI 语音助手，长按支持一键紧急 SOS 电话" },
      { label: "实用工具生态", value: "实时天气预报、音乐播放控制、手机拍照遥控(晃动/点击拍摄)、查找手机、闹钟、秒表、小游戏" },
      { label: "防水与App互联", value: "IP68 专业级防尘防水 / GloryFit App 深度同步数据与表盘切换" },
      { label: "固定标签(西语)", value: "#FOSMET #G58 #reloj inteligente #Atuendo #Salud de la mujer" },
      { label: "固定标签(德语)", value: "#FOSMET #G58 #Smartwatch #Outfit #Frauengesundheit" },
    ],
    highlights: [
      "1.27\" 390×390 高清触控屏 (98%屏占比) + 米兰尼斯与硅胶双表带随心切换，百搭任何 OOTD 穿搭",
      "女性专属生理周期与排卵期管理 + 24/7 心率/血氧/深度睡眠监测 + 呼吸减压，全天候贴心守护",
      "Bluetooth 5.3 蓝牙高清通话 (100联系人) + 双击唤醒语音助手 + 120+ 运动模式 + IP68 防水",
    ],
  },
  i109: {
    id: "i109",
    brand: "FOSMET",
    model: "I109",
    name: "FOSMET I109",
    japaneseType: "レディース ファッション スマートウォッチ / Reloj Inteligente Elegante para Mujer",
    shortDesc: "1.27\" 390×390 HD触控屏 ✕ 98%高屏占比 ✕ 女性生理周期管理 ✕ 24/7健康监测 ✕ 120+运动模式 ✕ 蓝牙5.3高清通话 ✕ 米兰尼斯+硅胶双表带",
    fixedTags: "#FOSMET #I109 #reloj inteligente #Atuendo #Salud de la mujer",
    defaultLanguage: "es",
    supportedLanguages: ["es", "de"],
    badge: "女性时尚智能手表",
    accentColor: "#EC4899",
    tiktokFormula: "笨重手表/穿搭难痛点反转 + 1.27\" 390x390高清屏/米兰尼斯与硅胶双表带时尚展示 + 女性经期排卵管理/蓝牙通话/120+运动直给",
    specs: [
      { label: "屏幕与显示", value: "1.27 英寸高清触控屏 / 390×390 分辨率 / 约98% 屏占比 / 高硬度玻璃与防指纹涂层" },
      { label: "外观与双表带", value: "轻盈时尚设计，标配 米兰尼斯金属表带 ＆ 亲肤硅胶表带 自由更换" },
      { label: "女性专属健康", value: "女性生理周期管理：经期记录、排卵期/安全期预测、经期提醒及孕期记录" },
      { label: "24/7 全天候健康", value: "全天候心率连续监测、SpO₂血氧饱和度、血压测量、科学睡眠监测(21:30-次日12:00)、压力、情绪与呼吸训练" },
      { label: "运动追踪", value: "120+ 种运动模式（步数、距离、卡路里，涵盖跑步、瑜伽、健身等场景）" },
      { label: "蓝牙高清通话", value: "Bluetooth 5.3 蓝牙通话（腕上直接拨号/接听、内置扬声器、100个常用联系人存储、数字拨号盘）" },
      { label: "语音助手与SOS", value: "双击上按键快速唤醒 AI 语音助手，长按支持一键紧急 SOS 电话" },
      { label: "实用工具生态", value: "实时天气预报、音乐播放控制、手机拍照遥控(晃动/点击拍摄)、查找手机、闹钟、秒表、小游戏" },
      { label: "防水与App互联", value: "IP68 专业级防尘防水 / GloryFit App 深度同步数据与表盘切换" },
      { label: "固定标签(西语)", value: "#FOSMET #I109 #reloj inteligente #Atuendo #Salud de la mujer" },
      { label: "固定标签(德语)", value: "#FOSMET #I109 #Smartwatch #Outfit #Frauengesundheit" },
    ],
    highlights: [
      "1.27\" 390×390 高清触控屏 (98%屏占比) + 米兰尼斯与硅胶双表带随心切换，百搭任何 OOTD 穿搭",
      "女性专属生理周期与排卵期管理 + 24/7 心率/血氧/深度睡眠监测 + 呼吸减压，全天候贴心守护",
      "Bluetooth 5.3 蓝牙高清通话 (100联系人) + 双击唤醒语音助手 + 120+ 运动模式 + IP68 防水",
    ],
  },
  g53: {
    id: "g53",
    brand: "FOSMET",
    model: "G53",
    name: "FOSMET G53",
    japaneseType: "レディース ファッション スマートウォッチ / Reloj Inteligente Elegante para Mujer",
    shortDesc: "1.27\" 390×390 HD触控屏 ✕ 98%高屏占比 ✕ 女性生理周期管理 ✕ 24/7健康监测 ✕ 120+运动模式 ✕ 蓝牙5.3高清通话 ✕ 米兰尼斯+硅胶双表带",
    fixedTags: "#FOSMET #G53 #reloj inteligente #Atuendo #Salud de la mujer",
    defaultLanguage: "es",
    supportedLanguages: ["es", "de"],
    badge: "女性时尚智能手表",
    accentColor: "#EC4899",
    tiktokFormula: "笨重手表/穿搭难痛点反转 + 1.27\" 390x390高清屏/米兰尼斯与硅胶双表带时尚展示 + 女性经期排卵管理/蓝牙通话/120+运动直给",
    specs: [
      { label: "屏幕与显示", value: "1.27 英寸高清触控屏 / 390×390 分辨率 / 约98% 屏占比 / 高硬度玻璃与防指纹涂层" },
      { label: "外观与双表带", value: "轻盈时尚设计，标配 米兰尼斯金属表带 ＆ 亲肤硅胶表带 自由更换" },
      { label: "女性专属健康", value: "女性生理周期管理：经期记录、排卵期/安全期预测、经期提醒及孕期记录" },
      { label: "24/7 全天候健康", value: "全天候心率连续监测、SpO₂血氧饱和度、血压测量、科学睡眠监测(21:30-次日12:00)、压力、情绪与呼吸训练" },
      { label: "运动追踪", value: "120+ 种运动模式（步数、距离、卡路里，涵盖跑步、瑜伽、健身等场景）" },
      { label: "蓝牙高清通话", value: "Bluetooth 5.3 蓝牙通话（腕上直接拨号/接听、内置扬声器、100个常用联系人存储、数字拨号盘）" },
      { label: "语音助手与SOS", value: "双击上按键快速唤醒 AI 语音助手，长按支持一键紧急 SOS 电话" },
      { label: "实用工具生态", value: "实时天气预报、音乐播放控制、手机拍照遥控(晃动/点击拍摄)、查找手机、闹钟、秒表、小游戏" },
      { label: "防水与App互联", value: "IP68 专业级防尘防水 / GloryFit App 深度同步数据与表盘切换" },
      { label: "固定标签(西语)", value: "#FOSMET #G53 #reloj inteligente #Atuendo #Salud de la mujer" },
      { label: "固定标签(德语)", value: "#FOSMET #G53 #Smartwatch #Outfit #Frauengesundheit" },
    ],
    highlights: [
      "1.27\" 390×390 高清触控屏 (98%屏占比) + 米兰尼斯与硅胶双表带随心切换，百搭任何 OOTD 穿搭",
      "女性专属生理周期与排卵期管理 + 24/7 心率/血氧/深度睡眠监测 + 呼吸减压，全天候贴心守护",
      "Bluetooth 5.3 蓝牙高清通话 (100联系人) + 双击唤醒语音助手 + 120+ 运动模式 + IP68 防水",
    ],
  },
  g2: {
    id: "g2",
    brand: "FOSMET",
    model: "G2",
    name: "FOSMET G2",
    japaneseType: "多機能ヘルスケア＆レディース スマートウォッチ",
    shortDesc: "全天健康监测 ✕ 女性月经周期 ✕ 120+运动模式 ✕ 蓝牙5.3通话 ✕ 语音助手 ✕ IP68防尘防水 ✕ FitCloudPro App",
    fixedTags: "#FOSMET #G2 #女性の健康 #スマートウォッチ #服装",
    defaultLanguage: "ja",
    supportedLanguages: ["ja"],
    badge: "女性健康全能手表",
    accentColor: "#A855F7",
    tiktokFormula: "女性生理周期/体调痛点反转 + 洗练外观/文字盘着せ替え实机展示 + 120+运动/蓝牙高清通话/FitCloudPro直给",
    specs: [
      { label: "连接与App互联", value: "Bluetooth 5.3 高速低功耗芯片 / FitCloudPro App 深度互联" },
      { label: "女性专属健康管理", value: "月经周期追踪与提醒，科学记录与预测，帮助轻松管理日常健康状态" },
      { label: "全天候健康监测", value: "24/7 连续心率监测、SpO₂ 血氧饱和度、科学睡眠监测（记录深睡/浅睡/总睡眠时间）与呼吸训练" },
      { label: "超丰富运动管理", value: "内置 8+1 种运动模式，并可从 App 额外 112 种运动中选择（合计 120+ 运动，精准记录步数/距离/卡路里）" },
      { label: "智能通信与通话", value: "Bluetooth 高清蓝牙通话（手表直接拨号接听）、联系人同步、来电/SMS/邮件/LINE/App消息通知" },
      { label: "AI智能语音与工具", value: "AI 语音助手、手机音乐播放控制、实时天气与空气质量、查找手机、闹钟、计时器、秒表、计算器" },
      { label: "个性外观与交互", value: "支持自定义及下载更多表盘、多种菜单显示风格、抬腕亮屏 (腕上げ点灯)" },
      { label: "防护等级", value: "IP68 专业级防尘防水（日常洗手、雨天出行、洗车无忧）" },
      { label: "固定标签", value: "#FOSMET #G2 #女性の健康 #スマートウォッチ #服装" },
    ],
    highlights: [
      "全天健康监测 ＋ 女性生理周期追踪 ＋ FitCloudPro 深度健康分析与呼吸减压，全天候贴心守护",
      "内置 8+1 ＋ 额外 112 种＝120+ 丰富运动模式，精准追踪步数、运动距离与卡路里消耗",
      "Bluetooth 5.3 蓝牙高清通话 ＋ LINE/邮件/SNS消息通知 ＋ 语音助手 ＋ IP68 防水防尘 ＋ 多彩表盘着せ替え",
    ],
  },
  fos10: {
    id: "fos10",
    brand: "FOSMET",
    model: "FOS10",
    name: "FOSMET FOS10",
    japaneseType: "超薄型・軽量ポータブルスマートウォッチ",
    shortDesc: "10.66mm極薄・14.9g超軽量 ✕ 100+文字盤DIY ✕ 女性の健康＆24hバイタル ✕ 100+運動モード ✕ IP68防水 ✕ ポータブル快適装着",
    fixedTags: "#FOSMET #FOS10 #女性の健康 #スマートウォッチ #ポータブル",
    badge: "便携轻薄智能手表",
    accentColor: "#FB7185",
    tiktokFormula: "手首疲れ/体調痛点反转 + 10.66mm極薄14.9g/100+文字盤DIY実機展示 + 女性健康/睡眠深度/100+運動直給",
    defaultLanguage: "ja",
    supportedLanguages: ["ja"],
    specs: [
      { label: "机身厚度与重量", value: "机身厚度仅 10.66mm、重量约 14.9g，极致轻盈舒适，适合全天候无感佩戴" },
      { label: "个性化表盘DIY", value: "支持 100+ 款精美表盘自由选择，支持通过手机 DIY 自定义表盘、照片和字体颜色" },
      { label: "女性与健康监测", value: "女性健康管理、24小时心率监测、SpO₂ 血氧饱和度监测、呼吸训练" },
      { label: "科学睡眠监测", value: "精准记录睡眠时间、睡眠深度及睡眠周期，App 同步查看详尽健康趋势" },
      { label: "运动管理", value: "支持 100+ 种运动模式，精准记录运动状态、步数、运动距离与消耗卡路里" },
      { label: "智能通信与通知", value: "Bluetooth 5.3 稳定低功耗连接，支持 LINE、Facebook、SMS 等即时来电与消息通知" },
      { label: "系统兼容与防护", value: "IP68 专业级防尘防水，全面兼容 Android 8.0+ / iOS 10.0+" },
      { label: "固定标签", value: "#FOSMET #FOS10 #女性の健康 #スマートウォッチ #ポータブル" },
    ],
    highlights: [
      "10.66mm 极薄机身 ＋ 约 14.9g 羽量化设计：轻盈贴合手腕，全天候与睡眠佩戴零负担",
      "100+ 款个性化表盘 ＋ 手机 DIY 照片/字体定制：推活、宠物、穿搭随意搭配专属风格",
      "24h 心率/血氧/睡眠周期监测 ＋ 呼吸训练 ＋ 100+ 运动模式 ＋ IP68 防水 ＋ Bluetooth 5.3 通知",
    ],
  },
  i228: {
    id: "i228",
    brand: "FOSMET",
    model: "I228",
    name: "FOSMET I228",
    japaneseType: "便携式女性时尚智能手表 / Reloj Inteligente (ES) / Damen-Smartwatch (DE)",
    shortDesc: "1.27\" 390×390 HD触控屏 ✕ 98%高屏占比 ✕ 女性生理周期管理 ✕ 24/7全天候健康 ✕ 120+运动模式 ✕ 蓝牙5.3高清通话 ✕ 米兰尼斯+硅胶双表带",
    fixedTags: "#FOSMET #I228 #Salud de la mujer #Atuendo #reloj inteligente",
    defaultLanguage: "es",
    supportedLanguages: ["es", "de", "fr", "it"],
    badge: "女性时尚智能手表",
    accentColor: "#F43F5E",
    tiktokFormula: "痛点反转/告别笨重表 + 1.27\" 390×390 HD 98%屏/米兰尼斯硅胶双表带实机展示 + 女性经期孕期/120+运动/BT5.3通话直给",
    specs: [
      { label: "屏幕与显示", value: "1.27英寸高清触控屏、390×390分辨率、约98%屏占比，高硬度防指纹涂层玻璃" },
      { label: "外观与双表带", value: "轻盈时尚女性专属设计，标配米兰尼斯金属表带 + 亲肤硅胶表带两种可更换表带，百搭穿搭" },
      { label: "女性健康管理", value: "支持女性生理周期管理（经期、排卵期、安全期、经期关怀提醒、孕期记录功能）" },
      { label: "24/7全天候健康", value: "全天候心率连续监测、SpO₂血氧饱和度监测、科学睡眠分析（深睡、浅睡、清醒时间）" },
      { label: "120+运动模式", value: "支持 120+ 种运动模式，精准记录步数、距离、卡路里消耗" },
      { label: "蓝牙5.3高清通话", value: "Bluetooth 5.3 稳定通话，腕上直接接打电话、100个联系人存储、拨号键盘、语音助手" },
      { label: "日常实用生态", value: "天气预报、音乐播放控制、闹钟、秒表、手机拍照遥控、查找手机、IP68防水" },
      { label: "固定标签(西语)", value: "#FOSMET #I228 #Salud de la mujer #Atuendo #reloj inteligente" },
      { label: "固定标签(德语)", value: "#FOSMET #I228 #Frauengesundheit #Outfit #Smartwatch" },
      { label: "固定标签(法语)", value: "#FOSMET #I228 #santefemme #tenue #montreconnectee" },
      { label: "固定标签(意语)", value: "#FOSMET #I228 #salutedonna #outfit #smartwatch" },
    ],
    highlights: [
      "1.27\" 390×390 高清触控屏 (98%屏占比) + 米兰尼斯与硅胶双表带随心切换，百搭任何优雅或运动 OOTD",
      "女性生理周期智能预测（经期、排卵期、孕期记录） + 24/7 全天候心率/血氧/深度睡眠健康守护",
      "Bluetooth 5.3 腕上高清双向通话 + 120+ 种专业运动模式 + 语音助手 + IP68 级防尘防水",
    ],
  },
  v18pro: {
    id: "v18pro",
    brand: "DyMona",
    model: "V18 PRO",
    name: "DyMona V18 PRO",
    japaneseType: "高性能无线吸尘器 / Aspiradora (ES) / Akku-Staubsauger (DE) / Aspirateur sans fil (FR)",
    shortDesc: "650W电机・50 kPa超强吸力・65cm折叠金属臂・0cm贴边免弯腰・7重过滤99.99%微尘・绿光显尘2.0・1.4kg羽量",
    fixedTags: "#DyMona #V18PRO #aspiradora #limpiezahogar #tiktokshop #hogarlimpio",
    defaultLanguage: "es",
    supportedLanguages: ["es", "de", "fr"],
    badge: "折叠绿光吸尘器",
    accentColor: "#10B981",
    tiktokFormula: "弯腰/微尘痛点反转 + 65cm折叠臂/绿光显尘2.0硬核实测 + 50kPa吸力/7合1全场景清洁直给",
    specs: [
      { label: "电机与真空吸力", value: "650W 强劲无刷电机 ✕ 50 kPa 超强真空飓风吸力" },
      { label: "免弯腰折叠臂", value: "65cm 可一键折叠金属臂，轻松伸入床底、沙发底，0cm 贴边清洁" },
      { label: "绿光显尘技术 2.0", value: "300cm 超广照射范围 ✕ 135° 超大广角，隐秘微尘无所遁形" },
      { label: "高效过滤系统", value: "7 重高效过滤系统，99.99% 拦截小至 0.3 微米微尘，杜绝二次污染" },
      { label: "机身重量与静音", value: "仅 1.4 kg 羽量化超轻机身，60 dB 超低音静音运行不扰宠" },
      { label: "电池与续航", value: "节能模式 50 分钟 / 标准模式 30 分钟 / 强力模式 20 分钟" },
      { label: "屏幕与交互", value: "智能高清 LED 数字大屏，电量与工作模式实时显示" },
      { label: "收纳与多功能", value: "90° 自立展示停放 + 壁挂充电收纳 + 7 合 1 多场景多刷头切换" },
      { label: "固定标签(西/德/法)", value: "ES: #DyMona #V18PRO #aspiradora #limpiezahogar | DE: #DyMona #V18PRO #staubsauger #putztipps | FR: #DyMona #V18PRO #aspirateur #menage #astucemenage #tiktokshop" },
    ],
    highlights: [
      "650W 电机 + 50 kPa 飓风吸力 + 65cm 折叠金属臂免弯腰 0cm 贴边深度清洁",
      "绿光显尘 2.0 (300cm/135°超广角) + 7 重高效过滤 99.99% 拦截微尘 + 智能 LED 数字大屏",
      "仅 1.4 kg 超轻机身 + 60 dB 低音运行 + 50 分钟长续航 + 90° 自立与壁挂充电 7 合 1 全场景",
    ],
  },
  v17max: {
    id: "v17max",
    brand: "DyMona",
    model: "V17 MAX",
    name: "DyMona V17 MAX",
    japaneseType: "旗舰级大户型无线吸尘器 / Akku-Staubsauger für Großräume (DE) / Aspiradora Casas Grandes (ES)",
    shortDesc: "专为大户型复式楼打造・650W电机・58 kPa极限怪兽吸力・双电池150min续航・25.5cm防缠绕V刷・HEPA H14・2L超大尘桶",
    fixedTags: "#DyMona #V17MAX #staubsauger #putztipps #haushaltshelfer #tiktokshop",
    defaultLanguage: "de",
    supportedLanguages: ["de", "es"],
    badge: "大户型旗舰吸尘器",
    accentColor: "#F59E0B",
    tiktokFormula: "大户型续航/倒垃圾痛点反转 + 58kPa极限吸力/25.5cm防缠绕V刷实测 + 150min双电/2L尘桶/HEPA H14直给",
    specs: [
      { label: "适用场景与面积", value: "专为大户型与复式楼家庭打造，轻松覆盖高达 500㎡ 大空间" },
      { label: "电机与极限吸力", value: "650W 强劲无刷电机 ✕ 58 kPa 极限怪兽级真空吸力" },
      { label: "双电池与超长续航", value: "双电池配置提供高达 150 分钟超长续航，支持 4 小时快速充电" },
      { label: "防缠绕地刷", value: "25.5cm 加宽 V 型防缠绕地刷，毛发顺畅吸入不缠绕" },
      { label: "医疗级空气过滤", value: "HEPA H14 级过滤系统，99.99% 高效拦截小至 0.3 微米微尘" },
      { label: "超大集尘容量", value: "2L 超大集尘桶，支持 3 个月免倒垃圾，一键单手倾倒不脏手" },
      { label: "充电与收纳停放", value: "支持 3 种灵活充电方式 + 90° 自立展示停放 + 标配二合一吸头/长缝隙吸头/伸缩管" },
      { label: "智能屏幕显示", value: "清晰 LED 智能大屏，实时掌握电量与运转状态" },
      { label: "固定标签(德语/西语)", value: "DE: #DyMona #V17MAX #staubsauger #putztipps | ES: #DyMona #V17MAX #aspiradora #hogargrande" },
    ],
    highlights: [
      "专为 500㎡ 大户型复式楼设计 + 650W 电机与 58 kPa 极限怪兽吸力",
      "双电池配置长达 150 分钟不间断续航 + 25.5cm 加宽 V 型防缠绕地刷",
      "HEPA H14 医疗级 99.99% 过滤 + 2L 超大集尘桶 (3个月免倒) + 90° 自立与 3 种快充模式",
    ],
  },
  t40: {
    id: "t40",
    brand: "FOSMET",
    model: "T40",
    name: "FOSMET T40",
    japaneseType: "4Gスマートキッズウォッチ / Reloj Inteligente para Niños (ES) / 4G Kinder-Smartwatch (DE)",
    shortDesc: "专为儿童打造的安全智能手表・4G双向高清视频・GPS+LBS+WiFi多重定位・SOS一键呼救・课堂模式专注学业・爱的奖励习惯养成・IP68级防水",
    fixedTags: "#FOSMET #T40 #españa #Niños #relojinteligente",
    defaultLanguage: "es",
    supportedLanguages: ["es", "de", "fr", "it"],
    badge: "4G儿童安全手表",
    accentColor: "#06B6D4",
    tiktokFormula: "失联/安全痛点反转 + 4G双向视频通话/实时GPS轨迹硬核实机 + 课堂专注/爱的奖励/IP68直给",
    specs: [
      { label: "产品定位与核心价值", value: "专为儿童打造的安全智能手表，集安全定位＋实时视频通话＋学习专注管理＋健康运动记录于一体" },
      { label: "4G通信与双向聊天", value: "支持 4G 双向高清视频聊天、语音聊天与 4G 通话，家长与孩子沟通零距离" },
      { label: "联系人与SOS紧急守护", value: "支持设置联系人白名单列表与 SOS 紧急联系人，遇险长按一键呼叫，随时随地保持高效沟通和安全守护" },
      { label: "多重精准定位", value: "搭载 GPS + LBS + WiFi 多重定位，让家长在手机端实时掌握孩子的位置动态与安全足迹" },
      { label: "课堂免打扰专注模式", value: "配备课堂模式（支持关闭通信访问与互联网），上课期间杜绝打扰，帮助孩子专注学业" },
      { label: "爱的奖励习惯养成", value: "拥有「爱的奖励」积分激励功能，可用于记录完成作业、完成家务等日常表现，正面引导好习惯" },
      { label: "拍照与精彩瞬间记录", value: "支持机身高保真拍照功能，记录童年快乐时光与周围精彩风景" },
      { label: "健康运动与作息管理", value: "支持计步器与科学睡眠监测，从小帮助孩子养成规律作息与健康生活习惯" },
      { label: "IP68级专业防尘防水", value: "具备 IP68 级专业防水能力，无惧日常洗手、户外玩耍泼溅与下雨天气" },
      { label: "固定标签(四语)", value: "ES: #FOSMET #T40 #españa #Niños #relojinteligente | DE: #FOSMET #T40 #Kinder #Smartwatch #Kindersicherheit | FR: #FOSMET #T40 #enfants #montreconnectee #securiteenfant | IT: #FOSMET #T40 #bambini #smartwatch #sicurezzabambini" },
    ],
    highlights: [
      "4G 双向高清视频通话与语音聊天 + 联系人白名单与一键 SOS 紧急联系人安全守护",
      "GPS + LBS + WiFi 多重精准定位实时掌握动态 + 课堂免打扰模式（上课关闭网络防分心）",
      "独家「爱的奖励」记录作业与家务 + IP68 级专业深度防水 + 高清拍照与计步睡眠健康监测",
    ],
  },
  r21: {
    id: "r21",
    brand: "FOSMET",
    model: "R21",
    name: "FOSMET R21",
    japaneseType: "Ultra-Thin Smart Ring / 超轻薄智能戒指",
    shortDesc: "超轻薄无感智能戒指・24/7全天候佩戴（健身/游泳/睡眠/日常穿搭）・终身100%免费专属App零月费・心率/血氧/睡眠/压力/体温/生理排卵周期・完全防水精美首饰级机身 + 5天+续航",
    fixedTags: R21_ENGLISH_TAGS,
    defaultLanguage: "en",
    supportedLanguages: ["en"],
    badge: "零月费智能戒指",
    accentColor: "#F43F5E",
    tiktokFormula: "笨重手表/高额月费痛点反转 + 24/7无感首饰级戒指实机展示 + 心率/血氧/睡眠/体温/排卵周期零月费直给",
    specs: [
      { label: "产品定位与受众", value: "专为厌倦笨重智能手表、反感高昂订阅费用的健身爱好者、极简主义者与深度健康管理女性打造的超轻薄智能戒指" },
      { label: "核心收费模式", value: "终身 100% 免费专属 App（Zero Monthly Subscription / 零月费），所有深度健康数据永久免费解锁" },
      { label: "全天候佩戴场景", value: "24小时无感佩戴：健身房挥汗、水中游泳、夜间沉浸式睡眠与日常通勤穿搭优雅百搭" },
      { label: "多维健康解码", value: "实时精准追踪并解码心率 (Heart Rate)、血氧 (SpO₂)、睡眠阶段 (Sleep Stages)、压力水平与体温趋势" },
      { label: "女性生理管理", value: "精准追踪并预测女性生理周期与排卵周期 (Physiological & Ovulation Cycle)" },
      { label: "工艺防水与续航", value: "完全防水的精美首饰级机身 (Waterproof Jewelry-Grade Chassis) ＆ 长达 5 天以上强劲续航" },
      { label: "固定标签 (美式英语)", value: "#FOSMET #R21 #Smart Ring #Health Management #Smart Wearables" },
    ],
    highlights: [
      "终身 100% 免费专属 App 零月费：告别动辄高昂的海外智能戒指按月订阅费，高性价比接管身体数据",
      "超轻薄首饰级机身 24/7 无感佩戴：健身房、游泳、夜间深度睡眠与日常通勤穿搭全场景零存在感适配",
      "全方位精准生命体征解码：实时追踪心率、血氧、睡眠阶段、压力、体温与女性生理排卵周期 + 5天以上强劲续航",
    ],
  },
  e82: {
    id: "e82",
    brand: "FOSMET",
    model: "E82",
    name: "FOSMET E82",
    japaneseType: "3-in-1 Smart Camera Headphones / 头戴式智能摄像耳机",
    shortDesc: "高端头戴耳机×便携防抖相机×随身AI三合一・极简高颜值与云朵亲肤耳套全天零压迫・40mm大动圈影院低音＋双麦降噪・隐藏800万像素防抖POV摄像头・内置AI语音助手＋拍照即时识物＋160+语言实时翻译",
    fixedTags: E82_ENGLISH_TAGS,
    defaultLanguage: "en",
    supportedLanguages: ["en"],
    badge: "AI摄像蓝牙耳机",
    accentColor: "#8B5CF6",
    tiktokFormula: "三合一均衡混排（隐藏8MP防抖POV免手持拍Vlog ✕ 160+语言AI同传/拍照识物 ✕ 40mm影院低音与云朵耳套时尚穿搭）",
    specs: [
      { label: "三合一产品形态", value: "集高端无线头戴式耳机、隐藏式便携高清相机与随身 AI 助手于一体" },
      { label: "外观设计与佩戴", value: "极简高颜值外观设计 + 云朵般轻柔亲肤耳套，兼顾 OOTD 时尚穿搭与全天无压迫舒适佩戴" },
      { label: "音质与通话降噪", value: "无线蓝牙连接 / 40毫米大动圈单元（深沉低音与影院级沉浸声场） / 双麦克风降噪清晰免提通话" },
      { label: "隐藏式高清摄像", value: "机身巧妙隐藏支持视频防抖的 800 万像素（8MP）高清摄像头，无需手持手机随时拍照或录制平稳流畅第一人称视角（POV）Vlog" },
      { label: "随身 AI 智能体", value: "内置 AI 语音助手，支持拍照即时识物以及超过 160 种语言的实时翻译" },
      { label: "全场景无缝覆盖", value: "日常通勤、骑行、散步、健身、户外记录及跨境旅行等多场景全天候适配" },
      { label: "固定标签 (美式英语)", value: "#FOSMET #E82 #Headphones #camera #earphone" },
    ],
    highlights: [
      "隐藏式 800 万像素防抖 POV 摄像头：无需手持手机，骑行、散步、健身与户外随时拍出平稳流畅第一视角 Vlog",
      "内置随身 AI 语音助手：支持拍照即时识物与超过 160 种语言实时翻译，跨境旅行沟通与探索零障碍",
      "40mm 大动圈影院级深沉低音 + 双麦降噪免提通话 + 极简高颜值云朵亲肤耳套，兼顾时尚穿搭与全天舒适",
    ],
  },
  cs2pro: {
    id: "cs2pro",
    brand: "FOSMET",
    model: "CS2PRO",
    name: "FOSMET CS2PRO",
    japaneseType: "Reloj Inteligente AMOLED / 欧区四语时尚智能手表",
    shortDesc: "1.85英寸AMOLED防指纹高清屏・423+款DIY表盘・标配金属+硅胶双表带・蓝牙5.3通话与社交提醒・女性生理周期与24h心率/血氧/压力/情绪/四阶段睡眠(GloryFit App)・113+运动模式・5 ATM防水・300mAh电池",
    fixedTags: CS2PRO_SPANISH_TAGS,
    defaultLanguage: "es",
    supportedLanguages: ["es", "de", "fr", "it"],
    badge: "四语AMOLED双表带",
    accentColor: "#F59E0B",
    tiktokFormula: "高颜值OOTD双表带穿搭吸睛 + 1.85\" AMOLED防指纹高清屏与423+表盘实拍 + 女性周期/情绪/四阶段睡眠/5 ATM硬核直给",
    specs: [
      { label: "高清屏幕与涂层", value: "1.85 英寸 AMOLED 高清屏（防指纹涂层），阳光下细腻通透、不留指纹印" },
      { label: "海量表盘 DIY", value: "423+ 款精选表盘随心切换，支持照片自定义 DIY 个性表盘" },
      { label: "双表带时尚标配", value: "盒内标配金属表带 + 亲肤硅胶表带双表带，优雅通勤与运动健身一秒切换" },
      { label: "蓝牙通话与消息", value: "蓝牙 5.3 稳定高清通话与社交消息实时提醒，抬腕不错过重要来电与信息" },
      { label: "女性与全天健康", value: "女性生理周期预测，24 小时心率 / 血氧 / 压力 / 情绪监测" },
      { label: "科学睡眠分析", value: "四阶段睡眠分析（搭配 GloryFit App 深度解读睡眠结构）" },
      { label: "运动防水与续航", value: "113+ 运动模式 / 5 ATM 级专业防水 / 300mAh 电池 / 兼容 Android 4.4+ 及 iOS 9.0+" },
      { label: "固定标签 (西/德/法/意)", value: "ES: #FOSMET #CS2PRO #reloj inteligente #ropa inteligente #Atuendo | DE/FR/IT 四语自动本土化切换" },
    ],
    highlights: [
      "1.85 英寸 AMOLED 防指纹高清屏 + 423+ 款可 DIY 表盘 + 标配金属＆硅胶双表带，轻奢百搭欧区 OOTD",
      "女性生理周期预测 + 24 小时心率/血氧/压力/情绪监测 + 四阶段睡眠分析（GloryFit App），全天候懂你的健康与心情",
      "蓝牙 5.3 通话与社交消息提醒 + 113+ 运动模式 + 5 ATM 级专业防水 + 300mAh 电池，兼容 Android 4.4+ 与 iOS 9.0+",
    ],
  },
  s01: {
    id: "s01",
    brand: "FOSMET",
    model: "S01",
    name: "FOSMET S01",
    japaneseType: "AI Sleep Eye Mask / 智能助眠监测眼罩",
    shortDesc: "黑色智能睡眠眼罩（AI Sleep Eye Mask）・内置白噪音助眠 + 蓝牙连手机听音乐与有声书・内侧眉心心率指示灯与睡眠监测传感器（扫码下载App搜“S01”查看睡眠数据与分析报告）・柔软透气亲肤材质＋可调节松紧绑带・正面三枚实体按键支持躺卧盲操・通过FC(FCC)/CE/RoHS认证",
    fixedTags: S01_ENGLISH_TAGS,
    defaultLanguage: "en",
    supportedLanguages: ["en"],
    badge: "AI助眠睡眠眼罩",
    accentColor: "#6366F1",
    tiktokFormula: "全场景均衡混排（内置白噪音/蓝牙听音助眠 ✕ 眉心心率睡眠传感器与App分析报告 ✕ 亲肤透气可调绑带 ✕ 正面三键躺卧盲操）",
    specs: [
      { label: "产品定位与外观", value: "黑色轻量化一体化智能睡眠眼罩（AI Sleep Eye Mask），完整覆盖睡前放松、蓝牙听音与日常睡眠追踪" },
      { label: "材质与佩戴体验", value: "柔软透气的亲肤材质 + 可调节松紧绑带，轻松适配不同头围，整晚清爽不闷热" },
      { label: "双模式助眠音频", value: "睡前直接播放内置白噪音营造放松氛围，也可通过蓝牙连接手机收听音乐与有声书" },
      { label: "无感睡眠监测", value: "眼罩内侧眉心处内置心率指示灯与睡眠监测传感器，开机连蓝牙、扫码下专属 App 搜索添加“S01”即可查看睡眠监测数据与分析报告" },
      { label: "正面三键躺卧盲操", value: "正面配备工作指示灯、充电口及三枚实体按键——电源键：关机长按3秒开机，开机短按播放/暂停、长按5秒关机、长按10秒重置重启；音量-/+键：开机短按调音量，音乐模式长按3秒切换上/下一曲" },
      { label: "权威认证与产地", value: "通过 FC（FCC）、CE、RoHS 等认证（中国制造）" },
      { label: "固定标签 (美式英语)", value: "#FOSMET #S01 #Smart Eye Mask #Healthy Living #Sleep" },
    ],
    highlights: [
      "内置白噪音 + 蓝牙音乐/有声书双模式助眠：躺卧不硌耳，轻松营造沉浸式睡前放松氛围",
      "内侧眉心心率指示灯与睡眠监测传感器：开机蓝牙搜“S01”连接专属 App，随时查看睡眠数据与分析报告",
      "柔软透气亲肤材质 + 可调节松紧绑带 + 正面三枚实体按键躺卧盲操，通过 FCC/CE/RoHS 认证安心整晚佩戴",
    ],
  },
  hm10: {
    id: "hm10",
    brand: "FOSMET",
    model: "HM10",
    name: "FOSMET HM10",
    japaneseType: "本格デュアルGPS・オフライン地図アウトドアウォッチ",
    shortDesc: "日区男士硬核户外智能手表（代号X2Pro）・锖色/银灰金属表圈49.5mm/76g三实体键(SOS)・1.43\" 466×466 AMOLED・ATS3085S+2Gb・L1+L5双频独立GPS/离线区域地图/GPX轨迹导航/气压高度计/电子罗盘・100+运动(VO2max/训练负荷/恢复时间)・活体心率+红光/红外血氧・500mAh最长12天+5ATM游泳防水・本地音乐直连蓝牙耳机+GloryFitPro 28语",
    fixedTags: HM10_JAPANESE_TAGS,
    defaultLanguage: "ja",
    supportedLanguages: ["ja"],
    badge: "L1+L5离线地图表",
    accentColor: "#94A3B8",
    tiktokFormula: "全能户外均衡混排 × 硬核实测神性价比风（L1+L5双频离线地图GPX ✕ 500mAh 12天与5ATM游泳防水 ✕ 100+运动VO2max与活体心率红光血氧 ✕ 1.43\" AMOLED与本地音乐直连耳机）",
    specs: [
      { label: "外观尺寸与配件", value: "锖色/银灰色金属质感表圈 + 复合机身，表径 49.5mm / 厚 13.7mm（不含心率凸起）/ 净重 76g（毛重 198.5g，包装 165×95×33mm）；22mm 宽/总长 270.5mm 硅胶表带；含腕表、2PIN 磁吸充电线、多语言说明书" },
      { label: "三实体按键布局", value: "右上键：开关机/亮屏/返回表盘/长按触发 SOS；右下键：自定义短按 + 长按计时器；左下键：短按运动列表 + 长按秒表" },
      { label: "AMOLED 屏与表盘", value: "1.43 英寸 AMOLED 高清圆屏（466×466），支持抬手亮屏、亮度/时长调节、息屏时钟与覆盖息屏；内置 10 款表盘 + APP 推送与自定义" },
      { label: "平台与双频独立导航", value: "ATS3085S 主控 + 2Gb 内存 + BLE5.3/BT5.0；芯宇物 L1+L5 双频独立 GPS（CC0258B），支持离线区域地图、GPX 轨迹导入导航、星历更新；歌尔 SPL07-003 气压高度计 + 美新 MMC5603NJ 地磁电子罗盘" },
      { label: "运动与专业训练算法", value: "LSM6DS0W 六轴传感器 + 赛维 P08 运动算法；100+ 运动模式（登山/越野/跑步/马拉松/骑行/游泳/高尔夫等）及自动识别；输出 VO2max、有氧/无氧训练效果、训练负荷、恢复时间与个人化心率区间" },
      { label: "24h 活体健康监测", value: "维客昕源 VC9213A+VP60A5+2*LED 活体心率与红光/红外光血氧传感器；支持 24h 心率趋势、血氧、睡眠分期（深睡/浅睡/清醒次数）、压力、呼吸训练、女性健康与活跃指标" },
      { label: "续航与 5ATM 防水", value: "500mAh 聚合物锂电池，2PIN 磁吸充电，官方标称典型续航最长可达 12 天；5ATM 防水等级（支持日常防水及游泳，不可用于热水澡、桑拿或潜水）" },
      { label: "生态与全能实用功能", value: "兼容 iOS 9.0+ / Android 9.0+，配套 GloryFitPro（手表 28 语 / APP 16 语）；1507 防水喇叭 + 敏芯硅唛，支持蓝牙通话、LINE/微信/短信/Instagram 提醒、本地音乐直连蓝牙耳机、录音、语音助手、SOS、离腕锁屏密码及天气/世界时钟/计算器等" },
      { label: "固定标签 (日语)", value: "#FOSMET #HM10 #スマートウォッチ #アウトドア用品 #アウトドアスポーツ" },
    ],
    highlights: [
      "L1+L5 双频独立 GPS + 离线区域地图 + GPX 轨迹导入 + 气压高度计 + 地磁电子罗盘，无信号深山也能精准导航",
      "500mAh 最长 12 天续航 + 5ATM 日常/游泳防水 + 49.5mm 锖色金属表圈与三实体按键（含长按 SOS 呼叫）",
      "1.43\" 466×466 AMOLED + 100+ 运动（VO2max/训练负荷）+ 活体心率/红光血氧 + 本地音乐直连耳机与蓝牙通话/LINE 提醒",
    ],
  },
};

// Highly varied Japanese TikTok formula patterns for FOSMET REC10
interface HookTemplate {
  pattern: (brand: string, model: string, keyword?: string) => string;
  patternZh: (brand: string, model: string, keyword?: string) => string;
  category: AngleCategory;
  angleLabel: string;
  targetAudience: string;
}

export const HOOK_TEMPLATES: HookTemplate[] = [
  // 1. 反常识痛点型 (Pain point / Counter-intuitive)
  {
    pattern: (b, m) => `まだ手書きでメモ取ってるの？${b} ${m}で会議の常識が変わる`,
    patternZh: (b, m) => `还在手写做会议笔记？有了 ${b} ${m} 彻底颠覆你的开会常识`,
    category: "pain_point",
    angleLabel: "反常識・脱手書き",
    targetAudience: "新社会人・メモ魔",
  },
  {
    pattern: (b, m) => `ノート取る人ほど仕事が遅い？${b} ${m}が暴く驚きの事実`,
    patternZh: (b, m) => `越是拼命记笔记的人工作越慢？${b} ${m} 揭开职场效率惊人真相`,
    category: "pain_point",
    angleLabel: "反常識・仕事術",
    targetAudience: "ビジネスマン",
  },
  {
    pattern: (b, m) => `会議の議事録係、今すぐ辞めて！${b} ${m}があれば一瞬で終了`,
    patternZh: (b, m) => `别再苦哈哈当会议记录员了！有了 ${b} ${m} 一瞬间就能全自动搞定`,
    category: "pain_point",
    angleLabel: "議事録解放",
    targetAudience: "若手社員・書記担当",
  },
  {
    pattern: (b, m) => `【絶望】商談メモ取れなくて怒られた人に教えたい${b} ${m}`,
    patternZh: (b, m) => `【绝望】想告诉因没记全商务会谈笔记挨批评的人：你需要 ${b} ${m}`,
    category: "pain_point",
    angleLabel: "商談トラブル解決",
    targetAudience: "営業職・コンサル",
  },
  {
    pattern: (b, m) => `大事な面談で聞き逃しゼロに！${b} ${m}を持参したら人生変わった`,
    patternZh: (b, m) => `重要面谈绝不错漏任何一句话！带上 ${b} ${m} 后工作体验彻底改变`,
    category: "pain_point",
    angleLabel: "聞き逃し防止",
    targetAudience: "就活生・人事・面接官",
  },
  {
    pattern: (b, m) => `手動でメモ取る時代は終了！${b} ${m}で残業とおさらばする裏ワザ`,
    patternZh: (b, m) => `纯手动记笔记的时代已经终结！用 ${b} ${m} 彻底告别加班的私藏技巧`,
    category: "pain_point",
    angleLabel: "残業脱出",
    targetAudience: "残業が多い人",
  },
  {
    pattern: (b, m) => `【後悔】もっと早く買えばよかった…${b} ${m}がチートすぎる件`,
    patternZh: (b, m) => `【后悔】后悔没早点入手… ${b} ${m} 的效率提升简直如同开挂`,
    category: "pain_point",
    angleLabel: "後悔フック",
    targetAudience: "全社会人",
  },
  {
    pattern: (b, m) => `「要点なんだっけ？」を完全撲滅！${b} ${m}が救う毎日の会議`,
    patternZh: (b, m) => `彻底告别“刚才会议要点是啥”的尴尬！${b} ${m} 拯救你每天的会议`,
    category: "pain_point",
    angleLabel: "物忘れ防止",
    targetAudience: "多忙なリーダー層",
  },
  {
    pattern: (b, m) => `上司の早口な指示についていけない？${b} ${m}で一発解決`,
    patternZh: (b, m) => `领导语速太快指令记不全？${b} ${m} 一键帮你精准捕捉解决`,
    category: "pain_point",
    angleLabel: "指示聞き漏らし対策",
    targetAudience: "新人・アシスタント",
  },
  {
    pattern: (b, m) => `講義のノート書きに追われて頭に入らない学生へ送る${b} ${m}`,
    patternZh: (b, m) => `送给忙于手抄笔记而顾不上听课的学生：用 ${b} ${m} 开启高效学习`,
    category: "pain_point",
    angleLabel: "学習効率化",
    targetAudience: "大学生・資格受験生",
  },

  // 2. 効率結果前置型 (Front-loaded Efficiency / Zero Overtime)
  {
    pattern: (b, m) => `1時間の会議終了と同時に議事録完成！${b} ${m}が神すぎる`,
    patternZh: (b, m) => `1小时会议结束的瞬间会议纪要同步完成！${b} ${m} 简直太神了`,
    category: "efficiency",
    angleLabel: "即時議事録化",
    targetAudience: "プロジェクトマネージャー",
  },
  {
    pattern: (b, m) => `残業がガチでゼロになった秘密兵器、${b} ${m}の爆速AI要約`,
    patternZh: (b, m) => `让加班真正清零的秘密武器：${b} ${m} 的极速 AI 智能摘要总结`,
    category: "efficiency",
    angleLabel: "定時退社",
    targetAudience: "オフィスワーカー",
  },
  {
    pattern: (b, m) => `会議終わった瞬間にマインドマップ出力できる${b} ${m}が最強`,
    patternZh: (b, m) => `开完会一秒自动生成思维导图，${b} ${m} 的生产力堪称行业天花板`,
    category: "efficiency",
    angleLabel: "マインドマップ生成",
    targetAudience: "企画職・クリエイター",
  },
  {
    pattern: (b, m) => `タイピング不要！${b} ${m}で音声から爆速ドキュメント化`,
    patternZh: (b, m) => `完全无需打字！用 ${b} ${m} 将现场语音极速转化为排版文档`,
    category: "efficiency",
    angleLabel: "音声文字起こし",
    targetAudience: "ライター・取材記者",
  },
  {
    pattern: (b, m) => `定時退社を叶えるデスクの相棒！${b} ${m}の効率化がエグい`,
    patternZh: (b, m) => `助你准点下班的桌面最佳拍档！${b} ${m} 的效率提升令人震撼`,
    category: "efficiency",
    angleLabel: "デスク効率化",
    targetAudience: "全社員",
  },
  {
    pattern: (b, m) => `商談まとめが3秒で終わる！${b} ${m}のAI要約スピードに驚愕`,
    patternZh: (b, m) => `商务谈判纪要3秒搞定！${b} ${m} 的 AI 总结速度让人惊叹`,
    category: "efficiency",
    angleLabel: "3秒まとめ",
    targetAudience: "トップセールス",
  },
  {
    pattern: (b, m) => `【時短革命】2時間の長丁場インタビューも${b} ${m}で即テキスト化`,
    patternZh: (b, m) => `【省时革命】长达2小时的漫长采访，用 ${b} ${m} 也能瞬间精准转写成稿`,
    category: "efficiency",
    angleLabel: "インタビュー効率化",
    targetAudience: "メディア関係者・広報",
  },
  {
    pattern: (b, m) => `マラソン会議を瞬時に3行まとめにする${b} ${m}の神業`,
    patternZh: (b, m) => `把冗长冗杂的马拉松会议瞬间凝炼成3行核心要点：${b} ${m} 的神级能力`,
    category: "efficiency",
    angleLabel: "3行要約",
    targetAudience: "経営幹部・リーダー",
  },
  {
    pattern: (b, m) => `仕事効率が10倍に跳ね上がる！${b} ${m}を導入した結果がヤバい`,
    patternZh: (b, m) => `工作效率直接飙升10倍！引入 ${b} ${m} 后的办公改变太惊人`,
    category: "efficiency",
    angleLabel: "10倍効率",
    targetAudience: "効率化マニア",
  },
  {
    pattern: (b, m) => `ブレスト会議の散らかったアイデアを${b} ${m}で一発整理！`,
    patternZh: (b, m) => `头脑风暴会上散落零碎的灵感，用 ${b} ${m} 一键整理成清晰结构！`,
    category: "efficiency",
    angleLabel: "アイデア整理",
    targetAudience: "マーケター・デザイナー",
  },

  // 3. 名刺サイズ・ハードウェア型 (Business card form factor / Hardware showcase)
  {
    pattern: (b, m) => `名刺入れに入る極薄AI！${b} ${m}がデスクで大活躍する理由`,
    patternZh: (b, m) => `能轻松装入名片夹的超薄 AI 录音卡！揭秘 ${b} ${m} 席卷办公桌的原因`,
    category: "gadget",
    angleLabel: "極薄名刺サイズ",
    targetAudience: "ガジェット好き",
  },
  {
    pattern: (b, m) => `スマホの裏にペタッと磁吸！${b} ${m}の携帯性が便利すぎる`,
    patternZh: (b, m) => `啪嗒一声磁吸在手机背面！${b} ${m} 的随身便携性简直太方便了`,
    category: "gadget",
    angleLabel: "MagSafe磁気吸着",
    targetAudience: "スマホヘビーユーザー",
  },
  {
    pattern: (b, m) => `堂々と机に置ける名刺サイズ！${b} ${m}の圧倒的ミニマル感`,
    patternZh: (b, m) => `光明正大平放办公桌上的名片级设计！${b} ${m} 拥有纯粹极致的极简质感`,
    category: "gadget",
    angleLabel: "ミニマル卓上デザイン",
    targetAudience: "デスク環境こだわり派",
  },
  {
    pattern: (b, m) => `薄さ極限のアルミボディ！${b} ${m}の高級感が半端ない`,
    patternZh: (b, m) => `极致轻薄的航空铝合金机身！${b} ${m} 的精致高级质感扑面而来`,
    category: "gadget",
    angleLabel: "アルミ合金ボディ",
    targetAudience: "デザイン重視層",
  },
  {
    pattern: (b, m) => `ワンタッチ即録音！${b} ${m}のシンプル操作が心地よすぎる`,
    patternZh: (b, m) => `一键盲操即刻开启录音！${b} ${m} 极简纯粹的操作逻辑无比舒心`,
    category: "gadget",
    angleLabel: "ワンタッチ録音",
    targetAudience: "シニア・機械苦手な人",
  },
  {
    pattern: (b, m) => `財布や手帳にスッと収まる！${b} ${m}の薄さにみんな二度見`,
    patternZh: (b, m) => `轻巧滑入钱包和随身手账！${b} ${m} 的纤薄程度让人忍不住多看几眼`,
    category: "gadget",
    angleLabel: "超薄型携帯性",
    targetAudience: "ミニマリスト",
  },
  {
    pattern: (b, m) => `【実機レビュー】名刺とほぼ同サイズの${b} ${m}を1週間使ってみた`,
    patternZh: (b, m) => `【实机测评】与名片大小几乎完全一致的 ${b} ${m} 深度体验一周报告`,
    category: "gadget",
    angleLabel: "実機検証",
    targetAudience: "購入検討者",
  },
  {
    pattern: (b, m) => `スマホと一体化する快感！${b} ${m}のマグネット磁吸が革命的`,
    patternZh: (b, m) => `与手机融为一体的无感佩戴快感！${b} ${m} 的强力磁吸设计极具革新`,
    category: "gadget",
    angleLabel: "スマホ一体化",
    targetAudience: "外回り営業",
  },
  {
    pattern: (b, m) => `OLED画面付きで状態一目瞭然！${b} ${m}の洗練されたUI`,
    patternZh: (b, m) => `配备清晰状态屏指示一目了然！${b} ${m} 洗练优雅的硬件人机交互`,
    category: "gadget",
    angleLabel: "ディスプレイ搭載",
    targetAudience: "テック好き",
  },

  // 4. ChatGPT×Gemini AI機能型 (Dual AI Power & Mind Map)
  {
    pattern: (b, m) => `ChatGPTとGemini両方使える${b} ${m}が最強AIレコーダーだった`,
    patternZh: (b, m) => `同时接入 ChatGPT 与 Gemini 双大模型的 ${b} ${m}，堪称最强 AI 录音卡`,
    category: "ai_power",
    angleLabel: "双AIモデル連携",
    targetAudience: "AIツール活用派",
  },
  {
    pattern: (b, m) => `録音するだけでChatGPTが議事録に要約！${b} ${m}の近未来感`,
    patternZh: (b, m) => `只需录下声音，ChatGPT 就会自动提炼会议纪要！${b} ${m} 带来满满未来感`,
    category: "ai_power",
    angleLabel: "ChatGPT自動要約",
    targetAudience: "ChatGPTユーザー",
  },
  {
    pattern: (b, m) => `音声からマインドマップを自動生成する${b} ${m}のAI力が異次元`,
    patternZh: (b, m) => `直接从现场语音全自动生成思维导图，${b} ${m} 的 AI 实力简直降维打击`,
    category: "ai_power",
    angleLabel: "マインドマップ自動化",
    targetAudience: "思考整理したい人",
  },
  {
    pattern: (b, m) => `31種類の業界テンプレート搭載！${b} ${m}でどんな会議も完璧対応`,
    patternZh: (b, m) => `内置 31 种专业行业模板！${b} ${m} 轻松自如应对各类严苛会议场景`,
    category: "ai_power",
    angleLabel: "31種専門テンプレ",
    targetAudience: "士業・医療・営業・講師",
  },
  {
    pattern: (b, m) => `多言語リアルタイム高精度文字起こし！${b} ${m}のグローバル実力`,
    patternZh: (b, m) => `多语言实时高精度转写成文！${b} ${m} 展现极其强悍的跨国商务实力`,
    category: "ai_power",
    angleLabel: "多言語翻訳・文字起こし",
    targetAudience: "海外ビジネス・語学学習者",
  },
  {
    pattern: (b, m) => `双AI大モデルの降維打撃！${b} ${m}の文字起こし精度がレベチ`,
    patternZh: (b, m) => `双 AI 大模型协同降维打击！${b} ${m} 的转写准确度完全不是一个层级`,
    category: "ai_power",
    angleLabel: "降維打撃AI精度",
    targetAudience: "ITエンジニア・役員",
  },
  {
    pattern: (b, m) => `音声データを即Word・PDF・Markdownへ！${b} ${m}のエクスポート力`,
    patternZh: (b, m) => `录音数据瞬间导出为 Word、PDF 与思维导图！${b} ${m} 强大的全能导出能力`,
    category: "ai_power",
    angleLabel: "多形式エクスポート",
    targetAudience: "事務・総務・ドキュメント作成者",
  },
  {
    pattern: (b, m) => `雑音を消して声だけクリア抽出！${b} ${m}のAIノイズリダクション`,
    patternZh: (b, m) => `强力消除环境杂音精准提取清晰人声！${b} ${m} 的 AI 降噪黑科技`,
    category: "ai_power",
    angleLabel: "AIノイズキャンセリング",
    targetAudience: "カフェ作業派・出張族",
  },

  // 5. 暴露・裏技・社外秘型 (Secret Hack / Expose / Curiosity)
  {
    pattern: (b, m) => `【社外秘】仕事がデキる上司の机に置いてある${b} ${m}の正体`,
    patternZh: (b, m) => `【公司绝密】精明强干的上司办公桌上悄悄放着的 ${b} ${m} 真实身份大揭秘`,
    category: "secret_hack",
    angleLabel: "社外秘暴露",
    targetAudience: "部下・若手社員",
  },
  {
    pattern: (b, m) => `会議で絶対に怒られない人の秘密兵器、${b} ${m}をこっそり公開`,
    patternZh: (b, m) => `开会时从不被问责挑刺的人私藏的秘密武器：${b} ${m} 悄悄为你公开`,
    category: "secret_hack",
    angleLabel: "秘密兵器",
    targetAudience: "怒られがちな社員",
  },
  {
    pattern: (b, m) => `トップ営業マンが商談で必ずポッケに忍ばせる${b} ${m}の威力`,
    patternZh: (b, m) => `王牌销售谈判时口袋里必带的秘密装备：${b} ${m} 带来无法忽视的助力`,
    category: "secret_hack",
    angleLabel: "トップ営業の裏技",
    targetAudience: "営業マン",
  },
  {
    pattern: (b, m) => `【暴露】定時で帰るあの人が隠し持つ${b} ${m}がズルすぎる`,
    patternZh: (b, m) => `【揭秘】天天准点下班的同事随身私藏的 ${b} ${m} 简直好用到让人嫉妒`,
    category: "secret_hack",
    angleLabel: "定時退社の秘密",
    targetAudience: "同僚・後輩",
  },
  {
    pattern: (b, m) => `社内評価が爆上がりした理由…実は${b} ${m}を使ってただけ`,
    patternZh: (b, m) => `在公司绩效评价突飞猛进的秘密…其实只是因为在用 ${b} ${m}`,
    category: "secret_hack",
    angleLabel: "評価爆上げハック",
    targetAudience: "昇進を目指す社会人",
  },
  {
    pattern: (b, m) => `【裏技】1時間の商談メモが30秒で終わる${b} ${m}活用法`,
    patternZh: (b, m) => `【隐藏技巧】让1小时商务会谈笔记在30秒内整理完毕的 ${b} ${m} 实战攻略`,
    category: "secret_hack",
    angleLabel: "30秒商談術",
    targetAudience: "コンサル・士業",
  },
  {
    pattern: (b, m) => `知らなきゃ損する最新AIガジェット！${b} ${m}がヤバい`,
    patternZh: (b, m) => `不知道就亏大了的最新前沿 AI 黑科技单品！${b} ${m} 实在太强了`,
    category: "secret_hack",
    angleLabel: "知らなきゃ損",
    targetAudience: "トレンドに敏感な層",
  },

  // 6. 質問・疑問・問いかけ型 (Question & Interaction hooks)
  {
    pattern: (b, m) => `この名刺みたいな銀色の板、何かわかる？最新${b} ${m}です`,
    patternZh: (b, m) => `你能猜出这个像名片一样的银色金属板是什么吗？它就是最新的 ${b} ${m}`,
    category: "question",
    angleLabel: "モノ当てクイズ",
    targetAudience: "一般視聴者",
  },
  {
    pattern: (b, m) => `会議でこれ使ってる人、何者？${b} ${m}の正体が凄すぎた`,
    patternZh: (b, m) => `开会用这个小卡片的人到底什么来头？揭开 ${b} ${m} 令人惊艳的真面目`,
    category: "question",
    angleLabel: "何者フック",
    targetAudience: "同僚・上司",
  },
  {
    pattern: (b, m) => `なぜ新入社員が全員${b} ${m}を欲しがるのか？理由を解説`,
    patternZh: (b, m) => `为什么职场新人都在疯狂种草 ${b} ${m}？深度解析其中原因`,
    category: "question",
    angleLabel: "なぜ人気？",
    targetAudience: "新社会人・就活生",
  },
  {
    pattern: (b, m) => `スマホの裏についてるコレ何？実は最新AIの${b} ${m}`,
    patternZh: (b, m) => `吸在手机背面的这个是什么？其实是搭载前沿 AI 的 ${b} ${m}`,
    category: "question",
    angleLabel: "これ何？フック",
    targetAudience: "スマホユーザー",
  },
  {
    pattern: (b, m) => `まだ議事録で消耗してるの？${b} ${m}を使わない理由ある？`,
    patternZh: (b, m) => `还在把宝贵时间消耗在手写纪要上？真的还有理由不用 ${b} ${m} 吗？`,
    category: "question",
    angleLabel: "問題提起",
    targetAudience: "残業多めビジネスマン",
  },
  {
    pattern: (b, m) => `【質問】あなたの会社、会議の議事録どうしてる？${b} ${m}なら即解決`,
    patternZh: (b, m) => `【互动提问】你们公司开会纪要平时怎么整理？用 ${b} ${m} 抬手秒级搞定`,
    category: "question",
    angleLabel: "コメント誘導",
    targetAudience: "TikTokアクティブ層",
  },

  // 7. スペック・安心感・ハードウェア持続力 (35h battery & 64GB storage specs)
  {
    pattern: (b, m) => `35時間ぶっ通し録音可能！${b} ${m}のロングバッテリーが神`,
    patternZh: (b, m) => `支持连续35小时不间断录音！${b} ${m} 的怪兽级续航实在太让人安心了`,
    category: "spec_power",
    angleLabel: "35h連続駆動",
    targetAudience: "長時間の取材・出張者",
  },
  {
    pattern: (b, m) => `待機66日！充電忘れ常習犯でも安心な${b} ${m}のタフさ`,
    patternZh: (b, m) => `超长待机达66天！经常忘记充电的人也能彻底放心的坚固耐用 ${b} ${m}`,
    category: "spec_power",
    angleLabel: "66日スタンバイ",
    targetAudience: "忘れっぽい人",
  },
  {
    pattern: (b, m) => `64GB大容量メモリ内蔵！${b} ${m}なら容量不足の心配ゼロ`,
    patternZh: (b, m) => `机身内置 64GB 超大存储空间！使用 ${b} ${m} 彻底告别内存不足焦虑`,
    category: "spec_power",
    angleLabel: "64GB大容量",
    targetAudience: "音声データ多用派",
  },
  {
    pattern: (b, m) => `デュアルマイクで遠くの声もクリア！${b} ${m}の驚異の集音力`,
    patternZh: (b, m) => `双麦克风远距离收音清澈纯净！${b} ${m} 拥有令人惊叹的拾音性能`,
    category: "spec_power",
    angleLabel: "デュアル集音マイク",
    targetAudience: "大会議室・セミナー受講者",
  },
  {
    pattern: (b, m) => `Bluetooth即連携でスマホで即確認！${b} ${m}のスムーズ連携`,
    patternZh: (b, m) => `蓝牙高速直连手机即时同步查看！${b} ${m} 带来行云流水般的协同体验`,
    category: "spec_power",
    angleLabel: "Bluetooth5.3高速通信",
    targetAudience: "スマホ管理派",
  },
];

// Dynamic modifier pool for generating limitless unique combinations with paired Chinese translations
const REC10_PREFIX_PAIRS: [string, string][] = [
  ["【衝撃】", "【震撼】"],
  ["【暴露】", "【揭秘】"],
  ["【神コスパ】", "【超高性价比】"],
  ["【裏技】", "【隐藏技巧】"],
  ["【必見】", "【必看推荐】"],
  ["【保存版】", "【建议收藏】"],
  ["【検証】", "【硬核实测】"],
  ["【革命】", "【效率革命】"],
  ["【残業ゼロ】", "【告别加班】"],
  ["【超時短】", "【极速搞定】"],
  ["【速報】", "【重磅速报】"],
  ["【チート級】", "【开挂黑科技】"],
];

export const PRODUCT_CHEATSHEET = {
  brand: "FOSMET",
  model: "REC10",
  fullName: "FOSMET REC10 AI录音卡片 (AI Voice Recorder)",
  slogan: "伪装成极简名片的桌面效率引擎",
  tiktokFormula: "反常识痛点钩子 + 无剧情硬核展示 + 效率结果前置",
  specs: [
    { label: "外观与材质", value: "超薄名片尺寸・航空级铝合金高级质感" },
    { label: "使用形态", value: "手机背面MagSafe磁吸 ＆ 桌面光明正大极简平放" },
    { label: "电池与续航", value: "400mAh大电池 / 35小时连续录音 / 超长待机66天" },
    { label: "存储容量", value: "64GB 超大机身内置存储" },
    { label: "双AI大模型", value: "ChatGPT ＆ Gemini 双AI模型协同驱动 (DOWAY App)" },
    { label: "核心AI能力", value: "实时高精度转写・一秒生成精炼会议纪要・自动输出思维导图" },
    { label: "行业专属模板", value: "商务谈判/日常会议/课堂讲座/采访/医疗/法律等31种场景模板" },
    { label: "多格式导出", value: "TXT, DOCX, PDF, Markdown (思维导图), MP3, WAV" },
    { label: "5大固定标签", value: "#FOSMET #REC10 #AIレコーダー #ChatGPT #プロモーションの仕事" },
  ],
  videoHooksAdvice: [
    "开头0~3秒用「还在手写做笔记？」「开会最烦写纪要」等反常识痛点切入，锁住完播率",
    "展示名片级极薄机身直接吸附手机或优雅平放桌面的无剧情硬核实机镜头",
    "手机画面瞬间将长段录音转化为清晰思维导图和3行要约，直给效率结果",
  ],
};

// Algorithmic 50 titles generator guaranteeing 100% uniqueness and strictly formatted outputs
export function generateAlgorithmicTitles(
  productId: ProductId = "rec10",
  category: AngleCategory = "all_mixed",
  customKeyword = "",
  customTags?: string,
  batchSeed = Date.now(),
  language: TargetLanguage = "es",
  holiday?: string
): GeneratedTitle[] {
  let rawResults: GeneratedTitle[] = [];

  if (productId === "qs40") {
    rawResults = generateQs40AlgorithmicTitles(category, customKeyword, customTags);
  } else if (productId === "t20") {
    rawResults = generateT20AlgorithmicTitles(category, customKeyword, customTags);
  } else if (productId === "kt80") {
    rawResults = generateKt80AlgorithmicTitles(category, customKeyword, customTags, language);
  } else if (productId === "e12") {
    rawResults = generateE12AlgorithmicTitles(category, customKeyword, customTags);
  } else if (productId === "e05") {
    rawResults = generateE05AlgorithmicTitles(category, customKeyword, customTags, batchSeed);
  } else if (productId === "e09") {
    rawResults = generateE09AlgorithmicTitles(category, customKeyword, customTags, String(batchSeed));
  } else if (productId === "e09b") {
    rawResults = generateE09BAlgorithmicTitles(category, customKeyword, customTags, String(batchSeed));
  } else if (productId === "g58") {
    rawResults = generateG58AlgorithmicTitles("FOSMET", "G58", category, customKeyword, customTags, language);
  } else if (productId === "i109") {
    rawResults = generateI109AlgorithmicTitles("FOSMET", "I109", category, customKeyword, customTags, language);
  } else if (productId === "g53") {
    rawResults = generateG53AlgorithmicTitles("FOSMET", "G53", category, customKeyword, customTags, language);
  } else if (productId === "g2") {
    rawResults = generateG2AlgorithmicTitles(category, customKeyword, customTags, batchSeed);
  } else if (productId === "fos10") {
    rawResults = generateFos10AlgorithmicTitles(category, customKeyword, customTags, batchSeed);
  } else if (productId === "i228") {
    rawResults = generateI228AlgorithmicTitles("FOSMET", "I228", category, customKeyword, customTags, language);
  } else if (productId === "v18pro") {
    rawResults = generateV18proAlgorithmicTitles(category, customKeyword, customTags, batchSeed, language);
  } else if (productId === "v17max") {
    rawResults = generateV17maxAlgorithmicTitles(category, customKeyword, customTags, batchSeed, language);
  } else if (productId === "t40") {
    rawResults = generateT40AlgorithmicTitles(category, customKeyword, customTags, batchSeed, language);
  } else if (productId === "c32pro") {
    rawResults = generateC32proAlgorithmicTitles(category, customKeyword, customTags, language);
  } else if (productId === "r21") {
    rawResults = generateR21AlgorithmicTitles(category, customKeyword, customTags, batchSeed, language);
  } else if (productId === "e82") {
    rawResults = generateE82AlgorithmicTitles(category, customKeyword, customTags, batchSeed, language);
  } else if (productId === "cs2pro") {
    rawResults = generateCs2proAlgorithmicTitles(category, customKeyword, customTags, batchSeed, language || "es");
  } else if (productId === "s01") {
    rawResults = generateS01AlgorithmicTitles(category, customKeyword, customTags, batchSeed, language || "en");
  } else if (productId === "hm10") {
    rawResults = generateHm10AlgorithmicTitles(category, customKeyword, customTags, batchSeed, "ja");
  } else {
    const brand = "FOSMET";
    const model = "REC10";
    const activeTags = (customTags && customTags.trim()) ? customTags.trim() : FIXED_TAGS;

    let eligiblePool = HOOK_TEMPLATES;
    if (category !== "all_mixed") {
      eligiblePool = HOOK_TEMPLATES.filter((t) => t.category === category);
      if (eligiblePool.length === 0) {
        eligiblePool = HOOK_TEMPLATES;
      }
    }

    const shuffled = [...eligiblePool].sort(() => 0.5 - Math.random());
    const allTemplates = [...HOOK_TEMPLATES].sort(() => 0.5 - Math.random());

    const generatedList: GeneratedTitle[] = [];
    const usedHooks = new Set<string>();

    const makeTitle = (template: HookTemplate, index: number): GeneratedTitle => {
      let hookText = template.pattern(brand, model, customKeyword);
      let translationText = template.patternZh(brand, model, customKeyword);

      if (index % 5 === 1) {
        const [origPrefix, zhPrefix] = REC10_PREFIX_PAIRS[Math.floor(Math.random() * REC10_PREFIX_PAIRS.length)];
        if (!hookText.startsWith("【")) {
          hookText = `${origPrefix}${hookText}`;
          translationText = `${zhPrefix} ${translationText}`;
        }
      } else if (index % 7 === 2 && customKeyword) {
        hookText = `${hookText}（${customKeyword}にも対応）`;
        translationText = `${translationText}（同时完美适配${customKeyword}）`;
      }

      if (!hookText.includes("FOSMET") || !hookText.includes("REC10")) {
        if (!hookText.includes("FOSMET") && !hookText.includes("REC10")) {
          hookText = `【FOSMET REC10】${hookText}`;
          translationText = `【FOSMET REC10】${translationText}`;
        } else if (!hookText.includes("FOSMET")) {
          hookText = hookText.replace("REC10", "FOSMET REC10");
          translationText = translationText.replace("REC10", "FOSMET REC10");
        } else if (!hookText.includes("REC10")) {
          hookText = hookText.replace("FOSMET", "FOSMET REC10");
          translationText = translationText.replace("FOSMET", "FOSMET REC10");
        }
      }

      const fullTitle = `${hookText} ${activeTags}`;

      return {
        id: `gen-${batchSeed}-${index + 1}`,
        productId: "rec10",
        title: fullTitle,
        hook: hookText,
        tags: activeTags,
        angle: template.angleLabel,
        angleCategory: template.category,
        targetAudience: template.targetAudience,
        charCount: fullTitle.length,
        hookCharCount: hookText.length,
        translationZh: translationText,
        isFavorite: false,
        createdAt: new Date().toISOString(),
      };
    };

    let templateIndex = 0;
    while (generatedList.length < 50) {
      let t: HookTemplate;
      if (category === "all_mixed") {
        t = allTemplates[templateIndex % allTemplates.length];
      } else {
        if (templateIndex < shuffled.length) {
          t = shuffled[templateIndex];
        } else {
          t = allTemplates[templateIndex % allTemplates.length];
        }
      }

      const item = makeTitle(t, generatedList.length);
      if (!usedHooks.has(item.hook)) {
        usedHooks.add(item.hook);
        generatedList.push(item);
      }
      templateIndex++;

      if (templateIndex > 300) {
        const fallbackHook = `【爆款${generatedList.length + 1}】仕事効率10倍のFOSMET REC10が名刺サイズでChatGPT搭載 ${activeTags}`;
        const fallbackZh = `【热销爆款${generatedList.length + 1}】工作效率提升10倍的 FOSMET REC10 名片级机身搭载 ChatGPT 双AI`;
        generatedList.push({
          id: `gen-${batchSeed}-${generatedList.length + 1}`,
          productId: "rec10",
          title: fallbackHook,
          hook: fallbackHook.replace(` ${activeTags}`, ""),
          tags: activeTags,
          angle: "効率爆上げ",
          angleCategory: "efficiency",
          targetAudience: "全社会人",
          charCount: fallbackHook.length,
          hookCharCount: fallbackHook.replace(` ${activeTags}`, "").length,
          translationZh: fallbackZh,
          isFavorite: false,
          createdAt: new Date().toISOString(),
        });
      }
    }

    rawResults = generatedList;
  }

  const isJapaneseProduct = ["rec10", "qs40", "t20", "e12", "e05", "e09", "e09b", "g2", "fos10", "hm10"].includes(productId);
  const effectiveLang: TargetLanguage = (productId === "r21" || productId === "e82" || productId === "s01") ? "en" : isJapaneseProduct ? "ja" : (language || "es");
  const holidayItem = getHolidayById(holiday, effectiveLang);

  // Ensure 100% of generated titles have accurate, fluent Chinese translation and festive decorators when selected
  return rawResults.map((t, index) => {
    let finalHook = t.hook;
    let finalZh = t.translationZh || getChineseTranslation(t);
    let finalTags = t.tags;
    const finalHoliday = holidayItem ? holidayItem.badgeText : undefined;

    if (holidayItem && holidayItem.prefixes && holidayItem.prefixes.length > 0) {
      const prefix = holidayItem.prefixes[index % holidayItem.prefixes.length];
      const zhPrefix = holidayItem.zhPrefixes[index % holidayItem.zhPrefixes.length] || prefix;

      if (!finalHook.startsWith("【")) {
        finalHook = `${prefix}${finalHook}`;
      } else {
        if (index % 2 === 0) {
          finalHook = finalHook.replace(/^【[^】]+】/, prefix);
        } else {
          finalHook = `${prefix} ${finalHook}`;
        }
      }

      if (!finalZh.startsWith("【")) {
        finalZh = `${zhPrefix}${finalZh}`;
      } else {
        if (index % 2 === 0) {
          finalZh = finalZh.replace(/^【[^】]+】/, zhPrefix);
        } else {
          finalZh = `${zhPrefix} ${finalZh}`;
        }
      }

      if (holidayItem.extraTags && index % 3 === 0 && !finalTags.includes(holidayItem.extraTags.split(" ")[0])) {
        finalTags = `${finalTags} ${holidayItem.extraTags}`;
      }
    }

    const fullTitle = `${finalHook} ${finalTags}`;

    return {
      ...t,
      title: fullTitle,
      hook: finalHook,
      tags: finalTags,
      charCount: fullTitle.length,
      hookCharCount: finalHook.length,
      translationZh: finalZh,
      language: t.language || effectiveLang,
      holiday: finalHoliday,
    };
  });
}
