
const $=s=>document.querySelector(s);
const $$=s=>document.querySelectorAll(s);

function toast(message){
 const t=$("#toast"); if(!t)return;
 t.textContent=message;t.classList.add("show");
 clearTimeout(window.__tbToast);window.__tbToast=setTimeout(()=>t.classList.remove("show"),2500);
}
$$(".choice").forEach(c=>c.addEventListener("click",()=>{
 c.parentElement.querySelectorAll(".choice").forEach(x=>x.classList.remove("active"));
 c.classList.add("active");
}));
$$("[data-toast]").forEach(b=>b.addEventListener("click",()=>toast(b.dataset.toast)));
$$("[data-connect]").forEach(b=>b.addEventListener("click",()=>{
 b.textContent="Request sent ✓";b.disabled=true;toast("Connection request sent.");
}));
const menu=$(".menu");
if(menu)menu.addEventListener("click",()=>{
 const n=$(".nav-links");if(!n)return;
 n.style.display=n.style.display==="flex"?"":"flex";
 n.style.position="absolute";n.style.top="76px";n.style.left="0";n.style.right="0";
 n.style.padding="18px 4%";n.style.background="#fff";n.style.flexDirection="column";
});
function openChat(){const c=$("#chat");if(c)c.classList.toggle("open")}
window.openChat=openChat;
const form=$("#chatForm");
if(form)form.addEventListener("submit",e=>{
 e.preventDefault();const input=$("#chatInput"),body=$("#chatBody");const q=input.value.trim();
 if(!q)return;
 const safe=q.replace(/[<>&]/g,"");
 body.insertAdjacentHTML("beforeend",`<div class="bubble user">${safe}</div><div class="bubble">✦ I'm the TripBuddy AI demo. Connect an AI backend to generate live recommendations, maps and bookings.</div>`);
 input.value="";body.scrollTop=body.scrollHeight;
});
$$("[data-year]").forEach(x=>x.textContent=new Date().getFullYear());
