// FlyVPN.co - 14家机场多维度横向比较交互逻辑 (原生零依赖，提取自 jiediantuijian.shop 实测)

const airportsData = [
  {
    id: "yinxingren",
    name: "隐形人",
    startingPrice: 24,
    traffic: "144 GB - 350 GB",
    perGb: "0.137 - 0.167 元/GB",
    lineType: "IEPL企业级纯专线",
    protocols: "Shadowsocks, Trojan, Vless",
    regions: "香港、日本、新加坡、美国、台湾、英国、德国",
    deviceLimit: "3 - 5 台设备",
    aiSupport: "ChatGPT, Claude, Gemini, Sora (全绿)",
    streamingSupport: "Netflix全区, Disney+, YouTube 4K/8K, TikTok",
    advantages: "全物理IEPL纯专线，晚高峰零卡顿，独家优惠码 yxr888",
    disadvantages: "无极小额短期体验包",
    testStatus: "实测已核验 (tested)",
    affUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD"
  },
  {
    id: "breezenet",
    name: "微风网络 Breezenet",
    startingPrice: 8,
    traffic: "200 GB - 500 GB",
    perGb: "0.036 - 0.040 元/GB",
    lineType: "IEPL/IPLC企业内网专线",
    protocols: "VLESS, Shadowsocks, Trojan",
    regions: "香港、日本、新加坡、美国、台湾",
    deviceLimit: "4 - 6 台设备",
    aiSupport: "ChatGPT, Claude, Gemini, Sora",
    streamingSupport: "Netflix, Disney+, YouTube 4K, TikTok",
    advantages: "单GB仅需0.04元，8元配200GB超大流量，专属优惠码 weifeng90",
    disadvantages: "暂无永久不限时包",
    testStatus: "实测已核验 (tested)",
    affUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC"
  },
  {
    id: "flashleap",
    name: "闪跃 FlashLeap",
    startingPrice: 24,
    traffic: "150 GB - 360 GB",
    perGb: "0.128 - 0.160 元/GB",
    lineType: "IPLC内网纯专线",
    protocols: "Shadowsocks, Trojan",
    regions: "香港、日本、新加坡、美国、台湾、韩国",
    deviceLimit: "3 - 5 台设备",
    aiSupport: "ChatGPT, Claude, Gemini, Sora",
    streamingSupport: "Netflix, Disney+, YouTube 4K/8K, Twitch",
    advantages: "全程物理IPLC专线，低延迟低抖动，优惠码 shanyue",
    disadvantages: "起步价24元，较适合中高需求者",
    testStatus: "实测已核验 (tested)",
    affUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3"
  },
  {
    id: "wavenet",
    name: "浪网 WaveNet",
    startingPrice: 30,
    traffic: "150 GB - 360 GB",
    perGb: "0.161 - 0.200 元/GB",
    lineType: "自研客户端优化线路 + 高速节点",
    protocols: "VLESS, Shadowsocks, Trojan",
    regions: "香港、日本、新加坡、美国、英国、德国",
    deviceLimit: "5 台设备",
    aiSupport: "ChatGPT, Claude, Gemini, Sora",
    streamingSupport: "Netflix全区, Disney+, YouTube 4K/8K, HBO",
    advantages: "配套自研客户端，大带宽吞吐极高，4K秒开",
    disadvantages: "起步30元略高",
    testStatus: "实测已核验 (tested)",
    affUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy"
  },
  {
    id: "feimaoyun",
    name: "飞猫云",
    startingPrice: 7,
    traffic: "150 GB - 350 GB",
    perGb: "0.046 - 0.047 元/GB",
    lineType: "IEPL/IPLC与优质中转线路结合",
    protocols: "Shadowsocks, Vmess",
    regions: "香港、台湾、日本、新加坡、美国",
    deviceLimit: "3 台设备",
    aiSupport: "ChatGPT, Gemini, Claude (部分节点)",
    streamingSupport: "Netflix, Disney+, YouTube 4K",
    advantages: "年付折算仅约7元/月，150GB流量，专属券 flycat888",
    disadvantages: "需年付方享最优折算",
    testStatus: "实测已核验 (tested)",
    affUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx"
  },
  {
    id: "muguang",
    name: "暮光网络",
    startingPrice: 20,
    traffic: "120 GB - 300 GB",
    perGb: "0.127 - 0.167 元/GB",
    lineType: "专线节点网络架构",
    protocols: "VLESS, Shadowsocks, Trojan",
    regions: "香港、日本、新加坡、美国、台湾、英国",
    deviceLimit: "3 - 5 台设备",
    aiSupport: "ChatGPT, Claude, Gemini",
    streamingSupport: "Netflix, Disney+, YouTube 4K, TikTok",
    advantages: "全专线节点架构，120GB充足配额，全面适配VLESS",
    disadvantages: "工单工作时间回复",
    testStatus: "实测已核验 (tested)",
    affUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT"
  },
  {
    id: "wuyou",
    name: "无忧",
    startingPrice: 19,
    traffic: "100 GB - 260 GB",
    perGb: "0.138 - 0.190 元/GB",
    lineType: "IPLC内网纯专线",
    protocols: "Shadowsocks, Vmess",
    regions: "香港、日本、新加坡、美国、台湾",
    deviceLimit: "3 台设备",
    aiSupport: "ChatGPT, Claude, Gemini",
    streamingSupport: "Netflix, Disney+, YouTube 4K",
    advantages: "19元价位少有的正规IPLC专线，优惠码 wuyou666",
    disadvantages: "基础版并发限3台设备",
    testStatus: "实测已核验 (tested)",
    affUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J"
  },
  {
    id: "lingmao",
    name: "灵猫",
    startingPrice: 25,
    traffic: "150 GB - 350 GB",
    perGb: "0.137 - 0.167 元/GB",
    lineType: "IPLC内网专线",
    protocols: "Shadowsocks, Trojan",
    regions: "香港、日本、新加坡、美国、台湾、英国",
    deviceLimit: "3 - 5 台设备",
    aiSupport: "ChatGPT, Claude, Gemini, Perplexity",
    streamingSupport: "Netflix, Disney+, YouTube 4K/8K, TikTok",
    advantages: "150GB高规格IPLC专线，原生IP解锁流媒体与AI",
    disadvantages: "价格定位中档",
    testStatus: "实测已核验 (tested)",
    affUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG"
  },
  {
    id: "kuajiecloud",
    name: "跨界",
    startingPrice: 20,
    traffic: "120 GB - 300 GB",
    perGb: "0.140 - 0.167 元/GB",
    lineType: "全专线内网互联架构",
    protocols: "Shadowsocks, Vmess, Trojan",
    regions: "香港、日本、新加坡、美国、台湾",
    deviceLimit: "3 - 5 台设备",
    aiSupport: "ChatGPT, Claude, Gemini",
    streamingSupport: "Netflix, Disney+, YouTube 4K",
    advantages: "全专线互联，多任务跨设备办公，极简轻量连接",
    disadvantages: "冷门小国节点较少",
    testStatus: "实测已核验 (tested)",
    affUrl: "https://vip02.kuajieaff.com/#/?code=CpJKZicY"
  },
  {
    id: "feiv",
    name: "飞V",
    startingPrice: 4.9,
    traffic: "100 GB - 200 GB",
    perGb: "0.049 - 0.145 元/GB",
    lineType: "国内BGP入口 + 优化加速线路",
    protocols: "Trojan, Shadowsocks",
    regions: "香港、日本、新加坡、美国",
    deviceLimit: "2 - 3 台设备",
    aiSupport: "ChatGPT (部分节点), Gemini",
    streamingSupport: "YouTube 1080P/4K, Netflix",
    advantages: "4.9元超低门槛，更提供永久不限时包，备用神梯",
    disadvantages: "非物理IPLC专线",
    testStatus: "实测已核验 (tested)",
    affUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe"
  },
  {
    id: "laddercloud",
    name: "梯子云 LadderCloud",
    startingPrice: 25,
    traffic: "125 GB - 350 GB",
    perGb: "0.137 - 0.200 元/GB",
    lineType: "BGP优化中转 + 专线混合加速",
    protocols: "Shadowsocks, Vmess",
    regions: "香港、日本、新加坡、美国、台湾",
    deviceLimit: "3 - 5 台设备",
    aiSupport: "ChatGPT, Gemini",
    streamingSupport: "YouTube 4K, Netflix, Disney+",
    advantages: "大流量高速中转，多设备下载与社交分享平稳",
    disadvantages: "起步价25元",
    testStatus: "实测已核验 (tested)",
    affUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq"
  },
  {
    id: "firefly",
    name: "萤火虫（Firefly）",
    startingPrice: 8,
    traffic: "60 GB - 160 GB",
    perGb: "0.100 - 0.133 元/GB",
    lineType: "国内多线入口 + 优质优化线路",
    protocols: "Shadowsocks, Vmess",
    regions: "香港、日本、新加坡、美国",
    deviceLimit: "2 - 3 台设备",
    aiSupport: "ChatGPT, Gemini",
    streamingSupport: "YouTube 1080P/4K, Netflix",
    advantages: "8元低门槛月付，专属折扣券 firefly，轻量查资料首选",
    disadvantages: "起步流量为60GB",
    testStatus: "实测已核验 (tested)",
    affUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC"
  },
  {
    id: "lingdongcloud",
    name: "灵动云",
    startingPrice: 20,
    traffic: "100 GB - 260 GB",
    perGb: "0.138 - 0.200 元/GB",
    lineType: "BGP多线入口 + 优化加速节点",
    protocols: "Trojan, Shadowsocks",
    regions: "香港、日本、新加坡、美国、台湾",
    deviceLimit: "3 台设备",
    aiSupport: "ChatGPT, Gemini",
    streamingSupport: "YouTube 4K, Netflix",
    advantages: "节点调度平稳，省心免折腾，Trojan安全加密",
    disadvantages: "单GB单价稍高于微风",
    testStatus: "实测已核验 (tested)",
    affUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr"
  },
  {
    id: "quanqiuyun",
    name: "全球云",
    startingPrice: 20,
    traffic: "120 GB - 300 GB",
    perGb: "0.127 - 0.167 元/GB",
    lineType: "国内多线BGP入口 + 中转优化",
    protocols: "VLESS, Trojan, Shadowsocks",
    regions: "香港、日本、新加坡、美国、台湾",
    deviceLimit: "3 - 5 台设备",
    aiSupport: "ChatGPT, Claude, Gemini",
    streamingSupport: "Netflix, Disney+, YouTube 4K",
    advantages: "中转优化架构，全国三网低延迟，优惠券 tt88",
    disadvantages: "无按天小额计费",
    testStatus: "实测已核验 (tested)",
    affUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo"
  }
];

function renderComparison() {
  const select1 = document.getElementById('airport-select-1');
  const select2 = document.getElementById('airport-select-2');
  const select3 = document.getElementById('airport-select-3');

  if (!select1 || !select2) return;

  const ids = [select1.value, select2.value, select3 ? select3.value : 'none'].filter(id => id && id !== 'none');
  const selectedAirports = ids.map(id => airportsData.find(a => a.id === id)).filter(Boolean);

  const container = document.getElementById('compare-result-matrix');
  if (!container) return;

  if (selectedAirports.length < 2) {
    container.innerHTML = '<p class="text-muted" style="text-align: center; padding: 2rem;">请至少选择两个机场进行对比。</p>';
    return;
  }

  let tableHtml = `
    <div class="table-responsive">
      <table class="data-table">
        <thead>
          <tr>
            <th style="width: 140px;">比较维度</th>
            ${selectedAirports.map(a => `<th style="min-width: 200px;"><strong>${a.name}</strong></th>`).join('')}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>核验状态</strong></td>
            ${selectedAirports.map(a => `<td><span class="card-badge ${a.testStatus.includes('tested') ? 'tested' : 'official'}">${a.testStatus}</span></td>`).join('')}
          </tr>
          <tr>
            <td><strong>起步价格</strong></td>
            ${selectedAirports.map(a => `<td style="color: var(--danger); font-weight: 700; font-size: 1.1rem;">¥ ${a.startingPrice} 起 / 月</td>`).join('')}
          </tr>
          <tr>
            <td><strong>套餐流量</strong></td>
            ${selectedAirports.map(a => `<td>${a.traffic}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>单GB价格</strong></td>
            ${selectedAirports.map(a => `<td style="color: var(--primary); font-weight: 600;">${a.perGb}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>线路类型</strong></td>
            ${selectedAirports.map(a => `<td>${a.lineType}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>代理协议</strong></td>
            ${selectedAirports.map(a => `<td>${a.protocols}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>覆盖地区</strong></td>
            ${selectedAirports.map(a => `<td>${a.regions}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>设备限制</strong></td>
            ${selectedAirports.map(a => `<td>${a.deviceLimit}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>AI模型支持</strong></td>
            ${selectedAirports.map(a => `<td>${a.aiSupport}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>流媒体解锁</strong></td>
            ${selectedAirports.map(a => `<td>${a.streamingSupport}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>核心优势</strong></td>
            ${selectedAirports.map(a => `<td style="color: var(--success);">${a.advantages}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>注意事项/缺点</strong></td>
            ${selectedAirports.map(a => `<td style="color: #b45309;">${a.disadvantages}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>官方直达</strong></td>
            ${selectedAirports.map(a => `<td><a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary" style="display: inline-block; padding: 6px 12px; font-size: 0.85rem;">直达官网 →</a></td>`).join('')}
          </tr>
        </tbody>
      </table>
    </div>
  `;

  container.innerHTML = tableHtml;
}

document.addEventListener('DOMContentLoaded', () => {
  const selects = ['airport-select-1', 'airport-select-2', 'airport-select-3'];
  selects.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('change', renderComparison);
    }
  });
  renderComparison();
});
