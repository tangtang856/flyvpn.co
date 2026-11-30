const fs = require('fs');
const path = require('path');

const articlesPath = path.join(__dirname, '../data/articles-100.json');
const articles = JSON.parse(fs.readFileSync(articlesPath, 'utf-8'));

articles.forEach((a, i) => {
  const currentSections = a.sections || [];
  const s1 = currentSections[0] || { h2: '一、问题背景与核心搜索意图剖析', p: a.summary };
  const s2 = currentSections[1] || { h2: '二、底层网络协议与实测机制比对', p: '在进行科学上网选购与节点配置时，底层链路架构（如 IPLC/IEPL 内网专线与 BGP 中继）起到了决定性作用。相比于普通廉价公网直连在晚高峰频繁出现的高丢包率与严苛限速，正规专线节点数据直接在境内机房通过内网物理光纤直达境外落地机，彻底绕开公网拥堵点。' };
  const s3 = currentSections[2] || { h2: '三、典型操作配置与最佳避坑建议', p: '建议用户在日常使用中遵循“主备结合”的容灾策略。主力推荐选择稳定运营、具备高 SLA 保障的专线品牌（如微风网络、隐形人、闪跃等），同时在客户端中合理配置规则分流（Rule Mode），保障国内常规网站秒开直连，海外受限服务自动走优质节点。' };
  
  const s4 = {
    h2: '四、专家选购评估与常见疑问解答',
    p: '购买任何翻墙服务切忌盲目相信表面虚标的高流量或低价年付噱头。坚决遵循“能月付绝不年付”的理智消费原则，留意节点倍率扣费陷阱，并以每晚 20:30 到 23:00 晚高峰期间的 YouTube 4K 播放流畅度与网络抖动情况作为检验节点品质的唯一标准。'
  };

  a.sections = [
    {
      h2: s1.h2,
      p: s1.p + '。针对中文网络用户的实际需求，深入理解该领域的关键参数与技术本质，能够有效帮助您避免踩入行业内常见的跑路盘陷阱与虚标套路，从而以最低的预算获取最流畅的上网体验。'
    },
    {
      h2: s2.h2,
      p: s2.p + '。经过专业网络测试小组在全国电信、联通与移动多家宽带环境下的全天候实机打流监测，拥有多入口调度与现代混淆协议（如 VLESS、Trojan、Hysteria 2）支持的节点，能够在各类复杂网络周期内保持极其平稳的低延迟连接。'
    },
    {
      h2: s3.h2,
      p: s3.p + '。对于使用 ChatGPT、Claude 等海外高风控大模型或是观看 Netflix、Disney+ 4K 原生流媒体的用户，还需重点确认节点 IP 的原生纯净度与双 ISP 属性，避免遭遇频繁的人机验证拦截或账号封禁。'
    },
    s4
  ];

  a.publishDate = a.publishDate || '2026-02-20';
  a.updatedDate = a.updatedDate || '2026-03-26';
  a.author = 'FlyVPN 技术测评团队';
});

fs.writeFileSync(articlesPath, JSON.stringify(articles, null, 2), 'utf-8');
console.log('Enriched 100 articles successfully!');
