// Project the cached accretion disc through a rotating lens during the dive.
// Screen coordinates are measured in disc radii, with positive Y pointing down.
const vertex = `
attribute vec2 point;
void main() { gl_Position = vec4(point, 0., 1.); }
`;

const fragment = `
precision highp float;
uniform sampler2D disc;
uniform vec2 viewport;
uniform float radius;
uniform float progress;
uniform float clock;

mat2 turn(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c,s,-s,c);
}
float hash(vec2 p) {
  vec3 v = fract(vec3(p.xyx)*.1031);
  v += dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
             mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
// Project a sparse background through the lens in sky coordinates.
float stars(vec2 sky) {
  vec2 cell = floor(sky);
  float seed = hash(cell);
  vec2 offset = fract(sky)-.18-.64*vec2(hash(cell+7.),hash(cell+19.));
  float d = dot(offset,offset);
  return smoothstep(.84,1.,seed)*(.73*exp(-d*530.)+.09*exp(-d*76.));
}
// Azimuth winds faster at smaller orbital radii. Sample multiple scales
// along that flow so the filaments stay attached to the rotating gas.
float plasma(vec2 direction, float lane, float speed) {
  vec2 flow = turn(-clock*speed - lane*.74)*direction;
  float cloud = noise(flow*3. + vec2(lane*6.,lane));
  float seam = lane + .038*(cloud-.5);
  float wisps = noise(flow*7. + vec2(seam*34.,seam*5.));
  float thread = noise(flow*15. + vec2(seam*96.,seam*9.));
  return (.32+.92*cloud)*(.38+.84*wisps)*(.63+.71*thread);
}
void main() {
  vec2 p = (vec2(gl_FragCoord.x,viewport.y-gl_FragCoord.y)-viewport*vec2(.5,.53))/radius;
  float r = max(.001,length(p));
  float pull = smoothstep(.05,.85,progress);
  float deflection = 1./max(1.,r*r);
  float bend = pull*(.26+1.38/(.34+max(.85,r*r)))+.075*deflection;
  vec2 q = turn(-bend)*p;
  vec2 uv = q*vec2(.08417,.16833)+.5;
  vec4 texel = texture2D(disc,clamp(uv,0.,1.));
  vec3 base = texel.rgb*texel.a;
  vec2 plane = turn(.105)*q;
  vec2 dir = plane/r;
  float front = 1.-smoothstep(.15,.56,progress);
  float horizon = smoothstep(.94,1.,r);
  float beam = 1.05-.46*dir.x;
  float upper = smoothstep(.12,.88,-dir.y);
  float light = 0.;
  if (r>1.1 && r<5.5) {
    // A nearby field drifts faster than the distant layer. Rays close to
    // the horizon sample increasingly displaced patches of the sky.
    vec2 sky = q*(1.-.94*deflection);
    vec2 drift = vec2(clock*.025,-clock*.009);
    float field = stars(sky*3.+drift)+.45*stars(sky*5.5+.3*drift+48.);
    light = field*smoothstep(1.1,1.48,r)*(1.-smoothstep(3.8,5.5,r));
  }
  if (r > .88 && r < 3.6) {
    // The far side is bent above the shadow. A thinner secondary arc
    // remains visible underneath. Both converge during the plunge.
    float farSide = upper*front;
    float width = .126 - .047*farSide + pull*.105;
    float lane = (r-1.)/width;
    float gas = plasma(dir,lane,.38/(1.+abs(lane)*.3));
    float band = exp(-abs(lane-.56)*1.5)*smoothstep(-.08,.22,lane);
    float photon = exp(-abs(r-1.)*37.);
    float secondary = exp(-abs(r-1.067-.066*farSide)*105.);
    light += (band*gas*1.7+photon*1.85+secondary*.73)*beam;
    // Narrow reflected image of the far disc, separated by a dark lane.
    float arc = r-1.16-.07*dir.x*dir.x;
    light += farSide*.46*exp(-abs(arc)*36.)*beam;
    light += (.44-.28*farSide)*exp(-abs(r-1.)*7.8)*smoothstep(.88,.995,r);
    light *= 1.-smoothstep(2.8,3.6,r);
  }
  // Inclined near-side disc crossing the silhouette.
  if (front > 0. && abs(plane.y)<1.5) {
    float curve = .12/(1.+plane.x*plane.x);
    vec2 discPoint = vec2(plane.x,(plane.y-.095-curve)*6.2);
    float orbit = max(.001,length(discPoint));
    float density = smoothstep(.95,1.23,orbit)*exp(-max(0.,orbit-1.23)*1.28);
    float nearSide = smoothstep(.06,.23,plane.y);
    float gas = plasma(discPoint/orbit,orbit,.74/(orbit+.22));
    light += front*density*nearSide*(gas*2.3+.28)*beam;
  }
  float crown = upper*smoothstep(1.03,1.32,r);
  light += base.r*(.49+.68*front)*mix(horizon,1.,front)*(1.-.94*crown);
  // Soft highlight roll-off keeps the interior of the bright ring textured.
  vec3 color = 1.-exp(-light*vec3(.99,1.,1.025));
  color += vec3(.004,.004,.008);
  gl_FragColor = vec4(color,max(1.-smoothstep(1.6,3.6,r),smoothstep(0.,.1,light)));
}
`;

export function createLens(canvas, source) {
  const gl = canvas.getContext("webgl", {alpha:true, premultipliedAlpha:false, antialias:false, depth:false});
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader,code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(shader));
      return null;
    }
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const point = gl.getAttribLocation(program,"point");
  gl.enableVertexAttribArray(point);
  gl.vertexAttribPointer(point,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
  const uniform = name => gl.getUniformLocation(program,name);
  const viewport = uniform("viewport"), radius = uniform("radius");
  const progress = uniform("progress"), clock = uniform("clock");
  // Bound pixel work on slow devices. Leave the banner at native resolution.
  let last = 0, slowFrames = 0, budget = 1350000;
  return (t, zoom, now) => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    slowFrames = Math.max(0,slowFrames + (now-last > 47 ? 1 : -1));
    last = now;
    if (slowFrames >= 8) {
      budget = Math.max(320000,budget*.58);
      slowFrames = 0;
    }
    const scale = Math.min(devicePixelRatio,1.5,Math.sqrt(budget/(w*h)));
    const width = Math.round(w*scale), height = Math.round(h*scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0,0,width,height);
    }
    gl.uniform2f(viewport,width,height);
    gl.uniform1f(radius,source.clientWidth*scale*zoom*101/1200);
    gl.uniform1f(progress,t);
    gl.uniform1f(clock,now/1000);
    gl.drawArrays(gl.TRIANGLES,0,3);
  };
}
