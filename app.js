const $ = id => document.getElementById(id);
const money = n => n == null ? "Consultar precio" : new Intl.NumberFormat("es-CR",{style:"currency",currency:STORE.currency,maximumFractionDigits:0}).format(n);
let category = "Todos";
const cart = new Map();
document.title = STORE.name + " | Repuestos y accesorios";
$("brandName").textContent = STORE.name;
$("footerName").textContent = STORE.name;
$("demoBanner").hidden = !STORE.demo;
// Detecta el logo agregado a assets sin modificar el código.
function loadLogo(extensions = ["png"]){
  if(!extensions.length)return;
  const [extension,...rest] = extensions;
  const image = new Image();
  image.onload = () => {
    image.alt = "";
    $("brandMark").replaceChildren(image);
    $("brandMark").classList.add("has-logo");
  };
  image.onerror = () => loadLogo(rest);
  image.src = STORE.logo || "assets/logo." + extension;
}
loadLogo();
function renderFilters(){
  $("filters").replaceChildren();
  for(const name of ["Todos",...new Set(PRODUCTS.map(p=>p.category))]){
    const b=document.createElement("button"); b.type="button";b.className="filter"+(name===category?" active":"");b.textContent=name;b.setAttribute("aria-pressed",String(name===category));
    b.onclick=()=>{category=name;renderFilters();renderProducts()};$("filters").append(b);
  }
}
function renderProducts(){
  const q=$("search").value.trim().toLocaleLowerCase("es");
  const list=PRODUCTS.filter(p=>(category==="Todos"||p.category===category)&&[p.name,p.category,p.detail].join(" ").toLocaleLowerCase("es").includes(q));
  $("productGrid").replaceChildren();
  for(const p of list){
    const card=document.createElement("article");card.className="card";
    const imgWrap=document.createElement("div");imgWrap.className="product-image";
    const img=document.createElement("img");img.src=p.image;img.alt="Ilustración de "+p.name;imgWrap.append(img);
    const body=document.createElement("div");body.className="card-body";
    const tag=document.createElement("div");tag.className="tag";tag.textContent=p.category;
    const title=document.createElement("h3");title.textContent=p.name;
    const detail=document.createElement("p");detail.className="detail";detail.textContent=p.detail;
    const bottom=document.createElement("div");bottom.className="card-bottom";
    const price=document.createElement("span");price.className="price";price.textContent=money(p.price);
    const add=document.createElement("button");add.type="button";add.className="add";add.textContent="+ Cotizar";
    add.onclick=()=>{cart.set(p.id,(cart.get(p.id)||0)+1);updateCart();add.textContent="✓ Agregado";setTimeout(()=>add.textContent="+ Cotizar",900)};
    bottom.append(price,add);body.append(tag,title,detail,bottom);card.append(imgWrap,body);$("productGrid").append(card);
  }
  $("resultCount").textContent=list.length+" productos";$("empty").hidden=!!list.length;
}
function updateCart(){
  $("cartCount").textContent=[...cart.values()].reduce((a,b)=>a+b,0);
  $("cartItems").replaceChildren();let total=0,unknown=false;
  for(const [id,qty] of cart){
    const p=PRODUCTS.find(x=>x.id===id);if(!p)continue;
    if(p.price == null)unknown=true;else total+=p.price*qty;
    const row=document.createElement("div");row.className="cart-row";
    const label=document.createElement("span");label.textContent=p.name+" · "+money(p.price == null ? null : p.price*qty);
    const controls=document.createElement("div");controls.className="qty";
    const minus=document.createElement("button");minus.textContent="−";minus.setAttribute("aria-label","Quitar una unidad");minus.onclick=()=>{qty<=1?cart.delete(id):cart.set(id,qty-1);updateCart()};
    const count=document.createElement("span");count.textContent=qty;
    const plus=document.createElement("button");plus.textContent="+";plus.setAttribute("aria-label","Agregar una unidad");plus.onclick=()=>{cart.set(id,qty+1);updateCart()};
    controls.append(minus,count,plus);row.append(label,controls);$("cartItems").append(row);
  }
  if(!cart.size)$("cartItems").textContent="Todavía no agregaste productos.";
  $("cartTotal").textContent=unknown ? "Total por confirmar" : "Total estimado: "+money(total);$("sendOrder").disabled=!cart.size;
}
function consult(message){
  if(!STORE.demo && /^\d{8,15}$/.test(STORE.whatsapp)){
    window.open("https://wa.me/"+STORE.whatsapp+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");return;
  }
  $("previewText").value=message;$("copyStatus").textContent="";$("previewDialog").showModal();
}
$("openCart").onclick=() => {$("cartDialog").showModal()};
$("closeCart").onclick=() => $("cartDialog").close();
$("closePreview").onclick=() => $("previewDialog").close();
$("sendOrder").onclick=()=>{
  const lines=[...cart].map(([id,q])=>{const p=PRODUCTS.find(x=>x.id===id);return q+" × "+p.name+" ("+money(p.price == null ? null : p.price*q)+")"});
  $("cartDialog").close();consult("Hola, quisiera consultar disponibilidad en "+STORE.name+":\n"+lines.join("\n")+"\n¿Me confirman precio y disponibilidad?");
};
$("contactButton").onclick=()=>consult("Hola, quisiera consultar por un repuesto para mi moto.");
$("copyText").onclick=async()=>{try{await navigator.clipboard.writeText($("previewText").value);$("copyStatus").textContent="Consulta copiada."}catch{$("previewText").select();$("copyStatus").textContent="Seleccioná y copiá el texto."}};
$("search").addEventListener("input",renderProducts);
renderFilters();renderProducts();updateCart();
