/* ============================================================
   数理统计学习助手 - Local Knowledge Base Chatbot
   ============================================================ */

// ========== PAGE CONTEXT DETECTION ==========
function getCurrentChapter() {
    const path = window.location.pathname;
    if (path.includes('ch6')) return 6;
    if (path.includes('ch7')) return 7;
    if (path.includes('ch9')) return 9;
    if (path.includes('ch10')) return 10;
    if (path.includes('ch11')) return 11;
    if (path.includes('ch12')) return 12;
    if (path.includes('formulas')) return 'formulas';
    if (path.includes('test-selection')) return 'guide';
    return 'index';
}

// ========== KNOWLEDGE BASE ==========
const KNOWLEDGE_BASE = [

    // ==================== 核心定义 (Ch6) ====================
    {
        id: "def-hypothesis-testing",
        category: "definition",
        keywords: ["假设检验", "hypothesis testing", "假设", "检验"],
        question: "什么是假设检验？",
        chapter: "Ch6.1",
        answer: "假设检验(Hypothesis Testing)是统计推断的两大分支之一（另一分支是估计）。它基于随机样本数据，在两个相互冲突的陈述（原假设H₀和备择假设H₁）之间做出选择。核心思想：控制Type I错误概率α，评估观测数据与原假设的兼容程度。"
    },
    {
        id: "def-h0",
        category: "definition",
        keywords: ["H0", "原假设", "零假设", "null hypothesis", "H₀"],
        question: "什么是原假设(H₀)？",
        chapter: "Ch6.1",
        answer: "原假设(Null Hypothesis) H₀是被'保护'的假设——只有当我们有足够证据时才能拒绝它。通常表达为'无效应'或'无差异'。例如：H₀: μ=25.0（添加剂无效）、H₀: p=0.5（硬币公平）。我们通过控制Type I错误概率α来保护H₀，避免轻易拒绝它。"
    },
    {
        id: "def-h1",
        category: "definition",
        keywords: ["H1", "备择假设", "对立假设", "alternative hypothesis", "H₁"],
        question: "什么是备择假设(H₁)？",
        chapter: "Ch6.1",
        answer: "备择假设(Alternative Hypothesis) H₁是与原假设对立的陈述，是我们希望找到证据支持的主张。有三种形式：(1) 右侧 H₁: μ>μ₀；(2) 左侧 H₁: μ<μ₀；(3) 双侧 H₁: μ≠μ₀。选择哪种形式取决于研究问题的实际需求。"
    },
    {
        id: "def-pvalue",
        category: "definition",
        keywords: ["p值", "p-value", "P值", "P value", "显著性概率"],
        question: "什么是P值(P-value)？",
        chapter: "Ch6.2",
        answer: "P值是在原假设H₀为真的条件下，观测到与当前检验统计量一样极端或更极端的值的概率（相对于H₁的方向）。决策规则：若P-value ≤ α，则拒绝H₀。P值是能拒绝H₀的最小显著性水平。\n\n关键理解：P值 = P(数据 | H₀真)，而 ≠ P(H₀真 | 数据)！这是条件概率的方向性。"
    },
    {
        id: "def-alpha",
        category: "definition",
        keywords: ["显著性水平", "alpha", "α", "significance level"],
        question: "什么是显著性水平(α)？",
        chapter: "Ch6.2",
        answer: "显著性水平α是预先设定的Type I错误概率上界：α = P(拒绝H₀ | H₀为真)。常用值：α=0.05(5%)或0.01(1%)。α=0.05意味着：如果H₀为真，我们错误地拒绝它的概率不超过5%。α必须在看数据之前选定，防止'数据挖泥'和P值操纵。"
    },
    {
        id: "def-test-statistic",
        category: "definition",
        keywords: ["检验统计量", "test statistic", "统计量"],
        question: "什么是检验统计量？",
        chapter: "Ch6.2",
        answer: "检验统计量是观测数据的函数，其数值决定是否拒绝H₀。例如：样本均值Ȳ、(Ȳ-μ₀)/(σ/√n)都是检验统计量。好的检验统计量在H₀为真时的分布是已知的（如N(0,1)、t分布等），这使得我们可以计算P值和构建拒绝域。"
    },
    {
        id: "def-critical-region",
        category: "definition",
        keywords: ["拒绝域", "临界区域", "critical region", "临界值", "critical value"],
        question: "什么是拒绝域和临界值？",
        chapter: "Ch6.2",
        answer: "拒绝域(Critical Region) C是检验统计量取值中导致拒绝H₀的集合。临界值(Critical Value)是拒绝域的边界点。例如：对于H₁: μ>μ₀, α=0.05, C={z: z≥1.64}，临界值为1.64。如果观测到的检验统计量落在拒绝域内，则拒绝H₀。"
    },
    {
        id: "def-type1",
        category: "definition",
        keywords: ["第一类错误", "type I error", "type 1 error", "弃真"],
        question: "什么是第一类错误(Type I Error)？",
        chapter: "Ch6.4",
        answer: "第一类错误(Type I Error)：H₀为真时错误地拒绝H₀。概率=α（显著性水平）。\n\n类比：法庭上冤枉无辜者（判无罪的被告有罪）。\n\n我们通过设定小的α（如0.05）来控制Type I错误——需要'超越合理怀疑'的证据才能拒绝H₀。"
    },
    {
        id: "def-type2",
        category: "definition",
        keywords: ["第二类错误", "type II error", "type 2 error", "取伪"],
        question: "什么是第二类错误(Type II Error)？",
        chapter: "Ch6.4",
        answer: "第二类错误(Type II Error)：H₀为假(H₁为真)时未能拒绝H₀。概率=β。\n\n类比：法庭上放过罪犯（判有罪的被告无罪）。\n\nβ不是一个固定值——它依赖于H₁下的真实参数值。例如：若真实μ=25.75（仅略大于H₀的25.0），β=47%；若真实μ=26.8（远大于25.0），β=0.68%。"
    },
    {
        id: "def-power",
        category: "definition",
        keywords: ["功效", "power", "检验功效", "1-β"],
        question: "什么是检验功效(Power)？",
        chapter: "Ch6.4",
        answer: "功效(Power)=1-β=当H₁为真时正确拒绝H₀的概率。它代表了检验'识别'H₀为假的能力。\n\n影响功效的四个因素：\n1. α↑ → 功效↑（但Type I错误也增大）\n2. n↑ → 功效↑（更精确的估计）\n3. σ↓ → 功效↑（更少的噪声）\n4. 效应大小|μ-μ₀|↑ → 功效↑（更容易检测）"
    },
    {
        id: "def-glrt",
        category: "definition",
        keywords: ["GLRT", "广义似然比", "likelihood ratio", "似然比检验"],
        question: "什么是广义似然比检验(GLRT)？",
        chapter: "Ch6.5",
        answer: "GLRT基于似然函数构造检验：λ = L(θ̂₀)/L(θ̂) = max_{θ∈ω₀}L(θ)/max_{θ∈Ω}L(θ)。\n\n直觉：若H₀为真，受限MLE≈无限制MLE，λ接近1。λ越小，越倾向于拒绝H₀。\n\n大样本定理(Wilks)：-2logλ →ᵈ χ²₁（当H₀真且n→∞）。这为Z检验、T检验等提供了统一的理论基础。"
    },

    // ==================== 分布知识 (Ch7) ====================
    {
        id: "dist-t",
        category: "distribution",
        keywords: ["t分布", "student t", "t distribution", "学生t"],
        question: "什么是Student's t分布？",
        chapter: "Ch7",
        answer: "t分布的定义：T=U/√(V/ν)，其中U~N(0,1), V~χ²ν, 且U⟂V。记为T~tν。\n\n四个关键性质：\n1. 对称性：PDF关于0对称（与正态相同）\n2. 厚尾：比N(0,1)有更重的尾部（反映用S估计σ的不确定性）\n3. 矩：E[T]=0(ν>1), Var(T)=ν/(ν-2)(ν>2)\n4. 渐近正态：ν→∞时tν→N(0,1)，实践中ν>30可用正态近似\n\n历史：William Gosset于1908年在Guinness啤酒厂工作期间以笔名'Student'发表。"
    },
    {
        id: "dist-chi",
        category: "distribution",
        keywords: ["卡方分布", "chi-square", "χ²", "chi squared"],
        question: "什么是卡方(χ²)分布？",
        chapter: "Ch7",
        answer: "χ²分布的定义：χ²ν = Σᵢ₌₁^ν Zᵢ²，其中Zᵢ~N(0,1) iid。\n\n关键性质：\n1. 不对称，定义域(0,∞)\n2. E[χ²ν]=ν, Var(χ²ν)=2ν\n3. (n-1)S²/σ² ~ χ²_{n-1}（正态样本的样本方差分布）\n\n用途：方差检验(H₀:σ²=σ²₀)、拟合优度检验、列联表独立性检验。"
    },
    {
        id: "dist-f",
        category: "distribution",
        keywords: ["F分布", "F distribution", "F检验"],
        question: "什么是F分布？",
        chapter: "Ch9",
        answer: "F分布的定义：F=(U/p)/(V/q)，其中U~χ²p, V~χ²q, U⟂V。记为F~F_{p,q}。\n\n三个关键性质：\n1. F_{p,q}=1/F_{q,p}（倒数关系）\n2. t²_q = F_{1,q}（t与F的桥梁——解释了T检验与ANOVA的等价性！）\n3. q·F_{p,q}→χ²p（当q→∞）\n\n用途：双总体方差比较(H₀:σ²ₓ=σ²ᵧ)、ANOVA(F=MSTR/MSE)、回归整体显著性检验。"
    },
    {
        id: "dist-normal",
        category: "distribution",
        keywords: ["正态分布", "normal distribution", "高斯", "N(0,1)", "标准正态"],
        question: "标准正态分布N(0,1)有哪些关键分位数？",
        chapter: "Ch6",
        answer: "标准正态分布N(0,1)的关键分位数（必记！）：\n• z₀.₁₀=1.28, z₀.₀₅=1.645\n• z₀.₀₂₅=1.96（最常用！95%双侧CI）\n• z₀.₀₁=2.33, z₀.₀₀₅=2.58\n\n用途：Z检验（方差已知时）、大样本近似、二项比例检验。\n\n所有其他检验分布（t,χ²,F）最终都与正态分布有深层联系。"
    },

    // ==================== 检验步骤 (Ch6-Ch12) ====================
    {
        id: "test-5steps",
        category: "procedure",
        keywords: ["五步法", "步骤", "假设检验步骤", "怎么做假设检验"],
        question: "假设检验的标准五步法是什么？",
        chapter: "Ch6.2",
        answer: "假设检验五步法（所有检验的通用框架）：\n\nStep 1: 确定参数和假设 → H₀: μ=μ₀ vs H₁: μ>μ₀（或<, ≠）\nStep 2: 选择检验统计量及其在H₀下的分布 → T=(Ȳ-μ₀)/(σ/√n)~N(0,1)\nStep 3: 计算观测到的检验统计量 → 代入样本数据\nStep 4: 构建拒绝域（或计算P值）→ 在给定α下确定临界值\nStep 5: 得出结论 → 拒绝或不拒绝H₀（永远不说'接受H₀'！）"
    },
    {
        id: "test-z",
        category: "procedure",
        keywords: ["Z检验", "z test", "z-test", "方差已知"],
        question: "什么时候用Z检验？怎么做？",
        chapter: "Ch6.2",
        answer: "Z检验用于总体方差σ²已知时的均值检验。\n\n检验统计量：Z=(Ȳ-μ₀)/(σ/√n) ~ N(0,1)\n\n决策（α水平）：\n• H₁: μ>μ₀ → 拒绝域 z≥zα，P-value=P(Z>z)\n• H₁: μ<μ₀ → 拒绝域 z≤-zα，P-value=P(Z<z)\n• H₁: μ≠μ₀ → 拒绝域 |z|≥z_{α/2}，P-value=2P(Z>|z|)\n\n也用于：大样本二项比例检验（Z=(p̂-p₀)/√(p₀(1-p₀)/n)）"
    },
    {
        id: "test-t-one",
        category: "procedure",
        keywords: ["T检验", "t test", "t-test", "一样本T", "单样本T", "方差未知"],
        question: "什么时候用T检验（一样本）？怎么做？",
        chapter: "Ch7",
        answer: "T检验用于总体方差σ²未知时的均值检验（这是最常见的情形！）。\n\n检验统计量：T=(Ȳ-μ₀)/(S/√n) ~ t_{n-1}\n\n决策（α水平，df=n-1）：\n• H₁: μ>μ₀ → 拒绝域 t≥t_{α,n-1}\n• H₁: μ<μ₀ → 拒绝域 t≤-t_{α,n-1}\n• H₁: μ≠μ₀ → 拒绝域 |t|≥t_{α/2,n-1}\n\n大样本注意：n>30时t≈N(0,1)，可近似用Z检验（z_{α/2}≈t_{α/2,n-1}）。"
    },
    {
        id: "test-t-pooled",
        category: "procedure",
        keywords: ["pooled t", "合并T", "等方差T", "双样本T等方差"],
        question: "什么时候用Pooled T检验（双样本等方差）？",
        chapter: "Ch9 Case2",
        answer: "Pooled T检验用于两个独立样本，方差未知但假设相等的均值比较。\n\n合并方差：S²ₚ=((n-1)S²ₓ+(m-1)S²ᵧ)/(n+m-2)\n检验统计量：T=(X̄-Ȳ)/(Sₚ√(1/n+1/m)) ~ t_{n+m-2}\n\n使用前提：两样本独立、正态（或大样本）、方差相等。\n\n注意：实践中许多统计学家建议默认使用Welch T检验（不假设等方差），因为它在等方差时几乎一样好，不等方差时远优于Pooled T。"
    },
    {
        id: "test-t-welch",
        category: "procedure",
        keywords: ["welch", "Welch T", "不等方差T", "Satterthwaite"],
        question: "什么时候用Welch's T检验？",
        chapter: "Ch9 Case3",
        answer: "Welch T检验（Welch-Satterthwaite）用于两个独立样本，方差未知且不相等的均值比较。\n\n检验统计量：T=(X̄-Ȳ)/√(S²ₓ/n+S²ᵧ/m) ≈ tν\n自由度ν（取整）：ν=(s²ₓ/n+s²ᵧ/m)²/[(s²ₓ/n)²/(n-1)+(s²ᵧ/m)²/(m-1)]\n\n优势：不假设等方差，更稳健。许多统计软件（如R的t.test()）默认使用Welch T。\n\n建议：如果不确定方差是否相等，直接用Welch T！"
    },
    {
        id: "test-t-paired",
        category: "procedure",
        keywords: ["配对T", "paired t", "配对检验", "前后比较"],
        question: "什么时候用配对T检验？",
        chapter: "Ch9 Case4",
        answer: "配对T检验用于两个相关/配对的样本（如同一受试者前后测、同一产品的两种测量方法）。\n\n核心技巧：定义差值Dᵢ=Xᵢ-Yᵢ，将问题转化为单样本T检验。\n检验统计量：T=D̄/(S_d/√n) ~ t_{n-1}\nH₀: μ_d=0（等价于H₀: μₓ=μᵧ）\n\n重要：绝对不能对配对数据使用独立样本T检验！配对消除了个体间变异，通常比独立设计更有效（更高的功效）。"
    },
    {
        id: "test-f-variance",
        category: "procedure",
        keywords: ["F检验", "方差比较", "方差检验", "等方差检验", "F test for variance"],
        question: "如何用F检验比较两个总体的方差？",
        chapter: "Ch9",
        answer: "F检验用于比较两个正态总体的方差：H₀: σ²ₓ=σ²ᵧ vs H₁: σ²ₓ≠σ²ᵧ。\n\n检验统计量：F=S²ₓ/S²ᵧ ~ F_{n-1,m-1}（在H₀下）\n\n决策（双侧，α=0.05）：\n拒绝H₀如果 F<F_{0.025,n-1,m-1} 或 F>F_{0.975,n-1,m-1}\n或计算 P-value=2×min(P(F<F₀), P(F>F₀))\n\n警告：F检验对方差比的判断对正态性假设非常敏感。若数据偏离正态，考虑Levene检验。"
    },
    {
        id: "test-chi-variance",
        category: "procedure",
        keywords: ["卡方检验方差", "chi square variance", "χ²方差"],
        question: "如何用卡方检验检验总体方差？",
        chapter: "Ch7",
        answer: "卡方检验用于检验正态总体的方差：H₀: σ²=σ²₀。\n\n检验统计量：χ²=(n-1)S²/σ²₀ ~ χ²_{n-1}（在H₀下）\n\n决策（双侧，α=0.05）：\n拒绝H₀如果 χ² ≤ χ²_{α/2,n-1} 或 χ² ≥ χ²_{1-α/2,n-1}\n注意卡方分布不对称，两个临界值不等！\n\n方差置信区间：\n[(n-1)S²/χ²_{1-α/2,n-1}, (n-1)S²/χ²_{α/2,n-1}]"
    },
    {
        id: "test-chi-gof",
        category: "procedure",
        keywords: ["拟合优度", "goodness of fit", "GOF", "卡方拟合"],
        question: "如何进行卡方拟合优度检验？",
        chapter: "Ch10",
        answer: "卡方拟合优度检验判断数据是否来自某个假设分布。\n\n检验统计量：D=Σ(Oᵢ-Eᵢ)²/Eᵢ ≈ χ²_{t-1-s}\n其中Oᵢ=观测频数，Eᵢ=期望频数，t=类别数，s=估计的参数个数。\n\n条件：每类期望频数≥5（否则合并相邻类）。\n\n自由度记忆：\n• 参数全已知（如均匀分布）：df=t-1\n• Poisson(λ未知, MLE估计)：df=t-1-1=t-2\n• 正态(μ,σ²都未知, MLE估计)：df=t-1-2=t-3"
    },
    {
        id: "test-anova",
        category: "procedure",
        keywords: ["ANOVA", "方差分析", "单因素", "one way anova", "F统计量"],
        question: "如何进行单因素ANOVA？",
        chapter: "Ch12",
        answer: "单因素ANOVA比较k个总体的均值：H₀: μ₁=...=μ_k。\n\n平方和分解：SSTOT = SSTR + SSE\nF = MSTR/MSE = (SSTR/(k-1))/(SSE/(n-k)) ~ F_{k-1,n-k}\n\nANOVA表格式：\n来源    | df    | SS   | MS    | F\n处理    | k-1   | SSTR | MSTR  | MSTR/MSE\n误差    | n-k   | SSE  | MSE   |\n总计    | n-1   | SSTOT|\n\n决策：拒绝H₀如果F ≥ F_{1-α,k-1,n-k}（只拒绝过大F值）。\n若显著，用Tukey HSD或Bonferroni进行多重比较。"
    },
    {
        id: "test-contingency",
        category: "procedure",
        keywords: ["列联表", "contingency table", "独立性检验", "卡方独立性"],
        question: "如何检验两个分类变量是否独立？",
        chapter: "Ch10",
        answer: "列联表χ²检验判断两个分类变量是否独立。\n\n期望频数：Êᵢⱼ = (行总和Rᵢ × 列总和Cⱼ)/n\n检验统计量：D₂ = Σ(Oᵢⱼ-Êᵢⱼ)²/Êᵢⱼ ≈ χ²_{(r-1)(c-1)}\n\n自由度：df=(行数-1)×(列数-1)\n\n例：Siskel & Ebert的3×3影评表，df=(3-1)(3-1)=4，D₂=45.37>>13.28→强烈拒绝独立性。"
    },

    // ==================== 公式速查 ====================
    {
        id: "formula-ci-mu",
        category: "formula",
        keywords: ["置信区间", "confidence interval", "CI", "均值置信区间"],
        question: "均值的置信区间公式是什么？",
        chapter: "Ch7",
        answer: "均值μ的(1-α)×100%置信区间：\n\nσ已知：[Ȳ ± z_{α/2}·σ/√n]\nσ未知：[Ȳ ± t_{α/2,n-1}·S/√n]\n大样本(σ未知, n>30)：[Ȳ ± z_{α/2}·S/√n]（近似）\n\nCI与双侧检验的等价性：\n拒绝H₀: μ=μ₀（α水平）⇔ μ₀不在(1-α)CI内"
    },
    {
        id: "formula-ci-variance",
        category: "formula",
        keywords: ["方差置信区间", "σ² CI", "标准差置信区间"],
        question: "方差的置信区间公式是什么？",
        chapter: "Ch7",
        answer: "方差σ²的(1-α)×100%置信区间：\n\n[(n-1)S²/χ²_{1-α/2,n-1}, (n-1)S²/χ²_{α/2,n-1}]\n\n标准差的CI取平方根即可。\n\n注意：分母中的两个χ²值不互为相反数（不对称分布）！"
    },
    {
        id: "formula-regression",
        category: "formula",
        keywords: ["回归公式", "最小二乘", "least squares", "slope", "斜率"],
        question: "最小二乘回归的公式是什么？",
        chapter: "Ch11",
        answer: "最小二乘直线 ŷ=a+bx 的参数估计：\n\n斜率：b = [n·Σxᵢyᵢ-(Σxᵢ)(Σyᵢ)] / [n·Σxᵢ²-(Σxᵢ)²]\n截距：a = ȳ - b·x̄\n\n斜率标准误：SE(b)=S/√(Σ(xᵢ-x̄)²)\n斜率95%CI：b ± t_{α/2,n-2}·SE(b)\n\n均值响应CI：ŷ ± t·S·√(1/n + (x-x̄)²/SSₓ)\n预测区间PI：ŷ ± t·S·√(1 + 1/n + (x-x̄)²/SSₓ)"
    },
    {
        id: "formula-df-gof",
        category: "formula",
        keywords: ["自由度", "degree of freedom", "df", "自由度公式"],
        question: "拟合优度检验的自由度怎么算？",
        chapter: "Ch10",
        answer: "χ²拟合优度检验的自由度公式：df = t - 1 - s\n\nt = 类别数\ns = 从数据估计的参数个数\n\n常见情况：\n• 均匀分布(参数全已知)：df = t-1\n• Poisson(MLE估计λ)：df = t-2\n• 正态(MLE估计μ和σ²)：df = t-3\n• r×c列联表独立性：df = (r-1)(c-1)"
    },

    // ==================== 对比辨析 ====================
    {
        id: "compare-z-vs-t",
        category: "comparison",
        keywords: ["Z检验 vs T检验", "Z和T的区别", "什么时候用Z", "什么时候用T"],
        question: "Z检验和T检验有什么区别？什么时候用哪个？",
        chapter: "Ch6-Ch7",
        answer: "核心区别：σ是否已知。\n\nZ检验：σ已知时使用。检验统计量Z=(Ȳ-μ₀)/(σ/√n)~N(0,1)。\nT检验：σ未知时使用。检验统计量T=(Ȳ-μ₀)/(S/√n)~t_{n-1}。\n\n实际上σ几乎总是未知的！所以T检验远比Z检验常用。\n\nt分布比N(0,1)有更厚的尾部（反映S估计σ的不确定性），但随着n增大(n>30)，t≈N(0,1)。\n\n一句话总结：能确定σ就用Z，不确定就用T。"
    },
    {
        id: "compare-pooled-vs-welch",
        category: "comparison",
        keywords: ["pooled vs welch", "合并T和Welch", "Pooled Welch 区别"],
        question: "Pooled T和Welch T有什么区别？应该选哪个？",
        chapter: "Ch9",
        answer: "核心区别：是否假设两总体方差相等。\n\nPooled T：假设σ²ₓ=σ²ᵧ，合并方差S²ₚ加权平均，df=n+m-2。\nWelch T：不假设等方差，自由度由Satterthwaite公式近似。\n\n建议：如果不确定方差是否相等→默认用Welch T！\n原因：Welch T在等方差时几乎和Pooled T一样好，在不等方差时远优于Pooled T（Pooled T在不等方差时Type I error可能严重偏离名义水平）。"
    },
    {
        id: "compare-independent-vs-paired",
        category: "comparison",
        keywords: ["独立vs配对", "independent paired", "配对和独立"],
        question: "独立样本和配对样本有什么区别？",
        chapter: "Ch9",
        answer: "独立样本：两组观测来自不同个体，没有一一对应关系。用独立T检验（Pooled或Welch）。\n\n配对样本：两组观测来自同一个体（或匹配的个体对），存在一一对应关系。用配对T检验（先算差值Dᵢ=Xᵢ-Yᵢ，再对D做单样本T检验）。\n\n关键：绝对不能用独立T检验处理配对数据！原因：配对数据中Xᵢ和Yᵢ是相关的→违反独立假设→标准误估计错误。\n\n配对设计的优势：消除个体间变异，通常功效更高。"
    },
    {
        id: "compare-chisq-vs-ks",
        category: "comparison",
        keywords: ["卡方vs KS", "chi square ks", "GOF vs KS", "拟合优度vs KS"],
        question: "卡方拟合优度和KS检验有什么区别？",
        chapter: "Ch10",
        answer: "卡方GOF：需要将数据分组（对连续数据要离散化）。优点：适用于离散和连续分布；缺点：分组方式影响结论，自由度计算容易出错。\n\nKS检验：基于ECDF，不需要分组。优点：对连续分布尤其适用，不受分组影响；缺点：对分布中心差异不如尾部差异敏感。\n\n一般建议：连续分布→优先KS检验（或用Anderson-Darling关注尾部）；离散分布/分类数据→用卡方GOF。"
    },
    {
        id: "compare-anova-vs-ttest",
        category: "comparison",
        keywords: ["ANOVA vs t test", "方差分析和T检验", "F和t"],
        question: "ANOVA和T检验有什么关系？",
        chapter: "Ch12",
        answer: "当k=2（两组）时，单因素ANOVA的F检验与双样本Pooled T检验完全等价：F = t²。\n\n• T检验只能比较2组\n• ANOVA可以比较k≥2组（k=2时退化为T检验）\n\n两者的假设相同：独立、正态、等方差。\n\nANOVA显著后需要用多重比较（Tukey HSD/Bonferroni）找差异来源——不能简单做多个T检验（会导致Familywise Type I Error膨胀）。"
    },

    // ==================== 常见误区 ====================
    {
        id: "myth-pvalue-probability",
        category: "warning",
        keywords: ["P值误解", "P值不是概率", "p value misinterpretation"],
        question: "P值是不是H₀为真的概率？",
        chapter: "Ch6",
        answer: "不是！这是最常见的误解。\n\nP值 = P(数据 | H₀真)——'如果H₀为真，观察到这样极端数据的概率'\n\n而不是 P(H₀真 | 数据)——'给定数据，H₀为真的概率'\n\n这是条件概率的方向性错误！P值不告诉我们H₀为真的概率。\n\n正确理解：P=0.0015意味着'如果添加剂真的无效(μ=25.0)，仅凭随机波动得到ȳ≥26.3的概率是0.15%'——这么小的概率使我们倾向于不相信H₀。"
    },
    {
        id: "myth-accept-h0",
        category: "warning",
        keywords: ["接受H0", "不拒绝H0", "accept null", "fail to reject"],
        question: "可以说'接受H₀'吗？",
        chapter: "Ch6",
        answer: "不可以！永远说'不拒绝H₀'(fail to reject H₀)，而不说'接受H₀'(accept H₀)。\n\n原因：不拒绝H₀可能因为：\n1. H₀确实为真\n2. 样本量太小，功效不足，检测不到真实差异\n3. 方差太大，信号被噪声淹没\n\n我们无法区分这三种情况，所以只能说'证据不足，不能拒绝H₀'。\n\n类比：法庭判'无罪'(not guilty)而非'清白'(innocent)——证据不足≠事实为假。"
    },
    {
        id: "myth-significance-vs-importance",
        category: "warning",
        keywords: ["统计显著", "实际重要", "significant vs important", "大样本"],
        question: "统计显著等于实际重要吗？",
        chapter: "Ch6",
        answer: "不等于！统计显著(statistical significance) ≠ 实际重要(practical importance)。\n\n大样本陷阱：n非常大时，微小的效应也可能统计显著。例如n=10000时，ȳ=25.1 vs μ₀=25.0可能P<0.001（统计显著），但0.1mpg的差异在实际中毫无意义。\n\n始终问两个问题：\n1. 效应是否统计显著？（看P值）\n2. 效应大小是否有实际意义？（看效应量的绝对值）"
    },
    {
        id: "myth-correlation-causation",
        category: "warning",
        keywords: ["相关不等于因果", "correlation causation", "因果", "相关"],
        question: "相关关系等于因果关系吗？",
        chapter: "Ch11",
        answer: "不等于！相关(correlation) ≠ 因果(causation)。\n\n经典例子：冰淇淋销量与溺水死亡数高度正相关——但吃冰淇淋不会导致溺水。真正的原因是夏季高温（混杂变量）同时导致了两者的增加。\n\n回归分析只能识别关联(association)，不能证明因果。因果推断需要：随机对照实验、自然实验、或严谨的计量经济学方法。\n\n安全做法：报告'X与Y有显著的线性关联'而非'X导致Y'。"
    },
    {
        id: "myth-large-sample-chisq",
        category: "warning",
        keywords: ["大样本χ²", "卡方过度敏感", "chi square large sample"],
        question: "卡方检验在大样本下有什么问题？",
        chapter: "Ch10",
        answer: "大样本下χ²检验会'过度敏感'——微小的分布差异也会被检测为显著。\n\n例如：n=10000时，即使数据与理论分布的偏差在视觉上几乎不可见，χ²检验也可能报告P<0.001。\n\n对策：\n1. 始终辅以图形检查（直方图vs理论密度、Q-Q图）\n2. 关注效应大小（如各组O-E/n的差异有多大）\n3. 对于连续分布，考虑KS检验作为补充"
    },

    // ==================== 更多概念解释 ====================
    {
        id: "concept-ci-ht-relation",
        category: "concept",
        keywords: ["置信区间与假设检验", "CI HT 关系", "区间和检验"],
        question: "置信区间和假设检验有什么关系？",
        chapter: "Ch6.2",
        answer: "双侧检验与置信区间完全等价：\n\n拒绝H₀: μ=μ₀（α水平，双侧）⇔ μ₀不在(1-α)×100% CI内\n\n数学证明：\n|ȳ-μ₀|/(σ/√n) > z_{α/2} ⇔ μ₀ ∉ [ȳ±z_{α/2}·σ/√n]\n\n这是一个非常有用的直观工具：直接看CI是否覆盖原假设值，就能判断是否拒绝。"
    },
    {
        id: "concept-robustness",
        category: "concept",
        keywords: ["稳健性", "robustness", "T检验稳健", "正态假设"],
        question: "T检验的正态假设有多重要？",
        chapter: "Ch7",
        answer: "T检验对偏离正态性具有稳健性(robustness)。\n\n稳健性的来源：\n1. CLT(中心极限定理)：随n→∞，Ȳ的分布趋近正态（不管原始分布是什么）\n2. Slutsky定理：S→σ（依概率），所以T→ᵈ N(0,1)\n\n实践指南：\n• 分布不太偏 + n不太小(>15)：T检验OK\n• 分布很偏 + n小：考虑非参数方法（Wilcoxon、Bootstrap）\n• n>30：几乎总是可以用T检验（或等价地用Z检验）"
    },
    {
        id: "concept-regression-mean",
        category: "concept",
        keywords: ["回归到均值", "regression to mean", "Galton"],
        question: "什么是'回归到均值'(Regression to the Mean)？",
        chapter: "Ch11",
        answer: "回归到均值是Galton在研究身高时发现的现象。\n\n数学表达：当μₓ=μᵧ=μ且σₓ=σᵧ时，E(Y|x)-μ=ρ(x-μ)。若0<ρ<1，则E(Y|x)比x更接近μ。\n\n例子：ρ=0.6，非常高的父亲(x=μ+2σ)→期望儿子身高E(Y|x)=μ+1.2σ——仍高于平均，但不如父亲极端。\n\n这就是'regression'一词的由来——极端值倾向于向均值'回归'。"
    },
    {
        id: "concept-r-squared",
        category: "concept",
        keywords: ["R²", "r squared", "决定系数", "R方", "coefficient of determination"],
        question: "R²（决定系数）是什么意思？",
        chapter: "Ch11",
        answer: "R²=r²是决定系数(Coefficient of Determination)。\n\n定义：R² = (SSTOT-SSE)/SSTOT = 被回归解释的变异/总变异\n\n解读：R²表示Y的总变异中可以被与X的线性关系解释的比例。\n\n例：R²=0.64意味着64%的Y变异可以通过X的线性效应解释，剩余36%来自其他因素或随机误差。\n\nR²∈[0,1]，越接近1拟合越好。但高R²不一定意味着模型正确（可能是过拟合或虚假回归）。"
    },
    {
        id: "concept-familywise",
        category: "concept",
        keywords: ["familywise", "多重比较", "族系错误", "bonferroni"],
        question: "什么是多重比较问题(Multiple Comparison Problem)？",
        chapter: "Ch12",
        answer: "多重比较问题：同时做多个假设检验时，至少一次错误拒绝H₀的概率会膨胀。\n\n数学：做m个独立α=0.05检验，P(至少一次Type I错误)=1-(0.95)^m。\n• m=3 → P≈0.14\n• m=10 → P≈0.40（远大于名义的5%！）\n\n解决方案：\n1. Bonferroni校正：每个检验用α/m（简单但保守）\n2. Tukey's HSD：基于Studentized Range分布，所有配对比较同时控制族系错误率\n3. 先做ANOVA整体检验，显著后再做多重比较"
    },
    {
        id: "concept-when-to-use-what",
        category: "navigation",
        keywords: ["选择检验", "哪种检验", "test selection", "怎么选"],
        question: "面对数据，怎么选择正确的检验方法？",
        chapter: "指南",
        answer: "按以下决策树选择：\n\n1. 你要检验什么？\n   → 均值 → 几个总体？\n       1个：σ已知? → Z检验 : T检验\n       2个：配对? → 配对T : 独立? → σ²相等? → Pooled T : Welch T\n       k个：→ ANOVA F检验\n   → 方差 → 几个总体？\n       1个：χ²检验\n       2个：F检验\n   → 比例：Z检验（大样本正态近似）\n   → 分布本身：离散→χ²GOF；连续→KS检验；分类变量独立性→列联表χ²"
    },

    // ==================== 更多定义 ====================
    {
        id: "def-ci",
        category: "definition",
        keywords: ["置信区间", "confidence interval", "CI定义"],
        question: "什么是置信区间(Confidence Interval)？",
        chapter: "Ch5/Ch7",
        answer: "置信区间是对未知参数的区间估计。\n\n一个(1-α)×100%置信区间意味着：如果我们重复抽样很多次，每次构造一个区间，那么大约(1-α)×100%的区间会包含真实参数值。\n\n注意：不能说'参数有95%的概率落在区间内'——参数是固定常数（频率学派观点），区间才是随机的。\n\n正确说法：'我们有95%的信心这个区间覆盖了真实参数。'"
    },
    {
        id: "def-estimator-properties",
        category: "definition",
        keywords: ["无偏性", "unbiased", "一致性", "consistency", "有效性", "efficiency"],
        question: "估计量有哪些重要的性质？",
        chapter: "Ch5",
        answer: "估计量的三个核心性质：\n\n1. 无偏性(Unbiasedness)：E[θ̂]=θ。估计量的期望等于真值。\n   例：S²=Σ(Yᵢ-Ȳ)²/(n-1)是σ²的无偏估计，但MLE σ̂²=Σ(Yᵢ-Ȳ)²/n是有偏的。\n\n2. 有效性(Efficiency)：方差更小的无偏估计量更有效。相对效率=Var(θ̂₁)/Var(θ̂₂)。\n\n3. 一致性(Consistency)：n→∞时θ̂→ᵖθ（依概率收敛）。\n   例：S²→ᵖσ²（一致）；Ȳ→ᵖμ（由WLLN保证）。"
    },
    {
        id: "def-mle",
        category: "definition",
        keywords: ["MLE", "最大似然", "maximum likelihood", "极大似然"],
        question: "什么是最大似然估计(MLE)？",
        chapter: "Ch5",
        answer: "最大似然估计(Maximum Likelihood Estimator, MLE)是使似然函数最大化的参数值：θ̂=argmax L(θ|data)。\n\n性质：\n1. MLE在大样本下是一致的、渐近正态的、渐近有效的\n2. MLE具有不变性：若θ̂是MLE，则g(θ̂)也是g(θ)的MLE\n\n例子：\n• 正态均值μ的MLE：μ̂=Ȳ\n• 正态方差σ²的MLE：σ̂²=Σ(Yᵢ-Ȳ)²/n（有偏！无偏估计用n-1）\n• 二项p的MLE：p̂=X/n"
    },
    {
        id: "def-multinomial",
        category: "definition",
        keywords: ["多项分布", "multinomial", "多项"],
        question: "什么是多项分布(Multinomial Distribution)？",
        chapter: "Ch10",
        answer: "多项分布是二项分布的推广——每次试验有t个可能结果（而非2个）。\n\nPMF：P(X₁=k₁,...,X_t=k_t)=n!/(k₁!···k_t!)·p₁^k₁···p_t^k_t\n其中kᵢ≥0, Σkᵢ=n, Σpᵢ=1。\n\n性质：若(X₁,...,X_t)~Multinomial(n,p₁,...,p_t)，则边际分布Xᵢ~Bin(n,pᵢ)。\n\n用途：拟合优度检验的理论基础——数据分入各类的频数就是多项分布。"
    },
    {
        id: "def-bvn",
        category: "definition",
        keywords: ["双变量正态", "bivariate normal", "二元正态"],
        question: "什么是双变量正态分布？",
        chapter: "Ch11",
        answer: "双变量正态分布(Bivariate Normal)是(X,Y)的联合分布模型，由5个参数决定：μₓ, μᵧ, σ²ₓ, σ²ᵧ, ρ。\n\n关键性质：\n1. 边际分布：X~N(μₓ,σ²ₓ), Y~N(μᵧ,σ²ᵧ)\n2. ρ是相关系数\n3. 条件均值是线性的：E(Y|x)=μᵧ+ρ(σᵧ/σₓ)(x-μₓ)=β₀+β₁x\n4. 条件方差是常数：Var(Y|x)=(1-ρ²)σ²ᵧ\n\n这解释了为什么简单线性回归（线性均值+常数方差）在正态假设下是自然的。"
    },

    // ==================== 快捷导航 ====================
    {
        id: "nav-ch6-summary",
        category: "navigation",
        keywords: ["第6章", "chapter 6", "ch6", "假设检验讲了什么"],
        question: "第6章讲了什么？",
        chapter: "Ch6",
        answer: "第6章《假设检验基础》涵盖：\n• 6.1 假设检验引论（H₀/H₁定义、统计推断两大分支）\n• 6.2 Z检验（σ已知）：五步法、拒绝域、P值、单侧vs双侧\n• 6.3 二项比例检验：大样本正态近似Z检验\n• 6.4 Type I/II错误：α和β的反向关系、功效(Power)、四个影响因素\n• 6.5 GLRT：广义似然比检验、Wilks定理(-2logλ→χ²₁)\n\n关键技能：能用五步法完成一个完整的假设检验。"
    },
    {
        id: "nav-ch7-summary",
        category: "navigation",
        keywords: ["第7章", "chapter 7", "ch7", "正态推断讲了什么"],
        question: "第7章讲了什么？",
        chapter: "Ch7",
        answer: "第7章《基于正态分布的推断》涵盖：\n• Topic 1: μ的推断（σ未知）→ T检验、t分布定义与性质\n• Topic 2: σ²的推断 → χ²检验、卡方分布\n• CI：μ的CI(t分位数)、σ²的CI(卡方分位数)\n• 稳健性：T检验对非正态的稳健性讨论\n\n关键技能：会用T检验替代Z检验（σ未知时）、会构造μ和σ²的CI。"
    },
    {
        id: "nav-ch9-summary",
        category: "navigation",
        keywords: ["第9章", "chapter 9", "ch9", "双样本讲了什么"],
        question: "第9章讲了什么？",
        chapter: "Ch9",
        answer: "第9章《双样本推断》涵盖：\n• Case 1: 独立样本+方差已知 → Z检验\n• Case 2: 独立样本+方差未知相等 → Pooled T(S²ₚ)\n• Case 3: 独立样本+方差未知不等 → Welch T\n• Case 4: 配对样本 → 配对T（转化为单样本）\n• F检验：H₀:σ²ₓ=σ²ᵧ, F=S²ₓ/S²ᵧ~F_{n-1,m-1}\n• 二项双样本比例检验\n• 四种参数的CI公式\n\n关键技能：能识别四种情形，选择正确的检验；理解配对设计的优势。"
    },
    {
        id: "nav-ch10-summary",
        category: "navigation",
        keywords: ["第10章", "chapter 10", "ch10", "拟合优度讲了什么"],
        question: "第10章讲了什么？",
        chapter: "Ch10",
        answer: "第10章《拟合优度检验》涵盖：\n• 多项分布（拟合优度检验的理论基础）\n• χ²GOF(参数已知)：D=Σ(O-E)²/E~χ²_{t-1}\n• χ²GOF(参数未知)：df=t-1-s（减估计参数数！）\n• 列联表独立性检验：df=(r-1)(c-1)\n• 非参数方法：KS检验、Cramér-von Mises、Anderson-Darling\n\n关键技能：会做χ²GOF检验并正确计算自由度；理解KS检验的优势。"
    },
    {
        id: "nav-ch11-summary",
        category: "navigation",
        keywords: ["第11章", "chapter 11", "ch11", "回归讲了什么"],
        question: "第11章讲了什么？",
        chapter: "Ch11",
        answer: "第11章《回归分析》涵盖：\n• 最小二乘法：正规方程、β̂₀和β̂₁公式\n• 简单线性模型：正态误差假设、MLE=LS\n• 推断：斜率T检验(t_{n-2})、均值响应CI、预测区间PI\n• 协方差与相关：Pearson ρ、样本R、R²\n• 双变量正态：条件均值线性、条件方差常数\n\n关键技能：会拟合回归直线、检验斜率显著性(H₀:β₁=0)、区分CI和PI。"
    },
    {
        id: "nav-ch12-summary",
        category: "navigation",
        keywords: ["第12章", "chapter 12", "ch12", "ANOVA讲了什么"],
        question: "第12章讲了什么？",
        chapter: "Ch12",
        answer: "第12章《方差分析(ANOVA)》涵盖：\n• 平方和分解：SSTOT=SSTR+SSE\n• F检验：F=MSTR/MSE~F_{k-1,n-k}\n• ANOVA表格：Source/df/SS/MS/F/P-value\n• 多重比较：Bonferroni校正、Tukey's HSD\n• 对比检验：C=Σcⱼμⱼ(Σcⱼ=0)、F=SSC/MSE\n• k=2时F=t²（ANOVA与T检验等价）\n\n关键技能：填写ANOVA表、理解F为什么是单侧检验、选择合适的多重比较方法。"
    },
    {
        id: "nav-distributions",
        category: "navigation",
        keywords: ["分布", "四种分布", "核心分布", "distributions"],
        question: "数理统计中有哪些核心分布？它们之间有什么关系？",
        chapter: "所有",
        answer: "四大核心分布及其关系：\n\n1. N(0,1)：标准正态 → 所有分布的基础\n2. t_ν = N(0,1)/√(χ²_ν/ν) → T检验的基础\n3. χ²_ν = ΣZᵢ² → 方差检验、GOF检验\n4. F_{p,q} = (χ²_p/p)/(χ²_q/q) → 方差比较、ANOVA\n\n关系链：\n• N(0,1)² = χ²₁\n• t²_ν = F_{1,ν}（T检验⇔ANOVA的桥梁！）\n• t_∞ = N(0,1)\n• q·F_{p,q} → χ²_p（q→∞）\n\n一句话：所有检验分布最终都可以追溯到正态分布。"
    },

    // ==================== 更多关键概念 ====================
    {
        id: "concept-effect-size",
        category: "concept",
        keywords: ["效应量", "effect size", "效应大小"],
        question: "什么是效应大小(Effect Size)？为什么重要？",
        chapter: "Ch6",
        answer: "效应大小(Effect Size)度量了实际差异的幅度，与统计显著性（P值）不同。\n\n例子：检验H₀:μ=25.0\n• 若真实μ=25.75，效应大小=0.75mpg（小效应）→ 可能需要大样本才能检测\n• 若真实μ=26.8，效应大小=1.8mpg（大效应）→ 较小样本也能检测\n\n重要性：\n1. 大样本下微小效应也可能P<0.05——统计显著但无实际意义\n2. 小样本下即使大效应也可能P>0.05——功效不足而非无效应\n3. 始终报告效应大小+置信区间，而非仅P值"
    },
    {
        id: "concept-slutsky",
        category: "concept",
        keywords: ["Slutsky", "Slutsky定理", "斯拉茨基"],
        question: "Slutsky定理是什么？它在统计推断中起什么作用？",
        chapter: "Ch7",
        answer: "Slutsky定理说：如果Xₙ→ᵈX且Yₙ→ᵖc（常数），那么：\n• Xₙ+Yₙ→ᵈX+c\n• Xₙ·Yₙ→ᵈcX\n• Xₙ/Yₙ→ᵈX/c（若c≠0）\n\n在统计推断中的作用：\nT=(Ȳ-μ)/(S/√n) = (Ȳ-μ)/(σ/√n) · (σ/S)\n分子→ᵈN(0,1)（CLT），σ/S→ᵖ1（S→ᵖσ）\n由Slutsky定理：T→ᵈN(0,1)\n\n这解释了为什么大样本下T检验趋向正态，不依赖原始数据的正态性假设。"
    },
    {
        id: "concept-wilks",
        category: "concept",
        keywords: ["Wilks", "威尔克斯", "似然比渐近"],
        question: "Wilks定理是什么？",
        chapter: "Ch6.5",
        answer: "Wilks定理：在大样本下，当H₀为真时，-2logλ→ᵈχ²₁（其中λ是广义似然比统计量）。\n\n这是GLRT的'大杀器'——不需要推导λ的确切分布（通常很困难），直接使用渐近卡方分布。\n\n例子：检验Poisson均值H₀:λ=λ₀时，-2logλ=2n[(λ₀-λ̂)-λ̂log(λ₀/λ̂)]→ᵈχ²₁。\n\n拒绝H₀当-2logλ>χ²_{α,1}=3.84（α=0.05）。"
    },

    // ==================== 例题相关 ====================
    {
        id: "ex-gas-mileage",
        category: "example",
        keywords: ["汽油里程", "gas mileage", "添加剂", "26.3"],
        question: "汽油里程案例的分析过程是怎样的？",
        chapter: "Ch6.2",
        answer: "汽油里程案例（添加剂效果检验）：\n\n数据：n=30, ȳ=26.3, σ=2.4(已知), μ₀=25.0, α=0.05\nH₀:μ=25 vs H₁:μ>25\n\nStep 1-2: Z=(Ȳ-25)/(2.4/√30)~N(0,1)\nStep 3: z=(26.3-25)/(2.4/√30)=1.3/0.438=2.97\nStep 4: 拒绝域z≥1.64；P-value=P(Z>2.97)=0.0015\nStep 5: 2.97>1.64且P<0.05，拒绝H₀。添加剂有效。\n\nType II错误分析：若真实μ=25.75，β=P(Z<-0.07)=47%。\n若真实μ=26.8，β=P(Z<-2.47)=0.68%。→效应越大越容易检测。"
    },
    {
        id: "ex-lister",
        category: "example",
        keywords: ["Lister", "消毒", "石炭酸", "carbolic acid"],
        question: "Lister的消毒实验说明了什么？",
        chapter: "Ch9",
        answer: "Lister的消毒实验（双样本比例检验的经典案例）：\n\n用石炭酸：n=40, 存活34(85%)；不用：m=35, 存活19(54%)\nH₀:pₓ=pᵧ vs H₁:pₓ>pᵧ\n\n合并p̂=(34+19)/(40+35)=53/75=0.707\nz=(0.85-0.543)/√(0.707×0.293×(1/40+1/35))=2.92\nP-value=0.0018<0.01\n\n结论：石炭酸显著提高了手术存活率。\n\n历史意义：这个实验帮助建立了消毒在医疗中的重要性，是循证医学的早期里程碑。"
    },
    {
        id: "ex-mms",
        category: "example",
        keywords: ["M&M", "巧克力", "颜色分布"],
        question: "M&M颜色分布检验说明了什么？",
        chapter: "Ch10",
        answer: "M&M颜色分布——χ²拟合优度检验：\n\nn=1527颗糖。H₀: 棕30%, 黄20%, 红20%, 橙10%, 蓝10%, 绿10%\n\n期望频数：棕458.1, 黄305.4, 红305.4, 橙152.7, 蓝152.7, 绿152.7\n观测频数：棕455, 黄343, 红318, 橙152, 蓝130, 绿129\n\nD=Σ(O-E)²/E=(455-458.1)²/458.1+...+(129-152.7)²/152.7=12.23\nχ²_{0.95,5}=11.07。D=12.23>11.07→P=0.032<0.05\n\n拒绝H₀：消费者的数据与M&M公司声明的颜色比例不一致。蓝色明显偏少！"
    },

    // ==================== 快捷问题 ====================
    {
        id: "quick-how-to-study",
        category: "navigation",
        keywords: ["怎么学", "学习顺序", "study guide", "学习方法"],
        question: "怎么学习数理统计？推荐的学习顺序是什么？",
        chapter: "学习指南",
        answer: "推荐学习路径（按教材顺序）：\n\nCh5(预备) → Ch6(假设检验基础) → Ch7(正态推断) → Ch9(双样本) → Ch10(拟合优度) → Ch11(回归) → Ch12(ANOVA)\n\n学习建议：\n1. 先掌握Ch6的五步法和P值概念——这是所有检验的通用框架\n2. 理解四大分布(N,t,χ²,F)及其关系——它们是所有检验的数学基础\n3. 每章做3-5个例题，亲手计算（不要只看不练！）\n4. 遇到'该用哪个检验'时，用'检验选择指南'页面\n5. 常见误区反复看——它们是考试中最容易出错的地方"
    },
    {
        id: "quick-what-is-statistics",
        category: "concept",
        keywords: ["什么是统计", "统计推断", "statistical inference"],
        question: "什么是统计推断？",
        chapter: "Ch5-Ch6",
        answer: "统计推断(Statistical Inference)是基于样本信息对总体做出结论的过程。分两大分支：\n\n1. 估计(Estimation)：\n   • 点估计：用单一数值估计参数（如Ȳ估计μ）\n   • 区间估计：给出参数的可能范围（如95%CI）\n\n2. 假设检验(Hypothesis Testing)：\n   • 基于数据在两个对立陈述间做选择\n   • 控制Type I错误概率α\n\n两者互相关联：双侧检验与置信区间完全等价。"
    },
];

// ==================== SUGGESTIONS BY CHAPTER ====================
const CHAPTER_SUGGESTIONS = {
    6: ["什么是P值？", "Type I和Type II错误有什么区别？", "Z检验和T检验有什么区别？", "什么是GLRT？", "如何计算检验的功效？"],
    7: ["什么是t分布？", "什么时候用T检验？", "T检验的稳健性是什么意思？", "如何检验总体方差？", "均值和方差的置信区间怎么算？"],
    9: ["Pooled T和Welch T有什么区别？", "什么时候用配对T检验？", "如何用F检验比较方差？", "四种双样本情形分别是什么？", "配对设计和独立设计哪个更好？"],
    10: ["什么是拟合优度检验？", "卡方检验的自由度怎么算？", "KS检验和卡方检验有什么区别？", "什么是列联表？", "多项分布和二项分布有什么关系？"],
    11: ["最小二乘法的原理是什么？", "如何检验回归斜率是否显著？", "R²是什么意思？", "相关关系等于因果关系吗？", "什么是回归到均值？"],
    12: ["ANOVA和T检验有什么关系？", "ANOVA的平方和如何分解？", "什么是多重比较问题？", "Bonferroni和Tukey有什么区别？", "什么是对比(Contrast)？"],
    formulas: ["Z检验的公式是什么？", "均值的置信区间怎么算？", "t分布和F分布有什么关系？", "P值怎么计算？", "自由度公式是什么？"],
    guide: ["怎么选择正确的检验方法？", "Z检验和T检验有什么区别？", "什么时候用ANOVA？", "卡方检验用在什么地方？"],
    index: ["怎么学习数理统计？", "有哪些核心分布？", "假设检验五步法是什么？", "什么是P值？"]
};

// ========== MATCHING ENGINE ==========
function getBigrams(str) {
    const s = str.toLowerCase().replace(/[^a-z0-9一-鿿]/g, '');
    const bigrams = new Set();
    for (let i = 0; i < s.length - 1; i++) {
        bigrams.add(s.substring(i, i + 2));
    }
    return bigrams;
}

function jaccardSimilarity(str1, str2) {
    const a = getBigrams(str1);
    const b = getBigrams(str2);
    if (a.size === 0 || b.size === 0) return 0;
    let intersection = 0;
    for (const bg of a) {
        if (b.has(bg)) intersection++;
    }
    return intersection / (a.size + b.size - intersection);
}

function findBestMatch(userInput) {
    const input = userInput.trim().toLowerCase();
    if (!input) return null;

    // Layer 1: keyword matching
    let scored = KNOWLEDGE_BASE.map(entry => {
        let score = 0;
        for (const kw of entry.keywords) {
            if (input.includes(kw.toLowerCase())) {
                score += kw.length; // longer keyword = better match
            }
        }
        // Boost if question also matches
        const qSim = jaccardSimilarity(input, entry.question);
        score += qSim * 5;
        return { entry, score };
    });

    // Sort by score descending
    scored.sort((a, b) => b.score - a.score);

    const best = scored[0];
    const maxScore = best.score;

    if (maxScore > 10) {
        return {
            entry: best.entry,
            confidence: Math.min(1, maxScore / 30),
            suggestions: scored.slice(1, 4).filter(s => s.score > 3).map(s => s.entry.question)
        };
    }

    // Layer 2: fuzzy question matching
    let bestFuzzy = null;
    let bestFuzzyScore = 0;
    for (const entry of KNOWLEDGE_BASE) {
        const sim = jaccardSimilarity(input, entry.question);
        if (sim > bestFuzzyScore) {
            bestFuzzyScore = sim;
            bestFuzzy = entry;
        }
    }

    if (bestFuzzyScore > 0.15) {
        return {
            entry: bestFuzzy,
            confidence: Math.min(0.7, bestFuzzyScore * 2),
            suggestions: KNOWLEDGE_BASE
                .filter(e => e.id !== bestFuzzy.id)
                .map(e => ({ entry: e, sim: jaccardSimilarity(input, e.question) }))
                .sort((a, b) => b.sim - a.sim)
                .slice(0, 3)
                .map(s => s.entry.question)
        };
    }

    // Layer 3: fallback - search in answer text
    const fallbackResults = KNOWLEDGE_BASE.filter(e =>
        e.answer.toLowerCase().includes(input) ||
        e.keywords.some(kw => input.split('').some(c => kw.toLowerCase().includes(c)))
    ).slice(0, 3);

    if (fallbackResults.length > 0) {
        return {
            entry: fallbackResults[0],
            confidence: 0.2,
            suggestions: fallbackResults.slice(1).map(e => e.question)
        };
    }

    return {
        entry: null,
        confidence: 0,
        suggestions: KNOWLEDGE_BASE.slice(0, 3).map(e => e.question)
    };
}

// ========== CHATBOT UI ==========
class ChatbotUI {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.chapter = getCurrentChapter();
        this.init();
    }

    init() {
        // Wait for DOM
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() {
        this.panel = document.getElementById('chatbot-panel');
        this.toggle = document.getElementById('chatbot-toggle');
        this.messagesEl = document.getElementById('chatbot-messages');
        this.suggestionsEl = document.getElementById('chatbot-suggestions');
        this.input = document.getElementById('chatbot-input');
        this.sendBtn = document.getElementById('chatbot-send');
        this.closeBtn = document.getElementById('chatbot-close');

        if (!this.panel) return; // safety check

        // Event listeners
        this.toggle.addEventListener('click', () => this.togglePanel());
        this.closeBtn.addEventListener('click', () => this.closePanel());
        this.sendBtn.addEventListener('click', () => this.handleSend());
        this.input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.handleSend();
        });

        // Show welcome message
        this.showWelcome();
    }

    togglePanel() {
        this.isOpen = !this.isOpen;
        if (this.isOpen) {
            this.panel.classList.add('open');
            this.toggle.classList.add('hidden');
            document.body.classList.add('chatbot-open');
            this.input.focus();
        } else {
            this.closePanel();
        }
    }

    closePanel() {
        this.isOpen = false;
        this.panel.classList.remove('open');
        this.toggle.classList.remove('hidden');
        document.body.classList.remove('chatbot-open');
    }

    showWelcome() {
        const suggestions = CHAPTER_SUGGESTIONS[this.chapter] || CHAPTER_SUGGESTIONS['index'];
        this.addMessage('ai', '👋 你好！我是数理统计学习助手。我可以回答关于假设检验、分布、回归、ANOVA等各种统计概念的问题。试试问我吧！');
        this.showSuggestions(suggestions);
    }

    handleSend() {
        const text = this.input.value.trim();
        if (!text) return;

        this.addMessage('user', text);
        this.input.value = '';
        this.showTyping();

        setTimeout(() => {
            this.removeTyping();
            const result = findBestMatch(text);

            if (result.entry) {
                let answer = result.entry.answer;
                if (result.confidence < 0.7 && result.confidence > 0.2) {
                    answer += '\n\n(我不太确定这完全回答了你的问题，以下是一些相关建议)';
                }
                this.addMessage('ai', answer);

                if (result.confidence < 0.3 && !result.entry) {
                    this.addMessage('ai', '🤔 我没有找到很好的匹配。以下是我猜测你可能想问的：');
                }

                const followUps = result.suggestions && result.suggestions.length > 0
                    ? result.suggestions.slice(0, 4)
                    : (CHAPTER_SUGGESTIONS[this.chapter] || CHAPTER_SUGGESTIONS['index']).slice(0, 4);
                this.showSuggestions(followUps);
            } else {
                this.addMessage('ai', '抱歉，我没有找到相关的内容。😕\n\n你可以试试：\n• 用更简洁的关键词提问（如"P值"而不是"能不能解释一下P值是什么意思"）\n• 问我关于某个章节的内容\n• 点击下面的建议问题');
                this.showSuggestions(CHAPTER_SUGGESTIONS[this.chapter] || CHAPTER_SUGGESTIONS['index']);
            }
        }, 500 + Math.random() * 500); // Slight random delay for natural feel
    }

    addMessage(type, text) {
        const div = document.createElement('div');
        div.className = `chat-message chat-${type}`;
        div.innerHTML = text.replace(/\n/g, '<br>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/`(.*?)`/g, '<code>$1</code>');
        this.messagesEl.appendChild(div);
        this.messagesEl.scrollTop = this.messagesEl.scrollHeight;
    }

    showTyping() {
        const div = document.createElement('div');
        div.className = 'chat-message chat-ai chat-typing';
        div.id = 'typing-indicator';
        div.innerHTML = '<span></span><span></span><span></span>';
        this.messagesEl.appendChild(div);
        this.messagesEl.scrollTop = this.messagesEl.scrollHeight;
    }

    removeTyping() {
        const el = document.getElementById('typing-indicator');
        if (el) el.remove();
    }

    showSuggestions(items) {
        this.suggestionsEl.innerHTML = '';
        items.forEach(item => {
            const btn = document.createElement('button');
            btn.className = 'chat-suggestion-btn';
            btn.textContent = item;
            btn.addEventListener('click', () => {
                this.input.value = item;
                this.handleSend();
            });
            this.suggestionsEl.appendChild(btn);
        });
    }
}

// Initialize chatbot
const chatbot = new ChatbotUI();
