// Shared styles, navigation, images and motion for the inner pages
document.head.insertAdjacentHTML("beforeend",`<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz@6..96&family=Alexandria:wght@300;500&display=swap" rel="stylesheet"><style>
*{margin:0;padding:0;box-sizing:border-box}body{background:#0b1a30;color:#f3eee3;font:300 16px/1.7 Alexandria,sans-serif;overflow-x:hidden}
h1,h2,h3{font-family:"Bodoni Moda",serif;font-weight:400;line-height:1.1}h2{font-size:clamp(2rem,5vw,4.5rem);margin-bottom:16px}
nav{position:fixed;inset:0 0 auto;z-index:9;display:flex;justify-content:space-between;flex-wrap:wrap;padding:18px 5vw;text-shadow:0 1px 8px #000}nav a{color:#fff;text-decoration:none;margin-inline-end:20px}
.ph{position:relative;overflow:hidden;background:linear-gradient(150deg,#0f6e75,#0b1a30 60%,#c99a62)}.ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:scale .8s}
.ph:hover img{scale:1.06}.ph span{position:absolute;inset:auto 20px 16px;text-shadow:0 1px 10px #000}.ph b{display:block;font:400 2rem "Bodoni Moda",serif}
.hero{height:90svh}.hero h1{position:absolute;inset:auto 6vw 9vh;font-size:clamp(3rem,9vw,8rem);text-shadow:0 2px 20px #000}
section{padding:10vh 6vw}button,input,select{font:inherit;padding:.55em 1.2em;border:1px solid #c99a62;background:#0b1a30;color:#f3eee3;border-radius:30px;cursor:pointer}button[aria-pressed=true]{background:#c99a62;color:#0b1a30}
.bar{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:28px}[hidden]{display:none!important}
dialog{margin:auto;width:min(94vw,700px);max-height:90vh;padding:24px;background:#f3eee3;color:#0b1a30;border:0}dialog::backdrop{background:#000c}dialog input{width:100%;margin:5px 0;background:#fff;color:#0b1a30}
</style>`);
document.body.insertAdjacentHTML("afterbegin",`<nav><a href="infinite-journey-home.html"><b>Infinite Journey</b></a><div><a href="about.html">About</a><a href="destinations.html">Destinations</a><a href="packages.html">Packages</a><a href="infinite-journey-home.html#contact">Contact</a></div></nav>`);
const IDS={giza:"1503177119275-0aa32b3a9368",luxor:"1539650116574-8efeb43e2750",redsea:"1544551763-46a013bb70d5",maldives:"1514282401047-d79a71a590e8",swiss:"1506905925346-21bda4d32df4",japan:"1493976040374-85c8e12f0c0e",italy:"1523906834658-6e24ef2386f9",france:"1502602898657-3e91760cbb34",dubai:"1512453979798-5ea266f8880c",turkey:"1524231757912-21f4fe3a7200"};
const pic=(k,alt)=>`<img loading="lazy" alt="${alt}" src="https://images.unsplash.com/photo-${IDS[k]}?auto=format&fit=crop&q=80&w=1600" onerror="this.remove()">`;
function motion(){
  if(!window.gsap||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray(".ph").forEach(p=>{const i=p.querySelector("img");
    if(i)gsap.fromTo(i,{yPercent:-6,scale:1.15},{yPercent:6,scrollTrigger:{trigger:p,scrub:1}});
    gsap.from(p,{clipPath:"inset(12% 12% 12% 12%)",scrollTrigger:{trigger:p,start:"top 95%",end:"top 45%",scrub:1}})});
}
