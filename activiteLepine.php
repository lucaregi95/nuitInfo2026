<?php
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <title>Lépine Alchemy</title>
    <style>
        :root{--bg:#faf6ee;--card:#fff;--ink:#2a2a35;--mute:#7a7a88;--line:#e3dccb;--acc:#d9822b;--ok:#2f9e6e;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
        @media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#17171d;--card:#23232c;--ink:#ecebf2;--mute:#9a9aab;--line:#35353f;--acc:#f0a050;--ok:#4cc790;color-scheme:dark}}
        :root[data-theme="dark"]{--bg:#17171d;--card:#23232c;--ink:#ecebf2;--mute:#9a9aab;--line:#35353f;--acc:#f0a050;--ok:#4cc790;color-scheme:dark}
        html{scroll-padding-top:env(safe-area-inset-top,0px)}
        *{box-sizing:border-box}
        body{margin:0;background:var(--bg);color:var(--ink);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
        header{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;padding:14px 16px}
        h1{font-size:1.25rem;margin:0}
        .sub{color:var(--mute);font-size:.85rem}
        .stats{display:flex;gap:8px;align-items:center;font-size:.85rem}
        .pill{background:var(--card);border:1px solid var(--line);border-radius:99px;padding:4px 12px}
        button,.btn{text-decoration:none;display:inline-block;font:inherit;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:4px 10px;cursor:pointer}
        main{display:grid;grid-template-columns:1fr 280px;gap:12px;padding:0 16px 16px;height:calc(100vh - 140px);min-height:480px}
        @media(max-width:760px){main{grid-template-columns:1fr;height:auto}}
        #ws{position:relative;background:var(--card);border:2px dashed var(--line);border-radius:14px;min-height:340px;overflow:hidden}
        #hint{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;color:var(--mute);padding:24px;pointer-events:none}
        .side{display:flex;flex-direction:column;gap:12px;min-height:0}
        .box{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px;overflow:auto;min-height:0}
        #pal{flex:1;max-height:300px}
        @media(min-width:761px){#pal{max-height:none}}
        .box h2{font-size:.8rem;text-transform:uppercase;letter-spacing:.05em;color:var(--mute);margin:0 0 8px}
        .wrap{display:flex;flex-wrap:wrap;gap:6px}
        .el{display:inline-flex;align-items:center;gap:6px;background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:5px 10px;font-size:.9rem;cursor:grab;user-select:none;white-space:nowrap}
        .el.inv{border-color:var(--ok)}
        .chip{position:absolute;touch-action:none;z-index:2}
        .chip.shake{animation:sh .35s}
        .chip.pop{animation:pop .4s}
        @keyframes sh{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
        @keyframes pop{0%{transform:scale(.4)}60%{transform:scale(1.25)}100%{transform:scale(1)}}
        .pal .el{touch-action:pan-y}
        #ghost{position:fixed;z-index:99;pointer-events:none;box-shadow:0 6px 18px #0004}
        #trophies{max-height:260px}
        .t{display:flex;gap:8px;font-size:.82rem;padding:5px 0;border-top:1px solid var(--line)}
        .t:first-of-type{border-top:0}
        .t b{min-width:34px;color:var(--acc)}
        .t.lock{color:var(--mute)}
        #toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom,0px));transform:translate(-50%,30px);background:var(--ok);color:#fff;padding:10px 16px;border-radius:12px;opacity:0;transition:.3s;z-index:100;max-width:90vw;text-align:center;font-size:.9rem}
        #toast.on{opacity:1;transform:translate(-50%,0)}
    </style>
</head>
<body>
<header>
    <div><h1>🔬 Lépine Alchemy</h1><div class="sub">Combine des éléments pour recréer les inventions primées au Concours Lépine</div></div>
    <div class="stats"><span class="pill" id="c1"></span><span class="pill" id="c2"></span><a class="btn" href="musee.html">🏛️ Musée</a><button id="cl">Vider l’atelier</button><button id="rs">Réinitialiser</button></div>
</header>
<main>
    <div id="ws"><div id="hint">Clique ou glisse des éléments ici,<br>puis dépose-en un sur un autre pour les combiner.</div></div>
    <div class="side">
        <div class="box pal" id="pal"><h2>Éléments</h2><div class="wrap" id="els"></div></div>
        <div class="box" id="trophies"><h2>Inventions primées</h2><div id="tl"></div></div>
    </div>
</main>
<div id="toast"></div>
<script>
    const B={"Cœur":"❤️","Terre":"🌍","Eau":"💧","Feu":"🔥","Air":"💨","Humain":"🧑","Son":"🔊","Œil":"👁️","Roue":"🛞","Bois":"🪵","Métal":"🔩","Pain":"🥖","Pétrole":"🛢️","Sucre":"🍬","Électricité":"⚡","Atome":"⚛️","Temps":"⏳","Doigt":"☝️","Plante":"🌿","Montagne":"⛰️"};
    const I={"Voix":"🗣️","Drone":"🚁","Ordinateur":"💻","Senior":"👴","Train":"🚆","Papier":"📄","Livre":"📖","Marée noire":"🌊","Anche":"🎷","Baguette chaude":"🥖","Granulés":"🟤","Diabète":"🩸","Signal":"📡","GPS":"📍","Médicament":"💊","Pollen":"🌼","Allergie":"🤧","Planche":"🪚","Table":"🪑","Fauteuil":"♿","Caméra":"📷","Oreille":"👂","Turbine":"🌀"};
    const V={
        "Leblatphone":["📢",2006,"Fabrice Leblat et P. Lasala","Machine à parler portative"],
        "D2RC":["☢️",2007,"Luc Brohan et autres","Drone de détection chimique et radioactive"],
        "Magui":["🖥️",2008,"Fabrice Guiraud","Ordinateur simplifié pour personnes âgées"],
        "EasyMétros":["🗺️",2009,"Florence Poulet-Daumas et autres","Plan de métro parlant"],
        "Top Braille":["⠃",2010,"Raoul Parienti","Appareil portable de lecture de textes"],
        "Pompage profond":["⛽",2011,"André Boniface","Pompage d’hydrocarbures en milieu marin profond"],
        "Wind-Power":["🌬️",2012,"Houzé, Legros et Olivier Canavese","Éolienne"],
        "Boîte à anches":["🎼",2013,"Jean-Luc Vignaud","Conservation des anches de saxophone et clarinette"],
        "Distributeur de baguettes":["🏧",2014,"Jean-Louis et Jean-Claude Hecht","Distributeur automatique de baguettes chaudes"],
        "Unité à granulés":["🚚",2015,"C. Herrmann, P. Durrhammer, X. Remond","Production mobile de granulés de chauffage"],
        "App diabète":["📱",2016,"Benoît Mirambeau","Application web de suivi du diabète"],
        "Balise de secours":["🆘",2017,"Eydi Technology","Balise de localisation et de signalisation aux secours"],
        "MedPack":["🧰",2018,"Samuel Mercier","Station médicale mobile"],
        "xTag":["🏷️",2019,"Laurent Tonnelier","Gestion personnalisée des allergies alimentaires"],
        "Jobstable":["🛋️",2021,"Omar Seck","Table basse transformable en poste informatique"],
        "Géocœur":["🫀",2022,"Frédéric Leybold","Localiser un défibrillateur"],
        "Dreeft":["🛑",2023,"Colin Gallois et Lancelot Durand","Système de freinage pour fauteuil roulant"],
        "Artha":["🕶️",2024,"Équipe Artha France","Aide à la perception pour malvoyants"],
        "Spokeo":["🎧",2025,"Raphaël Zakine","Assistant d’écoute qui amplifie les sons"],
        "Mr Turbino":["🤖",2026,"Alan D’Alfonso Peral","Dépollution sous-marine autonome des fonds marins"]};
    const R=[["Son","Air","Voix"],["Voix","Métal","Leblatphone"],["Air","Métal","Drone"],["Drone","Atome","D2RC"],
        ["Métal","Électricité","Ordinateur"],["Humain","Temps","Senior"],["Senior","Ordinateur","Magui"],
        ["Métal","Roue","Train"],["Train","Voix","EasyMétros"],["Bois","Eau","Papier"],["Papier","Œil","Livre"],["Livre","Doigt","Top Braille"],
        ["Pétrole","Eau","Marée noire"],["Marée noire","Métal","Pompage profond"],["Air","Roue","Wind-Power"],
        ["Bois","Son","Anche"],["Anche","Temps","Boîte à anches"],["Pain","Feu","Baguette chaude"],["Baguette chaude","Métal","Distributeur de baguettes"],
        ["Bois","Métal","Granulés"],["Granulés","Roue","Unité à granulés"],["Sucre","Humain","Diabète"],["Diabète","Ordinateur","App diabète"],
        ["Air","Électricité","Signal"],["Signal","Terre","GPS"],["GPS","Feu","Balise de secours"],["Plante","Humain","Médicament"],["Médicament","Roue","MedPack"],
        ["Plante","Air","Pollen"],["Pollen","Humain","Allergie"],["Allergie","Signal","xTag"],["Bois","Bois","Planche"],["Planche","Bois","Table"],["Table","Ordinateur","Jobstable"],
        ["Cœur","Terre","Géocœur"],["Roue","Humain","Fauteuil"],["Fauteuil","Montagne","Dreeft"],["Œil","Ordinateur","Caméra"],["Caméra","Humain","Artha"],
        ["Humain","Son","Oreille"],["Oreille","Électricité","Spokeo"],["Eau","Roue","Turbine"],["Turbine","Marée noire","Mr Turbino"]];
    const M={};R.forEach(([a,b,r])=>M[[a,b].sort().join("|")]=r);
    const ico=n=>B[n]||I[n]||(V[n]&&V[n][0]);
    let found=new Set(Object.keys(B));
    try{const s=JSON.parse(localStorage.getItem("lepine")||"null");if(Array.isArray(s))s.forEach(n=>(ico(n)&&found.add(n)))}catch(e){}
    const save=()=>{try{localStorage.setItem("lepine",JSON.stringify([...found]))}catch(e){}};
    const $=id=>document.getElementById(id),ws=$("ws");
    const mk=(n,c)=>{const d=document.createElement("div");d.className="el "+(c||"")+(V[n]?" inv":"");d.dataset.n=n;d.textContent=ico(n)+" "+n;return d};
    function render(){
        const w=$("els");w.innerHTML="";
        [...found].forEach(n=>{const d=mk(n);d.addEventListener("pointerdown",e=>drag(e,n,null));w.appendChild(d)});
        const allEl=Object.keys(B).length+Object.keys(I).length+Object.keys(V).length,vn=Object.keys(V);
        $("c1").textContent="Éléments "+found.size+"/"+allEl;
        $("c2").textContent="Inventions "+vn.filter(n=>found.has(n)).length+"/"+vn.length;
        $("tl").innerHTML=vn.map(n=>found.has(n)?`<div class="t"><b>${V[n][1]}</b><span>${V[n][0]} <strong>${n}</strong><br>${V[n][2]} — ${V[n][3]}</span></div>`:`<div class="t lock"><b>${V[n][1]}</b><span>???</span></div>`).join("");
    }
    function toast(t){const e=$("toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2600)}
    function place(n,x,y,cls){
        $("hint").style.display="none";
        const c=mk(n,"chip "+(cls||""));c.style.left=x+"px";c.style.top=y+"px";
        c.addEventListener("pointerdown",e=>drag(e,n,c));
        c.addEventListener("dblclick",()=>c.remove());
        ws.appendChild(c);return c;
    }
    function drag(e,n,chip){
        if(e.button>0)return;
        const sx=e.clientX,sy=e.clientY;let moved=false,g=null;
        const r0=(chip||e.currentTarget).getBoundingClientRect(),ox=e.clientX-r0.left,oy=e.clientY-r0.top;
        if(chip){e.preventDefault();chip.style.visibility="hidden"}
        const mv=ev=>{
            if(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>5){moved=true;g=mk(n);g.id="ghost";document.body.appendChild(g)}
            if(g){g.style.left=ev.clientX-ox+"px";g.style.top=ev.clientY-oy+"px"}
        };
        const up=ev=>{
            removeEventListener("pointermove",mv);removeEventListener("pointerup",up);removeEventListener("pointercancel",up);
            if(g)g.remove();
            const wr=ws.getBoundingClientRect();
            if(!moved){ // tap
                if(chip){chip.style.visibility="";return}
                place(n,20+Math.random()*(wr.width-160),20+Math.random()*(wr.height-60));return;
            }
            const x=ev.clientX-ox-wr.left,y=ev.clientY-oy-wr.top;
            const inside=ev.clientX>=wr.left&&ev.clientX<=wr.right&&ev.clientY>=wr.top&&ev.clientY<=wr.bottom;
            const els=document.elementsFromPoint(ev.clientX,ev.clientY);
            const tgt=els.find(el=>el.classList&&el.classList.contains("chip")&&el!==chip);
            if(chip)chip.remove();
            if(!inside){return}
            if(tgt){
                const m=M[[n,tgt.dataset.n].sort().join("|")];
                if(m){
                    const tx=parseFloat(tgt.style.left),ty=parseFloat(tgt.style.top);tgt.remove();
                    const isNew=!found.has(m);
                    if(isNew){found.add(m);save();render();toast(V[m]?"🏆 Invention "+V[m][1]+" : "+m+" — "+V[m][3]:"Nouveau : "+ico(m)+" "+m)}
                    place(m,tx,ty,"pop");
                }else{
                    tgt.classList.add("shake");setTimeout(()=>tgt.classList.remove("shake"),400);
                    place(n,Math.max(0,x),Math.max(0,y)+34);
                }
            }else place(n,Math.max(0,x),Math.max(0,y));
        };
        addEventListener("pointermove",mv);addEventListener("pointerup",up);addEventListener("pointercancel",up);
    }
    const clear=()=>{ws.querySelectorAll(".chip").forEach(c=>c.remove());$("hint").style.display=""};
    $("cl").onclick=clear;
    $("rs").onclick=()=>{found=new Set(Object.keys(B));save();render();clear()};
    render();
</script>
</body>
</html>

