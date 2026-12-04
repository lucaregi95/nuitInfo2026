/* Barre de navigation du musée basique (musee.html), réutilisable dans les autres musées.
 *
 *   NavMusee.init({
 *     nom:     "Musée d'art contemporain",       // texte de gauche
 *     hot,                                       // tableau des œuvres {x, z, title, rot?}
 *     depart:  [x, z, yaw],                      // bouton « Entrée »
 *     aller:   (x, z, yaw) => {...},             // téléporte la caméra
 *     bloque:  (x, z) => bool,                   // collisions du musée (évite d'atterrir dans un mur)
 *     info:    element #info                     // écran d'aide
 *   });
 */
(function () {
    const CSS = `
#nav{position:fixed;top:0;left:0;right:0;z-index:20;height:48px;display:flex;align-items:center;justify-content:space-between;
    padding:0 18px;box-sizing:border-box;color:#d8b25a;user-select:none;font-family:Georgia,"Times New Roman",serif;
    background:repeating-linear-gradient(90deg,rgba(0,0,0,.07) 0 2px,rgba(255,255,255,.015) 2px 5px),linear-gradient(#4a2c18,#2b190e);
    border-bottom:3px double #c9a24b;box-shadow:0 4px 14px rgba(0,0,0,.65)}
#nav .brand{font-size:1.05rem;letter-spacing:.18em;text-transform:uppercase;white-space:nowrap;text-shadow:0 1px 0 #000,0 0 8px rgba(216,178,90,.35)}
#nav ul{list-style:none;margin:0;padding:0;display:flex;gap:4px;align-items:center}
#nav li{position:relative}
#nav button,#nav a{font:inherit;font-size:.92rem;letter-spacing:.1em;font-variant:small-caps;color:#d8b25a;background:none;border:0;
    border-bottom:1px solid transparent;padding:8px 12px;cursor:pointer;text-shadow:0 1px 0 #000;text-decoration:none;display:inline-block}
#nav button:hover,#nav button:focus-visible,#nav a:hover,#nav a:focus-visible{color:#f6dc92;border-bottom-color:#c9a24b;outline:none;text-shadow:0 0 10px rgba(246,220,146,.55)}
#ddm{display:none;position:absolute;right:0;top:100%;margin-top:6px;min-width:230px;max-height:60vh;overflow-y:auto;
    background:linear-gradient(#3a2314,#26150b);border:2px solid #b08d3c;box-shadow:0 8px 22px rgba(0,0,0,.7);padding:6px 0}
#ddm.open{display:block}
#ddm button{display:block;width:100%;text-align:left;font-size:.88rem;padding:7px 16px;border-bottom:1px dotted rgba(201,162,75,.25)}
#ddm button:last-child{border-bottom:0}
@media(max-width:640px){
    #nav{padding:0 8px}
    #nav .brand{font-size:.72rem;letter-spacing:.08em}
    #nav button,#nav a{font-size:.78rem;padding:8px 6px;letter-spacing:.04em}
    #nav .opt{display:none}
}`;

    function init(o) {
        const st = document.createElement('style');
        st.textContent = CSS;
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
        nav.querySelector('.brand').textContent = '⚜ ' + (o.nom || 'Musée');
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
