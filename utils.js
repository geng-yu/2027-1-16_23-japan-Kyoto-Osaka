function getGmapLink(query, mode = "transit") {
  const baseUrl = "https://www.google.com/maps/dir/?api=1";
  return `${baseUrl}&destination=${encodeURIComponent(query)}&travelmode=${mode}`;
}

// 產生 UI 元件輔助函式
function btn(label, query, mode = "transit") {
  return `<a class="link-btn" href="${getGmapLink(query, mode)}" target="_blank" rel="noopener">${label}</a>`;
}

function codeBlock(text) {
  return `
    <div class="code-box">
      <span>${text}</span>
    </div>
  `;
}

function showFoodTable(region) {
  const rows = DATA_SOURCE[region];

  if (!rows) {
    console.warn(`找不到周邊清單分類：${region}`);
    return "";
  }

  const trs = rows.map(r => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r["店名"])}`;
    const note = r["備註"].replace(/\|/g, "｜");
    return `<tr>
      <td><a href="${url}" target="_blank" rel="noopener">📍 ${r["店名"]}</a></td>
      <td>${r["區"] || r["時間"]}</td>
      <td>${note}</td>
    </tr>`;
  }).join("");

  return `
    <details class="expander">
      <summary>🍽️ ${region} 周邊</summary>
      <div class="expander-body">
        <div class="caption" style="margin-bottom:6px;">營業時間以官網為準，點店名開 Google Maps</div>
        <table class="food-table">
          <thead><tr><th>店名</th><th>${rows[0]["區"] ? "區" : "時間"}</th><th>備註</th></tr></thead>
          <tbody>${trs}</tbody>
        </table>
      </div>
    </details>
  `;
}
