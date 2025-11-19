const posts = [
  {
    title: "重新设计博客信息架构",
    date: "2024-07-01",
    summary: "从用户旅程出发，重新规划内容层级与导航逻辑，让文章更容易被发现。",
    tags: ["设计", "内容策略"],
    readTime: "8 min",
    cover: "linear-gradient(120deg, #ffe5f1, #ffe7c2)",
    featured: true,
  },
  {
    title: "Next.js 混合渲染实践",
    date: "2024-06-22",
    summary: "记录一次从 CSR 迁移到 ISR 的过程，包含缓存策略与监控手段。",
    tags: ["前端", "Next.js"],
    readTime: "10 min",
    cover: "linear-gradient(120deg, #c2e9fb, #a1c4fd)",
  },
  {
    title: "Prompt 作为写作伙伴",
    date: "2024-05-30",
    summary: "把 AI 当成写作教练，梳理提纲、拆解论点与润色语气的实战经验。",
    tags: ["写作", "AI"],
    readTime: "6 min",
    cover: "linear-gradient(120deg, #fbc2eb, #a6c1ee)",
  },
  {
    title: "年度个人知识管理盘点",
    date: "2024-04-12",
    summary: "整理 Obsidian、Notion 与纸质手账的协作方式，以及跨设备同步方案。",
    tags: ["效率", "PKM"],
    readTime: "12 min",
    cover: "linear-gradient(120deg, #fddb92, #d1fdff)",
  },
  {
    title: "一周一篇：写作节奏系统",
    date: "2024-03-08",
    summary: "分享培养写作习惯的日程安排与复盘模板，帮助持续输出。",
    tags: ["写作", "生活方式"],
    readTime: "5 min",
    cover: "linear-gradient(120deg, #f6d365, #fda085)",
  },
  {
    title: "用栅格系统统一视觉语言",
    date: "2024-02-20",
    summary: "通过 8pt 栅格和响应式模块，让博客在不同设备上保持一致体验。",
    tags: ["前端", "设计"],
    readTime: "7 min",
    cover: "linear-gradient(120deg, #84fab0, #8fd3f4)",
  },
];

const journalEntries = [
  {
    title: "排版微调",
    date: "2024-07-03",
    note: "为工作日记尝试玻璃感容器，让信息密度高但依旧轻盈。",
  },
  {
    title: "插画灵感",
    date: "2024-07-02",
    note: "翻阅 Mucha 海报，提取植物线条用于 CSS 装饰边框。",
  },
  {
    title: "数据整理",
    date: "2024-07-01",
    note: "把旧文章标签整理成枚举，方便筛选组件同步引用。",
  },
  {
    title: "写作计划",
    date: "2024-06-30",
    note: "下一篇打算聊 Prompt 工具箱的升级，先写大纲。",
  },
];

const state = {
  search: "",
  tag: "全部",
};

const postContainer = document.querySelector("#latest");
const tagContainer = document.querySelector("#tag-filter");
const searchInput = document.querySelector("#search");
const journalList = document.querySelector("#journal-list");
const yearSpan = document.querySelector("#year");

yearSpan.textContent = new Date().getFullYear();

const allTags = [
  "全部",
  ...new Set(
    posts
      .map((post) => post.tags)
      .reduce((acc, cur) => acc.concat(cur), [])
  ),
];

function renderTags() {
  tagContainer.innerHTML = allTags
    .map(
      (tag) => `
        <span class="tag ${state.tag === tag ? "active" : ""}" data-tag="${tag}">
          ${tag}
        </span>
      `
    )
    .join("");
}

function renderPosts() {
  const query = state.search.trim().toLowerCase();

  const filtered = posts.filter((post) => {
    const matchTag = state.tag === "全部" || post.tags.includes(state.tag);
    const matchQuery =
      post.title.toLowerCase().includes(query) ||
      post.summary.toLowerCase().includes(query) ||
      post.tags.some((tag) => tag.toLowerCase().includes(query));
    return matchTag && matchQuery;
  });

  if (filtered.length === 0) {
    postContainer.innerHTML = `
      <div class="empty">
        <p>暂时没有符合条件的文章，换个关键词试试？</p>
      </div>
    `;
    return;
  }

  postContainer.innerHTML = filtered
    .map((post) => createCard(post))
    .join("");
}

function createCard(post) {
  const date = new Date(post.date).toLocaleDateString("zh-CN", {
    month: "long",
    day: "numeric",
  });

  return `
    <article class="post-card">
      <div class="cover" style="background-image:${post.cover}"></div>
      ${post.featured ? '<span class="badge">精选</span>' : ""}
      <h3>${post.title}</h3>
      <p>${post.summary}</p>
      <p class="post-meta">${date} · ${post.readTime} · ${post.tags.join(", ")}</p>
    </article>
  `;
}

renderTags();
renderPosts();
renderJournal();

function renderJournal() {
  journalList.innerHTML = journalEntries
    .map(
      (entry) => `
        <article class="journal-entry">
          <h3>${entry.title}</h3>
          <time>${formatDate(entry.date)}</time>
          <p>${entry.note}</p>
        </article>
      `
    )
    .join("");
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("zh-CN", {
    month: "long",
    day: "numeric",
  });
}

tagContainer.addEventListener("click", (event) => {
  const tag = event.target.dataset.tag;
  if (!tag) return;
  state.tag = tag;
  renderTags();
  renderPosts();
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderPosts();
});
