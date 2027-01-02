// Cenário realista: projeta uma imagem sobre chão + parede, para a câmera andar com perspectiva e o personagem fazer sombra no chão.
// Na imagem: `horizonte` e `base` (encontro chão/parede) são frações da altura, de cima para baixo.
import * as T from 'three';
const carregar = url => new Promise((ok, no) => new T.TextureLoader().load(url, t => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16; ok(t); }, undefined, () => no(Error('imagem não carregou: ' + url))));
export async function fundoFoto(cena, url, { x = 0, horizonte = .42, base = .55, altura = 1.45, fov = 50, sombra = .5 } = {}) {
  const t = await carregar(url), k = 2 * Math.tan(fov * Math.PI / 360), prop = t.image.width / t.image.height, d = altura / ((base - horizonte) * k), g = new T.Group();
  const uni = { mapa: { value: t }, o: { value: new T.Vector3(x, altura, 0) }, q: { value: new T.Vector3(k, prop, horizonte) }, luz: { value: 1 }, cor: { value: new T.Color('#fff') }, mono: { value: 0 } };
  const vs = 'varying vec3 p;varying float z;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;vec4 v=viewMatrix*w;z=-v.z;gl_Position=projectionMatrix*v;}';
  const m = new T.ShaderMaterial({ uniforms: uni, side: T.DoubleSide, vertexShader: vs, fragmentShader: 'uniform sampler2D mapa;uniform vec3 o,q;uniform float luz,mono;uniform vec3 cor;varying vec3 p;varying float z;void main(){vec3 d=p-o;float f=max(.01,-d.z);vec2 u=vec2(.5+d.x/f/(q.x*q.y),1.-q.z+d.y/f/q.x);u=1.-abs(mod(u,2.)-1.);vec3 s=texture2D(mapa,u).rgb;s=mix(s,vec3(dot(s,vec3(.3,.6,.1))),mono);gl_FragColor=vec4(s*luz*cor,1.);}' });
  const geo = new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: vs, fragmentShader: 'varying float z;varying vec3 p;void main(){gl_FragColor=vec4(0.,0.,0.,z);}' }); // sem contorno, só profundidade
  const chao = new T.Mesh(new T.PlaneGeometry(60, d + 6), m), parede = new T.Mesh(new T.PlaneGeometry(60, 40), m); chao.rotation.x = -Math.PI / 2; chao.position.set(x, 0, -(d - 6) / 2); parede.position.set(x, 20, -d);
  const rec = new T.Mesh(new T.PlaneGeometry(60, d + 6), new T.ShadowMaterial({ opacity: sombra, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -40 })); rec.rotation.x = -Math.PI / 2; rec.position.set(x, .02, chao.position.z); rec.receiveShadow = true; rec.userData.semTinta = true;
  for (const o of [chao, parede]) o.userData.geo = geo; g.add(chao, parede, rec); cena.add(g); return { grupo: g, dist: d, luz: (v, cor = '#fff', mono = 0) => { uni.luz.value = v; uni.cor.value.set(cor); uni.mono.value = mono; }, camera: { pos: [x, altura, 0], alvo: [x, altura, -d], fov } };
}
