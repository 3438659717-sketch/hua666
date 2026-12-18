import React, { useState, useEffect, useCallback, useMemo } from "react";
import { AngleCategory, GeneratedTitle, GenerationParams, ProductId } from "./types";
import {
  generateTitles,
  getSavedFavorites,
  toggleFavoriteInStorage,
  copyToClipboard,
  exportTitlesAsTxt,
  exportTitlesAsCsv,
  exportTitlesAsJson,
} from "./services/titleGenerator";
import { Header } from "./components/Header";
import { ControlPanel } from "./components/ControlPanel";
import { TitleList } from "./components/TitleList";
import { TikTokPreviewModal } from "./components/TikTokPreviewModal";
import { FavoritesDrawer } from "./components/FavoritesDrawer";
import { ProductCheatsheetModal } from "./components/ProductCheatsheetModal";
import { GeminiChatModal } from "./components/GeminiChatModal";
import { MultiPlatformExportModal } from "./components/MultiPlatformExportModal";
import { ABTestingModal } from "./components/ABTestingModal";
import { TrendingRadarModal } from "./components/TrendingRadarModal";
import { StoryboardModal } from "./components/StoryboardModal";
import { ModelStatusBadge } from "./components/ModelStatusBadge";
import { ToastContainer, ToastMessage } from "./components/Toast";
import { PRODUCTS_CONFIG } from "./data/templates";
import { getDefaultTagsForProduct } from "./utils/tagUtils";
import { Sparkles, Layers, ShieldCheck, Zap, Bot, Globe, Radar, Clapperboard } from "lucide-react";
import { InteractiveAtmosphere } from "./components/InteractiveAtmosphere";
import { TiltGlassCard, CardThemeColor } from "./components/TiltGlassCard";
import { PixelPetCompanion } from "./components/PixelPetCompanion";

export default function App() {
  const [params, setParams] = useState<GenerationParams>({
    productId: "rec10",
    category: "all_mixed",
    tone: "viral_hook",
    customKeyword: "",
    language: "ja",
    useAiApi: false,
  });

  const [titles, setTitles] = useState<GeneratedTitle[]>([]);
  const [generationSource, setGenerationSource] = useState<"algorithm" | "gemini_ai">("algorithm");
  const [modelUsed, setModelUsed] = useState<string>("gemini-4-hydrogen");
  const [latencyMs, setLatencyMs] = useState<number | undefined>(undefined);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<GeneratedTitle[]>([]);

  // Modals state
  const [previewItem, setPreviewItem] = useState<GeneratedTitle | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState<boolean>(false);
  const [isCheatsheetOpen, setIsCheatsheetOpen] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [isRadarOpen, setIsRadarOpen] = useState<boolean>(false);
  const [storyboardTitle, setStoryboardTitle] = useState<GeneratedTitle | null>(null);
  const [multiPlatformItem, setMultiPlatformItem] = useState<GeneratedTitle | null>(null);
  const [isMultiPlatformOpen, setIsMultiPlatformOpen] = useState<boolean>(false);
  const [isABTestingOpen, setIsABTestingOpen] = useState<boolean>(false);
  const [abTitleA, setAbTitleA] = useState<GeneratedTitle | null>(null);
  const [abTitleB, setAbTitleB] = useState<GeneratedTitle | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [lastAction, setLastAction] = useState<{
    type: "generate" | "copy" | "favorite" | "change_product";
    timestamp: number;
    data?: any;
  } | null>(null);

  const addToast = (message: string, type: "success" | "error" | "info" = "success") => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Load initial favorites from localStorage
  useEffect(() => {
    const favs = getSavedFavorites();
    setFavorites(favs);
  }, []);

  const currentProductId: ProductId = params.productId || "rec10";
  const currentProduct = PRODUCTS_CONFIG[currentProductId] || PRODUCTS_CONFIG.rec10;

  const getThemeColorName = (): CardThemeColor => {
    switch (currentProductId) {
      case "t40":
        return "cyan";
      case "v18pro":
        return "emerald";
      case "v17max":
        return "blue";
      case "fos10":
        return "teal";
      case "g2":
        return "purple";
      case "g58":
      case "i109":
      case "g53":
      case "i228":
        return "pink";
      case "e09":
      case "e09b":
        return "sky";
      case "e05":
      case "r21":
        return "rose";
      case "e12":
        return "cyan";
      case "kt80":
        return "amber";
      case "c32pro":
      case "cs2pro":
        return "amber";
      case "t20":
        return "emerald";
      case "qs40":
      case "e82":
        return "purple";
      case "s01":
        return "indigo";
      case "hm10":
        return "slate";
      default:
        return "blue";
    }
  };

  const getProductColor = () => {
    switch (currentProductId) {
      case "t40":
        return "text-cyan-300";
      case "v18pro":
        return "text-emerald-300";
      case "v17max":
        return "text-blue-300";
      case "fos10":
        return "text-teal-300";
      case "g2":
        return "text-purple-300";
      case "g58":
      case "i109":
      case "g53":
      case "i228":
        return "text-pink-300";
      case "e09":
      case "e09b":
        return "text-sky-300";
      case "e05":
      case "r21":
        return "text-rose-300";
      case "e12":
        return "text-cyan-300";
      case "kt80":
        return "text-amber-300";
      case "c32pro":
        return "text-amber-300";
      case "t20":
        return "text-emerald-300";
      case "qs40":
        return "text-purple-300";
      case "e82":
        return "text-violet-300";
      case "cs2pro":
        return "text-amber-300";
      case "s01":
        return "text-indigo-300";
      case "hm10":
        return "text-slate-300";
      default:
        return "text-blue-300";
    }
  };

  // Handler to generate 50 titles
  const handleGenerate = useCallback(
    async (overrideParams?: Partial<GenerationParams>) => {
      const activeParams = { ...params, ...(overrideParams || {}) };
      const targetProd = activeParams.productId || "rec10";
      const targetProdConfig = PRODUCTS_CONFIG[targetProd];
      setIsLoading(true);

      try {
        const result = await generateTitles(activeParams);
        setTitles(result.titles);
        setGenerationSource(result.source);
        if (result.modelUsed) setModelUsed(result.modelUsed);
        if (result.latencyMs !== undefined) setLatencyMs(result.latencyMs);

        if (result.error) {
          addToast(result.error, "info");
        } else {
          setLastAction({ type: "generate", timestamp: Date.now(), data: { count: result.titles.length } });
          const langLabel =
            targetProd === "r21" || targetProd === "e82" || targetProd === "s01" || activeParams.language === "en"
              ? "美式英语"
              : activeParams.language === "it"
              ? "意大利语"
              : activeParams.language === "fr"
              ? "法语"
              : targetProd === "cs2pro" || targetProd === "kt80" || targetProd === "g58" || targetProd === "i109" || targetProd === "g53" || targetProd === "i228" || targetProd === "t40" || targetProd === "v18pro" || targetProd === "v17max" || targetProd === "c32pro"
              ? activeParams.language === "de"
                ? "德语"
                : "西语"
              : "日语";
          const activeEngineLabel =
            result.source === "gemini_ai"
              ? result.modelUsed?.includes("hydrogen")
                ? "Gemini 4 Hydrogen 深度旗舰"
                : result.modelUsed?.includes("3.5-flash-lite") || result.modelUsed?.includes("lite")
                ? "Gemini 3.5 Flash Lite 极速备选"
                : "Gemini 4 AI"
              : "高速矩阵算法";
          addToast(
            `已为 ${targetProdConfig.name} 生成 50 组精选 ${langLabel} 爆款文案 (${activeEngineLabel}${
              result.latencyMs ? ` · ${result.latencyMs}ms` : ""
            })`,
            "success"
          );
        }
      } catch (err: any) {
        addToast(`生成文案时出错: ${err.message}`, "error");
      } finally {
        setIsLoading(false);
      }
    },
    [params]
  );

  // Generate initial batch on first load
  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update params and auto-refresh when product, category or language changes
  const handleChangeParams = useCallback((newParams: Partial<GenerationParams>) => {
    setParams((prev) => {
      const next = { ...prev, ...newParams };
      // If product changed and customTags wasn't explicitly passed, reset customTags
      if (
        newParams.productId &&
        newParams.productId !== prev.productId &&
        newParams.customTags === undefined
      ) {
        next.customTags = undefined;
      }
      // Auto regenerate for seamless real-time feedback
      if (
        (newParams.productId && newParams.productId !== prev.productId) ||
        (newParams.category && newParams.category !== prev.category) ||
        (newParams.language && newParams.language !== prev.language)
      ) {
        handleGenerate(next);
      }
      return next;
    });

    // Real-time update of existing generated titles when tags change
    if (newParams.customTags !== undefined) {
      const newActiveTags = (newParams.customTags || "").trim();
      setTitles((prevTitles) =>
        prevTitles.map((t) => {
          const hook = t.hook || t.title.replace(/#.*$/, "").trim();
          const updatedFullTitle = newActiveTags ? `${hook} ${newActiveTags}` : hook;
          return {
            ...t,
            tags: newActiveTags,
            title: updatedFullTitle,
            charCount: updatedFullTitle.length,
          };
        })
      );
    }
  }, [handleGenerate]);

  const handleSelectProduct = useCallback((productId: ProductId) => {
    setParams((prev) => {
      if (productId === prev.productId) return prev;
      setLastAction({ type: "change_product", timestamp: Date.now(), data: { productId } });
      const next: GenerationParams = {
        ...prev,
        productId,
        category: "all_mixed",
        language:
          productId === "r21" || productId === "e82" || productId === "s01"
            ? "en"
            : productId === "v17max"
            ? "de"
            : productId === "cs2pro" || productId === "kt80" || productId === "g58" || productId === "i109" || productId === "g53" || productId === "i228" || productId === "c32pro" || productId === "v18pro" || productId === "t40"
            ? "es"
            : "ja",
        customTags: undefined,
      };
      handleGenerate(next);
      return next;
    });
  }, [handleGenerate]);

  // Single title copy
  const handleCopySingle = useCallback(async (text: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setLastAction({ type: "copy", timestamp: Date.now(), data: { length: text.length } });
      addToast("完整文案与 5 大营销标签已成功复制到剪贴板", "success");
    } else {
      addToast("复制失败，请重试", "error");
    }
  }, [addToast]);

  // Multiple titles copy
  const handleCopyMultiple = useCallback(async (selectedList: GeneratedTitle[]) => {
    if (selectedList.length === 0) return;
    const combinedText = selectedList
      .map((t, idx) => `${idx + 1}. ${t.title}`)
      .join("\n\n");

    const success = await copyToClipboard(combinedText);
    if (success) {
      setLastAction({ type: "copy", timestamp: Date.now(), data: { count: selectedList.length } });
      addToast(`已成功复制 ${selectedList.length} 组精选文案`, "success");
    } else {
      addToast("复制失败，请重试", "error");
    }
  }, [addToast]);

  // Toggle favorite
  const handleToggleFavorite = useCallback((item: GeneratedTitle) => {
    const { isFav, allFavs } = toggleFavoriteInStorage(item);
    setFavorites(allFavs);
    if (isFav) {
      setLastAction({ type: "favorite", timestamp: Date.now(), data: { title: item.title } });
      addToast("已成功收录至精选收藏夹", "success");
    } else {
      addToast("已从收藏夹中移出", "info");
    }
  }, [addToast]);

  // Open TikTok preview modal
  const handleOpenPreview = useCallback((item: GeneratedTitle) => {
    setPreviewItem(item);
    setIsPreviewOpen(true);
  }, []);

  const handleOpenPreviewDemo = useCallback(() => {
    if (titles.length > 0) {
      setPreviewItem(titles[0]);
    } else {
      const defaultProductTags = getDefaultTagsForProduct(currentProductId, params.language);
      const currentActiveTags =
        params.customTags !== undefined ? params.customTags : defaultProductTags;
      let hookText = "1時間の会議終了と同時に議事録完成！FOSMET REC10が神すぎる";
      if (currentProductId === "fos10") {
        hookText = "【14.9g極軽】薄さ10.66mmで手首が喜ぶ！FOSMET FOS10の100+文字盤DIYと女性健康管理が神すぎる";
      } else if (currentProductId === "g2") {
        hookText = "【女性の健康】生理周期も睡眠も自動記録！FOSMET G2の120種運動と高見え文字盤が神すぎる";
      } else if (currentProductId === "g58") {
        hookText = "【FOSMET G58】¡El reloj inteligente femenino con pantalla 1.27\" HD, salud de la mujer y doble correa que revoluciona tu estilo!";
      } else if (currentProductId === "i109") {
        hookText = "【FOSMET I109】¡El reloj inteligente femenino con pantalla 1.27\" HD, salud de la mujer y doble correa que revoluciona tu estilo!";
      } else if (currentProductId === "g53") {
        hookText = "【FOSMET G53】¡El reloj inteligente femenino con pantalla 1.27\" HD, salud de la mujer y doble correa que revoluciona tu estilo!";
      } else if (currentProductId === "i228") {
        hookText =
          params.language === "it"
            ? "【FOSMET I228】Smartwatch donna elegante con schermo 1,27\" 390×390 HD, monitoraggio ciclo e doppio cinturino Milanese + silicone!"
            : params.language === "fr"
            ? "【FOSMET I228】La montre connectée femme 1,27\" 390×390 HD avec suivi du cycle et double bracelet milanais + silicone !"
            : params.language === "de"
            ? "【FOSMET I228】Die elegante Damen-Smartwatch mit 1,27\" HD-Display, Frauengesundheit & Milanese-/Silikon-Doppelband!"
            : "【FOSMET I228】¡El smartwatch femenino con pantalla 1.27\" 390×390 HD, salud de la mujer y doble correa que enamora!";
      } else if (currentProductId === "e09") {
        hookText = "【SONY 800万画素】目線そのままPOV動画撮影！FOSMET E09の40g極軽量ブルーライトカットメガネが神";
      } else if (currentProductId === "e09b") {
        hookText = "【半枠×AI識物】45g極軽量でリアルタイム翻訳＆SONY 800万画素POV動画！FOSMET E09Bが神すぎる";
      } else if (currentProductId === "e05") {
        hookText = "【4段階調光】タップで濃度が瞬时変化！FOSMET E05のAIリアルタイム同時通訳スマートメガネが神すぎる";
      } else if (currentProductId === "e12") {
        hookText = "【未来体験】カメラ内蔵で日常をハンズフリー撮影！FOSMET E12の音声AIと16mm高音質スピーカーが神すぎる";
      } else if (currentProductId === "kt80") {
        hookText =
          params.language === "it"
            ? "【FOSMET KT80】Batteria mostruosa da 800 mAh, torcia LED laterale e 5ATM subacqueo: lo smartwatch outdoor che conquista TikTok!"
            : params.language === "fr"
            ? "【FOSMET KT80】Batterie monstre 800 mAh, lampe torche LED latérale et étanche 5ATM : la montre outdoor qui fait sensation !"
            : params.language === "de"
            ? "【FOSMET KT80】800 mAh Monsterakku, seitliche LED-Taschenlampe & echte 5ATM: Die Outdoor-Smartwatch für jedes Abenteuer!"
            : "【FOSMET KT80】¡La bestia todoterreno con batería de 800 mAh y linterna LED lateral que arrasa en TikTok!";
      } else if (currentProductId === "t40") {
        hookText =
          params.language === "it"
            ? "【FOSMET T40】Videochiamate 4G HD, GPS+LBS+WiFi, tasto SOS e Modalità Scuola: la sicurezza dei bambini sempre al polso!"
            : params.language === "fr"
            ? "【FOSMET T40】Appels vidéo 4G HD, GPS+LBS+WiFi, bouton SOS et Mode Classe : la montre connectée qui rassure tous les parents !"
            : params.language === "de"
            ? "【FOSMET T40】4G Videoanrufe, GPS+LBS+WiFi, SOS-Notruf & Schulmodus: Sichere Kinder-Smartwatch ohne Smartphone-Risiko!"
            : "【FOSMET T40】Videollamadas 4G HD, GPS+LBS+WiFi, botón SOS y Modo Clase: tranquilidad total para padres e hijos.";
      } else if (currentProductId === "t20") {
        hookText = "【衝撃】スマホなしで登山ルート全記録！FOSMET T20の独立GNSSとスマート排水が最強すぎる";
      } else if (currentProductId === "qs40") {
        hookText = "【質問】手首にChatGPTついてたら何聞く？FOSMET QS40の音声AIが秒速回答で超便利";
      } else if (currentProductId === "c32pro") {
        hookText =
          params.language === "it"
            ? "【FOSMET C32PRO】GNSS multi-satellitare offline, drenaggio sonico dell'acqua e bussola barometrica: lo smartwatch outdoor definitivo!"
            : params.language === "fr"
            ? "【FOSMET C32PRO】GNSS multi-satellites autonome, drainage sonique de l'eau et boussole barométrique : la montre outdoor ultime !"
            : params.language === "de"
            ? "【FOSMET C32PRO】Multi-GNSS offline, akustischer Wasser-Auswurf & Barometer-Kompass: Deine Outdoor-Sportuhr ohne Grenzen!"
            : "【FOSMET C32PRO】GPS multi-satelital, drenaje sónico y brújula táctica: ¡el reloj outdoor definitivo!";
      } else if (currentProductId === "v18pro") {
        hookText =
          params.language === "fr"
            ? "【DyMona V18 PRO】Marre de vous casser le dos sous le canapé ? Bras pliable 65 cm, lumière verte 2.0 et 50 kPa dans seulement 1,4 kg !"
            : params.language === "de"
            ? "【DyMona V18 PRO】Nie wieder bücken unter Sofa & Bett! 65cm Klapparm, grünes Licht 2.0 & 50 kPa in nur 1,4 kg!"
            : "【DyMona V18 PRO】¿Cansado de agacharte bajo el sofá? Brazo plegable 65cm, luz verde 2.0 y 50 kPa en solo 1.4 kg.";
      } else if (currentProductId === "r21") {
        hookText = "Stop paying monthly fees for your own sleep data! Meet the weightless FOSMET R21 Smart Ring with a 100% FREE lifetime App.";
      } else if (currentProductId === "e82") {
        hookText = "Wait—these minimalist cloud-soft headphones hide a stabilized 8MP POV camera, 40mm cinema bass, AND 160+ language AI translation? Meet FOSMET E82.";
      } else if (currentProductId === "cs2pro") {
        hookText =
          params.language === "it"
            ? "【FOSMET CS2PRO】AMOLED 1,85\" anti-impronte, 423+ quadranti DIY, doppio cinturino metallo+silicone, chiamate BT 5.3 e 5 ATM!"
            : params.language === "fr"
            ? "【FOSMET CS2PRO】Écran AMOLED 1,85\" anti-traces, 423+ cadrans DIY, double bracelet métal+silicone, appels BT 5.3 et étanche 5 ATM !"
            : params.language === "de"
            ? "【FOSMET CS2PRO】1,85\" AMOLED Anti-Fingerprint, 423+ DIY-Zifferblätter, Metall- & Silikonarmband, BT-5.3-Calls & 5 ATM!"
            : "【FOSMET CS2PRO】Pantalla AMOLED 1.85\" anti-huellas, 423+ esferas DIY, doble correa metal+silicona, llamadas BT 5.3 y 5 ATM.";
      } else if (currentProductId === "s01") {
        hookText = "Can't sleep with bulky earbuds or smartwatches? FOSMET S01 combines built-in white noise, Bluetooth music, forehead HR & sleep tracking, and 3-button blind control in one breathable black eye mask.";
      } else if (currentProductId === "hm10") {
        hookText = "【ガチ検証】L1+L5デュアルGPS・オフライン地図・GPXルート導入・気圧高度計・500mAh最大12日・ローカル音楽再生まで全部入り！FOSMET HM10がアウトドア時計の価格破壊レベル";
      }

      const fullTitle = currentActiveTags ? `${hookText} ${currentActiveTags}` : hookText;
      setPreviewItem({
        id: "demo",
        productId: currentProductId,
        title: fullTitle,
        hook: hookText,
        tags: currentActiveTags,
        angle: "全维黄金配比",
        angleCategory: "efficiency",
        targetAudience: "全年龄受众",
        charCount: fullTitle.length,
        hookCharCount: hookText.length,
        language: params.language,
        createdAt: new Date().toISOString(),
      });
    }
    setIsPreviewOpen(true);
  }, [titles, params.customTags, params.language, currentProduct, currentProductId]);

  const favoritesSet = useMemo(() => new Set(favorites.map((f) => f.title)), [favorites]);
  const activeTags =
    params.customTags !== undefined
      ? params.customTags
      : getDefaultTagsForProduct(currentProductId, params.language);

  return (
    <div className="min-h-screen bg-transparent text-white/90 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-white antialiased relative overflow-x-hidden">
      {/* Interactive Raytraced Atmosphere with Particle Trails & Shockwaves */}
      <InteractiveAtmosphere theme={getThemeColorName()} />

      {/* Header */}
      <div className="relative z-10">
        <Header
          currentProductId={currentProductId}
          onSelectProduct={handleSelectProduct}
          favoritesCount={favorites.length}
          currentLanguage={params.language}
          onOpenFavorites={() => setIsFavoritesOpen(true)}
          onOpenCheatsheet={() => setIsCheatsheetOpen(true)}
          onOpenPreviewDemo={handleOpenPreviewDemo}
          onOpenChat={() => setIsChatOpen(true)}
          onOpenRadar={() => setIsRadarOpen(true)}
        />
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 max-w-[1720px] 2xl:max-w-[1840px] w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 py-4 sm:py-6">
        {/* Control & Engine Configuration Panel */}
        <ControlPanel
          params={params}
          onChangeParams={handleChangeParams}
          onGenerate={() => handleGenerate()}
          isLoading={isLoading}
          totalCount={titles.length}
        />

        {/* Real-time Telemetry & High-Impact Quick Ribbon */}
        <div className="my-5 flex flex-wrap items-center justify-between gap-3 p-3.5 sm:px-5 rounded-[22px] bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
          <div className="flex items-center gap-3 flex-wrap">
            <ModelStatusBadge
              modelUsed={modelUsed}
              latencyMs={latencyMs}
              source={generationSource}
              isGenerating={isLoading}
            />
            <div className="hidden lg:flex items-center gap-2 text-xs text-white/50 font-mono">
              <span>5-秒完播率预估模型:</span>
              <span className="text-emerald-400 font-bold font-sans flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> +38.6% 破圈率
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setIsRadarOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[14px] bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/30 text-purple-200 hover:text-white text-xs font-bold transition-all cursor-pointer shadow-sm shadow-purple-500/20 physic-spring-tap"
              title="打开竞品爆款雷达洞察 (社媒热词 + 标签指标 + 竞品反制)"
            >
              <Radar className="w-3.5 h-3.5 text-purple-400" />
              <span>竞品爆款雷达</span>
            </button>
          </div>
        </div>

        {/* Generated Titles Gallery */}
        <TitleList
          titles={titles}
          onCopySingle={handleCopySingle}
          onCopyMultiple={handleCopyMultiple}
          onToggleFavorite={handleToggleFavorite}
          onOpenPreview={handleOpenPreview}
          onOpenMultiPlatform={(item) => {
            setMultiPlatformItem(item);
            setIsMultiPlatformOpen(true);
          }}
          onOpenABTesting={(item) => {
            setAbTitleA(item || titles[0] || null);
            setAbTitleB(titles.find((t) => t.id !== (item?.id || titles[0]?.id)) || titles[1] || null);
            setIsABTestingOpen(true);
          }}
          onOpenStoryboard={(item) => {
            setStoryboardTitle(item);
          }}
          favoritesSet={favoritesSet}
          onExportTxt={(titles) =>
            exportTitlesAsTxt(titles, `FOSMET_${currentProduct.model}_TikTok_Titles.txt`)
          }
          onExportCsv={(titles) =>
            exportTitlesAsCsv(titles, `FOSMET_${currentProduct.model}_TikTok_Titles.csv`)
          }
          onExportJson={(titles) =>
            exportTitlesAsJson(titles, `FOSMET_${currentProduct.model}_TikTok_Titles.json`)
          }
          generationSource={generationSource}
        />

        {/* Refined Metadata Overview Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <TiltGlassCard themeColor={getThemeColorName()} className="p-4 sm:p-5">
            <span className="text-[10px] text-white/40 uppercase tracking-wider block mb-1 font-semibold">
              当前推广产品
            </span>
            <div className="text-xs sm:text-sm font-mono text-white/90 flex items-center gap-1.5">
              <strong className={getProductColor()}>{currentProduct.name}</strong>
              <span className="text-white/40">• {currentProduct.japaneseType}</span>
            </div>
          </TiltGlassCard>

          <TiltGlassCard themeColor={getThemeColorName()} className="p-4 sm:p-5">
            <span className="text-[10px] text-white/40 uppercase tracking-wider block mb-1 font-semibold">
              单次输出规格
            </span>
            <div className={`text-xs sm:text-sm font-mono ${getProductColor()} flex items-center gap-1.5`}>
              <Sparkles className="w-4 h-4" />
              <span>50 组独一无二高转化文案 (含前置钩子+标签)</span>
            </div>
          </TiltGlassCard>

          <TiltGlassCard themeColor={getThemeColorName()} className="p-4 sm:p-5">
            <span className="text-[10px] text-white/40 uppercase tracking-wider block mb-1 font-semibold">
              挂载营销标签
            </span>
            <div className={`text-xs sm:text-sm font-mono ${getProductColor()} truncate block`}>
              {activeTags || "(未挂载标签)"}
            </div>
          </TiltGlassCard>
        </div>
      </main>

      {/* Refined Luxury Footer */}
      <footer className="relative z-10 border-t border-white/[0.08] acrylic-glass py-6 mt-10 text-xs text-white/40">
        <div className="max-w-[1720px] 2xl:max-w-[1840px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white/90 font-mono">FOSMET Matrix</span>
            <span className="text-white/20">/</span>
            <span>TikTok 跨境短视频高转化内容工坊 (22 款核心爆款矩阵全覆盖)</span>
          </div>
          <div className={`font-mono text-xs ${getProductColor()} select-all`}>
            {activeTags}
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <TikTokPreviewModal
        item={previewItem}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onCopy={handleCopySingle}
      />

      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        onRemoveFavorite={handleToggleFavorite}
        onCopySingle={handleCopySingle}
        onCopyAllFavorites={handleCopyMultiple}
        onExportTxt={(titles) =>
          exportTitlesAsTxt(titles, `FOSMET_${currentProduct.model}_Favorites.txt`)
        }
        onExportCsv={(titles) =>
          exportTitlesAsCsv(titles, `FOSMET_${currentProduct.model}_Favorites.csv`)
        }
      />

      <ProductCheatsheetModal
        productId={currentProductId}
        isOpen={isCheatsheetOpen}
        onClose={() => setIsCheatsheetOpen(false)}
        onCopyTags={handleCopySingle}
      />

      {/* Gemini AI Multi-turn Chatbot Modal */}
      <GeminiChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        currentProduct={currentProduct}
        currentLanguage={params.language || "ja"}
        onApplyKeyword={(keyword) => {
          handleChangeParams({ customKeyword: keyword });
        }}
      />

      {/* Multi-Platform Matrix Publisher Modal */}
      <MultiPlatformExportModal
        isOpen={isMultiPlatformOpen}
        onClose={() => setIsMultiPlatformOpen(false)}
        titleItem={multiPlatformItem}
        product={currentProduct}
        onCopyText={(text) => {
          copyToClipboard(text);
          addToast("📋 已复制矩阵出海发布排版文案！", "success");
        }}
      />

      {/* A/B Testing Comparator Modal */}
      <ABTestingModal
        isOpen={isABTestingOpen}
        onClose={() => setIsABTestingOpen(false)}
        titles={titles}
        initialTitleA={abTitleA}
        initialTitleB={abTitleB}
        onCopyText={(text) => {
          copyToClipboard(text);
          addToast("📋 已复制对比文案！", "success");
        }}
      />

      {/* 竞品爆款雷达 Modal */}
      <TrendingRadarModal
        isOpen={isRadarOpen}
        onClose={() => setIsRadarOpen(false)}
        productId={currentProductId}
        productName={currentProduct.name}
        language={params.language}
        onApplyKeyword={(keyword) => {
          handleChangeParams({ customKeyword: keyword });
        }}
        onAddToast={addToast}
      />

      {/* TikTok 4 幕爆款分镜脚本 Studio Modal */}
      <StoryboardModal
        isOpen={!!storyboardTitle}
        onClose={() => setStoryboardTitle(null)}
        titleItem={storyboardTitle}
        productId={currentProductId}
        productName={currentProduct.name}
        language={params.language}
        onAddToast={addToast}
      />

      {/* Floating AI Assistant Quick Trigger (Bottom-Left, positioned cleanly above cosmic atmosphere buttons) */}
      <div className="fixed bottom-14 left-3 sm:left-4 z-40">
        <button
          id="floating-open-gemini-chat-button"
          type="button"
          onClick={() => setIsChatOpen(true)}
          className="group relative flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#0A1020]/90 hover:bg-[#0E162B] text-white border border-cyan-500/40 shadow-[0_4px_20px_rgba(6,182,212,0.25)] hover:shadow-[0_6px_28px_rgba(6,182,212,0.4)] backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          title="打开 AI 智能搜索 · 出海爆款智库 (全网实时检索常驻 · 现实客观对齐)"
        >
          <div className="relative flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-sm shadow-cyan-500/50">
            <Globe className="w-3.5 h-3.5 text-cyan-200 animate-pulse" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </div>
          <span className="text-xs font-bold tracking-wide text-cyan-200 group-hover:text-white font-sans">
            AI 搜索
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>现实对齐</span>
          </span>
        </button>
      </div>

      {/* Interactive Cyberpunk Pixel Animal Pet Companion */}
      <PixelPetCompanion
        currentProductId={currentProductId}
        lastAction={lastAction}
        onOpenChat={() => setIsChatOpen(true)}
        onCheer={() => {
          addToast("🐾 赛博萌宠向你传达了爆款好运能量！", "info");
        }}
        onApplyInspiration={(category, keyword) => {
          setParams((prev) => {
            const next = { ...prev, category, customKeyword: keyword };
            handleGenerate(next);
            return next;
          });
          addToast(`✨ 已应用桌宠灵感「${keyword}」，正在生成全新爆款矩阵！`, "success");
        }}
      />

      {/* Floating Toasts */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
