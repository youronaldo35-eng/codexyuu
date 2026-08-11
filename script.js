const MANGA = [
  {
    id: 1,
    title: "终将成为你",
    jpTitle: "やがて君になる",
    author: "仲谷鳰",
    year: 2015,
    status: "done",
    rating: 9.4,
    tags: ["恋爱", "校园", "青春"],
    gradient: "linear-gradient(135deg, #7f7fd5, #f0a6ca)",
    desc: "无法喜欢上任何人的少女小糸侑，遇到了声称\"恋爱很无聊\"的学生会前辈七海灯子。两个不懂爱的人，在彼此靠近的过程中，一点点理解\"喜欢\"到底意味着什么。",
    quote: "如果你愿意说\"喜欢\"，那我就愿意相信，这世界上真的存在能改变我的感情。"
  },
  {
    id: 3,
    title: "轻声细语",
    jpTitle: "ささやくように恋を唄う",
    author: "竹嶋えく",
    year: 2019,
    status: "ongoing",
    rating: 8.8,
    tags: ["恋爱", "校园", "音乐"],
    gradient: "linear-gradient(135deg, #667eea, #a7f3d0)",
    desc: "新生木乃香在入学欢迎会上，被乐队主唱学姐的歌声深深打动。没想到学姐对她一见钟情，直接告白。以音乐为背景、慢慢发酵的甜蜜故事由此开始。",
    quote: "第一次听到那个声音的时候，我的心就再也无法安静下来。"
  },
  {
    id: 4,
    title: "我的百合乃工作是也！",
    jpTitle: "わたしの百合はお仕事です！",
    author: "未幡",
    year: 2016,
    status: "ongoing",
    rating: 8.7,
    tags: ["恋爱", "喜剧", "日常"],
    gradient: "linear-gradient(135deg, #f78ca0, #f9748f)",
    desc: "在女校概念咖啡厅\"莉蓓女子学园\"打工的少女们，一边扮演虚构的大小姐学园生活，一边上演真真假假的百合日常。笑点密集，认真心动的瞬间也不少。",
    quote: "台上的\"喜欢\"是演技，台下的心跳却是真的。"
  },
  {
    id: 5,
    title: "安达与岛村",
    jpTitle: "安達としまむら",
    author: "入间人间",
    year: 2012,
    status: "ongoing",
    rating: 8.9,
    tags: ["恋爱", "日常", "青春"],
    gradient: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
    desc: "逃课常客安达与岛村在体育馆二楼相遇，从偶尔一起打发时间，到越来越想靠近对方。安静缓慢的日常系百合，后知后觉的心动格外戳人。",
    quote: "我没有在等你，只是刚好，每次回头你都在。"
  },
  {
    id: 6,
    title: "摇曳百合",
    jpTitle: "ゆるゆり",
    author: "なもり",
    year: 2008,
    status: "ongoing",
    rating: 8.4,
    tags: ["喜剧", "日常", "校园"],
    gradient: "linear-gradient(135deg, #fbc2eb, #a18cd1)",
    desc: "废部边缘的\"娱乐部\"少女们的欢乐日常。傻气、吐槽、还有各种单箭头，轻松搞笑无厘头，是很多人的百合喜剧入门作。",
    quote: "认真就输了？但她们每一次都很认真地在搞笑。"
  },
  {
    id: 7,
    title: "神无月的巫女",
    jpTitle: "神無月の巫女",
    author: "介错",
    year: 2004,
    status: "done",
    rating: 8.2,
    tags: ["恋爱", "奇幻", "经典"],
    gradient: "linear-gradient(135deg, #2b5876, #4e4376)",
    desc: "转世巫女姬宫千歌音与来栖川姬子之间的宿命纠葛。机械、神祇与禁忌之恋交织的经典之作，结局名场面至今仍被不断提起。",
    quote: "如果这是轮回的宿命，我依然会选择遇见你。"
  },
  {
    id: 8,
    title: "圣母在上",
    jpTitle: "マリア様がみてる",
    author: "今野绪雪",
    year: 1998,
    status: "done",
    rating: 8.7,
    tags: ["恋爱", "校园", "经典"],
    gradient: "linear-gradient(135deg, #d4fc79, #96e6a1)",
    desc: "名门女校莉莉安学园里的\"姐妹\"制度，优雅细腻的少女群像。被誉为百合文化源流之一的经典作品，温柔而克制。",
    quote: "在圣母的注视下，每一段关系都值得被珍重。"
  },
  {
    id: 9,
    title: "转生王女与天才千金的魔法革命",
    jpTitle: "転生王女と天才令嬢の魔法革命",
    author: "鴉ぴえろ",
    year: 2018,
    status: "ongoing",
    rating: 8.3,
    tags: ["恋爱", "奇幻", "冒险"],
    gradient: "linear-gradient(135deg, #b721ff, #21d4fd)",
    desc: "转生成王女的安妮丝，与被称作天才的千金尤菲相遇后，命运彻底改变。魔法、政治与双向救赎交织的奇幻百合，动画化后人气高涨。",
    quote: "你无法飞翔的话，就由我来给你一双翅膀。"
  },
  {
    id: 10,
    title: "她的沈清",
    jpTitle: "그녀의 심청",
    author: "Seri · Biwan",
    year: 2017,
    status: "done",
    rating: 9.1,
    tags: ["恋爱", "古风", "剧情"],
    gradient: "linear-gradient(135deg, #f093fb, #f5576c)",
    desc: "以\"沈清传\"为原型改编的古风故事：贫苦少女沈清与高居庙堂的皇后之间，隐秘又炽热的感情。画风华丽，剧情张力十足，是近年口碑极佳的韩系百合。",
    quote: "世人只知沈清为父投海，却不知她为谁而活。"
  },
  {
    id: 11,
    title: "他们的故事",
    jpTitle: "Tamen de Gushi",
    author: "坛九",
    year: 2015,
    status: "ongoing",
    rating: 8.8,
    tags: ["恋爱", "校园", "日常"],
    gradient: "linear-gradient(135deg, #fddb92, #d1fdff)",
    desc: "学妹静姝与学姐舒婷从同桌开始，慢慢熟悉、互相靠近。国产校园百合代表作，日常温暖、画风清爽，追更体验极佳。",
    quote: "从\"你好，同学\"到\"晚安，喜欢的人\"，只差一个勇气的距离。"
  },
  {
    id: 12,
    title: "思慕雪的热带鱼",
    jpTitle: "熱帯魚は雪に焦がれる",
    author: "萩埜まこと",
    year: 2016,
    status: "done",
    rating: 8.5,
    tags: ["日常", "校园", "青春"],
    gradient: "linear-gradient(135deg, #43cea2, #185a9d)",
    desc: "独自经营着濒临废部的水族社的小雪，与来自都市的转学生夏树相遇。像热带鱼仰望雪一样，两个女孩在小心翼翼中慢慢靠近，温柔得让人想屏住呼吸。",
    quote: "热带鱼不会飞，但可以一起游向有光的地方。"
  },
  {
    id: 13,
    title: "2DK、G笔、闹钟",
    jpTitle: "2DK、Gペン、目覚まし時計。",
    author: "大沢やよい",
    year: 2013,
    status: "done",
    rating: 8.1,
    tags: ["日常", "恋爱", "同居"],
    gradient: "linear-gradient(135deg, #ff9a9e, #fecfef)",
    desc: "漫画家与 OL 的合租日常。熬夜赶稿、柴米油盐之间，两位成年女性的感情平稳又甜蜜地生长。适合喜欢慢节奏同居系的人。",
    quote: "两个人的生活，就是把闹钟调成同一个时间。"
  },
  {
    id: 14,
    title: "少女革命",
    jpTitle: "少女革命ウテナ",
    author: "几原邦彦 · 齐藤千穗",
    year: 1997,
    status: "done",
    rating: 9.0,
    tags: ["奇幻", "恋爱", "经典"],
    gradient: "linear-gradient(135deg, #ff0844, #ffb199)",
    desc: "少女欧蒂娜立志成为王子，进入凤学园后与\"蔷薇新娘\"安希相遇。象征主义满载的经典之作，关于革命、救赎与\"成为自己\"，至今仍被反复解读。",
    quote: "世界在革命，而你，是我唯一想要守护的答案。"
  }
];

const ALL_TAGS = [...new Set(MANGA.flatMap((m) => m.tags))].sort();
let currentTag = "全部";
let currentQuery = "";
let favorites = new Set(JSON.parse(localStorage.getItem("yuriFavs") || "[]"));
let modalManga = null;

const grid = document.getElementById("grid");
const chipsBox = document.getElementById("chips");
const searchInput = document.getElementById("search");
const countEl = document.getElementById("result-count");
const modalBackdrop = document.getElementById("modal-backdrop");
const modal = document.getElementById("modal");

/* ---------- 筛选标签 ---------- */
ALL_TAGS.forEach((tag) => {
  const btn = document.createElement("button");
  btn.className = "chip";
  btn.dataset.tag = tag;
  btn.textContent = tag;
  chipsBox.appendChild(btn);
});

chipsBox.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  currentTag = btn.dataset.tag;
  document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === btn));
  render();
});

searchInput.addEventListener("input", (e) => {
  currentQuery = e.target.value.trim().toLowerCase();
  render();
});

/* ---------- 渲染 ---------- */
function filtered() {
  return MANGA.filter((m) => {
    const matchTag = currentTag === "全部" || m.tags.includes(currentTag);
    const haystack = [m.title, m.jpTitle, m.author, m.desc, m.tags.join(" ")].join(" ").toLowerCase();
    const matchQuery = !currentQuery || haystack.includes(currentQuery);
    return matchTag && matchQuery;
  });
}

function coverHTML(m) {
  const letter = m.title.charAt(0);
  return `
    <div class="cover" style="background:${m.gradient}">
      <span class="cover-letter">${letter}</span>
      <span class="cover-title">${m.title}</span>
    </div>`;
}

function statusHTML(m) {
  return m.status === "ongoing"
    ? '<span class="status ongoing">连载中</span>'
    : '<span class="status done">已完结</span>';
}

function render() {
  const list = filtered();
  grid.innerHTML = "";
  countEl.textContent = `共找到 ${list.length} 部作品`;

  if (!list.length) {
    grid.innerHTML = '<p class="empty">没有找到符合条件的作品，换个关键词试试？</p>';
    return;
  }

  list.forEach((m) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      ${coverHTML(m)}
      <button class="favorite-btn ${favorites.has(m.id) ? "active" : ""}" data-id="${m.id}" aria-label="收藏">${favorites.has(m.id) ? "♥" : "♡"}</button>
      <div class="card-body">
        <div class="card-meta">
          <span>${m.author}</span>
          <span class="dot"></span>
          <span>${m.year}</span>
          <span class="dot"></span>
          <span class="rating">★ ${m.rating}</span>
          ${statusHTML(m)}
        </div>
        <div class="card-tags">${m.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
        <p class="card-desc">${m.desc}</p>
      </div>`;
    card.addEventListener("click", () => openModal(m));
    grid.appendChild(card);
  });
}

/* ---------- 收藏 ---------- */
function toggleFav(id) {
  if (favorites.has(id)) {
    favorites.delete(id);
  } else {
    favorites.add(id);
  }
  localStorage.setItem("yuriFavs", JSON.stringify([...favorites]));
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".favorite-btn");
  if (!btn) return;
  e.stopPropagation();
  const id = Number(btn.dataset.id);
  toggleFav(id);
  btn.classList.toggle("active");
  btn.textContent = favorites.has(id) ? "♥" : "♡";
  if (modalManga && modalManga.id === id) {
    document.getElementById("modal-fav").classList.toggle("active", favorites.has(id));
    document.getElementById("modal-fav").textContent = favorites.has(id) ? "♥ 已收藏" : "♡ 收藏";
  }
});

/* ---------- 弹窗 ---------- */
function openModal(m) {
  modalManga = m;
  document.getElementById("modal-cover").innerHTML = coverHTML(m);
  document.getElementById("modal-title").textContent = m.title;
  document.getElementById("modal-meta").textContent =
    `${m.jpTitle} · ${m.author} · ${m.year}年 · ${m.status === "ongoing" ? "连载中" : "已完结"} · ★ ${m.rating}`;
  document.getElementById("modal-tags").innerHTML = m.tags
    .map((t) => `<span class="tag">${t}</span>`)
    .join("");
  document.getElementById("modal-desc").textContent = m.desc;
  document.getElementById("modal-quote").textContent = `「${m.quote}」`;
  const favBtn = document.getElementById("modal-fav");
  favBtn.classList.toggle("active", favorites.has(m.id));
  favBtn.textContent = favorites.has(m.id) ? "♥ 已收藏" : "♡ 收藏";
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
  modalManga = null;
}

document.getElementById("modal-close").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.getElementById("modal-fav").addEventListener("click", () => {
  if (!modalManga) return;
  toggleFav(modalManga.id);
  render();
  const favBtn = document.getElementById("modal-fav");
  favBtn.classList.toggle("active", favorites.has(modalManga.id));
  favBtn.textContent = favorites.has(modalManga.id) ? "♥ 已收藏" : "♡ 收藏";
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

render();
