/**
 * China Map Game - City Data
 * Contains ~50 major prefecture-level cities with geolocation and descriptions.
 *
 * Note: Coordinates allow slight tolerance in game logic.
 */

const cityData = [
  {
    name: "北京市",
    pinyin: "beijing",
    lat: 39.9042,
    lng: 116.4074,
    population: "2189万人",
    desc: "中国的首都，政治、文化、国际交往和科技创新中心。",
    history:
      "北京是一座有着三千多年历史的古都，在不同的朝代有着不同的称呼，如蓟、幽州、大都、北平。",
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&q=80"
  },
  {
    name: "上海市",
    pinyin: "shanghai",
    lat: 31.2304,
    lng: 121.4737,
    population: "2487万人",
    desc: "中国的经济、金融、贸易、航运和科技创新中心。",
    history:
      "上海由一个小渔村发展成为国际大都市，见证了中国近代以来的百年沧桑巨变。",
    image: "https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?w=800&q=80"
  },
  {
    name: "广州市",
    pinyin: "guangzhou",
    lat: 23.1291,
    lng: 113.2644,
    population: "1867万人",
    desc: "广东省省会，中国南方最大的城市，被称为“羊城”。",
    history: "广州是海上丝绸之路的起点之一，也是中国近现代革命的策源地之一。",
    image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&q=80"
  },
  {
    name: "深圳市",
    pinyin: "shenzhen",
    lat: 22.5431,
    lng: 114.0579,
    population: "1756万人",
    desc: "中国改革开放的窗口，著名的经济特区。",
    history:
      "从一个小渔村发展成为具有全球影响力的国际化大都市，创造了举世瞩目的“深圳速度”。",
    image: "https://images.unsplash.com/photo-1577729369080-8b2b7907495f?w=800&q=80"
  },
  {
    name: "成都市",
    pinyin: "chengdu",
    lat: 30.5728,
    lng: 104.0668,
    population: "2093万人",
    desc: "四川省省会，自古享有“天府之国”的美誉。",
    history:
      "成都历史悠久，文化底蕴深厚，是古蜀文明的发祥地，也是大熊猫的故乡。",
    image: "https://images.unsplash.com/photo-1590103513924-6be51f95a08c?w=800&q=80"
  },
  {
    name: "武汉市",
    pinyin: "wuhan",
    lat: 30.5928,
    lng: 114.3055,
    population: "1244万人",
    desc: "湖北省省会，中国中部地区的中心城市，素有“九省通衢”之称。",
    history: "武汉是辛亥革命首义之地，也是中国近代工业的发祥地之一。",
    image: "https://images.unsplash.com/photo-1523906630133-f6934a1ab2b9?w=800&q=80"
  },
  {
    name: "杭州市",
    pinyin: "hangzhou",
    lat: 30.2741,
    lng: 120.1551,
    population: "1193万人",
    desc: "浙江省省会，因风景秀丽，素有“人间天堂”的美誉。",
    history: "杭州曾是南宋都城，马可·波罗曾赞叹其为“世界上最美丽华贵之天城”。",
    image: "https://images.unsplash.com/photo-1599571234909-29ed5d1321d6?w=800&q=80"
  },
  {
    name: "重庆市",
    pinyin: "chongqing",
    lat: 29.563,
    lng: 106.5516,
    population: "3205万人",
    desc: "中国中西部唯一的直辖市，著名的“山城”、“雾都”。",
    history: "重庆是巴渝文化的发祥地，抗战时期曾作为中国的战时首都。",
    image: "https://images.unsplash.com/photo-1564596823821-79b94f7e4aae?w=800&q=80"
  },
  {
    name: "西安市",
    pinyin: "xian",
    lat: 34.3416,
    lng: 108.9398,
    population: "1295万人",
    desc: "陕西省省会，古称长安，十三朝古都。",
    history: "西安是丝绸之路的起点，拥有兵马俑、大雁塔等众多世界文化遗产。",
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80"
  },
  {
    name: "南京市",
    pinyin: "nanjing",
    lat: 32.0584,
    lng: 118.7969,
    population: "931万人",
    desc: "江苏省省会，古称金陵，六朝古都。",
    history: "南京是中国近代历史的见证者，拥有中山陵、夫子庙等名胜古迹。",
    image: "https://images.unsplash.com/photo-1569288052389-dac9b0ac9efd?w=800&q=80"
  },
  {
    name: "天津市",
    pinyin: "tianjin",
    lat: 39.0842,
    lng: 117.2009,
    population: "1386万人",
    desc: "中国北方最大的沿海开放城市，近代工业发祥地之一。",
    history: "天津素有“九河下梢”之称，近代以来成为北方洋务运动的中心。",
    image: "https://images.unsplash.com/photo-1557437790-96851ce22e0f?w=800&q=80"
  },
  {
    name: "苏州市",
    pinyin: "suzhou",
    lat: 31.2989,
    lng: 120.5853,
    population: "1274万人",
    desc: "江苏省地级市，以园林建筑著称，有“东方威尼斯”之称。",
    history:
      "苏州历史悠久，吴文化不仅是中华文化的重要组成部分，苏州园林更是世界文化遗产。",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80"
  },
  {
    name: "郑州市",
    pinyin: "zhengzhou",
    lat: 34.7466,
    lng: 113.6253,
    population: "1260万人",
    desc: "河南省省会，中国重要的综合交通枢纽。",
    history: "郑州是华夏文明的重要发祥地，拥有少林寺等著名景点。",
    image: "https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=800&q=80"
  },
  {
    name: "长沙市",
    pinyin: "changsha",
    lat: 28.2282,
    lng: 112.9388,
    population: "1004万人",
    desc: "湖南省省会，长江中游地区重要的中心城市。",
    history: "长沙历经三千年城名、城址不变，有“屈贾之乡”、“楚汉名城”之称。",
    image: "https://images.unsplash.com/photo-1582021076953-24e2d118d1c6?w=800&q=80"
  },
  {
    name: "沈阳市",
    pinyin: "shenyang",
    lat: 41.8057,
    lng: 123.4315,
    population: "907万人",
    desc: "辽宁省省会，中国东北地区重要的中心城市。",
    history: "沈阳素有“一朝发祥地，两代帝王都”之称，拥有沈阳故宫等文化遗产。",
    image: "https://images.unsplash.com/photo-1552689796-82d7f980224b?w=800&q=80"
  },
  {
    name: "青岛市",
    pinyin: "qingdao",
    lat: 36.0671,
    lng: 120.3826,
    population: "1007万人",
    desc: "山东省副省级市，国际性港口城市，滨海度假旅游城市。",
    history: "青岛因海而生，向海而兴，以红瓦绿树、碧海蓝天著称。",
    image: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800&q=80"
  },
  {
    name: "宁波市",
    pinyin: "ningbo",
    lat: 29.8683,
    lng: 121.544,
    population: "940万人",
    desc: "浙江省副省级市，世界第四大港口城市。",
    history: "宁波是“海上丝绸之路”东方始发港，河姆渡文化发祥地。",
    image: "https://images.unsplash.com/photo-1528164344705-47542687000d?w=800&q=80"
  },
  {
    name: "东莞市",
    pinyin: "dongguan",
    lat: 23.0207,
    lng: 113.7518,
    population: "1046万人",
    desc: "广东省地级市，著名的“世界工厂”。",
    history: "东莞是岭南文明的重要发源地，中国近代史的开篇地。",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&q=80"
  },
  {
    name: "无锡市",
    pinyin: "wuxi",
    lat: 31.4912,
    lng: 120.3119,
    population: "746万人",
    desc: "江苏省地级市，被誉为“太湖明珠”。",
    history: "无锡是中国民族工业和乡镇工业的摇篮，吴文化的发源地之一。",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80"
  },
  {
    name: "佛山市",
    pinyin: "foshan",
    lat: 23.0215,
    lng: 113.1214,
    population: "949万人",
    desc: "广东省地级市，国家历史文化名城。",
    history: "佛山是广府文化的核心地带，岭南文化发源地之一，武术之乡。",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80"
  },
  {
    name: "合肥市",
    pinyin: "hefei",
    lat: 31.8206,
    lng: 117.2272,
    population: "936万人",
    desc: "安徽省省会，著名的科教名城。",
    history: "合肥素有“三国故地，包拯家乡”之称。",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
  },
  {
    name: "大连市",
    pinyin: "dalian",
    lat: 38.914,
    lng: 121.6147,
    population: "745万人",
    desc: "辽宁省副省级市，北方明珠，浪漫之都。",
    history: "大连是中国北方重要的港口、工业、贸易、金融和旅游城市。",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80"
  },
  {
    name: "哈尔滨市",
    pinyin: "haerbin",
    lat: 45.8038,
    lng: 126.5349,
    population: "1000万人",
    desc: "黑龙江省省会，被誉为“东方莫斯科”、“冰城”。",
    history: "哈尔滨是中国历史文化名城，金、清两代王朝发祥地。",
    image: "https://images.unsplash.com/photo-1477601263568-180e2c6d046e?w=800&q=80"
  },
  {
    name: "济南市",
    pinyin: "jinan",
    lat: 36.6512,
    lng: 117.1201,
    population: "920万人",
    desc: "山东省省会，因泉水众多，被称为“泉城”。",
    history:
      "济南是史前文化“龙山文化”的发样地，有“四面荷花三面柳，一城山色半城湖”的美誉。",
    image: "https://images.unsplash.com/photo-1528164344705-47542687000d?w=800&q=80"
  },
  {
    name: "长春市",
    pinyin: "changchun",
    lat: 43.8171,
    lng: 125.3235,
    population: "906万人",
    desc: "吉林省省会，著名的“汽车城”、“电影城”。",
    history: "长春曾是伪满洲国国都，新中国最早的汽车工业基地和电影制作基地。",
    image: "https://images.unsplash.com/photo-1477601263568-180e2c6d046e?w=800&q=80"
  },
  {
    name: "厦门市",
    pinyin: "xiamen",
    lat: 24.4798,
    lng: 118.0894,
    population: "516万人",
    desc: "福建省副省级市，著名的海上花园。",
    history:
      "厦门是中国最早实行对外开放政策的四个经济特区之一，两岸交流合作的前沿。",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80"
  },
  {
    name: "昆明市",
    pinyin: "kunming",
    lat: 25.0406,
    lng: 102.7122,
    population: "846万人",
    desc: "云南省省会，因四季如春，被称为“春城”。",
    history: "昆明是国家历史文化名城，拥有石林等世界自然遗产。",
    image: "https://images.unsplash.com/photo-1558005137-d9619a5c539f?w=800&q=80"
  },
  {
    name: "贵阳市",
    pinyin: "guiyang",
    lat: 26.647,
    lng: 106.6302,
    population: "598万人",
    desc: "贵州省省会，中国大数据中心。",
    history: "贵阳因位于境内贵山之南而得名，是西南地区重要的交通通信枢纽。",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
  },
  {
    name: "南宁市",
    pinyin: "nanning",
    lat: 22.817,
    lng: 108.3665,
    population: "874万人",
    desc: "广西壮族自治区首府，被称为“绿城”。",
    history: "南宁是古百越人的聚居地，中国东盟博览会永久举办地。",
    image: "https://images.unsplash.com/photo-1537531383496-f4749b8032cf?w=800&q=80"
  },
  {
    name: "福州市",
    pinyin: "fuzhou",
    lat: 26.0745,
    lng: 119.2965,
    population: "829万人",
    desc: "福建省省会，别称“榕城”。",
    history: "福州是国家历史文化名城，近代中国最早开放的五个通商口岸之一。",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80"
  },
  {
    name: "南昌市",
    pinyin: "nanchang",
    lat: 28.682,
    lng: 115.8579,
    population: "625万人",
    desc: "江西省省会，英雄城。",
    history: "南昌是八一军旗升起的地方，新中国第一架飞机诞生于此。",
    image: "https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=800&q=80"
  },
  {
    name: "石家庄市",
    pinyin: "shijiazhuang",
    lat: 38.0428,
    lng: 114.5149,
    population: "1123万人",
    desc: "河北省省会，被称为“火车拉来的城市”。",
    history: "石家庄西柏坡是“新中国从这里走来”的革命圣地。",
    image: "https://images.unsplash.com/photo-1552689796-82d7f980224b?w=800&q=80"
  },
  {
    name: "太原市",
    pinyin: "taiyuan",
    lat: 37.8706,
    lng: 112.5489,
    population: "530万人",
    desc: "山西省省会，古称晋阳，龙城。",
    history: "太原拥有2500多年建城史，是唐王朝发祥地。",
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80"
  },
  {
    name: "呼和浩特市",
    pinyin: "huhehaote",
    lat: 40.8415,
    lng: 111.7492,
    population: "344万人",
    desc: "内蒙古自治区首府，意为“青色的城”。",
    history: "呼和浩特是国家历史文化名城，拥有大召寺等著名景点。",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
  },
  {
    name: "兰州市",
    pinyin: "lanzhou",
    lat: 36.0611,
    lng: 103.8343,
    population: "435万人",
    desc: "甘肃省省会，黄河穿城而过。",
    history: "兰州是古丝绸之路重镇，也是西部重要的工业基地。",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80"
  },
  {
    name: "西宁市",
    pinyin: "xining",
    lat: 36.6171,
    lng: 101.7782,
    population: "246万人",
    desc: "青海省省会，青藏高原东方门户。",
    history: "西宁古称西平郡，是青藏高原人口唯一超过百万的中心城市。",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
  },
  {
    name: "银川市",
    pinyin: "yinchuan",
    lat: 38.4872,
    lng: 106.2309,
    population: "285万人",
    desc: "宁夏回族自治区首府，塞上湖城。",
    history: "银川是西夏王朝的首都，国家历史文化名城。",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
  },
  {
    name: "乌鲁木齐市",
    pinyin: "wulumuqi",
    lat: 43.8256,
    lng: 87.6168,
    population: "405万人",
    desc: "新疆维吾尔自治区首府，亚心之都。",
    history: "乌鲁木齐意为“优美的牧场”，是世界上距离海洋最远的大城市。",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80"
  },
  {
    name: "拉萨市",
    pinyin: "lasa",
    lat: 29.6525,
    lng: 91.1717,
    population: "86万人",
    desc: "西藏自治区首府，日光城。",
    history: "拉萨拥有布达拉宫、大昭寺等世界文化遗产，是藏传佛教圣地。",
    image: "https://images.unsplash.com/photo-1461823385004-d7660947a7c0?w=800&q=80"
  },
  {
    name: "海口市",
    pinyin: "haikou",
    lat: 20.0174,
    lng: 110.3492,
    population: "287万人",
    desc: "海南省省会，椰城。",
    history: "海口是国家“一带一路”战略支点城市，海南自由贸易港核心城市。",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80"
  },
  {
    name: "泉州市",
    pinyin: "quanzhou",
    lat: 24.8741,
    lng: 118.6757,
    population: "878万人",
    desc: "福建省地级市，宋元中国的世界海洋商贸中心。",
    history: "泉州是联合国教科文组织认定的“海上丝绸之路”起点。",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80"
  },
  {
    name: "温州市",
    pinyin: "wenzhou",
    lat: 27.9943,
    lng: 120.6994,
    population: "957万人",
    desc: "浙江省地级市，中国数学家的摇篮。",
    history: "温州是中国民营经济发展的先发地区与改革开放的前沿阵地。",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80"
  },
  {
    name: "嘉兴市",
    pinyin: "jiaxing",
    lat: 30.7539,
    lng: 120.7585,
    population: "540万人",
    desc: "浙江省地级市，中国共产党的诞生地。",
    history: "嘉兴南湖红船是党的摇篮，也是马家浜文化的发祥地。",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80"
  },
  {
    name: "绍兴市",
    pinyin: "shaoxing",
    lat: 30.0028,
    lng: 120.5861,
    population: "527万人",
    desc: "浙江省地级市，水乡、桥乡、酒乡、书法之乡。",
    history: "绍兴是鲁迅故乡，拥有2500多年建城史。",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80"
  },
  {
    name: "常州市",
    pinyin: "changzhou",
    lat: 31.8105,
    lng: 119.9745,
    population: "527万人",
    desc: "江苏省地级市，近代工业发祥地。",
    history: "常州有“中吴要辅，八邑名都”之称。",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80"
  },
  {
    name: "南通市",
    pinyin: "nantong",
    lat: 31.9802,
    lng: 120.8943,
    population: "772万人",
    desc: "江苏省地级市，中国近代第一城。",
    history: "南通集“黄金海岸”与“黄金水道”优势于一身。",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80"
  },
  {
    name: "烟台市",
    pinyin: "yantai",
    lat: 37.4635,
    lng: 121.4479,
    population: "710万人",
    desc: "山东省地级市，人间仙境。",
    history: "烟台是秦始皇东巡留下的“之罘”胜地。",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80"
  },
  {
    name: "珠海市",
    pinyin: "zhuhai",
    lat: 22.2707,
    lng: 113.5767,
    population: "243万人",
    desc: "广东省地级市，百岛之市。",
    history: "珠海是中国最早设立的四个经济特区之一，港珠澳大桥连接点。",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80"
  },
  {
    name: "洛阳市",
    pinyin: "luoyang",
    lat: 34.6181,
    lng: 112.454,
    population: "705万人",
    desc: "河南省地级市，牡丹花城。",
    history: "洛阳是十三朝古都，丝绸之路的东方起点之一。",
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80"
  },
];

// Export to window object for usage in other modules
window.cityData = cityData;
