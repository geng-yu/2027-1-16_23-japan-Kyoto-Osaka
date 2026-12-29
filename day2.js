function getDay2() {
  return {
    key: "Day2\n1/17 日",
    date: "2027-01-17",
    fullTitle: "Day 2(日): 宇治 & 任天堂博物館",
    caption: "1/17｜任天堂 15:30 場",
    html: `
      <div class="subheader">1️⃣ 京都站(JR奈良線) → 宇治</div>
      <ul>
        <li>手扶梯上2F→ JR西口→ 奈良線8・9・10月台</li>
        <li><a href="https://transit.yahoo.co.jp/search/result?from=京都&to=宇治" target="_blank" rel="noopener noreferrer">⏲️京都站→宇治</a></li>
        <li><strong>8點 </strong>01・15・23・37・56</li>
        <li><strong>9點 </strong>04・15・27・34・45・57</li>
        
      </ul>
      ${btn("🚃 JR 宇治站", "JR Uji Station", "transit")}
      <hr>

      <div class="subheader">2️⃣ 中村藤吉 本店</div>
      <ul>
      <li>人太多去 平等院店</li>
      </ul>
      <div class="cols">
        <div class="col">${btn("📍 中村藤吉 本店", "34.88950441061812, 135.80175749116992", "walking")}</div>
        <div class="col">${btn("📍 平等院店", "34.891509646318, 135.80624121683988", "walking")}</div>
      </div>
      <hr>

      <div class="subheader">3️⃣ 平等院</div>
      <ul>
        <li>鳳凰堂內部要另外買時段票</li>
      </ul>
      ${btn("📍 平等院", "Byodoin Temple", "walking")}
      <hr>

      <div class="subheader">4️⃣ 宇治上神社</div>
      <ul>
      </ul>
      ${btn("📍 宇治上神社", "Ujigami Shrine", "walking")}
      <hr>

      <div class="subheader">5️⃣ 午餐</div>
      <ul>
      <li>附近吃</li>
      </ul>
      ${showFoodTable("宇治")}
      <hr>

      <div class="subheader">6️⃣ 中村藤吉 本店</div>
      <ul>
      <li>買伴手禮</li>
      </ul>
      ${btn("📍 中村藤吉 本店", "34.88950441061812, 135.80175749116992", "walking")}
      <hr>

      <div class="subheader">7️⃣ JR宇治(往奈良) → JR小倉</div>
      <ul>
        <li><strong>14:30 集合</strong>  <a href="https://transit.yahoo.co.jp/search/result?from=宇治&to=じぇいあーるおぐらえき" target="_blank" rel="noopener noreferrer">⏲️宇治→小倉</a></li>
        <li><strong>14點 </strong>26・37・52・56</li>
        <li><strong>15點 </strong>07</li>
        <li>計程車約250$</li>
      </ul>
      ${btn("🚃 JR 小倉站", "JR Ogura Station Uji", "transit")}
      <hr>

      <div class="subheader">8️⃣ 任天堂博物館</div>
      <ul>
        <li><strong>15:30</strong> 入館；<strong>20:00 閉館</strong></li>
        <li>入館前寄物、上廁所</li>
        <li>對護照、安檢(只能帶 可鎖緊飲料)</li>
        <li>體驗區每人10枚硬幣</li>
      </ul>
      ${btn("📍 任天堂博物館", "Nintendo Museum", "walking")}
      <hr>

      <div class="subheader">9️⃣ 回 22 PIECES</div>
      <ul>
        <li><a href="https://transit.yahoo.co.jp/search/result?from=小倉(京都府)&to=京都" target="_blank" rel="noopener noreferrer">⏲️小倉→京都站</a></li>
        <li>晚餐 京都車站 吃</li>
        <li>唐吉訶德12點關，明天飲料零食順便買</li>
        <li>多買一點食物(早、午餐)，明天山上吃</li>
      </ul>
      <div class="cols">
        <div class="col">${btn("🚃 近鉄 小倉站", "34.893405954313955, 135.78212671519515", "walking")}</div>
        <div class="col">${btn("🏠 22 PIECES", "22 PIECES Kyoto", "transit")}</div>
      </div>
      ${showFoodTable("京都飯店-吃")}
      ${showFoodTable("京都飯店-逛")}
      <hr>

      <div class="alert alert-info">
        <p>💡 提醒：查雪況、買票(明早 08:00 取車)</p>
        <ul>
          <li><a href="https://www.biwako-valley.com/winter/" target="_blank" rel="noopener noreferrer">琵琶湖山谷</a>・<a href="https://x.com/biwako801" target="_blank" rel="noopener noreferrer">X實況</a>・<a href="https://www.kkday.com/zh-tw/product/547838?cid=14297&ud1=officialsite" target="_blank" rel="noopener noreferrer">購票</a></li>
          <li><a href="https://www.hakodateyama.com/winter/" target="_blank" rel="noopener noreferrer">琵琶湖箱館山</a>・<a href="https://x.com/happy_hakochan" target="_blank" rel="noopener noreferrer">X實況</a>・<a href="https://www.kkday.com/zh-tw/product/157343?cid=16084" target="_blank" rel="noopener noreferrer">購票</a></li>
          <li><a href="https://www.okuibuki.co.jp/" target="_blank" rel="noopener noreferrer">奧伊吹</a>・<a href="https://x.com/OKUandIBU" target="_blank" rel="noopener noreferrer">X實況</a>・<a href="https://www.kkday.com/zh-tw/product/933202?srsltid=AY6E963RniB_zzcynv-3L3fs9oM0yKkKSy49-jXC8IN-ibY050wPcoMw" target="_blank" rel="noopener noreferrer">購票</a></li>
        </ul>
      </div>
    `
  };
}
