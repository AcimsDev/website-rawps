// The cart is rendered again after each successful add. Measure its new position.
export function flyToCart(src, start) {
  const cart = document.querySelector("#site-header [data-open-cart]");
  if (!cart || !cart.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const target = cart.getBoundingClientRect();
  const x = start.left + start.width/2, y = start.top + start.height/2;
  const dx = target.left + target.width/2 - x;
  const dy = target.top + target.height/2 - y;
  const arc = Math.min(130, Math.max(24,(y-target.bottom)*.38));
  const icon = document.createElement("img");
  icon.className = "cart-flight";
  icon.alt = "";
  icon.src = src;
  document.body.append(icon);
  const path = Array.from({length:21}, (_,i)=>{
    const t = i/20;
    const lift = 4*t*(1-t);
    const left = x + dx*t;
    const top = y + dy*t - arc*lift;
    const scale = 1 - .84*t*t + .14*lift;
    return {
      transform: `translate3d(${left}px,${top}px,0) translate(-50%,-50%) scale(${scale}) rotate(${lift*12}deg)`,
      opacity: Math.min(1,(1-t)*8)
    };
  });
  const flight = icon.animate(path,{duration:680,easing:"cubic-bezier(.36,0,.42,1)"});
  flight.oncancel = ()=>icon.remove();
  flight.onfinish = ()=>{
    icon.remove();
    if (cart.isConnected) cart.animate([
      {transform:"scale(1)"},{transform:"scale(1.22)",backgroundColor:"#ffffff60"},{transform:"scale(1)"}
    ],{duration:310,easing:"ease-out"});
  };
}
