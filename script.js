const PRODUCTS=[{"id": "desktop", "name": "CoreStation Pro", "category": "Desktop", "price": "$1,299 Demo", "cpu": "Intel Core i7", "ram": "32GB", "storage": "1TB SSD", "graphics": "RTX Class", "desc": "High-performance desktop concept for professional work, multitasking, and creative workloads.", "image": "assets/products/desktop.svg"}, {"id": "laptop", "name": "NovaBook 14", "category": "Laptop", "price": "$999 Demo", "cpu": "Intel Core Ultra", "ram": "16GB", "storage": "1TB SSD", "graphics": "Integrated", "desc": "Slim laptop concept designed for productivity, study, travel, and everyday business use.", "image": "assets/products/laptop.svg"}, {"id": "gaming", "name": "Titan GX", "category": "Gaming", "price": "$1,899 Demo", "cpu": "AMD Ryzen 7", "ram": "32GB", "storage": "2TB SSD", "graphics": "RTX Class", "desc": "Gaming PC concept for high-refresh gaming, streaming, and demanding graphics workloads.", "image": "assets/products/gaming.svg"}, {"id": "business", "name": "OfficeEdge S", "category": "Business", "price": "$849 Demo", "cpu": "Intel Core i5", "ram": "16GB", "storage": "512GB SSD", "graphics": "Integrated", "desc": "Professional desktop concept for office productivity, accounting, communications, and operations.", "image": "assets/products/business.svg"}, {"id": "monitor", "name": "VisionCurve 34", "category": "Monitor", "price": "$579 Demo", "cpu": "\u2014", "ram": "\u2014", "storage": "\u2014", "graphics": "3440\u00d71440", "desc": "Ultrawide monitor concept for productivity, gaming, content creation, and multi-window workflows.", "image": "assets/products/monitor.svg"}, {"id": "ssd", "name": "FlashDrive X2", "category": "Storage", "price": "$149 Demo", "cpu": "\u2014", "ram": "\u2014", "storage": "2TB NVMe", "graphics": "\u2014", "desc": "High-speed storage concept for system upgrades, applications, games, and large project files.", "image": "assets/products/ssd.svg"}, {"id": "keyboard", "name": "KeyForm Pro", "category": "Accessory", "price": "$129 Demo", "cpu": "\u2014", "ram": "\u2014", "storage": "\u2014", "graphics": "\u2014", "desc": "Premium keyboard concept for office, gaming, coding, and everyday computer use.", "image": "assets/products/keyboard.svg"}, {"id": "network", "name": "NetCore AX", "category": "Networking", "price": "$199 Demo", "cpu": "\u2014", "ram": "\u2014", "storage": "\u2014", "graphics": "Wi-Fi 6 Class", "desc": "Modern networking concept for fast wireless connectivity in homes and professional spaces.", "image": "assets/products/network.svg"}];
let filter="All", sort="featured";
const $=id=>document.getElementById(id);

function current(){
  let list=PRODUCTS.filter(p=>filter==="All"||p.category===filter);
  if(sort==="name") list=[...list].sort((a,b)=>a.name.localeCompare(b.name));
  return list;
}

function render(){
  $("productGrid").innerHTML=current().map(p=>`
  <article class="product-card">
    <img src="${p.image}" alt="${p.name}">
    <div class="product-body">
      <div class="product-top"><span>${p.category.toUpperCase()}</span><span>DEMO</span></div>
      <h3>${p.name}</h3>
      <b>${p.price}</b>
      <p>${p.desc}</p>
      <div class="mini-specs"><span>${p.cpu}</span><span>${p.ram}</span><span>${p.storage}</span><span>${p.graphics}</span></div>
      <button data-id="${p.id}">VIEW PRODUCT ↗</button>
    </div>
  </article>`).join("");
}

document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
  b.classList.add("active"); filter=b.dataset.filter; render();
}));
$("sortSelect").onchange=e=>{sort=e.target.value;render();};

function closeModal(){$("modal").classList.remove("open");$("overlay").classList.remove("show");}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-id]");
  if(!b)return;
  const p=PRODUCTS.find(x=>x.id===b.dataset.id);
  $("modalImage").src=p.image;$("modalImage").alt=p.name;
  $("modalCategory").textContent=p.category;
  $("modalName").textContent=p.name;
  $("modalPrice").textContent=p.price;
  $("modalCpu").textContent=p.cpu;
  $("modalRam").textContent=p.ram;
  $("modalStorage").textContent=p.storage;
  $("modalGraphics").textContent=p.graphics;
  $("modalDesc").textContent=p.desc;
  $("modal").classList.add("open");$("overlay").classList.add("show");
});
$("closeModal").onclick=closeModal;$("overlay").onclick=closeModal;$("modalContact").onclick=closeModal;
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
$("contactForm").onsubmit=e=>{e.preventDefault();$("formMsg").textContent="Demo inquiry checked. No information was sent or stored."};
$("menuBtn").onclick=()=>$("navMenu").classList.toggle("open");
document.querySelectorAll("#navMenu a").forEach(a=>a.onclick=()=>$("navMenu").classList.remove("open"));
render();