function getDay8() {
  return {
    key: "Day8\n1/23 六",
    date: "2027-01-23",
    fullTitle: "Day 8(六): 回程",
    caption: "1/23 (六)｜回程｜16:15 起飛",
    html: `
      <div class="subheader">1️⃣ 關空利木津巴士</div>
      <ul>
        <li><strong>10:30</strong> 退房</li>
        <li>班次:<strong>10點 </strong>50 | <strong>11點 </strong>10・55 | <strong>12點 </strong>20・40</li>
        <li>環球影城 <strong>乘車處 1</strong> → KIX T1(約70分)</li>
      </ul>
      ${btn("🚍 利木津巴士 乘車處 1", "34.66914931884008, 135.4327468195929", "walking")}

      <details class="expander">
        <summary>🚃 巴士沒趕上的備案（JR）</summary>
        <div class="expander-body">
          <ul>
            <li>JR 環球城 → <strong>西九条</strong> 轉 <strong>關空快速</strong>（西九条有停，看清楚車種）→ 關空 約 70 分</li>
          </ul>
          ${btn("🚃 關西機場 T1 (JR)", "Kansai International Airport Terminal 1", "transit")}
        </div>
      </details>
      <hr>

      <div class="subheader">2️⃣ 臨空港 Outlet(備)</div>
      <ul>
        <li>關空 → <strong>りんくうタウン</strong> 1 站 5 分</li>
        <li>逛到 <strong>13:45</strong> 搭回關空</li>
      </ul>
      ${btn("🚃 臨空 Premium Outlets", "Rinku Premium Outlets", "transit")}
      ${showFoodTable("臨空港")}
      <hr>

      <div class="subheader">3️⃣ 關西機場 14:15 前報到</div>
      
      <div class="alert alert-warn">
        <p>💡 退稅提醒</p>
        <ul>
          <li><strong>4F B/F櫃附近掃護照</strong></li>
          <li><strong>✅ → 托運行李</strong></li>
          <li><strong>❌ → 旁邊海關檢查</strong></li>
        </ul>
      </div>
      
      <div class="border-card">
        <h3>🛫 國泰航空 CX565</h3>
        <div>16:15 KIX 起飛 → 18:30 TPE 抵達</div>
      </div>
      
      ${btn("📍 關西機場 T1", "Kansai International Airport Terminal 1", "walking")}
    `
  };
}
