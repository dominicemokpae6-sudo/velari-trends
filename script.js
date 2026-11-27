// VELARI TRENDS storefront — update the sample catalogue and Paystack key before launch.
const WHATSAPP_NUMBER = "2348122752997";
const PAYSTACK_PUBLIC_KEY = "pk_test_REPLACE_WITH_YOUR_PAYSTACK_PUBLIC_KEY";
const products = [
 {id:1,name:"The Everyday Polo",category:"Clothing",price:18500,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85",description:"Easy fit · Everyday essential"},
 {id:2,name:"City Weekend Set",category:"Clothing",price:32000,tag:"NEW EDIT",image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85",description:"Relaxed fit · Effortless style"},
 {id:3,name:"The Classic Slides",category:"Footwear",price:22000,tag:"",image:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=85",description:"Minimal design · Easy comfort"},
 {id:4,name:"Street Form Tee",category:"Clothing",price:14500,tag:"",image:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=85",description:"Soft cotton · Modern fit"},
 {id:5,name:"The Finishing Shades",category:"Accessories",price:16000,tag:"TRENDING",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85",description:"Statement frame · UV style"},
 {id:6,name:"Everyday Trainers",category:"Footwear",price:38500,tag:"",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",description:"Street-ready · All day comfort"},
 {id:7,name:"The Detail Bag",category:"Accessories",price:27500,tag:"",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85",description:"Clean silhouette · Daily carry"},
 {id:8,name:"Signature Layer",category:"Clothing",price:29000,tag:"NEW EDIT",image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=85",description:"Layered look · Refined finish"}
];
let bag = JSON.parse(localStorage.getItem("velariBag") || "[]");
let activeSlide = 0;
let slideTimer;

const money = n => new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(n);
const $ = id => document.getElementById(id);
function applyTheme(theme){
  const chosen = theme === "dark" ? "dark" : "light";
  document.body.dataset.theme = chosen;
  localStorage.setItem("velariTheme", chosen);
  const toggle = $("themeToggle");
  if(toggle){
    toggle.querySelector(".theme-icon").textContent = chosen === "dark" ? "☀" : "☾";
    toggle.querySelector(".theme-label").textContent = chosen === "dark" ? "LIGHT" : "DARK";
    toggle.setAttribute("aria-label", chosen === "dark" ? "Switch to light theme" : "Switch to dark theme");
    toggle.title = chosen === "dark" ? "Switch to light theme" : "Switch to dark theme";
  }
  const meta = $("themeColorMeta");
  if(meta) meta.content = chosen === "dark" ? "#11110f" : "#f7f5f0";
}

function saveBag(){localStorage.setItem("velariBag",JSON.stringify(bag));renderBag();}
function renderProducts(filter="All"){
 const list=filter==="All"?products:products.filter(p=>p.category===filter);
 $("productGrid").innerHTML=list.map((p,i)=>`<article class="product-card" style="animation-delay:${i*55}ms"><div class="product-image"><img loading="lazy" src="${p.image}" alt="${p.name}">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}<button class="quick-add" data-add="${p.id}">ADD TO BAG　＋</button></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.description}</p></div><span class="product-price">${money(p.price)}</span></div></article>`).join("");
}
function addToBag(id){const item=bag.find(x=>x.id===id);item?item.qty++:bag.push({id,qty:1});saveBag();toast("Added to your bag ✦");}
function changeQty(id,delta){const item=bag.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)bag=bag.filter(x=>x.id!==id);saveBag();}
function total(){return bag.reduce((sum,x)=>sum+products.find(p=>p.id===x.id).price*x.qty,0);}
function renderBag(){
 const count=bag.reduce((s,x)=>s+x.qty,0);$("bagCount").textContent=count;$("drawerCount").textContent=`(${count})`;$("subtotal").textContent=money(total());$("checkoutTotal").textContent=money(total());
 if(!bag.length){$("bagItems").innerHTML=`<div class="empty-bag"><span>✦</span><h3>Your bag is waiting.</h3><p>Find something that feels like you.</p><button class="text-link" id="continueShopping">EXPLORE THE COLLECTION ↗</button></div>`;return;}
 $("bagItems").innerHTML=bag.map(x=>{const p=products.find(v=>v.id===x.id);return `<div class="bag-row"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="quantity"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${p.id}">Remove</button></div>`}).join("");
}
function openBag(){$("bagDrawer").classList.add("open");$("drawerBackdrop").classList.add("show");$("bagDrawer").setAttribute("aria-hidden","false");document.body.classList.add("locked");}
function closeBag(){$("bagDrawer").classList.remove("open");$("drawerBackdrop").classList.remove("show");$("bagDrawer").setAttribute("aria-hidden","true");document.body.classList.remove("locked");}
function openCheckout(){if(!bag.length){toast("Your bag is empty");return;}closeBag();$("checkoutBackdrop").classList.add("show");document.body.classList.add("locked");}
function closeCheckout(){$("checkoutBackdrop").classList.remove("show");document.body.classList.remove("locked");}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>$("toast").classList.remove("show"),2500);}
function orderText(){return "Hello VELARI TRENDS! I would like to place an order:\n"+bag.map(x=>{const p=products.find(v=>v.id===x.id);return `• ${p.name} x${x.qty} — ${money(p.price*x.qty)}`}).join("\n")+`\nSubtotal: ${money(total())}\nPlease confirm delivery fee and availability.`;}
function whatsappOrder(){if(!bag.length){toast("Your bag is empty");return;}window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderText())}`,"_blank");}
function showSlide(n){const slides=[...document.querySelectorAll(".hero-slide")],dots=[...document.querySelectorAll(".slide-dots button")];activeSlide=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle("active",i===activeSlide));dots.forEach((d,i)=>d.classList.toggle("active",i===activeSlide));}
function startSlides(){clearInterval(slideTimer);slideTimer=setInterval(()=>showSlide(activeSlide+1),5200);}
document.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");if(add)addToBag(Number(add.dataset.add));
 const qty=e.target.closest("[data-qty]");if(qty)changeQty(Number(qty.dataset.qty),Number(qty.dataset.delta));
 const remove=e.target.closest("[data-remove]");if(remove){bag=bag.filter(x=>x.id!==Number(remove.dataset.remove));saveBag();}
 const filter=e.target.closest("[data-filter]");if(filter){document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===filter));renderProducts(filter.dataset.filter);}
 const collection=e.target.closest("[data-filter-link]");if(collection){document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===collection.dataset.filterLink));renderProducts(collection.dataset.filterLink);}
 const dot=e.target.closest("[data-slide]");if(dot){showSlide(Number(dot.dataset.slide));startSlides();}
 if(e.target.closest("#continueShopping")){closeBag();$("shop").scrollIntoView({behavior:"smooth"});}
});
applyTheme(localStorage.getItem("velariTheme") || "light");
$("themeToggle").addEventListener("click",()=>applyTheme(document.body.dataset.theme === "dark" ? "light" : "dark"));
$("bagOpen").addEventListener("click",openBag);$("bagClose").addEventListener("click",closeBag);$("drawerBackdrop").addEventListener("click",closeBag);
$("checkoutBtn").addEventListener("click",openCheckout);$("checkoutClose").addEventListener("click",closeCheckout);$("checkoutBackdrop").addEventListener("click",e=>{if(e.target===$("checkoutBackdrop"))closeCheckout();});
$("whatsappOrder").addEventListener("click",whatsappOrder);
$("menuToggle").addEventListener("click",()=>$("mobileMenu").classList.toggle("open"));
document.querySelectorAll(".mobile-menu a").forEach(a=>a.addEventListener("click",()=>$("mobileMenu").classList.remove("open")));
$("checkoutForm").addEventListener("submit",async e=>{
 e.preventDefault();if(!bag.length)return;
 const form=new FormData(e.currentTarget),customer=Object.fromEntries(form.entries());
 if(PAYSTACK_PUBLIC_KEY.includes("REPLACE")){toast("Add your Paystack public key first. WhatsApp ordering is ready.");return;}
 const handler=PaystackPop.setup({
  key:PAYSTACK_PUBLIC_KEY,email:customer.email,amount:total()*100,currency:"NGN",
  ref:"VELARI_"+Date.now()+"_"+Math.floor(Math.random()*100000),
  metadata:{custom_fields:[{display_name:"Customer name",variable_name:"customer_name",value:customer.name},{display_name:"Phone",variable_name:"phone",value:customer.phone},{display_name:"Delivery address",variable_name:"delivery_address",value:customer.address},{display_name:"Order",variable_name:"order",value:bag.map(x=>`${products.find(p=>p.id===x.id).name} x${x.qty}`).join(", ")}]},
  callback:async response=>{
   try{
    const verify=await fetch("/api/verify-payment",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({reference:response.reference,expectedAmount:total()*100,customer,items:bag})});
    const result=await verify.json();
    if(!verify.ok||!result.verified)throw new Error(result.message||"Payment verification failed");
    const msg=`Hi VELARI TRENDS, I have paid for my order. Reference: ${response.reference}\nName: ${customer.name}\nPhone: ${customer.phone}\nAddress: ${customer.address}\n${orderText()}`;
    bag=[];saveBag();closeCheckout();window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank");toast("Payment verified. Thank you!");
   }catch(err){toast("Payment made? Please contact us with your reference: "+response.reference);}
  },
  onClose:()=>toast("Payment window closed.")
 });
 handler.openIframe();
});
$("loader").classList.remove("hide");
window.addEventListener("load",()=>setTimeout(()=>$("loader").classList.add("hide"),1150));
renderProducts();renderBag();startSlides();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll(".intro,.collections,.shop-section,.statement,.story,.newsletter").forEach(el=>{el.classList.add("reveal");observer.observe(el);});
