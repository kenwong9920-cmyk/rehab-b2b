/**
 * 分类页 SEO 覆盖 · 按 locale × category 精修
 *
 * 为什么单独一个文件而不是塞进 i18n：
 * - i18n 里的 categories.* 服务于全站导航、页脚、筛选条，一改全站跟着变；
 * - 这里只针对「已排在第 2 页、需要推首页」的个别分类页做定向优化，
 *   未填写的分类完全沿用 i18n 默认文案，零影响。
 *
 * 填写规则（与 scripts/audit.mjs 的 LIMIT 一致）：
 * - title ≤ 62 显示宽度（未含 BaseLayout 自动追加的 " | JinDa Rehab Medical"）
 *   本文件里的 title 是**不含品牌后缀**的部分，模板会自动补；
 * - description 120–165 显示宽度（含品牌后缀不影响 description）；
 * - intro / faqs 必须与页面可见内容严格一致 —— FAQPage schema 的答案必须能在页面上看到。
 *
 * 显示宽度 = CJK 算 2、ASCII 算 1，用脚本算，禁止目测。
 */
export interface CategoryFaq {
  q: string;
  a: string;
}

export interface CategorySeo {
  /**
   * 不含品牌后缀。**可省略** —— 页面已排在首页（1–10 位）时不改 meta，只补 intro / faqs，
   * 省略即回退到 i18n 默认 title，避免动到已有排名。
   */
  title?: string;
  /** 同上，省略则回退 i18n 默认 description */
  description?: string;
  /** 页面正文导语：给页面提供产品网格之外的实质内容与硬参数 */
  intro?: string;
  /** 渲染为页面可见 FAQ 区块，同时输出 FAQPage schema */
  faqs?: CategoryFaq[];
}

export const CATEGORY_SEO: Record<string, Record<string, CategorySeo>> = {
  en: {
    /*
     * GSC 实测（90 天 2026-07-27~10-25）：/en/products/category/bath-safety/ 54 展现 · 0 点击 · 加权 19.0 位
     * 是全站剩余的第 2 页页面里展现第二多的一页（仅次于手杖产品页 85 展现）。
     * 原 title 是模板生成的 "Bath & Shower Safety — Products"，"Products" 对采购者无信息量；
     * 改为承接 manufacturer 商业意图，H1 仍保留品类名 "Bath & Shower Safety"，不丢品类词。
     * description 首句给这一分类真正的差异化：1.3 kg 到 350 kg(770 lb) 的承重跨度 ——
     * 竞品通常只有 120–150 kg 一档。FAQ 全部取自已上线产品的真实规格，未编造任何数值。
     */
    'bath-safety': {
      title: 'Bath Safety Shower Chair Manufacturer',
      description:
        'From a 1.3 kg folding shower stool to a 350 kg (770 lb) bariatric chair, made in our Zhongshan plant: 5–7 height levels, aluminium or stainless frames. MOQ 30.',
      intro:
        'A range built around one variable: the load. It starts at a 1.3 kg folding stainless stool for home care and travel, steps through 150 kg aluminium chairs with foam armrests or flip-back leather backrests, and ends at two 350 kg (770 lb) extra-wide chairs with a 6-level flat-tube frame and a reinforced cross bar. Frames are AL6063 aluminium at 1.2 mm or powder-coated stainless steel, seats are blow-moulded HDPE or PU with drainage holes, and every model folds flat for storage.',
      faqs: [
        {
          q: 'What load ratings are available in this range?',
          a: 'Rated loads run from 120 kg to 350 kg (265 lb to 770 lb). The aluminium LM5101D and the flip-back LM5205CK are rated 150 kg (330 lb), the LM5106KD is rated 500 lb (227 kg), and the two extra-wide LM5109 stainless models are rated 350 kg (770 lb). These are static frame and seat figures, not medical device test results.',
        },
        {
          q: 'Which model is the lightest for home care and travel?',
          a: 'The LM5101KD-S folding stainless steel chair at 1.3 kg (2.9 lb), with a 51 × 40 cm seat and a 74–86 cm height range. The LM5101D bath stool is 1.9 kg and the LM3202KD chair with foam armrests is 3.2 kg.',
        },
        {
          q: 'How many height settings does each chair have?',
          a: 'Five to seven, set with push-button spring pins. The LM5205CK flip-back chair has 5 levels, the LM5101D and both LM5109 models have 6, and the LM5106KD has 7.',
        },
        {
          q: 'Are the frames rust-proof in a wet bathroom?',
          a: 'Aluminium alloy frames — AL6063 at a 1.2 mm to 1.4 mm wall — do not rust, and the stainless steel frames are powder-coated for permanent humidity. Seats are blow-moulded HDPE or PU with drainage holes, so water runs off instead of pooling.',
        },
        {
          q: 'What is the minimum order quantity and lead time?',
          a: 'MOQ is set per SKU and per colour: 30 units on the LM6108F foldable toilet chair, 100 on the LM5106KD and both LM5109 models, up to 500 on the LM5205CK and LM5205LK. Lead time is 15–30 days from order confirmation, and quotes are answered within 24 hours.',
        },
        {
          q: 'Which certifications ship with an order?',
          a: 'CE marking under EU MDR 2017/745 as a Class I manufacturer declaration, FDA registration, ISO 13485 and ISO 9001. Strength evidence on file for the LM5108 stool is to EN 12520:2024 and EN 1728:2012 — furniture seating standards, not medical device tests.',
        },
      ],
    },

    /*
     * en /walkers/ —— 6 个机型全部在库（3 成人 + 3 儿童）。
     * GSC 实测（28 天 2026-10-14~11-10）：7 展现 · 加权 5.3 位 · 0 点击。
     * 位置已在第 1 页前段，**因此 title 一字不动**（动 meta 有丢排名风险），只做加法：
     * 重写 description（原句复述品类 + "Products"，对采购者零信息量）、补 intro 与 6 条 FAQ。
     * 所有数值取自 en 产品 md（LM2002-S-W1 / LM2002-S / LM2002-S-W1-FS / LM2005B-S / LM2005T / LM2005L-S），
     * 未标注的项一律写 "not stated in the datasheet"，不编造。
     */
    walkers: {
      description:
        'Six folding walkers and rollators, built in Zhongshan: stainless steel frames, carbon fibre legs on the LM2005T, leather seat on the LM2002-S. MOQ 100, 15–30 days.',
      intro:
        'The range splits into three adult and three pediatric models. For adults: the LM2002-S-W1 two-wheel rollator with hand-operated brakes and a padded seat, the LM2002-S folding walker with a built-in leather seat, and the LM2002-S-W1-FS with an extended frame for tall users. For children: the LM2005B-S (black/yellow), the LM2005T with carbon fibre legs and a printed tube design, and the LM2005L-S with a height-adjustable folding frame. Every frame is powder-coated stainless steel; every model folds flat for transport.',
      faqs: [
        {
          q: 'Which walker and rollator models do you manufacture?',
          a: 'Six: the LM2002-S-W1 two-wheel rollator, the LM2002-S folding walker with leather seat, the LM2002-S-W1-FS extended-height walker, and the pediatric LM2005B-S, LM2005T and LM2005L-S.',
        },
        {
          q: 'What are the frames made of?',
          a: 'Powder-coated stainless steel on all six models. The LM2005T is the exception on its legs: they are carbon fibre, which cuts weight and does not corrode. The frame of the LM2005T stays powder-coated stainless steel.',
        },
        {
          q: 'Do you have walkers for children?',
          a: 'Three pediatric folding walkers: LM2005B-S in black and yellow, LM2005T with a printed tube design and carbon fibre legs, and LM2005L-S with a height-adjustable folding frame. All three are stainless steel and fold flat.',
        },
        {
          q: 'What is the minimum order quantity and lead time?',
          a: 'MOQ is 100 units per model across all six walkers and rollators. Lead time is 15–30 days from order confirmation, and quotes are answered within 24 hours.',
        },
        {
          q: 'Are load ratings published for these walkers?',
          a: 'No kg rating is stated in the datasheet for the six walker models — they are supplied as walking aids with a frame rated for adult or pediatric user weight, not as bariatric equipment. If your tender needs a stated maximum user weight, request it per model before ordering.',
        },
        {
          q: 'Which certifications and OEM options ship with an order?',
          a: 'CE marking under EU MDR 2017/745 as a Class I manufacturer declaration, FDA registration, ISO 13485 and ISO 9001. OEM covers frame colour, seat material and colour, grip shape, castor type and branded packaging, at the same 100-unit MOQ.',
        },
      ],
    },

    /*
     * en /walking-canes/ —— 22 个机型在库。
     * GSC 实测（近 28 天 2026-10-16~11-12）：2 展现 · 加权 65.0 位 · 0 点击。
     * 位次 65 说明不是 SERP 呈现问题而是相关性/内容厚度不足 → **不改 meta**（1–2 次展现无从评估，
     * 且本站已有两次「改已排名页反而掉」的先例），只做加法：补 intro 与 6 条 FAQ 扩大语义覆盖面。
     * 数值全部取自 en 产品 md（LM4914TA / LM4907 / LM4903TAZ / LM4907TAZ / LM4907TB / LM4907TCF /
     * LM4807TA / LM4205AS2 / LM4204TA…）；无载荷标注的机型一律写「no rating stated」，不编造。
     */
    'walking-canes': {
      intro:
        'The category carries 22 cane listings, and the specification that separates them is the shaft, not the handle. Carbon fibre runs from the LM4914TA at 120 g to the 1.2 mm-wall LM4903TAZ at 0.33 kg; the aluminium alloy end lands at the same 165 g net weight as the carbon LM4907. Every model that states a load rating states 100 kg. Height range runs 72 to 97.5 cm across ten push-button steps, and the four-section folding models pack down to 34–34.5 cm. Quad and tripod bases (LM4205AS2) and an LED-shaft cane (LM4904TA) cover the stability and night-use ends of the range.',
      faqs: [
        {
          q: 'What are the shafts and handles made of?',
          a: 'Shafts are 100% carbon fibre on the LM4914TA, LM4907TB, LM4907TCF and LM4907TAZ, 1.2 mm-wall carbon fibre on the LM4903TAZ and LM4904TAZ, and aluminium alloy on the LM4807TA and the LM4205AS2 quad cane. Handles are natural wood on the LM4907 and sapele wood on the LM4907TA-YH00042; the rest are moulded ergonomic grips.',
        },
        {
          q: 'How much do the canes weigh?',
          a: 'From 120 g on the LM4914TA to 0.75 kg on the LM4907TCF, which carries an armrest. Most carbon folding models sit at 165 g / 0.36 lb, and the aluminium LM4807TA matches that at 165 g.',
        },
        {
          q: 'What user weight is each cane rated for?',
          a: '100 kg on every model that publishes a rating in its datasheet — LM4907TAZ, LM4907TB, LM4907TCF, LM4903TAZ and YH00069. Several listings carry no stated maximum; if your tender needs a declared figure, request it per model before ordering.',
        },
        {
          q: 'What height range and how many settings?',
          a: 'Across the range the handle adjusts between 72 and 97.5 cm: 72–95.5 cm on the LM4907, 72–96.5 cm on the LM4807TA, 72.5–96.5 cm on the LM4907TA-YH00042 and 74.5–97.5 cm on the LM4907TCF. The adjustable models use ten push-button steps, tool-free.',
        },
        {
          q: 'How small do the folding models pack?',
          a: 'The four-section fold brings the LM4903TAZ to 34 cm and the LM4907TAZ to 34.5 cm; the YH00069 folds to roughly 14 inches. Folded canes travel in a 35 × 16 × 7.5 cm carton.',
        },
        {
          q: 'What is the MOQ, lead time and certification?',
          a: 'MOQ is 200 units per SKU, and 300 on the three folding models LM4908TA PLUS, LM4907TB and LM4907TCF. Lead time is 15–30 days from order confirmation. Documentation is CE marking under EU MDR 2017/745 as a Class I manufacturer declaration, FDA registration, ISO 13485 and ISO 9001; the LM4208TAZ is built to MZ/T 199-2023.',
        },
      ],
    },
  },
  de: {
    /*
     * GSC 实测（90 天）：/de/products/category/walkers/ 63 展现 · 0 点击 · 加权 11.1 位
     * 已可见的真实查询：faltrollator großhändler 7.0 / medizinischer faltrollator großhandel 7.0 /
     * großhandel faltrollator 9.0 / kinderrollatoren 19.0 / leichter faltrollator 30.0 / gehwagen 41.0
     * → 商业意图词组已在首页，但 title 里是 "Produkte"（无效修饰词），description 首句只是复述品类。
     *   改为「Großhandel」承接已排 7–9 位的采购意图，描述首句给承重/材质/起订/交期硬参数。
     */
    walkers: {
      title: 'Rollatoren & Gehwagen — Großhandel',
      description:
        'Sechs Rollatormodelle ab 100 Stück: Edelstahl-Rahmen, 2-Rad-Rollator mit Handbremse und gepolstertem Sitz, drei pädiatrische Gehwagen. Lieferung 15–30 Tage.',
      intro:
        'Als Rollator-Fabrik in Zhongshan fertigt JinDa sechs Rollator- und Gehwagen-Modelle: drei für Erwachsene — darunter der Edelstahl-Rollator LM2002-S mit Leder-Sitz und der LM2002-S-W1 mit zwei Rädern und Handbremse — sowie drei pädiatrische Faltrollatoren für Kinder in der Genesung. Alle Rahmen sind pulverbeschichteter Edelstahl, beim LM2005T mit Kohlefaserbeinen. Mindestbestellmenge 100 Stück pro Modell, Lieferzeit 15–30 Tage. Im deutschsprachigen Handel laufen dieselben Geräte je nach Radzahl und Faltbarkeit als Rollator, Faltrollator, Gehrollator, Seniorenrollator oder Gehwagen — für die Großhandelsanfrage gilt in allen Fällen dieselbe Rahmenplattform mit 100 Stück pro Modell.',
      faqs: [
        {
          q: 'Welche Rollatormodelle fertigt JinDa und für wen sind sie gedacht?',
          a: 'Sechs Modelle: der LM2002-S-W1 mit zwei Rädern, gepolstertem Sitz und Handbremse, der LM2002-S aus Edelstahl mit Leder-Sitz, der LM2002-S-W1-FS mit erhöhtem Gestell für große Erwachsene sowie die drei pädiatrischen Modelle LM2005B-S, LM2005T und LM2005L-S für Kinder.',
        },
        {
          q: 'Aus welchem Material sind die Rahmen?',
          a: 'Alle Rahmen sind pulverbeschichteter Edelstahl. Beim LM2005T bestehen zusätzlich die Beine aus Kohlefaser; das hält das Gestell leicht und korrosionsfrei.',
        },
        {
          q: 'Ab welcher Bestellmenge liefert JinDa?',
          a: '100 Stück pro Modell. Die Lieferzeit beträgt 15–30 Tage ab Auftragsbestätigung, die Angebotsantwort erfolgt innerhalb von 24 Stunden.',
        },
        {
          q: 'Welche Zertifikate liegen der Lieferung bei?',
          a: 'CE-Kennzeichnung nach EU MDR 2017/745, FDA-Registrierung, ISO 13485 und ISO 9001. Die Nachweise sind Teil des Dokumentenpakets.',
        },
        {
          q: 'Welche Anpassungen sind im OEM-Geschäft möglich?',
          a: 'Rahmenfarbe, Sitzmaterial und Sitzfarbe, Griffdesign, Radtyp sowie Verpackung mit eigenem Branding. Der Mindestauftrag bleibt bei 100 Stück pro Modell.',
        },
        {
          q: 'Sind die Rollatoren für drinnen und draußen geeignet?',
          a: 'Der LM2002-S-W1 läuft auf Gummirädern über Teppich, Fliesen und Außenflächen. Die Faltmodelle mit Gummifüßen sind für den Innenbereich und befestigte Wege ausgelegt.',
        },
      ],
    },

    /*
     * de /toilet-safety/ —— 4 个机型全部在库（LM112H / LM135A-WY / LM1101 / LM1103-S）。
     * GSC 实测（28 天 2026-10-14~11-10）：3 展现 · 加权 5.0 位（前 28 天 1 展现 / 19.0）。
     * 位置已在前 5，**title / description 一字不动**，只补 intro 与 6 条德语 FAQ —— 目的是拿富摘要，
     * 不是改排名。德语是本站排名最好的语种（62 展现 / 加权 10.0），这项属于低成本加固。
     * 数值全部取自 de 产品 md；只有 LM135A-WY 有 150 kg 与 4 kg 的公开数据，其余机型
     * 数据表未给 kg 值 —— FAQ 里明写「keine kg-Angabe im Datenblatt」，不编造。
     */
    'toilet-safety': {
      intro:
        'Vier Modelle für dasselbe Problem, aber drei verschiedene Bauarten: der erhöhte Toilettenstuhlrahmen LM112H (Aufsatzrahmen, der den Sitz anhebt und das Aufstehen aus der Hocke verkürzt), der höhenverstellbare Haltegriff LM135A-WY aus verchromtem Stahl mit 150 kg Belastbarkeit und 4 kg Eigengewicht, der lila WC-Sicherheitsgriff LM1101 mit rutschfestem Griffprofil sowie der WC-Sicherheitsgriff LM1103-S aus mattem Edelstahl mit gepolsterter Griffauflage und Doppelklemmen zur werkzeugfreien Montage. Beide Griffe werden ohne Bohren am WC-Becken klemmend befestigt.',
      faqs: [
        {
          q: 'Welche Produkte umfasst die Kategorie WC-Sicherheit?',
          a: 'Vier Modelle: LM112H (erhöhter Toilettenstuhlrahmen), LM135A-WY (höhenverstellbarer Haltegriff, verchromter Stahl), LM1101 (rutschfester WC-Sicherheitsgriff, lila) und LM1103-S (WC-Sicherheitsgriff aus mattem Edelstahl mit gepolsterter Griffauflage).',
        },
        {
          q: 'Wie hoch ist die Belastbarkeit der Modelle?',
          a: 'Für den Haltegriff LM135A-WY sind 150 kg maximale Belastung und 4 kg Eigengewicht im Datenblatt angegeben. Für LM112H, LM1101 und LM1103-S nennt das Datenblatt keine kg-Angabe — fordern Sie den Wert modellbezogen an, bevor Sie eine Ausschreibung damit bestücken.',
        },
        {
          q: 'Muss für die Montage gebohrt werden?',
          a: 'Nein. Der LM1103-S wird mit einem Doppelklemmsystem werkzeugfrei am Becken befestigt, der LM135A-WY ebenfalls werkzeugfrei montiert, und der LM1101 lässt sich werkzeugfrei einstellen und anbringen. Kein Modell dieser Kategorie verlangt Bohrlöcher im Fliesenbelag.',
        },
        {
          q: 'Wie hoch ist der Mindestauftrag und die Lieferzeit?',
          a: 'Der Mindestauftrag liegt modellabhängig bei 50 Stück (LM112H), 100 Stück (LM135A-WY und LM1103-S) oder 300 Stück (LM1101). Die Lieferzeit beträgt 15–30 Tage ab Auftragsbestätigung, Angebote werden innerhalb von 24 Stunden beantwortet.',
        },
        {
          q: 'Welche Nachweise liegen bei?',
          a: 'CE-Kennzeichnung nach EU MDR 2017/745 als Herstellererklärung für Klasse I, FDA-Registrierung, ISO 13485 und ISO 9001. Die Dokumente gehen als Paket mit der Lieferung.',
        },
        {
          q: 'Lässt sich die Farbe an das Bad anpassen?',
          a: 'Ja. Angeboten werden Rahmenfarbe, Griffmaterial und Griffdesign, Logodruck und Verpackung mit eigenem Branding. Der Mindestauftrag pro Modell bleibt dabei unverändert.',
        },
      ],
    },

    /*
     * de /crutches/ —— 21 个机型在库。
     * GSC 实测（28 天 2026-11-01~11-14）：1 展现 · 加权 7.0 位。
     * 位次已在前 10，但展现量极小 —— 属「已排上首页却没语义面积」的形态，
     * 因此 **title / description 一字不动**，只补 intro 与 6 条德语 FAQ（只做加法）。
     * 数值全部取自 de 产品 md：LM4401 碳纤维前臂拐 1,13 kg/对、100 kg、91–118 cm、12 档、
     * 折叠 44,5 × 15 × 17 cm；YC8200C 前臂拐 0,49 kg、10 档；LM4206 青少年腋拐 0,95 kg、95–155 cm；
     * 腋下拐（dreiteiliges Faltdesign）折叠长度 45 cm。其余机型数据表无 kg 值 → 明写「keine kg-Angabe」。
     */
    crutches: {
      intro:
        '21 Modelle in drei Bauarten: Achselgehstützen (Führung unter der Achsel), Unterarmgehstützen (Manschette am Unterarm) und Doppelstützen für Erwachsene. Alle Rahmen bestehen aus Aluminiumlegierung mit ergonomisch konturierten Griffen. Die Kohlefaser-Unterarmstütze LM4401 wiegt 1,13 kg pro Paar und ist mit 100 kg angegeben, die Unterarmstütze YC8200C mit 0,49 kg, die Jugend-Achselstütze LM4206 mit 0,95 kg bei 95–155 cm Höhenbereich. Mindestbestellmenge 100 bis 500 Stück je Modell, Lieferzeit 15–30 Tage.',
      faqs: [
        {
          q: 'Welche Bauarten von Gehstützen fertigt JinDa?',
          a: 'Drei Bauarten über 21 Modelle: Achselgehstützen mit Auflage unter der Achsel (darunter LM4206S2, LM4206 für Jugendliche und die dreiteilig faltbare Ausführung mit 45 cm Faltlänge), Unterarmgehstützen mit Manschette am Unterarm (YC8200C, LM4401 aus Kohlefaser, LM4402) sowie Doppelstützen für Erwachsene. Alle Rahmen sind Aluminiumlegierung, beim LM4401 Kohlefaser mit 1,2 mm Wandstärke.',
        },
        {
          q: 'Wie schwer sind die Gehstützen?',
          a: 'Die Kohlefaser-Unterarmstütze LM4401 wiegt 1,13 kg pro Paar, die Unterarmstütze YC8200C 0,49 kg und die Jugend-Achselstütze LM4206 0,95 kg. Für die übrigen Modelle nennt das Datenblatt kein Gewicht — fordern Sie den Wert modellbezogen an, wenn Sie ihn für die Ausschreibung brauchen.',
        },
        {
          q: 'Welche maximale Belastung ist angegeben?',
          a: 'Für die Kohlefaser-Unterarmstütze LM4401 sind 100 kg maximale Belastung im Datenblatt angegeben. Für alle anderen Modelle dieser Kategorie enthält das Datenblatt keine kg-Angabe; wir nennen Ihnen den Wert auf Anfrage modellbezogen, statt eine Zahl zu schätzen.',
        },
        {
          q: 'Welche Höhenbereiche und Verstellstufen gibt es?',
          a: 'Der LM4401 deckt 91–118 cm in 12 Stufen ab, die Jugend-Achselstütze LM4206 95–155 cm, die Unterarmstütze YC8200C bietet 10 Höhenstufen, der LM4206S2 ist mehrstufig verstellbar. Damit lassen sich Erwachsenen-, Jugend- und Kindergrößen in einer Bestellung abdecken.',
        },
        {
          q: 'Lassen sich die Gehstützen für den Versand falten?',
          a: 'Ja, zwei Modelle: der LM4401 hat ein Faltmaß von 44,5 × 15 × 17 cm, die faltbare Achselgehstütze ein dreiteiliges Faltdesign mit 45 cm Faltlänge. Beide senken das Packvolumen deutlich, was sich bei Sammelcontainern auf die Frachtkosten auswirkt. Die übrigen Modelle werden montiert geliefert.',
        },
        {
          q: 'Mindestbestellmenge, Lieferzeit und Nachweise?',
          a: 'Der Mindestauftrag liegt modellabhängig zwischen 100 und 500 Stück, die Lieferzeit beträgt 15–30 Tage ab Auftragsbestätigung, Angebote beantworten wir innerhalb von 24 Stunden. Beigefügt sind CE-Kennzeichnung nach EU MDR 2017/745 als Herstellererklärung für Klasse I, FDA-Registrierung, ISO 13485 und ISO 9001.',
        },
      ],
    },

    /*
     * de /walking-canes/ —— 22 个机型在库。
     * GSC 实测（28 天 2026-11-01~11-14）：1 展现 · 加权 44.0 位
     * → 落在第 5 页，属「页面存在但标题不承接查询」，因此这里 meta 也改：
     * 原 title 是模板生成的 "Gehstöcke — Produkte"，"Produkte" 对采购者零信息量，
     * 改为承接 Großhandel 采购意图并保留品牌语种里真实的材质词 Kohlefaser（德语区也搜 Carbon）。
     * 数值取自 de 产品 md：LM4914TA 120 g / 72–95 cm；LM4907TAZ 0,36 kg / 100 kg / 折叠 34,5 cm /
     * 管径 22,2 与 19,1 mm / 玫瑰木柄；LM4807TA 铝 165 g / 5 档 / 72–96,5 cm；MOQ 200–300。
     */
    'walking-canes': {
      title: 'Gehstöcke aus Kohlefaser — Großhandel',
      description:
        '22 Gehstock-Modelle ab 200 Stück: Kohlefaser ab 120 g, Aluminium mit 5 Höhenstufen, Faltsysteme mit 34,5 cm Packmaß, Höhen 72–96,5 cm. Lieferung 15–30 Tage.',
      intro:
        '22 Modelle in zwei Materialien: Kohlefaser und Aluminiumlegierung. Der LM4914TA wiegt 120 g bei 72–95 cm Höhenbereich, der LM4907TAZ 0,36 kg bei 100 kg angegebener Belastung und 34,5 cm Faltlänge, der LM4807TA aus Aluminium 165 g mit 5 Höhenstufen und 72–96,5 cm. Die Griffe gibt es in Ergonomie-, T- und D-Form, auf Wunsch in Rosenholz oder Sapeli; alle Modelle laufen auf rutschfesten Gummikappen. Mindestbestellmenge 200 bis 300 Stück je Modell, Lieferzeit 15–30 Tage.',
      faqs: [
        {
          q: 'Welche Gehstock-Modelle fertigt JinDa?',
          a: '22 Modelle, unterteilt nach Material und Bauart: Kohlefaser und Aluminiumlegierung, faltbar und durchgehend, mit D-Griff, T-Griff, Ergonomiegriff oder Holzgriff. Beispiele sind der LM4914TA mit 120 g, der faltbare LM4907TAZ mit 34,5 cm Packmaß, der LM4807TA aus Aluminium mit 5 Höhenstufen und der LM4908TA PLUS als faltbarer Reisegehstock mit ergonomischem T-Griff.',
        },
        {
          q: 'Wie leicht ist der leichteste Gehstock?',
          a: 'Der LM4914TA aus vollständiger Kohlefaser wiegt 120 g bei einem Höhenbereich von 72–95 cm. Die Aluminiumausführung LM4807TA wiegt 165 g, der faltbare Carbonstock LM4907TAZ 0,36 kg. Leichtgewicht ist bei Gehstöcken der direkte Hebel für die Akzeptanz beim Endnutzer.',
        },
        {
          q: 'Welche Belastung ist angegeben?',
          a: 'Für den LM4907TAZ sind 100 kg maximale Belastung im Datenblatt angegeben. Für die übrigen Modelle dieser Kategorie enthält das Datenblatt keine kg-Angabe — wir nennen den Wert modellbezogen auf Anfrage, statt eine Zahl zu schätzen.',
        },
        {
          q: 'Welche Modelle eignen sich für Reise und Versand?',
          a: 'Der LM4907TAZ faltet auf 34,5 cm, der LM4908TA PLUS ist als faltbarer Reisegehstock mit ergonomischem T-Griff und rutschfesten Gummikappen ausgeführt. Beide passen in Handgepäck und senken das Packvolumen bei Sammelcontainern; die übrigen Modelle werden durchgehend geliefert.',
        },
        {
          q: 'Welche Höhen und Verstellstufen gibt es?',
          a: 'Der LM4914TA deckt 72–95 cm ab, der LM4807TA 72–96,5 cm in 5 Höhenstufen, der faltbare LM4908TA PLUS ist mehrfach höhenverstellbar. Damit sind Körpergrößen von etwa 1,50 m bis 1,90 m abgedeckt; für Zwischengrößen empfehlen wir den mehrstufig verstellbaren Faltstock.',
        },
        {
          q: 'Mindestbestellmenge, Lieferzeit und Nachweise?',
          a: 'Der Mindestauftrag liegt bei 200 Stück, bei einigen Modellen bei 300 Stück; die Lieferzeit beträgt 15–30 Tage ab Auftragsbestätigung, Angebote beantworten wir innerhalb von 24 Stunden. Beigefügt sind CE-Kennzeichnung nach EU MDR 2017/745 als Herstellererklärung für Klasse I, FDA-Registrierung, ISO 13485 und ISO 9001. OEM umfasst Rahmenfarbe, Griffmaterial und -form, Logodruck und Verpackung mit eigenem Branding.',
        },
      ],
    },
  },

  /*
   * ko /walking-aids/ —— 父分类，聚合 crutches(21) + walking-canes(22) = 43 个产品。
   * GSC 实测（近 14 天，2026-10-23~11-05 探针）：41 展现 · 0 点击 · 加权 15.9 位
   * → 韩语展现最高的单页，也是全站剩余「第 2 页」里最大的一块，且 43 个产品已在库。
   * 原 title/description 由模板生成（分类名 + "제품"），"제품" 对采购者零信息量；
   * 改为承接 도매(批发) / 제조 공장(工厂) 的采购意图，description 首句给 120 g–155 cm 的规格跨度。
   * FAQ 全部取自已上线 SKU 的真实规格；LM4201/LM4208 数据表无载荷值 → 明确写「표기 없음」，不编。
   */
  ko: {
    'walking-aids': {
      title: '목발·지팡이 도매 제조 공장 | OEM·ODM',
      description:
        'LM4914TA 카본 지팡이 120 g부터 겨드랑이 목발 95–155 cm까지 43종을 자체 공장에서 생산합니다. MOQ 100개, 15–30일 출고, CE 마킹·FDA 등록·ISO 13485.',
      intro:
        '진다(JinDa)는 중산 공장에서 목발 21종과 보행 지팡이 22종을 생산합니다. 프레임은 알루미늄 합금 또는 100% 카본파이버이며, LM4914TA 카본 지팡이는 120 g, LM4907TB는 0.42 kg, 겨드랑이 목발 LM4206은 0.95 kg, LM4208은 1.15 kg입니다. 높이는 지팡이 72–96.5 cm(10단), 겨드랑이 목발 95–155 cm, 전완 목발 91–118 cm(12단)까지 조절됩니다. 모델별 MOQ 100–500개, 납기 15–30일.',
      faqs: [
        {
          q: '어떤 목발과 지팡이를 생산하나요?',
          a: '목발 21종(겨드랑이·전완·팔꿈치형)과 보행 지팡이 22종, 총 43종입니다. 대표 모델은 겨드랑이 목발 LM4201·LM4208, 전완 목발 LM4202A·LM4401, 카본 지팡이 LM4907TB·LM4914TA입니다.',
        },
        {
          q: '프레임 재질과 무게는 어떻게 되나요?',
          a: '프레임은 알루미늄 합금 또는 100% 카본파이버입니다. LM4914TA 카본 지팡이는 120 g, LM4907TB는 0.42 kg, LM4206 겨드랑이 목발은 0.95 kg, LM4208은 1.15 kg, 전완 목발 LM4401은 1쌍 1.13 kg입니다.',
        },
        {
          q: '최대 하중은 얼마인가요?',
          a: '카본 지팡이 LM4907TB·LM4903TAZ·LM4914TA와 전완 목발 LM4401은 최대 100 kg, 이중 목발 LM4202B는 200 lb(약 90 kg)입니다. 알루미늄 겨드랑이 목발 LM4201·LM4208은 데이터시트에 하중 값이 표기되어 있지 않습니다.',
        },
        {
          q: '키에 맞춰 높이를 조절할 수 있나요?',
          a: '지팡이는 72–96.5 cm 구간에서 10단, 겨드랑이 목발은 95–155 cm, 전완 목발 LM4401은 91–118 cm 구간에서 12단으로 조절됩니다. 모두 버튼식 스프링 핀 방식이라 공구 없이 조절할 수 있습니다.',
        },
        {
          q: 'MOQ와 납기는 어떻게 되나요?',
          a: '모델별 MOQ는 100–500개입니다. 대부분 200개, LM4201·LM4202A·LM4202B는 300개, 아마핏 서포트 목발과 이중 지팡이 서포트는 500개입니다. 납기는 주문 확정 후 15–30일이며 견적은 24시간 이내에 회신합니다.',
        },
        {
          q: '인증과 OEM 대응 범위는 어떻게 되나요?',
          a: 'EU MDR 2017/745에 따른 CE 마킹(Class I 제조사 자기선언), FDA 등록, ISO 13485, ISO 9001 문서가 제공됩니다. OEM은 프레임 색상, 손잡이 재질(천연 로즈우드·PP), 팁 교체, 브랜드 포장까지 가능하며 MOQ는 모델당 100개부터입니다.',
        },
      ],
    },

    /*
     * ko /bath-safety/ —— 14 个机型在库（샤워체어 · 샤워스툴 · 욕조의자 + 접이식 변기 의자 1）。
     * GSC 实测（近 28 天 2026-10-16~11-12）：1 展现 · 加权 2.0 位 · 0 点击。
     * 位次 2.0 但仅 1 次展现 → 相关性别已够，缺的是「可被更多查询命中」的语义面积。
     * 因此 **不改 meta**（无排名可护也无数据可评），只补 intro + 6 条韩语 FAQ。
     * 数值全部取自 ko 제품 md（LM5101D / LM5106KD / LM5109D-S / LM5109KD-S-SRB / LM5205CK / LM3202KD …），
     * 데이터시트에 하중 표기가 없는 기종은「표기 없음」으로 명시, 수치를 만들지 않음。
     */
    'bath-safety': {
      intro:
        '이 카테고리에는 샤워체어·샤워스툴·욕조의자 14종이 있습니다. 최대 하중은 150 kg(LM5101D·LM5205CK)에서 350 kg/770 lb(LM5109D-S·LM5109KD-S-SRB)까지이며, 500 lbs 기종(LM5106KD)은 알루미늄 1.4 mm 프레임에 배수홀이 있는 PU 좌판(42.5×32.5×3 cm)을 씁니다. 프레임은 AL6063 알루미늄 1.2 mm, 스테인리스, 아연도금 강판이고, 좌판은 HDPE 또는 PU 성형품이라 물이 고이지 않습니다. 자체 중량은 1.3 kg(LM5101KD-S)에서 3.2 kg(LM3202KD), 높이는 5~7단계로 조절됩니다. 접이식 변기 의자 LM6108F-2727(고탄소강, 150 kg)도 이 카테고리에 포함됩니다.',
      faqs: [
        {
          q: '최대 하중은 기종별로 어떻게 되나요?',
          a: '150 kg은 LM5101D와 LM5205CK, 120–150 kg은 LM5103D, 150 kg/330 lb는 LM5103KD, 300 lbs는 LM5109D-S-SRB, 350 kg/770 lb는 LM5109D-S와 LM5109KD-S-SRB, 500 lbs는 LM5106KD입니다. 데이터시트에 하중 표기가 없는 기종은 주문 전에 모델별로 확인해 주세요.',
        },
        {
          q: '프레임 소재와 두께는 어떻게 되나요?',
          a: 'AL6063 알루미늄 1.2 mm(LM3202KD·LM5101D·LM5103D)와 1.4 mm(LM5106KD), 백색 스테인리스(LM5109D-S·LM5109KD-S-SRB), 알루미늄·아연도금 강판 혼용(LM5103D)입니다. 알루미늄은 녹슬지 않고, 스테인리스는 분체 도장으로 습한 욕실 환경을 견딥니다.',
        },
        {
          q: '좌판에 물이 고이지 않나요?',
          a: '좌판은 배수홀이 뚫린 HDPE 블로우 성형품이거나 PU 성형품입니다. LM5106KD는 PU 좌판 42.5×32.5×3 cm에 배수홀이 있고, 등받이는 38.5×19.5×2.5 cm 2단 구조입니다.',
        },
        {
          q: '높이 조절은 몇 단계인가요?',
          a: '5~7단계이며 푸시버튼 스프링핀 방식입니다. LM5205CK는 5단계, LM5101D와 LM5109 두 기종은 6단계, LM5106KD는 7단계입니다.',
        },
        {
          q: 'MOQ와 납기는 어떻게 되나요?',
          a: 'SKU·색상별로 30개(LM6108F-2727)에서 500개(LM5205LK·LM5205CK)까지입니다. LM5206K-S·LM5109-D-S는 50개, LM5106KD·LM5109D-S·LM5109D-S-SRB·LM5109KD-S-SRB는 100개, LM5101KD-S는 200개, LM3202KD·LM5101D·LM5103D·LM5103KD는 300개입니다. 납기는 주문 확정 후 15–30일입니다.',
        },
        {
          q: '인증과 강도 시험 근거는 무엇인가요?',
          a: 'EU MDR 2017/745에 따른 CE 마킹(Class I 제조사 자기선언), FDA 등록, ISO 13485, ISO 9001입니다. LM5108 스툴의 강도 근거는 EN 12520:2024와 EN 1728:2012이며, 이는 가구용 좌석 기준이지 의료기기 시험이 아닙니다.',
        },
      ],
    },
  },

  /*
   * ja /walkers/ —— 6 个机型全部在库。
   * GSC 实测（近 14 天）：10 展现 · 加权 8.4 位 → 位置已在首页边缘，问题在 SERP 呈现与点击，不在相关性。
   * 因此 title 保留分类词（歩行器）并补 卸売製造元 / OEM，FAQ 用富摘要抢点击；正文语言本身已是日语。
   */
  ja: {
    walkers: {
      title: '歩行器・ロレーター 卸売製造元・OEM対応',
      description:
        'ステンレス製歩行器から2輪ロレーターまで6機種を中山工場で製造。LM2005Tは脚部カーボン、シート付き折りたたみ、MOQ 100台、納期15–30日、CE・FDA・ISO 13485。',
      intro:
        '金达（JinDa）は中山工場で歩行器・ロレーター6機種を製造しています。大人用は3機種 —— ハンドブレーキとパッド入りシートを備えた2輪ロレーター LM2002-S-W1、レザーシート内蔵のステンレス折りたたみ式 LM2002-S、高身長向けに設計した LM2002-S-W1-FS —— 、小児用は折りたたみ式3機種（LM2005B-S、LM2005T、LM2005L-S）です。フレームは粉体塗装ステンレス、LM2005T は脚部にカーボンファイバーを使用しています。MOQ は1モデル100台、納期は15–30日です。',
      faqs: [
        {
          q: 'どのような歩行器・ロレーターを製造していますか？',
          a: '大人用3機種と小児用3機種の計6機種です。LM2002-S-W1 は2輪ロレーターでハンドブレーキとパッド入りシート付き、LM2002-S はレザーシート内蔵のステンレス折りたたみ式、LM2002-S-W1-FS は高身長向けの延長フレーム仕様です。',
        },
        {
          q: 'フレームの素材は何ですか？',
          a: 'フレームは粉体塗装ステンレススチールです。小児用 LM2005T はフレームが粉体塗装ステンレス、脚部がカーボンファイバー製で、軽量かつ腐食しない構成です。',
        },
        {
          q: '小児用の歩行器はありますか？',
          a: '3機種あります。LM2005B-S（ブラック／イエロー）、LM2005T（プリントデザイン、脚部カーボン）、LM2005L-S（折りたたみ・高さ調整式）で、いずれもステンレスフレームの折りたたみ式です。',
        },
        {
          q: 'MOQ と納期を教えてください。',
          a: 'MOQ は1モデル100台です。納期は注文確定後15–30日、見積回答は24時間以内です。',
        },
        {
          q: 'どのような認証が付きますか？',
          a: 'EU MDR 2017/745 に基づく CE マーキング（Class I の製造者自己宣言）、FDA 登録、ISO 13485、ISO 9001 です。書類一式は出荷時に同梱できます。',
        },
        {
          q: 'OEM ではどこまでカスタマイズできますか？',
          a: 'フレームの色、シートの素材と色、グリップ形状、キャスターの種類、ロゴ入り梱包まで対応します。MOQ は1モデル100台のままです。',
        },
      ],
    },

    /*
     * ja /toilet-safety/ —— 4 个机型在库（高位トイレ用フレーム + 手すり 3）。
     * GSC 实测（近 28 天 2026-10-16~11-12）：1 展现 · 加权 6.0 位 · 0 点击。
     * 位次 6.0 已在首页、但仅 1 次展现 → 同样是「语义面积不足」，不是 SERP 呈现问题。
     * 因此 **不改 meta**，只补 intro + 6 条日语 FAQ。
     * 数值全部取自 ja 製品 md（LM135A-WY / LM1103-S / LM1101 / LM112H）；
     * 荷重がデータシートに無い機種は「記載なし」と明記し、数値を作らない。
     */
    'toilet-safety': {
      intro:
        'トイレ用手すり・補助フレーム4機種を中山工場で製造しています。LM135A-WY はクロームメッキ鋼の手すりで重量4 kg、最大荷重150 kg、1年保証付きです。LM1103-S はクリーム色マットステンレス鋼に布張りクッショングリップを巻き、二重クランプ式で工具なしで取り付けられます。LM1101 は高さ調整式で滑り止めグリップ付き、LM112H は高さ調整できる高位トイレ用フレームです。MOQ は機種ごとに50〜300台、納期は注文確定後15〜30日です。',
      faqs: [
        {
          q: '最大荷重はどのくらいですか？',
          a: 'LM135A-WY は最大荷重150 kgです。LM1103-S・LM1101・LM112H はデータシートに荷重値の記載がないため、入札や仕様書で最大使用者体重の明示が必要な場合は、発注前に機種ごとにご確認ください。',
        },
        {
          q: '取り付けは工具が必要ですか？',
          a: 'LM1103-S は二重クランプ式で、工具を使わずに取り付けられます。LM1101 は高さ調整式の手すり、LM112H は高さ調整式の高位トイレ用フレームで、いずれも既存の便器まわりに設置する前提の設計です。',
        },
        {
          q: '素材は何ですか？',
          a: 'LM135A-WY はクロームメッキ鋼、LM1103-S はクリーム色マットステンレス鋼に布張りクッションのグリップ、LM1101 は滑り止めグリップ付きの手すりです。ステンレスとクロームメッキは浴室の湿気に耐える仕上げです。',
        },
        {
          q: '高さ調整はできますか？',
          a: 'LM1101 は高さ調整式の手すり、LM112H は調整式・人間工学設計の高位トイレ用フレームです。LM1103-S と LM135A-WY は固定位置での取り付けを前提としています。',
        },
        {
          q: 'MOQ と納期を教えてください。',
          a: 'MOQ は LM112H が50台、LM135A-WY と LM1103-S が100台、LM1101 が300台です。納期は注文確定後15〜30日、見積回答は24時間以内です。',
        },
        {
          q: 'どのような認証が付きますか？',
          a: 'EU MDR 2017/745 に基づく CE マーキング（Class I の製造者自己宣言）、FDA 登録、ISO 13485、ISO 9001 です。書類一式は出荷時に同梱できます。',
        },
      ],
    },
  },

  /*
   * es /walkers/ —— 6 个机型全部在库。
   * GSC 实测（近 14 天）：10 展现 · 加权 24.9 位 → 在第 3 页，相关性与内容厚度都不足。
   * 因此不只是改 meta：补 intro（6 机型 + 材质 + MOQ）与 6 条西语 FAQ，扩大页面可被匹配的语义面积。
   */
  es: {
    walkers: {
      title: 'Fabricante de Andadores y Rollators',
      description:
        'Acero inoxidable y 6 modelos: andador plegable con asiento de piel, rollator de 2 ruedas con freno de mano y tres andadores pediátricos. MOQ 100 uds, 15–30 días.',
      intro:
        'JinDa fabrica en Zhongshan seis modelos de andadores y rollators: tres para adultos — el rollator de 2 ruedas LM2002-S-W1 con freno de mano y asiento acolchado, el andador plegable LM2002-S con asiento de piel integrado y el LM2002-S-W1-FS con chasis extendido para usuarios altos — y tres andadores pediátricos plegables (LM2005B-S, LM2005T, LM2005L-S). Los chasis son de acero inoxidable con pintura en polvo; el LM2005T lleva las patas de fibra de carbono. MOQ 100 unidades por modelo, entrega en 15–30 días.',
      faqs: [
        {
          q: '¿Qué modelos de andadores y rollators fabrican?',
          a: 'Seis modelos: el rollator de 2 ruedas LM2002-S-W1 con freno de mano y asiento acolchado, el andador plegable LM2002-S de acero inoxidable con asiento de piel, el LM2002-S-W1-FS de altura extendida para adultos altos y los tres pediátricos LM2005B-S, LM2005T y LM2005L-S.',
        },
        {
          q: '¿De qué material es el chasis?',
          a: 'Todos los chasis son de acero inoxidable con pintura en polvo. En el LM2005T las patas son de fibra de carbono, lo que reduce el peso y evita la corrosión.',
        },
        {
          q: '¿Hay modelos para niños?',
          a: 'Sí, tres: LM2005B-S (negro/amarillo), LM2005T (diseño impreso, patas de carbono) y LM2005L-S (plegable y con altura ajustable). Los tres son plegables y de acero inoxidable.',
        },
        {
          q: '¿Cuál es el pedido mínimo y el plazo de entrega?',
          a: 'MOQ de 100 unidades por modelo. El plazo es de 15–30 días desde la confirmación del pedido y la cotización se responde en menos de 24 horas.',
        },
        {
          q: '¿Qué certificaciones se entregan con el pedido?',
          a: 'Marcado CE según EU MDR 2017/745 como declaración del fabricante de Clase I, registro FDA, ISO 13485 e ISO 9001. El paquete documental acompaña al envío.',
        },
        {
          q: '¿Se puede personalizar el producto en régimen OEM?',
          a: 'Sí: color del chasis, material y color del asiento, diseño del puño, tipo de rueda y embalaje con su marca. El MOQ se mantiene en 100 unidades por modelo.',
        },
      ],
    },
  },

  /*
   * fr /walkers/ —— 6 个机型全部在库（3 成人 + 3 儿童）。
   * GSC 实测（28 天 2026-10-14~11-10）：6 展现 · 加权 31.0 位（前 28 天 0 展现）
   * → 刚进索引就落在第 4 页，是最典型的「页面已存在、内容和标题都没承接查询」。
   * 因此这里 meta 也改（title 原为模板生成的 "Déambulateurs & Rollators — Produits"，
   * "Produits" 对采购者零信息量）：改为承接 fabricant / gros 的采购意图，保留两个品类词，
   * description 首句给材质与型号硬参数；另补 intro + 6 条法语 FAQ。
   * 数值取自 fr 产品 md（6 个型号 MOQ 均为 100 units），未标注项明写「non indiqué」，不编造。
   */
  fr: {
    walkers: {
      title: 'Fabricant de déambulateurs et rollators',
      description:
        'Six déambulateurs et rollators fabriqués à Zhongshan : châssis acier inoxydable, jambes carbone sur le LM2005T, siège cuir sur le LM2002-S. MOQ 100, 15–30 jours.',
      intro:
        "La gamme comprend trois modèles adultes et trois modèles enfants. Côté adultes : le rollator 2 roues LM2002-S-W1 avec freins à main et assise rembourrée, le déambulateur pliable LM2002-S à siège cuir intégré, et le LM2002-S-W1-FS à châssis surélevé pour utilisateurs de grande taille. Côté enfants : le LM2005B-S (noir/jaune), le LM2005T à jambes en fibre de carbone et tubes imprimés, et le LM2005L-S à hauteur réglable. Tous les châssis sont en acier inoxydable thermolaqué et tous les modèles se plient à plat.",
      faqs: [
        {
          q: 'Quels modèles de déambulateurs et rollators fabriquez-vous ?',
          a: 'Six modèles : le rollator 2 roues LM2002-S-W1, le déambulateur pliable LM2002-S à siège cuir, le LM2002-S-W1-FS à châssis surélevé, ainsi que les trois modèles pédiatriques LM2005B-S, LM2005T et LM2005L-S.',
        },
        {
          q: 'En quel matériau sont les châssis ?',
          a: "Acier inoxydable thermolaqué sur les six modèles. Seul le LM2005T diffère par ses jambes en fibre de carbone, plus légères et insensibles à la corrosion ; son châssis reste en acier inoxydable thermolaqué.",
        },
        {
          q: 'Proposez-vous des déambulateurs pour enfants ?',
          a: 'Trois modèles pédiatriques pliants : LM2005B-S noir et jaune, LM2005T à tubes imprimés et jambes carbone, et LM2005L-S à hauteur réglable. Tous trois sont en acier inoxydable et se plient à plat.',
        },
        {
          q: 'Quel est le minimum de commande et le délai ?',
          a: "Le MOQ est de 100 unités par modèle sur les six références. Le délai est de 15 à 30 jours après confirmation de commande, et le devis est renvoyé sous 24 heures.",
        },
        {
          q: 'Les charges maximales sont-elles indiquées ?',
          a: "Aucune charge maximale en kg n'est indiquée dans la fiche technique des six modèles : ce sont des aides à la marche pour utilisateur adulte ou enfant, pas du matériel bariatrique. Si votre appel d'offres exige une charge maximale, demandez-la modèle par modèle avant commande.",
        },
        {
          q: 'Quelles certifications et options OEM accompagnez-vous ?',
          a: "Marquage CE selon EU MDR 2017/745 en tant que déclaration fabricant de classe I, enregistrement FDA, ISO 13485 et ISO 9001. L'OEM couvre la couleur du châssis, le matériau et la couleur de l'assise, la forme des poignées, le type de roues et l'emballage à votre marque, sans changer le MOQ de 100 unités.",
        },
      ],
    },

    /*
     * fr /toilet-safety/ —— 4 个机型全部在库（LM112H / LM135A-WY / LM1101 / LM1103-S）。
     * GSC 实测（28 天 2026-11-01~11-14）：1 展现 · 加权 4.0 位。
     * 位次已在前 5，**title / description 一字不动**，只补 intro 与 6 条法语 FAQ（只做加法）。
     * 数值全部取自 fr 产品 md：LM135A-WY 150 kg / 4 kg / acier chromé / garantie 1 an；
     * LM1103-S acier inoxydable mat crème + poignée rembourrée + double pince sans outil；
     * MOQ 50 (LM112H) / 100 (LM135A-WY, LM1103-S) / 300 (LM1101)。
     * LM112H 与 LM1101 的数据表无 kg 值 → 明写「non indiquée」，不编造。
     */
    'toilet-safety': {
      intro:
        "Quatre modèles pour sécuriser les toilettes — aucun ne demande de percer le carrelage. Le cadre surélevé LM112H rehausse l'assise pour raccourcir le passage de la position assise à la position debout, la barre d'appui réglable LM135A-WY est en acier chromé (150 kg, 4 kg, garantie 1 an), la barre antidérapante LM1101 se règle en hauteur, et la LM1103-S associe un acier inoxydable mat crème à une poignée rembourrée gainée de tissu et à une double pince sans outil. Le MOQ va de 50 à 300 unités selon le modèle.",
      faqs: [
        {
          q: 'Quels produits comprend la catégorie sécurité WC ?',
          a: "Quatre références : LM112H (cadre de chaise de toilette surélevé et réglable), LM135A-WY (barre d'appui réglable en acier chromé), LM1101 (barre de sécurité antidérapante réglable en hauteur) et LM1103-S (barre de sécurité en acier inoxydable mat crème avec poignée rembourrée).",
        },
        {
          q: 'Quelle est la charge maximale supportée ?',
          a: "Pour la barre d'appui LM135A-WY, la fiche technique indique 150 kg de charge maximale pour 4 kg de poids propre. Pour les trois autres modèles, aucune charge maximale en kg n'est indiquée : demandez la valeur modèle par modèle avant de monter un appel d'offres dessus.",
        },
        {
          q: 'Faut-il percer pour la fixation ?',
          a: "Non. La LM1103-S se fixe par double pince sans outil, la LM135A-WY se monte également sans outil, et la LM1101 se règle et s'installe sans outil. Aucun modèle de cette catégorie n'exige de perçage dans le carrelage, ce qui compte pour les locations et les établissements qui ne peuvent pas modifier leurs sanitaires.",
        },
        {
          q: 'Quel est le minimum de commande et le délai ?',
          a: "Le MOQ est de 50 unités pour le LM112H, 100 unités pour le LM135A-WY et la LM1103-S, et 300 unités pour la LM1101. Le délai est de 15 à 30 jours après confirmation de commande, avec un devis renvoyé sous 24 heures.",
        },
        {
          q: 'Quels justificatifs accompagnent la livraison ?',
          a: "Marquage CE selon EU MDR 2017/745 en tant que déclaration fabricant de classe I, enregistrement FDA, ISO 13485 et ISO 9001. Ces documents partent en un seul dossier avec la marchandise, ce qui évite de les redemander plus tard pour un référencement.",
        },
        {
          q: 'Peut-on adapter la couleur ou la finition ?',
          a: "Oui : couleur du cadre, matériau et forme de la poignée, impression du logo et emballage à votre marque, avec ou sans rembourrage selon le modèle. Le minimum de commande par modèle reste inchangé.",
        },
      ],
    },
  },
};

