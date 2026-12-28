function getDay6() {
  return {
    key: "Day6\n1/21 四",
    date: "2027-01-21",
    fullTitle: "Day 6(四): 河原町 & 大阪",
    caption: "1/21 (四)｜京都 → 大阪 ",
    html: `
      <div class="subheader">1️⃣ 退房 + 寄行李</div>
      <ul>
        <li><strong>09:00</strong> 退房</li>
        <li><a href="https://transit.yahoo.co.jp/search/result?from=京都&to=四条(京都市営)" target="_blank" rel="noopener noreferrer">⏲️京都站→四条</a></li>
        <li>麥當勞旁往地下鐵→ 2號月台(国際会館)→ 四条</li>
      </ul>
      ${btn("🚃 地下鐵", "34.98474362109178, 135.76018679052422", "walking")}
      <hr>

      <div class="subheader">2️⃣ 寶可夢中心 </div>
      <ul>
        <li>SUINA室町 2F(四条#26)</li>
      </ul>
      ${btn("📍 SUINA室町", "35.003523277790606, 135.75844735896658", "transit")}
      <hr>
      
      <div class="subheader">3️⃣ 早午餐 </div>
      <ul>
        <li>大丸3F(四条#3):水果千層(10am)、HARBS義大利麵(11am)</li>
        <li>勝田炸豬排(11:30 四条#6)</li>
      </ul>
      <div class="cols">
        <div class="col">${btn("📍 大丸HARBS", "35.00375199630685, 135.76197590667567", "walking")}</div>
        <div class="col">${btn("📍 勝田炸豬排", "35.0012868094139, 135.75945203006776", "walking")}</div>
      </div>
      <hr>

      <div class="subheader">4️⃣ 三宅一生、藍瓶咖啡</div>
      <ul>
        <li>三宅一生 → 藍瓶(HUMAN MADE)</li>
      </ul>
      <div class="cols">
        <div class="col">${btn("📍 ISSEY MIYAKE KYOTO", "35.00798544803317, 135.76398716632036", "walking")}</div>
        <div class="col">${btn("📍 藍瓶咖啡", "35.00845770698572, 135.7664698173423", "walking")}</div>
      </div>
      <hr>

      <div class="subheader">5️⃣ UQ旗艦 / GU </div>
      <ul>
      </ul>
      ${btn("📍 UQ / GU", "35.00771979298431, 135.76891052802597", "walking")}
      <hr>

      <div class="subheader">6️⃣ 高島屋 </div>
      <ul>
        <li>7F 免稅櫃台領95折卡</li>
        <li>7F:任天堂、B1:抹茶粉(丸久、一保堂)</li>
        <li><strong>京都河原町花園</strong>：B1 扭蛋百貨</li>
      </ul>
      <div class="cols">
        <div class="col">${btn("📍 高島屋", "35.003651800889465, 135.76908716520896", "walking")}</div>
        <div class="col">${btn("📍 河原町花園", "35.003596192017824, 135.7695664437894", "walking")}</div>
      </div>
      <hr>

      <div class="subheader">7️⃣ Patagonia</div>
      <ul>
      </ul>
      ${btn("📍 Patagonia", "35.00381657671865, 135.76513566074715", "walking")}
      <hr>

      <div class="subheader">8️⃣ 午晚餐</div>
      <ul>
        <li>錦市場: 玉子燒、豆乳甜甜圈、烤麻糬、章魚蛋</li>
        <li>關西壽喜燒</li>
      </ul>
      <div class="cols">
        <div class="col">${btn("📍 錦市場", "35.00502728663626, 135.767164110694", "walking")}</div>
        <div class="col">${btn("📍 壽喜燒", "35.00452991527029, 135.7668118505519", "walking")}</div>
      </div>
      ${showFoodTable("錦市場")}
      <hr>
      
      <div class="subheader">9️⃣ 22 PIECES 拿行李</div>
      <ul>
        <li>四条→1號月台(竹田.奈良)→南改札</li>
      </ul>
      ${btn("🏠 22 PIECES", "22 PIECES Kyoto", "transit")}
      <hr>

     <div class="subheader">🔟 京都 → 環球城飯店</div>
      <ul>
        <li><strong>京都→大阪</strong>: 2F→JR西口→5月台 <strong>新快速</strong></li>
        <li><strong>大阪→USJ</strong>：1號月台
          <ul>
            <li>直達：桜島行(16:15起，約15分一班)</li>
            <li>不直達：其他車→西九条→3月台(桜島行)</li>
          </ul>
      </ul>

      <details class="expander">
        <summary>🚆 京都 → 大阪 新快速時刻表（15:00～18:00）</summary>
        <div class="expander-body">
          <div class="caption" style="margin-bottom:6px;">
            ⚡ 即時查：
            <a href="https://transit.yahoo.co.jp/search/result?from=京都&to=ユニバーサルシティ" target="_blank" rel="noopener noreferrer">京都→USJ</a>｜
            <a href="https://transit.yahoo.co.jp/search/result?from=大阪&to=ユニバーサルシティ" target="_blank" rel="noopener noreferrer">大阪→USJ</a>｜
            <a href="https://transit.yahoo.co.jp/search/result?from=西九条&to=ユニバーサルシティ" target="_blank" rel="noopener noreferrer">西九条→USJ</a>
          </div>
          <table class="food-table">
            <thead>
              <tr>
                <th style="width:20%;">時</th>
                <th style="width:80%;">發車分（皆為新快速，往姫路／播州赤穂）</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>15</strong></td><td>00・15・30・45</td></tr>
              <tr><td><strong>16</strong></td><td>00・15・29・44・59</td></tr>
              <tr><td><strong>17</strong></td><td>14・29・44・59</td></tr>
              <tr><td><strong>18</strong></td><td>14・29・44・59</td></tr>
            </tbody>
          </table>
        </div>
      </details>
      <hr>
      ${btn("🏨 京阪環球影城塔樓", "Hotel Keihan Universal Tower", "transit")}
      <ul>
        <li><strong>15:00</strong> 後入住</li>
        <li>晚餐：<strong>Universal Citywalk</strong></li>
        <li>章魚燒4F：くくる、玉屋、小山やまちゃん</li>
        <li>大阪燒5F：鶴橋風月</li>
      </ul>
      ${showFoodTable("環球城")}
      <div class="alert alert-info">
        <p>💡 提醒：明天環球影城</p>
        <ul>
          <li>早餐買好，飯店吃</li>
        </ul>
      </div>
    `
  };
}
