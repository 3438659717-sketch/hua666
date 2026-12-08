import { AngleCategory, GeneratedTitle, ProductId, TargetLanguage } from "../types";

export const S01_ENGLISH_TAGS = "#FOSMET #S01 #Smart Eye Mask #Healthy Living #Sleep";

interface HookTemplate {
  pattern: (brand: string, model: string, keyword?: string) => string;
  patternZh: (brand: string, model: string, keyword?: string) => string;
  category: AngleCategory;
  angleLabel: string;
  targetAudience: string;
}

// 45 American English Viral TikTok Hook Templates for FOSMET S01 AI Sleep Eye Mask
// Balanced across:
// (A) Built-in White Noise + Bluetooth Music & Audiobooks
// (B) Inner Forehead Heart Rate LED & Sleep Sensor + App Sleep Data & Analysis Reports ("S01")
// (C) Soft Breathable Skin-Friendly Material + Adjustable Elastic Strap (All-Night Cool Comfort)
// (D) 3-Button Blind Tactile Control (3s On / Play-Pause / 5s Off / 10s Reset / Vol & Track) + FCC/CE/RoHS
export const S01_ENGLISH_TEMPLATES: HookTemplate[] = [
  // 1. Pain Point & Sleep Relief (pain_point)
  {
    pattern: (b, m) => `Can't fall asleep with earbuds digging into your ears? ${b} ${m} combines built-in white noise, Bluetooth music, and soft breathable comfort in one sleek black eye mask`,
    patternZh: (b, m) => `侧睡戴耳机硌耳朵根本睡不着？${b} ${m} 一体融合内置白噪音、蓝牙听歌与柔软透气亲肤眼罩，整晚舒适入眠`,
    category: "pain_point",
    angleLabel: "No More Painful Earbuds",
    targetAudience: "Side Sleepers & Light Sleepers",
  },
  {
    pattern: (b, m) => `Hate wearing a bulky smartwatch to bed just to track your sleep? ${b} ${m} hides a forehead sleep & heart rate sensor right inside an ultra-soft eye mask`,
    patternZh: (b, m) => `讨厌戴着沉重手表睡觉只为测睡眠？${b} ${m} 把心率指示灯与睡眠监测传感器无感藏进眉心内侧，睡醒直接看报告`,
    category: "pain_point",
    angleLabel: "Ditch Bulky Sleep Trackers",
    targetAudience: "Wellness & Sleep Trackers",
  },
  {
    pattern: (b, m) => `Regular sleep masks feel hot, stuffy, and slide off by 3 AM—${b} ${m} uses soft breathable skin-friendly fabric with an adjustable elastic strap that stays cool all night`,
    patternZh: (b, m) => `普通眼罩戴着闷热出汗还半夜滑落？${b} ${m} 采用柔软透气亲肤材质搭配可调节松紧绑带，整晚清爽不闷热`,
    category: "pain_point",
    angleLabel: "Cool & Breathable All Night",
    targetAudience: "Hot Sleepers & Restless Nights",
  },
  {
    pattern: (b, m) => `Blinding yourself with your phone screen at 2 AM just to skip a song? ${b} ${m} has 3 blind-touch physical buttons so you control volume and tracks lying down`,
    patternZh: (b, m) => `半夜两点想切歌还要摸黑看刺眼手机屏？${b} ${m} 正面三枚实体按键支持躺卧盲操，闭眼就能调音量切上下曲`,
    category: "pain_point",
    angleLabel: "No Midnight Screen Glare",
    targetAudience: "Night Owls & Audiobook Fans",
  },
  {
    pattern: (b, m) => `Racing thoughts keeping you staring at the ceiling? Slip on ${b} ${m}, play built-in white noise instantly, and let your mind actually wind down`,
    patternZh: (b, m) => `睡前思绪翻涌盯着天花板睡不着？戴上 ${b} ${m} 直接播放内置白噪音营造放松氛围，快速进入助眠状态`,
    category: "pain_point",
    angleLabel: "Quiet Racing Thoughts",
    targetAudience: "Stressed Workers & Students",
  },
  {
    pattern: (b, m) => `Trying to nap on a noisy flight or bright hotel room? ${b} ${m} blocks distractions with breathable softness while streaming your calming playlist over Bluetooth`,
    patternZh: (b, m) => `航班太吵或酒店漏光根本补不了觉？${b} ${m} 柔软透气遮光设计搭配蓝牙听歌与有声书，旅途随时安心小憩`,
    category: "pain_point",
    angleLabel: "Travel & Red-Eye Saver",
    targetAudience: "Frequent Flyers & Travelers",
  },
  {
    pattern: (b, m) => `Waking up exhausted without knowing why? ${b} ${m} tracks your nightly sleep right from the forehead sensor and sends full analysis reports straight to the App`,
    patternZh: (b, m) => `每天睡醒依然疲惫却不知道原因？${b} ${m} 眉心内侧内置睡眠监测传感器，一键同步专属 App 查看详细睡眠分析报告`,
    category: "pain_point",
    angleLabel: "Decode Poor Sleep Quality",
    targetAudience: "Tired Professionals & Health Fans",
  },

  // 2. Bedtime Routine & All-Scenario Audio + Tracking (efficiency)
  {
    pattern: (b, m) => `My entire nighttime wind-down is now one black eye mask: ${b} ${m} plays built-in white noise, connects to Bluetooth audiobooks, and tracks my sleep effortlessly`,
    patternZh: (b, m) => `我的全套睡前仪式现在只需一副黑色眼罩：${b} ${m} 内置白噪音、蓝牙听有声书、无感监测睡眠一罩全搞定`,
    category: "efficiency",
    angleLabel: "All-in-One Night Routine",
    targetAudience: "Self-Care & SleepTok Fans",
  },
  {
    pattern: (b, m) => `From bedtime podcasts to morning sleep reports—pair "${m}" on Bluetooth, scan the QR code for the App, and wake up to your full nightly sleep insights`,
    patternZh: (b, m) => `从睡前听播客到晨起看睡眠报告：开机连蓝牙搜“${m}”并扫码下专属 App，醒来随时查看完整睡眠数据分析`,
    category: "efficiency",
    angleLabel: "Seamless Bed-to-Morning Flow",
    targetAudience: "Routine Optimizers & Biohackers",
  },
  {
    pattern: (b, m) => `Built-in white noise when you don't even want to grab your phone, plus Bluetooth audio when you crave music or audiobooks—${b} ${m} adapts to every night`,
    patternZh: (b, m) => `不想碰手机时直接放内置白噪音，想听歌听书时秒连手机蓝牙，${b} ${m} 灵活适配你每一个夜晚`,
    category: "efficiency",
    angleLabel: "Dual-Mode Sleep Audio",
    targetAudience: "Audiobook & White Noise Lovers",
  },
  {
    pattern: (b, m) => `Shift worker trying to sleep during daylight? ${b} ${m} pairs a soft breathable fit, soothing white noise, and forehead sleep tracking for better daytime rest`,
    patternZh: (b, m) => `倒班党白天补觉太难？${b} ${m} 柔软透气不闷热材质搭配助眠白噪音与无感睡眠追踪，白天也能高质量入睡`,
    category: "efficiency",
    angleLabel: "Daytime Nap & Shift Work",
    targetAudience: "Nurses & Shift Workers",
  },
  {
    pattern: (b, m) => `Power on in 3 seconds, connect "${m}" via Bluetooth, and drift off to your favorite audiobook while ${b} ${m} quietly logs your sleep data`,
    patternZh: (b, m) => `长按3秒开机并蓝牙搜索连接“${m}”，伴着最爱的有声书安心入睡，${b} ${m} 全程无感记录你的睡眠数据`,
    category: "efficiency",
    angleLabel: "3-Second Sleep Setup",
    targetAudience: "Busy Adults & College Students",
  },
  {
    pattern: (b, m) => `Upgrade your lunch break power nap: ${b} ${m} fits any head size with its adjustable elastic strap and calms your brain with built-in white noise`,
    patternZh: (b, m) => `升级你的午休充电体验：${b} ${m} 可调节松紧绑带轻松适配不同头围，内置白噪音助你快速放松回血`,
    category: "efficiency",
    angleLabel: "Office & Study Power Nap",
    targetAudience: "Office Workers & Students",
  },

  // 3. Cool Sleep Tech & Tactile Design (gadget)
  {
    pattern: (b, m) => `This isn't a normal black eye mask—${b} ${m} is an AI Sleep Eye Mask with built-in white noise, Bluetooth audio, and an inner forehead heart rate & sleep sensor`,
    patternZh: (b, m) => `这可不是普通黑色眼罩——${b} ${m} 是集内置白噪音、蓝牙听音与眉心心率睡眠传感器于一体的 AI 智能睡眠眼罩`,
    category: "gadget",
    angleLabel: "Next-Gen Sleep Gadget",
    targetAudience: "Tech Enthusiasts & Gift Buyers",
  },
  {
    pattern: (b, m) => `Look at the forehead inside ${b} ${m}: a built-in heart rate indicator light & sleep monitoring sensor tucked seamlessly into soft breathable fabric`,
    patternZh: (b, m) => `看 ${b} ${m} 内侧眉心处的黑科技：心率指示灯与睡眠监测传感器无缝隐藏在柔软透气亲肤面料中`,
    category: "gadget",
    angleLabel: "Hidden Forehead Sensor",
    targetAudience: "Smart Wearable Fans",
  },
  {
    pattern: (b, m) => `Touch buttons fail in the dark—that's why ${b} ${m} puts 3 intuitive physical buttons on the front so you can play, pause, adjust volume, and skip tracks blind`,
    patternZh: (b, m) => `摸黑用触控键老误触？${b} ${m} 正面配备三枚直观实体按键，躺卧盲操即可控制播放暂停、音量与切歌`,
    category: "gadget",
    angleLabel: "3-Button Blind Control",
    targetAudience: "Gadget Reviewers & Practical Buyers",
  },
  {
    pattern: (b, m) => `Amazon & TikTok SleepTok find of the week: ${b} ${m} blends lightweight all-in-one design, Bluetooth listening, and real App sleep analytics`,
    patternZh: (b, m) => `本周美区 SleepTok 宝藏发现：${b} ${m} 轻量化一体化设计，同时搞定睡前放松、蓝牙听音与 App 睡眠追踪`,
    category: "gadget",
    angleLabel: "Viral SleepTok Find",
    targetAudience: "TikTok Shop Trend Hunters",
  },
  {
    pattern: (b, m) => `Front working indicator LED, clean charging port, and 3 tactile buttons—${b} ${m} makes smart sleep tech look minimal and feel effortless`,
    patternZh: (b, m) => `正面工作指示灯、充电口与三枚实体按键布局直观利落，${b} ${m} 让智能助眠装备兼具极简美感与顺手操控`,
    category: "gadget",
    angleLabel: "Minimalist Black Aesthetics",
    targetAudience: "Design & Minimalist Tech Fans",
  },
  {
    pattern: (b, m) => `Best practical gift for anyone who struggles to sleep: ${b} ${m} AI Sleep Eye Mask with adjustable fit, white noise, and Bluetooth music`,
    patternZh: (b, m) => `送给失眠党最实用的走心好礼：${b} ${m} 智能睡眠眼罩，可调松紧绑带、内置白噪音与蓝牙音乐全具备`,
    category: "gadget",
    angleLabel: "Thoughtful Wellness Gift",
    targetAudience: "Gift Shoppers & Partners",
  },

  // 4. AI Sleep Tracking & Sensor Intelligence (ai_power)
  {
    pattern: (b, m) => `How does an eye mask track your sleep? ${b} ${m} places its heart rate indicator LED & sleep sensor right at the center of your forehead for zero-wrist-bulk monitoring`,
    patternZh: (b, m) => `眼罩也能做睡眠监测？${b} ${m} 将心率指示灯与睡眠传感器精准置于内侧眉心处，不戴手表也能无感追踪睡眠`,
    category: "ai_power",
    angleLabel: "Forehead Sensor Tech",
    targetAudience: "Health Tech & Biohackers",
  },
  {
    pattern: (b, m) => `Wake up, open the dedicated App, and see how you actually slept—${b} ${m} turns every night into clear sleep data and actionable analysis reports`,
    patternZh: (b, m) => `醒来打开专属 App 一目了然昨晚睡眠质量，${b} ${m} 把每个夜晚转化为具体的睡眠监测数据与分析报告`,
    category: "ai_power",
    angleLabel: "Smart Sleep Reports",
    targetAudience: "Data-Driven Wellness Users",
  },
  {
    pattern: (b, m) => `AI Sleep Eye Mask that works while you dream: ${b} ${m} pairs calming bedtime audio with effortless forehead-center heart rate & sleep tracking`,
    patternZh: (b, m) => `在你安睡时默默守护的 AI 睡眠眼罩：${b} ${m} 将舒缓睡前音频与眉心无感心率睡眠监测合二为一`,
    category: "ai_power",
    angleLabel: "Audio + Unobtrusive Sensing",
    targetAudience: "Modern Wellness Seekers",
  },
  {
    pattern: (b, m) => `Scan the QR code, grab the App, and pair device "${m}" in seconds—your new smart sleep dashboard lives right on your phone`,
    patternZh: (b, m) => `扫码下载专属 App，打开手机蓝牙搜索添加“${m}”即可秒连，你的个人智能睡眠看板随时在手机掌握`,
    category: "ai_power",
    angleLabel: "Fast QR & App Pairing",
    targetAudience: "Smart Home & App Users",
  },
  {
    pattern: (b, m) => `Why choose between a sleep sound machine and a sleep tracker when ${b} ${m} combines built-in white noise and smart App sleep analytics in one mask?`,
    patternZh: (b, m) => `助眠白噪音机和睡眠监测仪何必二选一？${b} ${m} 一罩集成内置白噪音与 App 睡眠分析报告`,
    category: "ai_power",
    angleLabel: "2-in-1 Audio & Analytics",
    targetAudience: "Smart Shoppers & Sleep Optimizers",
  },
  {
    pattern: (b, m) => `Zero wrist straps, zero rings—${b} ${m} tracks your nightly rest quietly from the inner forehead sensor so you wake up informed and refreshed`,
    patternZh: (b, m) => `不用戴腕带也不用戴戒指，${b} ${m} 通过内侧眉心传感器静默追踪整晚睡眠，醒来清爽掌握健康状态`,
    category: "ai_power",
    angleLabel: "Zero-Friction Sleep Tracking",
    targetAudience: "Comfort-First Health Trackers",
  },

  // 5. Secret Hacks, Blind-Op Guide & Pro Tips (secret_hack)
  {
    pattern: (b, m) => `The 3-button bedtime hack nobody talks about on ${b} ${m}: hold power 3s to turn on, tap to play/pause, hold +/- 3s to skip tracks without opening your eyes`,
    patternZh: (b, m) => `${b} ${m} 躺卧盲操秘籍：中间键长按3秒开机、短按播放暂停，两侧音量键长按3秒直接切上下曲，全程不睁眼`,
    category: "secret_hack",
    angleLabel: "Master Blind-Op Controls",
    targetAudience: "Practical Users & Tech Lovers",
  },
  {
    pattern: (b, m) => `Sleep hack for audiobook addicts: pair ${b} ${m} via Bluetooth, short-press +/- to dial down volume, and short-press power to pause right as you drift off`,
    patternZh: (b, m) => `有声书重度爱好者的入睡妙招：蓝牙连上 ${b} ${m}，短按+/-微调音量，犯困瞬间短按电源键一键暂停`,
    category: "secret_hack",
    angleLabel: "Audiobook Bedtime Hack",
    targetAudience: "BookTok & Podcast Listeners",
  },
  {
    pattern: (b, m) => `Pro tip for ${b} ${m} owners: long-press power 5s to shut down cleanly, or hold 10s anytime for an instant reset and reboot`,
    patternZh: (b, m) => `${b} ${m} 隐藏按键技巧：开机下长按电源键5秒关机，长按10秒即可一键重置并重启设备，操控稳如老狗`,
    category: "secret_hack",
    angleLabel: "Power & 10s Reset Tip",
    targetAudience: "New Owners & Reviewers",
  },
  {
    pattern: (b, m) => `My no-scroll sleep rule: phone stays face-down across the room while ${b} ${m} plays built-in white noise and monitors my sleep through the night`,
    patternZh: (b, m) => `戒掉睡前刷手机的狠招：手机放远不碰，直接用 ${b} ${m} 播放内置白噪音并开启整晚无感睡眠监测`,
    category: "secret_hack",
    angleLabel: "Break Midnight Doomscrolling",
    targetAudience: "Gen-Z & Young Professionals",
  },
  {
    pattern: (b, m) => `Sharing a bed with a partner who sleeps in silence? Stream your music or podcasts privately through ${b} ${m} with breathable comfort`,
    patternZh: (b, m) => `伴侣喜欢绝对安静而你想听歌入睡？戴上 ${b} ${m} 蓝牙私享音乐与播客，互不打扰还柔软透气`,
    category: "secret_hack",
    angleLabel: "Partner-Friendly Sleep Hack",
    targetAudience: "Couples & Roommates",
  },
  {
    pattern: (b, m) => `Adjust the elastic strap once to match your head size—${b} ${m} stays snug without pressure so you wake up with zero strap marks`,
    patternZh: (b, m) => `按头围调好可调节松紧绑带，${b} ${m} 轻柔贴合不勒头，亲肤透气整晚清爽无压迫感`,
    category: "secret_hack",
    angleLabel: "Custom Fit Comfort Tip",
    targetAudience: "Sensitive Skin & Comfort Seekers",
  },

  // 6. Curiosity & Interactive Questions (question)
  {
    pattern: (b, m) => `Would you swap your smartwatch for an AI Sleep Eye Mask? ${b} ${m} plays white noise, streams Bluetooth audio, and tracks sleep from your forehead`,
    patternZh: (b, m) => `你会把睡觉戴的手表换成智能睡眠眼罩吗？${b} ${m} 集白噪音、蓝牙听音与眉心睡眠监测于一身`,
    category: "question",
    angleLabel: "Smartwatch vs Sleep Mask",
    targetAudience: "TikTok Debate & Tech Community",
  },
  {
    pattern: (b, m) => `White noise or audiobooks to fall asleep? With ${b} ${m}, you get built-in white noise AND Bluetooth phone audio in one breathable black mask`,
    patternZh: (b, m) => `你入睡偏爱白噪音还是听有声书？${b} ${m} 既内置白噪音又支持蓝牙连手机听书听歌，全都要`,
    category: "question",
    angleLabel: "White Noise vs Audiobooks",
    targetAudience: "SleepTok Interactive Audience",
  },
  {
    pattern: (b, m) => `Wait—an eye mask with a forehead heart rate LED and real App sleep reports? Let's test how ${b} ${m} pairs in seconds`,
    patternZh: (b, m) => `等等——眼罩内侧眉心真有心率指示灯还能出 App 睡眠分析报告？实测 ${b} ${m} 蓝牙秒连体验`,
    category: "question",
    angleLabel: "Curiosity Unboxing Hook",
    targetAudience: "Curious Scrollers & Tech Viewers",
  },
  {
    pattern: (b, m) => `How many hours did you toss and turn last night? ${b} ${m} helps you relax faster with audio and shows your actual sleep data by morning`,
    patternZh: (b, m) => `昨晚你翻来覆去失眠了多久？${b} ${m} 用助眠音频帮你放松入睡，清晨用真实睡眠数据分析告诉你答案`,
    category: "question",
    angleLabel: "Relatable Insomnia Check",
    targetAudience: "Insomnia & Wellness Community",
  },
  {
    pattern: (b, m) => `Ever tried skipping a song with your eyes completely closed? Watch how easy ${b} ${m}'s 3 physical front buttons are when lying down`,
    patternZh: (b, m) => `试过完全闭着眼躺着切歌调音量吗？看看 ${b} ${m} 正面三枚实体按键躺卧盲操有多顺手`,
    category: "question",
    angleLabel: "Blind-Op Demo Question",
    targetAudience: "Demo & Review Watchers",
  },
  {
    pattern: (b, m) => `Is this the cleanest sleep upgrade on TikTok right now? Soft breathable fabric, adjustable strap, Bluetooth music, and FCC/CE/RoHS certified ${b} ${m}`,
    patternZh: (b, m) => `这是 TikTok 上最实用的助眠升级好物吗？柔软透气、可调绑带、蓝牙听音加上 FCC/CE/RoHS 认证的 ${b} ${m}`,
    category: "question",
    angleLabel: "Ultimate Sleep Upgrade Poll",
    targetAudience: "TikTok Shop Discoverers",
  },

  // 7. Hardware Specs, Controls & Certifications (spec_power)
  {
    pattern: (b, m) => `${b} ${m} full spec breakdown: built-in white noise, Bluetooth music/audiobooks, forehead HR & sleep sensor, 3 physical buttons, and FCC/CE/RoHS certified`,
    patternZh: (b, m) => `${b} ${m} 硬核配置全览：内置白噪音、蓝牙听歌听书、眉心心率与睡眠传感器、三键盲操及 FCC/CE/RoHS 多重认证`,
    category: "spec_power",
    angleLabel: "Full Spec Breakdown",
    targetAudience: "Detail-Oriented Buyers",
  },
  {
    pattern: (b, m) => `Built to global safety standards: ${b} ${m} AI Sleep Eye Mask carries FCC, CE, and RoHS certifications with soft, breathable skin-friendly materials`,
    patternZh: (b, m) => `多重权威认证更安心：${b} ${m} 智能睡眠眼罩通过 FCC、CE、RoHS 认证，采用柔软透气亲肤材质放心整晚贴肤`,
    category: "spec_power",
    angleLabel: "FCC/CE/RoHS Certified Quality",
    targetAudience: "Safety-Conscious Shoppers",
  },
  {
    pattern: (b, m) => `Every button on ${b} ${m} explained: 3s hold power ON, short press play/pause, 5s hold OFF, 10s hold reset; +/- short press volume, 3s hold prev/next track`,
    patternZh: (b, m) => `${b} ${m} 按键逻辑一镜看懂：电源键长按3秒开机/短按播放暂停/长按5秒关机/长按10秒重置；音量键短按调音、长按3秒切歌`,
    category: "spec_power",
    angleLabel: "Exact 3-Button Specs",
    targetAudience: "Hardware Enthusiasts & Owners",
  },
  {
    pattern: (b, m) => `Lightweight all-in-one architecture: ${b} ${m} integrates working LED, charging port, 3 tactile buttons, and inner forehead sleep sensor without bulky weight`,
    patternZh: (b, m) => `轻量化一体化架构：${b} ${m} 巧妙整合工作指示灯、充电口、三枚实体键与眉心睡眠传感器，佩戴轻盈无负担`,
    category: "spec_power",
    angleLabel: "Lightweight All-in-One Build",
    targetAudience: "Product Design & EDC Fans",
  },
  {
    pattern: (b, m) => `Skin-friendly breathable weave + adjustable elastic strap = universal fit for every head size with cool, non-stuffy comfort all night on ${b} ${m}`,
    patternZh: (b, m) => `柔软透气亲肤面料＋可调节松紧绑带＝轻松适配不同头围，${b} ${m} 带来整晚清爽不闷热的舒适佩戴体验`,
    category: "spec_power",
    angleLabel: "Breathable Ergonomic Fit",
    targetAudience: "Comfort & Bedding Shoppers",
  },
  {
    pattern: (b, m) => `Simple smart pairing on ${b} ${m}: power on, open phone Bluetooth, scan QR for the dedicated App, search "${m}", and unlock nightly sleep reports`,
    patternZh: (b, m) => `${b} ${m} 极简智能配对流程：开机后打开手机蓝牙、扫码下专属 App 搜索添加“${m}”，随时解锁睡眠监测与分析报告`,
    category: "spec_power",
    angleLabel: "Quick App & Bluetooth Setup",
    targetAudience: "First-Time Smart Mask Buyers",
  },
  {
    pattern: (b, m) => `Built-in white noise + Bluetooth audio + forehead heart rate indicator & sleep monitoring—${b} ${m} covers bedtime relaxation, listening, and tracking in one`,
    patternZh: (b, m) => `内置白噪音＋蓝牙听音＋眉心心率指示灯与睡眠监测，${b} ${m} 一罩完整覆盖睡前放松、听音与日常睡眠追踪`,
    category: "spec_power",
    angleLabel: "3-in-1 Sleep Ecosystem",
    targetAudience: "All-Around Wellness Buyers",
  },
  {
    pattern: (b, m) => `Why ${b} ${m} beats generic Bluetooth sleep masks: real forehead sleep monitoring sensor, dedicated App reports, tactile blind controls, and FCC/CE/RoHS certification`,
    patternZh: (b, m) => `${b} ${m} 完胜普通蓝牙眼罩的理由：眉心真实睡眠监测传感器、专属 App 分析报告、三键躺卧盲操及 FCC/CE/RoHS 认证`,
    category: "spec_power",
    angleLabel: "Beats Generic Sleep Masks",
    targetAudience: "Comparison Shoppers",
  },
];

const S01_ENGLISH_PREFIXES: [string, string][] = [
  ["[SleepTok Viral]", "【美区助眠爆款】"],
  ["[POV]", "【第一视角】"],
  ["[Sleep Upgrade]", "【睡眠升级】"],
  ["[No More Earbuds]", "【告别硌耳耳机】"],
  ["[Honest Review]", "【真实测评】"],
  ["[Bedtime Essential]", "【睡前必备】"],
  ["[Unobtrusive Tracking]", "【无感睡眠监测】"],
  ["[Travel Must-Have]", "【差旅助眠神器】"],
  ["[Game Changer]", "【助眠颠覆】"],
  ["[Night Routine]", "【睡前仪式感】"],
];

export function generateS01AlgorithmicTitles(
  category: AngleCategory,
  customKeyword?: string,
  customTags?: string,
  _batchSeed = Date.now(),
  _language: TargetLanguage = "en"
): GeneratedTitle[] {
  const brand = "FOSMET";
  const model = "S01";
  const activeTags = customTags && customTags.trim() ? customTags.trim() : S01_ENGLISH_TAGS;

  let pool = S01_ENGLISH_TEMPLATES.filter(
    (t) => category === "all_mixed" || t.category === category
  );
  if (pool.length === 0) pool = S01_ENGLISH_TEMPLATES;

  const shuffledPool = [...pool].sort(() => Math.random() - 0.5);
  const allFallbackPool = [...S01_ENGLISH_TEMPLATES].sort(() => Math.random() - 0.5);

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

    // Apply dynamic prefix for variety
    if ((attempt > sourcePool.length || Math.random() < 0.38) && !baseHook.startsWith("[")) {
      const [pfx, pfxZh] = S01_ENGLISH_PREFIXES[attempt % S01_ENGLISH_PREFIXES.length];
      baseHook = `${pfx} ${baseHook}`;
      hookZh = `${pfxZh} ${hookZh}`;
    }

    if (
      customKeyword &&
      customKeyword.trim() &&
      !baseHook.toLowerCase().includes(customKeyword.trim().toLowerCase())
    ) {
      if (Math.random() > 0.35) {
        baseHook = `[${customKeyword.trim()}] ${baseHook}`;
        hookZh = `【${customKeyword.trim()}】${hookZh}`;
      }
    }

    if (!baseHook.includes(model)) {
      baseHook = `${brand} ${model} | ${baseHook}`;
    }

    if (seenHooks.has(baseHook)) continue;
    seenHooks.add(baseHook);

    const fullTitle = `${baseHook} ${activeTags}`;

    results.push({
      id: `s01-algo-${Date.now()}-${results.length + 1}-${Math.random().toString(36).substr(2, 4)}`,
      productId: "s01" as ProductId,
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
      language: "en",
      ctrScore: 92 + (results.length % 7),
      modelUsed: "matrix_algorithm",
    });
  }

  return results.slice(0, 50);
}
