// Rough, irregular rock with a stable surface as it tumbles.
function rockMesh(seed) {
  const vertices = [[0,-.93,0],[0,.87,0]], faces = [];
  const sides = 11, rings = 6;
  const index = (row,i) => 2+row*sides+(i%sides);
  for (let row=0;row<rings;row++) {
    const phi = Math.PI*(row+1)/(rings+1);
    for (let i=0;i<sides;i++) {
      const a = (i+.32*(row%2))*2*Math.PI/sides;
      const grain = Math.sin(i*71.4+row*47.2+seed);
      const r = Math.sin(phi)*(1+.105*grain+.15*Math.sin(3*a+phi+seed));
      vertices.push([r*Math.cos(a)*(1.15+.15*Math.cos(seed)), -Math.cos(phi)+grain*.05, r*Math.sin(a)*.88]);
      const j = index(row,i), k = index(row,i+1);
      if (row===0) faces.push([0,j,k]);
      if (row===rings-1) faces.push([1,k,j]);
      else faces.push([j,j+sides,k],[k,j+sides,k+sides]);
    }
  }
  return { vertices, faces };
}

function drawRock(ctx, mesh, spin, size, stretch) {
  const c = Math.cos(spin), s = Math.sin(spin);
  const roll = spin*.67, cr = Math.cos(roll), sr = Math.sin(roll);
  const points = mesh.vertices.map(([x,y,z]) => {
    const u = x*c-z*s;
    return [(u*cr-y*sr)*stretch,(u*sr+y*cr)/Math.sqrt(stretch),x*s+z*c];
  });
  ctx.scale(size,size);
  ctx.lineWidth = .022;
  const visible = [];
  for (const [i,j,k] of mesh.faces) {
    const a = points[i], b = points[j], d = points[k];
    const ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2];
    const vx=d[0]-a[0], vy=d[1]-a[1], vz=d[2]-a[2];
    const nz = ux*vy-uy*vx;
    if (nz<=0) continue;
    const nx = uy*vz-uz*vy, ny = uz*vx-ux*vz;
    const length = Math.hypot(nx,ny,nz);
    const light = Math.max(0,(-nx-.18*ny+.09*nz)/length);
    const rim = (1-nz/length)**3;
    const gray = Math.round(26+light*(155+27*Math.sin(i*71+j))+rim*41);
    visible.push({a,b,d,gray,depth:a[2]+b[2]+d[2]});
  }
  visible.sort((a,b)=>a.depth-b.depth);
  for (const {a,b,d,gray} of visible) {
    ctx.fillStyle = ctx.strokeStyle = `rgb(${gray},${gray},${gray+3})`;
    ctx.beginPath();
    ctx.moveTo(a[0],a[1]);
    ctx.lineTo(b[0],b[1]);
    ctx.lineTo(d[0],d[1]);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

// Project a tightening spiral. The radial and angular speeds rise together.
function position(body, t) {
  const radius = 74 + body.range * (1 - t ** 2);
  const angle = body.angle + 1.24 * Math.log((74 + body.range) / radius);
  const tilt = .49 + .51 * t ** 5;
  const x = radius * Math.cos(angle), y = radius * Math.sin(angle) * tilt;
  return { x, y, distance: Math.hypot(x,y) };
}

export function createInfall() {
  const bodies = Array.from({length: 98}, (_,i) => ({
    mesh: i < 8 ? rockMesh(i*11) : null,
    angle: i * 2.39996,
    range: 400 + (i*47 % 99),
    period: i < 8 ? 6300 + (i*743 % 3400) : 3200 + (i*337 % 2400),
    offset: i < 8 ? (i*.618034) % 1 : Math.sin(i*71.3)**2,
    size: 8 + (i*7 % 12)
  }));
  return (ctx, time, dive) => {
    ctx.save();
    ctx.lineCap = "round";
    for (const body of bodies) {
      if (!body.mesh && dive > .35) continue;
      const t = (body.offset + (time + dive*dive*5500) / body.period) % 1;
      const {x,y,distance} = position(body,t);
      const heat = Math.max(0, Math.min(1,(230-distance)/125));
      const fade = Math.min(1,t*6, (distance-100)/22);
      if (body.mesh && distance < 141) {
        const angle = Math.atan2(y,x);
        const intensity = Math.max(0,1-Math.abs(distance-102)/39);
        ctx.save();
        ctx.globalAlpha = intensity;
        ctx.shadowBlur = 16;
        ctx.shadowColor = "white";
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0,0,102,angle-.28,angle+.15);
        ctx.stroke();
        ctx.restore();
      }
      if (fade <= 0) continue;
      ctx.globalAlpha = fade;
      if (!body.mesh) {
        const tail = position(body,Math.max(0,t-.006));
        ctx.strokeStyle = `rgba(234,239,255,${.26+heat*.65})`;
        ctx.lineWidth = 1 + heat;
        ctx.beginPath();
        ctx.moveTo(tail.x,tail.y);
        ctx.lineTo(x,y);
        ctx.stroke();
        continue;
      }

      // Shed fragments along the previous orbital positions, never across
      // the black silhouette. Dispersal increases close to the horizon.
      for (let i=1;i<=12;i++) {
        const age = i/13;
        const sample = position(body,Math.max(0,t-age*(.018+heat*.072)));
        const scatter = (1+heat*9)*age;
        const dx = scatter*Math.cos(i*24+body.angle);
        const dy = scatter*Math.sin(i*17+body.angle);
        ctx.globalAlpha = fade*(1-age)*(.22+.76*heat);
        ctx.fillStyle = i%3 ? "#eeeef2" : "#94949b";
        ctx.beginPath();
        ctx.arc(sample.x+dx,sample.y+dy,(1-age)*body.size*.1+.35,0,Math.PI*2);
        ctx.fill();
      }
      ctx.globalAlpha = fade;
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(Math.atan2(y,x));
      const spin = body.angle+t*(4+2*Math.cos(body.angle));
      drawRock(ctx,body.mesh,spin,body.size*(1-.88*heat),1+heat**3*1.7);
      ctx.restore();
    }
    ctx.restore();
  };
}
