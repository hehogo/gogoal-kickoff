// 一起看球去 GitHub 測試版 data（Le 確認一起填，Noa push）
// 1/2 賽程已核 2026-12-31；木蘭補賽 CTFA 12/22 公告；積分即時站與 12/26 報導交叉，發布前再對 CTFA 官方積分。
// 官方直播按鈕先指向各聯盟官方頻道，單場連結賽前核對後替換；電視台分場不寫死。
window.SITE_DATA = {
  updatedAt: "2027-01-02 賽日版",
  dateLabel: "1/2（六）多場壓力測試",
  matches: [
    { id:"tpbl-kings-aquas", league:"TPBL", time:"14:30", away:"新北國王", home:"高雄全家海神", venue:"高雄巨蛋",
      note:"龍頭爭霸：國王 9-3、海神 8-4，只差 1 場，海神贏就追平。海神唐維傑、胡瓏貿 OUT，蘇文儒、余純安 GTD（賽前核官方登錄）",
      score:"", status:"未開打", link:"https://gogoal.com.tw/", live:"https://www.youtube.com/watch?v=J9mbrHEpNJo" },
    { id:"mulan-bears-whales", league:"木蘭聯賽補賽", time:"15:30", away:"臺北熊讚", home:"台中藍鯨", venue:"太原足球場",
      note:"藍鯨贏球就暫登榜首（19分；新北航源少賽2場16分）；熊讚贏球8分超車臺中櫻花升第5、二連勝。台中約18°C，現場偏冷記得保暖",
      score:"", status:"未開打", link:"https://gogoal.com.tw/archives/category/taiwan-football/mulan", live:"https://www.youtube.com/watch?v=s4T1fVCvd3M" },
    { id:"tpbl-dreamers-ctbc", league:"TPBL", time:"17:00", away:"福爾摩沙夢想家", home:"新北中信特攻", venue:"新莊體育館",
      note:"夢想家盧冠良 OUT，陳振傑、李德威 GTD；特攻林韋翰 GTD（賽前核官方登錄，不寫死上場）",
      score:"", status:"未開打", link:"https://gogoal.com.tw/", live:"https://www.youtube.com/watch?v=kJEfi34VR-Y" },
    { id:"plg-braves-ark", league:"P. LEAGUE+", time:"17:00", away:"臺北富邦勇士", home:"洋基工程方舟", venue:"新竹市立體育館",
      note:"勇士 7-0 不敗作客，挑戰開季八連勝；方舟開運季主題週",
      score:"", status:"未開打", link:"https://gogoal.com.tw/", live:"https://www.youtube.com/@pleagueofficial" }
  ],
  preview: [
    "今日四場、深卡三段輪替：14:30 TPBL 國王@海神龍頭戰先打、15:15 木蘭頭條台中藍鯨 vs 臺北熊讚（15:30 太原足球場開球）、17:00 PLG 勇士@方舟壓軸。",
    "木蘭補賽台中藍鯨16分贏球19分暫登榜首、和局17分升第2、輸球仍居第3；臺北熊讚5分、和局6分。台中下午多雲約18°C、降雨機率0%，北風偏強。",
    "17:00 同時開打的夢想家@特攻也在今日時間軸；洛斯柯、蔣淯安皆未列 TPBL 第12週官方傷兵名單，今日是否登錄以賽前公布為準。"
  ],
  rotation: [
    { from:"00:00", to:"15:15", matchId:"tpbl-kings-aquas" },
    { from:"15:15", to:"17:00", matchId:"mulan-bears-whales" },
    { from:"17:00", to:"23:59", matchId:"plg-braves-ark" }
  ],
  standings: [
    { league:"木蘭聯賽積分（12/26 後，發布前再對 CTFA 官方）", rows:[
      ["1. 高雄 ATTACKERS","18 分・8場"],["2. 新北航源","16 分・6場少賽2場"],["3. 台中藍鯨","16 分・7場"],
      ["4. 陽信北競","10 分"],["5. 臺中櫻花","7 分・8場"],["6. 臺北熊讚","5 分・7場"],["7. 花蓮女足","4 分"],["8. 女武神","4 分"]] }
  ],
  cheerTop: [
    ["琳妲","86,194","https://www.instagram.com/reel/DhVB-W2Bf8o/"],
    ["冞冞","60,836","https://www.instagram.com/reel/DhW1alOR6kr/"],
    ["Passion Sisters","57,749","https://www.instagram.com/reel/DhW3QGshkF6/"],
    ["Fubon Angels","47,954","https://www.instagram.com/reel/DhW-yAeuPLn/"],
    ["Taishin Wonders","47,222","https://www.instagram.com/reel/DhW3t-0sQSb/"],
    ["慕獅女孩","44,708","https://www.instagram.com/reel/DhUN9_2ACMP/"],
    ["Wing Stars","14,716","https://www.instagram.com/reel/DhXg4FoiMhc/"],
    ["洋基女孩","14,405","https://www.instagram.com/reel/DhUTBMHIXxK/"],
    ["柳辰京","9,416","https://www.instagram.com/reel/DhXhM71MrT7/"],
    ["Pilots Crew","6,744","https://www.instagram.com/reel/DhXdiWFTsJI/"]
  ],
  cheerNote: "啦啦隊人氣榜（涵蓋 12/20–12/26，觀看數查證 12/28，官方／個人公開 IG）"
};
