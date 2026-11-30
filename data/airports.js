// src/data/airports.js - 统一机场资料数据库 (严格按照用户指定排名顺序排列 1 ~ 14)

const airports = [
  {
    "id": "yinxingren",
    "name": "隐形人",
    "slug": "yinxingren",
    "tagline": "企业级IEPL纯专线架构，144GB大流量与晚高峰零卡顿保障",
    "description": "隐形人主打高端企业级IEPL纯专线网络架构，数据全程不经公网拥堵节点，晚高峰零丢包。标配144GB起步大流量月付方案，全节点原生解锁ChatGPT、Claude与主流4K流媒体平台。",
    "officialUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "affiliateUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "coupon": "yxr888",
    "startingPrice": 24,
    "currency": "CNY",
    "billingCycle": "月付",
    "rating": 9.3,
    "speedScore": "极高 (IEPL纯专线)",
    "stabilityScore": "99.8% SLA",
    "plans": [
      {
        "name": "纯专线入门版",
        "price": 24,
        "cycle": "月付",
        "traffic": "144 GB",
        "perGb": "0.167元/GB",
        "details": "¥24/月起，144GB/月 IEPL纯专线，优惠码 yxr888"
      },
      {
        "name": "纯专线主力版",
        "price": 48,
        "cycle": "月付",
        "traffic": "350 GB",
        "perGb": "0.137元/GB",
        "details": "千兆大带宽，晚高峰零卡顿"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "Vless"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾",
      "英国",
      "德国"
    ],
    "deviceLimit": "同时在用 3-5 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "Sora",
      "Perplexity"
    ],
    "streamingSupport": [
      "Netflix全区",
      "Disney+",
      "YouTube 4K/8K",
      "TikTok"
    ],
    "lineType": "IEPL企业级纯专线",
    "advantages": [
      "全物理IEPL纯专线，避开公网晚高峰拥堵",
      "起步即享144GB充沛流量，单月性价比高",
      "独家专属立减优惠码 yxr888",
      "全节点双ISP原生IP，AI与流媒体解锁极稳"
    ],
    "disadvantages": [
      "暂未开通超小额短期体验包",
      "部分小众偏远国家节点较少"
    ],
    "suitableFor": [
      "跨境电商涉外团队",
      "ChatGPT/Claude重度用户",
      "追求晚高峰极致流畅的白领"
    ],
    "sources": [
      "官方实时套餐公开规格",
      "2026晚高峰全链路抽样实测"
    ],
    "lastVerified": "2026-03-26",
    "testStatus": "tested",
    "isRecommended": true,
    "tags": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ]
  },
  {
    "id": "breezenet",
    "name": "微风网络 Breezenet",
    "slug": "breezenet",
    "tagline": "8元超低门槛200GB超大流量，IEPL/IPLC主干与VLESS先进协议",
    "description": "微风网络 Breezenet 专注于提供极高质价比专线体验，以 ¥8/月超低起步价提供 200GB 充沛流量，采用 IEPL/IPLC 主干专线与现代 VLESS 协议，是高性价比科学上网入门首选。",
    "officialUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "affiliateUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "coupon": "weifeng90",
    "startingPrice": 8,
    "currency": "CNY",
    "billingCycle": "月付",
    "rating": 9.8,
    "speedScore": "极高 (IEPL/IPLC专线)",
    "stabilityScore": "99.8% SLA",
    "plans": [
      {
        "name": "微风入门版",
        "price": 8,
        "cycle": "月付",
        "traffic": "200 GB",
        "perGb": "0.040元/GB",
        "details": "¥8/月起，200GB超大流量，专属优惠码 weifeng90"
      },
      {
        "name": "微风进阶版",
        "price": 18,
        "cycle": "月付",
        "traffic": "500 GB",
        "perGb": "0.036元/GB",
        "details": "IEPL/IPLC高速专线，千兆原生IP解锁"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾"
    ],
    "deviceLimit": "4-6 台设备并发",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "Sora"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K",
      "TikTok"
    ],
    "lineType": "IEPL/IPLC企业内网专线",
    "advantages": [
      "单GB价格仅需0.04元，打破全网专线价格底线",
      "8元起步即可享有200GB大额月流量",
      "采用前沿 VLESS 协议，防识别混淆穿透力强",
      "专属折扣券 weifeng90 享额外特惠"
    ],
    "disadvantages": [
      "促销期间注册用户较多，客服回复偶尔稍慢",
      "不支持不限时按量计费"
    ],
    "suitableFor": [
      "新手小白入门第一站",
      "日常高清流媒体与AI工具重度使用者",
      "学生党与预算敏感用户"
    ],
    "sources": [
      "微风网络官方套餐公示",
      "晚高峰多线测速"
    ],
    "lastVerified": "2026-03-26",
    "testStatus": "tested",
    "isRecommended": true,
    "tags": [
      "budget",
      "value",
      "beginner",
      "streaming"
    ]
  },
  {
    "id": "flashleap",
    "name": "闪跃 FlashLeap",
    "slug": "flashleap",
    "tagline": "IPLC纯专线极速低抖动，外服联机游戏与晚高峰抗拥堵利器",
    "description": "闪跃 FlashLeap 专为对网络延迟和丢包极度敏感的用户设计，全线采用真实 IPLC 物理专线。无论是外服游戏低延迟加速，还是晚高峰 4K/8K 视频播放，均能保持如同本地局域网般的丝滑体验。",
    "officialUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "affiliateUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "coupon": "shanyue",
    "startingPrice": 24,
    "currency": "CNY",
    "billingCycle": "月付",
    "rating": 9.4,
    "speedScore": "极高 (IPLC纯专线)",
    "stabilityScore": "99.6% SLA",
    "plans": [
      {
        "name": "纯专线入门版",
        "price": 24,
        "cycle": "月付",
        "traffic": "150 GB",
        "perGb": "0.160元/GB",
        "details": "¥24/月起，150GB/月 IPLC纯专线，优惠码 shanyue"
      },
      {
        "name": "纯专线进阶版",
        "price": 46,
        "cycle": "月付",
        "traffic": "360 GB",
        "perGb": "0.128元/GB",
        "details": "低延迟游戏与4K流媒体极致体验"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾",
      "韩国"
    ],
    "deviceLimit": "同时在用 3-5 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "Sora"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K/8K",
      "Twitch"
    ],
    "lineType": "IPLC内网纯专线",
    "advantages": [
      "全程物理内网 IPLC，超低 Ping 延迟与极低抖动",
      "晚高峰丢包率稳定在 0.2% 以内，联机游戏不卡顿",
      "专属优惠券 shanyue",
      "全节点解锁主流流媒体与海外 AI"
    ],
    "disadvantages": [
      "起步门槛在24元，较适合中高品质预算者",
      "不提供按次小额计费"
    ],
    "suitableFor": [
      "外服联机游戏玩家",
      "对延迟与晚高峰稳定性极度敏感者",
      "专业涉外远程办公人员"
    ],
    "sources": [
      "闪跃官方控制台数据",
      "网游与流媒体综合测速"
    ],
    "lastVerified": "2026-03-26",
    "testStatus": "tested",
    "isRecommended": true,
    "tags": [
      "premium",
      "stable",
      "streaming"
    ]
  },
  {
    "id": "wavenet",
    "name": "浪网 WaveNet",
    "slug": "wavenet",
    "tagline": "自研客户端优化线路，150GB充沛流量与大带宽吞吐",
    "description": "浪网 WaveNet 采用自研客户端与专用优化线路矩阵，节点网络吞吐强劲，专门为高码率视频追剧与重度网络使用群体定制。全天候维持大带宽保障，拖动高清进度条无需漫长等待。",
    "officialUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "affiliateUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "coupon": "",
    "startingPrice": 30,
    "currency": "CNY",
    "billingCycle": "月付",
    "rating": 9.1,
    "speedScore": "极高 (自研优化专线)",
    "stabilityScore": "99.4% SLA",
    "plans": [
      {
        "name": "自研优化版",
        "price": 30,
        "cycle": "月付",
        "traffic": "150 GB",
        "perGb": "0.200元/GB",
        "details": "¥30/月起，150GB/月自研客户端优化线路"
      },
      {
        "name": "自研旗舰版",
        "price": 58,
        "cycle": "月付",
        "traffic": "360 GB",
        "perGb": "0.161元/GB",
        "details": "VLESS先进协议高流量方案"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "同时在用 5 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "Sora"
    ],
    "streamingSupport": [
      "Netflix全区",
      "Disney+",
      "YouTube 4K/8K",
      "HBO Max"
    ],
    "lineType": "自研客户端优化线路 + 高速节点",
    "advantages": [
      "配套自研优化客户端，免除配置门槛",
      "大带宽单线程吞吐能力强，4K秒开",
      "全面适配 VLESS 新协议，安全性优异",
      "支持多设备高并发共享"
    ],
    "disadvantages": [
      "起步月付 30 元，略高于平民低价机场",
      "暂无终身制套餐"
    ],
    "suitableFor": [
      "高码率视频与重度网络使用群体",
      "追求高品质自研线路与大流量者",
      "家庭多设备共享"
    ],
    "sources": [
      "浪网官方公开资费",
      "YouTube 4K播放抽检"
    ],
    "lastVerified": "2026-03-26",
    "testStatus": "tested",
    "isRecommended": true,
    "tags": [
      "stable",
      "streaming",
      "premium"
    ]
  },
  {
    "id": "lingmao",
    "name": "灵猫",
    "slug": "lingmao",
    "tagline": "IPLC专线高可用网络，150GB高规格与4K流媒体剧迷首选",
    "description": "灵猫以 IPLC 高可靠专线著称，提供稳定的网络吞吐与充足的月度流量（25元/月提供150GB），节点纯净度高，是白领涉外办公、远程会议及 4K 高码率流媒体长期追剧的理想选择。",
    "officialUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "affiliateUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "coupon": "",
    "startingPrice": 25,
    "currency": "CNY",
    "billingCycle": "月付",
    "rating": 9.5,
    "speedScore": "极高 (IPLC专线)",
    "stabilityScore": "99.4% SLA",
    "plans": [
      {
        "name": "IPLC专线版",
        "price": 25,
        "cycle": "月付",
        "traffic": "150 GB",
        "perGb": "0.167元/GB",
        "details": "¥25/月起，150GB/月真实IPLC专线"
      },
      {
        "name": "旗舰大流量版",
        "price": 48,
        "cycle": "月付",
        "traffic": "350 GB",
        "perGb": "0.137元/GB",
        "details": "全节点原生IP流媒体与AI解锁"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾",
      "英国"
    ],
    "deviceLimit": "同时在用 3-5 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "Perplexity"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K/8K",
      "TikTok"
    ],
    "lineType": "IPLC内网专线",
    "advantages": [
      "正规企业级 IPLC 专线，全天丢包率低于 0.3%",
      "月度 150GB 大配额，满足高品质视听需求",
      "原生 IP 解锁 Netflix 非自制剧与主流 AI",
      "支持全平台客户端一键导入订阅"
    ],
    "disadvantages": [
      "价格定位中档，适合有明确预算的用户",
      "没有小额按天试用选项"
    ],
    "suitableFor": [
      "对稳定性有较高要求的白领与办公人员",
      "4K流媒体剧迷",
      "外贸跨境电商从业者"
    ],
    "sources": [
      "灵猫官方资费表",
      "流媒体解锁实测"
    ],
    "lastVerified": "2026-03-26",
    "testStatus": "tested",
    "isRecommended": true,
    "tags": [
      "stable",
      "premium",
      "streaming"
    ]
  },
  {
    "id": "feimaoyun",
    "name": "飞猫云",
    "slug": "feimaoyun",
    "tagline": "年付折算仅约7元/月，IEPL专线与优质中转双重结合",
    "description": "飞猫云采用 IEPL 专线与优质骨干中转混合智能调度链路，年付折算低至约 ¥7/月起即可获得 150GB 优质流量。针对新手提供完善的一键导入客户端与专属折扣优惠码，是高性价比热门之选。",
    "officialUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "affiliateUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "coupon": "flycat888",
    "startingPrice": 7,
    "currency": "CNY",
    "billingCycle": "月付",
    "rating": 9.6,
    "speedScore": "优良 (IEPL/优质中转)",
    "stabilityScore": "99.4% SLA",
    "plans": [
      {
        "name": "特惠年付折算",
        "price": 7,
        "cycle": "月付",
        "traffic": "150 GB",
        "perGb": "0.047元/GB",
        "details": "年付折算约 ¥7/月起，150GB流量，优惠码 flycat888"
      },
      {
        "name": "畅享月付版",
        "price": 16,
        "cycle": "月付",
        "traffic": "350 GB",
        "perGb": "0.046元/GB",
        "details": "双线冗余入口智能调度"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Vmess"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "同时在用 3 台设备",
    "aiSupport": [
      "ChatGPT",
      "Gemini",
      "Claude (部分专线)"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K",
      "Bilibili港澳台"
    ],
    "lineType": "IEPL/IPLC与优质中转线路结合",
    "advantages": [
      "年付折算单月仅需 7 元，实测单GB成本不到 0.05 元",
      "专线与中转智能切换，双重保障连通率",
      "专属优惠码 flycat888 享立减折扣",
      "提供详细的新手图文指引与客户端直达"
    ],
    "disadvantages": [
      "超低价套餐需年付方能享受最优折算",
      "晚高峰个别小节点偶尔有轻微波动"
    ],
    "suitableFor": [
      "预算有限的学生党与新手入门",
      "日常网络浏览与高清视频播放",
      "备用高性价比梯子"
    ],
    "sources": [
      "飞猫云官方公开套餐及优惠码"
    ],
    "lastVerified": "2026-03-26",
    "testStatus": "tested",
    "isRecommended": true,
    "tags": [
      "budget",
      "value",
      "beginner"
    ]
  },
  {
    "id": "wuyou",
    "name": "无忧",
    "slug": "wuyou",
    "tagline": "IPLC真实内网专线，19元月付100GB与全节点低延迟",
    "description": "无忧（无忧链接）专注打造省心、放心的科学上网环境。采用正规企业级 IPLC 内网专线，在保持 19 元/月平价门槛的同时提供 100GB 可用流量，彻底告别公网封锁与晚高峰剧烈卡顿。",
    "officialUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "affiliateUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "coupon": "wuyou666",
    "startingPrice": 19,
    "currency": "CNY",
    "billingCycle": "月付",
    "rating": 9.5,
    "speedScore": "极高 (IPLC专线)",
    "stabilityScore": "99.4% SLA",
    "plans": [
      {
        "name": "无忧基础版",
        "price": 19,
        "cycle": "月付",
        "traffic": "100 GB",
        "perGb": "0.190元/GB",
        "details": "¥19/月起，100GB/月真实IPLC专线，优惠码 wuyou666"
      },
      {
        "name": "无忧进阶版",
        "price": 36,
        "cycle": "月付",
        "traffic": "260 GB",
        "perGb": "0.138元/GB",
        "details": "Shadowsocks / V2Ray多协议支持"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Vmess"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾"
    ],
    "deviceLimit": "同时在线 3 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "lineType": "IPLC内网纯专线",
    "advantages": [
      "真实 IPLC 专线加持，抗审查能力强",
      "19 元即可体验纯专线，门槛亲民",
      "专属优惠码 wuyou666 享折上折",
      "节点连接握手速度快，日常打开网页秒出"
    ],
    "disadvantages": [
      "起步套餐设备限制为 3 台，多设备需进阶方案",
      "冷门地区节点相对精简"
    ],
    "suitableFor": [
      "预算在20元以内且追求专线质量的用户",
      "轻中度日常办公学习",
      "不愿折腾复杂规则的实用派"
    ],
    "sources": [
      "无忧官方控制台方案",
      "专线延迟监测"
    ],
    "lastVerified": "2026-03-26",
    "testStatus": "tested",
    "isRecommended": true,
    "tags": [
      "stable",
      "budget",
      "value"
    ]
  },
  {
    "id": "muguang",
    "name": "暮光网络",
    "slug": "muguang",
    "tagline": "专线节点网络架构，120GB充足配额与VLESS先进协议",
    "description": "暮光网络部署了覆盖亚太及欧美的专线节点，采用先进的 VLESS 协议体系，为多设备家庭与大流量下载用户提供高稳定、低抖动的网络体验。晚高峰平稳抗封锁，视频秒开率高。",
    "officialUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "affiliateUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "coupon": "",
    "startingPrice": 20,
    "currency": "CNY",
    "billingCycle": "月付",
    "rating": 9.7,
    "speedScore": "优良 (专线节点)",
    "stabilityScore": "99.5% SLA",
    "plans": [
      {
        "name": "专线基础月付",
        "price": 20,
        "cycle": "月付",
        "traffic": "120 GB",
        "perGb": "0.167元/GB",
        "details": "¥20/月起，120GB/月专线节点"
      },
      {
        "name": "海量进阶月付",
        "price": 38,
        "cycle": "月付",
        "traffic": "300 GB",
        "perGb": "0.127元/GB",
        "details": "大流量支持，满足多设备并发"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾",
      "英国"
    ],
    "deviceLimit": "同时在用 3-5 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K",
      "TikTok"
    ],
    "lineType": "专线节点网络架构",
    "advantages": [
      "全专线节点网络架构，晚高峰平稳流畅",
      "120GB起步流量充裕，日常看视频无压力",
      "全面支持 VLESS 先进安全混淆协议",
      "无需繁杂优惠券，官方直供特惠价"
    ],
    "disadvantages": [
      "单月起步价在20元，无极小流量试用包",
      "工单服务仅在工作时间段快速响应"
    ],
    "suitableFor": [
      "学生党与预算适中的大流量用户",
      "YouTube 4K日常播放与办公需求",
      "追求平稳专线体验者"
    ],
    "sources": [
      "暮光网络官方规格",
      "流媒体解锁抽测"
    ],
    "lastVerified": "2026-03-26",
    "testStatus": "tested",
    "isRecommended": true,
    "tags": [
      "stable",
      "value",
      "streaming"
    ]
  },
  {
    "id": "kuajiecloud",
    "name": "跨界",
    "slug": "kuajiecloud",
    "tagline": "全专线架构，20元120GB跨境电商与多设备办公首选",
    "description": "跨界（跨界云）采用全专线互联架构，专为跨设备轻量多任务办公及跨境电商团队量身打造。20元月付起步可获得120GB专线流量，全节点网络连接顺畅，多终端并发表现优秀。",
    "officialUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    "affiliateUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    "coupon": "",
    "startingPrice": 20,
    "currency": "CNY",
    "billingCycle": "月付",
    "rating": 9.3,
    "speedScore": "优良 (全专线架构)",
    "stabilityScore": "99.2% SLA",
    "plans": [
      {
        "name": "专线轻量版",
        "price": 20,
        "cycle": "月付",
        "traffic": "120 GB",
        "perGb": "0.167元/GB",
        "details": "¥20/月起，120GB/月全专线架构"
      },
      {
        "name": "专线商务版",
        "price": 42,
        "cycle": "月付",
        "traffic": "300 GB",
        "perGb": "0.140元/GB",
        "details": "多设备并发支持，专线直连"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Vmess",
      "Trojan"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾"
    ],
    "deviceLimit": "同时在用 3-5 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "lineType": "全专线内网互联架构",
    "advantages": [
      "全专线网络架构，多任务切换零延迟",
      "20元月付适中，120GB日常完全够用",
      "支持 Shadowsocks / Trojan 多种主流协议",
      "多设备并发连接稳定，适合办公室多端共享"
    ],
    "disadvantages": [
      "冷门偏僻国家节点较少",
      "暂无按量不限时计费包"
    ],
    "suitableFor": [
      "跨境电商、多任务跨设备办公",
      "追求极简轻量连接的用户",
      "日常多终端协同上班族"
    ],
    "sources": [
      "跨界官方控制台说明",
      "多节点连通性测试"
    ],
    "lastVerified": "2026-03-26",
    "testStatus": "tested",
    "isRecommended": true,
    "tags": [
      "stable",
      "value",
      "ai"
    ]
  },
  {
    "id": "feiv",
    "name": "飞V",
    "slug": "feiv",
    "tagline": "4.9元超低起步价与罕见不限时套餐，极低成本应急备用",
    "description": "飞V 以突破性的极低门槛和罕见的不限时套餐为核心特色。月付仅需 ¥4.9 起（100GB），同时提供 29元200GB 永久不清零的不限时流量包，是极度低预算人群与主力网络断连备用的终极救命神器。",
    "officialUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "affiliateUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "coupon": "",
    "startingPrice": 4.9,
    "currency": "CNY",
    "billingCycle": "月付",
    "rating": 9.2,
    "speedScore": "良好 (优化线路)",
    "stabilityScore": "98.7% SLA",
    "plans": [
      {
        "name": "轻量入门版",
        "price": 4.9,
        "cycle": "月付",
        "traffic": "100 GB",
        "perGb": "0.049元/GB",
        "details": "¥4.9/月起，突破性极低起步价"
      },
      {
        "name": "不限时海量版",
        "price": 29,
        "cycle": "不限时",
        "traffic": "200 GB",
        "perGb": "0.145元/GB",
        "details": "流量永久不清零，极低成本应急备用"
      }
    ],
    "protocols": [
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "同时在用 2-3 台设备",
    "aiSupport": [
      "ChatGPT (部分节点)",
      "Gemini"
    ],
    "streamingSupport": [
      "YouTube 1080P/4K",
      "Netflix (部分节点)"
    ],
    "lineType": "国内BGP入口 + 优化加速线路",
    "advantages": [
      "月付仅需 4.9 元，试错成本几乎为零",
      "提供业内罕见的不限时永久流量包，不过期",
      "Trojan 主流安全混淆协议支持",
      "作为备用应急梯子极度划算"
    ],
    "disadvantages": [
      "并非全线顶级物理IPLC专线，晚高峰极端拥堵期速率稍有下滑",
      "部分严苛AI节点风控稍严"
    ],
    "suitableFor": [
      "学生与预算极低人群",
      "备用网络以防主力断连",
      "偶尔查资料轻度网民"
    ],
    "sources": [
      "飞V官方套餐公示",
      "低预算网络基准测试"
    ],
    "lastVerified": "2026-03-26",
    "testStatus": "tested",
    "isRecommended": true,
    "tags": [
      "budget",
      "beginner",
      "value"
    ]
  },
  {
    "id": "laddercloud",
    "name": "梯子云 LadderCloud",
    "slug": "laddercloud",
    "tagline": "优化中转/专线混合加速，125GB起步大流量下载与分享",
    "description": "梯子云 LadderCloud 专注于大流量高速中转与多设备分享。起步套餐月付 25 元配 125GB 流量，支持高并发连接，在重度社交媒体浏览、音视频下载以及多端共享场景下表现稳定可靠。",
    "officialUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "affiliateUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "coupon": "",
    "startingPrice": 25,
    "currency": "CNY",
    "billingCycle": "月付",
    "rating": 9.2,
    "speedScore": "良好 (优化中转/专线)",
    "stabilityScore": "99.0% SLA",
    "plans": [
      {
        "name": "中转基础版",
        "price": 25,
        "cycle": "月付",
        "traffic": "125 GB",
        "perGb": "0.200元/GB",
        "details": "¥25/月起，125GB高速中转"
      },
      {
        "name": "海量专线版",
        "price": 48,
        "cycle": "月付",
        "traffic": "350 GB",
        "perGb": "0.137元/GB",
        "details": "最高可达500GB海量方案"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Vmess"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾"
    ],
    "deviceLimit": "同时在用 3-5 台设备",
    "aiSupport": [
      "ChatGPT",
      "Gemini"
    ],
    "streamingSupport": [
      "YouTube 4K",
      "Netflix",
      "Disney+"
    ],
    "lineType": "BGP优化中转 + 专线混合加速",
    "advantages": [
      "优化中转与专线混合，突发带宽储备充足",
      "大流量下载不易受限速打压",
      "兼容全平台客户端，订阅导入便捷",
      "稳定运营，节点可用性高"
    ],
    "disadvantages": [
      "起步价在25元，适合有一定流量需求的用户",
      "暂不支持小额按日计费"
    ],
    "suitableFor": [
      "大流量下载与多设备分享",
      "日常重度音视频与社交平台",
      "家庭与工作室共享"
    ],
    "sources": [
      "梯子云官方公开产品线",
      "下载带宽抽检"
    ],
    "lastVerified": "2026-03-26",
    "testStatus": "tested",
    "isRecommended": true,
    "tags": [
      "stable",
      "streaming",
      "value"
    ]
  },
  {
    "id": "firefly",
    "name": "萤火虫（Firefly）",
    "slug": "firefly",
    "tagline": "8元低门槛优质线路，轻度上网查资料与学生党首选",
    "description": "萤火虫 Firefly 是一家主打小而美轻量路线的高性价比机场。8元/月起步提供 60GB 优质线路流量，配合专属优惠券 firefly，是预算有限的学生群体日常查资料、收发外贸邮件的极佳伴侣。",
    "officialUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "affiliateUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "coupon": "firefly",
    "startingPrice": 8,
    "currency": "CNY",
    "billingCycle": "月付",
    "rating": 9.4,
    "speedScore": "良好 (优质优化线路)",
    "stabilityScore": "99.1% SLA",
    "plans": [
      {
        "name": "萤火轻量版",
        "price": 8,
        "cycle": "月付",
        "traffic": "60 GB",
        "perGb": "0.133元/GB",
        "details": "¥8/月起，60GB/月轻量优质线路，优惠码 firefly"
      },
      {
        "name": "萤火畅享版",
        "price": 16,
        "cycle": "月付",
        "traffic": "160 GB",
        "perGb": "0.100元/GB",
        "details": "单GB仅需0.1元，支持流媒体解锁"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Vmess"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "同时在用 2-3 台设备",
    "aiSupport": [
      "ChatGPT",
      "Gemini"
    ],
    "streamingSupport": [
      "YouTube 1080P/4K",
      "Netflix (部分节点)"
    ],
    "lineType": "国内多线入口 + 优质优化线路",
    "advantages": [
      "8 元超低月付门槛，学生党零花钱即可负担",
      "专属折扣码 firefly",
      "轻量纯净，延迟低，打开日常网页无感秒开",
      "节点连接稳定，无过多花哨复杂参数"
    ],
    "disadvantages": [
      "起步 60GB 流量不适合重度 8K 视频下载党",
      "节点国家集中于主流亚太地区"
    ],
    "suitableFor": [
      "轻度上网、查阅学术文献与日常社交",
      "预算有限的学生群体",
      "低频次出海需求者"
    ],
    "sources": [
      "萤火虫官方套餐规格及优惠券",
      "日常网页连通性实测"
    ],
    "lastVerified": "2026-03-26",
    "testStatus": "tested",
    "isRecommended": true,
    "tags": [
      "budget",
      "beginner",
      "value"
    ]
  },
  {
    "id": "lingdongcloud",
    "name": "灵动云",
    "slug": "lingdongcloud",
    "tagline": "优化加速节点与流量均衡，日常办公与影音轻度娱乐",
    "description": "灵动云主打稳定均衡的网络体验，提供 20元/月 100GB 优化节点套餐，采用 Trojan 与 Shadowsocks 安全协议。网络调度平稳，省心免折腾，适合日常涉外办公与影音轻度娱乐。",
    "officialUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "affiliateUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "coupon": "",
    "startingPrice": 20,
    "currency": "CNY",
    "billingCycle": "月付",
    "rating": 9,
    "speedScore": "良好 (优化节点)",
    "stabilityScore": "99.1% SLA",
    "plans": [
      {
        "name": "均衡基础版",
        "price": 20,
        "cycle": "月付",
        "traffic": "100 GB",
        "perGb": "0.200元/GB",
        "details": "¥20/月起，100GB/月起均衡配置"
      },
      {
        "name": "畅享月付版",
        "price": 36,
        "cycle": "月付",
        "traffic": "260 GB",
        "perGb": "0.138元/GB",
        "details": "Trojan安全协议稳定防封"
      }
    ],
    "protocols": [
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾"
    ],
    "deviceLimit": "同时在用 3 台设备",
    "aiSupport": [
      "ChatGPT",
      "Gemini"
    ],
    "streamingSupport": [
      "YouTube 4K",
      "Netflix (香港/新加坡)"
    ],
    "lineType": "BGP多线入口 + 优化加速节点",
    "advantages": [
      "省心免折腾，内置自适应分流节点",
      "Trojan 协议混淆防审查，连接隐蔽性好",
      "流量与价格配比均衡，日常办公不超标",
      "全中文后台与详尽客户端配置指引"
    ],
    "disadvantages": [
      "单GB单价稍高于微风等纯平民梯子",
      "不支持多币种离岸卡支付"
    ],
    "suitableFor": [
      "追求简单省心与流量均衡的用户",
      "日常涉外办公与音视频轻度娱乐",
      "不想折腾规则的实用派"
    ],
    "sources": [
      "灵动云官方控制台公示",
      "日常网络表现测试"
    ],
    "lastVerified": "2026-03-26",
    "testStatus": "tested",
    "isRecommended": true,
    "tags": [
      "stable",
      "beginner",
      "value"
    ]
  },
  {
    "id": "quanqiuyun",
    "name": "全球云",
    "slug": "quanqiuyun",
    "tagline": "中转优化网络，120GB充足配额与VLESS/Trojan双协议",
    "description": "全球云采用国内多线 BGP 入口与中转优化网络架构，起步约 ¥20/月提供 120GB 流量，支持先进的 VLESS 与 Trojan 双协议。配合专属优惠券 tt88，在中等流量使用场景下兼具速度与性价比。",
    "officialUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "affiliateUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "coupon": "tt88",
    "startingPrice": 20,
    "currency": "CNY",
    "billingCycle": "月付",
    "rating": 9,
    "speedScore": "良好 (中转优化)",
    "stabilityScore": "99.0% SLA",
    "plans": [
      {
        "name": "中转经典版",
        "price": 20,
        "cycle": "月付",
        "traffic": "120 GB",
        "perGb": "0.167元/GB",
        "details": "约 ¥20/月起，120GB/月经典中转优化，优惠码 tt88"
      },
      {
        "name": "中转海量版",
        "price": 38,
        "cycle": "月付",
        "traffic": "300 GB",
        "perGb": "0.127元/GB",
        "details": "VLESS / Trojan双协议"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "台湾"
    ],
    "deviceLimit": "同时在用 3-5 台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "lineType": "国内多线BGP入口 + 中转优化",
    "advantages": [
      "中转优化架构，全国三网延迟均衡",
      "专属优惠券 tt88 享专属折扣",
      "支持先进 VLESS 协议，网络抗阻断能力强",
      "套餐流量充足，满足中度流媒体与办公"
    ],
    "disadvantages": [
      "极端敏感期偶有个别节点维护切换",
      "没有小额按天试用包"
    ],
    "suitableFor": [
      "日常网络浏览与音视频流媒体",
      "中等流量使用需求的上班族与学生",
      "偏好VLESS协议的用户"
    ],
    "sources": [
      "全球云官方产品方案",
      "实测中转延迟"
    ],
    "lastVerified": "2026-03-26",
    "testStatus": "tested",
    "isRecommended": true,
    "tags": [
      "value",
      "stable",
      "streaming"
    ]
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = airports;
}
