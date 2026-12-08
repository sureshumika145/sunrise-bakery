document.getElementById("menuBtn").onclick=()=>document.getElementById("nav").classList.toggle("open");
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("on"));b.classList.add("on");
document.querySelectorAll(".item").forEach(i=>i.style.display=(b.dataset.f==="All"||i.dataset.c===b.dataset.f)?"":"none")});
const f=document.getElementById("form");
if(f){f.addEventListener("submit",e=>{e.preventDefault();let ok=true;const n=document.getElementById("name"),m=document.getElementById("email"),g=document.getElementById("msg");
[n,m,g].forEach(x=>x.classList.remove("bad"));
if(!n.value.trim()){n.classList.add("bad");ok=false}
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.value)){m.classList.add("bad");ok=false}
if(!g.value.trim()){g.classList.add("bad");ok=false}
const s=document.getElementById("status");
if(!ok){s.textContent="Please fill in all fields correctly.";s.style.color="#c0392b";return}
const to=document.getElementById("mail").textContent;
location.href="mailto:"+to+"?subject="+encodeURIComponent("Website enquiry from "+n.value)+"&body="+encodeURIComponent(g.value+"\n\n"+n.value+" ("+m.value+")");
s.textContent="Thank you! Your email app will open to send the message.";s.style.color="#2e7d32";f.reset()})}