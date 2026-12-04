/* Barre de navigation du musée basique (musee.html), réutilisable dans les autres musées.
 *
 *   NavMusee.init({
 *     nom:     "Musée d'art contemporain",       // texte de gauche
 *     theme:   'classique' | 'moderne' | 'futuriste',
 *     hot,                                       // tableau des œuvres {x, z, title, rot?}
 *     depart:  [x, z, yaw],                      // bouton « Entrée »
 *     aller:   (x, z, yaw) => {...},             // téléporte la caméra
 *     bloque:  (x, z) => bool,                   // collisions du musée (évite d'atterrir dans un mur)
 *     info:    element #info                     // écran d'aide
 *   });
 */
(function () {
    // structure commune (identique au musée basique)
    const BASE = `
#nav{position:fixed;top:0;left:0;right:0;z-index:20;height:48px;display:flex;align-items:center;justify-content:space-between;
    padding:0 18px;box-sizing:border-box;user-select:none}
#nav .brand{white-space:nowrap}
#nav ul{list-style:none;margin:0;padding:0;display:flex;gap:4px;align-items:center}
#nav li{position:relative}
#nav button,#nav a{font:inherit;background:none;border:0;padding:8px 12px;cursor:pointer;text-decoration:none;display:inline-block}
#ddm{display:none;position:absolute;right:0;top:100%;margin-top:6px;min-width:230px;max-height:60vh;overflow-y:auto;padding:6px 0}
#ddm.open{display:block}
#ddm button{display:block;width:100%;text-align:left;padding:7px 16px}
@media(max-width:640px){#nav{padding:0 8px}#nav button,#nav a{padding:8px 6px}#nav .opt{display:none}}`;

    // habillage propre à chaque musée
    const THEMES = {
        // Musée des Beaux-Arts : bibliothèque ancienne (bois, or, serif)
        classique: {prefixe: '⚜ ', css: `
#nav{color:#d8b25a;font-family:Georgia,"Times New Roman",serif;
    background:repeating-linear-gradient(90deg,rgba(0,0,0,.07) 0 2px,rgba(255,255,255,.015) 2px 5px),linear-gradient(#4a2c18,#2b190e);
    border-bottom:3px double #c9a24b;box-shadow:0 4px 14px rgba(0,0,0,.65)}
#nav .brand{font-size:1.05rem;letter-spacing:.18em;text-transform:uppercase;text-shadow:0 1px 0 #000,0 0 8px rgba(216,178,90,.35)}
#nav button,#nav a{font-size:.92rem;letter-spacing:.1em;font-variant:small-caps;color:#d8b25a;border-bottom:1px solid transparent;text-shadow:0 1px 0 #000}
#nav button:hover,#nav button:focus-visible,#nav a:hover,#nav a:focus-visible{color:#f6dc92;border-bottom-color:#c9a24b;outline:none;text-shadow:0 0 10px rgba(246,220,146,.55)}
#ddm{background:linear-gradient(#3a2314,#26150b);border:2px solid #b08d3c;box-shadow:0 8px 22px rgba(0,0,0,.7)}
#ddm button{font-size:.88rem;border-bottom:1px dotted rgba(201,162,75,.25)}
#ddm button:last-child{border-bottom:0}
@media(max-width:640px){#nav .brand{font-size:.72rem;letter-spacing:.08em}#nav button,#nav a{font-size:.78rem;letter-spacing:.04em}}`},

        // Musée d'art contemporain : blanc galerie, noir, Helvetica, très épuré
        moderne: {prefixe: '', css: `
#nav{color:#111;font-family:"Helvetica Neue",Helvetica,Arial,system-ui,sans-serif;
    background:rgba(255,255,255,.88);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-bottom:1px solid #111}
#nav .brand{font-size:13px;font-weight:700;letter-spacing:.02em}
#nav .brand::before{content:"MAC";font-weight:700;letter-spacing:.04em;margin-right:10px;padding-right:10px;border-right:1px solid #111}
#nav button,#nav a{font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:#111;border-bottom:2px solid transparent;transition:border-color .15s}
#nav button:hover,#nav button:focus-visible,#nav a:hover,#nav a:focus-visible{border-bottom-color:#111;outline:none}
#ddm{background:#fff;border:1px solid #111;box-shadow:0 12px 30px rgba(0,0,0,.12);border-radius:0}
#ddm button{font-size:12px;letter-spacing:.02em;text-transform:none;border-bottom:1px solid #eee}
#ddm button:last-child{border-bottom:0}
#ddm button:hover{background:#111;color:#fff;border-bottom-color:#111}
@media(max-width:640px){#nav .brand{font-size:11px}#nav button,#nav a{font-size:10px;letter-spacing:.08em}}`},

        // Vaisseau-musée Odyssée : verre sombre, néons cyan / rose, pilules arrondies
        futuriste: {prefixe: '◈ ', css: `
#nav{color:#20e0ff;font-family:"Segoe UI",system-ui,sans-serif;
    background:rgba(4,10,24,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
    border-bottom:1px solid #20e0ff;box-shadow:0 0 18px #20e0ff55,inset 0 -10px 20px #ff40c011}
#nav .brand{font-size:.95rem;font-weight:300;letter-spacing:.3em;text-transform:uppercase;text-shadow:0 0 12px #20e0ff}
#nav ul{gap:8px}
#nav button,#nav a{font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;color:#bff4ff;padding:6px 14px;
    border:1px solid rgba(32,224,255,.35);border-radius:999px;transition:all .2s}
#nav button:hover,#nav button:focus-visible,#nav a:hover,#nav a:focus-visible{color:#ff8ad8;border-color:#ff40c0;box-shadow:0 0 14px #ff40c066;outline:none}
#ddm{margin-top:10px;background:rgba(8,16,34,.92);border:1px solid #20e0ff;border-radius:18px;box-shadow:0 0 24px #20e0ff55;padding:8px}
#ddm button{border:0;border-radius:10px;letter-spacing:.12em;font-size:.72rem;color:#bff4ff}
#ddm button:hover{background:rgba(255,64,192,.15);color:#ff8ad8;box-shadow:none}
@media(max-width:640px){#nav .brand{font-size:.7rem;letter-spacing:.12em}#nav ul{gap:3px}#nav button,#nav a{font-size:.62rem;letter-spacing:.06em;padding:5px 8px}}`}
    };

    function init(o) {
        const st = document.createElement('style');
        const th = THEMES[o.theme] || THEMES.classique;
        st.textContent = BASE + th.css;
        document.head.appendChild(st);

        const nav = document.createElement('nav');
        nav.id = 'nav';
        nav.innerHTML = `
  <div class="brand"></div>
  <ul>
    <li><button data-a="start">Entrée</button></li>
    <li><button id="ddb">Inventions ▾</button><div id="ddm"></div></li>
    <li><a href="activiteLepine.php">Concours Lépine</a></li>
    <li><button data-a="help">Aide</button></li>
    <li class="opt"><button data-a="fs">Plein écran</button></li>
  </ul>`;
        nav.querySelector('.brand').textContent = th.prefixe + (o.nom || 'Musée');
        document.body.prepend(nav);
        // la barre ne doit pas faire bouger la caméra sur mobile
        ['touchstart', 'touchmove', 'touchend'].forEach(t => nav.addEventListener(t, e => e.stopPropagation(), {passive: true}));

        // se placer devant une œuvre en la regardant, sans atterrir dans un mur
        function devant(h) {
            let vx, vz;
            if (h.rot != null) { vx = Math.sin(h.rot); vz = Math.cos(h.rot); }
            else {
                vx = o.depart[0] - h.x; vz = o.depart[1] - h.z;
                const l = Math.hypot(vx, vz) || 1; vx /= l; vz /= l;
                if (!Math.hypot(vx, vz)) vz = 1;
            }
            for (const ang of [0, .5, -.5, 1, -1, 1.6, -1.6, Math.PI])
                for (const d of [4.6, 3.6, 5.6, 2.8]) {
                    const c = Math.cos(ang), s = Math.sin(ang);
                    const ux = vx * c - vz * s, uz = vx * s + vz * c;
                    const x = h.x + ux * d, z = h.z + uz * d;
                    if (!o.bloque || !o.bloque(x, z)) return o.aller(x, z, Math.atan2(ux, uz));
                }
            o.aller(...o.depart);
        }

        const ddm = nav.querySelector('#ddm'), ddb = nav.querySelector('#ddb');
        function menu() {
            ddm.innerHTML = '';
            o.hot.forEach(h => {
                const b = document.createElement('button');
                b.textContent = h.title;
                b.onclick = () => { devant(h); ddm.classList.remove('open'); };
                ddm.appendChild(b);
            });
        }
        menu();
        ddb.onclick = e => { e.stopPropagation(); menu(); ddm.classList.toggle('open'); };
        document.addEventListener('click', () => ddm.classList.remove('open'));

        nav.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
            const a = b.dataset.a;
            if (a === 'start') o.aller(...o.depart);
            else if (a === 'help') { if (document.pointerLockElement) document.exitPointerLock(); if (o.info) o.info.style.display = 'flex'; }
            else if (a === 'fs') {
                if (document.fullscreenElement) document.exitFullscreen();
                else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
            }
        });
    }
    window.NavMusee = {init};
})();
