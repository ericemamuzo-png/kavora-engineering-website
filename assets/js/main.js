document.addEventListener("DOMContentLoaded",()=>{
  const toggle=document.querySelector(".menu-toggle"), nav=document.querySelector(".main-nav");
  if(toggle&&nav){
    const closeMenu=()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation");toggle.innerHTML="<span></span><span></span><span></span>";document.body.classList.remove("menu-open");};
    toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");toggle.innerHTML=open?"<span class=\"menu-close-mark\">×</span>":"<span></span><span></span><span></span>";document.body.classList.toggle("menu-open",open);});
    nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
    document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
  }
  document.querySelectorAll("#year").forEach(el=>el.textContent=new Date().getFullYear());
  const form=document.querySelector("#contact-form");
  if(form){form.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent("Project enquiry — KAVORA concept website");const body=encodeURIComponent(`Name: ${d.get("name")}\nEmail: ${d.get("email")}\nProject type: ${d.get("type")}\nLocation: ${d.get("location")}\n\nProject description:\n${d.get("message")}`);const recipient="hello@kavora.example";window.location.href=`mailto:${recipient}?subject=${subject}&body=${body}`;});}
  const reveal=document.querySelectorAll(".service-card,.project-card,.steps>div,.principle-grid article");
  if("IntersectionObserver" in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in-view");io.unobserve(e.target);}}),{threshold:.12});reveal.forEach(el=>{el.classList.add("reveal");io.observe(el);});}
});

/* HERO VIDEO MOBILE PLAYBACK FALLBACK */
document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("hero-video");
  if (!video) return;

  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;

  const attemptPlayback = () => {
    const attempt = video.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(() => {
        video.controls = true;
      });
    }
  };

  if (video.readyState >= 2) {
    attemptPlayback();
  } else {
    video.addEventListener("loadeddata", attemptPlayback, { once: true });
  }

  video.addEventListener("error", () => {
    video.controls = true;
  });
});
