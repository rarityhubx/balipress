const state = { articles: [], query: "", visible: 6, category: "All" };
const $ = (s, root=document) => root.querySelector(s);
const esc = (s="") => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = d => d ? new Date(d+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}) : "";
const imageFallback = "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85";
function storyLink(a){return `/#/story/${encodeURIComponent(a.slug)}`}
function card(a){return `<article class="story-card"><a href="${storyLink(a)}"><div class="image-wrap"><img loading="lazy" src="${esc(a.image||imageFallback)}" alt="${esc(a.image_alt||a.title)}"></div><div class="category">${esc(a.category)}</div><h3>${esc(a.title)}</h3><p>${esc(a.excerpt)}</p><div class="meta">${esc(a.location)} &nbsp;·&nbsp; ${fmt(a.date)} &nbsp;·&nbsp; ${esc(a.author)}</div></a></article>`}
function sortNewest(items){
  return [...items].sort((a,b) => new Date(b.date || 0) - new Date(a.date || 0));
}
function publishedArticles(){
  return sortNewest(state.articles.filter(a => a.status !== "Draft"));
}
function matchesQuery(a){
  return !state.query || `${a.title} ${a.excerpt} ${a.category} ${a.location} ${a.author}`.toLowerCase().includes(state.query.toLowerCase());
}
function renderFeatured(){
  const published = publishedArticles();
  // The Feature on homepage checkbox controls the top feature zone.
  // First selected story is the large lead; up to three other selected stories sit alongside it.
  const chosen = published.filter(a => Boolean(a.featured)).slice(0,4);
  const lead = chosen[0];
  const side = chosen.slice(1,4);
  if (!lead) {
    $("#hero").innerHTML = '<div class="empty-state">No homepage feature selected yet.</div>';
    return [];
  }
  $("#hero").innerHTML = `<a class="hero-main" href="${storyLink(lead)}"><img src="${esc(lead.image||imageFallback)}" alt="${esc(lead.image_alt||lead.title)}"><div class="hero-copy"><div class="eyebrow">${esc(lead.category)} / ${esc(lead.location)}</div><h1>${esc(lead.title)}</h1><p>${esc(lead.excerpt)}</p><div class="meta">${fmt(lead.date)} &nbsp;·&nbsp; ${esc(lead.author)} &nbsp;&nbsp; <span class="read-link">READ STORY ↗</span></div></div></a><div class="hero-side">${side.map(a=>`<a class="side-story" href="${storyLink(a)}"><img src="${esc(a.image||imageFallback)}" alt="${esc(a.image_alt||a.title)}"><div><div class="category">${esc(a.category)}</div><h3>${esc(a.title)}</h3><div class="meta">${fmt(a.date)}</div></div></a>`).join("")}</div>`;
  return chosen;
}
function renderHome(){
  const published = publishedArticles();
  const featured = renderFeatured();
  const featuredSlugs = new Set(featured.map(a => a.slug));

  if (state.category !== "All") {
    $("#editorsSection").hidden = true;
    $("#hero").hidden = true;
    $("#latest").hidden = false;
    $("#sectionTitle").innerHTML = `${esc(state.category)}<span class="red-dot">.</span>`;
    const categoryStories = published.filter(a => a.category === state.category && matchesQuery(a));
    $("#latestGrid").innerHTML = categoryStories.slice(0, state.visible).map(card).join("")
      || `<div class="empty-state">No ${esc(state.category)} stories published yet.</div>`;
    $("#loadMore").hidden = categoryStories.length <= state.visible;
    return;
  }

  $("#hero").hidden = false;
  $("#editorsSection").hidden = false;
  $("#latest").hidden = false;

  // Show at most three manually selected Editor's Picks, excluding top feature stories.
  const editorPicks = published
    .filter(a => Boolean(a.editors_pick) && !featuredSlugs.has(a.slug))
    .slice(0,3);
  const editorPickSlugs = new Set(editorPicks.map(a => a.slug));
  const visiblePicks = editorPicks.filter(matchesQuery);
  $("#editorsPickGrid").innerHTML = visiblePicks.map(card).join("")
    || `<div class="empty-state">No Editor's Picks selected yet.</div>`;

  // Every other published story appears below, newest first.
  const latest = published
    .filter(a => !featuredSlugs.has(a.slug) && !editorPickSlugs.has(a.slug))
    .filter(matchesQuery);
  $("#sectionTitle").innerHTML = `Latest stories<span class="red-dot">.</span>`;
  $("#latestGrid").innerHTML = latest.slice(0, state.visible).map(card).join("")
    || `<div class="empty-state">No more stories to display.</div>`;
  $("#loadMore").hidden = latest.length <= state.visible;
}
function renderGrid(){
  renderHome();
}
function renderArticle(){
  const slug=decodeURIComponent(location.hash.split("/")[2]||"");
  const a=state.articles.find(x=>x.slug===slug);
  if(!a){location.hash="";return}
  $("#homeView").hidden=true;$("#articleView").hidden=false;
  $("#articleContent").innerHTML=`<header class="article-header"><div class="category">${esc(a.category)} / ${esc(a.location)}</div><h1>${esc(a.title)}</h1><div class="dek">${esc(a.excerpt)}</div><div class="meta">BY ${esc(a.author)} &nbsp;·&nbsp; ${fmt(a.date)}</div></header><img class="article-hero" src="${esc(a.image||imageFallback)}" alt="${esc(a.image_alt||a.title)}"><div class="article-body">${a.body}</div>${a.source_url?`<aside class="source-note"><strong>Source note:</strong> This is a sample editorial mockup based on reporting originally published by ${esc(a.source_name||"the linked publication")}. It is not an independently verified BaliPress report. <a href="${esc(a.source_url)}" target="_blank" rel="noreferrer">Read the original source ↗</a></aside>`:""}`;
  window.scrollTo(0,0);
}
function home(){ $("#articleView").hidden=true;$("#homeView").hidden=false; }
async function init(){
  $("#today").textContent=new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"});
  $("#year").textContent=new Date().getFullYear();
  try {
    const response = await fetch("/articles.json");
    if (!response.ok) throw new Error(`Article feed returned ${response.status}`);
    state.articles = await response.json();
    if (!Array.isArray(state.articles)) throw new Error("Article feed is not a list");
  } catch (e) {
    console.error("BaliPress article feed error:", e);
    $("#hero").innerHTML = '<p class="empty-state">Stories could not load. Please try again shortly.</p>';
    $("#storyGrid").innerHTML = '<p class="empty-state">The article feed is unavailable. Please check the latest site deployment.</p>';
    return;
  }
  renderHome();
  if(location.hash.startsWith("#/story/"))renderArticle();
}
$("#loadMore").addEventListener("click",()=>{state.visible+=6;renderHome()});
$("#searchToggle").addEventListener("click",()=>{$("#searchPanel").hidden=!$("#searchPanel").hidden;$("#searchInput").focus()});
$("#searchClose").addEventListener("click",()=>{$("#searchPanel").hidden=true;state.query="";state.category="All";$("#searchInput").value="";renderHome()});
$("#searchInput").addEventListener("input",e=>{state.query=e.target.value;state.visible=6;renderHome()});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#mainNav").addEventListener("click", e => {
  const link = e.target.closest("[data-category]");
  if (!link) return;
  state.category = link.dataset.category || "All";
  state.visible = 6;
  document.querySelectorAll(".nav-link").forEach(x => x.classList.toggle("active", x === link));
  $("#mainNav").classList.remove("open");
  renderHome();
  $("#latest").scrollIntoView({ behavior: "smooth", block: "start" });
});
$("#backHome").addEventListener("click",()=>{location.hash="";window.scrollTo(0,0)});
window.addEventListener("hashchange",()=>{if(location.hash.startsWith("#/story/"))renderArticle();else home()});
init();
