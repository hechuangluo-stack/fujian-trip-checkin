(function attachTripData(root) {
  const TRIP_DATA = {
    title: "中山到福建海岛自驾打卡",
    subtitle: "6月17日-21日 | 自驾 + 轮渡 + 城市慢逛",
    heroImage: "assets/day1-yunxiao-dongshan.jpg",
    route: ["中山", "云霄", "湄洲岛", "泉州", "厦门", "鼓浪屿", "中山"],
    budget: [
      { label: "云霄住宿", amount: 150, icon: "bed" },
      { label: "湄洲岛门票 + 船票", amount: 250, icon: "ticket" },
      { label: "湄洲岛住宿", amount: 150, icon: "bed" },
      { label: "泉州住宿", amount: 200, icon: "hotel" },
      { label: "厦门住宿", amount: 200, icon: "hotel" },
    ],
    days: [
      {
        id: "day1",
        date: "6月17日-18日",
        title: "中山 → 云霄 → 湄洲岛",
        shortTitle: "出发上岛",
        image: "assets/day1-yunxiao-dongshan.jpg",
        badge: "建议出发：6月17日 17:40",
        summary: "夜间自驾到云霄休整，次日上岛环岛。",
        weatherHint: "福建沿海天气多变，薄外套和雨具带上。",
        schedule: [
          { time: "6/17 17:40", text: "从中山出发" },
          { time: "夜间", text: "预计到达云霄县城，住宿休息" },
          { time: "6/18 09:00", text: "从云霄出发" },
          { time: "13:00", text: "到达湄洲岛妈祖文化旅游停车中心" },
        ],
        notes: [
          "全程约559公里，预计6小时30分钟。",
          "上岛门票和船票建议提前购买。",
          "上岛后建议租电动车或骑行小环岛。",
        ],
        budget: [
          { label: "云霄住宿", amount: 150 },
          { label: "门票 + 船票", amount: 250 },
          { label: "湄洲岛住宿", amount: 150 },
        ],
        checkins: [
          { id: "d1-pier", title: "码头", detail: "轮渡上岛第一站", icon: "ship" },
          { id: "d1-rainbow-road", title: "彩虹路 / 湄屿潮音", detail: "海边路段和音乐氛围", icon: "rainbow" },
          { id: "d1-mazu-temple", title: "妈祖祖庙", detail: "湄洲岛核心打卡", icon: "temple" },
          { id: "d1-food-street", title: "美食街 / 黄金海岸线", detail: "吃饭和看海顺路安排", icon: "utensils" },
          { id: "d1-cave", title: "飞戟洞", detail: "岛上自然景观", icon: "mountain" },
          { id: "d1-geopark", title: "鹅尾海蚀地质公园", detail: "适合看日落", icon: "sunset" },
        ],
      },
      {
        id: "day2",
        date: "6月19日",
        title: "湄洲岛 → 泉州",
        shortTitle: "泉州吃玩",
        image: "assets/day2-dongshan-quanzhou.jpg",
        badge: "建议安排：下午到达，晚上慢逛",
        summary: "13:00离岛出发，下午到泉州，晚上吃喝和看演出。",
        weatherHint: "泉州夜晚氛围很值得体验，吃喝和景点尽量按片区顺路。",
        schedule: [
          { time: "13:00", text: "离开湄洲岛前往泉州" },
          { time: "15:00", text: "开元寺 + 西街慢逛" },
          { time: "17:00", text: "如如糯米铺 / 壹见" },
          { time: "18:30", text: "姜母鸭或沙茶火锅" },
          { time: "20:00", text: "木偶戏剧院 / 芥子书屋" },
        ],
        notes: [
          "离岛到泉州市区车程约1小时30分钟。",
          "热门演出票建议提前抢。",
          "西街更适合步行慢逛。",
        ],
        budget: [{ label: "泉州住宿", amount: 200 }],
        checkins: [
          { id: "d2-kaiyuan-temple", title: "开元寺", detail: "一定要听播客“来去泉州”", icon: "temple" },
          { id: "d2-west-street", title: "西街", detail: "小巷子慢慢逛", icon: "street" },
          { id: "d2-puppet-theater", title: "木偶戏剧院", detail: "记得提前三五天抢票", icon: "theater" },
          { id: "d2-bookstore", title: "芥子书屋", detail: "晚上去也很有氛围", icon: "book" },
        ],
        foods: [
          "张林阿山姜母鸭",
          "如如糯米铺",
          "壹见",
          "六合沙茶火锅",
        ],
      },
      {
        id: "day3",
        date: "6月20日",
        title: "泉州 → 厦门",
        shortTitle: "厦门海滨",
        image: "assets/day3-quanzhou-xiamen.jpg",
        badge: "建议节奏：午餐先吃，下午一路玩到晚上",
        summary: "中午从泉州出发，先吃汤包和沙茶面，再一路海滨打卡。",
        weatherHint: "海边风大，注意防晒、补水，傍晚更适合散步。",
        schedule: [
          { time: "中午", text: "从泉州出发前往厦门" },
          { time: "午餐", text: "一流汤包 + 纯之香茶面" },
          { time: "下午", text: "黄厝海滩、沙坡尾、白城沙滩" },
          { time: "傍晚", text: "前往八市开禾路口更有烟火气" },
        ],
        notes: [
          "泉州到厦门路程约91公里。",
          "厦门热门区域人流较多，早点出发更轻松。",
          "全程以轻松慢游为主。",
        ],
        budget: [{ label: "厦门住宿", amount: 200 }],
        checkins: [
          { id: "d3-huangcuo-beach", title: "黄厝海滩", detail: "海边放松，拍照打卡", icon: "camera" },
          { id: "d3-shapowei", title: "沙坡尾", detail: "文艺街区，适合慢逛", icon: "palette" },
          { id: "d3-baicheng-beach", title: "白城沙滩", detail: "傍晚散步看海更舒服", icon: "wave" },
          { id: "d3-bashi", title: "八市开禾路口", detail: "晚上扫街吃小吃", icon: "skewer" },
        ],
        foods: ["一流汤包", "纯之香茶面"],
      },
      {
        id: "day4",
        date: "6月21日",
        title: "鼓浪屿 + 返程中山",
        shortTitle: "轻松收尾",
        image: "assets/day4-gulangyu-return.jpg",
        badge: "建议重点：鼓浪屿打卡后尽早返程",
        summary: "上午上岛自由游玩，午后或下午启程返程中山。",
        weatherHint: "返程尽量不要疲劳驾驶，路上安排休息和补给。",
        schedule: [
          { time: "早上", text: "前往鼓浪屿" },
          { time: "上午", text: "岛上自由游玩打卡" },
          { time: "午餐", text: "简餐后准备返程" },
          { time: "下午", text: "启程返回中山" },
        ],
        notes: [
          "鼓浪屿轮渡建议提前安排。",
          "贵重物品随身携带，行李尽量精简。",
          "长途返程中途记得休息、补电、吃饭。",
        ],
        budget: [],
        checkins: [
          { id: "d4-ferry", title: "轮渡上岛", detail: "建议提前买票", icon: "ship" },
          { id: "d4-island-walk", title: "岛上慢逛", detail: "老建筑、街巷、海边都值得拍", icon: "walk" },
          { id: "d4-lunch", title: "午餐简餐", detail: "轻松解决后准备返程", icon: "noodle" },
          { id: "d4-return", title: "返程中山", detail: "路上注意休息与安全", icon: "car" },
        ],
      },
    ],
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { TRIP_DATA };
  } else {
    root.TRIP_DATA = TRIP_DATA;
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
