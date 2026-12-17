// =====================================================
//  여기만 고치면 돼요!
//  - img   : images 폴더 안의 파일 이름
//  - name  : 캐릭터 이름 (대사 아래 작게 표시)
//  - quote : 클릭하면 가운데 뜨는 명대사
//  - left / top     : 화면 왼쪽 / 위에서부터의 위치 (%)
//  - width / height : 크기 (%)
//  목록에서 아래에 있는 캐릭터일수록 겹칠 때 위로 올라와요.
//
//  위치는 페이지에서 숫자 0 키를 누르면 마우스로 조절할 수 있어요.
//  "위치 코드 복사"를 누른 뒤, 아래 ▼ 줄과 ▲ 줄 사이를 통째로 바꿔 붙여넣으세요.
// =====================================================

// ▼▼▼ 여기부터 ▼▼▼
const SHIP = { img: "images/ship.png", left: 4.8, top: 4.1, width: 13.5, height: 21 };

const HEROES = [
  { img: "images/hero1.png", name: "하타케 카카시", quote: "안심해라. 너희들은 내가 죽는 한이 있어도 지키마. 내 동료는 절대로 죽게 내버려두지 않아.", left: 57, top: -20.1, width: 30.6, height: 72.3 },
  { img: "images/hero2.png", name: "아케미 호무라", quote: "그 미소와 다시 한 번 더 만날 것을 꿈꾸며…", left: 60.7, top: 43.6, width: 41, height: 65.3 },
  { img: "images/hero3.png", name: "리자 호크아이", quote: "당신이 타락한다면, 제가 당신을 쏘겠습니다.", left: 20.4, top: 5.4, width: 27, height: 41.2 },
  { img: "images/hero4.png", name: "에드워드 웡 하우 페펠루 티브르스키 4세", quote: "Bye Bye!", left: 56.3, top: 70.6, width: 19.9, height: 26.8 },
  { img: "images/hero5.png", name: "토미오카 기유", quote: "생사여탈권을 남에게 쥐게 하지 마!", left: 21.8, top: 37.6, width: 37, height: 58.4 },
  { img: "images/hero6.png", name: "레이겐 아시타카", quote: "싫을 때에는 말이야… 도망쳐도 된다고!", left: -21.8, top: 42.3, width: 53.7, height: 89.8 },
  { img: "images/hero7.png", name: "미카사 아커만", quote: "세상은 잔혹해, 하지만 아주 아름답기도 해.", left: 31.9, top: 23.5, width: 42.2, height: 59.9 },
  { img: "images/hero8.png", name: "시몬", quote: "형이 믿어 준 난… 내가 믿는 나는 너 따위에게 절대 질 수 없어!", left: 48.6, top: -11.4, width: 34.5, height: 71.3 },
  { img: "images/hero9.png", name: "에드워드 엘릭", quote: "일어나서 걸어. 앞으로 나아가. 너한텐 훌륭한 다리가 붙어 있잖아. 어디에건 기댈 필요 따윈 없어.", left: 27.3, top: -13.6, width: 19.4, height: 70 },
  { img: "images/hero10.png", name: "사이타마", quote: "스스로 변할 수 있는 게 인간의 강점이야.", left: 43.5, top: -2.4, width: 34, height: 79.4 },
  { img: "images/hero11.png", name: "스즈미야 하루히", quote: "가만히 앉아서 기다리기만 하면 재미있는 일은 아무것도 안 생겨.", left: 76.1, top: 18.2, width: 26.2, height: 60 },
  { img: "images/hero12.png", name: "제이크", quote: "인생을 살려면 문제가 필요해. 원하는 걸 원하는 순간에 다 얻으면, 사는 게 무슨 의미가 있겠어?", left: 4, top: 20.6, width: 29.8, height: 61.9 },
];
// ▲▲▲ 여기까지 ▲▲▲

const MUSIC_VOLUME = 0.6; // 0 ~ 1

// =====================================================
//  아래는 안 건드려도 돼요
// =====================================================

const intro = document.getElementById("intro");
const enterBtn = document.getElementById("enter");
const scene = document.getElementById("scene");
const stage = document.getElementById("stage");
const quoteBox = document.getElementById("quote");
const quoteText = document.getElementById("quote-text");
const quoteName = document.getElementById("quote-name");
const soundBtn = document.getElementById("sound");
const bgm = document.getElementById("bgm");
const copyBtn = document.getElementById("copy-btn");
const copyMsg = document.getElementById("copy-msg");
const codeOut = document.getElementById("code-out");
const frontBtn = document.getElementById("front-btn");
const backBtn = document.getElementById("back-btn");
const selName = document.getElementById("sel-name");

let editMode = false;

// 무대 위 모든 것: { data, el, label, isHero, mask }
const items = [];

function place(el, data) {
  el.style.left = data.left + "%";
  el.style.top = data.top + "%";
  el.style.width = data.width + "%";
  el.style.height = data.height + "%";
}

// 이미지의 투명/불투명 정보를 작게 저장 (캐릭터 모양대로 클릭되게)
function buildMask(item, img) {
  const MAX = 300;
  const s = Math.min(1, MAX / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * s));
  const h = Math.max(1, Math.round(img.naturalHeight * s));
  try {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);
    const px = ctx.getImageData(0, 0, w, h).data;
    const alpha = new Uint8Array(w * h);
    for (let i = 0; i < alpha.length; i++) alpha[i] = px[i * 4 + 3];
    item.mask = { w, h, alpha, nw: img.naturalWidth, nh: img.naturalHeight };
  } catch {
    // 파일을 더블클릭으로 열면 브라우저가 막아서 상자 전체로 클릭됨 (Go Live/배포 후엔 정상)
    item.mask = null;
  }
}

function makeItem(data, label, isHero) {
  const el = document.createElement("div");
  el.className = "item " + (isHero ? "hero" : "ship");
  place(el, data);

  const item = { data, el, label, isHero, mask: null, loaded: false };

  const img = document.createElement("img");
  img.alt = data.name || label;
  img.draggable = false;
  img.onload = () => { item.loaded = true; buildMask(item, img); };
  img.onerror = () => {
    img.remove();
    const ph = document.createElement("div");
    ph.className = "placeholder";
    ph.textContent = label;
    el.prepend(ph);
  };
  img.src = data.img;
  el.appendChild(img);

  const handle = document.createElement("div");
  handle.className = "handle";
  handle.addEventListener("pointerdown", (e) => startDrag(e, item, true));
  el.appendChild(handle);

  stage.appendChild(el);
  items.push(item);
  return item;
}

// 이 좌표에 캐릭터가 실제로 그려져 있나?
function solidAt(item, x, y) {
  const r = item.el.getBoundingClientRect();
  if (x < r.left || x > r.right || y < r.top || y > r.bottom) return false;
  if (!item.loaded || !item.mask) return true; // 네모칸이거나 정보가 없으면 상자 전체
  const m = item.mask;
  const scale = Math.min(r.width / m.nw, r.height / m.nh); // object-fit: contain
  const ox = (r.width - m.nw * scale) / 2;
  const oy = (r.height - m.nh * scale) / 2;
  const ix = (x - r.left - ox) / scale;
  const iy = (y - r.top - oy) / scale;
  if (ix < 0 || iy < 0 || ix >= m.nw || iy >= m.nh) return false;
  const mx = Math.floor(ix * m.w / m.nw);
  const my = Math.floor(iy * m.h / m.nh);
  return m.alpha[my * m.w + mx] > 30;
}

function boxAt(item, x, y) {
  const r = item.el.getBoundingClientRect();
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
}

// 맨 위에 있는 것부터 확인
function hitTest(x, y) {
  const order = items
    .filter((it) => it.isHero || editMode)
    .sort((a, b) => (+b.el.style.zIndex || 0) - (+a.el.style.zIndex || 0));
  for (const it of order) if (solidAt(it, x, y)) return it;
  return null;
}

// 우주선 (항상 맨 뒤)
const shipItem = makeItem(SHIP, "우주선", false);
shipItem.el.style.zIndex = 0;

// 캐릭터들
let heroItems = HEROES.map((hero, i) => {
  const it = makeItem(hero, String(i + 1), true);
  it.el.tabIndex = 0;
  it.el.setAttribute("role", "button");
  it.el.setAttribute("aria-label", hero.name);
  it.el.addEventListener("keydown", (e) => {
    if (editMode) return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showQuote(it); }
  });
  return it;
});

function applyOrder() {
  heroItems.forEach((it, i) => (it.el.style.zIndex = i + 1));
}
applyOrder();

// ---------- 대사 ----------
let current = null;

function showQuote(it) {
  if (current === it) { hideQuote(); return; }
  if (current) current.el.classList.remove("active");
  current = it;
  it.el.classList.add("active");
  quoteBox.classList.remove("show");
  setTimeout(() => {
    quoteText.textContent = it.data.quote;
    quoteName.textContent = it.data.name;
    quoteBox.classList.add("show");
  }, 150);
}

function hideQuote() {
  quoteBox.classList.remove("show");
  if (current) current.el.classList.remove("active");
  current = null;
}

// ---------- 마우스 ----------
let hovered = null;

scene.addEventListener("pointermove", (e) => {
  if (dragging) return;
  const hit = hitTest(e.clientX, e.clientY);
  if (hit !== hovered) {
    if (hovered) hovered.el.classList.remove("hover");
    hovered = hit;
    if (hit && !editMode) hit.el.classList.add("hover");
  }
  scene.style.cursor = hit ? (editMode ? "move" : "pointer") : "";
});

scene.addEventListener("pointerleave", () => {
  if (hovered) hovered.el.classList.remove("hover");
  hovered = null;
});

scene.addEventListener("click", (e) => {
  if (editMode || e.target === soundBtn) return;
  const hit = hitTest(e.clientX, e.clientY);
  if (hit) showQuote(hit);
  else hideQuote();
});

// ---------- 시작 / 소리 ----------
function openScene() {
  intro.classList.add("hide");
  scene.classList.add("show");
  scene.removeAttribute("aria-hidden");
}

enterBtn.addEventListener("click", () => {
  openScene();
  bgm.volume = MUSIC_VOLUME;
  bgm.play().catch(() => {});
});

soundBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  bgm.muted = !bgm.muted;
  soundBtn.textContent = bgm.muted ? "sound off" : "sound on";
});

// =====================================================
//  편집 모드: 숫자 0 키 (한글/영어 상관없이 작동)
// =====================================================

document.addEventListener("keydown", (e) => {
  if (e.target === codeOut || e.repeat) return;
  if (e.code === "Digit0" || e.code === "Numpad0" || e.key === "0") {
    editMode = !editMode;
    document.body.classList.toggle("editing", editMode);
    if (hovered) hovered.el.classList.remove("hover");
    if (editMode) { openScene(); hideQuote(); updateCode(); }
    else select(null);
  }
});

const round = (n) => Math.round(n * 10) / 10;
let dragging = false;
let selected = null;

function select(it) {
  if (selected) selected.el.classList.remove("selected");
  selected = it;
  if (it) it.el.classList.add("selected");
  if (selName) selName.textContent = it ? (it.isHero ? `${it.label}번 (${it.data.name})` : "우주선") : "없음";
  if (frontBtn) frontBtn.disabled = !(it && it.isHero);
  if (backBtn) backBtn.disabled = !(it && it.isHero);
}

scene.addEventListener("pointerdown", (e) => {
  if (!editMode || e.target.classList.contains("handle")) return;
  // 캐릭터 모양을 먼저 찾고, 없으면 상자로 찾기
  let hit = hitTest(e.clientX, e.clientY);
  if (!hit) {
    const order = items.slice().sort((a, b) => (+b.el.style.zIndex || 0) - (+a.el.style.zIndex || 0));
    hit = order.find((it) => boxAt(it, e.clientX, e.clientY)) || null;
  }
  if (hit) startDrag(e, hit, false);
  else select(null);
});

function startDrag(e, item, resizing) {
  if (!editMode) return;
  e.preventDefault();
  e.stopPropagation();
  select(item);
  dragging = true;

  const rect = stage.getBoundingClientRect();
  const d = item.data;
  const start = { x: e.clientX, y: e.clientY, left: d.left, top: d.top, width: d.width, height: d.height };

  function move(ev) {
    const dx = (ev.clientX - start.x) / rect.width * 100;
    const dy = (ev.clientY - start.y) / rect.height * 100;
    if (resizing) {
      const w = Math.max(1, start.width + dx);
      d.width = round(w);
      d.height = ev.shiftKey
        ? round(start.height * (w / start.width)) // Shift: 비율 유지
        : round(Math.max(1, start.height + dy));
    } else {
      d.left = round(start.left + dx);
      d.top = round(start.top + dy);
    }
    place(item.el, d);
    updateCode();
  }

  function up() {
    dragging = false;
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
  }

  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
}

// 맨 앞으로 / 맨 뒤로 (목록 순서가 바뀌어 코드에도 반영됨)
function reorder(toFront) {
  if (!selected || !selected.isHero) return;
  heroItems = heroItems.filter((it) => it !== selected);
  if (toFront) heroItems.push(selected); else heroItems.unshift(selected);
  HEROES.length = 0;
  heroItems.forEach((it) => HEROES.push(it.data));
  applyOrder();
  updateCode();
}
if (frontBtn) frontBtn.addEventListener("click", () => reorder(true));
if (backBtn) backBtn.addEventListener("click", () => reorder(false));

function buildCode() {
  const q = JSON.stringify;
  const pos = (d) => `left: ${d.left}, top: ${d.top}, width: ${d.width}, height: ${d.height}`;
  let s = `const SHIP = { img: ${q(SHIP.img)}, ${pos(SHIP)} };\n\nconst HEROES = [\n`;
  HEROES.forEach((h) => {
    s += `  { img: ${q(h.img)}, name: ${q(h.name)}, quote: ${q(h.quote)}, ${pos(h)} },\n`;
  });
  return s + "];";
}

function updateCode() {
  codeOut.value = buildCode();
  copyMsg.textContent = "";
}

copyBtn.addEventListener("click", async () => {
  const text = buildCode();
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    codeOut.value = text;
    codeOut.select();
    document.execCommand("copy");
  }
  copyMsg.textContent = "복사됨! script.js의 ▼▲ 사이에 붙여넣으세요";
});

select(null);
