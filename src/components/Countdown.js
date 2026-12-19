export function remaining(end,now=Date.now()) {
  const s = Math.ceil((end-now)/1000);
  if (s<=0) return "Berakhir";
  const days = Math.floor(s/86400);
  return (days ? days+" hari " : "") + [Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60]
    .map(n=>String(n).padStart(2,"0")).join(":");
}
export function countdown(end) {
  return end ? `<time class="countdown" data-ends="${end}">${remaining(end)}</time>` : "";
}
