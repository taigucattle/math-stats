# 数理统计学习应用 (Mathematical Statistics Learning App)

## 项目概述

这是一个**完全自包含的HTML/CSS/JS学习应用**，涵盖数理统计第6-12章的核心内容。基于 Richard Larsen & Morris Marx 的《An Introduction to Mathematical Statistics and Its Applications》第5版教材。原始学习资料为6个PDF文件，已提取文本并整理为结构化学习系统。

## 项目结构

```
mathematical statistics/
├── app/                                    # 学习应用（主产品）
│   ├── index.html                          # 学习中心主页，含概览和导航
│   ├── ch6-hypothesis-testing.html         # 第6章：假设检验基础
│   ├── ch7-normal-inference.html           # 第7章：正态分布推断
│   ├── ch9-two-sample.html                 # 第9章：双样本推断
│   ├── ch10-goodness-of-fit.html           # 第10章：拟合优度检验
│   ├── ch11-regression.html               # 第11章：回归分析
│   ├── ch12-anova.html                    # 第12章：方差分析(ANOVA)
│   ├── formulas.html                       # 公式速查表（按分布/检验/CI分类）
│   ├── test-selection.html                 # 检验选择决策树
│   ├── css/style.css                       # 统一样式（627行，CSS变量体系）
│   ├── js/app.js                           # 交互脚本（标签切换、导航、返回顶部）
│   └── CLAUDE.md                           # 本文件：AI项目文档
├── text/                                   # 原始PDF提取的文本文件
│   ├── ch6.txt  (1424行)
│   ├── ch7.txt  (871行)
│   ├── ch9.txt  (1213行)
│   ├── ch10.txt (1093行)
│   ├── ch11.txt (1454行)
│   └── ch12.txt (723行)
├── Chapter 6 - Hypothesis Testing.pdf      # 原始PDF (1.7MB, 71页)
├── Chapter 7-Inferences on Normal Distribution.pdf  # (1.1MB, 41页)
├── Chapter 9-Two Sample Inferences.pdf     # (856KB, 63页)
├── Chapter 10-Goodness-of-Fit Tests.pdf    # (1.5MB, 62页)
├── Chapter 11 - Regression.pdf             # (466KB, ~80页)
├── Chapter 12-Analysis of Variance.pdf     # (594KB, 37页)
└── app-backup-20260602.tar.gz              # 应用备份快照 (38KB)
```

## 技术架构

- **纯静态文件**：无需服务器，双击 index.html 即可使用
- **CSS变量体系**：统一颜色（--primary, --accent等）、阴影、圆角
- **标签页系统**：每章分为多个标签页（概览/核心概念/例题/推断方法等）
- **固定侧边栏**：260px宽，深色渐变背景，全局导航
- **响应式设计**：支持移动端（768px断点）
- **组件样式**：def-box(蓝), thm-box(黄), example-box(绿), step-box(粉), formula-box(灰)

## 各章节内容覆盖

### Ch6 - 假设检验 (506行)
- 6.1 假设检验引论、H₀/H₁定义
- 6.2 Z检验（σ已知）：五步法、拒绝域、P值
- 6.3 二项比例检验：大样本正态近似
- 6.4 Type I/II错误、功效(Power)、四个影响因素
- 6.5 GLRT：定义、Wilks定理(-2logλ→χ²₁)、均匀/正态/Poisson示例
- 深度例题：汽油里程完整五步法、Type II错误计算(β=47%)、法庭类比、SAT双侧计算
- 注意事项：P值误解、不拒绝≠接受H₀、统计显著≠实际重要、α预设、CI-HT等价性

### Ch7 - 正态分布推断 (318行)
- Topic 1: T检验（σ未知）、Student t分布定义与性质
- Topic 2: χ²检验（方差）、χ²分布
- CI：μ的CI（t分位数）、σ²的CI（卡方分位数）
- t分布四性质：对称、厚尾、矩、渐近正态
- 深度补充：稳健性完整讨论（CLT+Slutsky）、卡方表使用方法、蝙蝠CI详细计算
- 注意事项：T vs Z选择、卡方检验正态假设依赖、CI-HT等价性

### Ch9 - 双样本推断 (332行)
- Case 1: 独立样本·方差已知 → Z检验
- Case 2: 独立样本·方差未知相等 → Pooled T (S²ₚ)
- Case 3: 独立样本·方差未知不等 → Welch T (Satterthwaite df)
- Case 4: 配对样本 → 配对T (D̄→单样本)
- F检验：H₀:σ²ₓ=σ²ᵧ, F=S²ₓ/S²ᵧ~Fₙ₋₁,ₘ₋₁
- 二项比例双样本检验：合并p̂
- 四种参数的置信区间公式
- 深度补充：F分布三性质证明、等方差预检验策略、"默认用Welch T"建议
- 注意事项：Case2vs3选择、配对≠独立、F检验正态敏感性

### Ch10 - 拟合优度检验 (278行)
- 多项分布：定义、PMF、与二项分布的关系
- χ²拟合优度（参数已知）：D=Σ(O-E)²/E ~ χ²ₜ₋₁
- χ²拟合优度（参数未知）：df=t-1-s（减估计参数个数）
- 列联表独立性检验：Êᵢⱼ=RᵢCⱼ/n, df=(r-1)(c-1)
- 非参数检验：ECDF、KS、Cramér-von Mises、Anderson-Darling
- 深度例题：Poisson死亡通知案例、Siskel&Ebert完整3×3列联表计算、分组策略(npi≥5)
- 注意事项：大样本过度敏感、df公式易错(s的意义)、KS vs χ²选择

### Ch11 - 回归分析 (344行)
- 11.2 最小二乘法：正规方程、β̂₀和β̂₁公式
- 11.3 简单线性模型：MLE=LS、正态误差、SSE/S²
- 推断：斜率T检验(tₙ₋₂)、均值响应CI、预测区间PI、β₀和σ²推断
- 11.4 协方差与相关：Cov、Pearson ρ、样本R、R²决定系数
- 11.5 双变量正态：五参数、条件均值线性、条件方差常数、ρ=0检验
- 深度补充：完整曲线回归变换表(6种)、Starbucks案例、回归到均值数学原理
- 注意事项：大|r|≠因果、小|r|≠无关系、r对异常值敏感、安全解读r六步法

### Ch12 - 方差分析 (265行)
- 单因素ANOVA：SSTOT=SSTR+SSE分解、F=MSTR/MSE~Fₖ₋₁,ₙ₋ₖ
- ANOVA表格格式：Source/df/SS/MS/F/P-value
- 多重比较：Familywise Type I Error问题、Bonferroni校正、Tukey's HSD
- 对比检验：C=Σcⱼμⱼ(Σcⱼ=0)、SSC=Ĉ²/Σ(c²ⱼ/nⱼ)、F=SSC/MSE
- 深度例题：汽车油耗完整手工计算（均值→SSTR→SSE→ANOVA表→F=3.12）、Tukey三对比
- k=2时ANOVA F = t²（等价于双样本T检验）

### 公式速查表 (formulas.html, 226行)
- 四大分布公式卡（N/t/χ²/F）
- 分布关系链图
- 所有检验统计量汇总（按样本类型分类）
- 所有置信区间公式汇总
- 常用临界值速记（z₀.₀₅=1.64, z₀.₀₂₅=1.96等）
- P值决策规则、GLRT大样本近似

### 检验选择指南 (test-selection.html, 275行)
- 交互式决策树（分组组织）
- 15+种检验方法完整对照表
- ASCII流程图（文本版快速定位）
- 7条实用提示

## 关键设计决策

1. **标签页(tabs)组织**：每章按主题分为多个标签，避免信息过载
2. **颜色编码**：蓝=定义、黄=定理、绿=例题、粉=步骤、灰=公式
3. **侧边栏导航**：两级结构（概览/章节），当前页高亮
4. **例题丰富**：每章至少3个完整计算示例，含中间步骤
5. **注意事项独立章节**：常见误区用红色标记，实用技巧用绿色

## 如何修改/扩展

- **添加新章节**：复制一个ch*.html，修改内容、sidebar链接、前后章导航
- **修改样式**：编辑css/style.css中的CSS变量
- **添加例题**：使用 `example-box` 类包裹
- **添加定义/定理**：使用 `def-box`/`thm-box` 类
- **添加标签页**：复制tab按钮和tab-content结构

## 已知局限

- 图片/图表缺失（原PDF中的散点图、分布图、残差图等无法提取）
- 部分案例引用了教材页码（如"Case Study 10.4.2 on Page 513"），细节来自教材而非PDF提取
- 没有搜索功能（当前依赖侧边栏导航和标签页）
- 没有Chatbot/AI问答功能
- 公式使用HTML+Unicode而非MathJax/LaTeX渲染
