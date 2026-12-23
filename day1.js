function getDay1() {
  return {
    key: "Day1\n1/16 六",
    date: "2027-01-16",
    fullTitle: "Day 1(六): 出發 & 京都",
    caption: "1/16",
    html: `
      <div class="border-card">
        <h3>🛫 國泰航空 CX564</h3>
        <div>11:15 TPE 起飛 → 14:45 KIX 抵達</div>
      </div>

      <div class="subheader">1️⃣ Haruka → 京都</div>
      <ul>
        <li><strong>14:45</strong> 落地</li>
        <li>買食物(入境1F:羅森 | 過空橋:全家)</li>
        <li>買兒童ICOCA(多儲1000日元)</li>
      </ul>
        <details class="expander">
          <summary>HARUKA 時刻表 | <a href="https://guest-ui.west-qr.com/#/" target="_blank" rel="noopener noreferrer">WEST QR 劃位</a></summary>
          <div class="expander-body">
          <div class="caption" style="margin-bottom:6px;">
            上車 : 入境1F → 2F → 過空橋<br>
            下車 : 2F JR西口 → 左轉 → 八条西口
          </div>
          <ul>
            <li><strong>15點 </strong>14・44 | <strong>16點 </strong>14・44 | <strong>17點 </strong>14・44</li>
            <li><strong>18點 </strong>15・45 | <strong>19點 </strong>16・45 | <strong>20點 </strong>16・46</li>
          </ul>
        </details>
        <details class="expander">
          <summary>利木津巴士 時刻表 </summary>
          <div class="expander-body">
          <div class="caption" style="margin-bottom:6px;">
            機場1F → Gate C/D買票 → 8號站
          </div>
          <ul>
            <li><strong>15點 </strong>15・30・45 | <strong>16點 </strong>00・20・40</li>
            <li><strong>17點 </strong>00・20・40 | <strong>18點 </strong>00・20・40</li>
            <li><strong>19點 </strong>00・20・40・55 | <strong>20點 </strong>10・30・50</li>
          </ul>
        </details>
        
      
      ${btn("🚆JR 關西機場站 (Haruka 月台)", "Kansai-Airport Station JR", "walking")}
      
      <hr>

      <div class="subheader">2️⃣ 22 PIECES</div>
      <ul>
        <li>Adress: 601-8001京都市南区東九条室町9-4</li>
        <li>Tel: 0756445115</li>
      </ul>
      ${btn("🏠 22 PIECES", "22 PIECES Kyoto", "walking")}
      <hr>

      <div class="subheader">3️⃣ 晚餐：京都站</div>
      <ul>
        <li>京都拉麵小路(京都駅10F)、Katsu田 炸豬排</li>
      </ul>
      <div class="cols">
        <div class="col">${btn("📍 京都拉麵小路", "Kyoto Ramen Koji", "walking")}</div>
        <div class="col">${btn("📍 Katsu田 炸豬排", "34.98930647725781, 135.7584489957823", "walking")}</div>
      </div>
      ${showFoodTable("京都飯店-吃")}
      ${showFoodTable("京都飯店-逛")}
    `
  };
}
