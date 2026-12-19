"use strict";
document.documentElement.classList.add("js");
const projectData={
 learning:{title:"Learning Platform",type:"WEB DEVELOPMENT · CASE STUDY",desc:"A responsive e-learning platform developed with HTML, CSS and JavaScript. The project focuses on helping users navigate and search learning content across different screen sizes.",tags:["HTML5","CSS3","JavaScript"],details:[["Interface","Responsive layouts for desktop and mobile browsing."],["Navigation","Dynamic navigation and interactive user interface."],["Discovery","Search functionality to make learning content easier to find."],["Focus","Usability and cross-device responsiveness."]],note:"The project visual is an illustrative interface concept based on the supplied resume, not a screenshot of the original project."},
 erp:{title:"Allenhouse ERP System",type:"DATABASE SYSTEM · CASE STUDY",desc:"A college ERP prototype that brings student records, profile management and data entry together in one system.",tags:["HTML","CSS","SQL"],details:[["Student records","A module for managing student information."],["Profile management","A dedicated module for profile-related information."],["Data entry","A module to capture information."],["Database","Relational SQL schema for managing and querying student records."]],note:"The dashboard visual is an illustrative concept based on the supplied resume, not a screenshot of the original project."},
 ai:{title:"AI Blog-Writing Agent",type:"AI PROJECT · PUBLIC REPOSITORY",desc:"A project focused on a blog-writing agent. Its public GitHub repository contains a dedicated Blog-Writing folder.",tags:["AI agent","Blog writing","GitHub"],details:[["Repository","Ritesh-User/AI_AGENT"],["Project folder","Blog-Writing"]],repo:"https://github.com/Ritesh-User/AI_AGENT",note:"The public repository listing was available; detailed implementation and runtime behavior have not been independently verified."},
 security:{title:"Cybersecurity Project",type:"COLLABORATIVE PROJECT · PUBLIC REPOSITORY",desc:"A public collaborative cybersecurity project containing interface files and application source files in JavaScript and Python.",tags:["HTML","CSS","JavaScript","Python"],details:[["Interface files","index.html and style.css"],["Application files","app.js and app.py"],["Additional file","auth-api.js"],["Repository","Ritesh-User/Cybersecurity-Project"]],repo:"https://github.com/Ritesh-User/Cybersecurity-Project",note:"The listing shows source files; specific security functionality and individual team contributions have not been independently verified."}
};
const certs=[
{id:"ikaisoft",file:"5954",title:"Problem Solving with DSA",issuer:"IkaiSoft · 18 Mar–21 Aug 2026",type:"COMPLETED · 120 HOURS",category:"technical",note:"Professional training course completed; certificate issued 7 Dec 2026."},
{id:"astrea",file:"5955",title:"Winter Training: Data Cloud & Tableau",issuer:"Astrea IT Services Pvt. Ltd. · 23 Nov–11 Dec 2026",type:"TRAINING COMPLETION LETTER",category:"technical",note:"Completed winter training in Data Cloud, Marketing Cloud Next and Tableau. This document confirms training completion, not employment or a separate internship."},
{id:"html",file:"5766",title:"Complete HTML",issuer:"KnowledgeGate · July 2026",type:"COMPLETION · 100%",category:"technical"},
{id:"javascript",file:"5769",title:"Complete JavaScript",issuer:"KnowledgeGate · August 2026",type:"COMPLETION · 92%",category:"technical"},
{id:"mongodb",file:"5770",title:"MongoDB Overview",issuer:"MongoDB · February 2026",type:"COMPLETION",category:"technical"},
{id:"mern",file:"5765",title:"MERN Stack Web Development",issuer:"RCPL Centre of Excellence · 2026",type:"COURSE COMPLETION",category:"technical"},
{id:"codsoft",file:"5761",title:"Web Development Internship",issuer:"CodSoft · Oct–Nov 2024",type:"COMPLETED · 4 WEEKS",category:"experience"},
{id:"shecan",file:"5773",title:"She Can Foundation",issuer:"Internshala · August 2026",type:"SELECTION CERTIFICATE",category:"experience"},
{id:"emertxe",file:"5764",title:"Embedded Systems Internship",issuer:"Emertxe · November 2025",type:"OFFER LETTER",category:"experience"},
{id:"dsa",file:"5762",title:"DSA Launchpad",issuer:"GeeksforGeeks & Allenhouse Institute",type:"30-DAY CHALLENGE",category:"academic"},
{id:"hackathon",file:"5772",title:"NextGen AI Hackathon",issuer:"AI Academia · Unstop",type:"PARTICIPATION",category:"academic"},
{id:"aincat",file:"5758",title:"AINCAT 2026",issuer:"Naukri Campus · June 2026",type:"PARTICIPATION",category:"academic"},
{id:"swamlcs",file:"5774",title:"SWAMLCS 24",issuer:"Allenhouse Institute · August 2024",type:"WORKSHOP PARTICIPATION",category:"academic"},
{id:"iccnsml",file:"5767",title:"ICCNSML-25 Conference",issuer:"Allenhouse Institute · December 2025",type:"CONFERENCE PARTICIPATION",category:"academic"},
{id:"mybharat",file:"5775",title:"MY Bharat Recognition",issuer:"Ministry of Youth Affairs and Sports",type:"RECOGNITION",category:"community"},
{id:"nationalquiz",file:"5771",title:"National Quiz 2026",issuer:"Ministry of Culture & MyGov",type:"PARTICIPATION",category:"community"},
{id:"gitag",file:"5768",title:"Know Your GI Tag",issuer:"MyGov Manipur",type:"PARTICIPATION",category:"community"},
{id:"yoga",file:"5759",title:"International Yoga Day 2024",issuer:"AKTU · June 2024",type:"PLEDGE",category:"community"}
];
const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>[...el.querySelectorAll(s)];
const dialog=$("#detail-dialog");
const dialogTitle=$("#dialog-title"),dialogType=$("#dialog-type"),dialogContent=$("#dialog-content");
let lastFocus=null;
function openDialog(type,title,content) {
 lastFocus=document.activeElement; dialogType.textContent=type;dialogTitle.textContent=title;dialogContent.replaceChildren(content);
 dialog.showModal();document.body.style.overflow="hidden";$(".dialog-close",dialog).focus();
}
function element(tag,cls,text) {const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el}
function openProject(id){
 const p=projectData[id];if(!p)return;
 const frag=document.createDocumentFragment();
 frag.append(element("p","dialog-content-copy",p.desc));
 const tags=element("div","tags");p.tags.forEach(t=>tags.append(element("span","",t)));frag.append(tags);
 const grid=element("div","dialog-detail-grid");p.details.forEach(([h,t])=>{const d=element("div");d.append(element("b","",h),element("p","",t));grid.append(d)});frag.append(grid);
 if(p.repo){const a=element("a","btn btn-primary","Open GitHub repository");a.href=p.repo;a.target="_blank";a.rel="noopener noreferrer";frag.append(a)}
 frag.append(element("p","dialog-note",p.note));openDialog(p.type,p.title,frag)
}
function openCert(id){
 const c=certs.find(x=>x.id===id);if(!c)return;
 const frag=document.createDocumentFragment();frag.append(element("p","dialog-content-copy",c.issuer));
 const imgBox=element("div","dialog-visual");const img=element("img");img.src="assets/certificates/"+c.file+".jpg";img.alt=c.title+" document";imgBox.append(img);frag.append(imgBox);
 const note=c.note || (c.id==="emertxe"?"Internship offer letter; not evidence of completion.":c.id==="shecan"?"Selection certificate; not evidence of completion." :"Certificate image supplied for the portfolio.");
 frag.append(element("p","dialog-note",note));openDialog(c.type,c.title,frag)
}
function renderCerts(category){
 const grid=$("#certificate-grid");grid.replaceChildren();
 const chosen=certs.filter(c=>category==="all"||c.category===category);
 chosen.forEach(c=>{
  const button=element("button","cert-card");button.dataset.certOpen=c.id;button.setAttribute("aria-label","View "+c.title);
  const box=element("div","cert-preview"),img=element("img");img.src="assets/certificates/"+c.file+".jpg";img.alt=c.title+" preview";img.loading="lazy";box.append(img);
  const info=element("div","cert-info");info.append(element("span","category",c.type),element("strong","",c.title),element("small","",c.issuer));button.append(box,info);grid.append(button)
 })
}
renderCerts("technical");
const menu=$(".menu-toggle"),nav=$("#nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
$$(".nav-link").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}));
document.addEventListener("click",e=>{
 const project=e.target.closest("[data-project]");if(project)openProject(project.dataset.project);
 const cert=e.target.closest("[data-cert-open]");if(cert)openCert(cert.dataset.certOpen);
 const pfilter=e.target.closest("[data-project-filter]");
 if(pfilter){const val=pfilter.dataset.projectFilter;$$("[data-project-filter]").forEach(b=>{b.classList.toggle("active",b===pfilter);b.setAttribute("aria-pressed",String(b===pfilter))});$$(".project-card").forEach(card=>{card.hidden=val!=="all"&&card.dataset.category!==val;if(!card.hidden){card.classList.remove("pre-reveal");card.classList.add("revealed");if(!reducedMotion())card.animate([{opacity:.4,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],{duration:260,easing:"ease-out"})}})}
 const cfilter=e.target.closest("[data-cert-filter]");
 if(cfilter){$$("[data-cert-filter]").forEach(b=>{b.classList.toggle("active",b===cfilter);b.setAttribute("aria-pressed",String(b===cfilter))});renderCerts(cfilter.dataset.certFilter);if(!reducedMotion())$("#certificate-grid").animate([{opacity:.5,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],{duration:250})}
 const btn=e.target.closest(".btn,.filter,.cert-card,.visual-button,.repo-link");
 if(btn&&!reducedMotion()){const r=btn.getBoundingClientRect(),ripple=element("span","ripple");ripple.style.left=(e.clientX-r.left)+"px";ripple.style.top=(e.clientY-r.top)+"px";btn.append(ripple);ripple.addEventListener("animationend",()=>ripple.remove(),{once:true})}
 const copy=e.target.closest("[data-copy]");if(copy)copyEmail(copy)
});
$(".dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener("close",()=>{document.body.style.overflow="";if(lastFocus instanceof HTMLElement)lastFocus.focus()});
let toastTimer;
function toast(text){const t=$(".toast");t.textContent=text;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2300)}
async function copyEmail(button){try{await navigator.clipboard.writeText(button.dataset.copy);toast("Email address copied");button.textContent="Copied!";setTimeout(()=>button.textContent="Copy email",1800)}catch{toast("Copy manually: "+button.dataset.copy)}}
function reducedMotion(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}
if(!reducedMotion() && "IntersectionObserver" in window){
 const reveal=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove("pre-reveal");entry.target.classList.add("revealed");reveal.unobserve(entry.target)}})},{threshold:.08});
 $$(".reveal").forEach(el=>{el.classList.add("pre-reveal");reveal.observe(el)});
 const countObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target,value=Number(el.dataset.value),start=performance.now();const tick=now=>{const p=Math.min((now-start)/750,1);el.textContent=Math.round(value*(1-(1-p)**3));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);countObserver.unobserve(el)})},{threshold:.7});
 $$(".count").forEach(el=>countObserver.observe(el));
}
const sections=$$("#home,#projects,#experience,#credentials,#contact");
if("IntersectionObserver" in window){const sectionObserver=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){$$(".nav-link").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id))}},{rootMargin:"-22% 0px -55% 0px"});sections.forEach(s=>sectionObserver.observe(s))}
