const ACADEMY_DATA = {
  markets: [
    { symbol: "XAU/USD", name: "Gold (سونا)", price: "2,652.40", change: "+0.82%", positive: true, role: "مرکزی فوکس — مکمل کورس", note: "عالمی محفوظ پناہ گاہ (Safe Haven) اور DXY کے ساتھ منفی تعلق۔" },
    { symbol: "XAG/USD", name: "Silver (چاندی)", price: "30.48", change: "+1.15%", positive: true, role: "مرکزی فوکس — مکمل کورس", note: "صنعتی دھات (سولر پینل/الیکٹرانکس) اور سرمایہ کاری دونوں کا امتزاج۔" },
    { symbol: "XPT/USD", name: "Platinum (پلاٹینم)", price: "942.10", change: "-0.34%", positive: false, role: "صرف بنیادی تعارف", note: "زیادہ تر آٹوموبائل اور صنعتی استعمال میں شامل۔" },
    { symbol: "XPD/USD", name: "Palladium (پیلیڈیم)", price: "918.50", change: "+0.18%", positive: true, role: "صرف بنیادی تعارف", note: "کم لیکویڈٹی اور اعلیٰ اتار چڑھاؤ والی قیمتی دھات۔" }
  ],
  courses: [
    {
      id: "beg-1", level: "Beginner", category: "academy",
      title: "Level 1: گولڈ اور سلور ٹریڈنگ کا تعارف",
      desc: "XAU/USD، XAG/USD، Bid/Ask، Spread، Bullish/Bearish اور بنیادی اصطلاحات۔",
      content: "ٹریڈنگ میں XAU/USD سے مراد ایک ٹرائے اونس سونے کی قیمت امریکی ڈالر میں ہے، جبکہ XAG/USD چاندی کی قیمت ظاہر کرتا ہے۔ Bid وہ قیمت ہے جس پر آپ بیچتے ہیں اور Ask وہ قیمت ہے جس پر آپ خریدتے ہیں۔ ان دونوں کے فرق کو Spread کہتے ہیں۔ جب قیمت اوپر جا رہی ہو تو اسے Bullish اور جب نیچے آ رہی ہو تو Bearish مارکیٹ کہتے ہیں۔"
    },
    {
      id: "fnd-1", level: "Foundation", category: "academy",
      title: "Level 2: لاٹ سائز، لیوریج، مارجن اور آرڈر اقسام",
      desc: "Lot Size، Contract Size، Leverage، Margin، Stop Loss اور Take Profit۔",
      content: "گولڈ میں ایک اسٹینڈرڈ لاٹ عموماً 100 اونس کا ہوتا ہے۔ Leverage آپ کو کم سرمائے سے بڑی پوزیشن لینے کی سہولت دیتا ہے مگر اس میں نقصان کا خطرہ بھی بڑھ جاتا ہے۔ اس لیے ہر مشق میں Stop Loss (نقصان کی حد) اور Take Profit (منافع کا ہدف) طے کرنا لازمی ہے۔"
    },
    {
      id: "ta-1", level: "Technical", category: "academy",
      title: "Level 3: کینڈل اسٹک، سپورٹ/ریزسٹنس اور چارٹ پیٹرنز",
      desc: "Market Structure، Uptrend، Downtrend، Fibonacci اور Breakout/Retest۔",
      content: "Support وہ علاقہ ہے جہاں خریدار قیمت کو گرنے سے روکتے ہیں، اور Resistance وہ سطح ہے جہاں فروخت کا دباؤ سامنے آتا ہے۔ کینڈل اسٹک چارٹس قیمت کے Open، High، Low اور Close کو دکھاتے ہیں۔ Higher High / Higher Low مضبوط Uptrend کی علامت ہے۔"
    },
    {
      id: "gold-1", level: "Gold", category: "gold",
      title: "Gold Mastery: XAU/USD کے محرکات اور سیشنز",
      desc: "DXY، Federal Reserve، Interest Rates، Real Yields اور Central Bank خریداری۔",
      content: "گولڈ کی قیمت پر امریکی ڈالر انڈیکس (DXY)، فیڈرل ریزرو کی شرح سود (Interest Rates)، حقیقی بانڈ پیداوار (Real Yields) اور عالمی سیاسی حالات (Geopolitical Risk) سب سے زیادہ اثر انداز ہوتے ہیں۔ عام طور پر London-New York Overlap میں گولڈ کی لیکویڈٹی اور حرکت سب سے تیز ہوتی ہے۔"
    },
    {
      id: "silver-1", level: "Silver", category: "silver",
      title: "Silver Mastery: صنعتی طلب اور Gold/Silver Ratio",
      desc: "سولر پینل ڈیمانڈ، الیکٹرانکس، وولیٹیلٹی اور گولڈ/سلور ریشو۔",
      content: "چاندی گولڈ کے مقابلے میں زیادہ اتار چڑھاؤ (Volatile) رکھتی ہے کیونکہ اس کی طلب میں سولر پینلز اور الیکٹرانکس کا بڑا حصہ شامل ہے۔ Gold/Silver Ratio یہ بتاتا ہے کہ ایک اونس سونا خریدنے کے لیے کتنے اونس چاندی درکار ہے۔"
    },
    {
      id: "adv-1", level: "Advanced", category: "analysis",
      title: "SMC & ICT: Liquidity Sweeps, Order Blocks & FVG",
      desc: "BOS، CHOCH، Fair Value Gap، Kill Zones اور Power of Three (PO3)۔",
      content: "Smart Money Concepts میں مارکیٹ بڑے اداروں کے آرڈر بہاؤ (Liquidity) کی طرف حرکت کرتی ہے۔ Break of Structure (BOS) رجحان کا تسلسل اور Change of Character (CHOCH) ممکنہ تبدیلی ظاہر کرتا ہے۔ Fair Value Gap (FVG) قیمت میں تیزی سے بننے والا خلا ہے جسے مارکیٹ اکثر دوبارہ ٹیسٹ کرتی ہے۔"
    },
    {
      id: "strat-1", level: "Advanced", category: "strategies",
      title: "Gold London Breakout & Pullback Strategy",
      desc: "مخصوص سیشن میں انٹری، ایگزٹ، Stop Loss اور Risk/Reward کے اصول۔",
      content: "ایشین سیشن کی رینج (High اور Low) مارک کریں۔ لندن سیشن کھلنے پر جب واضح کینڈل بریک آؤٹ اور ری ٹیسٹ کرے تو رسک مینجمنٹ (زیادہ سے زیادہ 1% رسک اور 1:2 R:R) کے ساتھ تعلیمی مشق کریں۔"
    },
    {
      id: "risk-1", level: "Foundation", category: "risk",
      title: "Risk Management اور اسلامی فنانس آگاہی",
      desc: "1% رول، Maximum Drawdown، اور سونا/چاندی کی شریعت سے متعلق آگاہی۔",
      content: "ایک ٹریڈ میں اپنے اکاؤنٹ کا 1% سے زیادہ رسک نہ لیں۔ اسلامی فنانس کے تناظر میں Spot Settlement، قبضہ (Possession) اور سود (Riba/Swap) سے متعلق اہلِ علم کی مختلف آراء موجود ہیں؛ اس لیے کسی بھی عملی فیصلے سے پہلے مستند علماء سے رجوع کریں۔"
    }
  ],
  glossary: [
    { term: "Support (سپورٹ)", def: "قیمت کا ایسا علاقہ جہاں خریداری کا دباؤ سامنے آ سکتا ہے۔" },
    { term: "Resistance (ریزسٹنس)", def: "قیمت کا ایسا علاقہ جہاں فروخت کا دباؤ سامنے آ سکتا ہے۔" },
    { term: "Spread (اسپریڈ)", def: "خرید (Ask) اور فروخت (Bid) کی قیمت کا فرق۔" },
    { term: "Liquidity (لیکویڈٹی)", def: "مارکیٹ میں خرید و فروخت کے لیے دستیاب آرڈرز اور سرمایہ۔" },
    { term: "DXY (ڈالر انڈیکس)", def: "امریکی ڈالر کی طاقت ناپنے کا عالمی انڈیکس، جو اکثر گولڈ کے الٹ چلتا ہے۔" },
    { term: "FVG (Fair Value Gap)", def: "قیمت کی تیز حرکت کے نتیجے میں بننے والا خلا (Imbalance)۔" },
    { term: "Drawdown (ڈرا ڈاؤن)", def: "اکاؤنٹ کے بلند ترین بیلنس سے ہونے والی کمی کا فیصد۔" },
    { term: "Gold/Silver Ratio", def: "گولڈ کی قیمت کو سلور کی قیمت سے تقسیم کرنے سے حاصل ہونے والا تناسب۔" }
  ],
  quizzes: [
    {
      q: "گولڈ کا عالمی ٹریڈنگ سمبل کون سا ہے؟",
      options: ["XAG/USD", "XAU/USD", "XPT/USD", "XPD/USD"],
      ans: 1,
      exp: "XAU/USD سونے (Gold) بمقابلہ امریکی ڈالر کا سمبل ہے۔"
    },
    {
      q: "Bid اور Ask قیمت کے فرق کو کیا کہتے ہیں؟",
      options: ["Leverage", "Margin", "Spread", "Swap"],
      ans: 2,
      exp: "خرید اور فروخت کی قیمت کے فرق کو Spread کہا جاتا ہے۔"
    },
    {
      q: "ایک محفوظ تعلیمی مشق میں فی ٹریڈ کتنا رسک مناسب مانا جاتا ہے؟",
      options: ["1% یا اس سے کم", "25%", "50%", "100%"],
      ans: 0,
      exp: "رسک مینجمنٹ کے مطابق فی ٹریڈ 1% یا اس سے کم رسک رکھنا بہتر ہوتا ہے۔"
    }
  ],
  library: [
    { title: "World Gold Council", desc: "سونے کی عالمی طلب، سینٹرل بینک ذخائر اور رپورٹس۔", tag: "Research" },
    { title: "LBMA", desc: "London Bullion Market Association کا عالمی قیمت کا نظام۔", tag: "Infrastructure" },
    { title: "The Silver Institute", desc: "چاندی کی صنعتی طلب اور سپلائی کی سالانہ رپورٹس۔", tag: "Silver" },
    { title: "CME Group / COMEX", desc: "گولڈ اور سلور فیوچرز مارکیٹ کی معلومات۔", tag: "Futures" }
  ]
};
