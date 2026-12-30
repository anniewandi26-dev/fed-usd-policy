window.FED_DATA = {
  snapshot: {
    asOf: "2026-12-30",
    fundsLow: 4.0,
    fundsHigh: 4.25,
    iorb: 4.15,
    onRrp: 4.0,
    srf: 4.25,
    primaryCredit: 4.25,
    pce: 3.8,
    corePce: 3.4,
    cpi: 3.7,
    coreCpi: 2.9,
    unemployment: 4.0,
    dxy: 106.8,
    ust10y: 5.07,
    balanceSheetT: 6.758
  },

  zh: {
    pageTitle: "美联储及美元政策",
    brandBadge: "FED · USD POLICY",
    brandTitle: "美联储及美元政策",
    langBtn: "EN",
    heroAlt: "华盛顿特区马里纳·埃克尔斯大楼，美联储理事会总部",
    heroFallback: "ECCLES BUILDING",
    heroKicker: "2026年12月政策快照",
    heroHeading: "利率重新抬升，美元站在21个月高位附近",
    heroSub: "美联储负责物价与就业，美元则是全球计价、结算和避险的共同货币。读懂两者，先看利率走廊、通胀缺口和跨境资金流向。",
    snapshotNote: "数据截至 2026-12-30。利率取自 12 月 9 日议息决议；PCE 为 11 月同比；失业率为 11 月；美元指数与 10 年期美债收益率为当日盘中附近水平；资产负债表为 12 月 23 日 H.4.1。本页用于学习，不构成投资建议。",
    macros: [
      { label: "联邦基金利率", value: "4.00–4.25%", sub: "12月9日加息25个基点", tone: "gold" },
      { label: "PCE 通胀", value: "3.8%", sub: "11月同比 · 核心 3.4%", tone: "red" },
      { label: "失业率", value: "4.0%", sub: "11月 · 劳动力市场仍稳", tone: "green" },
      { label: "美元指数 DXY", value: "106.8", sub: "接近21个月高位", tone: "gold" },
      { label: "10年期美债", value: "5.07%", sub: "12月30日盘中附近", tone: "gold" },
      { label: "资产负债表", value: "6.758T", sub: "12月23日 H.4.1", tone: "muted" }
    ],
    pills: [
      { id: "overview", label: "总览" },
      { id: "mandate", label: "使命" },
      { id: "simulator", label: "模拟" },
      { id: "tools", label: "工具" },
      { id: "path", label: "传导" },
      { id: "timeline", label: "年表" },
      { id: "articles", label: "深读" },
      { id: "quiz", label: "测验" },
      { id: "chairs", label: "主席" },
      { id: "glossary", label: "术语" }
    ],
    ticker: [
      "联邦基金 4.00–4.25%",
      "IORB 4.15%",
      "PCE 3.8%",
      "核心 PCE 3.4%",
      "失业率 4.0%",
      "DXY 106.8",
      "10年期 5.07%",
      "资产负债表 6.758万亿",
      "下次 FOMC 1月26–27日"
    ],
    mandateTag: "DUAL MANDATE",
    mandateTitle: "通胀离目标还有多远",
    mandateDesc: "双重使命里，物价稳定有明确数字：PCE 长期目标是 2%。就业没有单一目标值，所以这里用通胀缺口做主视觉，失业率只作对照。",
    mandateBars: [
      { label: "PCE 同比", value: 3.8, max: 5, target: 2, tone: "red", note: "高于 2% 目标 1.8 个百分点" },
      { label: "核心 PCE", value: 3.4, max: 5, target: 2, tone: "gold", note: "仍明显高于目标" },
      { label: "失业率", value: 4.0, max: 8, target: null, tone: "green", note: "劳动力市场仍稳，没有单一法定目标" }
    ],
    pathTag: "TRANSMISSION",
    pathTitle: "一次加息，会沿着哪几条管道走",
    pathDesc: "点开每一步，看利率如何传到美元、美债和生活成本。传导有先后，也有泄漏。",
    pathSteps: [
      { title: "FOMC 给出目标区间", body: "委员会先决定联邦基金利率停在哪一段。12月9日的结果是 4.00%–4.25%。" },
      { title: "纽约联储把利率留在走廊里", body: "IORB、隔夜逆回购和常备回购把隔夜资金价格托住或封顶，银行间利率通常不会自己跑出区间。" },
      { title: "短端国债和融资成本重定价", body: "国库券、回购、商业票据最先反应。信用卡和浮动利率贷款随后跟上。" },
      { title: "长端美债、按揭和估值", body: "10年期还要消化增长、通胀预期和国债供给。按揭和长久期资产因此不会和短端一比一移动。" },
      { title: "美元与跨境资金", body: "利差变化会改写持有美元资产的相对回报。DXY、新兴市场货币和大宗商品报价都会跟着交易预期。" },
      { title: "通胀、就业与下一轮决策", body: "政策有时滞。今天的加息，往往要几个季度后才充分进入物价和就业，再反馈到下一次议息。" }
    ],
    timelineTag: "TIMELINE",
    timelineTitle: "美联储与美元的几段关键转折",
    timelineDesc: "制度、抗通胀信誉和危机工具，是今天读新闻的背景板。",
    timeline: [
      { year: "1913", title: "联邦储备法", body: "美国建立联邦储备体系，把货币发行、清算和最后贷款人职能放进同一套央行框架。" },
      { year: "1951", title: "财政部–联储协议", body: "美联储重新获得独立设定利率的空间。马丁后来用“宴会正热闹时拿走酒杯”概括逆周期约束。" },
      { year: "1971", title: "美元与黄金脱钩", body: "布雷顿森林体系结束，主要货币转向浮动汇率。美元的储备角色还在，汇率波动从此更直接进入政策讨论。" },
      { year: "1979", title: "沃尔克冲击", body: "美联储用极高利率打碎大通胀。短期衰退代价很大，却重建了央行抗通胀信誉。" },
      { year: "2008", title: "零利率与量化宽松", body: "政策利率贴近下限后，大规模资产购买成为压低长期利率、补充准备金的主工具。" },
      { year: "2022", title: "快速加息周期", body: "疫情后通胀高企，委员会从接近零的利率快速上调，美元和全球融资条件同步收紧。" },
      { year: "2026", title: "加息重新启动", body: "沃什于5月22日就任主席。9月启动本轮加息，12月9日再加25个基点至4.00%–4.25%。" }
    ],
    simPresetsLabel: "一键情景",
    simPresets: [
      { id: "now", label: "当前快照", rate: 4.125, inflation: 3.8, balance: 6.76 },
      { id: "hike", label: "再加一次息", rate: 4.375, inflation: 3.8, balance: 6.76 },
      { id: "cool", label: "通胀回落到2.4%", rate: 4.125, inflation: 2.4, balance: 6.76 },
      { id: "ease", label: "扩表宽松", rate: 3.125, inflation: 3.8, balance: 8.2 }
    ],
    corridorTag: "RATE CORRIDOR",
    corridorTitle: "走廊里每一档利率站在哪",
    corridorDesc: "从下往上看：地板、准备金利率、目标区间，再到天花板。数字来自12月9日决议后的实施框架。",
    corridor: [
      { label: "常备回购 / 一级信贷", value: 4.25, role: "天花板附近" },
      { label: "目标区间上限", value: 4.25, role: "联邦基金上沿" },
      { label: "准备金余额利率 IORB", value: 4.15, role: "银行存放准备金的回报" },
      { label: "目标区间下限", value: 4.00, role: "联邦基金下沿" },
      { label: "隔夜逆回购", value: 4.00, role: "非银机构的利率地板" }
    ],
    holdingsTag: "BALANCE SHEET",
    holdingsTitle: "6.758 万亿主要装了什么",
    holdingsDesc: "12月23日 H.4.1：国债和机构按揭支持证券仍是资产负债表的主体。",
    holdings: [
      { label: "美国国债", value: "4.61 万亿", share: 68.2 },
      { label: "机构 MBS", value: "1.87 万亿", share: 27.7 },
      { label: "其他资产", value: "约 0.28 万亿", share: 4.1 }
    ],
    checkTag: "HOW TO READ",
    checkTitle: "读一次议息，按这五步打勾",
    checkDesc: "下次会议是 2027年1月26–27日。先把阅读顺序固定下来，新闻标题就不容易带跑。",
    checks: [
      "决议是加息、降息还是按兵不动，票数是否一致",
      "声明相对上一份，删了或加了哪几句",
      "点阵图中位数和离散程度有没有变",
      "发布会更担心通胀，还是更担心就业",
      "三周后的纪要，把这次行动写成一次性还是一轮周期"
    ],
    quizTag: "QUICK CHECK",
    quizTitle: "四道题，看看有没有读进去",
    quizDesc: "答完会给出对错和一句解释。这是阅读练习，不是考试。",
    quizSubmit: "查看得分",
    quizReset: "再做一次",
    quizScore: "答对",
    quizQuestions: [
      {
        q: "美联储法定双重使命的核心是什么？",
        options: ["稳定美元汇率与黄金价格", "最大就业与物价稳定", "财政部发债成本最低", "股市每年正收益"],
        answer: 1,
        explain: "国会交给美联储的核心目标是最大就业和物价稳定。美元汇率主要由财政部对外表述，不是美联储的法定目标。"
      },
      {
        q: "今天把联邦基金利率留在目标区间里，主要靠什么？",
        options: ["每天精确抽干准备金", "管理利率构成的走廊", "财政部直接规定存贷款利率", "美元指数自动调节"],
        answer: 1,
        explain: "充裕准备金框架下，IORB 和隔夜逆回购托住底部，贴现窗和常备回购提供顶部附近的天花板。"
      },
      {
        q: "点阵图上的每一个点代表什么？",
        options: ["一次加息25个基点", "一位与会者的利率判断", "市场对下次会议的定价", "财政部的汇率立场"],
        answer: 1,
        explain: "点阵图记录每位与会者认为合适的政策利率，不是委员会投票结果，也不是承诺路径。"
      },
      {
        q: "分析“美元大涨”时，哪一组问题最有用？",
        options: ["只看当天 DXY 收盘", "利率预期、避险需求、或其他经济体自身出事", "只看黄金有没有上涨", "只看美联储主席当天有没有讲话"],
        answer: 1,
        explain: "三种力量都能推高美元，政策含义不同：美国利率、避险资金，或其他经济体自己的问题。"
      }
    ],
    dock: [
      { id: "overview", label: "总览" },
      { id: "simulator", label: "模拟" },
      { id: "articles", label: "深读" },
      { id: "quiz", label: "测验" }
    ],
    chairTap: "点卡片看这一任期留下了什么",
    chairsTapHint: "点开卡片，看任期里的关键选择。",
    simTag: "POLICY LAB",
    simTitle: "利率、通胀与美元传导模拟器",
    simDesc: "拖动政策利率、通胀和资产负债表，看金融条件“水位”以及美元、美债、黄金、股市的示意反应。这是教学模型，不是预测。",
    simScoreLabel: "示意",
    sliderRate: "政策利率中枢",
    sliderInflation: "通胀（PCE）",
    sliderBalance: "资产负债表规模",
    tankLabel: "金融条件松紧",
    tankLoose: "偏松",
    tankTight: "偏紧",
    realRateLabel: "示意实际利率",
    assets: {
      usd: { name: "美元", up: "利差扩大，美元偏强", down: "利差收窄，美元偏弱", flat: "利差变化有限" },
      ust: { name: "美债价格", up: "收益率下行，旧债价格偏强", down: "收益率上行，旧债价格承压", flat: "长久期价格波动有限" },
      gold: { name: "黄金", up: "实际利率回落，持有黄金的机会成本下降", down: "实际利率上升，黄金承压", flat: "实际利率变化不大" },
      stocks: { name: "美股估值", up: "贴现率下降，长久期资产更易获得溢价", down: "贴现率上升，估值倍数更难扩张", flat: "贴现率变化有限" },
      housing: { name: "住房融资", up: "按揭利率回落，购房负担减轻", down: "按揭利率抬升，成交更依赖现金买家", flat: "融资条件变化不大" },
      em: { name: "新兴市场货币", up: "美元回流压力减轻", down: "美元走强，外债与资本外流压力上升", flat: "跨境利差变化有限" }
    },
    simDisclaimer: "模型把“政策利率 − 通胀”当作实际利率的粗略近似，并把资产负债表收缩视为额外抽紧。真实市场还会交易增长、地缘政治、财政供给和风险偏好。",
    toolsTag: "IMPLEMENTATION",
    toolsTitle: "现在这套利率走廊怎么落地",
    toolsDesc: "联邦公开市场委员会给出目标区间，纽约联储公开市场操作台用管理利率和日常操作，把联邦基金利率留在走廊里。",
    toolsRows: [
      ["联邦基金目标区间", "4.00% – 4.25%"],
      ["准备金余额利率 IORB", "4.15%"],
      ["隔夜逆回购利率 ON RRP", "4.00%"],
      ["常备回购利率 SRF", "4.25%"],
      ["贴现窗一级信贷利率", "4.25%"],
      ["资产负债表（12月23日）", "6.758 万亿美元"]
    ],
    toolsNote: "委员会声明仍写明维持银行体系充裕准备金。操作指令要求：必要时通过购买短期国债维持充裕准备金；国债到期本金继续滚续；机构证券本金再投资到短期国债。",
    calendarTag: "CALENDAR",
    calendarTitle: "接下来要盯的日期",
    calendarDesc: "议息会议、通胀数据和会议纪要，是美元与美债短线重新定价的主要节点。",
    calendarRows: [
      ["12月会议纪要", "2026-12-30 美东下午"],
      ["下次 FOMC", "2027-01-26 至 01-27"],
      ["12月 CPI", "2027-01-13"],
      ["12月 PCE", "2027-01-28"]
    ],
    sepTag: "DOT PLOT",
    sepTitle: "12月经济预测摘要中位数",
    sepDesc: "点阵图不是承诺。它记录每位与会者在“各自认为合适的政策”下，对年底利率和宏观变量的判断。",
    sepRows: [
      ["联邦基金利率 2026 / 2027", "4.1% / 4.6%"],
      ["PCE 通胀 2026 / 2027", "3.7% / 2.4%"],
      ["核心 PCE 2026 / 2027", "3.3% / 2.7%"],
      ["失业率 2026 / 2027", "4.1% / 4.2%"],
      ["实际 GDP 2026 / 2027", "2.9% / 2.5%"],
      ["长期利率中枢", "3.4%"]
    ],
    articlesTitle: "深度阅读",
    expand: "展开全文",
    collapse: "收起",
    chairsTag: "CHAIRS",
    chairsTitle: "历任主席如何改写规则",
    chairsDesc: "主席并不单独决定利率，但会塑造沟通方式、危机工具和对通胀的容忍度。横向滑动查看关键任期。",
    chairsPhotoNote: "照片来自美联储理事会公开图库，含官方肖像与历史会议现场。",
    glossaryTag: "GLOSSARY",
    glossaryTitle: "点开这些词，文章会更好读",
    glossaryDesc: "正文里带下划虚线的金色词语都可以点开。这里是完整词表。",
    sheetKicker: "术语",
    sheetClose: "关闭",
    footer: "本页整理公开资料，用于理解美联储制度、利率工具与美元角色。数字会随官方发布更新。内容不构成投资、交易或法律建议。",
    sourcesLabel: "主要来源",
    sources: "Federal Reserve FOMC 声明与实施说明、H.4.1、BLS、BEA、美国财政部收益率曲线。",
    articles: [
      {
        id: "ch-fed",
        num: "01",
        img: "images/hero-eccles.jpg",
        alt: "埃克尔斯大楼外景",
        title: "美联储到底管什么",
        summary: "它不是财政部，也不是商业银行。它是美国的中央银行体系，核心任务写在法律里：最大就业、物价稳定，以及温和的长期利率。",
        fact: "1913年《联邦储备法》建立联邦储备体系。今天的理事会位于华盛顿埃克尔斯大楼，12家地区联储银行分布在全国。",
        html: `
          <p>很多人把“美联储加息”理解成某一位主席拍板。实际决策机构是<span class="glossary-term" data-term="fomc">FOMC</span>：7名理事，加上纽约联储主席，以及其他地区联储主席中轮流出任的4名票委。沟通可以很个人化，投票仍是委员会行为。</p>
          <p>法律交给它的目标通常被概括为<span class="glossary-term" data-term="dual">双重使命</span>：最大就业和物价稳定。长期利率条款也在法条里，但日常讨论几乎都围绕前两项。就业太弱时，宽松政策更容易被接受；通胀持续高于目标时，加息或推迟降息就成为主线。</p>
          <p>美联储还有银行监管、支付清算和最后贷款人职能。2008年和2020年，市场最先感到的往往不是目标利率变了几个点，而是流动性突然消失。这时贴现窗、互换额度和紧急贷款工具，比新闻标题里的“降息”更接近现场。</p>
          <p>独立性是这套制度的另一根柱子。主席由总统提名、参议院确认，任期与选举周期错开。独立并不等于不受监督：主席每年要向国会作证，解释政策如何服务法定目标。市场交易的，常常就是这种“独立但仍需解释”的张力。</p>
        `
      },
      {
        id: "ch-rate",
        num: "02",
        img: "images/fomc-2026.jpg",
        alt: "2026年6月联邦公开市场委员会会议现场",
        title: "一个目标区间，如何变成全社会的资金价格",
        summary: "美联储并不直接规定房贷利率或美元汇率。它先钉住银行间隔夜拆借的价格，再让其他利率跟着重新定价。",
        fact: "2026年12月9日，FOMC以12比0将联邦基金利率目标区间上调至4.00%–4.25%。准备金利率升至4.15%，一级信贷利率升至4.25%。",
        html: `
          <p><span class="glossary-term" data-term="ffr">联邦基金利率</span>是银行用准备金相互拆借的隔夜利率。委员会给出的是一个25个基点宽的目标区间，而不是一个精确到小数点后两位的单点。</p>
          <p>今天的操作框架依赖充裕准备金。银行把多余资金放在美联储，可以拿到<span class="glossary-term" data-term="iorb">IORB</span>。货币市场基金等机构可以把现金放入<span class="glossary-term" data-term="onrrp">隔夜逆回购</span>。这两档管理利率构成走廊底部；贴现窗和常备回购则提供顶部附近的天花板。只要准备金仍充裕，联邦基金利率通常会停在走廊内部，不必再靠每天精确抽补准备金来“拧”利率。</p>
          <p>目标利率一变，国债收益率、商业票据、按揭贷款和企业债的定价基准都会移动。移动幅度并不相等：短端更听美联储的，长端还要消化增长、通胀预期和国债供给。所以会出现“美联储加息，长债利率却未必同步上行”的情况。</p>
          <p>对普通人，传导往往滞后。信用卡和部分贷款跟得快，固定利率房贷跟得慢。企业投资和招聘更慢。政策因此总被说成有时滞：今天加的息，可能要几个季度后才充分进入物价和就业数据。</p>
        `
      },
      {
        id: "ch-tools",
        num: "03",
        img: "images/boardroom.jpg",
        alt: "埃克尔斯大楼理事会会议室",
        title: "工具箱：利率之外，还有资产负债表",
        summary: "利率是油门和刹车，资产负债表是另一套水量阀门。量化宽松把水放进体系，缩表则让持仓自然到期、减少再投资。",
        fact: "截至2026年12月23日，美联储总资产约6.758万亿美元，其中美国国债约4.61万亿、机构抵押贷款支持证券约1.87万亿。",
        html: `
          <p>当政策利率降到接近零，继续降息的空间会变窄。危机时期，美联储转向大规模购买国债和机构抵押贷款支持证券，也就是常说的<span class="glossary-term" data-term="qe">量化宽松</span>。购买压低长期利率，并向市场注入准备金。</p>
          <p>反过来，停止再投资或主动减持，就是缩表。持仓到期后不再全部买回，资产负债表慢慢变小，准备金也随之下降。缩表通常比加息更安静，但对流动性敏感的市场同样重要。</p>
          <p>2026年12月的操作指令显示，委员会仍以充裕准备金为目标。它要求在必要时购买短期国债以维持充裕准备金，并继续把机构证券本金再投资到短期国债。这说明当前框架已经不是危机高峰时的无限扩表，也还没有回到稀缺准备金时代。</p>
          <p>贴现窗仍是银行向央行借钱的传统窗口。它带有一定的污名成本，所以美联储还设置了常备回购等更市场化的工具。对读者来说，记住一件事就够：利率决定资金贵不贵，资产负债表和紧急工具决定资金够不够、来得及来不及。</p>
        `
      },
      {
        id: "ch-dollar",
        num: "04",
        img: "images/eccles-front.jpg",
        alt: "埃克尔斯大楼正立面与国旗",
        title: "美元为什么总在加息新闻里出现",
        summary: "美元是全球贸易、大宗商品和跨境债务的主要计价货币。美国利率一变，全球资金会重新计算“持有美元资产值不值”。",
        fact: "2026年12月30日，美元指数在106.8附近交易，接近21个月高位；同日10年期美债收益率约5.07%。",
        html: `
          <p><span class="glossary-term" data-term="dxy">美元指数</span>衡量美元对一篮子主要货币的强弱，权重最高的是欧元，其次是日元、英镑等。它不是全球所有汇率的平均值，更不是人民币兑美元的直接报价，但常被当作美元整体动能的温度计。</p>
          <p>利率上升通常提高美元资产的相对回报，吸引跨境资金流入，美元因此更容易走强。反过来，市场若相信美国将更快降息，美元就可能提前走弱。汇率交易的是预期，不只是已经公布的那一次决议。</p>
          <p>美元走强会通过几条渠道传回美国和世界。进口商品相对更便宜，有助于压低美国通胀；美国出口商则更难卖货。对借入美元债务的新兴市场，本币贬值会加重偿债负担。大宗商品多以美元计价，美元走强也常压制以本币衡量的购买力。</p>
          <p>还要区分周期性强弱和结构性角色。<span class="glossary-term" data-term="reserve">储备货币</span>地位来自美国国债市场深度、法治、军事与金融基础设施，不会因为一次议息会议就改写。短线美元可以大涨大跌，长线“世界仍用美元结算”是另一层问题。</p>
        `
      },
      {
        id: "ch-usdpolicy",
        num: "05",
        img: "images/martin-bldg.jpg",
        alt: "马丁大楼外景",
        title: "美元政策不只是美联储的事",
        summary: "利率由美联储主导，汇率表态和外汇干预传统上更多属于财政部。读美元，要把货币政策和汇率政策分开看。",
        fact: "美国财政部负责汇率政策的对外表述；纽约联储可作为财政代理人执行外汇操作。美联储的法定目标并不包含某一水平的美元汇率。",
        html: `
          <p>新闻里常把“强势美元”直接写成美联储的目标。这不准确。美联储盯的是就业和物价。美元升值如果压低进口价格，可能间接帮助抗通胀；美元贬值如果推高进口成本，也可能让通胀更黏。汇率是传导渠道，不是法定目标本身。</p>
          <p>美国财政部才是汇率政策的主责部门。强势美元、汇率操纵评估、主要贸易伙伴的汇率报告，通常由财政部发布。真正入市买卖外汇的情况在当代美国很少见，但制度分工仍然清楚：央行管货币条件，财政部管汇率立场。</p>
          <p>跨境美元流动性还有一条容易被忽略的管道：央行互换额度。当离岸市场美元荒出现，美联储可通过与其他央行的互换，把美元借出去，再由对方央行转贷给本地机构。这不是“操纵汇率”，而是防止美元融资市场冻结后冲击美国本土金融条件。</p>
          <p>因此，分析一则“美元大涨”新闻时，至少问三个问题：是美国利率预期变了，是避险资金涌入，还是其他经济体自己出了问题？三种力量都可以推高美元，政策含义完全不同。</p>
        `
      },
      {
        id: "ch-read",
        num: "06",
        img: "images/warsh-press.jpg",
        alt: "主席沃什在2026年12月9日议息新闻发布会上",
        title: "怎样读懂一次议息会议",
        summary: "声明只有几段，真正让市场重新定价的，往往是措辞变化、点阵图和发布会问答。按固定顺序读，噪音会少很多。",
        fact: "2026年12月声明强调经济活动强劲扩张、通胀仍然偏高。经济预测摘要显示，2027年底联邦基金利率中位数升至4.6%，意味着官员整体仍看到进一步收紧的可能。",
        html: `
          <p>先读决议本身：加息、降息还是按兵不动，票数是否一致。然后对比上一份声明，找出被删掉或新加上的句子。2026年12月的文本把重点放在通胀仍高、以及让物价及时回到2%目标。</p>
          <p>接着看<span class="glossary-term" data-term="sep">经济预测摘要</span>和点阵图。中位数告诉你官员整体把利率、通胀、失业和增长放在哪里；离散程度告诉你委员会内部有多齐。点阵图不是未来路径的承诺，官员自己也常提醒市场不要把它当成既定计划。</p>
          <p>发布会上，记者会追问反应函数：如果通胀回落更快，会不会停止加息；如果就业明显转弱，优先顺序会不会变。主席通常避免给出具体路径，但会暴露他更担心哪一侧风险。</p>
          <p>三周后公布的会议纪要，能看到更多“多数人认为”“一些人认为”的分布。对美元交易者，纪要有时比决议当天更能确认：这次行动是一次性调整，还是一轮周期的中间站。2026年12月会议纪要安排在12月30日发布，正好落在下一次议息之前的观察窗口。</p>
        `
      },
      {
        id: "ch-now",
        num: "07",
        img: "images/eccles-1937.jpg",
        alt: "1937年落成时的埃克尔斯大楼",
        title: "把2026年末的拼图放在一起",
        summary: "通胀仍高于目标，增长和就业并未失速，委员会选择继续加息。美元和长端美债已经按“更高更久”重新计价。",
        fact: "11月CPI同比3.7%、核心CPI 2.9%；11月PCE同比3.8%、核心PCE 3.4%；11月失业率4.0%。这些读数仍明显高于2%通胀目标。",
        html: `
          <p>把最新数据并排放，图景比较清楚。增长有韧性，失业率处在4%附近，通胀却还停在3%以上。对一个以2%为目标的央行，这种组合很难支持快速转向宽松。</p>
          <p>2026年9月启动本轮加息后，12月再次上调25个基点。主席凯文·沃什在发布会上表示通胀仍然过高，并称当前趋势显示需要进一步采取措施。市场随后提高了对2027年1月继续加息的定价。</p>
          <p>美元走强与这一组合一致：美国短端利率预期抬升，长端收益率回到5%附近，避险需求也还在。对非美资产，这意味着融资成本、汇率折算和风险偏好会同时变化。对美国国内，更高利率继续抑制对利率敏感的部门，同时给抗通胀提供额外约束。</p>
          <p>学习这一页，不必预测下一次一定加息或停止。更有用的练习是：每次数据公布后，先判断它改变的是通胀路径、就业路径，还是仅仅改变了市场仓位。美联储反应的是前两者；美元短线波动里，第三者也常常插一脚。</p>
        `
      }
    ],
    chairs: [
      { img: "images/chair-warsh.jpg", name: "凯文·沃什", years: "2026年至今", note: "第17任主席。2026年5月22日就职，任内面对通胀回升，委员会于9月和12月再度加息。", detail: "沃什于2026年5月22日就任第17任主席。通胀重新抬头后，委员会在9月启动本轮加息，12月9日再以12比0上调25个基点。读他的任期，重点是通胀是否回到2%路径，以及委员会是否继续把“进一步收紧”留在桌面上。" },
      { img: "images/chair-powell.jpg", name: "杰罗姆·鲍威尔", years: "2018–2026", note: "应对疫情冲击与随后的高通胀。先把利率降至接近零并扩表，再于2022年起快速加息。", detail: "鲍威尔任期横跨疫情冲击和随后的高通胀。2020年利率降至接近零并大幅扩表；2022年起快速加息，把抗通胀重新放到政策中心。市场记住的是危机工具和事后纠偏可以发生在同一任期。" },
      { img: "images/chair-yellen.jpg", name: "珍妮特·耶伦", years: "2014–2018", note: "首位女性主席。在危机后缓慢正常化利率，强调劳动力市场修复和前瞻指引。", detail: "耶伦是首位女性主席。她在危机后缓慢抬升利率，沟通上强调劳动力市场修复、前瞻指引，以及不要过早收紧。正常化被设计成可预期的台阶，而不是突然转向。" },
      { img: "images/chair-bernanke.jpg", name: "本·伯南克", years: "2006–2014", note: "金融危机期间把利率降至零，并开创大规模资产购买。学术背景是大萧条研究。", detail: "伯南克在金融危机中把利率降至零，并推动大规模资产购买。非常规工具从紧急安排变成后危机时代的政策工具箱。他的研究背景是大萧条，这也影响了危机中“不能让金融体系停摆”的判断。" },
      { img: "images/chair-greenspan.jpg", name: "艾伦·格林斯潘", years: "1987–2006", note: "长任期横跨多轮扩张。以风险管理和较低通胀著称，也留下资产泡沫争论。", detail: "格林斯潘任期很长，横跨多轮扩张。市场一度把他的风险管理视为低通胀、低波动的一部分。后来的争论集中在：对资产泡沫是否过于容忍，以及“格林斯潘对策”是否制造了新的道德风险。" },
      { img: "images/chair-volcker.jpg", name: "保罗·沃尔克", years: "1979–1987", note: "以极高利率打碎1970年代大通胀。短期衰退代价很大，却重建了央行抗通胀信誉。", detail: "沃尔克接任时，美国仍困在高通胀里。他把政策利率推到极高水平，短期衰退代价很大，但通胀预期被重新锚定。后来的央行独立性讨论，经常回到这一段：抗通胀信誉需要看得见的代价来重建。" },
      { img: "images/chair-martin.jpg", name: "威廉·麦克切斯尼·马丁", years: "1951–1970", note: "任期最长的主席之一。名言是在宴会正热闹时把酒杯拿走，强调逆周期约束。", detail: "马丁任期从财政部–联储协议之后开始，是任期最长的主席之一。他强调央行要在经济过热时提前收手。那句“宴会正热闹时把酒杯拿走”，后来成了逆周期政策最常被引用的比喻。" }
    ],
    glossary: [
      { id: "fomc", term: "FOMC", short: "联邦公开市场委员会", body: "美国货币政策的决策机构。成员包括理事会全体理事、纽约联储主席，以及其余地区联储主席中每年轮换的投票委员。每年通常召开八次例会。" },
      { id: "dual", term: "双重使命", short: "最大就业与物价稳定", body: "国会交给美联储的核心目标。物价稳定目前以PCE通胀2%作为长期目标。就业没有单一数字目标，委员会根据一系列劳动力市场指标判断。" },
      { id: "ffr", term: "联邦基金利率", short: "银行间隔夜拆借利率", body: "存款机构用准备金相互借贷的利率。FOMC设定目标区间，再通过管理利率把实际成交利率保持在区间内。" },
      { id: "iorb", term: "IORB", short: "准备金余额利率", body: "银行把准备金存放在美联储所能获得的利率。它是利率走廊的关键底部工具，银行通常不愿以明显低于该利率的价格把钱借出去。" },
      { id: "onrrp", term: "隔夜逆回购", short: "ON RRP", body: "符合条件的机构把现金交给美联储、换取证券，并在次日反向交易。它为非银机构提供利率下限，帮助把短期利率托在目标区间内。" },
      { id: "qe", term: "量化宽松", short: "大规模资产购买", body: "央行在政策利率接近下限时，购买国债或机构抵押贷款支持证券，以压低长期利率并增加准备金。相反方向的缩减持仓通常称为缩表。" },
      { id: "pce", term: "PCE", short: "个人消费支出物价指数", body: "美联储更偏好的通胀指标，由经济分析局发布。它覆盖的消费篮子和权重调整方式与CPI不同，因此两者读数经常不一致。" },
      { id: "sep", term: "点阵图 / SEP", short: "经济预测摘要", body: "每年3、6、9、12月随议息会议发布。每位与会者提交对增长、失业、通胀和合适政策利率的判断。图上每个点是一位官员，不是委员会投票结果。" },
      { id: "dxy", term: "美元指数", short: "DXY", body: "美元对欧元、日元、英镑、加元、瑞典克朗和瑞士法郎的加权指数。上升表示美元相对这篮子货币走强。" },
      { id: "reserve", term: "储备货币", short: "全球官方与私人部门持有的核心货币", body: "美元在全球外汇储备、贸易计价和跨境融资中占比最高。这使美国利率变化会迅速传到其他经济体。" },
      { id: "real", term: "实际利率", short: "名义利率减去通胀", body: "衡量资金的真实成本。名义利率很高但通胀更高时，实际利率仍可能偏低。黄金和长久期资产对实际利率尤其敏感。" },
      { id: "ample", term: "充裕准备金", short: "ample reserves", body: "银行体系持有足够多的准备金，使利率主要由管理利率而不是准备金余缺决定。这是后危机时代美联储的操作框架。" },
      { id: "discount", term: "贴现窗", short: "银行向联储借款的窗口", body: "存款机构可以合格抵押品向本地区联储借款。一级信贷利率通常设在目标区间上限附近，是银行流动性的后备来源。" },
      { id: "swap", term: "央行互换", short: "美元流动性互换额度", body: "美联储与其他主要央行约定的美元互换安排。离岸美元融资紧张时，外国央行可获得美元并转贷给本地机构，减轻全球美元荒。" }
    ]
  },

  en: {
    pageTitle: "The Fed and Dollar Policy",
    brandBadge: "FED · USD POLICY",
    brandTitle: "The Fed and the Dollar",
    langBtn: "中文",
    heroAlt: "The Marriner S. Eccles Building, headquarters of the Federal Reserve Board in Washington, D.C.",
    heroFallback: "ECCLES BUILDING",
    heroKicker: "DECEMBER 2026 POLICY SNAPSHOT",
    heroHeading: "Rates are rising again, and the dollar is near a 21-month high",
    heroSub: "The Fed is charged with prices and employment. The dollar is the world’s invoicing, settlement, and haven currency. Start with the rate corridor, the inflation gap, and cross-border flows.",
    snapshotNote: "Figures as of 30 Dec 2026. Policy rates from the 9 Dec FOMC decision; PCE is November year-over-year; unemployment is November; DXY and the 10-year yield are around intraday levels that day; the balance sheet is the 23 Dec H.4.1. This page is for learning, not investment advice.",
    macros: [
      { label: "Fed funds target", value: "4.00–4.25%", sub: "Raised 25 bp on 9 Dec", tone: "gold" },
      { label: "PCE inflation", value: "3.8%", sub: "Nov y/y · core 3.4%", tone: "red" },
      { label: "Unemployment", value: "4.0%", sub: "November · job gains near labor-force growth", tone: "green" },
      { label: "Dollar index DXY", value: "106.8", sub: "Near a 21-month high", tone: "gold" },
      { label: "10-year Treasury", value: "5.07%", sub: "Around 30 Dec intraday", tone: "gold" },
      { label: "Balance sheet", value: "$6.758T", sub: "H.4.1 on 23 Dec", tone: "muted" }
    ],
    pills: [
      { id: "overview", label: "Overview" },
      { id: "mandate", label: "Mandate" },
      { id: "simulator", label: "Lab" },
      { id: "tools", label: "Tools" },
      { id: "path", label: "Path" },
      { id: "timeline", label: "Timeline" },
      { id: "articles", label: "Read" },
      { id: "quiz", label: "Quiz" },
      { id: "chairs", label: "Chairs" },
      { id: "glossary", label: "Terms" }
    ],
    ticker: [
      "Fed funds 4.00–4.25%",
      "IORB 4.15%",
      "PCE 3.8%",
      "Core PCE 3.4%",
      "Unemployment 4.0%",
      "DXY 106.8",
      "10-year 5.07%",
      "Balance sheet $6.758T",
      "Next FOMC 26–27 Jan"
    ],
    mandateTag: "DUAL MANDATE",
    mandateTitle: "How far is inflation from the goal",
    mandateDesc: "Stable prices has a number: 2 percent PCE over the longer run. Employment has no single target, so this panel leads with the inflation gap and uses unemployment only as a contrast.",
    mandateBars: [
      { label: "PCE y/y", value: 3.8, max: 5, target: 2, tone: "red", note: "1.8 points above the 2% goal" },
      { label: "Core PCE", value: 3.4, max: 5, target: 2, tone: "gold", note: "Still well above target" },
      { label: "Unemployment", value: 4.0, max: 8, target: null, tone: "green", note: "Labor market still steady; no legal numeric goal" }
    ],
    pathTag: "TRANSMISSION",
    pathTitle: "Where a hike actually travels",
    pathDesc: "Open each step to see how a rate decision reaches the dollar, Treasuries, and household costs. Transmission is sequenced, and it leaks.",
    pathSteps: [
      { title: "The FOMC sets a target range", body: "The Committee first decides which band fed funds should occupy. On 9 December that band became 4.00%–4.25%." },
      { title: "The New York Fed keeps trades inside the corridor", body: "IORB, overnight reverse repo, and standing repo pin or cap overnight funding, so the funds rate usually does not wander out of the range on its own." },
      { title: "Front-end yields and funding costs reprice", body: "Bills, repo, and commercial paper move first. Credit cards and floating-rate loans follow." },
      { title: "Long Treasuries, mortgages, and valuations", body: "The 10-year yield also digests growth, inflation expectations, and Treasury supply. Mortgages and long-duration assets therefore do not move one-for-one with the front end." },
      { title: "The dollar and cross-border capital", body: "A change in rate gaps rewrites the relative return on dollar assets. DXY, emerging-market currencies, and commodity quotes then trade the new expectation." },
      { title: "Inflation, jobs, and the next decision", body: "Policy works with lags. A hike decided today often needs several quarters to show up fully in prices and employment, then feeds the next meeting." }
    ],
    timelineTag: "TIMELINE",
    timelineTitle: "Turns that still shape Fed and dollar stories",
    timelineDesc: "Institutions, anti-inflation credibility, and crisis tools are the backdrop for today’s headlines.",
    timeline: [
      { year: "1913", title: "Federal Reserve Act", body: "The United States created the Federal Reserve System, putting note issue, clearing, and lender-of-last-resort functions inside one central-bank framework." },
      { year: "1951", title: "Treasury–Fed Accord", body: "The Fed regained room to set rates independently. Martin later described the job as taking away the punch bowl just as the party gets going." },
      { year: "1971", title: "The dollar leaves gold", body: "Bretton Woods ended and major currencies moved toward floating rates. The dollar kept its reserve role, but the exchange rate entered policy debate more directly." },
      { year: "1979", title: "The Volcker shock", body: "The Fed used extremely high rates to break the Great Inflation. The recession cost was severe; the gain was restored anti-inflation credibility." },
      { year: "2008", title: "Zero rates and QE", body: "Once the policy rate sat near its floor, large-scale asset purchases became the main tool for lowering longer-term yields and adding reserves." },
      { year: "2022", title: "A rapid hiking cycle", body: "After pandemic-era inflation ran hot, the Committee lifted rates quickly from near zero. The dollar and global funding conditions tightened together." },
      { year: "2026", title: "Hikes restart", body: "Warsh became chair on 22 May. The Committee restarted hikes in September, then raised the range another 25 basis points to 4.00%–4.25% on 9 December." }
    ],
    simPresetsLabel: "One-tap scenarios",
    simPresets: [
      { id: "now", label: "Current snapshot", rate: 4.125, inflation: 3.8, balance: 6.76 },
      { id: "hike", label: "One more hike", rate: 4.375, inflation: 3.8, balance: 6.76 },
      { id: "cool", label: "Inflation cools to 2.4%", rate: 4.125, inflation: 2.4, balance: 6.76 },
      { id: "ease", label: "Balance-sheet ease", rate: 3.125, inflation: 3.8, balance: 8.2 }
    ],
    corridorTag: "RATE CORRIDOR",
    corridorTitle: "Where each administered rate sits",
    corridorDesc: "Read from the floor up: reverse repo, interest on reserves, the target range, then the ceiling. Figures follow the 9 December implementation framework.",
    corridor: [
      { label: "Standing repo / primary credit", value: 4.25, role: "Near the ceiling" },
      { label: "Top of the target range", value: 4.25, role: "Upper fed-funds bound" },
      { label: "Interest on reserve balances", value: 4.15, role: "What banks earn on reserves" },
      { label: "Bottom of the target range", value: 4.00, role: "Lower fed-funds bound" },
      { label: "Overnight reverse repo", value: 4.00, role: "Floor for non-banks" }
    ],
    holdingsTag: "BALANCE SHEET",
    holdingsTitle: "What sits inside $6.758 trillion",
    holdingsDesc: "The 23 December H.4.1 still shows Treasuries and agency mortgage-backed securities as the bulk of the portfolio.",
    holdings: [
      { label: "U.S. Treasuries", value: "$4.61 trillion", share: 68.2 },
      { label: "Agency MBS", value: "$1.87 trillion", share: 27.7 },
      { label: "Other assets", value: "About $0.28 trillion", share: 4.1 }
    ],
    checkTag: "HOW TO READ",
    checkTitle: "Five checks for the next FOMC",
    checkDesc: "The next meeting is 26–27 January 2027. Fix the reading order first, and headlines are less likely to pull you off course.",
    checks: [
      "Was it a hike, a cut, or a hold, and was the vote unanimous?",
      "Which sentences were added or deleted versus the last statement?",
      "Did the dot-plot median or the spread change?",
      "Did the press conference sound more worried about inflation or jobs?",
      "Three weeks later, do the minutes treat the move as a one-off or a cycle?"
    ],
    quizTag: "QUICK CHECK",
    quizTitle: "Four questions to test the read",
    quizDesc: "After you answer, the page shows right or wrong and one sentence of explanation. This is a reading drill, not an exam.",
    quizSubmit: "See the score",
    quizReset: "Try again",
    quizScore: "Correct",
    quizQuestions: [
      {
        q: "What is the core of the Fed’s legal dual mandate?",
        options: ["A stable dollar and gold price", "Maximum employment and stable prices", "The lowest possible Treasury funding cost", "A positive stock-market year"],
        answer: 1,
        explain: "Congress assigned the Fed maximum employment and stable prices. The dollar’s official exchange-rate voice sits with Treasury, not in the Fed’s legal target."
      },
      {
        q: "What mainly keeps fed funds inside the target range today?",
        options: ["Draining reserves every day", "A corridor of administered rates", "Treasury setting deposit and loan rates", "The dollar index adjusting automatically"],
        answer: 1,
        explain: "In an ample-reserves regime, IORB and overnight reverse repo support the floor, while the discount window and standing repo help cap the top."
      },
      {
        q: "What does each dot on the dot plot represent?",
        options: ["One 25-basis-point hike", "One participant’s rate view", "Market pricing for the next meeting", "Treasury’s FX stance"],
        answer: 1,
        explain: "Each dot is one participant’s view of the appropriate funds rate. It is not a Committee vote and not a promised path."
      },
      {
        q: "When the dollar jumps, which questions help most?",
        options: ["Only today’s DXY close", "Rate expectations, haven demand, or trouble in another economy", "Only whether gold rose", "Only whether the chair spoke that day"],
        answer: 1,
        explain: "All three forces can lift the dollar. The policy meaning differs: U.S. rates, haven flows, or another economy’s own problem."
      }
    ],
    dock: [
      { id: "overview", label: "Home" },
      { id: "simulator", label: "Lab" },
      { id: "articles", label: "Read" },
      { id: "quiz", label: "Quiz" }
    ],
    chairTap: "Tap a card for what that tenure left behind",
    chairsTapHint: "Open a card to see the key choices of that tenure.",
    simTag: "POLICY LAB",
    simTitle: "Rates, inflation, and dollar transmission",
    simDesc: "Move the policy rate, inflation, and the balance sheet to see a teaching gauge of financial conditions and the illustrative response of the dollar, Treasuries, gold, and stocks. This is a classroom model, not a forecast.",
    simScoreLabel: "ILLUSTRATIVE",
    sliderRate: "Policy-rate midpoint",
    sliderInflation: "Inflation (PCE)",
    sliderBalance: "Balance-sheet size",
    tankLabel: "Financial-conditions tightness",
    tankLoose: "Easier",
    tankTight: "Tighter",
    realRateLabel: "Illustrative real rate",
    assets: {
      usd: { name: "US dollar", up: "A wider rate gap tends to support the dollar", down: "A narrower gap tends to weigh on the dollar", flat: "The rate gap barely changed" },
      ust: { name: "Treasury prices", up: "Yields fall, so existing bonds look firmer", down: "Yields rise, so existing bond prices come under pressure", flat: "Long-duration prices barely moved" },
      gold: { name: "Gold", up: "A lower real rate cuts the opportunity cost of holding gold", down: "A higher real rate pressures gold", flat: "The real rate barely changed" },
      stocks: { name: "US equity valuations", up: "A lower discount rate makes duration-heavy assets easier to reprice higher", down: "A higher discount rate makes multiple expansion harder", flat: "The discount rate barely changed" },
      housing: { name: "Housing finance", up: "Mortgage rates ease and payment burdens lighten", down: "Mortgage rates rise and cash buyers matter more", flat: "Financing conditions barely changed" },
      em: { name: "EM currencies", up: "Pressure from dollar funding looks lighter", down: "A firmer dollar raises FX and capital-flow stress", flat: "The cross-border rate gap barely changed" }
    },
    simDisclaimer: "The model treats policy rate minus inflation as a rough real-rate proxy, and treats a smaller balance sheet as extra tightening. Real markets also trade growth, geopolitics, Treasury supply, and risk appetite.",
    toolsTag: "IMPLEMENTATION",
    toolsTitle: "How the current rate corridor is implemented",
    toolsDesc: "The FOMC sets a target range. The New York Fed’s Open Market Desk then uses administered rates and daily operations to keep fed funds inside that corridor.",
    toolsRows: [
      ["Fed funds target range", "4.00% – 4.25%"],
      ["Interest on reserve balances", "4.15%"],
      ["Overnight reverse repo rate", "4.00%"],
      ["Standing repo rate", "4.25%"],
      ["Primary credit rate", "4.25%"],
      ["Balance sheet (23 Dec)", "$6.758 trillion"]
    ],
    toolsNote: "The statement still says the Committee is maintaining ample reserves. The directive tells the Desk to buy Treasury bills, and other Treasuries with 3 years or less remaining if needed, to keep reserves ample; to roll over Treasury principal; and to reinvest agency principal into Treasury bills.",
    calendarTag: "CALENDAR",
    calendarTitle: "Dates that can reprice the dollar",
    calendarDesc: "FOMC meetings, inflation releases, and minutes are the usual catalysts for short-run moves in the dollar and Treasuries.",
    calendarRows: [
      ["December meeting minutes", "30 Dec 2026, afternoon ET"],
      ["Next FOMC", "26–27 Jan 2027"],
      ["December CPI", "13 Jan 2027"],
      ["December PCE", "28 Jan 2027"]
    ],
    sepTag: "DOT PLOT",
    sepTitle: "December SEP medians",
    sepDesc: "The dots are not a promise. They record each participant’s year-end view of rates and the economy under policy they themselves think appropriate.",
    sepRows: [
      ["Fed funds 2026 / 2027", "4.1% / 4.6%"],
      ["PCE inflation 2026 / 2027", "3.7% / 2.4%"],
      ["Core PCE 2026 / 2027", "3.3% / 2.7%"],
      ["Unemployment 2026 / 2027", "4.1% / 4.2%"],
      ["Real GDP 2026 / 2027", "2.9% / 2.5%"],
      ["Longer-run funds rate", "3.4%"]
    ],
    articlesTitle: "Deep reads",
    expand: "Read more",
    collapse: "Show less",
    chairsTag: "CHAIRS",
    chairsTitle: "How chairs rewrote the reaction function",
    chairsDesc: "The chair does not set rates alone, but does shape communication, crisis tools, and the tolerance for inflation. Swipe sideways for the key tenures.",
    chairsPhotoNote: "Photos are from the Board’s public gallery, including official portraits and historical meeting scenes.",
    glossaryTag: "GLOSSARY",
    glossaryTitle: "Open these terms and the essays read faster",
    glossaryDesc: "Gold dashed words in the text are tappable. This is the full list.",
    sheetKicker: "TERM",
    sheetClose: "Close",
    footer: "This page compiles public sources to explain the Fed’s mandate, rate tools, and the dollar’s role. Figures change when official releases update. Nothing here is investment, trading, or legal advice.",
    sourcesLabel: "Main sources",
    sources: "FOMC statement and implementation note, H.4.1, BLS, BEA, and the U.S. Treasury yield curve.",
    articles: [
      {
        id: "ch-fed",
        num: "01",
        img: "images/hero-eccles.jpg",
        alt: "Exterior of the Eccles Building",
        title: "What the Federal Reserve actually does",
        summary: "It is not the Treasury and not a commercial bank. It is the U.S. central-bank system, with a legal job: maximum employment, stable prices, and moderate long-term rates.",
        fact: "The Federal Reserve Act of 1913 created the System. The Board sits in the Eccles Building in Washington; twelve Reserve Banks operate across the country.",
        html: `
          <p>People often talk as if one chair “sets” the funds rate. The decision body is the <span class="glossary-term" data-term="fomc">FOMC</span>: seven governors, the New York Fed president, and four rotating votes from the other Reserve Bank presidents. Communication can sound personal. The vote is still a committee act.</p>
          <p>Congress assigned a <span class="glossary-term" data-term="dual">dual mandate</span>: maximum employment and stable prices. Moderate long-term rates are also in the statute, but daily debate almost always orbits the first two. When jobs look weak, easier policy is easier to defend. When inflation stays above target, hikes or delayed cuts become the main story.</p>
          <p>The Fed also supervises banks, runs payment rails, and acts as lender of last resort. In 2008 and 2020, markets first felt disappearing liquidity, not a 25-basis-point headline. Discount-window loans, swap lines, and emergency facilities sat closer to the scene than the phrase “rate cut.”</p>
          <p>Independence is the other pillar. The chair is nominated by the president and confirmed by the Senate, on a clock that does not match the election cycle. Independence is not the same as being unsupervised: the chair testifies to Congress and must explain how policy serves the legal goals. Markets often trade that tension between independence and accountability.</p>
        `
      },
      {
        id: "ch-rate",
        num: "02",
        img: "images/fomc-2026.jpg",
        alt: "FOMC meeting in June 2026",
        title: "How a target range becomes the economy’s funding price",
        summary: "The Fed does not set mortgage rates or the dollar exchange rate by decree. It pins the overnight price of reserves, and other rates reprice around that anchor.",
        fact: "On 9 December 2026 the FOMC voted 12–0 to lift the funds target to 4.00%–4.25%. Interest on reserves rose to 4.15%, and the primary credit rate rose to 4.25%.",
        html: `
          <p>The <span class="glossary-term" data-term="ffr">federal funds rate</span> is the overnight rate on reserve loans between banks. The Committee sets a 25-basis-point target range, not a single print to two decimal places.</p>
          <p>Today’s framework relies on ample reserves. Banks can leave extra cash at the Fed and earn <span class="glossary-term" data-term="iorb">IORB</span>. Money funds and other eligible firms can place cash in the <span class="glossary-term" data-term="onrrp">overnight reverse repo</span> facility. Those administered rates form the floor of the corridor. The discount window and standing repo facility help cap the top. While reserves stay ample, fed funds usually sit inside the corridor without day-to-day fine-tuning of reserve scarcity.</p>
          <p>When the target moves, Treasury yields, commercial paper, mortgages, and corporate bonds reprice. They do not move one-for-one. The front end listens to the Fed. The long end also digests growth, inflation expectations, and Treasury supply. That is why a hike can arrive while long yields do not rise in lockstep.</p>
          <p>For households, transmission lags. Credit cards and some loans move quickly. Fixed-rate mortgages move slowly. Business investment and hiring move slower still. Policy works with lags: a hike decided today may take several quarters to show up fully in prices and jobs.</p>
        `
      },
      {
        id: "ch-tools",
        num: "03",
        img: "images/boardroom.jpg",
        alt: "Board Room inside the Eccles Building",
        title: "The toolkit: rates, plus the balance sheet",
        summary: "The policy rate is the accelerator and brake. The balance sheet is a second valve. QE adds reserves; runoff lets holdings mature without full reinvestment.",
        fact: "On 23 December 2026, Federal Reserve total assets were about $6.758 trillion, including about $4.61 trillion of Treasuries and $1.87 trillion of agency mortgage-backed securities.",
        html: `
          <p>When the policy rate is already near zero, further cuts have less room. In crises the Fed turned to large purchases of Treasuries and agency MBS, the program known as <span class="glossary-term" data-term="qe">quantitative easing</span>. Purchases pushed down longer-term yields and added reserves.</p>
          <p>The reverse is balance-sheet runoff. If maturing principal is not fully reinvested, the portfolio shrinks and reserves decline. Runoff is quieter than a hike, but liquidity-sensitive markets still notice.</p>
          <p>The December 2026 directive still aims at ample reserves. It tells the Desk to buy Treasury bills when needed to keep reserves ample, and to keep reinvesting agency principal into bills. That is neither crisis-peak unlimited expansion nor a return to scarce-reserve plumbing.</p>
          <p>The discount window remains the classic way for banks to borrow from the central bank. It still carries some stigma, which is why standing repo facilities exist as a more market-like backstop. One sentence is enough: rates decide how expensive money is; the balance sheet and emergency tools decide whether money is there in time.</p>
        `
      },
      {
        id: "ch-dollar",
        num: "04",
        img: "images/eccles-front.jpg",
        alt: "Front facade of the Eccles Building with the U.S. flag",
        title: "Why the dollar shows up in every rate story",
        summary: "The dollar invoices trade, commodities, and a large share of cross-border debt. When U.S. rates move, global capital recalculates whether dollar assets still pay enough.",
        fact: "On 30 December 2026 the dollar index traded near 106.8, close to a 21-month high, while the 10-year Treasury yield was about 5.07%.",
        html: `
          <p>The <span class="glossary-term" data-term="dxy">dollar index</span> measures the dollar against a basket of major currencies. The euro has the largest weight, followed by the yen, sterling, and others. It is not an average of every exchange rate, and it is not the yuan-dollar quote, but it is a useful thermometer for broad dollar momentum.</p>
          <p>Higher U.S. rates usually raise the relative return on dollar assets and attract inflows, which can firm the currency. If markets come to believe cuts will arrive sooner, the dollar can weaken in advance. FX trades expectations, not only the decision that has already been announced.</p>
          <p>A stronger dollar travels through several pipes. Imports become cheaper in the United States, which can help disinflation. U.S. exporters find foreign sales harder. Emerging markets with dollar debt see repayment burdens rise when their currencies fall. Because many commodities are priced in dollars, a firmer dollar also squeezes local purchasing power.</p>
          <p>Separate cyclical strength from structural role. <span class="glossary-term" data-term="reserve">Reserve-currency</span> status rests on Treasury-market depth, legal institutions, and financial plumbing. One FOMC meeting does not rewrite that. The dollar can swing hard in the short run. Whether the world still invoices in dollars is a slower question.</p>
        `
      },
      {
        id: "ch-usdpolicy",
        num: "05",
        img: "images/martin-bldg.jpg",
        alt: "Exterior of the Martin Building",
        title: "Dollar policy is not only the Fed’s job",
        summary: "The Fed leads on interest rates. Exchange-rate language and any intervention tradition sit more with the Treasury. Read monetary policy and FX policy as separate tracks.",
        fact: "The Treasury is responsible for the official U.S. stance on the dollar. The New York Fed can execute FX operations as fiscal agent. The Fed’s legal goals do not include a chosen level for the dollar.",
        html: `
          <p>Headlines often write “strong dollar” as if it were a Fed target. It is not. The Fed targets jobs and prices. Dollar appreciation can lower import prices and help disinflation; depreciation can lift import costs and make inflation stickier. The exchange rate is a transmission channel, not the legal objective.</p>
          <p>The Treasury owns the official exchange-rate voice. Strong-dollar language, currency-manipulation assessments, and reports on major trading partners usually come from Treasury. Actual U.S. intervention is rare in the modern era, but the split remains: the central bank manages monetary conditions; Treasury speaks for FX policy.</p>
          <p>A quieter pipe is the central-bank swap line. When offshore dollar funding seizes up, the Fed can lend dollars to other central banks, which then on-lend at home. That is not “managing the exchange rate.” It is a way to stop a dollar squeeze from feeding back into U.S. financial conditions.</p>
          <p>When the dollar jumps, ask three questions. Did U.S. rate expectations change? Did haven demand surge? Or did another economy stumble on its own? All three can lift the dollar. The policy meaning is different in each case.</p>
        `
      },
      {
        id: "ch-read",
        num: "06",
        img: "images/warsh-press.jpg",
        alt: "Chair Warsh at the 9 December 2026 FOMC press conference",
        title: "How to read an FOMC meeting",
        summary: "The statement is short. Repricing usually comes from changed wording, the dots, and the press conference. A fixed reading order cuts through the noise.",
        fact: "The December 2026 statement described strong growth and still-elevated inflation. The SEP median for the funds rate at the end of 2027 rose to 4.6%, a sign that officials still saw room for further tightening.",
        html: `
          <p>Start with the decision: hike, cut, or hold, and whether the vote was unanimous. Then compare the statement with the previous one and mark deleted or added sentences. The December 2026 text kept the focus on inflation remaining elevated and on returning inflation to the 2 percent goal in a timely way.</p>
          <p>Next read the <span class="glossary-term" data-term="sep">Summary of Economic Projections</span> and the dots. The median shows where officials collectively place rates, inflation, unemployment, and growth. The spread shows how aligned the Committee is. The dots are not a promised path, and officials often warn markets not to treat them as a plan.</p>
          <p>In the press conference, reporters probe the reaction function. If inflation falls faster, would hikes stop? If jobs weaken clearly, would the priority shift? Chairs usually refuse a calendar path, but they do reveal which risk they fear more.</p>
          <p>Minutes arrive three weeks later and show how many participants held each view. For dollar traders, minutes sometimes confirm whether a move was a one-off or a midpoint in a cycle. The December 2026 minutes are scheduled for 30 December, inside the watch window before the next meeting.</p>
        `
      },
      {
        id: "ch-now",
        num: "07",
        img: "images/eccles-1937.jpg",
        alt: "The Eccles Building at its 1937 opening",
        title: "Putting the late-2026 pieces together",
        summary: "Inflation is still above target, growth and jobs have not stalled, and the Committee chose to hike again. The dollar and long Treasuries have already repriced to a higher-for-longer mix.",
        fact: "November CPI was 3.7% year over year and core CPI 2.9%. November PCE was 3.8% and core PCE 3.4%. November unemployment was 4.0%. Those inflation readings remain well above the 2% goal.",
        html: `
          <p>Line up the latest prints and the picture is fairly clear. Growth is resilient, unemployment is near 4%, and inflation is still above 3%. For a central bank with a 2% goal, that mix is hard to square with a quick pivot to ease.</p>
          <p>After the tightening restart in September 2026, the Committee raised rates another 25 basis points in December. Chair Kevin Warsh said inflation was still too high and that current trends pointed to the need for further action. Markets then marked up the odds of another hike in January 2027.</p>
          <p>A firmer dollar fits that mix: front-end U.S. rate expectations rose, the long end moved back near 5%, and haven demand remained. For non-U.S. assets, funding costs, FX translation, and risk appetite can all shift at once. Inside the United States, higher rates keep leaning on interest-sensitive sectors while adding restraint to inflation.</p>
          <p>You do not need to forecast the next meeting to use this page. A better drill is: after each release, ask whether it changed the inflation path, the jobs path, or only market positioning. The Fed reacts to the first two. Short-run dollar moves often include the third.</p>
        `
      }
    ],
    chairs: [
      { img: "images/chair-warsh.jpg", name: "Kevin Warsh", years: "2026–present", note: "17th chair, sworn in on 22 May 2026. Inflation reaccelerated on his watch, and the Committee hiked again in September and December.", detail: "Warsh became the 17th chair on 22 May 2026. After inflation reaccelerated, the Committee restarted hikes in September and voted 12–0 on 9 December to raise the range another 25 basis points. The open question for his tenure is whether inflation returns to a 2 percent path, and whether further tightening stays on the table." },
      { img: "images/chair-powell.jpg", name: "Jerome Powell", years: "2018–2026", note: "Led the pandemic response and the later inflation fight: rates to near zero and a larger balance sheet, then rapid hikes from 2022.", detail: "Powell’s tenure covered both the pandemic shock and the later inflation fight. In 2020 rates went to near zero and the balance sheet expanded sharply. From 2022 the Committee hiked quickly and put disinflation back at the center. Markets remember that crisis tools and later correction can sit in the same chairmanship." },
      { img: "images/chair-yellen.jpg", name: "Janet Yellen", years: "2014–2018", note: "First woman to chair the Board. Oversaw a slow post-crisis normalization and put heavy weight on labor-market repair and forward guidance.", detail: "Yellen was the first woman to chair the Board. She lifted rates slowly after the crisis and put communication weight on labor-market repair, forward guidance, and the risk of tightening too soon. Normalization was designed as a readable staircase, not a sudden turn." },
      { img: "images/chair-bernanke.jpg", name: "Ben Bernanke", years: "2006–2014", note: "Took rates to zero in the financial crisis and launched large-scale asset purchases. His scholarship centered on the Great Depression.", detail: "Bernanke took rates to zero in the financial crisis and launched large-scale asset purchases. Unconventional tools moved from emergency arrangements into the post-crisis toolkit. His Depression research also shaped the judgment that the financial system could not be allowed to seize up." },
      { img: "images/chair-greenspan.jpg", name: "Alan Greenspan", years: "1987–2006", note: "A long tenure across several expansions, associated with risk management and low inflation, and still debated for asset-boom years.", detail: "Greenspan served across several expansions. Markets once treated his risk-management style as part of low inflation and low volatility. Later debate focused on whether asset booms were tolerated too readily, and whether a perceived Greenspan put created new moral hazard." },
      { img: "images/chair-volcker.jpg", name: "Paul Volcker", years: "1979–1987", note: "Broke the Great Inflation with extremely high rates. The recession cost was severe; the gain was restored anti-inflation credibility.", detail: "Volcker arrived while the United States was still stuck in high inflation. He pushed policy rates to extreme levels. The near-term recession cost was severe, but inflation expectations were re-anchored. Later arguments about central-bank independence often return to this episode: credibility can require a visible cost." },
      { img: "images/chair-martin.jpg", name: "William McChesney Martin", years: "1951–1970", note: "One of the longest-serving chairs. Famous for taking away the punch bowl just as the party gets going.", detail: "Martin’s tenure began after the Treasury–Fed Accord and ranks among the longest. He argued that the central bank should lean against overheating before the boom runs away. The punch-bowl line remains the most quoted image of countercyclical restraint." }
    ],
    glossary: [
      { id: "fomc", term: "FOMC", short: "Federal Open Market Committee", body: "The Fed’s monetary-policy body. It includes all governors, the New York Fed president, and four rotating votes from the other Reserve Bank presidents. It usually meets eight times a year." },
      { id: "dual", term: "Dual mandate", short: "Maximum employment and stable prices", body: "The core goals Congress assigned the Fed. Stable prices currently means 2 percent PCE inflation over the longer run. There is no single numeric employment target; the Committee reads a dashboard of labor-market indicators." },
      { id: "ffr", term: "Federal funds rate", short: "Overnight interbank reserve rate", body: "The rate at which depositories lend reserves to one another. The FOMC sets a target range and uses administered rates to keep trades inside it." },
      { id: "iorb", term: "IORB", short: "Interest on reserve balances", body: "The rate banks earn on reserves left at the Fed. It is a key floor tool: banks generally will not lend much below the rate they can earn risk-free at the central bank." },
      { id: "onrrp", term: "ON RRP", short: "Overnight reverse repurchase agreement", body: "Eligible firms place cash at the Fed overnight against securities. It gives non-banks a floor and helps keep short rates inside the target range." },
      { id: "qe", term: "Quantitative easing", short: "Large-scale asset purchases", body: "When the policy rate is near its floor, the central bank buys Treasuries or agency MBS to lower longer-term yields and add reserves. The reverse, shrinking holdings, is balance-sheet runoff." },
      { id: "pce", term: "PCE", short: "Personal consumption expenditures price index", body: "The Fed’s preferred inflation gauge, published by BEA. Its basket and weights differ from CPI, so the two readings often diverge." },
      { id: "sep", term: "Dot plot / SEP", short: "Summary of Economic Projections", body: "Released with the March, June, September, and December meetings. Each participant submits views on growth, unemployment, inflation, and the appropriate funds rate. Each dot is one official, not a Committee vote." },
      { id: "dxy", term: "Dollar index", short: "DXY", body: "A weighted index of the dollar against the euro, yen, sterling, Canadian dollar, Swedish krona, and Swiss franc. A rise means the dollar is stronger against that basket." },
      { id: "reserve", term: "Reserve currency", short: "The core currency held by official and private users worldwide", body: "The dollar has the largest share of global FX reserves, trade invoicing, and cross-border funding. That is why a change in U.S. rates travels quickly to other economies." },
      { id: "real", term: "Real interest rate", short: "Nominal rate minus inflation", body: "The true cost of money. A high nominal rate can still leave a low real rate if inflation is higher. Gold and long-duration assets are especially sensitive to real rates." },
      { id: "ample", term: "Ample reserves", short: "Ample-reserves operating regime", body: "Banks hold enough reserves that rates are set mainly by administered tools, not by day-to-day reserve scarcity. This is the Fed’s post-crisis operating framework." },
      { id: "discount", term: "Discount window", short: "Banks’ borrowing facility at the Fed", body: "Depositories can borrow from their Reserve Bank against eligible collateral. The primary credit rate usually sits near the top of the target range and is a backstop source of liquidity." },
      { id: "swap", term: "Central-bank swaps", short: "Dollar liquidity swap lines", body: "Standing or temporary arrangements under which the Fed lends dollars to other major central banks. When offshore dollar funding is tight, those banks can on-lend at home and ease a global dollar squeeze." }
    ]
  }
};
