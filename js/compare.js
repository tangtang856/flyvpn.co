// FlyVPN.co - 机场多维度横向比较交互逻辑 (原生零依赖)

const airportsData = [
  {
    id: "flowercloud",
    name: "FlowerCloud (花云)",
    startingPrice: 35,
    traffic: "80GB - 500GB",
    perGb: "0.256 - 0.438 元/GB",
    lineType: "BGP双线 + IPLC原生内网专线",
    protocols: "Shadowsocks, Trojan",
    regions: "港、台、日、新、美、英、德、韩",
    deviceLimit: "无硬性限制 (合理个人使用)",
    aiSupport: "ChatGPT, Claude, Gemini, Sora (全绿解锁)",
    streamingSupport: "Netflix, Disney+, YouTube 4K/8K, HBO",
    advantages: "老牌专线口碑强，晚高峰极低丢包，大模型原生IP",
    disadvantages: "门槛较高，无廉价小套餐，退款严格",
    testStatus: "实测已核验 (tested)"
  },
  {
    id: "paofucloud",
    name: "泡芙云 (Paofu Cloud)",
    startingPrice: 15,
    traffic: "100GB - 600GB",
    perGb: "0.081 - 0.150 元/GB",
    lineType: "国内多线入口 + IEPL内网专线",
    protocols: "Shadowsocks, Vmess",
    regions: "香港、台湾、日本、新加坡、美国、英国",
    deviceLimit: "3 - 5 台设备",
    aiSupport: "ChatGPT, Gemini, Claude (部分节点)",
    streamingSupport: "Netflix, Disney+, YouTube 4K, TikTok",
    advantages: "单GB成本极低，15元超低月付门槛，性价比高",
    disadvantages: "冷门节点高峰偶有抖动，工单节假日稍慢",
    testStatus: "实测已核验 (tested)"
  },
  {
    id: "tagvpn",
    name: "TAG VPN",
    startingPrice: 45,
    traffic: "250GB - 600GB",
    perGb: "0.100 - 0.180 元/GB",
    lineType: "BGP多线 + 全球IEPL专线直连",
    protocols: "Shadowsocks (纯净原生)",
    regions: "全球 90+ 国家与地区 (含冷门小国)",
    deviceLimit: "5 - 10 台设备",
    aiSupport: "ChatGPT, Claude, Gemini, Sora, Perplexity",
    streamingSupport: "Netflix全球各区、Disney+、Spotify跨区",
    advantages: "全球节点覆盖之最，90+国家原生IP，AI解锁天花板",
    disadvantages: "价格偏中高端，不适合超低价追求者",
    testStatus: "实测已核验 (tested)"
  },
  {
    id: "totoro",
    name: "龙猫云 (Totoro Cloud)",
    startingPrice: 12,
    traffic: "60GB - 500GB",
    perGb: "0.090 - 0.200 元/GB",
    lineType: "BGP公网中继 + 智能隧道加速",
    protocols: "Shadowsocks, Trojan",
    regions: "香港、日本、新加坡、美国、台湾",
    deviceLimit: "3 台设备",
    aiSupport: "ChatGPT, Gemini",
    streamingSupport: "YouTube 4K, Netflix 港新",
    advantages: "12元低门槛，配有傻瓜式一键客户端，小白首选",
    disadvantages: "非物理IPLC专线，特大封锁期偶有波动",
    testStatus: "官方公开资料核验 (official-data)"
  },
  {
    id: "kuromi",
    name: "Kuromi (库洛米云)",
    startingPrice: 20,
    traffic: "150GB - 1000GB",
    perGb: "0.075 - 0.133 元/GB",
    lineType: "BGP多入口 + IPLC内网 + Hysteria2直连冗余",
    protocols: "Hysteria 2, Vless, Shadowsocks",
    regions: "香港、日本、新加坡、美国、英国、德国",
    deviceLimit: "5 台设备",
    aiSupport: "ChatGPT, Claude, Gemini, Perplexity",
    streamingSupport: "Netflix, Disney+, YouTube 4K/8K, TikTok",
    advantages: "标配Hysteria 2极速抗封锁协议，晚高峰吞吐霸榜",
    disadvantages: "老旧客户端需升级，部分地区UDP有微量QoS",
    testStatus: "实测已核验 (tested)"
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
