const articles = [
  { id:"01", title:"リーダーシップとは何か", desc:"影響力の本質を定義する", url:"articles/article-01.html" },
  { id:"02", title:"信頼の構造", desc:"信頼は設計できる", url:"articles/article-02.html" },
  { id:"03", title:"意思決定モデル", desc:"判断を数式で捉える", url:"articles/article-03.html" },
  { id:"04", title:"ビジョンを言語化する技術", desc:"理想を行動に落とす", url:"articles/article-04.html" },
  { id:"05", title:"フィードバックの技術", desc:"人を成長させる伝え方", url:"articles/article-05.html" },
  { id:"06", title:"権限委譲の原則", desc:"任せることで組織は強くなる", url:"articles/article-06.html" },
  { id:"07", title:"チームが崩壊する瞬間", desc:"失敗パターンから学ぶ", url:"articles/article-07.html" }
];

const list = document.getElementById("articleList");
const searchInput = document.getElementById("searchInput");

function renderArticles(data) {
  list.innerHTML = "";
  data.forEach(a => {
    const el = document.createElement("a");
    el.className = "card";
    el.href = a.url;
    el.innerHTML = `<h2>${a.id}. ${a.title}</h2><p>${a.desc}</p>`;
    list.appendChild(el);
  });
}

searchInput.addEventListener("input", () => {
  const q = searchInput.value.toLowerCase();
  renderArticles(
    articles.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.desc.toLowerCase().includes(q)
    )
  );
});

renderArticles(articles);
