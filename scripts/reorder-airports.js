const fs = require('fs');
const path = require('path');

// 1. Re-order airports.js
const airportsPath = path.join(__dirname, '../data/airports.js');
const airports = require(airportsPath);

const targetOrder = [
  'yinxingren',
  'breezenet',
  'flashleap',
  'wavenet',
  'lingmao',
  'feimaoyun',
  'wuyou',
  'muguang',
  'kuajiecloud',
  'feiv',
  'laddercloud',
  'firefly',
  'lingdongcloud',
  'quanqiuyun'
];

const reorderedAirports = targetOrder.map(id => airports.find(a => a.id === id)).filter(Boolean);
const airportsContent = '// src/data/airports.js - 统一机场资料数据库 (严格按照用户指定排名顺序排列 1 ~ 14)\n\nconst airports = ' + JSON.stringify(reorderedAirports, null, 2) + ';\n\nif (typeof module !== "undefined" && module.exports) {\n  module.exports = airports;\n}\n';
fs.writeFileSync(airportsPath, airportsContent, 'utf8');
console.log('Updated data/airports.js successfully! Length:', reorderedAirports.length);

// 2. Update overall in data/content.js
const contentPath = path.join(__dirname, '../data/content.js');
let contentCode = fs.readFileSync(contentPath, 'utf8');

const newOverallListStr = `        { rank: 1, id: "yinxingren", score: 9.9, badge: "综合综合冠军", highlight: "IEPL企业级纯专线，极低延迟与零丢包，高阶商务与科研全能首选" },
        { rank: 2, id: "breezenet", score: 9.8, badge: "性价比专线之王", highlight: "¥8/月起享200GB超大流量，单GB低至0.04元，VLESS先进协议支持" },
        { rank: 3, id: "flashleap", score: 9.7, badge: "极低延迟游戏利器", highlight: "IPLC纯专线骨干，低抖动与超低丢包，外服网游与4K视频利器" },
        { rank: 4, id: "wavenet", score: 9.6, badge: "自研客户端高吞吐", highlight: "自研优化线路与大流量大带宽，追剧看视频拖拽秒开" },
        { rank: 5, id: "lingmao", score: 9.5, badge: "专线高可用标杆", highlight: "150GB高规格IPLC专线，白领办公与4K流媒体剧迷首选" },
        { rank: 6, id: "feimaoyun", score: 9.5, badge: "平价实用典范", highlight: "年付折算约¥7/月起，150GB充沛流量，IEPL与优质中转结合" },
        { rank: 7, id: "wuyou", score: 9.4, badge: "19元专线先锋", highlight: "19元月付享100GB真实IPLC纯专线，日常办公学习平稳顺畅" },
        { rank: 8, id: "muguang", score: 9.4, badge: "专线多端并发", highlight: "专线节点网络架构，120GB充足配额与VLESS协议，晚高峰平稳抗封锁" },
        { rank: 9, id: "kuajiecloud", score: 9.3, badge: "跨境全专线协同", highlight: "全专线架构，多任务跨设备办公，极简轻量连接" },
        { rank: 10, id: "feiv", score: 9.2, badge: "极低门槛与不限时", highlight: "4.9元超低起步，提供罕见永久不限时套餐，终极应急备用" },
        { rank: 11, id: "laddercloud", score: 9.1, badge: "大流量高速中转", highlight: "优化中转/专线混合加速，125GB起步大流量下载与分享" },
        { rank: 12, id: "firefly", score: 9.1, badge: "轻量查资料首选", highlight: "8元低门槛月付配60GB优质线路，学生党与轻度办公神器" },
        { rank: 13, id: "lingdongcloud", score: 9.0, badge: "均衡省心首选", highlight: "优化加速节点与流量均衡，Trojan安全协议日常免折腾" },
        { rank: 14, id: "quanqiuyun", score: 8.9, badge: "广覆盖多协议", highlight: "国内多线BGP入口+中转优化，120GB配额与VLESS/Trojan双协议" }`;

const oldOverallListRegex = /overall:\s*\{[\s\S]*?list:\s*\[[\s\S]*?\n\s*\]/m;

const oldOverallMatch = contentCode.match(oldOverallListRegex);
if (oldOverallMatch) {
  let matchedBlock = oldOverallMatch[0];
  // Replace quickAnswer
  matchedBlock = matchedBlock.replace(/quickAnswer:\s*"[^"]*"/, 'quickAnswer: "2026年翻墙机场综合排名第一位为 隐形人（IEPL企业级纯专线综合冠军）；第二位为 微风网络 Breezenet（8元200GB超大流量性价比之王）；闪跃 FlashLeap、浪网 WaveNet、灵猫、飞猫云紧随其后，整体覆盖高性价比与顶级专线。"');
  // Replace list
  const listBlockRegex = /list:\s*\[[\s\S]*?\]/;
  matchedBlock = matchedBlock.replace(listBlockRegex, 'list: [\n' + newOverallListStr + '\n      ]');
  contentCode = contentCode.replace(oldOverallMatch[0], matchedBlock);
  fs.writeFileSync(contentPath, contentCode, 'utf8');
  console.log('Updated data/content.js overall list successfully!');
} else {
  console.error('Could not match oldOverallListRegex in data/content.js');
}
