# AGENTS.md — cargoirantruck.com

三站体系中的 Cargo 站（KarmaKong/cargo，GitHub Pages）。定位：只保留独有目的地、线路与转化内容。chinairantrucks.com（KarmaKong/aliboby）是主站，承接中国—伊朗核心主题；khorgosirantruck.com（KarmaKong/khorgos）只做 Khorgos—哈萨克斯坦走廊专题。

## 跨站去重

三站不复制同一篇文章。本站在主站也有的文章一律 `noindex,follow` 且 canonical 指向主站对应页；原创内容 self-canonical。新增内容先确认归属站点，属于主站的不放到本站。

## 事实边界

不虚构价格、固定时效、评分、资质、保险承诺、车队规模或运营能力。只用仓库 canon 或用户已确认的信息；无把握的写「需逐票确认 / 按需报价」。时效、法规、费率标注来源与核验日期。

## 已确认服务口径

货物：普通货 + 锂电（UN3480/3481 申报，16 项 MSDS + UN 包装，逐票正式报价，未申报拒收）。

交付二选一，不接门到门、DDP、目的地清关：场站到场站，伊朗由买方在萨拉赫斯或洛特法巴德清关；或伊朗 CPT/DAP 到德黑兰西关监管仓，收货人清关行清关。马什哈德、阿普林按需报价、逐票确认。

本站规格：80m³/22t 侧帘半挂车、6 个目的地国、新疆两口岸；吉国 0.4% 过境税、TIR 相关表述以仓库 canon 为准。

## 三语与 SEO

原创页需中、英、波斯语三语，波斯语 RTL。hreflang 对称，canonical 指向规范 URL。复制页 `noindex,follow` + 跨域 canonical 指向主站。JSON-LD 按页面类型（Organization + WebSite / 首页 FAQPage / 文章 Article + Breadcrumb / 索引 CollectionPage + ItemList / 法律隐私 WebPage），构建不得删除 `application/ld+json`。sitemap 只列可索引 URL，404 设 noindex；llms.txt 同步更新。title/meta/H1 写清搜索意图，不堆砌未证实承诺。

## 发布流程

改完创建 PR，不自行合并；用户明确「发出去」后按 Ship 规则合并。合并后验证 Pages 部署与三语 URL 线上 200。
