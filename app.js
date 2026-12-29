"use strict";
const REPO = "ph4ntomservices/Prompts";
const BRANCH = "main";
const ROOT = "Codigos/UI-Effects/";
const API = "https://api.github.com/repos/" + REPO + "/git/trees/" + BRANCH + "?recursive=1";
const GITHUB = "https://github.com/" + REPO;
const RAW = "https://raw.githubusercontent.com/" + REPO + "/" + BRANCH + "/";
const LABELS = {
  "Animacao":"Animações","Efeitos-Visuais":"Efeitos visuais","3D":"3D","Apresentacao":"Apresentação",
  "Design":"Design","Dados":"Dados","Componentes":"Componentes","Tipografia":"Tipografia","Interacao":"Interações","Navegacao":"Navegação"
};
const LEGACY = [
  {id:"Circuit-Flow",name:"Circuit Flow",category:"Efeitos-Visuais",description:"Trilhas eletrônicas e pulsos que conectam componentes reais da interface.",folder:"Codigos/Circuit-Flow",prompt:"Codigos/Circuit-Flow/Circuit-Flow.txt",doc:"Codigos/Circuit-Flow/como-usar.txt",js:null,preview:null},
  {id:"Cursor-Swarm",name:"Cursor Swarm",category:"Interacao",description:"Múltiplos cursores que simulam a construção de componentes da interface.",folder:"Codigos/Cursor-Swarm",prompt:"Codigos/Cursor-Swarm/Cursor-Swarm.txt",doc:"Codigos/Cursor-Swarm/Como-usar.txt",js:null,preview:null}
];
const $ = id => document.getElementById(id);
const state = {items:[],fallback:[],activeCategory:"all",search:"",sort:"featured",selected:null,syncing:false,docs:new Map(),lastFocus:null};
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const enc = path => path.split("/").map(encodeURIComponent).join("/");
const raw = path => RAW + enc(path);
const gh = (path, tree=false) => GITHUB + "/" + (tree?"tree":"blob") + "/" + BRANCH + "/" + enc(path);
const labelFor = category => LABELS[category] || category.replace(/[-_]/g," ");
const normalize = value => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const titleFor = id => id.replace(/[-_]/g," ");
function el(tag,cls,content){const node=document.createElement(tag);if(cls)node.className=cls;if(content!==undefined)node.textContent=content;return node}
function link(label,url,cls){const a=el("a",cls,label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a}
async function request(url, options={}, timeout=12000){
  const ctrl=new AbortController(), timer=setTimeout(()=>ctrl.abort(),timeout);
  try { const response=await fetch(url,{...options,signal:ctrl.signal});if(!response.ok)throw new Error("HTTP "+response.status);return response; }
  finally {clearTimeout(timer)}
}
function setSync(mode,label){$("sync-dot").className="status-dot "+mode;$("sync-label").textContent=label}
function setItems(items){
  state.items=items;
  if(state.activeCategory!=="all"&&!items.some(x=>x.category===state.activeCategory))state.activeCategory="all";
  renderCategories();renderCards();
}
function discover(tree, snapshot){
  if(!Array.isArray(tree))throw new Error("Árvore inválida");
  const files=new Set(tree.filter(x=>x.type==="blob"&&typeof x.path==="string").map(x=>x.path));
  const groups=new Map(), known=new Map(snapshot.map(x=>[x.id.toLowerCase(),x]));
  for(const path of files){
    if(!path.startsWith(ROOT))continue;
    const parts=path.slice(ROOT.length).split("/");
    if(parts.length!==3)continue;
    const [category,id,file]=parts;
    if(!category||!id||!file||!file.toLowerCase().endsWith(".txt")||file.toLowerCase()!==id.toLowerCase()+".txt")continue;
    const folder=ROOT+category+"/"+id;
    const meta=known.get(id.toLowerCase());
    const candidates=[folder+"/"+id+".js",folder+"/README.md",folder+"/preview.gif"];
    groups.set(folder,{id,name:meta?.name||titleFor(id),category,description:meta?.description||"Novo efeito disponível no GitHub. Consulte o prompt para conhecer os detalhes.",folder,prompt:path,js:files.has(candidates[0])?candidates[0]:null,doc:files.has(candidates[1])?candidates[1]:null,preview:files.has(candidates[2])?candidates[2]:null});
  }
  for(const x of LEGACY)if(files.has(x.prompt)){
    const doc=x.folder+"/README.md", js=x.folder+"/"+x.id+".js", preview=x.folder+"/preview.gif";
    groups.set(x.folder,{...x,doc:files.has(doc)?doc:files.has(x.doc)?x.doc:null,js:files.has(js)?js:null,preview:files.has(preview)?preview:null});
  }
  return [...groups.values()];
}
async function fetchSnapshot(){
  try {const response=await request("./catalog.json",{cache:"no-cache"},5000);const data=await response.json();if(Array.isArray(data.effects))state.fallback=data.effects;}catch{}
}
async function sync(){
  if(state.syncing)return;state.syncing=true;$("refresh").disabled=true;
  setSync("","Consultando o GitHub…");
  try {
    const response=await request(API,{headers:{"Accept":"application/vnd.github+json"},cache:"no-cache"});
    const data=await response.json();
    if(data.truncated)throw new Error("A árvore do GitHub está truncada");
    const items=discover(data.tree,state.fallback);
    if(!items.length&&state.fallback.length)throw new Error("Catálogo vazio");
    setItems(items);setSync("live","Sincronizado com GitHub");
    $("load-error").hidden=true;
  } catch(e) {
    if(!state.items.length&&state.fallback.length)setItems(state.fallback);
    setSync("cached",state.items.length?"Catálogo salvo · GitHub indisponível":"GitHub indisponível");
    $("load-error").hidden=!!state.items.length;
    $("cards").setAttribute("aria-busy","false");
  } finally {state.syncing=false;$("refresh").disabled=false}
}
function renderCategories(){
  const host=$("categories");host.replaceChildren();
  const counts=new Map();for(const x of state.items)counts.set(x.category,(counts.get(x.category)||0)+1);
  const ordered=[...counts.keys()].sort((a,b)=>labelFor(a).localeCompare(labelFor(b),"pt-BR"));
  for(const cat of ["all",...ordered]){
    const b=el("button","category-button");b.type="button";b.setAttribute("aria-pressed",String(state.activeCategory===cat));
    b.append(el("span",null,cat==="all"?"Todos os efeitos":labelFor(cat)),el("span",null,cat==="all"?state.items.length:counts.get(cat)));
    b.addEventListener("click",()=>{state.activeCategory=cat;renderCategories();renderCards();const selected=host.querySelector('[aria-pressed="true"]');if(selected)selected.focus({preventScroll:true});});
    host.append(b);
  }
}
function renderCards(){
  const host=$("cards");host.replaceChildren();const term=normalize(state.search);
  const filtered=state.items.filter(x=>(state.activeCategory==="all"||x.category===state.activeCategory)&&(!term||normalize([x.name,x.id,labelFor(x.category),x.description].join(" ")).includes(term)));
  if(state.sort==="az"||state.sort==="za")filtered.sort((a,b)=>a.name.localeCompare(b.name,"pt-BR")*(state.sort==="za"?-1:1));
  else {const order=new Map(state.fallback.map((x,i)=>[x.id,i]));filtered.sort((a,b)=>(order.get(a.id)??-1)-(order.get(b.id)??-1)||a.name.localeCompare(b.name,"pt-BR"))}
  $("catalog-count").textContent=state.items.length+" efeitos disponíveis em "+new Set(state.items.map(x=>x.category)).size+" categorias";
  $("filter-summary").textContent=filtered.length+" resultado(s)";
  $("empty").hidden=filtered.length>0||state.items.length===0;
  for(const x of filtered){host.append(card(x))}
  host.setAttribute("aria-busy","false");
}
function placeholder(x,message){const p=el("div","preview-fallback");p.append(el("strong",null,x.name),el("small",null,message));return p}
function preview(x, force=false){
  if(!x.preview)return placeholder(x,"Sem prévia disponível");
  if(reduced.matches&&!force)return placeholder(x,"Movimento reduzido · abra para visualizar");
  const img=el("img");img.src=raw(x.preview);img.alt="Demonstração animada de "+x.name;img.loading="lazy";img.decoding="async";img.width=320;img.height=180;
  img.addEventListener("error",()=>img.replaceWith(placeholder(x,"Prévia indisponível")),{once:true});
  return img;
}
function card(x){
  const article=el("article","effect-card");
  const p=el("button","preview-button");p.type="button";p.setAttribute("aria-label","Ver detalhes de "+x.name);p.append(preview(x));p.addEventListener("click",()=>openEffect(x));article.append(p);
  const body=el("div","card-content");body.append(el("span","chip",labelFor(x.category)),el("h3",null,x.name),el("p","card-description",x.description||"Consulte a referência no GitHub."));
  const actions=el("div","card-actions");const details=el("button","button subtle","Ver efeito");details.type="button";details.addEventListener("click",()=>openEffect(x));
  const repoLink=link("GitHub ↗",gh(x.folder,true),"raw-link");repoLink.setAttribute("aria-label","Abrir "+x.name+" no GitHub");actions.append(details,repoLink);body.append(actions);article.append(body);return article;
}
let toastTimer;
function toast(message){$("toast").textContent=message;$("toast").hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").hidden=true,3500)}
function openEffect(x){
  state.selected=x;state.lastFocus=document.activeElement;$("dialog-category").textContent=labelFor(x.category);$("dialog-title").textContent=x.name;$("dialog-description").textContent=x.description||"Consulte a referência disponível.";
  const box=$("dialog-preview");box.replaceChildren(preview(x));
  if(x.preview&&reduced.matches){const b=el("button","button subtle","Reproduzir prévia");b.type="button";b.addEventListener("click",()=>box.replaceChildren(preview(x,true)));box.append(b)}
  $("download-js").hidden=!x.js;$("copy-prompt").disabled=!x.prompt;$("dialog-doc").href=gh(x.doc||x.folder,!x.doc);
  $("dialog-status").textContent="";$("prompt-text").textContent="Abra para carregar o prompt.";document.querySelector(".prompt-details").open=false;
  $("effect-dialog").showModal();$("dialog-close").focus();
}
async function getPrompt(x){
  if(state.docs.has(x.prompt))return state.docs.get(x.prompt);
  const r=await request(raw(x.prompt),{cache:"no-cache"});const t=await r.text();state.docs.set(x.prompt,t);return t;
}
async function showPrompt(){
  const x=state.selected;if(!x)return;
  $("prompt-text").textContent="Carregando…";
  try{const text=await getPrompt(x);if(state.selected===x)$("prompt-text").textContent=text}
  catch{if(state.selected===x)$("prompt-text").textContent="Não foi possível carregar o prompt. Use a documentação no GitHub."}
}
async function copyPrompt(){
  const x=state.selected;if(!x)return;$("copy-prompt").disabled=true;
  try{
    const text=await getPrompt(x);if(state.selected!==x)return;
    if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(text);
    else {const node=el("textarea");node.value=text;$("effect-dialog").append(node);node.select();const ok=document.execCommand("copy");node.remove();if(!ok)throw new Error("Clipboard indisponível")}
    $("dialog-status").textContent="Prompt copiado!";toast("Prompt copiado.");
  }catch{if(state.selected===x){$("dialog-status").textContent="Não foi possível copiar automaticamente. Abra o prompt para copiá-lo manualmente.";document.querySelector(".prompt-details").open=true;}}
  finally{if(state.selected===x)$("copy-prompt").disabled=false}
}
async function downloadJS(){
  const x=state.selected;if(!x?.js)return;$("download-js").disabled=true;
  try {const response=await request(raw(x.js),{cache:"no-cache"});const blob=await response.blob();const url=URL.createObjectURL(blob);const a=el("a");a.href=url;a.download=x.js.split("/").pop();document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("Arquivo preparado para download.")}
  catch{if(state.selected===x){$("dialog-status").textContent="Download indisponível. Abra o arquivo no GitHub.";const a=link(" Abrir arquivo JS ↗",gh(x.js));$("dialog-status").append(a)}}
  finally{if(state.selected===x)$("download-js").disabled=false}
}
function route(){
  const help=location.hash==="#ajudar";$("effects-view").hidden=help;$("help-view").hidden=!help;
  $("nav-effects").toggleAttribute("aria-current",!help);$("nav-help").toggleAttribute("aria-current",help);
  (help?$("nav-help"):$("nav-effects")).setAttribute("aria-current","page");
  document.title=(help?"Ajudar o projeto | ":"")+"Syntex Websites Effects";
  if(location.hash==="#catalogo")requestAnimationFrame(()=>$("catalogo").scrollIntoView({behavior:reduced.matches?"auto":"smooth"}));
  else if(location.hash==="#efeitos"||help)window.scrollTo({top:0,behavior:"auto"});
}
$("year").textContent=new Date().getFullYear();
$("search").addEventListener("input",e=>{state.search=e.target.value;renderCards()});
$("sort").addEventListener("change",e=>{state.sort=e.target.value;renderCards()});
$("clear-search").addEventListener("click",()=>{state.search="";state.activeCategory="all";$("search").value="";renderCategories();renderCards();$("search").focus()});
$("refresh").addEventListener("click",sync);
$("dialog-close").addEventListener("click",()=>$("effect-dialog").close());
$("effect-dialog").addEventListener("click",e=>{if(e.target===$("effect-dialog"))$("effect-dialog").close()});
$("effect-dialog").addEventListener("close",()=>{state.selected=null;state.lastFocus?.focus()});
$("copy-prompt").addEventListener("click",copyPrompt);$("download-js").addEventListener("click",downloadJS);
document.querySelector(".prompt-details").addEventListener("toggle",e=>{if(e.target.open)showPrompt()});
window.addEventListener("hashchange",route);route();
reduced.addEventListener?.("change",renderCards);
(async()=>{await fetchSnapshot();if(state.fallback.length){setItems(state.fallback);setSync("cached","Catálogo local · verificando GitHub");}await sync();})();
setInterval(()=>{if(!document.hidden)sync()},5*60*1000);
