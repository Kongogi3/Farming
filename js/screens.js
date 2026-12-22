// 가게·창고·설비 같은 창(모달) 화면들. 각 함수는 { title, body } 를 돌려줘요. 화면은 G(게임 컨트롤러)를 통해 상태를 바꿔요.
import { h } from './util.js';
import * as D from './data.js';
import * as S from './sim.js';
import { iconOf } from './render.js';

const { ITEMS, CROPS, HOUSES, MACHINES, RECIPES, UPGRADES, WORKERS, CATS } = D;
export const G$ = (n) => Math.round(n).toLocaleString('ko-KR') + 'G';
export const mmss = (sec) => { sec = Math.max(0, Math.round(sec)); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; };
const icoCache = {};
export const ico = (G, id, size = 28) => { const key = id + size; if (!icoCache[key]) icoCache[key] = iconOf(G.art, id).toDataURL(); return h('img', { class: 'ico', src: icoCache[key], width: size, height: size, alt: '' }); };
const btn = (label, fn, cls = '', dis = false) => h('button', { class: 'b ' + cls + (dis ? ' off' : ''), onclick: (e) => { e.stopPropagation(); if (!dis) fn(); } }, label);
const sec = (title, ...kids) => h('div', { class: 'sec' }, h('h3', null, title), ...kids);
const bar = (v, max, cls = '') => h('div', { class: 'meter ' + cls }, h('i', { style: { width: Math.max(0, Math.min(100, (v / max) * 100)) + '%' } }));
const row = (left, right, cls = '') => h('div', { class: 'row ' + cls }, h('div', { class: 'l' }, left), h('div', { class: 'r' }, right));
const note = (t) => h('p', { class: 'note' }, t);
const pct = (f) => Math.round(f * 100) + '%';
const trendMark = (s, id) => { const r = s.market.idx[id]; return r > 1.08 ? '▲' : r < 0.92 ? '▼' : '─'; };
const trendCls = (s, id) => { const r = s.market.idx[id]; return r > 1.08 ? 'up' : r < 0.92 ? 'down' : ''; };
const lvLock = (s, lv) => (lv > s.level ? ` (레벨 ${lv}에 열려요)` : '');

function capBars(G) {
  const s = G.s; return h('div', { class: 'caps' }, h('div', null, `🎒 배낭 ${S.total(s, 'pack')}/${S.cap(s, 'pack')}`, bar(S.total(s, 'pack'), S.cap(s, 'pack'))), h('div', null, `🏚️ 창고 ${S.total(s, 'store')}/${S.cap(s, 'store')}${s.up.cold ? ' ❄️' : ''}`, bar(S.total(s, 'store'), S.cap(s, 'store'))));
}
function stockRows(G, pool, buttons) {
  const s = G.s; const ids = Object.keys(s.inv[pool]).sort((a, b) => ITEMS[a].cat.localeCompare(ITEMS[b].cat)); if (!ids.length) return [note('비어 있어요.')];
  return ids.map((id) => { const n = S.count(s, pool, id); const f = S.avgFresh(s, pool, id); return row([ico(G, id), h('div', { class: 'nm' }, h('b', null, ITEMS[id].name), h('small', null, `${Math.round(n)}개 · 신선도 ${pct(f)}${ITEMS[id].noSell ? '' : ' · 약 ' + G$(S.unitPrice(s, id) * S.freshMult(f))}`), bar(f, 1, f < 0.35 ? 'bad' : ''))], buttons(id, n)); });
}

export const SCREENS = {
  // ---------- 창고 ----------
  barn(G) {
    const s = G.s; return { title: '🏚️ 창고', body: h('div', null, capBars(G),
      btn('🎒 → 🏚️ 배낭 물건 모두 맡기기', () => { const n = S.moveAll(s, 'pack', 'store'); G.say(n ? `${n}개를 창고에 맡겼어요.` : '맡길 물건이 없어요.', n > 0); }, 'pri'),
      sec('창고에 있는 물건', ...stockRows(G, 'store', (id, n) => h('div', { class: 'bs' }, btn('1', () => { S.moveItem(s, 'store', 'pack', id, 1); G.refresh(); }), btn('5', () => { S.moveItem(s, 'store', 'pack', id, 5); G.refresh(); }), btn('전부', () => { S.moveItem(s, 'store', 'pack', id, n); G.refresh(); })))),
      sec('배낭에 있는 물건', ...stockRows(G, 'pack', (id, n) => h('div', { class: 'bs' }, btn('1', () => { S.moveItem(s, 'pack', 'store', id, 1); G.refresh(); }), btn('전부', () => { S.moveItem(s, 'pack', 'store', id, n); G.refresh(); })))),
      note('창고가 가득 차면 일꾼이 거둔 작물을 둘 곳이 없어요. 오래 두면 상하니 잘 팔아 주세요.')) };
  },
  // ---------- 집 ----------
  home(G) {
    const s = G.s; const foods = []; for (const pool of ['pack', 'store']) for (const id of Object.keys(s.inv[pool])) if (ITEMS[id].energy > 0) foods.push([pool, id]);
    return { title: '🏠 내 집', body: h('div', null,
      row([h('b', null, '체력'), bar(s.p.stamina, s.p.maxSt)], `${Math.round(s.p.stamina)}/${s.p.maxSt}`), row([h('b', null, '피로'), bar(s.p.fatigue, 100, s.p.fatigue > 60 ? 'bad' : '')], s.p.sick > 0 ? '몸살!' : `${Math.round(s.p.fatigue)}%`),
      h('div', { class: 'grid2' }, btn('💤 쉬기', () => { S.setResting(s, !s.p.resting); G.close(); G.say(s.p.resting ? '쉬는 중... 움직이면 멈춰요.' : '쉬기를 멈췄어요.', true); }, ''), btn('🛏️ 푹 자기 (아침까지)', () => { G.sleep(); }, 'pri')),
      note('자면 체력이 가득 차고 몸살도 나아요. 대신 남은 하루 시간이 지나가요.'),
      S.onlineOn(s) ? btn(`💻 인터넷 주문 확인 (${s.online.orders.length}건)`, () => G.open('online'), 'sun') : note('컴퓨터·포장대를 장비상에서 사면 인터넷으로도 팔 수 있어요.'),
      sec('먹기', ...(foods.length ? foods.map(([pool, id]) => row([ico(G, id), h('div', { class: 'nm' }, h('b', null, ITEMS[id].name), h('small', null, `${pool === 'pack' ? '배낭' : '창고'} ${Math.round(S.count(s, pool, id))}개 · 체력 +${ITEMS[id].energy}`))], btn('먹기', () => { G.act(S.eat(s, id, pool)); }))) : [note('먹을 수 있는 음식이 없어요. 작물이나 가공품이 있으면 먹고 힘을 낼 수 있어요.')])),
      sec('내 농장 기록', ...statsRows(G))) };
  },
  // ---------- 인터넷 주문 ----------
  online(G) {
    const s = G.s; const o = s.online;
    return { title: '💻 인터넷 주문', body: h('div', null, row('평점', '⭐'.repeat(Math.round(o.rating)) + ` ${o.rating.toFixed(1)}`), row('택배 상자', `${Math.round(S.have(s, 'box'))}개`), row('배송 중', `${o.ship.length}건`),
      btn('📦 상자 5개 사기 (30G)', () => { G.act(S.buyItem(s, 'box', 5, 'pack')); }),
      sec('광고', h('div', { class: 'grid3' }, ...[1, 2, 3].map((l) => btn(['', '소 200G', '중 500G', '대 1,200G'][l], () => G.act(S.buyAds(s, l)), 'sun'))), note(s.t < o.adsUntil ? `광고 중! ${mmss(o.adsUntil - s.t)} 남음` : '광고를 하면 주문이 늘어요.')),
      sec(`받은 주문 ${o.orders.length}건`, ...(o.orders.length ? o.orders.map((ord) => { const ok = S.canPack(s, ord); return h('div', { class: 'card' }, ...ord.lines.map(([it, q]) => row([ico(G, it, 24), `${ITEMS[it].name} ×${q}`], h('span', { class: S.have(s, it) >= q ? 'ok' : 'no' }, `보유 ${Math.round(S.have(s, it))}`))), row(`보상 ${G$(ord.reward)}`, `기한 ${mmss(ord.due - s.t)}`), btn(ok ? '📦 포장해서 보내기' : '재료나 상자가 모자라요', () => { G.act(S.packOrder(s, ord.id)); }, ok ? 'pri' : '', !ok)); }) : [note('아직 주문이 없어요. 하루가 지나면 새 주문이 와요. 평점과 광고, 영업 직원이 주문을 늘려요.')]))) };
  },
  // ---------- 사육장 ----------
  house(G, p) {
    const s = G.s; const d = HOUSES[p.id]; const hh = s.houses[p.id]; const pi = ico(G, d.prod);
    if (!hh) return { title: `🏡 ${d.name}`, body: h('div', null, row('건설비', G$(d.build)), note(`${d.animal} 친구들이 지낼 집이에요${lvLock(s, d.lv)}. 동물들은 먹이를 먹고 ${ITEMS[d.prod].name}을(를) 만들어 줘요. 아이들도 안심하고 키울 수 있는 평화로운 목장이에요.`), btn('🔨 짓기', () => G.act(S.buildHouse(s, p.id)), 'pri', d.lv > s.level)) };
    return { title: `🏡 ${d.name}`, body: h('div', null, row(`${d.animal} 식구`, `${hh.animals}/${S.houseCap(hh)}마리`), row(['먹이', bar(hh.feed, S.feedCap(hh) || 1, hh.feed < 1 ? 'bad' : '')], `${hh.feed.toFixed(1)}/${S.feedCap(hh)}`), row([pi, ITEMS[d.prod].name + ' (모아 둔 것)'], `${Math.floor(hh.prod)}/12`),
      h('div', { class: 'grid2' }, btn('🌾 먹이 주기', () => G.act(S.feedHouse(s, p.id)), 'pri'), btn('🧺 모으기', () => G.act(S.collectHouse(s, p.id)), 'sun')),
      note(`사료 ${S.count(s, 'pack', 'feed')}개 보유(배낭). 사료는 종묘상에서 사요. 사료 1개로 ${ITEMS[d.prod].name} 2개를 만들 수 있어요.`),
      btn(`➕ ${d.animal} 식구 늘리기 (${G$(S.animalCost(s, p.id))})`, () => G.act(S.buyAnimal(s, p.id)), '', hh.animals >= S.houseCap(hh)),
      hh.lvl < 2 ? btn(`🏗️ 집 넓히기 → 8마리 (${G$(Math.round(d.build * 1.2))})`, () => G.act(S.upgradeHouse(s, p.id))) : note('집이 가장 넓은 상태예요.'),
      note(`한 마리가 약 ${d.every}초마다 하나씩 만들어요. 제품은 12개까지 쌓여요. 직원 '목장 도우미'나 '자동 수거기'가 대신 모아 줘요.`)) };
  },
  // ---------- 설비 ----------
  machine(G, p) {
    const s = G.s; const d = MACHINES[p.id]; const m = s.machines[p.id];
    if (!m) return { title: `⚙️ ${d.name}`, body: h('div', null, note(`재료를 가공해서 더 비싼 상품을 만들어요${lvLock(s, d.lv)}.`), row('가격', G$(S.machineCost(s, p.id))), btn('🔨 설치하기', () => G.act(S.buyMachine(s, p.id)), 'pri', d.lv > s.level), sec('만들 수 있는 것', ...Object.entries(RECIPES).filter(([, r]) => r.m === p.id).map(([id, r]) => recipeLine(G, id, r)))) };
    const b = S.batchOf(m); const arts = s.workers.artisan | 0;
    return { title: `⚙️ ${d.name} (x${b})`, body: h('div', null,
      m.job ? row(['작업 중: ', ico(G, RECIPES[m.job.rid].out[0], 24), ITEMS[RECIPES[m.job.rid].out[0]].name], `${Math.ceil(m.job.left)}초`) : note('쉬고 있어요. 만들 것을 고르세요.'),
      m.out ? h('div', { class: 'card' }, row([ico(G, m.out.item), `완성! ${ITEMS[m.out.item].name} ×${m.out.q}`], btn('가져오기', () => G.act(S.collectMachine(s, p.id)), 'pri'))) : null,
      sec('요리법', ...Object.entries(RECIPES).filter(([, r]) => r.m === p.id).map(([id, r]) => { const can = S.canCraft(s, p.id, id); return h('div', { class: 'card' }, recipeLine(G, id, r, b), h('div', { class: 'grid2' }, btn('▶ 만들기', () => G.act(S.startCraft(s, p.id, id)), 'pri', !can), arts ? btn(m.auto === id ? '✅ 자동 제작 중' : '🔁 자동 제작', () => { G.act(S.setAutoRecipe(s, p.id, m.auto === id ? null : id)); }, m.auto === id ? 'sun' : '') : btn('🔁 직원 필요', () => {}, '', true))); }) ),
      m.lvl < 2 ? btn(`📈 한 번에 ${D.BATCH[m.lvl + 1]}배로 늘리기 (${G$(S.upgradeMachineCost(s, p.id))})`, () => G.act(S.upgradeMachine(s, p.id))) : note('가장 큰 용량이에요.'),
      note('재료는 창고와 배낭에서 가져가요. 가공 기술자를 고용하면 자동 제작을 맡길 수 있어요.')) };
  },
  // ---------- 종묘상 ----------
  seedshop(G) {
    const s = G.s; const set = new Set(s.auto.crops);
    return { title: '🌱 종묘상', body: h('div', null,
      sec('사료·상자', h('div', { class: 'grid3' }, btn('사료 ×10 (40G)', () => G.act(S.buyItem(s, 'feed', 10, 'pack'))), btn('사료 ×30 (120G)', () => G.act(S.buyItem(s, 'feed', 30, 'pack'))), btn('상자 ×5 (30G)', () => G.act(S.buyItem(s, 'box', 5, 'pack')))), note('사서 배낭에 담아요. 창고에 맡겨 두면 목장 도우미가 써요.')),
      sec('내가 심을 씨앗', ...Object.entries(CROPS).map(([id, c]) => { const lock = c.lv > s.level; return h('div', { class: 'card seedrow' + (G.seed === id ? ' sel' : '') }, row([ico(G, id), h('div', { class: 'nm' }, h('b', null, c.name), h('small', null, `씨앗 ${c.seed}G · ${c.grow}초 · 수확 ${c.yield}개 · ${CATS[c.cat]} · 값 약 ${c.price}G${lock ? ' · 레벨 ' + c.lv : ''}`))], h('div', { class: 'bs' }, btn(G.seed === id ? '선택됨' : '선택', () => { G.seed = id; G.save(); G.refresh(); }, G.seed === id ? 'sun' : '', lock), btn(set.has(id) ? '🔁✔' : '🔁', () => { const l = new Set(s.auto.crops); if (l.has(id)) l.delete(id); else l.add(id); S.setAutoCrops(s, [...l]); G.refresh(); }, set.has(id) ? 'pri' : '', lock)))); }),
      note('🔁 표시한 작물(최대 3개)은 농장 일꾼이 자동으로 심어요. 수확물은 창고에 쌓여요.'))) };
  },
  // ---------- 장비상 ----------
  equip(G) {
    const s = G.s; const np = S.nextPlots(s);
    return { title: '🔧 장비상', body: h('div', null,
      sec('밭 넓히기', np ? row(`${np.n}칸으로 (지금 ${s.plots.filter((q) => q.u).length}칸)`, btn(G$(np.cost), () => G.act(S.buyPlots(s)), 'pri')) : note('밭이 가장 넓어요!')),
      sec('설비·업그레이드', ...Object.entries(UPGRADES).map(([k, u]) => { const n = S.upNext(s, k); const c = S.upCost(s, k); return row([h('div', { class: 'nm' }, h('b', null, `${u.name} ${S.upLevel(s, k) + 1 > u.steps.length - 1 ? '(최고)' : `Lv.${S.upLevel(s, k)}`}`), h('small', null, u.desc + (n ? ` → ${k === 'cold' || k === 'tractor' || k === 'combine' || k === 'feeder' || k === 'milker' || k === 'truck' || k === 'computer' ? '설치' : n.v}${lvLock(s, n.lv)}` : '')))], n ? btn(G$(c), () => G.act(S.buyUpgrade(s, k)), 'pri', n.lv > s.level) : h('span', { class: 'ok' }, '✔')); })),
      sec('가공 설비 (농장의 작업대 앞에서 설치해도 돼요)', ...Object.entries(MACHINES).map(([id, m]) => row([h('div', { class: 'nm' }, h('b', null, m.name), h('small', null, [...new Set(Object.values(RECIPES).filter((r) => r.m === id).map((r) => ITEMS[r.out[0]].name))].slice(0, 4).join(', ') + lvLock(s, m.lv)))], s.machines[id] ? h('span', { class: 'ok' }, '설치됨') : btn(G$(S.machineCost(s, id)), () => G.act(S.buyMachine(s, id)), 'pri', m.lv > s.level))))) };
  },
  // ---------- 직원 소개소 ----------
  hr(G) {
    const s = G.s; const hasTruck = (s.up.truck | 0) > 0;
    return { title: '🧑‍🌾 직원 소개소', body: h('div', null, row('오늘의 일당 합계', G$(S.wagesPerDay(s))), note('일당은 하루가 끝날 때 내요. 돈이 모자라면 직원들이 힘이 빠져 일이 느려져요.'),
      ...Object.entries(WORKERS).map(([id, w]) => { const n = s.workers[id] | 0; return h('div', { class: 'card' }, row([h('div', { class: 'nm' }, h('b', null, `${w.name} ${n}/${w.max}`), h('small', null, w.desc + lvLock(s, w.lv)))], h('div', { class: 'bs' }, btn(`고용 ${G$(w.fee)} (일당 ${S.wageOf(s, id)}G)`, () => G.act(S.hire(s, id)), 'pri', n >= w.max || w.lv > s.level), n ? btn('퇴사', () => G.act(S.fire(s, id)), 'bad') : null))); }),
      ((s.workers.driver | 0) > 0 && hasTruck) ? consignSection(G) : note('트럭을 사고 배송 기사를 고용하면 창고 물건을 시장에 대신 팔아 줘요(수수료 12%). 거래처·마트 납품도 맡아요.')) };
  },
  clinic(G) {
    const s = G.s; return { title: '🏥 병원', body: h('div', null, note('너무 무리하면 몸살이 나요. 체력이 바닥인데도 일하면 피로가 쌓여요.'), row('피로', `${Math.round(s.p.fatigue)}%${s.p.sick > 0 ? ' (몸살)' : ''}`), btn('💊 진료받기 (80G)', () => G.act(S.hospital(s)), 'pri')) };
  },
  // ---------- 시장 ----------
  market(G) {
    const s = G.s; const ids = Object.keys(s.inv.pack).filter((id) => !ITEMS[id].noSell); const total = ids.reduce((a, id) => a + S.unitPrice(s, id) * S.freshMult(S.avgFresh(s, 'pack', id)) * S.count(s, 'pack', id), 0);
    return { title: '🧺 시장', body: h('div', null, capBars(G), note('많이 팔수록 그 물건 값이 내려가요. 한동안 지나면 다시 올라요. 여러 가지를 나눠 팔고, 마트·거래처·인터넷도 활용해 보세요.'),
      ids.length ? btn(`🧺 전부 팔기 (약 ${G$(total)})`, () => { let t = 0; for (const id of ids) { const r = S.sellMarket(s, id, S.count(s, 'pack', id)); if (r.ok) t += r.money; } G.say(`+${G$(t)} 벌었어요!`, true); }, 'sun') : null,
      ...(ids.length ? ids.map((id) => { const n = S.count(s, 'pack', id); const f = S.avgFresh(s, 'pack', id); const up = S.unitPrice(s, id) * S.freshMult(f); return row([ico(G, id), h('div', { class: 'nm' }, h('b', null, ITEMS[id].name), h('small', null, `${Math.round(n)}개 · 1개 ${G$(up)} `, h('span', { class: trendCls(s, id) }, trendMark(s, id)), ` · 신선도 ${pct(f)}`))], h('div', { class: 'bs' }, btn('1', () => G.act(S.sellMarket(s, id, 1))), btn('전부', () => G.act(S.sellMarket(s, id, n)), 'pri'))); }) : [note('배낭에 팔 물건이 없어요. 창고에서 꺼내 오세요.')])) };
  },
  // ---------- 마트 ----------
  mart(G) {
    const s = G.s; const m = s.mart;
    if (!m.found) return { title: '🏬 해피 마트', body: h('div', null, note('마을 마트가 정기 납품 업체를 찾고 있어요. 매일 정해진 양을 꾸준히 사 줘서 안정적이에요(값은 시세의 92%, 시세가 떨어지지 않아요).'), btn(s.level >= D.MART.lv ? '🤝 거래 시작하기' : `레벨 ${D.MART.lv}부터 거래할 수 있어요`, () => G.act(S.discoverClient(s, 'mart')), 'pri', s.level < D.MART.lv)) };
    const known = Object.keys(s.known).filter((id) => ITEMS[id] && !ITEMS[id].noSell).sort((a, b) => ITEMS[b].price - ITEMS[a].price);
    return { title: '🏬 해피 마트', body: h('div', null, note(`하루 납품 한도는 품목당 ${S.martQuotaCap(s)}개예요(레벨이 오르면 늘어요). 배송 기사가 있으면 창고에서 알아서 납품해요.`),
      sec('오늘의 납품', ...(Object.keys(m.quota).length ? Object.entries(m.quota).map(([id, q]) => { const done = m.done[id] || 0; return row([ico(G, id), h('div', { class: 'nm' }, h('b', null, ITEMS[id].name), h('small', null, `${done}/${q}개 · 개당 ${G$(S.martPrice(s, id))}`))], h('div', { class: 'bs' }, btn('납품', () => G.act(S.martDeliver(s, id, 'pack')), 'pri', done >= q), btn('−', () => { S.setMartQuota(s, id, Math.max(0, q - 3)); G.refresh(); }), btn('+', () => { S.setMartQuota(s, id, q + 3); G.refresh(); }))); }) : [note('납품할 품목을 고르세요(최대 4개).')])),
      sec('품목 추가', h('div', { class: 'chips' }, ...known.filter((id) => !m.quota[id]).slice(0, 24).map((id) => h('button', { class: 'chip', onclick: () => { G.act(S.setMartQuota(s, id, 6)); } }, ico(G, id, 20), ITEMS[id].name))))) };
  },
  // ---------- 거래처 ----------
  client(G, p) {
    const s = G.s; const d = S.clientDef(p.id); const cl = s.clients.find((c) => c.id === p.id);
    if (!cl.found) return { title: `🏢 ${d.name}`, body: h('div', null, note(`${d.name}은(는) ${d.likes.map((c) => CATS[c]).join('·')} 같은 물건을 좋아해요. 인사를 나누면 주문을 받을 수 있어요. 좋은 거래처는 시장보다 값을 더 쳐줘요!`), btn('🤝 인사하기 (거래처 찾기)', () => G.act(S.discoverClient(s, p.id)), 'pri')) };
    const o = cl.order;
    return { title: `🏢 ${d.name}`, body: h('div', null, row('신뢰', '💛'.repeat(Math.min(5, cl.trust)) + ` ${cl.trust}`), note(`좋아하는 것: ${d.likes.map((c) => CATS[c]).join(', ')} · 값 ×${d.prem}`),
      o ? h('div', { class: 'card' }, h('b', null, '현재 주문'), ...o.lines.map(([it, q]) => row([ico(G, it, 24), `${ITEMS[it].name} ×${q}`], h('span', { class: S.count(s, 'pack', it) >= q ? 'ok' : 'no' }, `배낭 ${Math.round(S.count(s, 'pack', it))} / 창고 ${Math.round(S.count(s, 'store', it))}`))), row(`보상 ${G$(o.reward)}`, `기한 ${mmss(o.due - s.t)}`), note('신선도 50% 이상인 물건만 받아요.'), btn('📦 납품하기 (배낭에서)', () => G.act(S.deliverOrder(s, p.id, ['pack'])), 'pri', !S.orderReady(s, cl, ['pack']))) : note('지금은 주문이 없어요. 조금 있으면 새 주문이 와요.')) };
  },
  // ---------- 게시판 ----------
  board(G) {
    const s = G.s; const rows = S.board(s); const max = Math.max(...rows.map((r) => r.rev), 1);
    const stg = s.stage === 2 ? '2단계: 대기업 글로벌 리그' : '1단계: 중소기업 리그';
    return { title: `📋 순위 · ${stg}`, body: h('div', null,
      note(`현재 ${s.week}/${D.WEEKS_PER_STAGE}주차 · 이번 주 내 매출 ${G$(s.weekRev || 0)} · 주간 1위 ${s.weeklyWins | 0}회`),
      sec('누적 매출 순위 (20주 종료 시 1위 달성)', ...rows.map((r) => h('div', { class: 'rank' + (r.me ? ' me' : '') }, h('span', { class: 'no' }, r.rank), h('div', { class: 'nm' }, h('b', null, `${r.name} (주간1위 ${r.weeklyWins}회)`), bar(r.rev, max, r.me ? 'me' : '')), h('span', null, G$(r.rev))))),
      sec('시장 소식', ...(s.market.trends.length ? s.market.trends.map((t) => note('📣 ' + t.text + ` (${mmss(t.until - s.t)} 남음)`)) : [note('특별한 소식은 없어요.')])),
      sec('최근 일어난 일', ...s.log.slice(-8).reverse().map((l) => note(`· ${l.text}`)))) };
  },
  // ---------- 배낭 ----------
  inventory(G) {
    const s = G.s; return { title: '🎒 배낭', body: h('div', null, capBars(G), row('💧 물뿌리개', `${s.p.water}/${UPGRADES.can.steps[s.up.can | 0].v}`), row('체력', `${Math.round(s.p.stamina)}/${s.p.maxSt}`), sec('들고 있는 물건', ...stockRows(G, 'pack', (id) => ITEMS[id].energy > 0 ? btn('먹기', () => G.act(S.eat(s, id, 'pack'))) : h('span'))), note('물건은 창고에 맡기거나 시장·거래처로 가져가 팔아요.')) };
  },
  // ---------- 주문 요약 ----------
  orders(G) {
    const s = G.s; return { title: '📜 해야 할 일', body: h('div', null,
      sec('거래처 주문', ...(s.clients.some((c) => c.found) ? s.clients.filter((c) => c.found).map((c) => { const d = S.clientDef(c.id); return c.order ? h('div', { class: 'card' }, h('b', null, d.name), ...c.order.lines.map(([it, q]) => row([ico(G, it, 22), `${ITEMS[it].name} ×${q}`], `${Math.round(S.have(s, it))}개 보유`)), row(`보상 ${G$(c.order.reward)}`, `기한 ${mmss(c.order.due - s.t)}`)) : row(d.name, '주문 대기 중'); }) : [note('마을의 식당·카페·학교 등을 찾아가 인사하면 주문을 받아요.')])),
      S.onlineOn(s) ? sec('인터넷 주문', note(`${s.online.orders.length}건 대기 · 배송 중 ${s.online.ship.length}건 (집 컴퓨터에서 포장)`)) : null,
      s.mart.found ? sec('마트 납품', ...(Object.keys(s.mart.quota).length ? Object.entries(s.mart.quota).map(([id, q]) => row([ico(G, id, 22), ITEMS[id].name], `${s.mart.done[id] || 0}/${q}`)) : [note('납품 품목을 정해 보세요.')])) : null) };
  },
  seedpick(G) {
    const s = G.s; return { title: '🌱 무엇을 심을까요?', body: h('div', null, ...Object.entries(CROPS).map(([id, c]) => { const lock = c.lv > s.level; return h('div', { class: 'card' }, row([ico(G, id), h('div', { class: 'nm' }, h('b', null, c.name), h('small', null, `씨앗 ${c.seed}G · ${c.grow}초 · ${c.yield}개 · 값 ${c.price}G${lock ? ' · 레벨 ' + c.lv : ''}`))], btn('이걸로!', () => { G.seed = id; G.save(); G.close(); G.say(`${c.name}을(를) 심을 씨앗으로 골랐어요.`, true); }, 'pri', lock))); })) };
  },
  menu(G) {
    return { title: '☰ 메뉴', body: h('div', null, btn('▶ 계속하기', () => G.close(), 'pri'), btn('📖 게임 방법', () => G.open('help')), btn('📋 순위 보기', () => G.open('board')), btn(G.sound ? '🔊 소리 켜짐 (누르면 끔)' : '🔇 소리 꺼짐 (누르면 켬)', () => { G.sound = !G.sound; try { localStorage.setItem('farmgame-opt-v1', JSON.stringify({ sound: G.sound })); } catch (e) { /* */ } G.refresh(); }), btn('💾 저장하고 처음 화면으로', () => G.toTitle()), btn('🏳️ 이번 판 포기하기', () => { if (confirm('이번 판을 포기할까요?')) G.giveUp(); }, 'bad'), note('자동으로 저장돼요. 게임 시간은 화면을 켜고 플레이할 때만 흘러요.')) };
  },
  // ---------- 북부 새 마을: 낚시·미끼·자원·공장·마트·창고·본사·국제무역 ----------
  baitshop(G) {
    const s = G.s; const price = D.ITEMS.bait.price;
    return { title: '🪱 낚시 용품점', body: h('div', null,
      capBars(G),
      sec('낚시 미끼 구입', note(`현재 보유 미끼: ${S.have(s, 'bait', ['pack', 'store'])}개 (개당 ${price}G)`),
        h('div', { class: 'bs' },
          btn(`5개 (${price * 5}G)`, () => G.act(S.buyItem(s, 'bait', 5, 'pack')), 'pri'),
          btn(`20개 (${price * 20}G)`, () => G.act(S.buyItem(s, 'bait', 20, 'pack')), 'sun'),
          btn(`50개 (${price * 50}G)`, () => G.act(S.buyItem(s, 'bait', 50, 'pack'))))),
      note('호수 낚시터나 전문 어부가 낚시를 할 때마다 미끼 1개가 소모됩니다.')) };
  },
  fishing(G) {
    const s = G.s; const cur = D.BOATS[s.boat | 0]; const next = D.BOATS[(s.boat | 0) + 1];
    const baits = S.have(s, 'bait', ['pack', 'store']);
    return { title: '🎣 호수 낚시터 · 선박', body: h('div', null,
      capBars(G),
      sec('직접 낚시하기', note(`현재 선박: ${cur.name} · 보유 미끼: ${baits}개`), btn('🎣 낚시하기 (미끼 1 · 체력 2)', () => G.act(S.gather(s, 'fishing')), 'pri', baits < 1)),
      sec('선박 구입·업그레이드', next ? h('div', { class: 'card' }, row(h('div', { class: 'nm' }, h('b', null, next.name), h('small', null, `${next.desc} · 레벨 ${next.lv}`)), btn(G$(Math.round(next.cost * (s.perk === 'angler' ? 0.8 : 1))), () => G.act(S.buyBoat(s)), 'sun', next.lv > s.level))) : note('최고급 원양 어선을 보유 중이에요!')),
      note('직원 소개소에서 [전문 어부]를 고용하면 자동으로 물고기를 잡아요.')) };
  },
  seafood_mkt(G) {
    const s = G.s;
    if ((s.boat | 0) < 1) return { title: '🐟 수산물 시장', body: h('div', null, note('수산물 시장은 호수 부두에서 [통통배]를 구입하면 정식으로 열려요! (임시 판매는 가능)'), sec('임시 수산물 판매', ...['fish', 'shrimp', 'tuna'].filter((id) => S.count(s, 'pack', id) > 0).map((id) => row([ico(G, id, 22), `${ITEMS[id].name} (${S.count(s, 'pack', id)}개)`], btn(`판매 (${G$(Math.round(S.unitPrice(s, id)))})`, () => G.act(S.sellMarket(s, id, S.count(s, 'pack', id), 'pack', 1, 'seafood')), 'pri'))))) };
    const fishes = ['fish', 'shrimp', 'tuna', 'canned_fish'];
    return { title: '🐟 수산물 시장', body: h('div', null,
      note(`통통배 어업 활성화! 수산물 시세 보너스 적용 중`),
      sec('시세 & 배낭 판매', ...fishes.map((id) => {
        const q = S.count(s, 'pack', id); const p = Math.round(S.unitPrice(s, id) * 1.1);
        return row([ico(G, id, 24), h('div', { class: 'nm' }, h('b', null, ITEMS[id].name), h('small', null, `시세 ${G$(p)} · 배낭 ${q}개`))], q > 0 ? btn(`모두 판매`, () => G.act(S.sellMarket(s, id, q, 'pack', 1.1, 'seafood')), 'pri') : h('span', null, '-'));
      })),
      sec('창고 수산물 일괄 판매', ...fishes.map((id) => {
        const q = S.count(s, 'store', id);
        return q > 0 ? row([ico(G, id, 22), `${ITEMS[id].name} ${q}개`], btn('창고 판매', () => G.act(S.sellMarket(s, id, q, 'store', 1.1, 'seafood')), 'sun')) : null;
      }))) };
  },
  logging(G) {
    const s = G.s;
    return { title: '🪓 벌목장', body: h('div', null, capBars(G), sec('원목 채집', note(`보유 원목: 배낭 ${S.count(s, 'pack', 'wood')} / 창고 ${S.count(s, 'store', 'wood')}`), btn('🪓 나무 베기 (체력 2)', () => G.act(S.gather(s, 'logging')), 'pri')), note('원목은 의류 공장·조선소에서 쓰여요. [전문 벌목꾼] 고용 시 자동 채집!')) };
  },
  mine(G) {
    const s = G.s;
    return { title: '⛏️ 광산', body: h('div', null, capBars(G), sec('광물 채굴', note(`철광석 ${S.have(s, 'iron')} · 석탄 ${S.have(s, 'coal')} · 규소 ${S.have(s, 'silicon')}`), btn('⛏️ 광물 캐기 (체력 2)', () => G.act(S.gather(s, 'mine')), 'pri')), note('레벨 4부터 반도체 원료 [규소·희토류]가 나와요. [숙련 광부] 고용 가능!')) };
  },
  oilfield(G) {
    const s = G.s; const drillers = s.workers.driller | 0;
    return { title: '🛢️ 유전', body: h('div', null, capBars(G),
      !s.oilFacility
        ? sec('원유 시추 시설 투자', note(`원유를 채취하려면 먼저 ${D.OIL_FACILITY.name}을(를) 건설해야 합니다. (레벨 ${D.OIL_FACILITY.lv})`), btn(`시설 투자 (${G$(D.OIL_FACILITY.cost)})`, () => G.act(S.buildOilFacility(s)), 'sun', D.OIL_FACILITY.lv > s.level))
        : sec('원유 시추', note(`보유 원유: ${S.have(s, 'crude')}개 · 고용된 시추공: ${drillers}명`),
            drillers < 1 ? note('⚠️ 전문 기술자(석유 시추공)를 1명 이상 고용해야 원유를 채취할 수 있어요! (직원 소개소에서 고용)') : null,
            btn('🛢️ 원유 뽑기 (체력 1.5)', () => G.act(S.gather(s, 'oilfield')), 'pri', drillers < 1)),
      note('원유는 제약·전자제품 공장에서 사용돼요.')) };
  },
  factory_hub(G) {
    const s = G.s;
    return { title: '🏭 공장 단지', body: h('div', null,
      note('농장 수확물과 광산·벌목·유전 자원으로 고급 공산품을 제조하세요!'),
      ...Object.entries(D.FACTORIES).map(([fid, fd]) => {
        const f = s.factories[fid];
        if (!f) {
          const cost = S.factoryCost(s, fid);
          return h('div', { class: 'card' }, row(h('div', { class: 'nm' }, h('b', null, fd.name), h('small', null, `${fd.desc} · 레벨 ${fd.lv}`)), btn(`건설 ${G$(cost)}`, () => G.act(S.buildFactory(s, fid)), 'sun', fd.lv > s.level)));
        }
        const recs = Object.entries(D.FACTORY_RECIPES).filter(([, r]) => r.f === fid);
        return h('div', { class: 'card' },
          row(h('div', { class: 'nm' }, h('b', null, `${fd.name} (Lv.${f.lvl + 1})`), h('small', null, f.job ? `생산 중: ${ITEMS[D.FACTORY_RECIPES[f.job.rid].out[0]].name} (${Math.ceil(f.job.left)}초)` : f.out ? `완성: ${ITEMS[f.out.item].name} ×${f.out.q}` : '대기 중')),
            h('div', { class: 'bs' },
              f.out ? btn('수거', () => G.act(S.collectFactory(s, fid)), 'pri') : null,
              f.lvl < 2 ? btn(`증설 ${G$(Math.round(S.factoryCost(s, fid) * (f.lvl === 0 ? 1.1 : 1.8)))}`, () => G.act(S.upgradeFactory(s, fid))) : null)),
          ...recs.map(([rid, r]) => {
            const b = 1 + f.lvl; const out = r.out[0];
            return h('div', { class: 'sec' },
              row([ico(G, out, 24), h('div', { class: 'nm' }, h('b', null, `${ITEMS[out].name} ×${r.out[1] * b}`), h('small', null, `개당 ${G$(ITEMS[out].price)} · ${r.time}초`))],
                h('div', { class: 'bs' },
                  btn('생산', () => G.act(S.startFactory(s, fid, rid)), 'pri', !!f.job || !!f.out || !S.canFactory(s, fid, rid)),
                  btn(f.auto === rid ? '자동켬' : '자동', () => G.act(S.setAutoFactory(s, fid, f.auto === rid ? null : rid)), f.auto === rid ? 'sun' : ''))),
              h('div', { class: 'ing' }, ...Object.entries(r.in).map(([it, q]) => h('span', { class: S.have(s, it) >= q * b ? 'ok' : 'no' }, ico(G, it, 16), `${ITEMS[it].name} ${Math.round(S.have(s, it))}/${q * b}`))));
          }));
      })) };
  },
  mymart(G) {
    const s = G.s; const cur = D.MY_MARTS[s.myMart.level | 0]; const next = D.MY_MARTS[(s.myMart.level | 0) + 1];
    return { title: '🏬 내 마트 운영', body: h('div', null,
      sec('마트 현황', row('현재 등급', cur.name), row('오늘 판매량', `${s.myMart.dailySold | 0} / ${cur.cap}`), row('판매 단가 배수', `×${cur.mult}`), note(cur.desc)),
      next ? sec('마트 창업 · 확장', row(h('div', { class: 'nm' }, h('b', null, next.name), h('small', null, `${next.desc} · 레벨 ${next.lv}`)), btn(G$(Math.round(next.cost * (s.perk === 'retail' ? 0.8 : 1))), () => G.act(S.upgradeMyMart(s)), 'pri', next.lv > s.level))) : note('최고 등급 대형 마트를 운영 중이에요!'),
      note('창고에 보관된 상품(원자재 제외)을 자동으로 진열해 비싸게 판매합니다. [마트 지점장]을 고용하면 더 빨리 팔려요.')) };
  },
  warehouse(G) {
    const s = G.s; const cur = D.WAREHOUSE_UP[s.warehouse | 0]; const next = D.WAREHOUSE_UP[(s.warehouse | 0) + 1];
    return { title: '📦 물류 창고', body: h('div', null,
      capBars(G),
      sec('물류 센터 현황', row('현재 등급', cur.name), row('추가 보관 용량', `+${cur.cap}`), row('국제 수출 보너스', `×${cur.exportBonus}`)),
      next ? sec('물류 창고 증축', row(h('div', { class: 'nm' }, h('b', null, next.name), h('small', null, `용량 +${next.cap} · 수출 보너스 ×${next.exportBonus}`)), btn(G$(Math.round(next.cost * (s.perk === 'diplomat' ? 0.75 : 1))), () => G.act(S.upgradeWarehouse(s)), 'pri'))) : note('최고 등급 글로벌 허브 물류 창고예요!')) };
  },
  hq(G) {
    const s = G.s;
    return { title: '🏢 본사 임원실', body: h('div', null,
      note(s.stage === 2 ? '2단계 대기업 리그 진행 중! 임원에게 업무를 위임하세요.' : '2단계 대기업 리그(또는 레벨 7)부터 임원을 영입할 수 있어요.'),
      sec('임원 영입 · 위임 경영', ...Object.entries(D.EXECUTIVES).map(([id, ex]) => {
        const hired = !!(s.execs && s.execs[id]);
        const fee = Math.round(ex.fee * (s.perk === 'mentor' ? 0.75 : 1));
        return h('div', { class: 'card' }, row(h('div', { class: 'nm' }, h('b', null, ex.name), h('small', null, `${ex.desc} · 일당 ${ex.wage}G`)), hired ? h('span', { class: 'ok' }, '✅ 위임 중') : btn(`영입 ${G$(fee)}`, () => G.act(S.hireExec(s, id)), 'pri', s.stage < 2 && ex.lv > s.level)));
      }))) };
  },
  global_hub(G) {
    const s = G.s;
    return { title: '🌐 국제 무역센터', body: h('div', null,
      note(s.stage === 2 ? '해외 대기업과 소통하고 네고(협상)하여 대규모 수출 계약을 따내세요!' : '2단계 대기업 리그(또는 레벨 6)부터 해외 기업과 협상할 수 있어요.'),
      ...D.GLOBAL_CORPS.map((def) => {
        const c = s.corps.find((x) => x.id === def.id);
        return h('div', { class: 'card' },
          row(h('div', { class: 'nm' }, h('b', null, `${def.name} (${def.region})`), h('small', null, `신뢰 ${c.trust} · 선호: ${def.likes.map((k) => D.CATS[k]).join(', ')}`)), ''),
          c.contract ? h('div', null,
            row([ico(G, c.contract.item, 24), `${ITEMS[c.contract.item].name} ×${c.contract.q}`], `계약금 ${G$(c.contract.reward)}`),
            btn('🚢 수출 납품 완료하기', () => G.act(S.deliverCorp(s, def.id)), 'pri', S.have(s, c.contract.item, ['store', 'pack']) < c.contract.q))
            : h('div', { class: 'bs' },
              btn('안전 네고', () => G.act(S.negotiateCorp(s, def.id, 'safe'))),
              btn('균형 네고', () => G.act(S.negotiateCorp(s, def.id, 'balanced')), 'pri'),
              btn('공격적 네고', () => G.act(S.negotiateCorp(s, def.id, 'bold')), 'sun')));
      })) };
  },
  help(G) {
    return { title: '📖 게임 방법', body: h('div', { class: 'help' },
      h('p', null, h('b', null, '목표'), ' 1단계 중소기업(20주)에서 1위를 하면 2단계 대기업 리그(20주)로 진출합니다! 총 40주 완주 후 다양한 루트로 클리어하세요.'),
      h('p', null, h('b', null, '이동·달리기'), ' 조이스틱으로 이동하고 파란 [달리기] 버튼으로 빠르게 달릴 수 있어요. 이동 시 체력이 조금씩 닳고, 멈추면 서서히 회복됩니다.'),
      h('p', null, h('b', null, '북부 새 마을'), ' 농장 위쪽 도로로 올라가면 호수 낚시터(통통배·수산시장), 벌목장, 광산, 유전, 공장 단지, 내 마트, 물류 창고, 본사 임원실, 국제 무역센터가 있어요!'),
      h('p', null, '동물은 잡거나 팔지 않아요. 모두 함께 지내는 식구예요 🐮')) };
  },
};

function recipeLine(G, id, r, b = 1) {
  const s = G.s; const out = r.out[0];
  return h('div', null, row([ico(G, out, 28), h('div', { class: 'nm' }, h('b', null, `${ITEMS[out].name} ×${r.out[1] * b}`), h('small', null, `${r.time}초 · 개당 ${G$(ITEMS[out].price)}`))], ''), h('div', { class: 'ing' }, ...Object.entries(r.in).map(([it, q]) => h('span', { class: S.have(s, it) >= q * b ? 'ok' : 'no' }, ico(G, it, 18), `${ITEMS[it].name} ${Math.round(S.have(s, it))}/${q * b}`))));
}
function consignSection(G) {
  const s = G.s; const ids = Object.keys(s.known).filter((id) => ITEMS[id] && !ITEMS[id].noSell).sort((a, b) => ITEMS[b].price - ITEMS[a].price);
  return sec('🚚 시장 위탁 판매 (배송 기사)', note('켜 둔 물건은 창고에 남겨 둘 양을 뺀 나머지를 기사님이 시장에 팔아 줘요. 요리 재료는 넉넉히 남겨 두세요.'), ...ids.map((id) => { const keep = s.consign[id]; const on = keep != null; return row([ico(G, id, 22), `${ITEMS[id].name}`], h('div', { class: 'bs' }, btn(on ? '켬' : '끔', () => { S.setConsign(s, id, on ? null : 0); G.refresh(); }, on ? 'pri' : ''), on ? btn(`남길 양 ${keep}`, () => { const nx = keep >= 40 ? 0 : keep >= 20 ? 40 : keep >= 10 ? 20 : keep >= 5 ? 10 : 5; S.setConsign(s, id, nx); G.refresh(); }) : null)); }));
}
function statsRows(G) {
  const s = G.s; const st = s.stats; const r = (a, b) => row(a, b);
  return [
    r('누적 매출', G$(s.revenue)), r('주간 1위 횟수', `${s.weeklyWins | 0}회`),
    r('시장', G$(st.market)), r('수산물 시장', G$(st.seafood || 0)),
    r('거래처', G$(st.contract)), r('해피 마트', G$(st.mart)),
    r('내 마트(소형/대형)', G$(st.myMart || 0)), r('인터넷', G$(st.online)),
    r('국제 수출(네고)', G$(st.export || 0)), r('위탁 판매', G$(st.consign)),
    r('급여 지출', G$(st.wages)), r('상해서 버린 물건', `${Math.round(st.spoiled | 0)}개`),
  ];
}
export { statsRows };
