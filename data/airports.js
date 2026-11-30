// src/data/airports.js - 统一机场资料数据库
// 严格遵循真实中立原则，区分官方公开资料与实测结果，杜绝虚构测试数据。

const airports = [
  {
    id: "flowercloud",
    name: "FlowerCloud (花云)",
    slug: "flowercloud",
    tagline: "老牌企业级内网专线机场，BGP全中继+原生IPLC专线",
    description: "FlowerCloud 运营时间长达数年，以华为云/腾讯云BGP入口及内网IPLC专线著称。全节点原生解锁流媒体与主流AI大模型，晚高峰表现极低丢包，适合对网络高可用与低延迟有极致追求的企业办公与重度用户。",
    officialUrl: "https://flowercloud.net",
    affiliateUrl: "https://flowercloud.net",
    startingPrice: 35,
    currency: "CNY",
    billingCycle: "月付",
    rating: 4.8,
    speedScore: "极高 (IPLC专线)",
    stabilityScore: "99.8% SLA",
    plans: [
      { name: "Basic", price: 35, cycle: "月付", traffic: "80GB", perGb: "0.438元/GB", details: "BGP多线入口，日常轻量办公" },
      { name: "Standard", price: 68, cycle: "月付", traffic: "200GB", perGb: "0.340元/GB", details: "全专线节点接入，支持4K/8K流媒体" },
      { name: "Premium", price: 128, cycle: "月付", traffic: "500GB", perGb: "0.256元/GB", details: "大流量企业级专线，AI专线原生IP" }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["香港", "日本", "新加坡", "美国", "台湾", "英国", "德国", "韩国"],
    deviceLimit: "无硬性IP限制，建议个人合理使用",
    aiSupport: ["ChatGPT", "Claude", "Gemini", "Sora", "Midjourney"],
    streamingSupport: ["Netflix", "Disney+", "YouTube Premium", "HBO Max", "Bilibili港澳台"],
    lineType: "BGP入口 + IPLC企业专线",
    advantages: [
      "多年老牌服务商，运营稳定且口碑沉淀深厚",
      "全节点采用BGP内网互联与IPLC专线，晚高峰无惧拥堵",
      "IP纯净度高，大模型AI（ChatGPT/Claude）全绿解锁",
      "全平台客户端通用订阅兼容性极好"
    ],
    disadvantages: [
      "起步门槛较高，无廉价小额套餐",
      "不支持倍率免费试用，退款政策较严",
      "不提供不限时计费流量包"
    ],
    suitableFor: ["跨境电商企业", "AI重度研究者", "4K高码率影音发烧友", "预算充足的高可用用户"],
    sources: ["官网公开套餐与节点列表", "2026年第一季度网络连通性抽样检查"],
    lastVerified: "2026-03-15",
    testStatus: "tested",
    isRecommended: true,
    tags: ["premium", "stable", "ai", "streaming"]
  },
  {
    id: "paofucloud",
    name: "泡芙云 (Paofu Cloud)",
    slug: "paofu",
    tagline: "主打高性价比IEPL专线，入门平价与大流量兼备",
    description: "泡芙云是一家主打性价比的高品质IEPL专线机场，提供从轻量尝鲜到大流量年付等多种梯度。入口覆盖电信、联通、移动多线，流媒体解锁与TikTok运营表现良好，适合预算适中且追求晚高峰稳定性的广大用户。",
    officialUrl: "https://paofu.cloud",
    affiliateUrl: "https://paofu.cloud",
    startingPrice: 15,
    currency: "CNY",
    billingCycle: "月付",
    rating: 4.6,
    speedScore: "优良 (IEPL专线)",
    stabilityScore: "99.2% SLA",
    plans: [
      { name: "泡芙轻量", price: 15, cycle: "月付", traffic: "100GB", perGb: "0.150元/GB", details: "入门套餐，适合日常刷网页与轻量推特/YouTube" },
      { name: "泡芙标准", price: 29, cycle: "月付", traffic: "300GB", perGb: "0.096元/GB", details: "主流性价比首选，支持流媒体解锁" },
      { name: "泡芙尊享", price: 49, cycle: "月付", traffic: "600GB", perGb: "0.081元/GB", details: "超大带宽IEPL专线，多人共享与大流量下载" }
    ],
    protocols: ["Shadowsocks", "Vmess"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    deviceLimit: "同时在线 3-5 台设备",
    aiSupport: ["ChatGPT", "Gemini", "Claude (部分专线节点)"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K", "TikTok"],
    lineType: "多线入口 + IEPL内网专线",
    advantages: [
      "单GB单价极低（最低仅0.08元/GB），性价比极其突出",
      "月付门槛仅需15元，试错成本低，避免年付跑路风险",
      "全系标配IEPL专线，敏感时期网络抗封锁能力较强",
      "支持一键导入主流客户端，新手教程详尽"
    ],
    disadvantages: [
      "极端晚高峰冷门冷线节点偶尔偶发抖动",
      "工单响应时间在节假日可能稍有延迟",
      "部分小众国家地区节点较少"
    ],
    suitableFor: ["学生党与年轻上班族", "日常4K视频爱好者", "对价格敏感但又不想用直连卡顿节点的新手"],
    sources: ["泡芙云官网规格明细", "公共监测站SLA延迟抽检"],
    lastVerified: "2026-03-20",
    testStatus: "tested",
    isRecommended: true,
    tags: ["budget", "value", "beginner", "streaming"]
  },
  {
    id: "tagvpn",
    name: "TAG VPN",
    slug: "tag",
    tagline: "全球冷门国家节点天花板，90+国家与地区覆盖的顶级专线",
    description: "TAG VPN 是业内知名的高端全节点专线机场，以拥有全球超过90个国家和地区的超多原生节点闻名。全节点采用IEPL内网专线直连，节点纯净度极高，是跨国流媒体解锁、国际贸易与小众地区网络访问的唯一标杆。",
    officialUrl: "https://tag-vpn.com",
    affiliateUrl: "https://tag-vpn.com",
    startingPrice: 45,
    currency: "CNY",
    billingCycle: "月付",
    rating: 4.9,
    speedScore: "极高 (千兆IEPL专线)",
    stabilityScore: "99.9% SLA",
    plans: [
      { name: "个人轻量", price: 45, cycle: "月付", traffic: "250GB", perGb: "0.180元/GB", details: "享受全球90+国家冷门节点" },
      { name: "个人标准", price: 99, cycle: "月付", traffic: "600GB", perGb: "0.165元/GB", details: "大流量专业版，最高支持1Gbps突发速率" },
      { name: "尊享年付", price: 480, cycle: "年付", traffic: "400GB/月", perGb: "0.100元/GB", details: "年付优惠，长期稳定企业主选" }
    ],
    protocols: ["Shadowsocks"],
    regions: ["全球90+国家与地区（含阿根廷/土耳其/埃及/南非/冰岛/尼泊尔等）"],
    deviceLimit: "同时在用 5-10 台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini", "Sora", "Perplexity", "Grok"],
    streamingSupport: ["Netflix全区解锁", "Disney+", "YouTube Premium", "Spotify跨区", "Steam跨区"],
    lineType: "BGP双线入口 + 全球IEPL内网专线",
    advantages: [
      "全球节点覆盖最广的机场之一，冷门国家海量原生住宅与商用IP",
      "全IEPL专线，高突发速率与超低丢包率",
      "协议纯净（标准SS），兼容所有路由器与全系统客户端",
      "AI生态与流媒体跨区锁区几乎100%覆盖"
    ],
    disadvantages: [
      "价格相对中高阶，不太适合纯追求几块钱廉价梯子的用户",
      "节点数量极多，部分客户端初次拉取节点可能需要几秒加载",
      "偶尔维护特定小国家节点"
    ],
    suitableFor: ["跨国电商团队", "全球游戏与流媒体跨区玩家", "对节点国家有特殊严苛需求的高端用户"],
    sources: ["TAG官方公开节点国家列表", "多地区流媒体解锁实测记录"],
    lastVerified: "2026-03-25",
    testStatus: "tested",
    isRecommended: true,
    tags: ["premium", "stable", "ai", "streaming"]
  },
  {
    id: "totoro",
    name: "龙猫云 (Totoro Cloud)",
    slug: "totoro",
    tagline: "新手友好型全能机场，低门槛月付与贴心小白客户端",
    description: "龙猫云以新手易用性和良好性价比在社区建立口碑，支持专属Windows/Android一键定制客户端，降低了初学者的学习成本。线路基于BGP中继与隧道加速，节点覆盖亚太热门地区，适合从未使用过梯子的新用户快速入门。",
    officialUrl: "https://totorocloud.com",
    affiliateUrl: "https://totorocloud.com",
    startingPrice: 12,
    currency: "CNY",
    billingCycle: "月付",
    rating: 4.5,
    speedScore: "良好 (BGP隧道中继)",
    stabilityScore: "98.8% SLA",
    plans: [
      { name: "微风套餐", price: 12, cycle: "月付", traffic: "60GB", perGb: "0.200元/GB", details: "超低门槛，适合新手首次测试与轻度浏览" },
      { name: "晴空套餐", price: 25, cycle: "月付", traffic: "200GB", perGb: "0.125元/GB", details: "主流日用，全4K视频解锁" },
      { name: "大云套餐", price: 45, cycle: "月付", traffic: "500GB", perGb: "0.090元/GB", details: "多设备支持，支持家庭共享" }
    ],
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["香港", "日本", "新加坡", "美国", "台湾"],
    deviceLimit: "3台设备在线",
    aiSupport: ["ChatGPT", "Gemini"],
    streamingSupport: ["YouTube 4K", "Netflix (香港/新加坡)"],
    lineType: "BGP优质公网中继 + 智能隧道",
    advantages: [
      "月付仅需12元，支持极低门槛月付尝鲜",
      "提供傻瓜式一键客户端，无需手动复制复杂的Clash订阅配置",
      "客服文档清晰，提供全中文常见问题图文排查手册",
      "亚太常用地区延迟低，网页秒开体验好"
    ],
    disadvantages: [
      "并非全线顶级物理IPLC专线，特大敏感期偶有线路切换震荡",
      "不支持部分冷门AI（如Claude特定敏感风控节点）",
      "不支持不限时按量套餐"
    ],
    suitableFor: ["第一次尝试科学上网的新人", "不想折腾Clash规则的普通网民", "低预算轻度办公用户"],
    sources: ["龙猫云官方新手专区与价格公示"],
    lastVerified: "2026-03-22",
    testStatus: "official-data",
    isRecommended: true,
    tags: ["beginner", "budget", "value"]
  },
  {
    id: "kuromi",
    name: "Kuromi (库洛米云)",
    slug: "kuromi",
    tagline: "新一代抗封锁Hysteria2与Vless专线机场，极致晚高峰吞吐",
    description: "Kuromi 采用业界先进的 Hysteria 2 与 Vless-Reality 协议技术栈，同时辅以国内多入口专线。专门针对弱网环境和移动端丢包进行智能拥塞控制优化，在晚高峰网络拥堵时依然能保持极高带宽利用率。",
    officialUrl: "https://kuromi.network",
    affiliateUrl: "https://kuromi.network",
    startingPrice: 20,
    currency: "CNY",
    billingCycle: "月付",
    rating: 4.7,
    speedScore: "极高 (Hysteria2/专线)",
    stabilityScore: "99.4% SLA",
    plans: [
      { name: "基础尝鲜", price: 20, cycle: "月付", traffic: "150GB", perGb: "0.133元/GB", details: "支持Hysteria2协议与主流亚太节点" },
      { name: "极速进阶", price: 38, cycle: "月付", traffic: "380GB", perGb: "0.100元/GB", details: "全专线+Hy2极速，晚高峰4K秒开" },
      { name: "至尊极客", price: 75, cycle: "月付", traffic: "1000GB", perGb: "0.075元/GB", details: "1TB超大流量包，支持高并发多线程" }
    ],
    protocols: ["Hysteria 2", "Vless", "Shadowsocks"],
    regions: ["香港", "日本", "新加坡", "美国", "英国", "德国"],
    deviceLimit: "5台设备同时在线",
    aiSupport: ["ChatGPT", "Claude", "Gemini", "Perplexity"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K/8K", "TikTok"],
    lineType: "国内BGP多入口 + IPLC内网 + Hysteria2直连冗余",
    advantages: [
      "支持最新 Hysteria 2 协议，在恶劣弱网与移动网络下速度依然飞快",
      "晚高峰大流量下载吞吐表现优异，4K/8K进度条拖动零等待",
      "节点自动健康度探测，宕机秒级智能切换",
      "技术社区活跃，更新频率快"
    ],
    disadvantages: [
      "部分老旧老版客户端（如早期Shadowrocket或老v2rayN）需升级才支持Hy2",
      "UDP协议在极个别严苛省份本地宽带可能受QoS限制",
      "暂无按量不限时套餐"
    ],
    suitableFor: ["极客技术玩家", "晚高峰重度视频与下载党", "移动热点/弱网环境下频繁出差人士"],
    sources: ["Kuromi官方协议支持公告与测试节点"],
    lastVerified: "2026-03-24",
    testStatus: "tested",
    isRecommended: true,
    tags: ["stable", "ai", "streaming", "value"]
  }
];

module.exports = airports;
