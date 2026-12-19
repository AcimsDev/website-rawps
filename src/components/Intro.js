import { createLens } from "./Lens.js";
import { bi } from "./Icon.js";
import { createInfall } from "./Infall.js";
import { ASSETS } from "../data/rawData.js";

// Cache the detailed disc and animate only its thin orbital highlights.
function drawDisc(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.width = innerWidth < 700 ? 960 : 1920;
  canvas.height = canvas.width / 2;
  ctx.scale(canvas.width / 1200, canvas.width / 1200);
  ctx.translate(600,300);
  ctx.rotate(-0.105);
  let seed = 87;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const glow = ctx.createRadialGradient(0,0,95,0,0,285);
  glow.addColorStop(0,"#ffffff");
  glow.addColorStop(.1,"#aaaaaaad");
  glow.addColorStop(.35,"#66666640");
  glow.addColorStop(1,"#00000000");
  ctx.fillStyle = glow;
  ctx.fillRect(-300,-300,600,600);
  ctx.globalCompositeOperation = "lighter";
  for (let i=0; i<4200; i++) {
    const x = rand();
    const r = 126 + x*x*416;
    const start = rand()*Math.PI*2;
    const front = start < Math.PI;
    const height = front ? r*.145 : r*.15 + 89*Math.exp(-x*4.8);
    const opacity = (.03 + rand()*.19) * (1-x)**1.6 * (front ? 1 : .52);
    const shade = Math.round(221-87*x);
    ctx.strokeStyle = `rgba(${shade},${shade},${shade},${opacity})`;
    ctx.lineWidth = .3 + rand()*1.8;
    ctx.beginPath();
    ctx.ellipse(0,(rand()-.5)*10,r,height,0,start,Math.min(front?Math.PI:2*Math.PI,start+.03+rand()*.65));
    ctx.stroke();
  }
  ctx.globalCompositeOperation = "source-over";
  ctx.beginPath();
  ctx.arc(0,0,101,0,Math.PI*2);
  ctx.fillStyle = "#010102";
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4.5;
  ctx.shadowColor = "#dddddd";
  ctx.shadowBlur = 21;
  ctx.stroke();
  ctx.shadowBlur = 0;
  for (let i=0;i<700;i++) {
    const r=110+rand()*290;
    ctx.beginPath();
    ctx.ellipse(0,(rand()-.5)*4,r,17+r*.065,0,0,Math.PI);
    ctx.strokeStyle = `rgba(229,229,229,${.065*(400-r)/290})`;
    ctx.lineWidth = rand()*2;
    ctx.stroke();
  }
  canvas.classList.add("painted");
}

function orbitLayer(canvas, reduced, drawLens, getDive) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.width = innerWidth < 700 ? 900 : 1440;
  canvas.height = canvas.width/2;
  ctx.scale(canvas.width/1200,canvas.width/1200);
  ctx.translate(600,300);
  ctx.rotate(-0.105);
  const particles = Array.from({length:125},(_,i)=>({
    radius: 128 + (i*53 % 380),
    speed: 0.0003 + 0.0014 * (1-i/125),
    phase: i*2.39996,
    length: .04 + (i%10)*.026,
  }));
  const drawInfall = createInfall();
  let frame, last=0, visible=false, elapsed=0, cleared=false;
  function animate(now) {
    frame = requestAnimationFrame(animate);
    const dive = getDive();
    if (now-last < (dive > 0 ? 15 : 32)) return;
    if (last) elapsed += Math.min(80,now-last);
    last=now;
    drawLens(elapsed);
    if (cleared && dive >= .62) return;
    ctx.clearRect(-700,-400,1400,800);
    cleared = dive >= .62;
    if (cleared) return;
    ctx.globalAlpha = 1-smooth(.06,.38,dive);
    if (ctx.globalAlpha > 0) for (const p of particles) {
      const angle = (p.phase + elapsed*p.speed*(150/p.radius)) % (2*Math.PI);
      const front = angle < Math.PI;
      const height = front ? 17+p.radius*.065 : p.radius*.15 + 89*Math.exp(-Math.sqrt((p.radius-126)/416)*4.8);
      if (!front) {
        const closest = Math.min(angle+p.length,Math.max(angle,1.5*Math.PI));
        if (Math.hypot(Math.cos(closest)*p.radius,Math.sin(closest)*height)<103) continue;
      }
      ctx.beginPath();
      ctx.ellipse(0,0,p.radius,height,0,angle,Math.min(front?Math.PI:Math.PI*2,angle+p.length));
      ctx.strokeStyle = "rgba(245,249,255," + (.6*(1-p.radius/540)) + ")";
      ctx.lineWidth = .55 + p.length*3;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    drawInfall(ctx, elapsed, dive);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    last=0;
    if (reduced.matches) ctx.clearRect(-700,-400,1400,800);
    if (visible && !document.hidden && !reduced.matches && canvas.closest(".cinema").style.visibility !== "hidden") {
      frame=requestAnimationFrame(animate);
    }
  }
  new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting; refresh(); }).observe(canvas.parentElement);
  document.addEventListener("visibilitychange",refresh);
  reduced.addEventListener("change",refresh);
  return refresh;
}

function smooth(start,end,value) {
  const x = Math.min(1,Math.max(0,(value-start)/(end-start)));
  return x*x*(3-2*x);
}

export function shouldShowIntro(hash, storage) {
  if (!["", "#/", "#"].includes(hash)) return false;
  try {
    const key = "rawps.intro.seen";
    if (storage.getItem(key)) return false;
    storage.setItem(key, "1");
  } catch {
    // With blocked storage, navigation still dismisses the intro for this document.
  }
  return true;
}

export function mountIntro() {
  const app = document.getElementById("app");
  const meteors = document.createElement("div");
  meteors.className = "meteors";
  meteors.setAttribute("aria-hidden","true");
  meteors.innerHTML = "<i></i><i></i><i></i>";
  app.append(meteors);
  let storage;
  try { storage = window.sessionStorage; } catch {}
  let opening = shouldShowIntro(location.hash,storage);
  const intro = document.createElement("section");
  intro.className = "arrival";
  intro.setAttribute("aria-label","RAWPS");
  intro.innerHTML = `<div class="flight">
    <div class="destination" aria-hidden="true">
      <img data-banner="./public/assets/banner_raw.jpeg" alt="">
    </div>
    <div class="cinema">
      <div class="stars"></div>
      ${meteors.outerHTML}
      <div class="signature raw-mark"><img src="${ASSETS.rawLogo}" alt="RAW Private Server"></div>
      <div class="singularity" aria-hidden="true"><canvas></canvas><canvas class="streams painted"></canvas></div>
      <canvas class="lens painted" aria-hidden="true"></canvas>
      <button type="button">${bi("mouse")} Scroll to enter</button>
    </div>
  </div>`;
  intro.hidden = true;
  app.prepend(intro);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const flight = intro.querySelector(".flight");
  const destination = intro.querySelector(".destination");
  const canvas = intro.querySelector("canvas");
  const cinema = intro.querySelector(".cinema");
  const lens = intro.querySelector(".lens");
  const button = intro.querySelector("button");
  let renderLens, frame = 0, finished = false, dive = 0, zoom = 1;
  let camera = 0, previous = 0;
  lens.addEventListener("webglcontextlost", () => {
    renderLens = null;
    lens.style.opacity = "0";
    canvas.style.opacity = "1";
  });
  const refreshOrbit = orbitLayer(intro.querySelector(".streams"),reduced, now => {
    if (renderLens && dive < 1) renderLens(dive,zoom,now);
  }, () => dive);

  function paint(now) {
    frame = 0;
    const height = intro.offsetHeight;
    if (!height) return;
    const screen = flight.offsetHeight;
    const travel = height-screen;
    const position = Math.max(0,scrollY);
    const done = !reduced.matches && position >= travel-.5;
    const delta = position-camera;
    // Ease small wheel increments without delaying jumps to Home sections.
    if (!done && !reduced.matches && position <= screen*1.32 && Math.abs(delta) > .4) {
      const dt = Math.min(100,now-previous);
      camera += delta*(1-Math.exp(-dt/86));
      schedule();
    } else camera = position;
    previous = now;
    if (finished && done) return;
    const wasInside = dive === 1;
    finished = done;
    intro.classList.toggle("in-flight", !done && !reduced.matches);
    flight.style.visibility = done ? "hidden" : "";
    if (done) {
      dive = 1;
      cinema.style.visibility = "hidden";
      refreshOrbit();
      app.style.setProperty("--landing","1");
      return;
    }

    // One viewport to enter, a fullscreen hold, then a separate landing.
    dive = reduced.matches ? 0 : Math.min(1,camera/screen);
    const shrink = reduced.matches ? 0 : smooth(1.32,travel/screen,position/screen);
    const reveal = smooth(.48,.99,dive);
    const cover = Math.hypot(flight.clientWidth*.5,screen*.53)/(canvas.clientWidth*101/1200);
    // Accelerate into the shadow and let the last part of the move settle.
    zoom = Math.exp(Math.log(cover*1.23)*smooth(.02,.96,dive)**1.55);

    const rect = document.querySelector(".raw-hero h1")?.getBoundingClientRect();
    const width = flight.clientWidth;
    intro.style.setProperty("--zoom",zoom);
    intro.style.setProperty("--depth",1+dive*dive*3);
    intro.style.setProperty("--fade",1-smooth(0,.32,dive));
    intro.style.setProperty("--opening",(reveal*149-48)+"%");
    if (!reduced.matches && renderLens === undefined && canvas.classList.contains("painted")) {
      renderLens = createLens(lens,canvas);
    }
    const active = renderLens && !reduced.matches;
    lens.style.opacity = active ? 1 : 0;
    canvas.style.opacity = active ? 0 : 1;
    intro.style.setProperty("--debris",1-smooth(.25,.62,dive));
    cinema.style.visibility = dive === 1 ? "hidden" : "";
    if (wasInside !== (dive === 1)) refreshOrbit();
    button.inert = dive > .32;
    intro.classList.toggle("landing",shrink > .35);
    app.style.setProperty("--landing",smooth(.55,1,shrink));
    app.style.setProperty("--remaining",Math.min(0,position-travel)+"px");
    if (!rect || reduced.matches) return;
    // Interpolate to the measured card bounds at the end of sticky scrolling.
    const top = rect.top + position - travel;
    app.style.setProperty("--banner-gap",(screen-top-rect.height)*(1-shrink)+"px");
    destination.style.inset = [
      top*shrink, (width-rect.right)*shrink,
      (screen-top-rect.height)*shrink, rect.left*shrink
    ].map(n=>n+"px").join(" ");
    destination.style.borderRadius = 26*shrink+"px";
    destination.style.setProperty("--edge-fade",(100-38*shrink)+"%");
    destination.style.setProperty("--focus",1.30-.30*reveal);
  }
  function schedule() {
    if (!frame && !intro.hidden) frame = requestAnimationFrame(paint);
  }
  button.onclick = () => {
    if (reduced.matches) {
      document.getElementById("site-header").scrollIntoView({behavior:"instant"});
    } else {
      window.scrollTo({top:flight.offsetHeight*1.12,behavior:"smooth"});
    }
  };
  addEventListener("scroll",schedule,{passive:true});
  addEventListener("resize",schedule);
  reduced.addEventListener("change",schedule);
  // Keep the scene above Home. Returning to Home lands at its lower edge.
  return function positionIntro(home) {
    intro.hidden = !home;
    const startAtTop = opening;
    opening = false;
    if (!home) {
      cinema.style.visibility = "hidden";
      refreshOrbit();
      return 0;
    }
    const banner = destination.querySelector("img");
    if (!banner.hasAttribute("src")) banner.src=banner.dataset.banner;
    if (!canvas.classList.contains("painted")) drawDisc(canvas);
    const offset = startAtTop ? 0 : intro.offsetHeight - (reduced.matches ? 0 : flight.offsetHeight);
    camera = offset;
    schedule();
    return offset;
  };
}
