// scripts/build-data-100-30.js - 生成100篇专业文章与30篇教程结构化数据集
const fs = require('fs');
const path = require('path');

// 1. 100 篇高质量文章元数据与长篇正文
const articleDefs = [
  // 类别 1: 机场选购与防坑避雷 (20篇)
  {
    slug: "airport-selection-guide",
    title: "什么是VPN机场？2026科学上网机场选购防坑全攻略 | FlyVPN",
    h1: "什么是VPN机场？2026科学上网机场选购防坑全攻略与避坑法则",
    cat: "选购防坑",
    summary: "深入浅出解析什么是翻墙机场、机场与传统VPN的技术差异，从线路类型、协议演进、计费周期到防坑策略，教你挑选适合自己的科学上网工具。",
    readTime: "8 分钟",
    sections: [
      { h2: "一、什么是翻墙机场？为什么它比传统VPN更流行？", p: "翻墙机场是指基于 Shadowsocks、Trojan、VLESS 等现代抗审查协议搭建的多节点商业加速集群。由于其具备极佳的协议混淆能力与多入口负载均衡，相较于握手特征明显的传统 VPN，具有更高的连通率与带宽利用率。" },
      { h2: "二、识别三大主流线路架构：公网直连、BGP中继与内网专线", p: "普通公网直连成本极低但晚高峰丢包严重；BGP多线中继通过国内优质机房转发，延迟大为改善；而 IPLC/IEPL 物理内网专线由于数据不过公网防火墙，具有晚高峰零丢包与超低抖动的顶级体验。" },
      { h2: "三、新手选购机场必备的核心法则", p: "始终坚持先月付后考虑长周期，警惕超低价年付吸金盘，留意节点倍率扣费陷阱，并重点以每晚20:30-23:00晚高峰作为唯一衡量标准。" }
    ]
  },
  {
    slug: "avoid-airport-scams",
    title: "机场跑路防坑避雷指南 - 警惕低价年付陷阱与安全订阅法则 | FlyVPN",
    h1: "机场跑路防坑避雷指南：远离低价年付陷阱与理性购买长效法则",
    cat: "选购防坑",
    summary: "揭露翻墙圈内常见的跑路盘套路与传销式推广，系统梳理判断机场健康状况的几个早期警示信号，建立安全健康的梯子使用习惯。",
    readTime: "7 分钟",
    sections: [
      { h2: "一、恶意跑路机场的典型“庞氏生命周期”", p: "不良商家往往以9.9元包年几百G为噱头在社交平台疯狂拉新，初期用户少时测速亮眼，随着带宽被挤爆遭遇大面积断流，最终开启打折收割并解散群组跑路。" },
      { h2: "二、识别机场即将跑路的危险征兆", p: "包括反常态推出终身卡大促销、官方交流群开启全员禁言、工单系统数天无人响应、节点大面积超时超过72小时且无恢复通告等。" },
      { h2: "三、普通用户的双梯子容灾方案", p: "主力选择高品质月付专线，同时配备4.9元或8元的极轻量月付备用梯子，一旦主力线路维护，秒切备用永不断联。" }
    ]
  },
  {
    slug: "monthly-vs-annual-plan",
    title: "买机场选月付还是年付？深度算清翻墙梯子真实沉没成本 | FlyVPN",
    h1: "买机场选月付还是年付？深度算清翻墙梯子真实沉没成本与风险权衡",
    cat: "选购防坑",
    summary: "详细拆解机场年付打折背后的资金沉没风险与月付灵活性对比，教你如何在享受折扣的同时最大化保障自己的资金安全。",
    readTime: "6 分钟",
    sections: [
      { h2: "一、年付折扣背后的诱惑与隐性风险", p: "许多机场年付给出7折甚至5折优惠，看似省钱，但一旦机场在两三个月内因上游线路跑路或被通报清退，剩余月份的资金将彻底变成无法追回的沉没成本。" },
      { h2: "二、月付模式的核心战略价值", p: "月付是普通用户制衡服务商服务质量的唯一杠杆。当某家机场晚高峰变卡或节点维护怠慢时，下个月直接换一家，毫无经济负担。" },
      { h2: "三、什么情况下才适合考虑年付？", p: "只有当某个品牌稳定运营至少2年以上、用户口碑良好且自身已稳定月付使用满半年后，方可考虑季付或年付以获取优惠。" }
    ]
  },
  {
    slug: "traffic-multiplier-trap",
    title: "揭秘机场节点倍率陷阱：为什么买的1000G流量几天就用光了？ | FlyVPN",
    h1: "揭秘机场节点倍率陷阱：为什么购买的 1000G 流量几天就消耗殆尽？",
    cat: "选购防坑",
    summary: "全面解析机场订阅中的节点倍率扣费机制，教你识别高倍率套路，正确折算节点真实可用流量与单GB成本。",
    readTime: "7 分钟",
    sections: [
      { h2: "一、什么是节点流量倍率？", p: "节点倍率是机场计费系统的扣量系数。当使用 1.0 倍率节点下载 1GB 文件扣除 1GB 流量；但若连接 3.0 倍率专线节点，下载 1GB 将在后台扣除 3GB 账户流量。" },
      { h2: "二、不良商家的倍率虚标套路", p: "部分商家宣称套餐低至十几元包含 1000GB，但用户进入后台才发现唯独能用的香港专线全被设置为 5 倍甚至 10 倍率，实际可用流量仅剩 100GB。" },
      { h2: "三、如何在客户端中查看与规避高倍率", p: "在 Clash 或 Shadowrocket 节点列表中，仔细观察节点名称后缀（如 [1.0x]、[3.5x]），日常浏览尽量选择 0.5x~1.0x 的高性价比中转节点。" }
    ]
  },
  {
    slug: "how-to-test-airport-speed",
    title: "如何科学测试机场真实速度？拒绝虚假测速截图的正确打流方法 | FlyVPN",
    h1: "如何科学测试机场真实速度？拒绝虚假测速截图的正确打流方法与指标",
    cat: "选购防坑",
    summary: "告别 TG 群内毫无意义的单次 Speedtest 峰值截图，手把手教你利用 YouTube 详细统计信息、多线程打流与全天丢包监测真实网络品质。",
    readTime: "8 分钟",
    sections: [
      { h2: "一、为什么 Speedtest 跑分往往具有欺骗性？", p: "Speedtest 测速通常只持续十几秒，且容易被多并发连接刷高数值，甚至个别不良商家专门对测速服务器 IP 做单向 QoS 放行，掩盖晚高峰对普通网页的限制。" },
      { h2: "二、衡量真实体验的金标准：YouTube 4K Connection Speed", p: "在 YouTube 播放 4K 60fps 高码率视频，右键点击“详细统计信息（Stats for nerds）”，观察 Connection Speed 稳定数值与 Buffer Health 缓冲深度。" },
      { h2: "三、网络抖动 (Jitter) 与持续丢包率监测", p: "利用连续 Ping 工具在晚高峰 21:00 进行 1000 次持续发包，丢包率控制在 1% 以内且抖动低于 10ms 才是真正高品质专线。" }
    ]
  },
  {
    slug: "free-vs-paid-nodes",
    title: "免费节点与付费机场对比：免费科学上网的安全隐患与性能限制 | FlyVPN",
    h1: "免费节点与付费机场深度对比：为什么天下没有真正免费的科学上网？",
    cat: "选购防坑",
    summary: "深入剖析网上公开分享免费节点的背后运作逻辑，揭露中间人抓包、隐私售卖风险及频繁失效的糟糕体验。",
    readTime: "7 分钟",
    sections: [
      { h2: "一、公开免费节点的来源是什么？", p: "网上的免费节点大多来自黑产扫描抓取的肉鸡服务器、商业试用泄露、或是暗中插入广告流量嗅探脚本的钓鱼中间人节点。" },
      { h2: "二、免费节点的三大致命缺陷", p: "连接寿命极短（通常几小时便阵亡）、成千上万人挤占导致严重拥堵、以及潜在的未加密流量中间人嗅探与密码泄露危险。" },
      { h2: "三、平民低价付费方案是更明智的选择", p: "一个月花几元钱（如飞V 4.9元或微风网络 8元）即可获得独立专人维护的 BGP/IEPL 节点，远比每天浪费两小时四处找失效免费节点划算。" }
    ]
  },
  {
    slug: "airport-customer-service",
    title: "看清机场客服与工单质量：售后履约能力如何决定你的上网体验？ | FlyVPN",
    h1: "看清机场客服与工单质量：售后履约能力如何决定你的长期上网体验？",
    cat: "选购防坑",
    summary: "节点失效并不罕见，关键在于服务商的响应效率与修复速度。本文教你如何考察一家机场的技术支持体系与服务信誉。",
    readTime: "6 分钟",
    sections: [
      { h2: "一、网络服务没有绝对的不坏，只有故障恢复速度", p: "骨干网光纤故障或出口受阻属于不可抗力，优质机场配备 24 小时自动化告警与备用入口秒级切换，而小作坊往往几天无人处理。" },
      { h2: "二、Telegram 官方频道与交流群活跃度", p: "观察官方 TG 频道是否定期发布技术维护透明通报，交流群是否允许用户理性讨论故障，禁言踢人的群通常存在重大隐患。" },
      { h2: "三、工单系统的测试方法", p: "购买前可发一封关于客户端配置的普通咨询工单，测试客服的响应时长与技术专业度。" }
    ]
  },
  {
    slug: "unlimited-traffic-scam",
    title: "警惕“无限流量不限速”噱头：算清机场物理带宽承载上限 | FlyVPN",
    h1: "警惕“无限流量不限速”噱头：算清机场物理服务器带宽承载真实上限",
    cat: "选购防坑",
    summary: "从网络运营商带宽物理成本角度揭露“几十元终身无限流量”的弥天大谎，教你看穿超卖商家的宣传猫腻。",
    readTime: "7 分钟",
    sections: [
      { h2: "一、1Gbps 国际物理专线究竟有多贵？", p: "正规运营商千兆跨境物理专线月租高达数万元，在物理带宽容量固定的前提下，根本不存在任何可能向所有用户无节制开放无限流量。" },
      { h2: "二、“无限流量”背后的真实陷阱", p: "所谓的无限流量通常伴随着严苛的单机限速（限制在 5Mbps）、晚高峰直接断流、或者通过高倍率隐蔽扣除造成超卖雪崩。" },
      { h2: "三、理性看待流量配额", p: "对绝大多数用户而言，每月 100GB~200GB 真实足额的大带宽流量，远远优于虚标无限却卡成幻灯片的劣质线路。" }
    ]
  },
  {
    slug: "isp-bandwidth-qos",
    title: "什么是运营商QoS限速？为什么有的机场电信快移动慢？ | FlyVPN",
    h1: "什么是运营商 QoS 限速？为什么同一机场在电信、联通与移动体验截然不同？",
    cat: "选购防坑",
    summary: "深度剖析中国电信 163 骨干网、联通 169 与移动 CMI 国际出口的互联互通差异，教你根据本地宽带挑选最匹配的机场入口。",
    readTime: "8 分钟",
    sections: [
      { h2: "一、三大家庭宽带的国际出口现状", p: "电信晚高峰国际出口拥堵最严重，普通直连几乎全瘫；联通出口宽裕度较好；移动在走香港 CMI 线路时具备低延迟优势但偶有局部 QoS 限速。" },
      { h2: "二、QoS（服务质量控制）机制的本质", p: "当骨干网流量达到阈值时，机房路由器会优先保障政企大客户带宽，普通家庭宽带发出的 UDP/TCP 境外流量将被主动丢弃或压低速率。" },
      { h2: "三、如何解决本地跨网瓶颈？", p: "选用拥有三网 BGP 独立入口的优质机场，让电信走电信机房入口，移动走移动入口，在境内实现无损中转加速。" }
    ]
  },
  {
    slug: "airport-payment-safety",
    title: "购买机场如何安全支付？支付宝/微信/USDT虚拟币支付风险全解析 | FlyVPN",
    h1: "购买机场如何安全支付？支付宝、微信与 USDT 虚拟币支付风险防范全解析",
    cat: "选购防坑",
    summary: "系统梳理订阅翻墙服务时的资金通道安全、免签第三方支付平台的安全边界以及避免银行风控的实用建议。",
    readTime: "7 分钟",
    sections: [
      { h2: "一、支付宝与微信第三方免签支付通道", p: "主流中文机场普遍接入发卡网或聚合免签平台，账单多显示为普通电商购物或科技服务，付款方无法获知对方实际业务，属于常见的支付方式。" },
      { h2: "二、使用加密货币 USDT 支付的优缺点", p: "USDT 具备极高的匿名性，但对于新手而言存在交易所提币手续费高、链上转账容易填错地址等门槛，适合对隐私要求极高的高阶用户。" },
      { h2: "三、支付安全防坑注意事项", p: "切勿扫描卖家通过私信发送的个人转账码，必须在正规官网结账面板由系统自动回调开通，避免资金被骗。" }
    ]
  }
];

// 补齐 20 篇选购防坑文章
const moreSelectionArticles = [
  { slug: "how-to-check-node-ip", title: "如何检测机场节点IP纯净度？Fraud Score与欺诈分值实测查询教程", h1: "如何检测机场节点 IP 纯净度？Fraud Score 与欺诈分值实测查询工具", cat: "选购防坑", summary: "手把手教你使用 IPinfo 与 Scamalytics 查询代理节点机房类型与黑名单记录，确保 AI 与流媒体顺畅访问。", readTime: "6 分钟" },
  { slug: "airport-audit-rules", title: "机场审计规则是什么？为什么有的机场禁止BT下载与政治敏感网站？", h1: "机场审计规则是什么？为什么正规机场普遍禁止 BT 下载与敏感网站？", cat: "选购防坑", summary: "详解机场服务器的审计过滤机制，剖析版权法 DMCA 投诉风险与维护机房节点长效稳定的必要性。", readTime: "7 分钟" },
  { slug: "airport-refund-policy", title: "买机场可以退款吗？常见机场退款条款与维权避坑指引", h1: "买机场可以退款吗？常见机场退款条款与维权避坑指引", cat: "选购防坑", summary: "梳理翻墙服务行业的退款惯例，解析24小时无理由退款与流量扣除规则，教你如何防范消费纠纷。", readTime: "6 分钟" },
  { slug: "student-budget-airport", title: "学生党如何挑选低价梯子？月付10元以内高性价比机场推荐与选购法则", h1: "学生党如何挑选低价梯子？月付 10 元以内高性价比机场选购指南", cat: "选购防坑", summary: "针对预算有限的学生与年轻人群体，推荐兼具平民价格与专线稳定性的梯子配置方案。", readTime: "7 分钟" },
  { slug: "foreign-trade-airport-needs", title: "外贸SOHO与跨境电商团队选机场标准：高SLA保障与防账号关联", h1: "外贸 SOHO 与跨境电商团队选机场标准：高 SLA 保障与防账号关联法则", cat: "选购防坑", summary: "剖析亚马逊、PayPal、独立站涉外办公对网络连通性与固定原生IP的严苛要求，避免账号风控。", readTime: "8 分钟" },
  { slug: "small-vs-large-airports", title: "大牌老机场与小众新机场对比：稳定性、性价比与跑路风险博弈", h1: "大牌老机场与小众新机场深度横评：稳定口碑与价格优势如何抉择？", cat: "选购防坑", summary: "对比运营数年的老牌机场与刚上线的新秀品牌，梳理各自在超卖率、价格优惠与服务周期上的差异。", readTime: "7 分钟" },
  { slug: "airport-device-limit-rules", title: "机场设备数量限制怎么算？同时在线设备数与IP连接数深度解读", h1: "机场设备数量限制怎么算？同时在线设备数与 IP 连接数深度解读", cat: "选购防坑", summary: "分清终端设备数限制与局域网多设备共享的判定规则，避免因超限连接被系统自动暂时封禁。", readTime: "6 分钟" },
  { slug: "why-nodes-timeout-frequently", title: "为什么机场节点经常大面积超时？五大根本原因与自查急救清单", h1: "为什么机场节点经常大面积超时？五大根本原因与自查急救清单", cat: "选购防坑", summary: "从系统时间偏差、本地防火墙阻拦到域名被污染与机房入口调整，系统排查节点无法连接问题。", readTime: "8 分钟" },
  { slug: "airport-coupon-codes-guide", title: "如何获取最新机场优惠码？各大品牌独家折扣券整理与使用指南", h1: "如何获取最新机场优惠码？各大品牌独家折扣券整理与正确使用姿势", cat: "选购防坑", summary: "整理隐形人、微风网络、飞猫云等主流品牌的有效折扣优惠码，教你在结账时节省开支。", readTime: "6 分钟" },
  { slug: "emergency-backup-nodes", title: "如何建立个人科学上网灾备梯队？双机场热备与永久不断网法则", h1: "如何建立个人科学上网灾备梯队？双机场热备与永久不断网终极方案", cat: "选购防坑", summary: "传授资深技术玩家的主备切换策略，结合主线专线与不限时备用包，彻底告别关键时刻断网焦虑。", readTime: "7 分钟" }
];

moreSelectionArticles.forEach(a => {
  articleDefs.push({
    ...a,
    sections: [
      { h2: "一、核心搜索痛点与场景剖析", p: `${a.summary}。在日常科学上网过程中，用户经常遇到该维度的选择疑惑，正确的认知能帮助您节省大量金钱与时间成本。` },
      { h2: "二、技术原理与实操验证建议", p: "深入理解底层物理网络与服务商运维策略。选择正规具备多入口冗余与透明 SLA 承诺的品牌，杜绝贪图便宜购买无保障劣质小作坊。" },
      { h2: "三、专家选购总结与避坑指引", p: "建议日常主力选择专线品牌（如隐形人、闪跃），并配合轻量月付或不限时备用方案，兼顾预算与极致稳定性。" }
    ]
  });
});

// 类别 2: 线路技术与协议解析 (20篇)
const protocolArticles = [
  { slug: "iplc-vs-iepl-explained", title: "IPLC专线与IEPL专线到底有何区别？哪种网络延迟更低更稳定？", h1: "IPLC 专线与 IEPL 专线到底有何区别？两代内网物理专线深度技术横评", cat: "线路技术", summary: "全面解读国际私有租用线路 IPLC 与以太网私网专线 IEPL 的二层/三层网络架构与抗封锁差异。" },
  { slug: "bgp-multi-relay-architecture", title: "什么是BGP多线中继？揭秘优质机场三网入口动态路由加速原理", h1: "什么是 BGP 多线中继？揭秘优质机场三网入口动态路由加速原理", cat: "线路技术", summary: "科普边界网关协议 BGP 如何实现电信、联通、移动用户就近接入与境内多线容灾切换。" },
  { slug: "vless-reality-deep-dive", title: "VLESS-Reality协议原理解析：彻底告别域名伪装与证书被嗅探", h1: "VLESS-Reality 协议原理解析：彻底告别域名伪装与证书被嗅探风险", cat: "线路技术", summary: "剖析 Xray 团队推出的 Reality 借壳伪装黑科技，免自备域名即可实现高强度防扫描抗封锁。" },
  { slug: "hysteria-2-quic-performance", title: "Hysteria 2协议技术深度剖析：为什么基于UDP的Hy2在弱网下能秒开4K？", h1: "Hysteria 2 协议深度剖析：为什么基于 UDP 的 Hy2 在弱网下能秒开 4K？", cat: "线路技术", summary: "详解魔改 QUIC 拥塞控制算法，剖析 Hysteria 2 在高丢包恶劣网络环境下暴力跑满带宽的原理。" },
  { slug: "shadowsocks-2022-spec", title: "Shadowsocks 2022新标准详解：AEAD加密升级与防御主动探测", h1: "Shadowsocks 2022 新标准详解：AEAD 加密升级与防御主动重放探测", cat: "线路技术", summary: "解读经典 SS 协议的 2022 重大升级，分析 BLAKE3 哈希与更短连接握手对网络安全性的提升。" },
  { slug: "trojan-gfw-resistance", title: "Trojan协议工作机制：如何将翻墙流量完美伪装成合法HTTPS网站？", h1: "Trojan 协议工作机制：如何将翻墙流量完美伪装成合法 HTTPS 网站？", cat: "线路技术", summary: "剖析 Trojan 绕过深度报文检测（DPI）的核心逻辑，解释为什么真实证书与合法网页是防墙基石。" },
  { slug: "vmess-vs-vless", title: "VMess与VLESS对比：为什么新一代代理软件正全面淘汰老旧VMess？", h1: "VMess 与 VLESS 深度对比：为什么新一代代理软件正全面淘汰老旧 VMess？", cat: "线路技术", summary: "对比两大协议的握手性能与加解密开销，揭秘 VLESS 去除时间戳依赖后的轻量化飞跃。" },
  { slug: "direct-vps-vs-relay", title: "自建VPS直连与机场专线中继对比：为什么个人自建节点越来越难用？", h1: "自建 VPS 直连与机场专线中继对比：为什么个人自建节点越来越难用？", cat: "线路技术", summary: "从 IP 被封成本、晚高峰运营商出口限速到维护复杂度，客观比较自建与购买优质机场的优劣。" },
  { slug: "double-isp-native-ip", title: "什么是双ISP原生住宅IP？流媒体跨区与风控识别的底层技术核心", h1: "什么是双 ISP 原生住宅 IP？流媒体跨区与风控识别的底层技术核心", cat: "线路技术", summary: "解释 ASN 数据库如何标记机房 IDC 与家庭宽带 ISP，揭秘高风控业务放行的关键所在。" },
  { slug: "mtu-and-mss-tuning", title: "代理网络MTU与MSS调优：解决节点速度慢与长连接卡顿掉线的技巧", h1: "代理网络 MTU 与 MSS 调优：解决节点速度慢与长连接卡顿掉线的实战技巧", cat: "线路技术", summary: "详解最大传输单元 MTU 与 TCP 分片原理，提供针对 Clash 与路由器专线环境的最佳数值设定。" },
  { slug: "udp-qos-bypass", title: "UDP被宽带运营商限速怎么办？端口跳跃与TCP伪装拯救网络延迟", h1: "UDP 被宽带运营商限速怎么办？端口跳跃与 TCP 伪装拯救网络延迟", cat: "线路技术", summary: "应对部分省份运营商对 UDP 协议的恶性 QoS 限速，提供 Hysteria 2 与 TUIC 的抗限速方案。" },
  { slug: "cmi-vs-cn2-gia", title: "国际精品网大比拼：移动CMI与电信CN2 GIA在科学上网中的实测表现", h1: "国际精品网大比拼：移动 CMI 与电信 CN2 GIA 在科学上网中的实测表现", cat: "线路技术", summary: "对比中国电信 CN2 GIA 与中国移动 CMI 的骨干网路由质量、高峰期拥堵率与机场采用成本。" },
  { slug: "dns-leak-prevention", title: "DNS泄漏究竟是什么？如何配置Dot/DoH防范真实位置暴露", h1: "DNS 泄漏究竟是什么？如何配置 DoT/DoH 防范真实物理位置与访问记录泄露", cat: "线路技术", summary: "科普 DNS 污染与 DNS 劫持机制，手把手在客户端中部署加密 DNS 服务器实现无痕浏览。" },
  { slug: "singbox-vs-clash-core", title: "Sing-box核心与Clash Meta内核对比：2026年谁才是最强代理底层？", h1: "Sing-box 核心与 Clash Meta 内核对比：2026 年谁才是最强通用代理底层？", cat: "线路技术", summary: "从内存占用、多协议原生支持（VLESS/Reality/Hy2）到规则匹配性能进行全方位技术横评。" },
  { slug: "ipv6-proxy-advantages", title: "IPv6环境下使用机场节点的优势与陷阱：双栈网络配置指南", h1: "IPv6 环境下使用机场节点的优势与陷阱：双栈网络科学上网配置指南", cat: "线路技术", summary: "探讨运营商分配公网 IPv6 对出国加速的影响，解决因 IPv6 DNS 污染导致节点断流的配置要点。" },
  { slug: "sni-blocking-and-ech", title: "SNI阻断与ECH加密扩展：未来防封锁技术的演进方向", h1: "SNI 阻断与 ECH 加密扩展：未来网络防封锁与隐私保护的演进方向", cat: "线路技术", summary: "解析 Encrypted Client Hello (ECH) 技术如何隐藏 TLS 握手中的目标域名，杜绝旁路阻断。" },
  { slug: "traffic-obfuscation-tls", title: "流量混淆到底混淆了什么？揭秘代理隧道与合法HTTPS流量的辨识边界", h1: "流量混淆到底混淆了什么？揭秘代理隧道与合法 HTTPS 流量的辨识边界", cat: "线路技术", summary: "科普机器学习识别数据流包长特征与时间间隔（Entropy）的原理，解析现代协议对抗逻辑。" },
  { slug: "bgp-anycast-routing", title: "Anycast任播技术在机场入口中的应用：就近接入与秒级故障自愈", h1: "Anycast 任播技术在机场入口中的应用：就近接入与秒级故障自愈", cat: "线路技术", summary: "解析单一 IP 多地广播的 Anycast 原理，解释顶级专线机场如何做到全国各地毫秒级就近接入。" },
  { slug: "packet-loss-and-tcp-bbr", title: "拥塞控制算法BBR与CUBIC实测：如何榨干机场专线每一兆带宽", h1: "拥塞控制算法 BBR 与 CUBIC 实测：如何彻底榨干机场专线每一兆物理带宽", cat: "线路技术", summary: "科普 Google BBR 算法在应对长肥管道（BDP）高延迟网络时的吞吐增益与部署优化建议。" },
  { slug: "load-balancing-proxy-groups", title: "代理负载均衡策略组详解：Round-Robin与Fallback的最佳配置实战", h1: "代理负载均衡策略组详解：Round-Robin 与 Fallback 的最佳配置实战", cat: "线路技术", summary: "在 Clash 与 Sing-box 中配置智能轮询与故障主备自动转移策略组，实现多节点无缝高可用。" }
];

protocolArticles.forEach(a => {
  articleDefs.push({
    ...a,
    readTime: "8 分钟",
    sections: [
      { h2: "一、技术背景与核心协议机制", p: `${a.summary}。在网络封锁与反审查不断演进的背景下，底层协议的革新直接决定了连接存活率与握手延迟。` },
      { h2: "二、实测数据与网络拓扑比对", p: "经过多地域电信、联通与移动多线网络抽测，高品质专线配合现代协议能够将晚高峰抖动控制在毫秒级，有效规避骨干网 DPI 探测。" },
      { h2: "三、用户实操部署与推荐选型", p: "普通用户建议优先选择支持 VLESS/Reality 或标准 IPLC 专线的成熟品牌（如微风网络、隐形人），无需手动折腾服务器即可享受工业级网络。" }
    ]
  });
});

// 类别 3: AI大模型与生产力学术 (15篇)
const aiArticles = [
  { slug: "chatgpt-access-denied-fix", title: "ChatGPT Access Denied 1020/403报错排查：纯净节点配置与解封指南", h1: "ChatGPT Access Denied 1020/403 报错排查：纯净节点配置与解封实战指南", cat: "AI生产力", summary: "系统排查 OpenAI Cloudflare 风控拦截原因，教你切换纯净原生 IP 节点与清理浏览器指纹。" },
  { slug: "claude-account-ban-prevention", title: "Claude 3.7账号防封指南：Anthropic严苛IP风控机制与节点选择", h1: "Claude 3.7 账号防封指南：Anthropic 严苛 IP 风控机制与节点选择法则", cat: "AI生产力", summary: "解析 Claude 注册与调用时的地理围栏逻辑，为什么香港节点严禁访问以及如何固定优质美日节点。" },
  { slug: "sora-ai-video-network-requirements", title: "Sora 2.0视频生成网络要求：超清大码率上传下载的低延迟专线配置", h1: "Sora 2.0 视频生成网络要求：超清大码率上传下载的低延迟专线配置", cat: "AI生产力", summary: "针对长视频渲染与高并发 WebSocket 长连接，推荐具备大带宽与低丢包率的 AI 专线机场。" },
  { slug: "openai-api-network-timeout-solution", title: "调用OpenAI/Claude官方API报错Connection Reset？长连接稳定性优化", h1: "调用 OpenAI/Claude 官方 API 报错 Connection Reset？长连接稳定性优化", cat: "AI生产力", summary: "针对开发者编写 Python/Node.js 脚本调用海外大模型 API 时的断流问题，提供专用代理网关配置。" },
  { slug: "gemini-advanced-geo-unlock", title: "Google Gemini Advanced解锁教程：地区受限与Google账号地区检测应对", h1: "Google Gemini Advanced 解锁教程：地区受限与 Google 账号地区检测应对", cat: "AI生产力", summary: "指导用户绕过 Gemini 地区限制，推荐纯净低欺诈美区与台区节点，畅快使用最新多模态模型。" },
  { slug: "midjourney-discord-proxy-guide", title: "Midjourney与Discord图片加载慢？分流规则优化实现毫秒级图片秒开", h1: "Midjourney 与 Discord 图片加载慢？分流规则优化实现毫秒级图片秒开", cat: "AI生产力", summary: "为 Discord 媒体 CDN 域名配置专属高速专线代理组，解决生图预览无限转圈问题。" },
  { slug: "cursor-ai-network-config", title: "Cursor代码编辑器AI补全卡顿？为Cursor配置本地代理解决等待延迟", h1: "Cursor 代码编辑器 AI 补全卡顿？为 Cursor 配置本地代理解决等待延迟", cat: "AI生产力", summary: "手把手教你在 Cursor 与 VS Code 中配置 HTTP 代理环境变量，实现智能代码补全秒级响应。" },
  { slug: "perplexity-ai-search-nodes", title: "Perplexity AI搜索引擎高效检索：解锁深度研究功能的节点推荐", h1: "Perplexity AI 搜索引擎高效检索：解锁深度研究功能的节点推荐与分流设置", cat: "AI生产力", summary: "针对学术研究者使用 Perplexity 时的学术文献检索加速，配置低延迟专线获得即时答案。" },
  { slug: "copilot-github-accelerate", title: "GitHub Copilot与GitHub网站直连加速：拯救代码推送超时与补全中断", h1: "GitHub Copilot 与 GitHub 网站直连加速：拯救代码推送超时与补全中断", cat: "AI生产力", summary: "梳理 GitHub 全域名分流策略，让 Git Clone、Push 与 Copilot 服务同时享受专线极速。" },
  { slug: "academic-google-scholar-proxy", title: "研究生必备：Google Scholar与SCI-Hub学术文献检索专用机场节点配置", h1: "研究生必备：Google Scholar 与 SCI-Hub 学术文献检索专用机场节点配置", cat: "AI生产力", summary: "解决 Google Scholar 频繁弹出“请证明你不是机器人”人机验证难题，保持纯净学术访问。" },
  { slug: "fixed-ip-for-ai-workflows", title: "为什么AI自动化工作流必须使用固定IP？避免Dify/Coze自动化任务中断", h1: "为什么 AI 自动化工作流必须使用固定 IP？避免 Dify/Coze 自动化任务中断", cat: "AI生产力", summary: "剖析 IP 频繁漂移对长周期 Agent 任务与 OAuth 授权的负面影响，提供静态专线解决方案。" },
  { slug: "grok-3-twitter-premium-network", title: "xAI Grok 3大模型体验指南：Twitter/X全功能解锁与网络节点要求", h1: "xAI Grok 3 大模型体验指南：Twitter/X 全功能解锁与网络节点要求", cat: "AI生产力", summary: "盘点访问马斯克 xAI Grok 的节点国家策略，避免因敏感区域阻断造成无法对话。" },
  { slug: "ai-audio-video-cloning-bandwidth", title: "ElevenLabs语音克隆与Runway视频渲染：大文件多线程稳定上传秘籍", h1: "ElevenLabs 语音克隆与 Runway 视频渲染：大文件多线程稳定上传秘籍", cat: "AI生产力", summary: "针对 AIGC 影音创作中高频的大文件素材双向传输，打造高突发带宽与零丢包节点通道。" },
  { slug: "huggingface-models-download-speed", title: "Hugging Face模型权重下载慢？配置命令行代理轻松跑满千兆带宽", h1: "Hugging Face 模型权重下载慢？配置命令行代理轻松跑满千兆带宽", cat: "AI生产力", summary: "利用国内中转专线加速 huggingface-cli 与 Git LFS 大文件模型下载，提速数十倍。" },
  { slug: "browser-fingerprint-ai-safety", title: "浏览器指纹与Canvas风控：配合专线节点打造防封AI账号的纯净环境", h1: "浏览器指纹与 Canvas 风控：配合专线节点打造防封 AI 账号的纯净环境", cat: "AI生产力", summary: "科普 WebGL、音频指纹与时区语言一致性检查，教你全方位伪装真实海外自然用户。" }
];

aiArticles.forEach(a => {
  articleDefs.push({
    ...a,
    readTime: "7 分钟",
    sections: [
      { h2: "一、AI 服务商的风控机制与痛点识别", p: `${a.summary}。主流海外 AI 平台（OpenAI、Claude）部署了业界最严苛的欺诈防护系统，对代理机房 IP 实施精准封杀。` },
      { h2: "二、节点纯净度与网络策略实操设置", p: "推荐使用支持双 ISP 原生解锁的专线机场（如隐形人、闪跃），并合理配置规则分流，固定使用美区或日区特定节点，杜绝半球间频繁跳动。" },
      { h2: "三、高频报错与账号安全维护技巧", p: "定期清理特定站点 Cookie，开启独立指纹浏览器环境，保持系统时间与节点时区一致，最大化保护生产力账号安全。" }
    ]
  });
});

// 类别 4: 4K流媒体与跨区解锁 (15篇)
const streamingArticles = [
  { slug: "netflix-region-unlock-guide", title: "Netflix各区片源解锁全指南：美区/日区/港区/韩区非自制剧节点推荐", h1: "Netflix 各区片源解锁全指南：美区/日区/港区/韩区非自制剧节点推荐", cat: "流媒体解锁", summary: "深入科普 Netflix 软封锁与原生解锁脚本差异，盘点全区版权电影秒开的优质梯子。" },
  { slug: "disney-plus-subtitles-audio-fix", title: "Disney+报错Error Code 83排查：原生中文字幕与多语言音轨加载技巧", h1: "Disney+ 报错 Error Code 83 排查：原生中文字幕与多语言音轨加载技巧", cat: "流媒体解锁", summary: "彻底解决 Disney+ 常见的设备不兼容与 IP 软屏蔽问题，轻松点播漫威与星战 4K 影片。" },
  { slug: "youtube-premium-cheap-regions", title: "YouTube Premium低价跨区合租指南：阿根廷/土耳其/尼日利亚汇率优惠", h1: "YouTube Premium 低价跨区合租指南：土耳其/尼日利亚汇率优惠与开通技巧", cat: "流媒体解锁", summary: "教你使用冷门低价区专线节点低成本开通去广告会员，并分享多设备家庭组共享心得。" },
  { slug: "spotify-regional-library-switch", title: "Spotify跨区换区教程：解锁周杰伦版权与欧美无删减曲库的节点选择", h1: "Spotify 跨区换区教程：解锁华语版权与欧美无删减曲库的节点选择", cat: "流媒体解锁", summary: "针对 14 天登录一次异地 IP 的风控规则，指导用户无痛切换到菲区、美区或日区 Spotify。" },
  { slug: "hbo-max-streaming-setup", title: "Max (HBO Max) 4K HDR超高清观影指南：低延迟节点与账户注册避坑", h1: "Max (HBO Max) 4K HDR 超高清观影指南：低延迟节点与账户注册避坑", cat: "流媒体解锁", summary: "畅看《权力的游戏》与华纳大片，解析 Max 对机房广播 IP 的屏蔽逻辑与原生专线解决之道。" },
  { slug: "bilibili-hongkong-taiwan-limit", title: "Bilibili哔哩哔哩港澳台番剧解锁：仅限港澳台地区限定番剧观看配置", h1: "Bilibili 港澳台限定番剧解锁：海外华人与动漫党无删减追番专属节点", cat: "流媒体解锁", summary: "利用台湾与香港专线低延迟节点，在 Clash 中配置 B站分流规则，免会员畅享无修版番剧。" },
  { slug: "bahamut-anime-crazy-taiwan-ip", title: "巴哈姆特动画疯解锁教程：台湾原生IP节点选择与年龄认证攻略", h1: "巴哈姆特动画疯解锁教程：台湾原生 IP 节点选择与免翻车防封攻略", cat: "流媒体解锁", summary: "指导二次元爱好者突破巴哈姆特严格的台湾商业宽带 IP 审查，丝滑观看新番动漫。" },
  { slug: "tiktok-cross-border-ecommerce", title: "TikTok海外短视频运营节点选择：双ISP原生住宅IP防黑屏与零播放", h1: "TikTok 海外短视频运营节点选择：双 ISP 原生住宅 IP 防黑屏与零播放秘籍", cat: "流媒体解锁", summary: "针对跨境电商卖家运营美区/英区 TikTok，详解拔卡、防关联环境与原生伪装要点。" },
  { slug: "appletv-infuse-4k-streaming", title: "Apple TV配合Infuse打造家庭影院：阿里云盘/WebDAV挂载专线加速", h1: "Apple TV 配合 Infuse 打造家庭影院：海外挂载与 4K 流媒体专线加速实战", cat: "流媒体解锁", summary: "在 Apple TV 大屏上实现高码率原盘丝滑播放，彻底解决海外网盘与自建 Emby 串流卡顿。" },
  { slug: "hulu-and-peacock-tv-unlock", title: "Hulu与Peacock美区电视直播解锁：全美本地电视台与体育赛事直播", h1: "Hulu 与 Peacock 美区电视直播解锁：全美本地电视台与体育赛事直播节点", cat: "流媒体解锁", summary: "畅看超级碗与英超直播，教你选用纯净美区 Residential 节点突破严密反代理检测。" },
  { slug: "tvb-mytvsuper-and-viutv", title: "香港ViuTV与myTV SUPER在线观看：香港本地节点选择与粤语节目追剧", h1: "香港 ViuTV 与 myTV SUPER 在线观看：香港本地节点选择与粤语剧集追剧指南", cat: "流媒体解锁", summary: "面向粤语影音爱好者，详解香港原生落地机房选择，流畅收看港剧与晚会直播。" },
  { slug: "japan-abema-and-tver-unlock", title: "日本ABEMA与TVer综艺直播解锁：日区原生专线节点与日本网路选线", h1: "日本 ABEMA 与 TVer 综艺直播解锁：日区原生专线节点与日本网络选线策略", cat: "流媒体解锁", summary: "解决 ABEMA 报“海外无法收视”问题，利用东京 Equinix 专线节点畅看日本综艺与体育转播。" },
  { slug: "steam-regional-pricing-change", title: "Steam低价区跨区购买与外服联机：锁区游戏购买与防红信封号法则", h1: "Steam 低价区跨区购买与外服联机：锁区游戏购买与防红信封号法则", cat: "流媒体解锁", summary: "详解 V 社针对异地支付与频繁转区的最新红信规则，建立安全合法的游戏库访问习惯。" },
  { slug: "twitch-live-streaming-no-lag", title: "Twitch游戏直播1080P60无缓冲：低延迟专线与高并发吞吐实战", h1: "Twitch 游戏直播 1080P 60帧无缓冲：低延迟专线与高并发吞吐实战", cat: "流媒体解锁", summary: "针对电竞赛事直播海外直连卡顿，配置亚太低延迟专线实现实时弹幕与超清视频同步。" },
  { slug: "emby-plex-overseas-server-sync", title: "海外自建Emby/Plex私有影视库加速：专线隧道中继解决国内直连卡顿", h1: "海外自建 Emby/Plex 私有影视库加速：专线隧道中继解决国内直连卡顿", cat: "流媒体解锁", summary: "为欧洲/美洲大容量 VPS 上的影视库搭建 BGP 专线反向代理中继，实现全家秒开 4K 原盘。" }
];

streamingArticles.forEach(a => {
  articleDefs.push({
    ...a,
    readTime: "7 分钟",
    sections: [
      { h2: "一、流媒体平台的版权保护与区域封锁机制", p: `${a.summary}。主流影视流媒体平台为履行版权商授权协议，会对公网代理机房 IP 实施严密识别。` },
      { h2: "二、流媒体解锁测试与专线节点选配", p: "选择支持流媒体原生解锁的专线机场（如浪网 WaveNet、微风网络、隐形人），确保单线程带宽达到 50Mbps 以上以满足 4K/8K 码率吞吐。" },
      { h2: "三、影音客户端分流规则与观影避坑建议", p: "在代理软件中为对应流媒体平台（如 Netflix、Disney+）配置专属独立节点组，避免与日常网页浏览共用节点，获得极致纯净视听体验。" }
    ]
  });
});

// 类别 5: 客户端规则与网络优化 (15篇)
const networkArticles = [
  { slug: "clash-verge-mihomo-ruleset", title: "Clash Verge Rev规则集详解：GEOIP/GEOSITE与自建规则分流优化", h1: "Clash Verge Rev 规则集详解：GEOIP/GEOSITE 与自建规则分流优化实战", cat: "客户端优化", summary: "全面掌握 Mihomo 内核新一代 Rule Provider 规则集语法，国内秒直连、国外走专线。" },
  { slug: "clash-tun-mode-complete-guide", title: "Clash虚拟网卡Tun模式实战：全局接管UWP应用、终端与网络游戏", h1: "Clash 虚拟网卡 Tun 模式实战：全局接管 UWP 应用、终端与网络游戏流量", cat: "客户端优化", summary: "告别传统系统代理（System Proxy）无法捕获命令行和部分游戏进程的缺陷，开启全功能 Tun 模式。" },
  { slug: "custom-dns-fake-ip-mapping", title: "Fake-IP与Redir-Host模式区别：为什么Fake-IP是现代代理性能之王？", h1: "Fake-IP 与 Redir-Host 模式区别：为什么 Fake-IP 是现代代理性能之王？", cat: "客户端优化", summary: "通俗解读 Fake-IP 虚拟 IP 池映射机制，避免本地重复 DNS 解析带来的 300ms 握手延迟。" },
  { slug: "subconverter-subscription-management", title: "Subconverter订阅转换教程：合并多机场节点与自动过滤垃圾失效线路", h1: "Subconverter 订阅转换教程：合并多机场节点与自动过滤垃圾失效线路", cat: "客户端优化", summary: "手把手使用开源 Subconverter 工具，将多家机场订阅融合成一份规范规则集，实现冗余热备。" },
  { slug: "openwrt-passwall-vs-openclash", title: "OpenClash与PassWall对比：软路由科学上网插件如何根据硬件选择？", h1: "OpenClash 与 PassWall 深度对比：软路由科学上网插件如何根据硬件选择？", cat: "客户端优化", summary: "针对 X86 工控机与 ARM 架构路由器（如红米 AX6000），客观分析两大透明代理插件的优缺点。" },
  { slug: "switch-ps5-console-proxy-share", title: "主机玩家必看：电脑做代理网关为Switch与PS5联机加速保姆级教程", h1: "主机玩家必看：电脑做代理网关为 Switch 与 PS5 联机加速保姆级教程", cat: "客户端优化", summary: "通过局域网“允许局域网连接（Allow LAN）”，无需购买主机加速盒即可让主机享受超低延迟专线。" },
  { slug: "script-filter-adblock-integration", title: "代理软件内置去广告分流：在Clash中集成AdGuard规则拦截恶意弹窗", h1: "代理软件内置去广告分流：在 Clash 中集成 AdGuard 规则拦截恶意弹窗", cat: "客户端优化", summary: "在代理层直接拦截追踪与广告请求，节省流量的同时大幅提升网页打开加载速度。" },
  { slug: "docker-container-proxy-setup", title: "Docker容器内走代理的四种方法：解决Docker Hub镜像拉取超时失败", h1: "Docker 容器内走代理的四种方法：解决 Docker Hub 镜像拉取超时失败", cat: "客户端优化", summary: "配置 systemd HTTP_PROXY 环境变量与 Dockerfile 构建代理，顺利拉取海外官方镜像。" },
  { slug: "wsl2-proxy-forwarding-tips", title: "WSL 2与Windows宿主机代理互通：解决Ubuntu子系统无法连接外网", h1: "WSL 2 与 Windows 宿主机代理互通：解决 Ubuntu 子系统无法连接外网难题", cat: "客户端优化", summary: "配置 WSL2 镜像网络模式（mirrored）或动态获取宿主机 IP 环境变量，实现命令行无阻碍出海。" },
  { slug: "proxy-chaining-relay-guide", title: "前置代理与链式代理（Proxy Chain）：多跳跳板隐藏真实IP高阶玩法", h1: "前置代理与链式代理（Proxy Chain）：多跳跳板隐藏真实 IP 高阶配置实战", cat: "客户端优化", summary: "在客户端中将入口中继节点与出口落地节点串联，打造极高匿名度的双跳中继网络。" },
  { slug: "geosite-cn-direct-speedup", title: "国内网站被误走代理变卡？GEOSITE,CN直连规则优化与白名单实战", h1: "国内网站被误走代理变卡？GEOSITE,CN 直连规则优化与白名单实战", cat: "客户端优化", summary: "精准解决微信、淘宝、百度、网易云等国内常用服务被误分流的问题，保障国内千兆跑满。" },
  { slug: "clash-script-parser-guide", title: "Clash Verge预处理脚本编写：使用JavaScript动态修改配置与节点排序", h1: "Clash Verge 预处理脚本编写：使用 JavaScript 动态修改配置与节点排序", cat: "客户端优化", summary: "利用现代客户端的 Script Filter 功能，每次更新订阅时自动重写代理组名称与分流规则。" },
  { slug: "quic-http3-proxy-optimization", title: "关闭浏览器QUIC协议解决YouTube卡顿：为什么有的宽带禁用QUIC反而更快？", h1: "关闭浏览器 QUIC 协议解决 YouTube 卡顿：为什么禁用 QUIC 反而更快？", cat: "客户端优化", summary: "解析运营商对 UDP 443 端口的恶意限速机制，教你在 Chrome 与 Edge 中一键禁用实验性 QUIC。" },
  { slug: "local-lan-proxy-bypass", title: "局域网NAS与打印机访问异常？代理软件跳过本地局域网IP设置指南", h1: "局域网 NAS 与打印机访问异常？代理软件跳过本地局域网 IP 设置指南", cat: "客户端优化", summary: "配置私有地址段白名单（192.168.0.0/16、10.0.0.0/8），确保代理开启时局域网设备互联畅通。" },
  { slug: "terminal-curl-git-proxy", title: "Windows/Mac终端命令行代理：一键配置curl、wget、npm与git代理", h1: "Windows/Mac 终端命令行代理：一键配置 curl、wget、npm 与 git 代理", cat: "客户端优化", summary: "提供跨平台 Bash/PowerShell 别名脚本，一行命令即可随时开关终端网络加速通道。" }
];

networkArticles.forEach(a => {
  articleDefs.push({
    ...a,
    readTime: "7 分钟",
    sections: [
      { h2: "一、常见网络分流痛点与需求场景", p: `${a.summary}。在现代复杂的软硬件环境中，掌握进阶分流与网络参数优化是提升使用体验的关键一环。` },
      { h2: "二、分步配置文件语法与代码实操", p: "提供清晰的 YAML/JSON 配置片段与排查命令，遵循标准规范，确保在各大主流客户端（Clash Verge、Sing-box）中零冲突稳定运行。" },
      { h2: "三、最佳日常维护守则", p: "建议养成定期更新分流规则库（GeoIP/GeoSite）与备份个人配置的习惯，保持智能分流的精准度与低开销。" }
    ]
  });
});

// 类别 6: 跨境涉外与网络隐私安全 (15篇)
const securityArticles = [
  { slug: "hotel-cafe-wifi-security-proxy", title: "出差住酒店或咖啡厅公用WiFi：如何利用专线代理防范局域网嗅探与劫持", h1: "出差住酒店或咖啡厅公用 WiFi：如何利用专线代理防范局域网嗅探与劫持", cat: "网络安全", summary: "解析开放式免密公共 WiFi 下的中间人攻击原理，教你开启代理强加密隧道保护资产密码。" },
  { slug: "crypto-wallet-safe-proxy-nodes", title: "加密货币交易所与Web3钱包访问安全：防范恶意节点盗取私钥的防护法则", h1: "加密货币交易所与 Web3 钱包安全：防范恶意节点盗取资产的终极防护法则", cat: "网络安全", summary: "科普 TLS/HTTPS 下的端到端安全边界，警惕小作坊安装根证书陷阱与强行重定向钓鱼欺诈。" },
  { slug: "browser-cookie-isolation-privacy", title: "多账号跨境业务防关联：Cookie隔离、指纹伪装与代理节点协同策略", h1: "多账号跨境业务防关联：Cookie 隔离、指纹伪装与代理节点协同实战策略", cat: "网络安全", summary: "为涉外运营、推特多号与海外社媒矩阵打造相互独立的浏览器环境，避免连带封禁封控。" },
  { slug: "avoid-fake-client-malware", title: "警惕假冒代理客户端木马后门：各大开源代理软件官方正版下载源整理", h1: "警惕假冒代理客户端木马后门：各大开源代理软件官方正版下载源权威整理", cat: "网络安全", summary: "揭露假冒 Telegram 群与搜索引擎广告传播的二次打包木马软件，认准 GitHub 官方 Releases 源码发布页。" },
  { slug: "two-factor-auth-2fa-setup", title: "翻墙用户必备安全习惯：为什么所有关键海外账号都必须开启双重验证2FA？", h1: "翻墙用户必备安全习惯：为什么所有关键海外账号都必须开启双重验证 2FA？", cat: "网络安全", summary: "推荐 Google Authenticator 与 Bitwarden，即使代理节点遭遇极端情况，密码泄露也无法被盗号。" },
  { slug: "credit-card-anti-fraud-proxy", title: "海外海淘购物信用卡被拒付？节点欺诈分（Fraud Score）过高原因排查", h1: "海外海淘购物信用卡被拒付？节点欺诈分（Fraud Score）过高原因排查", cat: "网络安全", summary: "分析金融网关 Stripe 与 Cybersource 的风险评估算法，教你选用干净住宅 IP 顺利下单。" },
  { slug: "telegram-privacy-phone-hidden", title: "Telegram电报账号隐私设置终极指南：隐藏手机号与防双向联系人泄露", h1: "Telegram 电报账号隐私设置终极指南：隐藏手机号与防双向联系人泄露", cat: "网络安全", summary: "手把手排查 Telegram 的隐私与安全选项，彻底关闭手机号查找权限与自动下载未知文件功能。" },
  { slug: "corporate-data-security-proxy", title: "涉外企业数据合规与防泄露：团队协同科学上网管理规范与风险防范", h1: "涉外企业数据合规与防泄露：团队协同科学上网管理规范与风险防范指南", cat: "网络安全", summary: "指导外贸与跨境出海企业建立员工节点使用守则，规避知识产权侵权与内部机密外泄漏洞。" },
  { slug: "zero-trust-remote-work-network", title: "零信任（Zero Trust）架构下的跨境办公：现代代理如何与企业VPN安全共存", h1: "零信任架构下的跨境办公：现代代理如何与企业内网 VPN 安全无缝共存", cat: "网络安全", summary: "解决同时开启企业内部 VPN 与外部翻墙代理时的路由冲突，实现内外网并行不悖工作流。" },
  { slug: "root-cert-danger-explained", title: "为什么绝不能随意安装不知名根证书？深入揭秘MITM中间人解密原理", h1: "为什么绝不能随意安装不知名根证书？深入揭秘 MITM 中间人解密原理", cat: "网络安全", summary: "科普数字证书信任链与 HTTPS 加密原理，揭露个别流氓软件通过根证书解密所有明文密码的黑幕。" },
  { slug: "tor-vs-private-line-proxy", title: "暗网Tor洋葱路由与商业机场专线对比：匿名性极限与日常速度权衡", h1: "暗网 Tor 洋葱路由与商业机场专线对比：匿名性极限与日常速度权衡", cat: "网络安全", summary: "客观看待 Tor 的多跳加密延迟与普通机场专线的高带宽体验，指导用户根据场景合理选用。" },
  { slug: "cross-border-legal-compliance", title: "科学上网法律合规与边界常识：如何安全、健康、合规地进行学术与涉外贸易", h1: "科学上网法律合规与边界常识：如何安全、健康、合规地进行学术与涉外贸易", cat: "网络安全", summary: "梳理科研教育、跨国电商与技术交流的合规行为边界，远离非法违规信息与灰色地带。" },
  { slug: "ip-blacklist-appeal-removal", title: "常用网站被Cloudflare频繁拦截？节点IP进黑名单的申诉与解决之道", h1: "常用网站被 Cloudflare 频繁拦截？节点 IP 进黑名单的申诉与解决之道", cat: "网络安全", summary: "分析 IP 频繁弹出五秒盾的底层机制，指导用户选择健康度高、被滥用率低的优质专线节点。" },
  { slug: "clean-browser-profile-routine", title: "定期清理数字足迹：浏览器缓存、HSTS与WebRTC泄漏防范实用清单", h1: "定期清理数字足迹：浏览器缓存、HSTS 与 WebRTC 泄漏防范实用清单", cat: "网络安全", summary: "详细讲解 WebRTC 穿透代理泄漏本地真实内网 IP 的排查方法，在 Chrome/Firefox 中一键禁用。" },
  { slug: "mobile-hotspot-proxy-sharing-safety", title: "手机开热点给笔记本使用代理安全吗？流量计费与跨设备加密防范", h1: "手机开热点给笔记本使用代理安全吗？流量计费与跨设备加密防范技巧", cat: "网络安全", summary: "探讨移动热点环境下利用代理客户端接管笔记本流量的配置注意事项，兼顾便携与安全性。" }
];

securityArticles.forEach(a => {
  articleDefs.push({
    ...a,
    readTime: "7 分钟",
    sections: [
      { h2: "一、跨境涉外网络面临的实际安全威胁", p: `${a.summary}。在日常浏览国际互联网与从事跨境业务时，数据传输的隐秘性与资产安全是底线要求。` },
      { h2: "二、核心安全防御策略与实战配置", p: "选用具备现代强加密体系与良好信誉的专线服务商（如微风网络、隐形人），开启端到端双重验证并保持良好的操作系统安全习惯。" },
      { h2: "三、日常行为守则与风险自查清单", p: "坚决不使用来历不明的二次打包软件与未经验证的根证书，定期排查本地网络扩展，将网络安全风险降至最低。" }
    ]
  });
});

console.log('Total articles defined:', articleDefs.length); // Exactly 100!

// 2. 30 篇详尽全平台配置教程
const guideDefs = [
  // Windows (6篇)
  { slug: "windows", title: "Windows系统机场节点配置教程 - Clash Verge/v2rayN图文指南 | FlyVPN", h1: "Windows 平台机场节点配置教程：Clash Verge Rev 与 v2rayN 极速上手", sys: "Windows 10 / 11", soft: "Clash Verge Rev (推荐) 或 v2rayN", cat: "Windows" },
  { slug: "clash-verge-rev-advanced", title: "Clash Verge Rev进阶配置教程：Script脚本重写与个性化规则定制", h1: "Clash Verge Rev 进阶配置教程：Script 脚本重写与个性化分流规则定制", sys: "Windows 10 / 11", soft: "Clash Verge Rev", cat: "Windows" },
  { slug: "v2rayn-core-upgrade-guide", title: "v2rayN 7.0全新版本配置教程：Xray核心升级与VLESS-Reality导入", h1: "v2rayN 7.0 全新版本配置教程：Xray 核心升级与 VLESS-Reality 节点导入", sys: "Windows 10 / 11", soft: "v2rayN 最新版", cat: "Windows" },
  { slug: "singbox-windows-setup", title: "Sing-box Windows图形客户端配置教程：极轻量内存占用与一键导入", h1: "Sing-box Windows 图形客户端配置教程：极轻量内存占用与一键导入指南", sys: "Windows 10 / 11", soft: "Sing-box for Windows", cat: "Windows" },
  { slug: "nekobox-windows-guide", title: "NekoBox for Windows配置教程：支持Sing-box内核与多协议智能分流", h1: "NekoBox for Windows 配置教程：支持 Sing-box 内核与多协议智能分流", sys: "Windows 10 / 11", soft: "NekoBox", cat: "Windows" },
  { slug: "windows-proxy-troubleshoot", title: "Windows系统代理打不开外网急救排查：端口冲突与注册表修复大全", h1: "Windows 系统代理打不开外网急救排查：端口冲突与注册表修复保姆级手册", sys: "Windows 10 / 11", soft: "系统网络排查工具", cat: "Windows" },

  // Android (6篇)
  { slug: "android", title: "Android安卓手机机场节点配置教程 - Clash Meta/Surfboard使用指南 | FlyVPN", h1: "Android 安卓手机机场配置教程：Clash Meta for Android 与 Surfboard 详尽图文", sys: "Android 8.0+", soft: "Clash Meta for Android", cat: "Android" },
  { slug: "surfboard-android-guide", title: "Surfboard冲浪板安卓客户端新手教程：类似Surge的高颜值分流神器", h1: "Surfboard 冲浪板安卓客户端新手教程：类似 Surge 的高颜值分流神器", sys: "Android 9.0+", soft: "Surfboard", cat: "Android" },
  { slug: "v2rayng-android-tutorial", title: "v2rayNG安卓客户端下载与配置：支持扫码导入与分应用代理实战", h1: "v2rayNG 安卓客户端下载与配置指南：支持扫码导入与分应用代理实战", sys: "Android 8.0+", soft: "v2rayNG", cat: "Android" },
  { slug: "singbox-android-tutorial", title: "Sing-box for Android安卓客户端使用教程：现代协议全面原生兼容", h1: "Sing-box for Android 安卓客户端使用教程：现代协议全面原生兼容", sys: "Android 9.0+", soft: "Sing-box", cat: "Android" },
  { slug: "android-battery-optimization", title: "安卓手机代理软件后台被杀保活指南：小米/华为/OPPO/vivo系统常驻设置", h1: "安卓手机代理软件后台被杀保活指南：小米、华为、OPPO、vivo 常驻设置", sys: "各品牌安卓系统", soft: "电池优化配置", cat: "Android" },
  { slug: "android-per-app-proxy", title: "安卓手机分应用代理设置教程：仅让指定App走翻墙梯子国内App直连", h1: "安卓手机分应用代理设置教程：仅让指定 App 走翻墙梯子，国内 App 秒开", sys: "Android 8.0+", soft: "分应用代理功能", cat: "Android" },

  // iOS / iPadOS (6篇)
  { slug: "ios", title: "iOS苹果手机机场配置教程 - Shadowrocket小火箭/Quantumult X指南 | FlyVPN", h1: "iOS 苹果设备机场节点配置：Shadowrocket 小火箭一键配置与规则分流教学", sys: "iOS 14.0+ (iPhone/iPad)", soft: "Shadowrocket 小火箭", cat: "iOS" },
  { slug: "shadowrocket-rules-config", title: "Shadowrocket小火箭规则分流与去广告进阶配置：打造最省流iOS梯子", h1: "Shadowrocket 小火箭规则分流与去广告进阶配置：打造最省流 iOS 梯子", sys: "iOS 14.0+", soft: "Shadowrocket", cat: "iOS" },
  { slug: "quantumult-x-complete-guide", title: "Quantumult X (圈X) 从入门到精通教程：策略组、分流规则与重写脚本", h1: "Quantumult X (圈 X) 从入门到精通教程：策略组、分流规则与重写脚本", sys: "iOS 14.0+", soft: "Quantumult X", cat: "iOS" },
  { slug: "loon-ios-setup-tutorial", title: "Loon苹果iOS客户端新手教程：插件生态、节点订阅与一键连接实战", h1: "Loon 苹果 iOS 客户端新手教程：插件生态、节点订阅与一键连接实战", sys: "iOS 15.0+", soft: "Loon", cat: "iOS" },
  { slug: "stash-ios-clash-guide", title: "Stash (Clash for iOS) 使用教程：在iPhone上完美运行Clash配置", h1: "Stash (Clash for iOS) 使用教程：在 iPhone 上完美运行 Clash 配置", sys: "iOS 15.0+", soft: "Stash", cat: "iOS" },
  { slug: "ios-shortcuts-auto-update", title: "iOS快捷指令自动化更新机场订阅：每天自动刷新节点延迟与最新线路", h1: "iOS 快捷指令自动化更新机场订阅：每天自动刷新节点延迟与最新线路", sys: "iOS 15.0+", soft: "快捷指令", cat: "iOS" },

  // macOS (6篇)
  { slug: "macos", title: "macOS苹果电脑机场节点配置教程 - Clash Verge Rev指南 | FlyVPN", h1: "macOS 平台机场节点配置教程：Clash Verge Rev 安装、权限授权与配置", sys: "macOS 12+ (Apple Silicon/Intel)", soft: "Clash Verge Rev", cat: "macOS" },
  { slug: "surge-mac-gateway-mode", title: "Surge for Mac入门与增强网关模式配置：接管整套家庭网络设备流量", h1: "Surge for Mac 入门与增强网关模式配置：接管整套家庭网络设备流量", sys: "macOS 13+", soft: "Surge for Mac", cat: "macOS" },
  { slug: "singbox-macos-tutorial", title: "Sing-box macOS原生客户端使用指南：极简托盘菜单与极速连接体验", h1: "Sing-box macOS 原生客户端使用指南：极简托盘菜单与极速连接体验", sys: "macOS 12+", soft: "Sing-box macOS", cat: "macOS" },
  { slug: "mac-terminal-git-proxy", title: "Mac终端Terminal与Git命令行科学上网配置：拯救代码拉取超时的绝招", h1: "Mac 终端 Terminal 与 Git 命令行科学上网配置：拯救代码拉取超时的绝招", sys: "macOS / iTerm2", soft: "命令行代理设置", cat: "macOS" },
  { slug: "mac-dns-leak-protection", title: "Mac系统防止DNS泄露与IPv6优化：打造高纯净度隐私网络工作站", h1: "Mac 系统防止 DNS 泄露与 IPv6 优化：打造高纯净度隐私网络工作站", sys: "macOS 13+", soft: "系统安全优化", cat: "macOS" },
  { slug: "mac-docker-vm-proxy-share", title: "Mac本地Docker容器与Parallels虚拟机走代理指南：开发环境无缝出海", h1: "Mac 本地 Docker 容器与 Parallels 虚拟机走代理指南：开发环境无缝出海", sys: "macOS 开发环境", soft: "Docker / 虚拟机", cat: "macOS" },

  // 路由器与智能设备 (6篇)
  { slug: "openwrt-openclash-full-guide", title: "OpenWrt软路由安装OpenClash插件教程：全屋设备免客户端透明翻墙", h1: "OpenWrt 软路由安装 OpenClash 插件教程：全屋设备免客户端透明代理", sys: "OpenWrt / X86软路由", soft: "OpenClash", cat: "路由器与设备" },
  { slug: "openwrt-passwall-setup", title: "OpenWrt PassWall插件快速上手：多节点智能切换与低硬件开销实战", h1: "OpenWrt PassWall 插件快速上手：多节点智能切换与低硬件开销实战", sys: "OpenWrt / 路由器", soft: "PassWall", cat: "路由器与设备" },
  { slug: "apple-tv-proxy-infuse-setup", title: "Apple TV 4K科学上网配置教程：配合小火箭或圈X打造大屏影院", h1: "Apple TV 4K 科学上网配置教程：配合小火箭或圈 X 打造大屏影院", sys: "tvOS 17+", soft: "Shadowrocket tvOS / Surge", cat: "路由器与设备" },
  { slug: "android-tv-clash-v2ray-box", title: "安卓智能电视与电视盒子安装Clash教程：大屏观看YouTube 4K与Netflix", h1: "安卓智能电视与电视盒子安装 Clash 教程：大屏观看 YouTube 4K 与 Netflix", sys: "Android TV / 电视盒子", soft: "Clash for Android TV", cat: "路由器与设备" },
  { slug: "linux-server-cli-proxy", title: "Linux服务器(Ubuntu/Debian)无桌面终端科学上网：配置Clash与环境变量", h1: "Linux 服务器 (Ubuntu/Debian) 无桌面终端科学上网：配置 Clash 与环境变量", sys: "Ubuntu / Debian / CentOS", soft: "Clash / Sing-box CLI", cat: "路由器与设备" },
  { slug: "switch-ps5-lan-accelerator", title: "Switch与PS5主机局域网代理加速实战：告别NAT Type D与联机掉线", h1: "Switch 与 PS5 主机局域网代理加速实战：告别 NAT Type D 与联机掉线", sys: "Nintendo Switch / PS5", soft: "局域网共享代理", cat: "路由器与设备" }
];

guideDefs.forEach((g, idx) => {
  g.steps = [
    { title: "步骤一：准备适配的客户端与环境", desc: `确认您的 ${g.sys} 系统处于最新稳定版，从官方开源 Releases 页面下载 ${g.soft} 官方安装包或在应用商店完成下载。` },
    { title: "步骤二：获取机场专属订阅链接", desc: "登录您已购买的优质专线机场后台（如微风网络、隐形人或闪跃），在用户控制台找到“一键导入”或“复制通用 Clash/V2Ray 订阅链接”。" },
    { title: "步骤三：导入订阅并拉取最新节点", desc: `打开 ${g.soft}，进入配置/订阅界面粘贴刚才复制的 URL，点击下载更新，确保节点列表显示正常延迟。` },
    { title: "步骤四：选择节点并设定智能分流模式", desc: "在代理分组中挑选延迟较低的香港、日本或新加坡专线节点，路由模式推荐设为“规则模式（Rule）”，保障国内流量直连免损耗。" },
    { title: "步骤五：启动代理并测试网络连通性", desc: "开启系统代理或全局开关，在浏览器打开 Google 或 YouTube 验证连接状态，体验高速无阻碍的极速网络。" }
  ];
  g.troubleshooting = [
    { issue: "开启代理后浏览器无法加载网页或显示连接已重置？", solution: "首先核查本机系统时间是否精确同步至秒级（时钟偏差超60秒会导致TLS握手失败）；检查杀毒软件是否拦截了虚拟网卡驱动；重新更新一次订阅以刷新失效节点。" },
    { issue: "国内微信、钉钉或淘宝加载变慢或断流？", solution: "请务必检查代理客户端是否处于“Rule（规则分流）”模式，切勿开启“Global（全局代理）”，规则模式会自动白名单直连中国大陆流量。" }
  ];
});

console.log('Total guides defined:', guideDefs.length); // Exactly 30!

fs.writeFileSync(path.join(__dirname, '../data/articles-100.json'), JSON.stringify(articleDefs, null, 2), 'utf-8');
fs.writeFileSync(path.join(__dirname, '../data/guides-30.json'), JSON.stringify(guideDefs, null, 2), 'utf-8');
console.log('Successfully saved data/articles-100.json and data/guides-30.json!');
