// 게임 데이터: 작물, 동물, 가공품, 설비, 자원, 공장, 마트, 직원, 임원, 거래처, 라이벌. 가격 단위는 G(골드), 시간은 초.
export const DAY = 60;                        // 하루 길이(초)
export const DAYS_PER_WEEK = 5;               // 1주 = 5일
export const WEEKS_PER_STAGE = 20;            // 단계당 20주 (1단계 중소기업 20주 → 2단계 대기업 20주)
export const DIFFS = {
  easy:   { name: '여유롭게', tl: DAY * DAYS_PER_WEEK * WEEKS_PER_STAGE * 2, rival: 0.78 },
  normal: { name: '보통',     tl: DAY * DAYS_PER_WEEK * WEEKS_PER_STAGE * 2, rival: 1.0 },
  hard:   { name: '도전',     tl: DAY * DAYS_PER_WEEK * WEEKS_PER_STAGE * 2, rival: 1.22 },
};
export const LEVELS = [0, 300, 1000, 2800, 6500, 14000, 28000, 50000, 90000, 160000, 280000, 450000];   // 누적 매출로 기업 레벨 결정

// 분류(시세·거래처 취향·클리어 루트에 사용)
export const CATS = {
  veg: '채소', fruit: '과일', grain: '곡물', egg: '달걀', dairy: '유제품', wool: '털·실', honey: '꿀',
  bakery: '빵·과자', preserve: '잼·절임', drink: '주스', meal: '요리', craft: '공예', other: '기타',
  fish: '수산물', resource: '원자재', textile: '의류', tech: '전자·약품', heavy: '철강·선박', food: '가공식료품',
};

// 작물: seed 씨앗값, grow 자라는 시간, yield 수확량, water 필요한 물 주기 횟수, lv 해금 레벨
export const CROPS = {
  lettuce:   { name: '상추',   seed: 5,  grow: 36,  yield: 1, water: 1, lv: 0, price: 16, cat: 'veg',   shelf: 240,  energy: 8,  color: '#6bbf4a' },
  carrot:    { name: '당근',   seed: 8,  grow: 54,  yield: 2, water: 1, lv: 0, price: 14, cat: 'veg',   shelf: 480,  energy: 10, color: '#f28c28' },
  potato:    { name: '감자',   seed: 10, grow: 72,  yield: 2, water: 1, lv: 1, price: 20, cat: 'veg',   shelf: 900,  energy: 14, color: '#c9a66b' },
  corn:      { name: '옥수수', seed: 14, grow: 96,  yield: 3, water: 2, lv: 1, price: 18, cat: 'grain', shelf: 400,  energy: 14, color: '#f5d442' },
  wheat:     { name: '밀',     seed: 12, grow: 80,  yield: 4, water: 1, lv: 1, price: 12, cat: 'grain', shelf: 1200, energy: 0,  color: '#e3c26a' },
  tomato:    { name: '토마토', seed: 18, grow: 90,  yield: 3, water: 2, lv: 2, price: 26, cat: 'veg',   shelf: 360,  energy: 12, color: '#e0443a' },
  sunflower: { name: '해바라기', seed: 25, grow: 110, yield: 3, water: 2, lv: 2, price: 24, cat: 'other', shelf: 800,  energy: 6,  color: '#f2c200' },
  strawberry:{ name: '딸기',   seed: 30, grow: 120, yield: 3, water: 2, lv: 3, price: 44, cat: 'fruit', shelf: 280,  energy: 12, color: '#e5486a' },
  pumpkin:   { name: '호박',   seed: 40, grow: 150, yield: 2, water: 2, lv: 3, price: 90, cat: 'veg',   shelf: 900,  energy: 16, color: '#f0922b' },
  grape:     { name: '포도',   seed: 60, grow: 180, yield: 4, water: 2, lv: 4, price: 60, cat: 'fruit', shelf: 360,  energy: 14, color: '#7a4bb0' },
};

// 동물 주택. 동물은 먹이를 주면 제품을 만들어요. 모두 잡거나 팔지 않고 함께 지내요.
export const HOUSES = {
  coop:  { name: '닭장',     animal: '닭',   build: 250,  lv: 0, animalCost: 90,  prod: 'egg',     every: 36,  cap: 4, icon: 'egg' },
  pond:  { name: '오리 연못', animal: '오리', build: 500,  lv: 2, animalCost: 160, prod: 'duckegg', every: 32,  cap: 4, icon: 'egg' },
  cow:   { name: '외양간',   animal: '젖소', build: 900,  lv: 2, animalCost: 500, prod: 'milk',    every: 26,  cap: 4, icon: 'milk' },
  goat:  { name: '염소 우리', animal: '염소', build: 800,  lv: 3, animalCost: 380, prod: 'goatmilk',every: 48,  cap: 4, icon: 'milk' },
  hive:  { name: '벌통 마당', animal: '벌통', build: 600,  lv: 3, animalCost: 220, prod: 'honey',   every: 78,  cap: 4, icon: 'honey' },
  sheep: { name: '양 우리',   animal: '양',   build: 1000, lv: 4, animalCost: 420, prod: 'wool',    every: 90,  cap: 4, icon: 'wool' },
};
export const FEED = { price: 4, cat: 'other' };

// 모든 물건(작물 제외). price 기본 판매가, shelf 신선 유지 시간, energy 먹었을 때 회복 체력
export const ITEMS = {
  egg:      { name: '달걀',       cat: 'egg',      price: 18,  shelf: 500,  energy: 14 },
  duckegg:  { name: '오리알',     cat: 'egg',      price: 24,  shelf: 500,  energy: 16 },
  milk:     { name: '우유',       cat: 'dairy',    price: 30,  shelf: 200,  energy: 16 },
  goatmilk: { name: '염소젖',     cat: 'dairy',    price: 34,  shelf: 220,  energy: 16 },
  wool:     { name: '양털',       cat: 'wool',     price: 55,  shelf: 3000, energy: 0 },
  honey:    { name: '꿀',         cat: 'honey',    price: 70,  shelf: 6000, energy: 20 },
  butter:   { name: '버터',       cat: 'dairy',    price: 95,  shelf: 900,  energy: 22 },
  yogurt:   { name: '요거트',     cat: 'dairy',    price: 90,  shelf: 500,  energy: 24 },
  cheese:   { name: '치즈',       cat: 'dairy',    price: 185, shelf: 1500, energy: 30 },
  goatcheese:{ name: '염소치즈',  cat: 'dairy',    price: 210, shelf: 1500, energy: 30 },
  icecream: { name: '아이스크림', cat: 'dairy',    price: 260, shelf: 600,  energy: 34 },
  flour:    { name: '밀가루',     cat: 'grain',    price: 26,  shelf: 3000, energy: 0 },
  cornmeal: { name: '옥수수가루', cat: 'grain',    price: 36,  shelf: 3000, energy: 0 },
  bread:    { name: '빵',         cat: 'bakery',   price: 120, shelf: 400,  energy: 30 },
  cookie:   { name: '쿠키',       cat: 'bakery',   price: 60,  shelf: 900,  energy: 20 },
  honeycookie:{ name: '벌꿀 쿠키', cat: 'bakery',  price: 85,  shelf: 900,  energy: 24 },
  pie:      { name: '호박파이',   cat: 'bakery',   price: 390, shelf: 500,  energy: 40 },
  tart:     { name: '딸기 타르트', cat: 'bakery',  price: 190, shelf: 400,  energy: 34 },
  cornbread:{ name: '옥수수빵',   cat: 'bakery',   price: 130, shelf: 450,  energy: 30 },
  strawjam: { name: '딸기잼',     cat: 'preserve', price: 240, shelf: 3000, energy: 20 },
  grapejam: { name: '포도잼',     cat: 'preserve', price: 320, shelf: 3000, energy: 22 },
  sauce:    { name: '토마토소스', cat: 'preserve', price: 140, shelf: 2400, energy: 14 },
  pickle:   { name: '당근 피클',  cat: 'preserve', price: 75,  shelf: 2400, energy: 10 },
  grapejuice:{ name: '포도주스',  cat: 'drink',    price: 210, shelf: 700,  energy: 26 },
  tomatojuice:{ name: '토마토주스', cat: 'drink',  price: 100, shelf: 600,  energy: 20 },
  yarn:     { name: '양모실',     cat: 'craft',    price: 190, shelf: 6000, energy: 0 },
  scarf:    { name: '털목도리',   cat: 'craft',    price: 720, shelf: 6000, energy: 0 },
  oil:      { name: '해바라기유', cat: 'other',    price: 130, shelf: 3000, energy: 0 },
  salad:    { name: '샐러드',     cat: 'meal',     price: 60,  shelf: 240,  energy: 22 },
  fries:    { name: '감자튀김',   cat: 'meal',     price: 90,  shelf: 300,  energy: 26 },
  omelet:   { name: '오믈렛',     cat: 'meal',     price: 130, shelf: 300,  energy: 32 },
  pizza:    { name: '피자',       cat: 'meal',     price: 640, shelf: 450,  energy: 44 },
  custard:  { name: '오리알 커스타드 크림', cat: 'bakery', price: 95, shelf: 600, energy: 28 },
  braised_duckegg: { name: '오리알 장조림', cat: 'meal', price: 155, shelf: 1200, energy: 34 },
  fish:     { name: '싱싱한 생선', cat: 'fish',    price: 32,  shelf: 280,  energy: 14 },
  shrimp:   { name: '왕새우',     cat: 'fish',     price: 58,  shelf: 260,  energy: 18 },
  tuna:     { name: '참치',       cat: 'fish',     price: 140, shelf: 320,  energy: 26 },
  wood:     { name: '원목',       cat: 'resource', price: 24,  shelf: 99999, energy: 0 },
  iron:     { name: '철광석',     cat: 'resource', price: 38,  shelf: 99999, energy: 0 },
  coal:     { name: '석탄',       cat: 'resource', price: 32,  shelf: 99999, energy: 0 },
  silicon:  { name: '규소·희토류', cat: 'resource', price: 65, shelf: 99999, energy: 0 },
  crude:    { name: '원유',       cat: 'resource', price: 55,  shelf: 99999, energy: 0 },
  cloth:    { name: '면직물',     cat: 'textile',  price: 115, shelf: 99999, energy: 0 },
  coat:     { name: '고급 코트',  cat: 'textile',  price: 440, shelf: 99999, energy: 0 },
  canned_fish: { name: '생선 통조림', cat: 'food', price: 165, shelf: 99999, energy: 25 },
  snack_pack:  { name: '종합 간식세트', cat: 'food', price: 350, shelf: 99999, energy: 36 },
  herbal_med:  { name: '천연 감기약', cat: 'tech', price: 285, shelf: 99999, energy: 45 },
  vitamin:     { name: '프리미엄 영양제', cat: 'tech', price: 540, shelf: 99999, energy: 60 },
  steel_beam:  { name: '강철 빔',  cat: 'heavy',   price: 250, shelf: 99999, energy: 0 },
  alloy:       { name: '특수 합금', cat: 'heavy',  price: 590, shelf: 99999, energy: 0 },
  chip:        { name: '반도체 칩', cat: 'tech',   price: 490, shelf: 99999, energy: 0 },
  smartphone:  { name: '스마트폰',  cat: 'tech',   price: 1280, shelf: 99999, energy: 0 },
  hull:        { name: '선박 선체', cat: 'heavy',  price: 960, shelf: 99999, energy: 0 },
  cargo_ship:  { name: '대형 화물선', cat: 'heavy', price: 2850, shelf: 99999, energy: 0 },
  feed:     { name: '사료',       cat: 'other',    price: 4,   shelf: 99999, energy: 0, noSell: true },
  box:      { name: '택배 상자',  cat: 'other',    price: 6,   shelf: 99999, energy: 0, noSell: true },
  bait:     { name: '낚시 미끼',  cat: 'other',    price: 8,   shelf: 99999, energy: 0, noSell: true },
};
for (const [id, c] of Object.entries(CROPS)) ITEMS[id] = { name: c.name, cat: c.cat, price: c.price, shelf: c.shelf, energy: c.energy, crop: true };

// 가공 설비와 요리법. in: 재료, out: [물건, 개수], time: 걸리는 시간(초)
export const MACHINES = {
  mill:    { name: '제분소',     cost: 400,  lv: 1 },
  salad:   { name: '샐러드 조리대', cost: 350, lv: 1 },
  oven:    { name: '오븐',       cost: 800, lv: 2 },
  dairy:   { name: '치즈 공방',  cost: 900, lv: 2 },
  jam:     { name: '잼 솥',      cost: 800,  lv: 2 },
  press:   { name: '기름 짜개',  cost: 700,  lv: 2 },
  juice:   { name: '주스기',     cost: 1000, lv: 3 },
  kitchen: { name: '주방',       cost: 900,  lv: 3 },
  loom:    { name: '방적기',     cost: 1200, lv: 4 },
};
export const RECIPES = {
  flour:     { m: 'mill',    in: { wheat: 3 },                       out: ['flour', 2],      time: 24 },
  cornmeal:  { m: 'mill',    in: { corn: 3 },                        out: ['cornmeal', 2],   time: 24 },
  salad:     { m: 'salad',   in: { lettuce: 2, tomato: 1, carrot: 1 }, out: ['salad', 2],     time: 20 },
  bread:     { m: 'oven',    in: { flour: 2 },                       out: ['bread', 1],      time: 30 },
  cookie:    { m: 'oven',    in: { flour: 1, butter: 1, egg: 1 },    out: ['cookie', 3],     time: 36 },
  honeycookie:{ m: 'oven',   in: { flour: 1, butter: 1, honey: 1 },  out: ['honeycookie', 3], time: 40 },
  cornbread: { m: 'oven',    in: { cornmeal: 2, egg: 1 },            out: ['cornbread', 1],  time: 32 },
  pie:       { m: 'oven',    in: { pumpkin: 1, flour: 1, butter: 1 }, out: ['pie', 1],       time: 50 },
  tart:      { m: 'oven',    in: { strawberry: 2, flour: 1, butter: 1 }, out: ['tart', 2],   time: 46 },
  butter:    { m: 'dairy',   in: { milk: 2 },                        out: ['butter', 1],     time: 28 },
  yogurt:    { m: 'dairy',   in: { milk: 2 },                        out: ['yogurt', 1],     time: 26 },
  cheese:    { m: 'dairy',   in: { milk: 3 },                        out: ['cheese', 1],     time: 56 },
  goatcheese:{ m: 'dairy',   in: { goatmilk: 3 },                    out: ['goatcheese', 1], time: 56 },
  icecream:  { m: 'dairy',   in: { milk: 2, honey: 1 },              out: ['icecream', 1],   time: 40 },
  strawjam:  { m: 'jam',     in: { strawberry: 3 },                  out: ['strawjam', 1],   time: 40 },
  grapejam:  { m: 'jam',     in: { grape: 3 },                       out: ['grapejam', 1],   time: 44 },
  sauce:     { m: 'jam',     in: { tomato: 3 },                      out: ['sauce', 1],      time: 34 },
  pickle:    { m: 'jam',     in: { carrot: 3 },                      out: ['pickle', 1],     time: 26 },
  grapejuice:{ m: 'juice',   in: { grape: 2 },                       out: ['grapejuice', 1], time: 34 },
  tomatojuice:{ m: 'juice',  in: { tomato: 2 },                      out: ['tomatojuice', 1], time: 28 },
  oil:       { m: 'press',   in: { sunflower: 3 },                   out: ['oil', 1],        time: 30 },
  fries:     { m: 'kitchen', in: { potato: 2, oil: 1 },              out: ['fries', 3],      time: 36 },
  omelet:    { m: 'kitchen', in: { egg: 2, milk: 1 },                out: ['omelet', 1],     time: 28 },
  pizza:     { m: 'kitchen', in: { flour: 2, cheese: 1, sauce: 1 },  out: ['pizza', 1],      time: 60 },
  yarn:      { m: 'loom',    in: { wool: 2 },                        out: ['yarn', 1],       time: 44 },
  scarf:     { m: 'loom',    in: { yarn: 2 },                        out: ['scarf', 1],      time: 70 },
  custard:   { m: 'dairy',   in: { duckegg: 2, milk: 1 },            out: ['custard', 2],    time: 28 },
  braised_duckegg: { m: 'kitchen', in: { duckegg: 3, carrot: 1 },    out: ['braised_duckegg', 1], time: 30 },
};
export const MACHINE_UPGRADE = [0, 0.9, 1.6];   // 배치 크기 업그레이드 비용 배수(설비 가격 기준) — 1단계 구입, 2단계 x2, 3단계 x4
export const BATCH = [1, 2, 4];

// 설비·업그레이드: 레벨(lv)과 비용(단계별 cost)
export const UPGRADES = {
  can:      { name: '물뿌리개 확장', desc: '한 번에 담는 물 양', steps: [{ v: 6, cost: 0, lv: 0 }, { v: 12, cost: 150, lv: 0 }, { v: 24, cost: 500, lv: 2 }, { v: 48, cost: 1500, lv: 4 }] },
  pack:     { name: '배낭·수레', desc: '들고 다닐 수 있는 양', steps: [{ v: 20, cost: 0, lv: 0 }, { v: 40, cost: 200, lv: 0 }, { v: 70, cost: 800, lv: 3 }, { v: 120, cost: 2500, lv: 5 }] },
  store:    { name: '창고 확장', desc: '창고에 쌓을 수 있는 양', steps: [{ v: 60, cost: 0, lv: 0 }, { v: 150, cost: 400, lv: 1 }, { v: 320, cost: 1500, lv: 3 }, { v: 600, cost: 4000, lv: 5 }] },
  cold:     { name: '냉장 창고', desc: '창고 안 물건이 2배 오래 신선해요', steps: [{ v: 0, cost: 0, lv: 0 }, { v: 1, cost: 1800, lv: 3 }] },
  sprinkler:{ name: '스프링클러', desc: '밭 6칸에 자동으로 물을 줘요', steps: [{ v: 0, cost: 0, lv: 0 }, { v: 1, cost: 250, lv: 1 }, { v: 2, cost: 250, lv: 1 }, { v: 3, cost: 250, lv: 1 }, { v: 4, cost: 250, lv: 2 }, { v: 5, cost: 250, lv: 2 }, { v: 6, cost: 250, lv: 2 }] },
  tractor:  { name: '트랙터', desc: '농장 일꾼이 더 빨리 일해요', steps: [{ v: 0, cost: 0, lv: 0 }, { v: 1, cost: 6000, lv: 5 }] },
  combine:  { name: '수확기', desc: '다 자란 작물을 자동으로 거둬요', steps: [{ v: 0, cost: 0, lv: 0 }, { v: 1, cost: 9000, lv: 6 }] },
  feeder:   { name: '자동 급식기', desc: '동물 먹이를 자동으로 채워요', steps: [{ v: 0, cost: 0, lv: 0 }, { v: 1, cost: 1200, lv: 3 }] },
  milker:   { name: '자동 수거기', desc: '동물이 만든 제품을 자동으로 모아요', steps: [{ v: 0, cost: 0, lv: 0 }, { v: 1, cost: 1800, lv: 4 }] },
  truck:    { name: '트럭', desc: '배송 기사가 일할 수 있어요', steps: [{ v: 0, cost: 0, lv: 0 }, { v: 1, cost: 3500, lv: 4 }] },
  computer: { name: '컴퓨터·포장대', desc: '인터넷 주문을 받고 포장해요', steps: [{ v: 0, cost: 0, lv: 0 }, { v: 1, cost: 1500, lv: 3 }] },
};
export const PLOT_PACKS = [{ n: 6, cost: 0 }, { n: 9, cost: 120 }, { n: 12, cost: 200 }, { n: 15, cost: 300 }, { n: 18, cost: 450 }, { n: 21, cost: 650 }, { n: 24, cost: 900 }, { n: 27, cost: 1300 }, { n: 30, cost: 1800 }, { n: 33, cost: 2400 }, { n: 36, cost: 3200 }];

// 직원: wage 일당, fee 고용비, max 최대 인원
export const WORKERS = {
  farmhand: { name: '농장 일꾼',   desc: '씨앗 심기·물 주기·수확을 도와요', wage: 40, fee: 120, max: 6, lv: 0 },
  rancher:  { name: '목장 도우미', desc: '먹이 주기와 제품 모으기를 도와요', wage: 45, fee: 200, max: 3, lv: 2 },
  artisan:  { name: '가공 기술자', desc: '자동 제작으로 설정한 설비를 돌려요', wage: 55, fee: 300, max: 4, lv: 3 },
  driver:   { name: '배송 기사',   desc: '거래처 납품·마트 납품·시장 위탁 판매 (트럭 필요)', wage: 60, fee: 250, max: 2, lv: 4 },
  online:   { name: '온라인 매니저', desc: '인터넷 주문을 자동으로 포장해요', wage: 60, fee: 400, max: 2, lv: 4 },
  sales:    { name: '영업 담당',   desc: '거래처 가격과 인터넷 주문이 늘어요', wage: 70, fee: 500, max: 2, lv: 3 },
  fisher:   { name: '전문 어부',   desc: '호수·바다에서 자동으로 생선·새우를 잡아요', wage: 65, fee: 350, max: 3, lv: 2 },
  miner:    { name: '숙련 광부',   desc: '광산에서 철광석·석탄·규소를 자동으로 캐요', wage: 75, fee: 450, max: 3, lv: 3 },
  lumber:   { name: '전문 벌목꾼', desc: '숲에서 원목을 자동으로 벌목해요', wage: 55, fee: 300, max: 3, lv: 2 },
  driller:  { name: '석유 시추공', desc: '유전에서 원유를 자동으로 시추해요', wage: 95, fee: 700, max: 3, lv: 5 },
  factory_eng: { name: '공장 엔지니어', desc: '건설한 공장의 자동 생산 속도를 높여요', wage: 110, fee: 900, max: 4, lv: 5 },
  mart_mgr: { name: '마트 지점장', desc: '소형·대형 마트의 일일 판매량을 크게 늘려요', wage: 120, fee: 1000, max: 2, lv: 5 },
};

// 임원(2단계 대기업 경쟁에서 해금): 위임 경영으로 대규모 자동화
export const EXECUTIVES = {
  coo: { name: '생산 총괄 임원(COO)', desc: '농장·채집·공장 생산 효율 +35% 및 자동 보충 위임', wage: 320, fee: 4500, lv: 7 },
  cmo: { name: '유통·마케팅 임원(CMO)', desc: '마트·거래처·수산물 시장 매출 +30% 자동 위임', wage: 340, fee: 4800, lv: 7 },
  cfo: { name: '재무·투자 임원(CFO)', desc: '매일 보유 현금 2% 투자 수익 + 임원·직원 유지비 -20%', wage: 360, fee: 5200, lv: 7 },
  cso: { name: '글로벌 협상 임원(CSO)', desc: '국제 기업 네고 성공률·보너스 +25%, 자동 계약 관리', wage: 380, fee: 5500, lv: 7 },
};

// 거래처: 마을에서 직접 찾아가야 해요. likes 선호 분류, prem 가격 배수
export const CLIENTS = [
  { id: 'diner', name: '초록 식당',   likes: ['veg', 'egg', 'dairy', 'meal'], prem: 1.25, minTrust: 0 },
  { id: 'cafe',  name: '달달 카페',   likes: ['dairy', 'bakery', 'drink', 'fruit'], prem: 1.3, minTrust: 0 },
  { id: 'school',name: '햇살 학교 급식', likes: ['veg', 'fruit', 'dairy', 'egg'], prem: 1.15, minTrust: 0 },
  { id: 'bakery',name: '바삭 빵집',   likes: ['grain', 'dairy', 'egg', 'fruit', 'bakery'], prem: 1.3, minTrust: 1 },
  { id: 'hotel', name: '그랜드 호텔', likes: ['meal', 'bakery', 'preserve', 'dairy', 'drink'], prem: 1.5, minTrust: 2 },
  { id: 'seafood_rest', name: '호수 횟집', likes: ['fish', 'meal', 'food'], prem: 1.35, minTrust: 1 },
  { id: 'dept',  name: '북부 백화점', likes: ['textile', 'craft', 'food', 'tech'], prem: 1.45, minTrust: 2 },
  { id: 'tech_mart', name: '미래 테크몰', likes: ['tech', 'heavy'], prem: 1.5, minTrust: 3 },
];
export const MART = { id: 'mart', name: '해피 마트', premium: 0.92, lv: 2 };

// 선박(통통배 → 어선 → 원양어선)
export const BOATS = [
  { id: 'none',   name: '맨손/낚싯대', cost: 0,     lv: 0, catchMult: 1,   deep: false, desc: '호숫가에서 기본 어획' },
  { id: 'tug',    name: '통통배',      cost: 1800,  lv: 2, catchMult: 2.2, deep: true,  desc: '수산물 시장 개방! 왕새우·참치 어획 가능' },
  { id: 'trawler',name: '중형 어선',   cost: 6500,  lv: 4, catchMult: 4.0, deep: true,  desc: '대량 어획 및 수산물 시장 시세 +15%' },
  { id: 'vessel', name: '원양 어선',   cost: 18000, lv: 6, catchMult: 7.0, deep: true,  desc: '최고급 원양 수산업, 어획량 극대화' },
];

// 내 마트 창업 (소형 마트 → 대형 마트)
export const MY_MARTS = [
  { id: 'none', name: '미개설', cost: 0, lv: 0, cap: 0, mult: 1.0, desc: '아직 마트를 차리지 않았어요' },
  { id: 'mini', name: '소형 마트', cost: 3200, lv: 3, cap: 18, mult: 1.22, desc: '농산물·가공품·수산물을 자동 진열 판매해요' },
  { id: 'mega', name: '대형 마트', cost: 16000, lv: 6, cap: 60, mult: 1.42, desc: '공산품·전자제품까지 대규모 유통!' },
];

// 물류 창고 (2단계 대기업 경쟁 및 대량 수출용)
export const WAREHOUSE_UP = [
  { lv: 0, name: '미건설', cost: 0, cap: 0, exportBonus: 1.0 },
  { lv: 1, name: '소형 물류 창고', cost: 4000, cap: 400, exportBonus: 1.12 },
  { lv: 2, name: '광역 물류 센터', cost: 12000, cap: 1000, exportBonus: 1.25 },
  { lv: 3, name: '글로벌 허브 창고', cost: 30000, cap: 2500, exportBonus: 1.45 },
];
export const OIL_FACILITY = { cost: 4500, lv: 4, name: '원유 시추 시설' };

// 공장 및 산업 제조
export const FACTORIES = {
  textile:     { name: '의류 공장',     cost: 2800, lv: 4, desc: '면직물과 고급 코트 생산' },
  food:        { name: '식료품 공장',   cost: 2400, lv: 3, desc: '생선 통조림·종합 간식 대량 제조' },
  pharma:      { name: '제약·바이오 공장', cost: 5500, lv: 5, desc: '천연 감기약·프리미엄 영양제' },
  steel:       { name: '제철소',        cost: 4800, lv: 5, desc: '강철 빔·특수 합금 제련' },
  electronics: { name: '전자제품 공장', cost: 8500, lv: 6, desc: '반도체 칩·스마트폰 조립' },
  shipyard:    { name: '조선소',        cost: 15000, lv: 7, desc: '선박 선체·대형 화물선 건조' },
};
export const FACTORY_RECIPES = {
  cloth:       { f: 'textile',     in: { wool: 1, wood: 1 },            out: ['cloth', 1],       time: 24 },
  coat:        { f: 'textile',     in: { cloth: 2, yarn: 1 },           out: ['coat', 1],        time: 36 },
  canned_fish: { f: 'food',        in: { fish: 2, iron: 1 },            out: ['canned_fish', 1], time: 22 },
  snack_pack:  { f: 'food',        in: { cookie: 2, custard: 1 },       out: ['snack_pack', 1],  time: 26 },
  herbal_med:  { f: 'pharma',      in: { honey: 1, crude: 1, lettuce: 2 }, out: ['herbal_med', 1], time: 30 },
  vitamin:     { f: 'pharma',      in: { herbal_med: 1, grapejuice: 1 }, out: ['vitamin', 1],    time: 36 },
  steel_beam:  { f: 'steel',       in: { iron: 2, coal: 2 },            out: ['steel_beam', 1],  time: 28 },
  alloy:       { f: 'steel',       in: { steel_beam: 1, silicon: 2 },   out: ['alloy', 1],       time: 40 },
  chip:        { f: 'electronics', in: { silicon: 2, crude: 1, coal: 1 }, out: ['chip', 1],      time: 34 },
  smartphone:  { f: 'electronics', in: { chip: 2, alloy: 1 },           out: ['smartphone', 1],  time: 48 },
  hull:        { f: 'shipyard',    in: { steel_beam: 2, wood: 3 },      out: ['hull', 1],        time: 45 },
  cargo_ship:  { f: 'shipyard',    in: { hull: 2, alloy: 1, chip: 1 },  out: ['cargo_ship', 1],  time: 75 },
};

// 국제 기업 (2단계 대기업 경쟁에서 소통 & 네고)
export const GLOBAL_CORPS = [
  { id: 'euro_food',     name: '유로 푸드 그룹',   region: '유럽',   likes: ['food', 'bakery', 'dairy', 'preserve'], basePay: 3200, diff: 1 },
  { id: 'pacific_tech',  name: '퍼시픽 테크놀로지', region: '북미',  likes: ['tech', 'textile'],                     basePay: 5500, diff: 2 },
  { id: 'atlantic_ship', name: '애틀랜틱 해운',     region: '대서양', likes: ['heavy', 'resource', 'fish'],           basePay: 6800, diff: 2 },
  { id: 'asia_bio',      name: '아시아 바이오 메드', region: '아시아', likes: ['tech', 'food', 'honey'],               basePay: 4800, diff: 2 },
];

// 라이벌: 1단계 중소기업 / 2단계 대기업
export const RIVALS = [
  { id: 'blue',  name: '푸른들 농장',   kind: ['grain', 'veg'],   icon: 'wheat' },
  { id: 'white', name: '하얀구름 목장', kind: ['dairy', 'egg'],   icon: 'milk' },
  { id: 'sweet', name: '달콤 농원',     kind: ['bakery', 'preserve', 'fruit'], icon: 'bread' },
  { id: 'click', name: '클릭팜',       kind: ['meal', 'drink', 'craft'], icon: 'box' },
  { id: 'sun',   name: '햇살 목장',     kind: ['honey', 'wool', 'dairy'], icon: 'sun' },
  { id: 'harbor',name: '푸른항구 수산', kind: ['fish', 'food'],   icon: 'fish' },
];
export const RIVALS_CORP = [
  { id: 'titan',  name: '타이탄 중공업',   kind: ['heavy', 'resource'], icon: 'steel' },
  { id: 'nova',   name: '노바 일렉트로닉스', kind: ['tech'],             icon: 'chip' },
  { id: 'grand',  name: '그랜드 리테일',   kind: ['food', 'textile'],   icon: 'mart' },
  { id: 'ocean',  name: '오션 글로벌',     kind: ['fish', 'heavy'],     icon: 'ship' },
  { id: 'nexus',  name: '넥서스 바이오',   kind: ['tech', 'dairy'],     icon: 'med' },
  { id: 'apex',   name: '에이펙스 종합상사', kind: ['bakery', 'meal', 'textile'], icon: 'box' },
];

// 시작할 때 고르는 특별 카드 (총 18종)
export const PERKS = [
  { id: 'dairy',   name: '낙농 장인',     desc: '유제품 판매가 +12%, 젖소 구입비 -20%' },
  { id: 'baker',   name: '제빵왕',        desc: '빵·과자 판매가 +12%, 오븐 가격 -25%' },
  { id: 'online',  name: '온라인 스타',   desc: '인터넷 주문이 25% 더 자주 들어와요' },
  { id: 'strong',  name: '튼튼한 일꾼',   desc: '최대 체력 +30, 체력 회복 +30%' },
  { id: 'cash',    name: '든든한 자금',   desc: '시작 자금 +800G' },
  { id: 'network', name: '인맥왕',        desc: '거래처 가격 +10%, 거래처 2곳을 이미 알고 시작' },
  { id: 'harvest', name: '풍년의 손',     desc: '작물 수확량 +15%' },
  { id: 'thrift',  name: '알뜰 경영',     desc: '직원 일당 -25%, 설비 가격 -10%' },
  { id: 'angler',  name: '바다의 사나이', desc: '낚시 어획 +35%, 통통배·수산물 판매가 +15%' },
  { id: 'miner',   name: '대지의 광부',   desc: '채굴·벌목·석유 채집 +30%, 채집 체력 소모 -25%' },
  { id: 'tycoon',  name: '공장왕',        desc: '공장 건설비 -20%, 공장 생산 속도 +25%' },
  { id: 'retail',  name: '유통의 신',     desc: '내 마트 개설비 -20%, 마트 매출 +20%' },
  { id: 'diplomat',name: '국제 협상가',   desc: '해외 기업 네고 보너스 +20%, 물류 창고 비용 -25%' },
  { id: 'sprinter',name: '질주 본능',     desc: '이동 속도 +20%, 달리기 체력 소모 -35%' },
  { id: 'chef',    name: '미식 셰프',     desc: '요리·오리알 가공품 가격 +20%, 음식 회복 +30%' },
  { id: 'investor',name: '벤처 투자자',   desc: '시작 자금 +400G, 매일 보유 현금의 3% 이자(최대 3000G)' },
  { id: 'mentor',  name: '인재 육성가',   desc: '직원·임원 고용비 -25%, 전체 직원 작업 속도 +20%' },
  { id: 'eco',     name: '자연 친화',     desc: '작물 성장 +15%, 창고 신선도 유지 1.5배' },
];

// 다양한 클리어 루트
export const ENDINGS = {
  agro:    { title: '🌾 농축산·미식 제국', desc: '최고급 농산물과 유제품·요리로 세계인의 입맛을 사로잡았어요!' },
  industry:{ title: '🏭 첨단 제조 재벌',   desc: '의류·철강·반도체·조선까지 아우르는 초일류 제조 그룹을 세웠어요!' },
  retail:  { title: '🏬 글로벌 유통 왕국', desc: '소형 마트에서 출발해 거대한 대형 마트·물류 제국을 완성했어요!' },
  marine:  { title: '⚓ 해양·자원 거물',   desc: '수산업과 광산·산림·에너지 자원을 석권한 자원 대기업이 되었어요!' },
  global:  { title: '🌐 초일류 종합 대기업', desc: '임원 위임 경영과 국제 협상으로 모든 산업을 제패한 전설의 기업가!' },
};

// 날씨와 시장 이벤트
export const WEATHER = [{ id: 'sun', name: '맑음', w: 5 }, { id: 'rain', name: '비', w: 2 }, { id: 'hot', name: '더운 날', w: 1.2 }, { id: 'cloud', name: '흐림', w: 2 }];
export const EVENTS = [
  { kind: 'cat', name: '마을 축제', text: '축제 때문에 {c} 수요가 늘었어요!', mult: 1.35 },
  { kind: 'cat', name: '건강 캠페인', text: '건강 캠페인으로 {c} 인기가 높아졌어요.', mult: 1.25 },
  { kind: 'cat', name: '풍작', text: '이웃 농장이 풍작이라 {c} 값이 내려갔어요.', mult: 0.78 },
  { kind: 'item', name: '품귀', text: '{i}이(가) 부족해 값이 올랐어요!', mult: 1.5 },
  { kind: 'item', name: '유행', text: '요즘 {i}이(가) 유행이에요.', mult: 1.35 },
];

export const itemName = (id) => (ITEMS[id] ? ITEMS[id].name : id);
export const levelOf = (rev) => { let l = 0; LEVELS.forEach((t, i) => { if (rev >= t) l = i; }); return l; };
