function getDay3() {
  return {
    key: "Day3\n1/18 一",
    date: "2027-01-18",
    fullTitle: "Day 3(一): 雪日｜琵琶湖山谷 & 貴船",
    caption: "1/18 (一)｜雪日（可與 D4 對調）｜自駕 Day1",
    html: `
      <div class="subheader">1️⃣ 取車</div>
      <ul>
        <li><strong>08:00</strong> 取車(48hr，雪胎、四驅、ETC)</li>
        <li>預約號碼: 26093001336</li>
        <li>早餐租車旁LAWSON、多買一點當中餐</li>
      </ul>
      ${btn("🚶 NISSAN Rent A Car Kyoto", "34.984459129730546, 135.7547459938482", "walking")}
      <hr>

      <div class="subheader">2️⃣ 琵琶湖山谷 (びわ湖バレイ)</div>
      <ul>
        <li><strong>09:30</strong> 第一班纜車</li>
        <li>琵琶湖觀景台 先拍</li>
        <li>天氣好先搭吊椅到Cafe 360 拍完再下來玩雪</li>
        <li><strong>13:00</strong> 下山</li>
      </ul>
      ${codeBlock("MapCode：263 094 843*44")}
      ${btn("🚗 琵琶湖山谷 纜車山麓站🅿️", "35.202298820755345, 135.9069642533543", "driving")}
      ${showFoodTable("琵琶湖山谷")}
      <hr>

      <div class="subheader">3️⃣ 白鬚神社 湖中鳥居</div>
      <ul>
        <li>往北約25分</li>
      </ul>
      ${codeBlock("MapCode：263 376 499*57")}
      ${btn("⛩️ 白鬚神社", "35.274213263032365, 136.01084250538855", "driving")}
      ${showFoodTable("白鬚神社")}
      <hr>

      <div class="subheader">4️⃣ 浮御堂(備)</div>
      <ul>
        <li><strong>浮御堂</strong>：湖上佛堂(20分，回程順路)</li>
        <li><strong>水杉林蔭大道</strong>(往北40分，放棄貴船才去)</li>
      </ul>
      ${codeBlock("浮御堂MapCode：616 065 775*62")}
      <div class="cols">
        <div class="col">${btn("🚗 浮御堂🅿️", "35.110234089508126, 135.92081966978157", "driving")}</div>
        <div class="col">${btn("🚗 水杉大道", "Metasequoia Namiki Makino", "driving")}</div>
      </div>
      <hr>

      <div class="subheader">5️⃣ 鞍馬大天狗(備)</div>
      <ul>
        <li>大天狗合照→ 多聞堂牛若餅(車上吃)→ 仁王門(不進去）</li>
      </ul>
      ${codeBlock("MapCode：479 108 091*04")}
      <div class="cols">
        <div class="col">${btn("👺 鞍馬站🅿️", "35.11250546865591, 135.7725978505011", "driving")}</div>
        <div class="col">${btn("🍪 多聞堂 鞍馬", "35.11322385274119, 135.77326701479515", "walking")}</div>
      </div>
      <hr>

      <div class="subheader">6️⃣ 貴船神社（黃昏燈籠）</div>
      <ul>
        <li>參道燈籠，冬天約16:30亮、<strong>18:00 閉門</strong></li>
        <li>紅燈籠石階→ 水占卜(紙放水裡才浮字)→ 結社</li>
        <li>停車：本宮 10 台、奥宮 15 台</li>
      </ul>
      <div class="alert alert-error"><p>💡 有就先停，上面路很小</p></div>
      ${codeBlock("MapCode：479 136 238*22")}
      <div class="cols">
        <div class="col">${btn("貴船🅿️1", "35.11873070901179, 135.76225482481692", "driving")}</div>
        <div class="col">${btn("貴船🅿️2", "35.119099435370714, 135.76280447851192", "driving")}</div>
        <div class="col">${btn("貴船🅿️3", "35.12200558283188, 135.76338043890988", "driving")}</div>
      </div>
      ${btn("⛩️ 貴船神社(燈)", "35.12122600441969, 135.76316511443252", "walking")}
      <hr>

      <div class="subheader">7️⃣ GION GOZU 四条店</div>
      <ul>
        <li>22:00 關(外帶)，布丁¥680・餅乾¥400</li>
        <li><strong>布丁:<strong> 原味・焙茶・伯爵茶・巧克力・牛奶・抹茶・芝麻</li>
        <li><strong>奶油夾心餅乾: <strong>巧克力・鹹・白味噌</li>
      </ul>
      ${btn("🍮 GION GOZU 四条店", "35.00374520993944, 135.77629940792312", "driving")}
      <hr>

      <div class="subheader">8️⃣ 飯店</div>
      <ul>
        <li>🍽 晚餐：京都站周邊</li>
      </ul>
      ${codeBlock("MapCode：7 526 455*55")}
      ${btn("🏠 22 PIECES", "22 PIECES Kyoto", "driving")}
      <div class="cols">
        <div class="col">${btn("飯店🅿️1", "34.98197527382824, 135.75692279994257", "driving")}</div>
        <div class="col">${btn("飯店🅿️2", "34.98251532812083, 135.75747844958318", "driving")}</div>
        <div class="col">${btn("飯店🅿️3", "34.983058834733335, 135.75752110124756", "driving")}</div>
      </div>
      ${showFoodTable("京都飯店-吃")}
      ${showFoodTable("京都飯店-逛")}

      <div class="alert alert-info">
        <p>💡 提醒：明天舟屋日</p>
        <ul>
          <li>油量夠不夠、買蝦味仙</li>
        </ul>
      </div>
      <hr>

           <details class="expander expander-error">
        <summary>備案①箱館山②奧伊吹③マキノ高原</summary>
        <div class="expander-body">
          <ul>
            <li>①白鬚神社→箱館山→貴船</li>
            <li>②奧伊吹→貴船</li>
            <li>③マキノ高原＋水杉大道→白鬚→貴船</li>
          </ul>
          <div class="cols">
            <div class="col">${btn("①箱館山", "35.42761994200102, 135.996006812276", "driving")}</div>
            <div class="col">${btn("②奧伊吹", "35.52241571507781, 136.3862377164153", "driving")}</div>
          </div>
          <div class="cols">
            <div class="col">${btn("③マキノ高原", "35.495489293514545, 136.03543410867786", "driving")}</div>
            <div class="col">${btn("③水杉大道", "35.487368472527734, 136.03714964813307", "driving")}</div>
          </div>
        </div>
      </details>
    `
  };
}
