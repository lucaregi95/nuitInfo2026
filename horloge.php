<?php
?>
<!doctype html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <title>Horloge du temps</title>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&display=swap" rel="stylesheet">
    <style>
        :root{--ink:#f3e7cc;--brass:#c9993a;--umber:#3a2716;--teal:#1f6270;--sepia:#8a5a2b;--side:min(36vw,470px)}
        *,*::before,*::after{box-sizing:border-box}
        html,body{height:100%}
        body{margin:0;display:flex;font-family:"Cormorant Garamond",Georgia,serif;color:var(--ink);background:#1d2a2e;overflow:hidden}
        .bg{position:fixed;inset:0;z-index:-1;opacity:0;transition:opacity 1.6s ease}
        .bg.now{background:radial-gradient(circle at 30% 20%,#2f6a74 0,transparent 55%),radial-gradient(circle at 80% 85%,#7a5a2e 0,transparent 50%),#1d2a2e}
        .bg.past{background:radial-gradient(circle at 25% 25%,#a8793c 0,transparent 55%),radial-gradient(circle at 80% 80%,#4a3320 0,transparent 55%),#2a1d12}
        .bg.future{background:radial-gradient(circle at 70% 20%,#2fa3b3 0,transparent 55%),radial-gradient(circle at 20% 85%,#14405a 0,transparent 55%),#0c1f2b}
        body[data-era=past] .bg.past,body[data-era=now] .bg.now,body[data-era=future] .bg.future{opacity:1}

        /* ---- colonne de gauche : l'horloge ---- */
        .side{flex:none;width:var(--side);height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.1rem;
            padding:max(1rem,env(safe-area-inset-top)) 1rem max(1rem,env(safe-area-inset-bottom));border-right:2px solid rgba(201,153,58,.45)}
        .year{font-size:clamp(2.4rem,5vw,4.2rem);font-weight:600;letter-spacing:.08em;line-height:1;font-variant-numeric:tabular-nums}
        .legend{margin:0;font-size:1.2rem;font-style:italic;opacity:.88;min-height:2.6em;text-align:center;max-width:22ch}
        .clock{width:min(100%,62vh,420px);height:auto;transition:filter 1.6s ease;filter:drop-shadow(0 20px 30px rgba(0,0,0,.5))}
        body[data-era=past] .clock{filter:sepia(.75) brightness(.95) drop-shadow(0 20px 30px rgba(0,0,0,.5))}
        body[data-era=future] .clock{filter:hue-rotate(-12deg) saturate(1.15) drop-shadow(0 0 34px rgba(70,210,225,.55))}
        .num{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:27px;fill:#3a2716}
        .cran{cursor:pointer}
        .cran text{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:22px;fill:var(--ink);transition:fill .4s}
        .cran .slot{fill:#2a1a08;stroke:#f1d58a;stroke-width:1.2;transition:fill .4s}
        .cran.on .slot{fill:#f1d58a}
        .cran.on text{fill:#f1d58a}
        .cran:focus{outline:none}
        .cran:focus-visible .slot{stroke:#fff;stroke-width:3}
        .arrows{display:flex;gap:1rem}
        .arrow{flex:none;width:48px;height:48px;padding:0;display:grid;place-items:center;border-radius:50%}
        .arrow:disabled{opacity:.3;cursor:default;filter:none}
        button{font:inherit;font-size:1.25rem;font-weight:600;padding:.55rem 1.5rem;color:var(--umber);cursor:pointer;
            background:linear-gradient(#e6c06a,#b98728);border:2px solid #7a5518;border-radius:999px;box-shadow:inset 0 1px 0 #f6dd9b,0 3px 8px rgba(0,0,0,.4);transition:transform .2s,filter .2s}
        button:hover{filter:brightness(1.08)}
        button:focus-visible{outline:3px solid #fff;outline-offset:3px}

        /* ---- à droite : le musée de l'époque choisie ---- */
        .museum{position:relative;flex:1;height:100%;background:#000}
        .museum iframe{position:absolute;inset:0;width:100%;height:100%;border:0;opacity:1;transition:opacity .8s ease}
        .museum iframe.hide{opacity:0}
        .museum .veil{position:absolute;inset:0;display:grid;place-items:center;font-size:1.6rem;font-style:italic;color:var(--ink);pointer-events:none;opacity:0;transition:opacity .6s}
        .museum.loading .veil{opacity:.9}

        @media (max-width:760px){         /* téléphone : horloge en haut, musée en dessous */
            body{flex-direction:column}
            .side{width:100%;height:auto;flex-direction:row;flex-wrap:wrap;gap:.5rem 1rem;border-right:0;border-bottom:2px solid rgba(201,153,58,.45);padding:.6rem}
            .clock{width:min(42vw,200px)}
            .year{font-size:2.2rem}
            .legend{font-size:1rem;min-height:0}
        }
    </style>
</head>
<body data-era="now">
<div class="bg past"></div><div class="bg now"></div><div class="bg future"></div>

<aside class="side">
    <div class="year" id="year">2026</div>

    <svg class="clock" viewBox="-10 -52 420 462" role="group" aria-label="Horloge : choisissez une époque">
        <defs>
            <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#f1d58a"/><stop offset=".45" stop-color="#b98728"/><stop offset="1" stop-color="#6d4b14"/>
            </linearGradient>
            <radialGradient id="face" cx=".45" cy=".4" r=".7">
                <stop offset="0" stop-color="#f6ecd3"/><stop offset="1" stop-color="#d3b987"/>
            </radialGradient>
            <filter id="blur"><feGaussianBlur stdDeviation="14"/></filter>
            <clipPath id="fc"><circle cx="200" cy="200" r="160"/></clipPath>
        </defs>
        <circle cx="200" cy="200" r="192" fill="url(#gold)"/>
        <circle cx="200" cy="200" r="174" fill="#5b3d12"/>
        <circle cx="200" cy="200" r="168" fill="url(#gold)"/>
        <circle cx="200" cy="200" r="160" fill="url(#face)"/>
        <g clip-path="url(#fc)" filter="url(#blur)" opacity=".5">
            <circle cx="120" cy="130" r="55" fill="#2f8a96"/><circle cx="290" cy="280" r="60" fill="#a8742d"/><circle cx="270" cy="110" r="35" fill="#7aa9a8"/>
        </g>
        <circle cx="200" cy="200" r="160" fill="none" stroke="#6d4b14" stroke-width="2"/>
        <g id="marks"></g>
        <g id="crans"></g>
        <!-- index doré qui glisse d'un cran à l'autre -->
        <g id="index"><path d="M200 2 L190 -16 L210 -16 Z" fill="url(#gold)" stroke="#5b3d12" stroke-width="1.5"/></g>
        <g id="hour"><path d="M0 18 L-4 0 L0 -88 L4 0Z M0 -50 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0" fill="#3a2716" stroke="#c9993a" stroke-width="1.2" transform="translate(200 200)"/></g>
        <g id="min"><path d="M0 22 L-3 0 L0 -128 L3 0Z" fill="#3a2716" stroke="#c9993a" stroke-width="1" transform="translate(200 200)"/></g>
        <g id="sec"><g transform="translate(200 200)"><line y1="30" y2="-140" stroke="#8a3b1f" stroke-width="1.6"/><circle cy="-112" r="5" fill="none" stroke="#8a3b1f" stroke-width="1.6"/></g></g>
        <circle cx="200" cy="200" r="9" fill="url(#gold)" stroke="#5b3d12" stroke-width="1.5"/>
        <circle cx="200" cy="200" r="3" fill="#3a2716"/>
    </svg>

    <div class="arrows">
        <button class="arrow" id="prev" aria-label="Remonter vingt ans en arrière"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <button class="arrow" id="next" aria-label="Avancer de vingt ans"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>

    <p class="legend" id="legend">2026 · Musée d’art contemporain</p>
</aside>

<main class="museum" id="museum">
    <iframe id="frame" src="musee_moderne.html" title="Musée" allow="fullscreen"></iframe>
    <div class="veil" id="veil">Le temps passe…</div>
</main>

<script>
    (function(){
        // ====== un cran = une époque = un musée (fichiers dans le même dossier) ======
        var ERAS={
            past:  {year:2006, file:"musee.html",           name:"Musée des Beaux-Arts"},
            now:   {year:2026, file:"musee_moderne.html",   name:"Musée d’art contemporain"},
            future:{year:2046, file:"musee_futuriste.html", name:"Vaisseau-musée Odyssée"}
        };
        // =============================================================================
        var NS="http://www.w3.org/2000/svg", marks=document.getElementById("marks");
        var romans=["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"];
        for(var i=0;i<60;i++){
            var a=i*6,big=i%5===0,l=document.createElementNS(NS,"line");
            l.setAttribute("x1",200);l.setAttribute("x2",200);
            l.setAttribute("y1",200-(big?150:153));l.setAttribute("y2",200-156);
            l.setAttribute("stroke","#3a2716");l.setAttribute("stroke-width",big?2.2:1);
            l.setAttribute("transform","rotate("+a+" 200 200)");marks.appendChild(l);
        }
        for(var h=0;h<12;h++){
            var t=document.createElementNS(NS,"text"),ang=h*30,r=124;
            t.setAttribute("class","num");t.setAttribute("text-anchor","middle");t.setAttribute("dominant-baseline","central");
            t.setAttribute("x",200+r*Math.sin(ang*Math.PI/180));t.setAttribute("y",200-r*Math.cos(ang*Math.PI/180));
            t.setAttribute("transform","rotate("+ang+" "+(200+r*Math.sin(ang*Math.PI/180))+" "+(200-r*Math.cos(ang*Math.PI/180))+")");
            t.textContent=romans[h];marks.appendChild(t);
        }

        var HOURS=8*3600e3, YEARS=20, base=2026, ANG=48;      // ANG : écart en degrés entre deux crans
        var order=["past","now","future"], targets={past:-HOURS,now:0,future:HOURS};
        var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var off=0,anim=null,idx=1;
        var hour=document.getElementById("hour"),min=document.getElementById("min"),sec=document.getElementById("sec"),index=document.getElementById("index");
        var yearEl=document.getElementById("year"),legend=document.getElementById("legend");
        var prev=document.getElementById("prev"),next=document.getElementById("next");
        var frame=document.getElementById("frame"),museum=document.getElementById("museum");
        var texts={past:"Les heures remontent le temps…",now:"Retour au présent…",future:"Les heures filent vers demain…"};

        // ---- les 3 crans sur la lunette ----
        var crans={}, cransG=document.getElementById("crans");
        order.forEach(function(era,k){
            var deg=(k-1)*ANG, rad=deg*Math.PI/180, g=document.createElementNS(NS,"g");
            g.setAttribute("class","cran");g.setAttribute("tabindex","0");g.setAttribute("role","button");
            g.setAttribute("aria-label",ERAS[era].year+" : "+ERAS[era].name);
            var slot=document.createElementNS(NS,"rect");
            slot.setAttribute("class","slot");slot.setAttribute("x",193);slot.setAttribute("y",6);slot.setAttribute("width",14);slot.setAttribute("height",26);slot.setAttribute("rx",4);
            slot.setAttribute("transform","rotate("+deg+" 200 200)");g.appendChild(slot);
            var hit=document.createElementNS(NS,"circle");           // zone cliquable plus large
            hit.setAttribute("cx",200+205*Math.sin(rad));hit.setAttribute("cy",200-205*Math.cos(rad));hit.setAttribute("r",30);hit.setAttribute("fill","transparent");g.appendChild(hit);
            var tx=document.createElementNS(NS,"text"),R=232;
            tx.setAttribute("x",200+R*Math.sin(rad));tx.setAttribute("y",200-R*Math.cos(rad));
            tx.setAttribute("text-anchor","middle");tx.setAttribute("dominant-baseline","central");tx.textContent=ERAS[era].year;g.appendChild(tx);
            g.addEventListener("click",function(){select(k)});
            g.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();select(k)}});
            cransG.appendChild(g);crans[era]=g;
        });

        function ease(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
        function select(k){
            if(k<0||k>2||(k===idx&&!anim))return;
            idx=k;var era=order[k];
            document.body.dataset.era=era;
            prev.disabled=k===0;next.disabled=k===2;
            order.forEach(function(e){crans[e].classList.toggle("on",e===era)});
            legend.textContent=texts[era];
            anim={from:off,to:targets[era],t0:performance.now(),dur:reduce?400:2600,era:era};
            frame.classList.add("hide");museum.classList.add("loading");    // le musée s'efface pendant le voyage
        }
        function loadMuseum(era){
            var file=ERAS[era].file;
            frame.onload=function(){frame.classList.remove("hide");museum.classList.remove("loading");frame.focus()};
            if(frame.getAttribute("src")===file){frame.onload();return}
            frame.setAttribute("src",file);
        }
        function draw(now){
            if(anim){
                var p=Math.min(1,(now-anim.t0)/anim.dur);
                off=anim.from+(anim.to-anim.from)*ease(p);
                if(p===1){var e=anim.era;anim=null;legend.textContent=ERAS[e].year+" · "+ERAS[e].name;loadMuseum(e)}
            }
            var d=Date.now()+off, local=d-new Date(d).getTimezoneOffset()*60000;
            hour.setAttribute("transform","rotate("+((local/43200000%1)*360)+" 200 200)");
            min.setAttribute("transform","rotate("+((local/3600000%1)*360)+" 200 200)");
            sec.setAttribute("transform","rotate("+((local/60000%1)*360)+" 200 200)");
            index.setAttribute("transform","rotate("+(off/HOURS*ANG)+" 200 200)");
            sec.style.opacity=anim?0:1;
            yearEl.textContent=base+Math.round(off/HOURS*YEARS);
            requestAnimationFrame(draw);
        }
        prev.addEventListener("click",function(){select(idx-1)});
        next.addEventListener("click",function(){select(idx+1)});
        document.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")select(idx-1);if(e.key==="ArrowRight")select(idx+1)});
        crans.now.classList.add("on");
        requestAnimationFrame(draw);
    })();
</script>
</body>
</html>