import { AngleCategory, GeneratedTitle, TargetLanguage } from "../types";
import { G58_SPANISH_TEMPLATES, G58_GERMAN_TEMPLATES } from "./g58Templates";

export const I109_SPANISH_TAGS = "#FOSMET #I109 #reloj inteligente #Atuendo #Salud de la mujer";
export const I109_GERMAN_TAGS = "#FOSMET #I109 #Smartwatch #Outfit #Frauengesundheit";

export function generateI109AlgorithmicTitles(
  brand: string,
  model: string,
  category: AngleCategory,
  customKeyword?: string,
  customTags?: string,
  targetLanguage: TargetLanguage = "es"
): GeneratedTitle[] {
  const isGerman = targetLanguage === "de";
  const templates = isGerman ? G58_GERMAN_TEMPLATES : G58_SPANISH_TEMPLATES;
  const defaultTags = isGerman ? I109_GERMAN_TAGS : I109_SPANISH_TAGS;
  const tags = customTags && customTags.trim().length > 0 ? customTags.trim() : defaultTags;

  let pool = templates;
  if (category !== "all_mixed") {
    const filtered = templates.filter((t) => t.category === category);
    if (filtered.length > 0) {
      pool = filtered;
    }
  }

  const shuffledPool = [...pool].sort(() => Math.random() - 0.5);

  const results: GeneratedTitle[] = [];
  const seenHooks = new Set<string>();

  const spanishPrefixPairs: [string, string][] = [
    ["¡Novedad viral!", "【爆款重磅首发！】"],
    ["¡Súper elegante!", "【绝美优雅！】"],
    ["¡Imprescindible!", "【必备好物！】"],
    ["¡El secreto de moda!", "【时尚私藏秘笈！】"],
    ["¡Top ventas!", "【热销爆款！】"],
    ["¡Mi favorito!", "【我的心水爱用！】"],
    ["¡Ojo chicas!", "【姐妹们看过来！】"],
    ["¡No te lo pierdas!", "【千万别错过！】"],
    ["【Look Femenino】", "【轻奢女性穿搭】"],
    ["【Review Real】", "【真实深度体验】"],
    ["【Must-Have 2026】", "【2026必入单品】"],
    ["【Salud y Estilo】", "【健康与美学】"]
  ];

  const spanishSuffixPairs: [string, string][] = [
    [" ¡Una auténtica joya!", " 简直就是手腕上的珠宝！"],
    [" ¡Combina con todo!", " 怎么搭都好看！"],
    [" ¡Lo vas a amar!", " 戴上就会爱不释手！"],
    [" ¡El accesorio del año!", " 年度最值得买的饰品！"],
    [" ¡100% recomendado!", " 100%高分力荐！"],
    [" ¡Súper práctico!", " 既好看又超级实用！"]
  ];

  const germanPrefixPairs: [string, string][] = [
    ["Neuheit!", "【重磅首发新品！】"],
    ["Wunderschön!", "【绝美心动！】"],
    ["Must-Have!", "【必入清单！】"],
    ["Geheimtipp!", "【私藏推荐！】"],
    ["Top-Empfehlung!", "【店长力荐！】"],
    ["Bestseller!", "【热销榜首！】"],
    ["Achtung Mädels!", "【姐妹们注意啦！】"],
    ["Unglaublich elegant!", "【令人惊叹的高级感！】"],
    ["【Outfit-Tipp】", "【穿搭秘籍】"],
    ["【Echter Test】", "【真实上手测评】"],
    ["【Frauengesundheit】", "【女性健康守护】"],
    ["【Top 2026】", "【2026年度优选】"]
  ];

  const germanSuffixPairs: [string, string][] = [
    [" Ein echtes Schmuckstück!", " 宛如真正的高定珠宝！"],
    [" Passt zu jedem Outfit!", " 百搭各种日常风格！"],
    [" Absolut verliebt!", " 一眼沦陷！"],
    [" 100% Kaufempfehlung!", " 100%强烈推荐！"],
    [" Unbedingt ansehen!", " 一定要亲自看看！"],
    [" So elegant!", " 气质太优雅了！"]
  ];

  const prefixPairs = isGerman ? germanPrefixPairs : spanishPrefixPairs;
  const suffixPairs = isGerman ? germanSuffixPairs : spanishSuffixPairs;

  let templateIdx = 0;
  let attempts = 0;

  while (results.length < 50 && attempts < 300) {
    attempts++;
    const tmpl = shuffledPool[templateIdx % shuffledPool.length];
    templateIdx++;

    let hook = tmpl.pattern(brand, model, customKeyword);
    let hookZh = tmpl.patternZh ? tmpl.patternZh(brand, model, customKeyword) : "";

    const roll = Math.random();
    if (roll < 0.35 && !hook.startsWith("¡") && !hook.startsWith("【") && !hook.startsWith("Neuheit") && !hook.startsWith("Wunderschön")) {
      const [prefix, pZh] = prefixPairs[Math.floor(Math.random() * prefixPairs.length)];
      hook = `${prefix} ${hook}`;
      if (hookZh) {
        hookZh = `${pZh} ${hookZh}`;
      }
    } else if (roll > 0.70 && hook.length < 70 && !hook.endsWith("!") && !hook.endsWith("?")) {
      const [suffix, sZh] = suffixPairs[Math.floor(Math.random() * suffixPairs.length)];
      hook = `${hook}${suffix}`;
      if (hookZh) {
        hookZh = `${hookZh} ${sZh.trim()}`;
      }
    }

    if (customKeyword && customKeyword.trim().length > 0) {
      const kw = customKeyword.trim();
      if (!hook.toLowerCase().includes(kw.toLowerCase())) {
        if (Math.random() > 0.3) {
          hook = `[${kw}] ${hook}`;
          if (hookZh) {
            hookZh = `【${kw}】${hookZh}`;
          }
        }
      }
    }

    if (!hook.includes(brand) || !hook.includes(model)) {
      hook = `${brand} ${model} | ${hook}`;
    }

    if (seenHooks.has(hook)) {
      continue;
    }
    seenHooks.add(hook);

    const fullTitle = `${hook} ${tags}`;

    results.push({
      id: `i109-${targetLanguage}-${results.length + 1}-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
      productId: "i109",
      title: fullTitle,
      hook: hook,
      tags: tags,
      angle: tmpl.angleLabel,
      angleCategory: tmpl.category,
      targetAudience: tmpl.targetAudience,
      charCount: fullTitle.length,
      hookCharCount: hook.length,
      language: targetLanguage,
      createdAt: new Date().toISOString(),
      translationZh: hookZh || undefined,
    });
  }

  return results.slice(0, 50);
}
