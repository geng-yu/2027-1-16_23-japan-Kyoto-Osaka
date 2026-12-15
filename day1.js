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
        <details class="expander">
        <summary>手寫入境卡</summary>
        <div class="expander-body">
          <ul>
            <li>①白鬚神社→箱館山→貴船</li>
            <li>②奧伊吹→貴船</li>
            <li>③マキノ高原＋水杉大道→白鬚→貴船</li>
          </ul>
        </div>
      </details>
      </div>

      <div class="subheader">1️⃣ Haruka(75分)→ 京都</div>
      <ul>
        <li><strong>14:45</strong> 落地</li>
        <li><strong>15點</strong>14、44 | </strong>16點</strong>14、44 | </strong>17點</strong>14、44</li>
        <li><strong>18點</strong>15、45 | </strong>19點</strong>16、45 | </strong>20點</strong>16、46</li>
        <li><a href="https://guest-ui.west-qr.com/#/" target="_blank" rel="noopener noreferrer">WEST QR 劃位</a></li>
        <li>買ICOCA(兒童)、便利商店買食物</li>
      </ul>
      ${btn("🚆JR 關西機場站 (Haruka 月台)", "Kansai-Airport Station JR", "walking")}
      
      <hr>

      <div class="subheader">2️⃣ 京都站 → 22 PIECES</div>
      <ul>
        <li>走路到飯店</li>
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
