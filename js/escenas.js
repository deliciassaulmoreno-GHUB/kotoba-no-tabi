'use strict';
// ============================================================
//  ESCENAS DE LA VISTA 3D: combates, interiores, andenes y viajes.
//  Cada escena dice cómo se construye (build) y qué se ve en cada
//  momento (view: cámara, personajes y luces); js/tres.js la dibuja.
// ============================================================
const ESCENAS = (() => {
  const PI = Math.PI, TAU = PI * 2, { Malla, TREE } = MODELOS, wave = k => Math.sin(Math.max(0, Math.min(1, k)) * PI), ease = k => { k = Math.max(0, Math.min(1, k)); return 1 - (1 - k) ** 3; };
  const plain = s => String(s || '').replace(/\{([^|}]+)\|[^}]+\}/g, '$1').replace(/<[^>]*>/g, ''), R = (i, k) => h01(i, k, 41);

  const tall = () => document.body.classList.contains('tall');   // móvil en vertical: los textos van debajo, no encima

  // ---------- yōkai (miran hacia z+). Piezas: 0 cuerpo, 1 cabeza, 2 y 3 brazos (hombro a .68), 4 y 5 patas (cadera a .34) ----------
  const ojo = (m, x, y, z, r, iris = '3a2a2c') => { m.ell(x, y, z, r, r, r * .5, 'white:4', 0, 10); m.ell(x, y, z + r * .34, r * .56, r * .56, r * .3, iris, 0, 9); m.ell(x, y, z + r * .52, r * .28, r * .32, r * .2, '14101a', 0, 7); m.ell(x - r * .2, y + r * .24, z + r * .66, r * .13, r * .13, r * .08, 'white:4', 0, 5); };
  const dos = fn => [-1, 1].forEach(fn);
  const YOK = {
    chochin(m) {
      m.part = 0; const p = []; for (let i = 0; i <= 18; i++) { const v = i / 18; p.push([(.2 + .26 * Math.sin(PI * (.1 + v * .8))) * (i & 1 ? .95 : 1), .36 + v * .92]); } m.lathe(0, 0, p, 'e8743a', 5, 18);
      m.cyl(0, .28, 0, .27, .1, '2a2028'); m.cyl(0, 1.26, 0, .27, .1, '2a2028'); m.tube([[-.2, 1.36, 0], [0, 1.6, 0], [.2, 1.36, 0]], .02, '2a2028');
      ojo(m, 0, 1.02, .4, .17, 'c04020'); m.ell(0, .66, .4, .27, .12, .09, '2a1018', 0, 10); for (let i = -2; i <= 2; i++) m.lathe(i * .09, .47, [[0, .68], [.04, .76]], 'white:4', 0, 5);
      m.tube([[0, .64, .46], [.02, .5, .6], [.05, .3, .58], [.02, .16, .66]], .1, 'd83a48', 0, 8, .06);
    },
    tanuki(m) {
      const F = 'a3754a', D = '4a362c'; m.part = 0; m.ell(0, .46, 0, .37, .4, .33, F, 0, 12); m.ell(0, .43, .1, .29, .32, .26, 'f0dfc0', 0, 11);
      for (let i = 0; i < 5; i++) m.ell(.1 + i * .05, .3 + i * .1, -.34 - i * .05, .15 - Math.abs(i - 2) * .02, .11, .15, i % 2 ? D : F, 0, 8);
      [[2, -1], [3, 1]].forEach(([p, s]) => { m.part = p; m.tube([[s * .29, .66, .03], [s * .42, .5, .12], [s * .38, .36, .22]], .09, F, 0, 7, .075); m.ell(s * .38, .34, .24, .08, .08, .08, D, 0, 7); });
      m.part = 3; m.lathe(.42, .3, [[.09, .14], [.12, .26], [.05, .4], [.06, .46]], 'e9dcc0', 0, 9); [[4, -1], [5, 1]].forEach(([p, s]) => { m.part = p; m.ell(s * .17, .07, .1, .13, .08, .18, D, 0, 8); });
      m.part = 1; m.ell(0, 1, .02, .37, .31, .31, F, 0, 13); m.ell(0, .92, .2, .2, .15, .17, 'f0dfc0', 0, 9); dos(s => { m.ell(s * .25, 1.26, 0, .11, .12, .06, F, 0, 8); m.ell(s * .25, 1.26, .035, .06, .07, .04, D, 0, 7); m.ell(s * .16, 1.02, .24, .13, .1, .08, D, 0, 9); ojo(m, s * .15, 1.03, .3, .06); }); m.ell(0, .97, .37, .05, .035, .04, '14101a', 0, 7);
      m.at(0, 1.3, .06, () => { m.ell(0, .02, 0, .22, .025, .13, '6ab04a', 0, 9); m.bar([-.24, .03, 0], [.22, .05, 0], .012, '3f7a30'); }, .3);
    },
    kappa(m) {
      const F = '6cb45e', O = '4a7a3c'; m.part = 0; m.ell(0, .46, -.12, .36, .38, .26, O, 0, 10); for (let i = 0; i < 7; i++) m.ell(((i % 3) - 1) * .18, .3 + (i / 3 | 0) * .17, -.34, .1, .09, .05, '5f9448', 0, 6); m.ell(0, .46, .02, .28, .35, .24, F, 0, 11); m.ell(0, .43, .12, .22, .28, .16, 'e6d9a0', 0, 10);
      [[2, -1], [3, 1]].forEach(([p, s]) => { m.part = p; m.tube([[s * .24, .68, .02], [s * .4, .52, .1], [s * .4, .36, .22]], .075, F, 0, 7, .06); m.ell(s * .4, .33, .25, .1, .05, .1, F, 0, 7); }); [[4, -1], [5, 1]].forEach(([p, s]) => { m.part = p; m.cyl(s * .15, .06, 0, .08, .28, F, 0, .09, 8); m.ell(s * .16, .05, .1, .13, .05, .19, F, 0, 8); });
      m.part = 1; m.ell(0, 1, 0, .34, .3, .3, F, 0, 13); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; m.at(Math.sin(a) * .26, 1.2, Math.cos(a) * .23, () => m.lathe(0, 0, [[.08, 0], [0, -.2]], '2c3a2c', 0, 5), a, 1, -.5); }
      m.lathe(0, 0, [[.25, 1.24], [.27, 1.29], [.22, 1.3], [.2, 1.27]], 'white:4', 0, 14); m.lathe(0, 0, [[.21, 1.28], [0, 1.285]], '6cc4e0', 7, 14); dos(s => ojo(m, s * .15, 1.05, .25, .085)); m.lathe(0, 0, [], 'gold'); m.at(0, .9, .24, () => { m.ell(0, .03, .07, .16, .05, .13, 'f0b840', 0, 9); m.ell(0, -.03, .05, .13, .035, .1, 'd89a2c', 0, 8); });
    },
    tengu(m) {
      m.part = 0; m.lathe(0, 0, [[.3, .16], [.27, .3], [.2, .5], [.19, .62], [.12, .78], [0, .8]], 'f1ece0', 0, 12, .82); m.lathe(0, 0, [[.33, .14], [.3, .3], [.21, .48]], '3a4a78', 0, 12, .85); m.bar([-.12, .76, .1], [.1, .5, .19], .035, 'gold:3'); m.bar([.12, .76, .1], [-.1, .5, .19], .035, 'gold:3'); [0, 1, 2].forEach(i => m.ell(i % 2 ? .08 : -.08, .72 - i * .07, .18, .045, .045, .04, 'fbf4e4', 0, 6));
      dos(s => { for (let i = 0; i < 7; i++) m.at(s * .14, .72, -.16, () => m.ell(s * (.34 - i * .02), 0, 0, .34 - i * .015, .07, .025, i % 2 ? '2a2834' : '1c1a24', 0, 7), 0, 1, 0, s * (.75 - i * .27)); });
      [[2, -1], [3, 1]].forEach(([p, s]) => { m.part = p; m.tube([[s * .17, .7, 0], [s * .32, .5, .08], [s * .34, .4, .16]], .075, 'f1ece0', 0, 7, .12); m.ell(s * .34, .38, .2, .06, .06, .06, 'c8382c', 0, 7); });
      m.part = 3; m.bar([.34, .3, .24], [.36, .56, .3], .02, 'wood:3'); for (let i = -2; i <= 2; i++) m.at(.36, .54, .3, () => m.ell(0, .2, 0, .055, .2, .015, i % 2 ? 'e8e0d0' : '5a8a4a', 0, 6), 0, 1, 0, -i * .34);
      [[4, -1], [5, 1]].forEach(([p, s]) => { m.part = p; m.cb(s * .12, .1, .03, .15, .05, .28, 'wood:3', 0, .01); m.cb(s * .12, 0, .03, .14, .11, .05, 'wood:2', 0, .01); m.ell(s * .12, .16, .04, .07, .06, .1, 'fbf4e4', 0, 7); });
      m.part = 1; const H = 1.06; m.ell(0, H, 0, .29, .28, .27, 'd0382c', 0, 13); m.tube([[0, H - .02, .22], [0, H, .5], [0, H + .04, .68]], .06, 'dd4a38', 0, 9, .045); m.ell(0, H + .04, .69, .046, .046, .046, 'dd4a38', 0, 7); m.ell(0, H + .06, -.05, .33, .27, .28, 'f4f0ea', 0, 12, null, (x, y, z) => z > .3 && y < .5); dos(s => { m.ell(s * .29, H - .14, .04, .07, .22, .1, 'f4f0ea', 0, 7); ojo(m, s * .13, H + .04, .24, .06, 'd8a020'); m.bar([s * .05, H + .1, .28], [s * .22, H + .18, .23], .03, 'f4f0ea'); }); m.cb(0, H + .27, .08, .15, .13, .13, '1c1a24', 0, .02); m.ell(0, H - .2, .2, .1, .1, .07, 'f4f0ea', 0, 7);
    },
    karakasa(m) {
      m.part = 0; const n = 12; for (let i = 0; i < n; i++) { const a = i / n * TAU, b = (i + 1) / n * TAU, r = .5, P = (t, q, y) => [Math.sin(t) * q, y, Math.cos(t) * q]; m.set(i % 2 ? '8a58b0' : '9c6cc2', 0); m.quad(P(a, r, .4), P(b, r, .4), P(b, .24, .96), P(a, .24, .96)); m.quad(P(a, .24, .96), P(b, .24, .96), P(b, .03, 1.42), P(a, .03, 1.42)); m.quad(P(b, r, .4), P(a, r, .4), P(a, .1, .5), P(b, .1, .5)); m.bar(P(a, r + .015, .38), P(a, .24, .97), .014, 'e8dcc0', 0, 4); m.bar(P(a, .245, .97), P(a, .03, 1.42), .012, 'e8dcc0', 0, 4); }
      m.cyl(0, 1.38, 0, .05, .16, '2a2028'); m.lathe(0, 0, [[.255, .93], [.27, .96], [.25, .99]], 'e8dcc0', 0, 16); ojo(m, 0, .86, .27, .18, '3a7ab0'); m.at(0, .58, .4, () => m.ell(0, 0, 0, .19, .07, .06, '3a1020', 0, 9), 0, 1, -.4); m.tube([[0, .57, .42], [.05, .42, .56], [.02, .24, .6], [.1, .1, .7]], .085, 'e04a58', 0, 8, .05);
      m.part = 4; m.tube([[0, .5, 0], [0, .3, .03], [0, .12, 0]], .09, 'f0c8a0', 0, 8, .07); m.ell(0, .12, .06, .1, .06, .17, 'f0c8a0', 0, 8); m.cb(0, .04, .04, .24, .045, .36, 'wood:3', 0, .01); dos(s => m.cb(0, 0, .04 + s * .1, .22, .06, .05, 'wood:2', 0, .01));
      [[2, -1], [3, 1]].forEach(([p, s]) => { m.part = p; m.tube([[s * .32, .68, .06], [s * .5, .62, .16], [s * .6, .74, .24]], .045, 'f0c8a0', 0, 6, .035); m.ell(s * .61, .77, .25, .06, .06, .05, 'f0c8a0', 0, 7); });
    },
    kitsune(m) {
      const F = 'ec9440', W = 'fff6ea'; m.part = 0; for (let i = 0; i < 5; i++) { const a = (i - 2) * .5, x = Math.sin(a), y = Math.cos(a); m.tube([[x * .05, .25, -.2], [x * .34, .3 + y * .34, -.42], [x * .56, .45 + y * .62, -.36]], .07, F, 0, 8, .16); m.ell(x * .62, .5 + y * .72, -.32, .13, .17, .12, W, 0, 8); }
      m.ell(0, .36, -.05, .25, .32, .27, F, 0, 11); m.ell(0, .42, .1, .17, .24, .15, W, 0, 9); m.lathe(0, 0, [[.17, .6], [.21, .64], [.17, .68]], 'c8302c', 0, 12); m.ell(0, .58, .2, .05, .05, .05, 'gold', 7, 7);
      [[4, -1], [5, 1]].forEach(([p, s]) => { m.part = p; m.cyl(s * .1, .06, .16, .055, .34, F, 0, .07, 8); m.ell(s * .1, .05, .2, .07, .05, .1, '3a2a28', 0, 7); });
      m.part = 1; const H = .92; m.ell(0, H, .03, .28, .24, .24, F, 0, 12); m.ell(0, H - .08, .2, .13, .1, .18, W, 0, 9); m.ell(0, H - .05, .38, .035, .03, .03, '14101a', 0, 6); dos(s => { m.at(s * .18, H + .14, 0, () => { m.lathe(0, 0, [[.11, 0], [.08, .16], [0, .34]], F, 0, 7, .55); m.lathe(0, .035, [[.06, .02], [0, .24]], '4a2c28', 0, 5, .5); }, 0, 1, 0, -s * .25); m.ell(s * .19, H - .06, .13, .11, .09, .1, W, 0, 8); m.at(s * .115, H + .03, .235, () => { m.ell(0, 0, 0, .065, .035, .03, 'f4d050', 0, 8); m.ell(0, 0, .02, .02, .035, .02, '14101a', 0, 6); }, s * .3, 1, 0, s * .35); m.ell(s * .06, H + .15, .2, .03, .05, .03, 'c8302c', 0, 6); });
    },
    kodama(m) {
      const W = 'f4f8f0'; m.part = 0; m.ell(0, .3, 0, .2, .27, .18, W, 0, 10); [[2, -1], [3, 1]].forEach(([p, s]) => { m.part = p; m.tube([[s * .15, .46, 0], [s * .28, .34, .06], [s * .32, .24, .1]], .055, W, 0, 7, .045); }); [[4, -1], [5, 1]].forEach(([p, s]) => { m.part = p; m.ell(s * .1, .06, .04, .08, .07, .11, W, 0, 7); });
      m.part = 1; m.ell(0, .84, 0, .37, .34, .33, W, 0, 14); m.ell(.2, .95, .02, .22, .22, .22, W, 0, 9); m.ell(-.13, .86, .3, .075, .095, .05, '14181a', 0, 9); m.ell(.14, .84, .31, .055, .07, .05, '14181a', 0, 9); m.ell(.02, .66, .28, .045, .055, .05, '14181a', 0, 8); m.tube([[0, 1.15, 0], [.02, 1.3, 0], [.05, 1.4, .02]], .02, '5a9a40'); m.at(.05, 1.4, .02, () => { m.ell(.12, .04, 0, .13, .025, .07, '78c050', 0, 8); m.ell(-.1, .05, 0, .11, .025, .06, '92d066', 0, 8); });
    },
    umibozu(m) {
      const F = '39436e'; m.part = 0; m.lathe(0, 0, [[.62, -.1], [.55, .3], [.44, .75], [.4, 1.1], [.3, 1.36], [.14, 1.5], [0, 1.53]], F, 0, 18); [[2, -1], [3, 1]].forEach(([p, s]) => { m.part = p; m.tube([[s * .4, .7, .1], [s * .68, .55, .3], [s * .66, .8, .52]], .13, F, 0, 8, .09); [-1, 0, 1].forEach(i => m.ell(s * .66 + i * .07, .9, .54, .04, .09, .04, F, 0, 6)); });
      m.part = 1; dos(s => { m.ell(s * .16, 1.1, .33, .11, .12, .07, 'fff2b0', 5, 10); m.ell(s * .16, 1.09, .39, .04, .06, .03, '14101a', 0, 7); }); m.ell(0, .84, .4, .13, .035, .04, '1c2240', 0, 8);
      m.part = 0; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; m.ell(Math.sin(a) * .66, 0, Math.cos(a) * .62, .16, .08 + (i % 3) * .02, .13, i % 2 ? 'eaf6fa' : '9cd4e4', 0, 7); }
    },
  };

  // ---------- piezas que se mueven solas: trenes y paisaje de la ventanilla ----------
  const vagon = (m, L, c, c2, nose) => {
    m.box(-L / 2, .25, -.95, L, 2.15, 1.9, c, 0, .16); m.box(-L / 2 + .02, .62, -.97, L - .04, .16, 1.94, c2, 0, .02); m.box(-L / 2 + .3, 2.38, -.7, L - .6, .12, 1.4, 'metal:3', 0, .03);
    for (let x = -L / 2 + .9; x < L / 2 - .5; x += 1.12) { const d = Math.round((x + L / 2 - .9) / 1.12) % 4 === 2; if (d) { m.cb(x, .32, .96, .84, 1.72, .03, 'metal:3', 0, .01); [-.2, .2].forEach(o => m.cb(x + o, 1.1, .98, .3, .72, .03, '3a4a5c', 4, .01)); } else m.cb(x, 1.12, .96, .82, .72, .03, '3a4a5c', 4, .01); }
    if (nose) m.at(L / 2, 0, 0, () => { m.surf((u, v) => { const k = 1 - Math.pow(u, 2.2), a = v * PI; return [u * 4.2, .28 + (.12 + 2 * k) * Math.sin(a), -Math.cos(a) * .95 * (.25 + .75 * Math.pow(1 - u, .55))]; }, 12, 14, c, 0); m.ell(1.1, 1.9, 0, 1, .28, .5, '2a3440', 4, 9); });
    else m.cb(L / 2 + .01, 1.1, 0, .03, .8, 1.5, '3a4a5c', 4, .01); for (let x = -L / 2 + 1; x < L / 2; x += 2) m.cb(x, 0, 0, 1.2, .28, 1.5, 'black:1', 0, .02);
  };
  const isla = (m, h, w, c) => { m.lathe(0, 0, [[w, -.4], [w * .9, 0], [w * .84, .15]], 'e6d6a8', 0, 12, .7); [[0, 0, 1], [-.4, .1, .7], [.42, 0, .62]].forEach(([x, z, k]) => m.ell(x * w, 0, z * w, w * .55 * k, h * k, w * .45 * k, c, 1, 10)); };
  const T = {
    shin: m => { vagon(m, 15, 'f6f8fa', '2c5cb0', 1); }, tren: m => { vagon(m, 15, 'd8dce0', '4a9a4a', 0); }, metro: m => { vagon(m, 15, 'e4e6e8', 'f0902c', 0); },
    luz: m => { m.box(-.9, 0, 0, 1.8, .07, .05, 'fff6dc', 5, .01); }, pilar: m => { m.box(-.22, -2, 0, .44, 6, .3, '565a64', 6, .02); m.box(-.24, 1.05, .28, .48, .1, .05, 'e8b030', 0, .004); }, caja: m => { m.box(-.3, 0, 0, .6, .5, .16, '6a7078', 0, .03); m.cb(0, .3, .17, .08, .08, .03, '58e088', 5, .01); }, bala: m => vagon(m, 15, 'f6f8fa', '2c5cb0', 0),
    poste: m => { m.cyl(0, -1.2, 0, .07, 5, 'concrete:3', 0, .06, 7); m.cb(0, 3.2, .4, .07, .07, 1.1, 'metal:2', 7); },
    arbol: m => m.add(TREE.leaf(0), 0, 0, 0), arbol2: m => m.add(TREE.leaf(2), 0, 0, 0), sakura: m => m.add(TREE.sakura(1), 0, 0, 0), abeto: m => m.add(TREE.abeto(1), 0, 0, 0), pino: m => m.add(TREE.cedar(0), 0, 0, 0),
    casa: m => { m.cb(0, 0, 0, 3, 1.3, 2.2, 'f2eadc', 0, .04); [-.8, .1, .9].forEach(x => m.cb(x, .5, 1.1, .5, .5, .05, 'glass:3', 4, .01)); m.gable(-1.8, -1.4, 3.6, 2.8, 1.3, .9, 'kawara', 'plaster'); }, casa2: m => { m.cb(0, 0, 0, 2.6, 2.3, 2.2, 'e4d6c0', 0, .04); [-.7, .1, .8].forEach(x => [.5, 1.5].forEach(y => m.cb(x, y, 1.1, .5, .5, .05, 'glass:3', 4, .01))); m.gable(-1.6, -1.4, 3.2, 2.8, 2.3, .8, 'copper', 'plaster'); },
    bloque: m => m.cb(0, 0, 0, 4, 6.5, 3, 'd4d6da', 12, .06), bloque2: m => m.cb(0, 0, 0, 3, 9.5, 3, 'b4c0cc', 12, .06),
    monte: m => { m.lathe(0, 0, [[15, -1], [11, 2.4], [6, 5.6], [2, 7.6], [0, 8]], '7a9c8a', 0, 18, .6); }, montenieve: m => { m.lathe(0, 0, [[15, -1], [9, 4], [5, 6.4]], '8ca6b8', 0, 18, .6); m.lathe(0, 0, [[5.1, 6.3], [2, 8.4], [0, 9]], 'f6faff', 0, 18, .6); },
    fuji: m => { m.lathe(0, 0, [[26, -1], [15, 4.5], [8.5, 10]], '6c86b4', 0, 28, .5); m.lathe(0, 0, [[8.7, 9.8], [4.6, 14.6], [3, 16.6], [2.4, 16.3], [0, 16]], 'f8fbff', 0, 28, .5); },
    campo: m => { m.cb(0, -.06, 0, 5.4, .08, 3.6, '9cc85a', 0, .02); for (let i = 0; i < 7; i++) m.cb(0, 0, -1.5 + i * .5, 5.2, .1, .14, '7ab048', 0, .02); }, agua: m => { m.cb(0, -.06, 0, 5.4, .08, 3.6, 'a8d4e0', 7, .02); for (let i = 0; i < 6; i++) m.cb(0, .0, -1.4 + i * .55, 5, .07, .07, '82bc52', 0, .01); }, nieve: m => m.cb(0, -.06, 0, 5, .1, 3, 'e4ecf6', 0, .04),
    nube: m => { [[0, 0, 2.6, .9], [-2, -.2, 1.7, .6], [2.1, -.1, 1.9, .7], [.7, .5, 1.5, .7], [-.9, .4, 1.3, .6]].forEach(([x, y, r, h]) => m.ell(x, y, 0, r, h, r * .8, 'ffffff', 0, 10)); },
    isla1: m => isla(m, 4.2, 6, '6aa05a'), isla2: m => isla(m, 2.6, 4, '7cb068'), espuma: m => { m.ell(0, 0, 0, .9, .03, .1, 'f4fbff', 0, 8); m.ell(.5, 0, .25, .5, .03, .08, 'f4fbff', 0, 7); },
    velero: m => { m.box(-.9, 0, -.25, 1.8, .4, .5, 'wood:3', 3, .08); m.cyl(0, .4, 0, .04, 2.2, 'wood:2'); m.set('fdf6e6', 0); m.tri([.08, .6, 0], [1, .6, 0], [.08, 2.4, 0]); m.tri([1, .6, .01], [.08, .6, .01], [.08, 2.4, .01]); },
  };
  const thing = n => { const m = new Malla(); if (YOK[n]) YOK[n](m); else { m.part = 255; T[n](m); } return m; };

  // ---------- interiores: habitaciones de 10 × 7 abiertas por delante ----------
  const RW = 10, RD = 7, room = (k, fn) => ({ build: A => { const m = new Malla(); fn(m, A); return [{ gnd: Array(RD).fill('p'.repeat(RW)), tiles: Array(RD).fill(' '.repeat(RW)), trees: [], props: [], bld: [] }, { chunks: [m], foot: [], fx: [], tall: [], hide: [] }]; }, key: k });
  const shell = (m, floor, mt, wall, trim, H = 2.7) => {
    m.box(-.2, -.3, -.2, RW + .4, .3, RD + .4, 'wood:1', 0, .02); if (mt === 'tatami') { for (let z = 0; z < 4; z++) for (let x = 0; x < 5; x++) { const X = x * 2 - (z & 1 ? 1 : 0), a = Math.max(0, X), b = Math.min(RW, X + 2); m.box(a, 0, z * 1.75, b - a, .02, 1.75, (x + z) & 1 ? 'c8c484' : 'd2cd90', 0, .004); m.box(a, .012, z * 1.75, b - a, .015, .05, '3f5a3c', 0, .002); } m.box(8, .01, 6.98, 2, .01, .02, '3f5a3c'); }
    else m.box(0, 0, 0, RW, .02, RD, floor, mt, .002);
    m.box(-.2, 0, -.2, RW + .4, H, .2, wall, 0, .01); [-.2, RW].forEach(x => m.box(x, 0, 0, .2, H, RD - 1.6, wall, 0, .01)); m.box(0, 0, 0, RW, .14, .05, trim, 3, .01); m.box(-.2, H, -.2, RW + .4, .12, .24, trim, 3, .02); [-.2, RW - .02].forEach(x => m.box(x, H, 0, .22, .12, RD - 1.6, trim, 3, .02));
  };
  const post = (m, x, z, h, c) => m.cb(x, 0, z, .18, h, .18, c, 3, .02);
  const counter = (m, x, z, w, c = 'wood:3', top = 'wood:4', h = .72) => { m.box(x, 0, z, w, h, .6, c, 3, .02); m.box(x - .06, h, z - .05, w + .12, .07, .7, top, 3, .02); };
  const shelf = (m, x, y, w, n, seed) => { m.box(x, y, .04, w, .05, .42, 'wood:3', 3, .01); const C = ['c8402e', '3a6ab0', 'e8b838', '5a9a58', 'e8e0d0', '8a58b0', 'd8788c']; for (let i = 0; i < n; i++) { const X = x + (i + .5) * w / n, c = C[Math.floor(R(i, seed) * 7)], k = i + seed & 3; if (k === 0) m.cyl(X, y + .05, .24, .1, .26, c, 0, .07, 9); else if (k === 1) m.cb(X, y + .05, .24, .24, .2, .22, c, 0, .02); else if (k === 2) { m.lathe(X, .24, [[.07, y + .05], [.12, y + .15], [.05, y + .28], [.06, y + .32]], c, 0, 9); } else m.ell(X, y + .16, .24, .12, .12, .12, c, 0, 8); } };
  const shoji = (m, x, y, w, h, n = 3) => { m.box(x, y, .01, w, h, .05, 'fff6dc', 5, .005); for (let i = 0; i <= n; i++) m.box(x + i * w / n - .025, y, .03, .05, h, .06, 'wood:2', 3, .005); for (let i = 0; i <= 3; i++) m.box(x, y + i * h / 3 - .02, .04, w, .04, .05, 'wood:2', 3, .005); };
  const papel = (m, x, y, z, r) => { m.lathe(x, z, [[r * .4, y], [r, y + r * .6], [r, y + r * 1.2], [r * .4, y + r * 1.8]], 'fff0c0', 5, 12); m.bar([x, y + r * 1.8, z], [x, 2.7, z], .01, 'black:2'); };
  const planta = (m, x, z) => { m.lathe(x, z, [[.15, 0], [.2, .32], [.17, .33]], '4a6a90', 0, 10); for (let i = 0; i < 7; i++) { const a = i * .9; m.tube([[x, .3, z], [x + Math.sin(a) * .16, .7, z + Math.cos(a) * .16], [x + Math.sin(a) * .36, .82 + (i % 3) * .1, z + Math.cos(a) * .36]], .035, i % 2 ? '5a9a48' : '74b45a', 0, 5, .01); } };
  const ROOMS = {
    ryokan(m, A) {
      shell(m, 0, 'tatami', 'ecdcb8', 'wood:2'); shoji(m, 3.2, .5, 3.4, 1.8, 6); [0.3, 2.9, 6.9, 9.7].forEach(x => post(m, x, .12, 2.7, 'wood:2'));
      m.box(7.1, 0, .05, 2.4, .16, .8, 'wood:1', 3, .02); m.sign(7.9, .7, .06, .62, 1.5, '一期一会', 'black:0', 'fbf4e0', 1, A); m.lathe(8.9, .4, [[.1, .16], [.15, .3], [.06, .48], [.08, .54]], '4a7a9a', 0, 10); m.tube([[8.9, .5, .4], [8.95, .9, .42], [8.8, 1.2, .5]], .02, 'bark:2', 3); [[8.8, 1.2], [8.95, 1.02], [8.86, .86]].forEach(([x, y]) => m.ell(x, y, .5, .08, .07, .07, 'sakura:4', 0, 7));
      m.box(.5, .02, .5, 2.1, 1.6, .5, 'wood:3', 3, .02); [.55, 1.6].forEach(x => m.box(x, .1, .98, .95, 1.42, .05, 'f4ead0', 0, .01));
      m.box(6.6, .02, 3, 1.5, .14, 2.4, 'f6f2ea', 0, .06); m.box(6.55, .1, 3.7, 1.6, .16, 1.75, 'c05a70', 0, .07); m.box(6.55, .2, 3.65, 1.6, .08, .4, 'fbf6ee', 0, .04); m.cb(7.35, .16, 3.25, .6, .14, .32, 'fdfaf2', 0, .06);
      m.cb(2.2, .28, 3.9, 1.5, .07, 1, 'wood:2', 3, .02); [[1.6, 3.5], [2.8, 3.5], [1.6, 4.3], [2.8, 4.3]].forEach(([x, z]) => m.cb(x, 0, z, .08, .28, .08, 'wood:2', 3)); m.ell(2.1, .42, 3.8, .14, .1, .12, '3a4a3c', 7, 9); [[1.8, 4], [2.6, 4]].forEach(([x, z]) => m.cyl(x, .35, z, .05, .08, 'e8e0d0', 0, .06, 9)); [[2.2, 4.8], [2.2, 3]].forEach(([x, z]) => m.cb(x, .02, z, .6, .08, .55, '8a3a4a', 0, .03)); papel(m, 5, 1.95, 2.4, .22); planta(m, .5, 4.9);
    },
    templo(m, A) {
      shell(m, 'wood:3', 3, 'e8dcc4', 'red:2', 3); [.6, 3, 7, 9.4].forEach(x => { m.cyl(x, 0, .6, .15, 3, 'verm:3', 0, .15, 10); m.lathe(x, .6, [[.22, 0], [.22, .12], [.16, .16]], 'gold:3', 7, 10); }); m.box(3.2, 0, .1, 3.6, .7, 1, '6a2420', 0, .03); m.box(3.1, .7, .05, 3.8, .08, 1.15, 'gold:3', 7, .02); m.box(3.4, .78, .06, 3.2, 1.9, .06, 'gold:2', 7, .02);
      m.at(5, .8, .55, () => { const G = 'gold:4'; m.lathe(0, 0, [[.46, 0], [.5, .1], [.4, .16]], 'd8788c', 0, 14, .7); m.ell(0, .28, .04, .42, .13, .26, G, 7, 11); m.lathe(0, 0, [[.24, .22], [.27, .5], [.16, .72], [0, .74]], G, 7, 11, .8); m.ell(0, .88, .02, .15, .18, .15, G, 7, 10); m.ell(0, 1.06, 0, .07, .06, .07, G, 7, 7); dos(s => m.tube([[s * .24, .6, 0], [s * .32, .42, .12], [s * .06, .32, .26]], .07, G, 7, 7)); m.at(0, .7, -.2, () => m.lathe(0, 0, [], G)); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; m.bar([Math.sin(a) * .3, .85 + Math.cos(a) * .3, -.28], [Math.sin(a) * .5, .85 + Math.cos(a) * .5, -.28], .02, G, 7, 4); } });
      dos(s => { m.cyl(5 + s * 1.4, .78, .75, .05, .34, 'white:4', 0, .05, 8); m.ell(5 + s * 1.4, 1.2, .75, .04, .08, .04, 'ffd060', 5, 7); m.lathe(5 + s * .95, .85, [[.08, .78], [.12, .9], [.05, 1.02]], 'gold:3', 7, 9); [0, 1, 2].forEach(i => m.ell(5 + s * .95 + (i - 1) * .09, 1.14 + (i % 2) * .08, .85, .07, .06, .06, i % 2 ? 'fbe6ee' : 'e88aa4', 0, 7)); m.sign(5 + s * 3.2 - .28, .9, .16, .56, 1.7, s < 0 ? '南無阿弥陀' : '諸行無常', 'gold:4', '6a2a6a', 1, A); });
      m.at(1.5, 0, 2.7, () => { m.cb(0, 0, 0, .9, .4, .7, 'wood:1', 3, .02); m.at(0, .85, 0, () => { m.lathe(0, 0, [[.36, -.45], [.46, 0], [.36, .45]], 'red:3', 0, 16); [-.45, .45].forEach(y => m.lathe(0, 0, [[.36, y], [0, y + Math.sign(y) * .01]], 'f4e8cc', 0, 16)); }, .5, 1, PI / 2); }); m.lathe(8.4, 2.8, [[.3, 0], [.34, .1], [.24, .3], [.34, .5], [.3, .52]], 'copper:3', 7, 12); m.ell(8.4, .5, 2.8, .26, .06, .26, 'b0a898', 0, 9); [-.06, .02, .1].forEach(x => m.bar([8.4 + x, .5, 2.8], [8.4 + x, .8, 2.8], .01, '7a5a3c')); m.cb(5, .02, 4.9, .9, .08, .8, '7a3a8a', 0, .03); [2, 8].forEach(x => papel(m, x, 2, 1.8, .22));
    },
    tienda(m, A) {
      shell(m, 'wood:4', 3, 'f0e4cc', 'wood:2'); [.3, 9.7].forEach(x => post(m, x, .12, 2.7, 'wood:2')); [.75, 1.4, 2.05].forEach((y, i) => { shelf(m, .6, y, 3, 8, i); shelf(m, 6.4, y, 3, 8, i + 4); }); m.noren(3.9, 1.35, .1, 2.2, .7, '2f4a80', '商い中', A); m.box(3.95, 0, .02, 2.1, 1.95, .04, '4a3428', 0, .01); counter(m, 3.1, 2.7, 3.8); m.cb(3.6, .79, 3, .5, .3, .34, '3a3a44', 0, .03); m.cyl(6.3, .79, 3, .16, .2, 'e8e0d0', 0, .13, 10); [[1.6, 3.6], [8.4, 3.6]].forEach(([x, z], j) => { m.cb(x, 0, z, 1.5, .5, 1, 'wood:3', 3, .02); for (let i = 0; i < 8; i++) m.cb(x - .52 + (i % 4) * .35, .5, z - .22 + (i >> 2) * .42, .28, .16, .3, ['e88aa4', 'f4e8cc', '8ac070', 'c8402e', 'f0b840'][(i + j) % 5], 0, .04); }); [2.4, 7.6].forEach(x => m.lantern(x, 1.95, 1.9, .2, .46, 'red:4', '祭', A)); planta(m, 9.4, 4.9);
    },
    cocina(m, A) {
      ROOMS_BASE(m, A); m.noren(1, 1.9, .1, 8, .5, 'b03a34', 'いらっしゃい', A); shelf(m, .8, 1.35, 8.4, 20, 3); m.box(.6, 0, .05, 8.8, .9, .7, 'metal:4', 7, .03); [2, 3, 7].forEach((x, i) => { m.cyl(x, .9, .4, .24, .24, 'metal:2', 7, .26, 12); m.lathe(x, .4, [[.25, 1.12], [0, 1.13]], ['d8a050', 'c86a3a', 'f0e0c0'][i], 0, 12); }); counter(m, 1.2, 2.7, 7.6, 'wood:3', 'wood:4', .8); for (let i = 0; i < 6; i++) { const x = 1.9 + i * 1.24; if (i !== 2 && i !== 3) { m.lathe(x, 3.05, [[.08, .87], [.17, .98], [.16, .99]], 'c8402e', 0, 12); m.lathe(x, 3.05, [[.15, .96], [0, .97]], 'f0d090', 0, 12); } m.cyl(x, 0, 3.9, .16, .46, 'wood:2', 3, .17, 10); m.cyl(x, .46, 3.9, .2, .06, 'c8402e', 0, .2, 12); } [2, 8].forEach(x => m.lantern(x, 1.95, 2.2, .2, .46, 'red:4', '食', A));
    },
    moderna(m, A) {
      shell(m, 'e6e4e0', 0, 'f6f6f4', 'metal:3'); for (let x = 1; x < RW; x++) m.box(x, .015, 0, .02, .01, RD, 'c8c8c6', 0, .001); for (let z = 1; z < RD; z++) m.box(0, .015, z, RW, .01, .02, 'c8c8c6', 0, .001); m.box(.4, 0, .05, 3.2, 2.1, .6, 'metal:4', 0, .03); m.box(.5, .12, .5, 3, 1.85, .14, 'd8f0fa', 5, .01); for (let i = 0; i < 24; i++) m.cyl(.72 + (i % 8) * .37, .2 + (i >> 3) * .6, .72, .08, .34, ['e85048', '48a0e0', 'f0c040', '58b068', 'f0f0f0'][i * 3 % 5], 0, .07, 8);
      [.6, 1.2, 1.8].forEach((y, i) => shelf(m, 6.3, y, 3.2, 9, i + 9)); m.box(3.9, 1.75, .04, 2.2, .62, .1, '20242e', 0, .03); m.sign(3.98, 1.8, .15, 2.04, .5, 'WELCOME', '7af0ff', null, 0, A, 1); counter(m, 3.1, 2.7, 3.8, 'fbfbf8', 'c8402e'); m.cb(3.7, .79, 3, .46, .34, .3, '2a2e38', 0, .03); m.cb(3.7, .95, 3.16, .36, .16, .02, '7af0c0', 5, .005); [[1.7, 3.7], [8.3, 3.7]].forEach(([x, z], j) => { m.cb(x, 0, z, 1.7, .9, .6, 'f0f0ee', 0, .03); [.12, .5, .92].forEach((y, r) => { for (let i = 0; i < 6; i++) m.cb(x - .68 + i * .27, y, z + (r < 2 ? .25 : 0), .2, .24, .18, ['e85048', '48a0e0', 'f0c040', '58b068', 'e88ac0'][(i + r + j) % 5], 0, .02); }); }); [2.5, 7.5].forEach(x => m.cb(x, 2.62, 2.4, 1.8, .05, .22, 'fffdf4', 5, .01)); planta(m, 9.4, 5);
    },
    museo(m, A) {
      shell(m, 'c8bfae', 6, '8a3f3a', 'gold:2', 3); [[1.2, 'e8dcc0', '富士'], [4.1, 'd0e0ec', '波'], [7, 'f0e0c8', '鳥獣']].forEach(([x, c, t]) => { m.box(x - .08, 1.1, .02, 1.96, 1.36, .08, 'gold:3', 7, .03); m.sign(x, 1.2, .13, 1.8, 1.16, t, '2a3a5a', c, 0, A); }); [[1.6, 0], [8.4, 1]].forEach(([x, k]) => { m.cb(x, 0, 2.6, .9, .8, .9, 'f0ece2', 0, .03); if (k) m.lathe(x, 2.6, [[.14, .8], [.3, 1.1], [.26, 1.4], [.1, 1.55], [.14, 1.68]], '3a6aa8', 7, 14); else { m.lathe(x, 2.6, [[.2, .8], [.28, 1.05], [.2, 1.3], [0, 1.32]], '7a2c28', 7, 11, .8); m.ell(x, 1.45, 2.6, .17, .17, .17, '2a2a32', 7, 10); dos(s => m.tube([[x + s * .06, 1.56, 2.7], [x + s * .2, 1.7, 2.74], [x + s * .22, 1.86, 2.72]], .025, 'gold', 7)); } }); [[3, 3.4], [7, 3.4], [.7, 3.8], [9.3, 3.8]].forEach(([x, z]) => { m.cyl(x, 0, z, .05, .75, 'gold:3', 7, .05, 8); m.ell(x, .8, z, .07, .07, .07, 'gold:4', 7, 8); }); [[.7, 3.8, 3, 3.4], [7, 3.4, 9.3, 3.8]].forEach(([a, b, c, d]) => m.tube([[a, .7, b], [(a + c) / 2, .5, (b + d) / 2], [c, .7, d]], .035, 'b02a3a', 0, 7)); counter(m, 3.9, 2.6, 2.2, '6a3a30', 'wood:4'); [2.1, 5, 7.9].forEach(x => m.cb(x, 2.85, .4, .5, .08, .16, 'fff4d8', 5, .01));
    },
    castillo(m, A) {
      shell(m, 'wood:3', 3, 'e8d8ac', 'wood:1', 3); for (let i = 0; i < 6; i++) { m.box(2 + i, .1, .12 + (i & 1) * .14, 1, 1.9, .06, 'gold:4', 7, .01); m.box(2 + i, .08, .1 + (i & 1) * .14, .05, 1.94, .1, 'black:1', 0, .01); } [[2.6, 1.2, .4], [4.3, .8, .55], [6.2, 1.1, .5], [7.4, .7, .35]].forEach(([x, y, r], i) => { m.ell(x, y, .3, r, r * .5, .05, '4a7a48', 0, 9); m.tube([[x, .15, .3], [x + .1, y * .6, .3], [x, y, .3]], .05, '6a4a34'); });
      m.box(3.2, .02, 1.1, 3.6, .2, 1.8, 'wood:2', 3, .02); m.box(3.35, .2, 1.2, 3.3, .04, 1.6, 'c8c484', 0, .01); [1.1, 8.9].forEach((x, i) => m.at(x, 0, 1.3, () => { m.cb(0, 0, 0, .8, .4, .6, 'black:1', 0, .03); m.lathe(0, 0, [[.3, .45], [.24, .7], [.3, 1], [.12, 1.16], [0, 1.17]], i ? '2f3f70' : '8a2a28', 7, 12, .8); dos(s => m.cb(s * .34, .8, 0, .2, .3, .26, i ? '2f3f70' : '8a2a28', 7, .04)); m.ell(0, 1.32, 0, .18, .18, .18, '24242c', 7, 11); m.lathe(0, 0, [[.3, 1.3], [.2, 1.42]], '24242c', 7, 12); dos(s => m.tube([[s * .06, 1.45, .16], [s * .24, 1.6, .2], [s * .3, 1.84, .18]], .025, 'gold', 7)); })); [[.6, 3.2], [9.4, 3.2]].forEach(([x, z]) => { m.cb(x, 0, z, .3, .06, .3, 'black:1'); m.cyl(x, 0, z, .03, 1.1, 'black:1', 0, .03, 7); m.cb(x, 1, z, .3, .42, .3, 'fff0c8', 5, .02); }); [.14, 9.86].forEach((x, i) => m.sign(i ? 8.6 : .5, 1.7, .1, 1, 1, i ? '忠' : '義', 'black:0', 'fbf4e0', 0, A)); m.cb(5, .02, 4.9, .9, .07, .8, '3a4a80', 0, .03);
    },
    estacion(m, A) {
      const id = G.mapId, name = plain(PLACE_JP[id] || '駅'); shell(m, 'd6d3cc', 0, 'f2f0ea', 'metal:2', 3); for (let x = 1; x < RW; x++) m.box(x, .015, 0, .025, .01, RD, 'b4b2ac', 0, .001); for (let z = 1; z < RD; z++) m.box(0, .015, z, RW, .01, .025, 'b4b2ac', 0, .001); m.box(4.7, .02, 3.4, .5, .025, 3.6, 'f0c030', 0, .004); for (let i = 0; i < 18; i++) for (let j = 0; j < 3; j++) m.cb(4.8 + j * .15, .04, 3.5 + i * .19, .05, .015, .05, 'd8a820', 0, .004);
      m.box(.4, 2.05, .06, 9.2, .62, .12, '1c5a3a', 0, .02); m.sign(3.4, 2.1, .2, 3.2, .52, name + '駅', 'white:4', null, 0, A, 1); m.sign(.6, 2.16, .2, 2.4, .4, 'きっぷうりば', 'ffe070', null, 0, A, 1); m.sign(7.1, 2.16, .2, 2.3, .4, '改札口 →', 'ffe070', null, 0, A, 1);
      [.6, 1.6, 2.6].forEach((x, i) => { m.box(x, 0, .05, .86, 1.75, .5, 'metal:4', 0, .03); m.box(x + .06, .1, .5, .74, 1.5, .08, ['3a8a5a', '3a6ab0', '3a8a5a'][i], 0, .02); m.box(x + .14, .95, .57, .58, .44, .03, 'a8e8f8', 5, .01); m.cb(x + .3, .6, .58, .24, .06, .03, 'black:1'); m.cb(x + .62, .7, .58, .1, .16, .03, 'gold:4', 7, .01); });
      m.box(3.8, 0, .02, 2.4, 1.95, .06, '6a8494', 4, .01); m.box(3.75, .02, 2.4, 2.5, .86, .5, 'fbfaf4', 0, .03); m.box(3.65, .86, 2.32, 2.7, .08, .66, 'wood:3', 3, .02); [3.72, 6.2].forEach(x => m.box(x, .9, 2.55, .06, 1.05, .06, 'metal:3', 7, .01)); m.box(3.72, 1.92, 2.55, 2.54, .06, .06, 'metal:3', 7, .01); m.cb(4.15, .94, 2.66, .4, .26, .06, '20242e', 0, .02); m.sign(3.86, .3, 2.93, 2.28, .36, 'みどりの窓口', '2a7a4a', null, 0, A);
      const dest = [...new Set(linksFrom(id).map(l => plain(PLACE_JP[l.to])))].slice(0, 4); m.box(6.7, .62, .06, 2.7, 1.32, .1, '14161c', 0, .02); dest.forEach((d, i) => { m.sign(6.82, 1.62 - i * .31, .18, 1.5, .25, d, 'ffb040', null, 0, A, 1); m.sign(8.5, 1.62 - i * .31, .18, .8, .25, `${9 + i}:${['04', '18', '32', '47'][i]}`, '70f090', null, 0, A, 1); });
      [7, 7.8, 8.6, 9.4].forEach((x, i) => { m.box(x, 0, 2.6, .24, .82, 1.3, 'metal:4', 0, .05); m.box(x + .02, .8, 2.7, .2, .04, .5, i % 2 ? '58d088' : '48a8f0', 5, .01); if (i < 3) m.box(x + .3, .3, 3.2, .22, .36, .04, 'f0a030', 0, .02); }); m.cb(1.2, .34, 4.1, 1.8, .07, .5, 'wood:3', 3, .02); [.5, 1.9].forEach(x => m.cb(x, 0, 4.1, .08, .36, .4, 'metal:2', 7)); planta(m, .5, 2.6);
    },
  };
  function ROOMS_BASE(m) { shell(m, 'wood:3', 3, 'e8d4ac', 'wood:1'); [.3, 9.7].forEach(x => post(m, x, .12, 2.7, 'wood:1')); }
  const cooks = /takoy|okonom|kushi|chef|helad|dulc|pastel|chaya|coc/i;
  // interior de una puerta, según el edificio y quién atiende
  function inside(d, x, y) {
    const b = G.map.bld.find(b => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.d), t = b ? b.t : '';
    const k = d.train ? 'estacion' : d.heal ? 'ryokan' : d.id === 'hayakawa' || t === 'tokyoeki' ? 'estacion' : t === 'museo' || t === 'reloj' || t === 'relojero' ? 'museo' : t === 'castillo' ? 'castillo' : cooks.test(d.name || '') ? 'cocina' : /hall|oura/.test(t) ? 'templo' : /modern|cilindro|pantalla|tocho|torre|esfera|zoo|almacen/.test(t) ? 'moderna' : /gassho|hut|dogo/.test(t) ? 'ryokan' : 'tienda';
    return { k, look: d.look || (d.train ? 'guard' : d.heal ? 'lady' : 'oldlady'), t0: G.t, id: d.id, x: 5, z: 6.5, yaw: PI, w: null };
  }
  // ---------- andar por dentro: muebles (x0, z0, x1, z1), sitio de quien atiende y clientes ----------
  const SEAT = { ryokan: [4.4, 2.3], templo: [5, 2.2], castillo: [5, 2.1, .24], estacion: [5, 1.75], museo: [5, 2.15] }, seatOf = k => SEAT[k] || [5, 2.1];
  const SOLID = {
    ryokan: [[6.5, 2.95, 8.2, 5.45], [1.4, 3.35, 3, 4.45], [.4, 0, 2.7, 1.1], [7, 0, 9.6, .9], [.2, 4.6, .8, 5.2]], templo: [[3, 0, 7, 1.35], [.95, 2.2, 2.05, 3.2], [8, 2.4, 8.8, 3.2]], tienda: [[3.05, 0, 6.95, 3.35], [.85, 3.1, 2.35, 4.1], [7.65, 3.1, 9.15, 4.1], [9.1, 4.6, 9.7, 5.2]], cocina: [[0, 0, 10, 4.15]],
    moderna: [[3.05, 0, 6.95, 3.35], [.85, 3.4, 2.55, 4], [7.45, 3.4, 9.15, 4], [.4, 0, 3.6, .7], [9.1, 4.7, 9.7, 5.3]], museo: [[3.85, 0, 6.15, 3.25], [.6, 2.1, 3.1, 3.9], [6.9, 2.1, 9.4, 3.9]], castillo: [[3.15, 1.05, 6.85, 2.95], [.6, .9, 1.6, 1.7], [8.4, .9, 9.4, 1.7], [.4, 3, .8, 3.4], [9.2, 3, 9.6, 3.4]], estacion: [[3.6, 0, 6.4, 3.05], [6.85, 2.5, 9.7, 4], [.3, 3.8, 2.1, 4.4], [.2, 2.3, .8, 2.9]],
  };
  const GUEST = { cocina: [[3.14, 3.9, PI, .16, 1], [8.1, 3.9, PI, .16, 1]], tienda: [[8.4, 2.5, 0]], moderna: [[8.3, 4.5, PI]], museo: [[2.7, 1.2, PI * .95], [7.6, 1.3, PI * 1.1]], templo: [[2.9, 4.6, PI * .8]] };
  const roomFree = (st, x, z) => x > .3 && x < RW - .3 && z > .75 && z < RD && ![...SOLID[st.k], [seatOf(st.k)[0] - .3, seatOf(st.k)[1] - .3, seatOf(st.k)[0] + .3, seatOf(st.k)[1] + .3], ...(GUEST[st.k] || []).map(([a, b]) => [a - .25, b - .25, a + .25, b + .25])].some(([a, b, c, d]) => x > a - .27 && x < c + .27 && z > b - .27 && z < d + .27);
  // lo que se tiene delante: quien atiende o algo que mirar
  function facing(st) {
    const [ax, az] = seatOf(st.k); let best = null, bd = 9; [[ax, az, null], ...COSAS[st.k]].forEach((c, i) => { const dx = c[0] - st.x, dz = c[1] - st.z, d = Math.hypot(dx, dz), a = Math.abs(((Math.atan2(dx, dz) - st.yaw + PI) % TAU + TAU) % TAU - PI); if (d < (i ? 2 : 2.7) && a < (i ? .8 : 1) && d * (1 + a) < bd) { bd = d * (1 + a); best = { i, c, at: [c[0], c[1]] }; } }); return best;
  }
  // Se entra andando, se va a donde se quiera y se sale por abajo (o con B)
  async function roomWalk(st, event) {
    let act = false, out = false, menu = false, last = performance.now(); const here = () => G.stage === st && TRES.on();
    const m = { key: k => { if (k === 'a') act = true; else if (k === 'b') out = true; else if (k === 'start') menu = true; } }; pushModal(m);
    try {
      for (st.w = 0; st.z > 5.3 && here(); await sleep(16)) { const n = performance.now(), dt = Math.min(.05, (n - last) / 1000); last = n; st.z -= dt * 2.6; st.w += dt * 9; } st.w = null; act = out = false;
      if (!S.flags.sala3d) { S.flags.sala3d = true; toast(TOUCH ? 'Cruceta: andar · A: hablar o mirar · B: salir' : 'Flechas: andar · Z: hablar o mirar · X: salir', 4200); }
      while (here() && modals.includes(m)) {
        const n = performance.now(), dt = Math.min(.05, (n - last) / 1000); last = n;
        if (menu) { menu = false; st.w = null; await mainMenu(); last = performance.now(); continue; }
        if (act) { act = false; const f = facing(st); if (f) { st.w = null; st.to = Math.atan2(f.at[0] - st.x, f.at[1] - st.z); if (f.i) { sfx('sel'); await say({ who: S.name, vo: YO, jp: f.c[2], es: f.c[3] }); } else { st.talk = true; try { await event(); } finally { st.talk = false; } } out = false; last = performance.now(); continue; } }
        const dx = (held.right ? 1 : 0) - (held.left ? 1 : 0), dz = (held.down ? 1 : 0) - (held.up ? 1 : 0);
        if (dx || dz) {
          const v = (held.run ? 4.6 : 2.9) * dt / Math.hypot(dx, dz); st.to = Math.atan2(dx, dz); st.w = (st.w || 0) + dt * (held.run ? 13 : 9);
          if (roomFree(st, st.x + dx * v, st.z)) st.x += dx * v; if (roomFree(st, st.x, st.z + dz * v)) st.z += dz * v; if (st.z > 6.45 && dz > 0) out = true;
        } else st.w = null;
        if (st.to !== undefined) st.yaw += (((st.to - st.yaw + PI) % TAU + TAU) % TAU - PI) * Math.min(1, dt * 14);
        if (out) return; await sleep(16);
      }
    } finally { popModal(m); }
  }
  const GENTE = ['suit', 'girl', 'suitf', 'kid', 'traveler', 'oldman', 'teen', 'mama'];
  function stage(st) {
    const el = (G.t - st.t0) / 1000;
    if (st.k === 'anden') return anden(st, el);
    const seat = seatOf(st.k), mark = markOf(st.id);
    return { ...room(`in_${st.k}_${st.k === 'estacion' ? G.mapId : ''}`, ROOMS[st.k]), view: t => {
      const f = facing(st), me = { look: myLook(), x: st.x, z: st.z, yaw: st.yaw, walk: st.w, run: held.run && st.w !== null && st.w !== undefined, k: 1.05 }, folk = [me, { look: st.look, x: seat[0], y: seat[2] || 0, z: seat[1], yaw: Math.max(-.7, Math.min(.7, Math.atan2(st.x - seat[0], st.z - seat[1]))), k: 1.05 }]; (GUEST[st.k] || []).forEach(([x, z, yaw, y, sit], i) => folk.push({ look: GENTE[(i * 3 + G.mapId.length + st.k.length) % 8], x, z, y: y || 0, yaw, sit: !!sit, k: 1.05 }));
      if (st.k === 'estacion') for (let i = 0; i < 2; i++) { const p = (t * .55 + i * 7) % 14; folk.push({ look: GENTE[(i * 3 + st.k.length) % 8], x: 9.6 - p * .1, z: 7.6 - p * .62, yaw: PI + .16, walk: t * 6 + i }); }
      const px = (st.x - 5) * .22, tk = st.talk ? 2.6 : 0; return { signs: mark ? [[seat[0], 2 + (seat[2] || 0), seat[1], mark]] : [], extra: add => COSAS[st.k].forEach((c, i) => { const on = f && f.c === c, k = on ? 1 : .45 + Math.sin(t * 3 + i) * .2; add(c[0], c[4] + Math.sin(t * 2 + i) * .05, c[1] + .1, on ? .42 : .26, 2.6, 1.7, .4, on ? 1 : k); add(c[0], c[4] + Math.sin(t * 2 + i) * .05, c[1] + .11, on ? .16 : .1, 3, 2.8, 2, 1); }), eye: [5.5 + px + tk + Math.sin(t * .15) * .1, 4.4 + tk * .15, 12.6 - tk * .3], tgt: [5 + px * .8, tall() ? .72 : .3, 2.7], fov: .5, near: 2, far: 60, focus: [5, 3], folk, fog: [.045, .035, .05], fogR: [50, 60], low: .12, high: 0, noSnow: true, light: { dir: [-.28, .8, .55], sun: [1.12, .98, .78], sky: [.42, .40, .42], gnd: [.32, .26, .22] } };
    } };
  }

  // ---------- andén: el tren entra cuando se ha entendido la megafonía ----------
  function anden(st, el) {
    const id = G.mapId, W = 26, X0 = 13;
    return { key: 'anden_' + id + st.kind, build: A => {
      const m = new Malla(), name = plain(PLACE_JP[id] || '駅'), sub = st.kind === 'metro'; if (sub) { m.box(-6, -1.4, -6.6, W + 12, 5.6, .2, '4a4e58', 0, .01); m.box(-4, .95, -5.99, W + 8, .16, .03, 'f0902c', 0, .004); for (let x = -3; x < W + 4; x += 1.6) for (let y = 0; y < 3; y++) m.box(x, .1 + y * 1.1, -5.995, .02, 1.05, .012, 'c4ccd0', 0, .001); for (let x = 1; x < W; x += 4) { m.box(x, 3.12, 3, 2.4, .06, .22, 'fffdf4', 5, .01); m.box(x, 3.12, -5, 2.4, .06, .22, 'fffdf4', 5, .01); } for (let x = 5; x < W; x += 5.6) m.cb(x, 0, -5.4, .42, 3.2, .42, 'dfe6e8', 0, .03); } m.box(-4, -1.1, 0, W + 8, 1.1, 7, 'c4c0b8', 6, .02); m.box(-4, 0, .0, W + 8, .025, .22, 'f0efea', 0, .004); m.box(-4, 0, .5, W + 8, .03, .34, 'f0c030', 0, .004); for (let x = -3.9; x < W + 4; x += .2) [.58, .74].forEach(z => m.cb(x, .025, z, .07, .015, .07, 'd8a820', 0, .004));
      m.box(-6, -1.4, -3, W + 12, .35, 3, '8a8078', 6, .02); for (let x = -5; x < W + 5; x += .62) m.cb(x, -1.06, -1.5, .22, .06, 2, 'wood:2', 3, .01); [-2, -1].forEach(z => m.box(-6, -1, z - .03, W + 12, .09, .06, 'metal:3', 7, .01));
      m.box(-4, -1.1, -6, W + 8, 1.1, 3, 'c4c0b8', 6, .02); m.box(-4, 0, -3.5, W + 8, .025, .3, 'f0c030', 0, .004); m.box(-4, 0, -6.3, W + 8, 3.4, .3, 'e8e6e0', 0, .02); [3, 9.6, 16.2, 22].forEach((x, i) => { m.sign(x, 1.3, -5.97, 3, .9, i % 2 ? name : ['お茶', '日本の旅'][i >> 1], i % 2 ? '20242e' : 'white:4', i % 2 ? 'fbfbf6' : ['3a8a5a', 'c8402e'][i >> 1], 0, A); if (i % 2) m.box(x, 1.4, -5.95, 3, .08, .02, '4a9a4a', 0, .004); });
      for (const x of [3.5, 20.5]) { m.cb(x, 0, 3.6, .24, 3.2, .24, 'metal:3', 7, .03); m.cb(x, 0, -4.6, .24, 3.2, .24, 'metal:3', 7, .03); } m.box(-4, 3.2, 2.4, W + 8, .14, 3, 'metal:4', 0, .03); m.box(-4, 3.2, -6.2, W + 8, .14, 2.6, 'metal:4', 0, .03);
      m.box(X0 + 1.9, 2.32, 2.55, 2.2, .46, .12, '1c2a5a', 0, .02); m.sign(X0 + 2, 2.36, 2.69, 2, .38, { shin: '新幹線のりば', metro: '地下鉄のりば' }[st.kind] || '電車のりば', 'white:4', null, 0, A, 1); m.cb(X0 - 4, .36, 3.2, 1.9, .08, .5, '3a7ab0', 0, .02); m.cb(X0 - 4, .44, 3.42, 1.9, .5, .07, '3a7ab0', 0, .02); [-.7, .7].forEach(x => m.cb(X0 - 4 + x, 0, 3.2, .1, .36, .4, 'metal:2', 7)); m.add(vend(), X0 + 5.4, 0, 3.4, 0);
      return [{ gnd: Array(8).fill('p'.repeat(W)), tiles: Array(8).fill(' '.repeat(W)), trees: [], props: [], bld: [] }, { chunks: [m], foot: [], fx: [], tall: [], hide: [] }];
    }, view: t => {
      const a = st.arr ? (G.t - st.arr) / 1000 : -1, k = ease(a / 2.2), tx = X0 + 2.4 - (a < 0 ? 60 : 44 * (1 - k)), on = Math.max(0, Math.min(1, (a - 2.2) / .9)), folk = [{ look: myLook(), x: X0, z: 2.1 - on * 1.8, yaw: PI, walk: on > 0 && on < 1 ? a * 9 : null }];
      [[-3.2, 1.5, 0], [2.3, 1.3, 1], [3.1, 1.7, 2], [-5.4, 1.4, 5]].forEach(([x, z, g]) => folk.push({ look: GENTE[g], x: X0 + x, z: z - on * 1, yaw: PI, walk: on > 0 && on < 1 ? a * 9 + g : null })); folk.push({ look: 'guard', x: X0 - 6.6, z: 1.2, yaw: PI * .6 });
      if (a >= 0) { folk.push({ look: { shin: '#shin', metro: '#metro' }[st.kind] || '#tren', x: tx, y: -.45, z: -1.5, still: true }); [1, 2].forEach(i => folk.push({ look: { shin: '#bala', metro: '#metro' }[st.kind] || '#tren', x: tx - i * 15.3, y: -.45, z: -1.5, still: true })); }
      return { eye: [X0 + 3.4, 2.9 + Math.sin(t * .3) * .05, 9.6], tgt: [X0 + .3, tall() || st.arr || st.kind === 'metro' ? .75 : -.9, -.6], fov: .58, near: 1, far: 70, focus: [X0, 0], folk, shake: a >= 0 && a < 1.6 ? .012 : 0, ...(st.kind === 'metro' ? { fog: [.035, .04, .055], light: { dir: [-.12, .8, .6], sun: [.92, .92, .88], sky: [.40, .43, .46], gnd: [.26, .25, .25] } } : { fog: [.60, .78, .90], light: { dir: [-.3, .72, .62], sun: [1.2, 1.08, .9], sky: [.42, .48, .58], gnd: [.28, .26, .24] } }), low: .1, noSnow: true };
    } };
  }
  const vend = () => { const m = new Malla(); m.cb(0, 0, 0, .84, 1.5, .6, '3a6ab0', 0, .05); m.cb(0, .72, .3, .68, .62, .04, 'white:4', 5, .02); for (let i = 0; i < 8; i++) m.cyl(-.24 + (i % 4) * .16, .78 + (i >> 2) * .28, .345, .05, .18, ['e85048', '58b068', 'f0c040', '48a0e0'][i * 3 % 4], 0, .05, 7); return m; };

  // ---------- viaje: el vagón por dentro y el paisaje que pasa ----------
  const VEL = { metro: 12, shin: 19, tren: 9, bus: 6.5, avion: 9, barco: 1.7 };
  const asiento = (m, x, z, c) => { m.cb(x, .06, z, .5, .3, .62, 'metal:2', 0, .03); m.cb(x, .32, z, .6, .14, .7, c, 0, .05); m.cb(x - .3, .4, z, .15, .86, .7, c, 0, .06); m.cb(x - .3, 1.06, z, .17, .2, .5, 'fbf8f0', 0, .04); m.cb(x + .02, .54, z + .37, .42, .06, .06, 'metal:1', 0, .02); };
  function cabina(m, A, k) {
    const L = 16, fly = k === 'avion', wall = fly ? 'f4f4f6' : k === 'bus' ? 'f0ead8' : 'f2f0ea', c = { shin: '3a5a9a', tren: '3f8a5a', bus: 'c8503c', avion: '4a4a8a', metro: 'c8602c' }[k], y0 = fly ? .95 : .92, y1 = fly ? 1.72 : 1.98, gap = fly ? 1.5 : k === 'shin' ? 1.9 : 2.5, ww = fly ? .6 : gap - .42;
    m.box(0, -.12, 0, L, .12, 4.2, k === 'bus' ? '6a6a70' : '8a8a94', 0, .01); m.box(0, .0, 1.9, L, .02, .9, fly ? '5a5a9a' : 'b0a890', 0, .005); m.box(0, 0, -.16, L, y0, .16, wall, 0, .01); m.box(0, y1, -.16, L, 2.7 - y1, .16, wall, 0, .01); m.box(0, y0 - .05, -.02, L, .05, .14, 'metal:3', 0, .01);
    for (let x = 0; x < L; x += gap) { m.box(x + ww, y0, -.16, gap - ww, y1 - y0, .16, wall, 0, .01); if (fly) [[x, y0], [x + ww, y0], [x, y1], [x + ww, y1]].forEach(([a, b]) => m.at(a, b, -.08, () => m.cb(0, -.1, 0, .2, .2, .16, wall, 0, .01), 0, 1, 0, PI / 4)); if (!fly) { m.box(x + .03, y1 - .22, .0, ww - .06, .2, .03, 'e0d4b0', 0, .01); } }
    m.box(0, 2.3, .02, L, .1, .62, fly ? 'e4e4ea' : 'metal:3', 0, .03); if (!fly) for (let x = .5; x < L; x += 1.7) m.cb(x, 2.4, .32, .6, .26, .4, ['8a3a3a', '3a4a6a', '6a5a3a'][Math.round(x) % 3], 0, .05); m.box(0, 2.62, .9, L, .04, .24, 'fffdf4', 5, .01);
    for (let x = 1.1; x < L; x += 1.55) asiento(m, x, .55, c); for (let x = 1.1; x < L; x += 1.55) asiento(m, x, 1.32, c); if (k === 'bus') for (let x = 1.7; x < L; x += 3.1) { m.cyl(x, 0, 1.85, .03, 2.7, 'f0a030', 0, .03, 8); m.cb(x, 1.25, 1.88, .09, .14, .05, 'e03030', 5, .02); } if (k === 'tren' || k === 'metro') for (let x = 1; x < L; x += .7) { m.bar([x, 2.3, 1.9], [x, 2.05, 1.9], .012, 'e8e0d0'); m.lathe(x, 1.9, [[.07, 1.93], [.09, 1.95], [.07, 1.97]], 'e8e8e8', 0, 10); }
    if (k !== 'bus') { m.box(5.2, 2.06, .06, 1.9, .24, .06, '14161c', 0, .01); m.sign(5.26, 2.08, .13, 1.78, .2, 'つぎは ' + plain(PLACE_JP[G.trip.to]), 'ffb040', null, 0, A, 1); }
  }
  function cubierta(m) { const L = 20; m.box(-2, -.15, -.6, L, .15, 5.4, 'wood:4', 3, .01); m.box(-2, -1.6, -.75, L, 1.5, .2, 'f6f6f2', 0, .03); m.box(-2, -.5, -.78, L, .16, .05, '2c5cb0', 0, .01); [.45, .8, 1.08].forEach((y, i) => m.bar([-2, y, -.5], [L - 2, y, -.5], i === 2 ? .045 : .022, i === 2 ? 'wood:3' : 'white:4', 0, 6)); for (let x = -1.6; x < L - 2; x += 1.3) m.cyl(x, 0, -.5, .035, 1.08, 'white:4', 0, .035, 7); for (let x = 1; x < L - 3; x += 3.4) { m.cb(x, .3, 1.5, 1.8, .08, .5, 'wood:3', 3, .02); m.cb(x, .4, 1.74, 1.8, .46, .06, 'wood:3', 3, .02); [-.7, .7].forEach(o => m.cb(x + o, 0, 1.5, .08, .3, .4, 'white:4')); } m.at(9.2, .62, -.44, () => { m.lathe(0, 0, [[.2, -.04], [.3, -.05], [.33, 0], [.3, .05], [.2, .04]], 'e8583c', 0, 16); }, 0, 1, PI / 2); }
  function trip(tr) {
    const k = tr.kind, sea = k === 'barco', fly = k === 'avion', sub = k === 'metro', snow = !sub && ['sapporo', 'shirakawa', 'hakodate', 'aomori'].includes(tr.to), fuji = k === 'shin' && !['sendai', 'kanazawa', 'sapporo', 'hakodate', 'aomori', 'hiraizumi', 'kumamoto'].includes(tr.to), v = VEL[k] || 8;
    return { key: `viaje_${k}_${tr.to}`, build: A => {
      const m = new Malla(), out = new Malla(); if (sea) cubierta(m); else cabina(m, A, k);
      if (sea) out.box(-70, -1.9, -85, 160, .3, 84, '3f9ac4', 7, .01); else if (sub) { out.box(-60, -1.6, -2.7, 140, 6, .2, '343842', 6, .01); [[.98, '1c1e24'], [1.08, '22242c'], [1.2, '5a3a2a']].forEach(([y, c]) => out.box(-60, y, -2.5, 140, .045, .05, c, 0, .002)); } else if (!fly) out.box(-70, -1.6, -85, 160, .4, 83, snow ? 'eef4fc' : '8cbc58', 0, .01);
      return [{ gnd: Array(6).fill('p'.repeat(16)), tiles: Array(6).fill(' '.repeat(16)), trees: [], props: [], bld: [], snow: snow && !fly }, { chunks: [m, out], foot: [], fx: [], tall: [], hide: [] }];
    }, view: t => {
      const s = (G.t - tr.t0) / 1000, folk = [], roll = (look, i, n, span, z, y, sp, kk = 1, yw = 0) => { const p = ((i * span / n + R(i, look.length) * span / n * .7 - s * v * sp) % span + span) % span; folk.push({ look, x: 7 - span / 2 + p, y, z, k: kk, yaw: yw, still: true }); };
      const seat = tr.seat ? 1.32 : .55, me = sea ? { look: myLook(), x: 7, z: .15, yaw: PI * .97, y: 0 } : { look: myLook(), x: 1.1 + 1.55 * 3 + .06, y: .1, z: seat, yaw: PI / 2, sit: true, k: .98 }; folk.push(me);
      if (!sea) [[1, .55, 0], [5, .55, 1], [5, 1.32, 2], [7, .55, 4], [tr.seat ? 3 : 6, tr.seat ? .55 : 1.32, 5]].forEach(([c, z, g]) => folk.push({ look: GENTE[g], x: 1.16 + c * 1.55, y: .1, z, yaw: PI / 2, sit: true, k: .98 })); else { folk.push({ look: 'tourist', x: 8.3, z: .1, yaw: PI * 1.05 }, { look: 'kidgirl', x: 9, z: .15, yaw: PI * .9 }, { look: 'oldman', x: 4.4, z: 1.45, y: .02, yaw: PI, sit: true }); }
      if (sub) { for (let i = 0; i < 12; i++) roll('#luz', i, 12, 84, -2.42, 1.62, 1); for (let i = 0; i < 9; i++) roll('#pilar', i, 9, 72, -2.4, 0, 1); for (let i = 0; i < 5; i++) roll('#caja', i, 5, 66, -2.45, 1.28, 1); }
      else if (fly) for (let i = 0; i < 26; i++) roll('#nube', i, 26, 110, -9 - R(i, 2) * 46, -7 + R(i, 3) * 3.4, .5 + R(i, 4) * .1, 1 + R(i, 5) * 1.3);
      else if (sea) { for (let i = 0; i < 7; i++) roll(i % 3 ? '#isla2' : '#isla1', i, 7, 130, -34 - R(i, 2) * 34, -1.7, .8, 1.1 + R(i, 5)); for (let i = 0; i < 22; i++) roll('#espuma', i, 22, 44, -2.5 - R(i, 2) * 22, -1.58 + Math.sin(t * 2 + i) * .03, 1.4, .8 + R(i, 3)); for (let i = 0; i < 3; i++) roll('#velero', i, 3, 80, -14 - i * 6, -1.6 + Math.sin(t + i) * .05, 1.15, 1.2); }
      else {
        const tree = snow ? ['#abeto', '#pino'] : ['#arbol', '#arbol2', '#pino', '#sakura'], y = -1.2; if (k !== 'bus') for (let i = 0; i < 4; i++) roll('#poste', i, 4, 44, -2.6, -.4, 1); for (let i = 0; i < 12; i++) roll(tree[i % tree.length], i, 12, 72, -5 - R(i, 2) * 5, y, 1, 1 + R(i, 3) * .4, i); for (let i = 0; i < 12; i++) roll(snow ? '#nieve' : i % 3 ? '#campo' : '#agua', i, 12, 78, -8 - (i % 3) * 4.2, y + .02, 1, 1.15);
        for (let i = 0; i < 9; i++) roll(i % 2 ? '#casa' : '#casa2', i, 9, 90, -14 - R(i, 2) * 9, y, 1, 1.15, (R(i, 6) - .5) * .5); for (let i = 0; i < 10; i++) roll(tree[(i + 1) % tree.length], i + 40, 10, 96, -24 - R(i, 7) * 12, y, 1, 1.5); if (!snow && k !== 'bus') for (let i = 0; i < 6; i++) roll(i % 2 ? '#bloque' : '#bloque2', i, 6, 120, -34 - R(i, 4) * 8, y, 1, 1.1);
        for (let i = 0; i < 6; i++) roll(snow ? '#montenieve' : '#monte', i, 6, 170, -62, y - 1, .22, 1.2); if (fuji) folk.push({ look: '#fuji', x: 22 - s * .85, y: -2.4, z: -66, k: 1.15, still: true });
      }
      const rk = sea ? Math.sin(t * .7) * .07 : 0; return { eye: sea ? [5.1, 2.35 + rk, 6.2] : [4.3, 1.62, 5.5], tgt: sea ? [7.6, 1 + rk * 2, -4] : [6.7, 1.3, -.6], fov: .56, near: .5, far: 110, focus: [6, -6], folk, shake: sea || fly ? .002 : .004, low: .1, noSnow: true, fog: sub ? [.05, .055, .07] : fly ? [.42, .68, .92] : snow ? [.70, .80, .90] : [.58, .79, .92], fogR: [38, 100], light: sub ? { dir: [-.2, .8, .56], sun: [.95, .93, .86], sky: [.42, .43, .45], gnd: [.27, .26, .25] } : { dir: [-.42, .72, .46], sun: snow ? [1.2, 1.14, 1.05] : [1.34, 1.18, .94], sky: [.42, .50, .62], gnd: [.30, .28, .26] } };
    } };
  }

  // ---------- portada: el camino al Fuji, al atardecer ----------
  function title(o) {
    return { key: 'portada', build: () => {
      const W = 34, H = 30, gnd = []; for (let y = 0; y < H; y++) { let r = ''; for (let x = 0; x < W; x++) r += y > 4 && y < 9 ? '~' : Math.abs(x - 16.5) < 1.7 && y > 9 ? '=' : R(x, y) < .16 ? ',' : '.'; gnd.push(r); }
      const trees = []; for (let i = 0; i < 6; i++) { trees.push(['sakura', 11 - (i % 2) * 2, 11 + i * 2.6 | 0], ['sakura', 21 + (i % 2) * 2, 11 + i * 2.6 | 0]); } for (let i = 0; i < 8; i++) trees.push([i % 3 ? 'cedar' : 'leaf', i < 4 ? 1 + i * 2 : 24 + (i - 4) * 2, 9 + (i % 2)]);
      return [{ gnd, tiles: gnd.map(r => r.replace(/[^~]/g, '.')), trees, props: [['toro', 13, 13], ['toro', 19, 13], ['toro', 13, 17], ['toro', 19, 17]], bld: [{ t: 'torii', x: 14, y: 11, w: 5, d: 1, H: 74, legs: 0, plate: 1, o: { H: 74, w: 6, plate: 1 } }, { t: 'pagoda', x: 24, y: 11, w: 4, d: 4, o: { n: 5 } }] }, null];
    }, view: t => ({ eye: [15.2 + Math.sin(t * .16) * .9, 2.1 + Math.sin(t * .11) * .12, 27.4], tgt: [16.7, tall() ? 3.1 : 3.5, 10], fov: .62, near: 1, far: 130, focus: [16.5, 17], fogR: [60, 170], fog: [.99, .47, .36], low: .1, high: .05, folk: [{ look: o.look, x: 15.8, z: 19.4, yaw: PI - .12, k: 1.05 }, { look: 'sakura', x: 17.3, z: 19.2, yaw: PI + .15, k: 1.05 }, { look: '#fuji', x: 14, y: -1.6, z: -62, k: 1.25, still: true }],
      extra: add => { for (let i = 0; i < 46; i++) { const k = (t * .07 + R(i, 1)) % 1; add(8 + R(i, 2) * 17 + Math.sin(t * .8 + i) * .6 + k * 2, 5.4 * (1 - k), 12 + R(i, 3) * 12, .1 + R(i, 4) * .05, 1.15, .74, .84, Math.min(1, k * 6, (1 - k) * 6)); } }, light: { dir: [-.62, .46, .56], sun: [1.62, 1.06, .68], sky: [.44, .40, .58], gnd: [.30, .24, .26] } }) };
  }

  // ---------- combate: un claro del lugar donde estás, con sus edificios al fondo ----------
  const SOSO = ['modern', 'machiya', 'estacion', 'vela', 'rail', 'vrail', 'toribeam', 'viaducto', 'bote', 'boat', 'cascada', 'tsuzumi', 'galeon', 'transat', 'megane', 'arco', 'paifang'];
  function arena(cfg) {
    const src = G.map, W = 30, H = 24, base = src.snow ? 'n' : '.', wild = cfg.kind === 'wild', sea = cfg.id === 'umibozu', pond = cfg.id === 'kappa', city = !wild && src.bld.length > 8, rows = [];
    for (let y = 0; y < H; y++) { let r = ''; for (let x = 0; x < W; x++) { const a = (x - 14.5) / 6.6, b = (y - 14) / 5.2, d = a * a + b * b, e = ((x - 17) / (sea ? 5.5 : 4)) ** 2 + ((y - (sea ? 10 : 9)) / (sea ? 3.4 : 1.8)) ** 2; r += (sea && e < 1) || (pond && e < 1) ? '~' : d < 1 ? (wild ? '=' : 'p') : y === 8 && city ? 'c' : y === 9 && city ? 'c' : wild && R(x, y) < .34 && d < 3.2 ? ',' : !wild && city ? 'c' : base; } rows.push(r); }
    const bl = [], used = {}, all = src.bld.filter(b => ST_OK(b) && b.w <= 13 && b.d <= 9).sort((a, b) => (SOSO.includes(a.t) ? 1 : 0) - (SOSO.includes(b.t) ? 1 : 0) || a.w - b.w); let x = -2;
    for (const b of all) { if (used[b.t] > 1 || x > W) continue; used[b.t] = (used[b.t] || 0) + 1; bl.push(b); x += b.w + 1; } const main = bl.shift(), out = []; if (main) { const mx = Math.round(17 - main.w / 2), put = (b, x) => out.push({ ...b, x, y: 7 - b.d }); put(main, mx); let l = mx - 1, r = mx + main.w + 1; bl.forEach((b, i) => { if (i % 2 && r < W - 1) { put(b, r); r += b.w + 1; } else { l -= b.w; put(b, l); l -= 1; } }); }
    const kinds = [...new Set(src.trees.map(t => t[0]))], trees = []; for (let i = 0; i < 12; i++) { const k = kinds[i % (kinds.length || 1)] || (src.snow ? 'abeto' : 'leaf'), left = i % 2, z = 7 + (i >> 1) * 2.4; trees.push([k, Math.round(left ? 2 + R(i, 1) * 2.5 : 25 + R(i, 2) * 2.5), Math.round(z)]); } if (!main) for (let i = 0; i < 12; i++) trees.push([kinds[i % (kinds.length || 1)] || 'leaf', 1 + Math.round(i * 2.4), 3 + (i % 3)]);
    const props = [['toro', 8, 8], ['toro', 22, 9], ['rock', 7, 13], ['rock', 23, 15]], m = { gnd: rows, tiles: rows.map(r => r.replace(/[^~]/g, '.')), trees, props, bld: out, snow: src.snow, sea: src.sea, vista: src.vista };
    if (src.lights) { m.lights = [[9 * 16, 9 * 16, 70, '#ffd890'], [22 * 16, 9 * 16, 70, '#ff90b0'], [15 * 16, 6 * 16, 80, '#90c8ff']]; m.props.push(['lamp', 9, 10], ['lamp', 21, 10]); } return m;
  }
  const ST_OK = b => MODELOS.types.includes(b.t);
  function battle(B) {
    const c = B.cfg, wild = c.kind === 'wild', sea = c.id === 'umibozu'; 
    return { key: `duelo_${G.mapId}_${wild ? c.id === 'umibozu' || c.id === 'kappa' ? c.id : 'w' : 'm'}`, build: () => [arena(c), null], view: t => {
      const sl = B.slide(), el = G.t - B.t0, h = G.t - B.hurt, s = G.t - B.shake, g = B.gone ? Math.min(1, (G.t - B.gone) / 600) : 0, P = [13.2, 16.1], F = [16.5, 11.4], dx = F[0] - P[0], dz = F[1] - P[1], D = Math.hypot(dx, dz), ux = dx / D, uz = dz / D, face = Math.atan2(ux, uz);
      const at = wave(h / 320), hit = h > 170 ? wave((h - 170) / 420) : 0, lun = wave(s / 420), au = s > 160 ? wave((s - 160) / 400) : 0, hop = wild && c.id === 'karakasa' ? Math.abs(Math.sin(t * 4)) * .22 : c.id === 'chochin' ? .16 + Math.sin(t * 2.4) * .09 : c.id === 'kodama' ? Math.max(0, Math.sin(t * 3)) * .1 : 0, big = wild ? { umibozu: 1.75, kodama: 1.15, kitsune: 1.5 }[c.id] || 1.35 : 1.12;
      const me = { look: myLook(), x: P[0] + sl * 9 + ux * (at * .7 - au * .45), z: P[1] + uz * (at * .7 - au * .45), yaw: face, arm: at * 2 + (at > .02 ? .2 : 0), walk: at > .02 ? el * .02 : null, k: blinkOff(s - COLPO_MS) ? .001 : 1.12, y: au * .12 };
      const foe = { look: wild ? '#' + c.id : c.look, x: F[0] - sl * 13 + ux * (hit * .55) - ux * lun * 1.9, z: F[1] + uz * (hit * .55) - uz * lun * 1.9, y: (sea ? -.12 : hop) + lun * .5 + (wild ? g * 1.6 : g * -.2), yaw: face + PI + (hit ? Math.sin(h * .05) * .35 * hit : Math.sin(t * .9) * .1) + (wild ? g * 9 : 0), arm: lun * 2.2 + (wild ? .15 + Math.sin(t * 2) * .15 : 0), sit: !wild && g > .5, k: big * (wild ? Math.max(.001, 1 - g * g) : 1) * (1 - hit * .12) * (blinkOff(h - COLPO_MS) ? .001 : 1) };
      const o = Math.sin(t * .22) * .5, close = B.gone ? 1 : 0, up = tall() ? .62 : -.08; /* en horizontal, los textos tapan la parte de abajo */ return { eye: [11.7 + o + close * 1.2, 2.55 - close * .3, 21.6 - close * 1.6], tgt: [15.3 + close * .5, up, 11.8], fov: .52, near: 1, far: 80, focus: [15, 12], folk: wild && g >= 1 ? [me] : [me, foe], shake: au * .06 + hit * .035, low: .16, high: .04, extra: (add) => fx(add, t, h, s, g, wild ? c.id : '', me, foe, big) };
    } };
  }
  // chispas del golpe, fuegos fatuos y pétalos al calmarse
  function fx(add, t, h, s, g, id, me, foe, big) {
    const cy = foe.y + .75 * big; if (h >= 0 && h < 210) { const k = h / 210; for (let i = 0; i < 9; i++) { const q = Math.max(0, k - i * .035); add(me.x + (foe.x - me.x) * q, 1 + (cy - 1) * q + Math.sin(q * PI) * .5, me.z + (foe.z - me.z) * q, .26 - i * .022, 2.4, 1.9, .9, .9 - i * .08); } }
    if (h > 170 && h < 720) { const k = (h - 170) / 550; for (let i = 0; i < 26; i++) { const a = i * 2.4, r = ease(k) * (.7 + R(i, 1) * .8); add(foe.x + Math.cos(a) * r, cy + Math.sin(i * 1.7) * r * .8 - k * k * .5, foe.z + Math.sin(a) * r, .17 * (1 - k), 2.4, i % 3 ? 1.9 : 1.1, i % 3 ? .7 : 1.2, 1 - k); } }
    if (s > 200 && s < 620) { const k = (s - 200) / 420; for (let i = 0; i < 14; i++) { const a = i * 2.4, r = ease(k) * .8; add(me.x + Math.cos(a) * r, .9 + Math.sin(i * 1.7) * r * .7, me.z + Math.sin(a) * r, .13 * (1 - k), 1.6, .3, .35, 1 - k); } }
    if (id === 'kitsune' || id === 'chochin') for (let i = 0; i < 4; i++) { const a = t * .8 + i * PI / 2; for (let j = 0; j < 4; j++) add(foe.x + Math.cos(a - j * .1) * 1.25, foe.y + .9 + Math.sin(t * 2 + i) * .2 + j * .06, foe.z + Math.sin(a - j * .1) * 1.25, (.19 - j * .035) * (1 - g), id === 'kitsune' ? .5 : 2, id === 'kitsune' ? 1.2 : 1, id === 'kitsune' ? 2.4 : .4, .8 - j * .17); }
    if (id === 'kodama') for (let i = 0; i < 12; i++) { const a = t * .3 + i; add(foe.x + Math.cos(a) * (1 + R(i, 1)), .3 + (t * .3 + R(i, 2) * 2) % 2, foe.z + Math.sin(a) * (1 + R(i, 3)), .07, 1, 1.7, .8, .8); }
    if (g && id) for (let i = 0; i < 34; i++) { const a = i * 2.4 + g * 2, r = .3 + ease(g) * (1 + R(i, 1)); add(foe.x + Math.cos(a) * r, .4 + R(i, 2) * 1.6 + g * 1.2, foe.z + Math.sin(a) * r, .1 + R(i, 3) * .05, 1.5, .85, 1.1, 1 - g * .6); }
  }
  return { thing, battle, stage, trip, inside, title, roomWalk, roomFree, facing, rooms: Object.keys(ROOMS), yokai: Object.keys(YOK) };
})();
