/* =====================================================================
   Horloge du temps — à inclure dans chaque musée :
   <script src="horloge.js" data-era="past|now|future"></script>
   Un cran = une époque = un musée. Touches 1 · 2 · 3 pour voyager.
   ===================================================================== */
(function(){
    if(window.top!==window) return;
    var script=document.currentScript;          // à lire tout de suite, avant d'attendre la page
    if(!document.body){document.addEventListener("DOMContentLoaded",start);return;}  // script placé dans <head>
    start();
    function start(){            // page affichée dans horloge.php : pas de double horloge

        // ====== CONFIG : les 3 crans ======
        var ERAS=[
            {key:"past",   year:2006, file:"musee.html",           name:"Musée des Beaux-Arts"},
            {key:"now",    year:2026, file:"musee_moderne.html",   name:"Musée d’art contemporain"},
            {key:"future", year:2046, file:"musee_futuriste.html", name:"Vaisseau-musée Odyssée"}
        ];
        // ==================================

        var HOURS=8*3600e3, ANG=48, NS="http://www.w3.org/2000/svg";
        var page=(location.pathname.split("/").pop()||"").toLowerCase();
        var cur=ERAS.findIndex(function(e){return e.key===(script&&script.dataset.era)});
        if(cur<0) cur=ERAS.findIndex(function(e){return e.file===page});
        if(cur<0) cur=1;
        var offOf=function(i){return (i-1)*HOURS};

        // ---------- styles ----------
        var font=document.createElement("link");font.rel="stylesheet";
        font.href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&display=swap";document.head.appendChild(font);
        var css=document.createElement("style");
        css.textContent=[
            ".hz{position:fixed;left:14px;z-index:30;width:200px;padding:10px 12px 12px;border-radius:20px;text-align:center;user-select:none;-webkit-user-select:none;",
            "font-family:'Cormorant Garamond',Georgia,serif;color:#f3e7cc;background:rgba(29,42,46,.72);border:1px solid rgba(201,153,58,.6);",
            "box-shadow:0 10px 30px rgba(0,0,0,.45);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:background .6s,border-color .6s,box-shadow .6s}",
            ".hz[data-era=past]{background:rgba(42,29,18,.8)}",
            ".hz[data-era=now]{background:rgba(250,250,247,.9);color:#111;border-color:rgba(0,0,0,.18);box-shadow:0 10px 30px rgba(0,0,0,.18);font-family:'Helvetica Neue',Helvetica,Arial,sans-serif}",
            ".hz[data-era=future]{background:rgba(5,14,28,.82);color:#cfeeff;border-color:rgba(32,224,255,.7);box-shadow:0 0 24px rgba(32,224,255,.4),inset 0 0 18px rgba(255,64,192,.15);font-family:'Segoe UI',system-ui,sans-serif}",
            ".hz-top{display:flex;align-items:center;justify-content:center;gap:8px;position:relative}",
            ".hz-year{font-size:30px;font-weight:600;letter-spacing:.08em;line-height:1;font-variant-numeric:tabular-nums}",
            ".hz[data-era=now] .hz-year{font-weight:700;letter-spacing:-.01em}",
            ".hz[data-era=future] .hz-year{font-weight:200;letter-spacing:.22em;color:#20e0ff;text-shadow:0 0 10px #20e0ff}",
            ".hz-min{position:absolute;right:-4px;top:-2px;width:24px;height:24px;border-radius:50%;border:1px solid currentColor;opacity:.6;background:transparent;color:inherit;cursor:pointer;font:600 15px/1 Georgia,serif;padding:0}",
            ".hz-body{margin-top:4px}",
            ".hz.small .hz-body{display:none}",
            ".hz.small{width:auto;padding:8px 40px 8px 14px}",
            ".hz svg{display:block;width:100%;height:auto;transition:filter .8s;filter:drop-shadow(0 8px 12px rgba(0,0,0,.45))}",
            ".hz[data-era=past] svg{filter:sepia(.55) drop-shadow(0 8px 12px rgba(0,0,0,.45))}",
            ".hz[data-era=now] svg{filter:drop-shadow(0 6px 10px rgba(0,0,0,.18))}",
            ".hz[data-era=future] svg{filter:drop-shadow(0 0 10px rgba(32,224,255,.45))}",
            /* un cadran par époque, en fondu */
            ".hz .t-past,.hz .t-now,.hz .t-future{transition:opacity .9s ease}",
            ".hz:not([data-era=past]) .t-past,.hz:not([data-era=now]) .t-now,.hz:not([data-era=future]) .t-future{opacity:0}",
            ".hz .num{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:27px;fill:#3a2716}",
            ".hz .num-f{font-family:'Courier New',monospace;font-weight:700;font-size:24px;fill:#20e0ff}",
            ".hz-cran{cursor:pointer}",
            ".hz-cran text{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:36px;fill:#f3e7cc;transition:fill .6s}",
            ".hz-cran .slot{fill:#2a1a08;stroke:#f1d58a;stroke-width:1.4;transition:fill .4s,stroke .6s}",
            ".hz-cran.on .slot{fill:#f1d58a}.hz-cran.on text{fill:#f1d58a}",
            ".hz[data-era=now] .hz-cran text{font-family:'Helvetica Neue',Arial,sans-serif;font-weight:700;font-size:30px;fill:#888}",
            ".hz[data-era=now] .hz-cran .slot{fill:#fff;stroke:#111}.hz[data-era=now] .hz-cran.on .slot{fill:#111}.hz[data-era=now] .hz-cran.on text{fill:#111}",
            ".hz[data-era=future] .hz-cran text{font-family:'Courier New',monospace;font-weight:700;font-size:30px;fill:#5fb8c8}",
            ".hz[data-era=future] .hz-cran .slot{fill:#02060c;stroke:#20e0ff}.hz[data-era=future] .hz-cran.on .slot{fill:#ff40c0;stroke:#ff40c0}.hz[data-era=future] .hz-cran.on text{fill:#ff8ad8}",
            ".hz .hz-index path{transition:fill .6s,stroke .6s}",
            ".hz[data-era=now] .hz-index path{fill:#111;stroke:#111}.hz[data-era=future] .hz-index path{fill:#ff40c0;stroke:#ff40c0}",
            ".hz[data-era=now] .hz-legend{font-style:normal;font-size:13px}.hz[data-era=future] .hz-legend{font-style:normal;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#20e0ff}",
            ".hz-cran:hover text{fill:#fff}.hz-cran:focus{outline:none}.hz-cran:focus-visible .slot{stroke:#fff;stroke-width:3}",
            ".hz-legend{margin:2px 0 0;font-size:15px;font-style:italic;line-height:1.2;min-height:2.4em}",
            ".hz-hint{margin-top:4px;font-size:12px;opacity:.65;letter-spacing:.04em}",
            ".hz-fx{position:fixed;inset:0;z-index:40;pointer-events:none;display:none}.hz-fx.show{display:block}",
            ".hz-tc{position:fixed;left:50%;top:50%;z-index:41;transform:translate(-50%,-50%) scale(.9);opacity:0;pointer-events:none;transition:opacity .35s,transform .35s;",
            "padding:14px 16px;border-radius:10px;background:linear-gradient(#3a3a3e,#1c1c1f);border:3px solid #6b6b70;box-shadow:0 0 0 2px #111,0 20px 50px rgba(0,0,0,.7);",
            "font-family:'Courier New',Courier,monospace;min-width:min(520px,92vw)}",
            ".hz-tc.show{opacity:1;transform:translate(-50%,-50%) scale(1)}",
            ".hz-row{display:flex;align-items:center;gap:12px;margin:6px 0;background:#0b0b0c;border:2px solid #555;border-radius:6px;padding:6px 10px}",
            ".hz-row span{flex:none;width:118px;background:#d9661c;color:#1a1a1a;font:700 11px/1.2 Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;padding:3px 6px;border-radius:3px;text-align:center}",
            ".hz-row b{font-size:clamp(15px,3.2vw,26px);letter-spacing:.12em;white-space:nowrap}",
            ".hz-row.r b{color:#ff3b2f;text-shadow:0 0 8px #ff3b2f,0 0 18px #ff3b2f88}",
            ".hz-row.g b{color:#3dff6e;text-shadow:0 0 8px #3dff6e,0 0 18px #3dff6e88}",
            ".hz-row.a b{color:#ffb020;text-shadow:0 0 8px #ffb020,0 0 18px #ffb02088}",
            "@media (max-width:640px){.hz{width:126px;padding:6px 8px 8px;left:8px}.hz-year{font-size:20px}.hz-legend,.hz-hint{display:none}.hz-min{width:20px;height:20px;font-size:12px}}"
        ].join("");
        document.head.appendChild(css);

        // ---------- panneau ----------
        var box=document.createElement("aside");box.className="hz";box.dataset.era=ERAS[cur].key;
        box.innerHTML=
            '<div class="hz-top"><div class="hz-year">'+ERAS[cur].year+'</div><button class="hz-min" title="Réduire / agrandir l’horloge" aria-label="Réduire l’horloge">–</button></div>'+
            '<div class="hz-body">'+
            '<svg viewBox="-34 -66 468 476" role="group" aria-label="Horloge du temps : choisissez une époque">'+
            '<defs><linearGradient id="hz-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1d58a"/><stop offset=".45" stop-color="#b98728"/><stop offset="1" stop-color="#6d4b14"/></linearGradient>'+
            '<radialGradient id="hz-face" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#f6ecd3"/><stop offset="1" stop-color="#d3b987"/></radialGradient>'+
            '<radialGradient id="hz-dark" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#0d2338"/><stop offset="1" stop-color="#02060c"/></radialGradient>'+
            '<filter id="hz-glow" filterUnits="userSpaceOnUse" x="-300" y="-300" width="1000" height="1000"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
            '<filter id="hz-blur"><feGaussianBlur stdDeviation="14"/></filter><clipPath id="hz-fc"><circle cx="200" cy="200" r="160"/></clipPath></defs>'+
            /* ===== 2006 : horloge ancienne, laiton et chiffres romains ===== */
            '<g class="t-past">'+
            '<circle cx="200" cy="200" r="192" fill="url(#hz-gold)"/><circle cx="200" cy="200" r="174" fill="#5b3d12"/>'+
            '<circle cx="200" cy="200" r="168" fill="url(#hz-gold)"/><circle cx="200" cy="200" r="160" fill="url(#hz-face)"/>'+
            '<g clip-path="url(#hz-fc)" filter="url(#hz-blur)" opacity=".5"><circle cx="120" cy="130" r="55" fill="#2f8a96"/><circle cx="290" cy="280" r="60" fill="#a8742d"/><circle cx="270" cy="110" r="35" fill="#7aa9a8"/></g>'+
            '<circle cx="200" cy="200" r="160" fill="none" stroke="#6d4b14" stroke-width="2"/><g class="hz-marks"></g>'+
            '</g>'+
            /* ===== 2026 : montre design, cadran blanc, index bâtons ===== */
            '<g class="t-now">'+
            '<circle cx="200" cy="200" r="192" fill="#161616"/><circle cx="200" cy="200" r="181" fill="#f7f7f4"/>'+
            '<circle cx="200" cy="200" r="181" fill="none" stroke="#dcdcd8" stroke-width="3"/><g class="hz-marks-now"></g>'+
            '<text x="200" y="268" text-anchor="middle" font-family="Helvetica Neue,Arial,sans-serif" font-weight="700" font-size="17" letter-spacing="5" fill="#111">MAC</text>'+
            '</g>'+
            /* ===== 2046 : cadran holographique néon ===== */
            '<g class="t-future">'+
            '<circle cx="200" cy="200" r="192" fill="#030a14"/><circle cx="200" cy="200" r="164" fill="url(#hz-dark)"/>'+
            '<circle cx="200" cy="200" r="184" fill="none" stroke="#20e0ff" stroke-width="4" filter="url(#hz-glow)"/>'+
            '<circle cx="200" cy="200" r="170" fill="none" stroke="#ff40c0" stroke-width="2" stroke-dasharray="4 9" filter="url(#hz-glow)"/>'+
            '<circle class="hz-scan" cx="200" cy="200" r="108" fill="none" stroke="#20e0ff" stroke-width="1.5" stroke-dasharray="60 280" opacity=".55"/>'+
            '<circle cx="200" cy="200" r="70" fill="none" stroke="#20e0ff" stroke-width="1" opacity=".25"/><g class="hz-marks-fut" filter="url(#hz-glow)"></g>'+
            '</g>'+
            '<g class="hz-crans"></g>'+
            '<g class="hz-index"><path d="M200 2 L189 -18 L211 -18 Z" fill="url(#hz-gold)" stroke="#5b3d12" stroke-width="1.5"/></g>'+
            /* aiguilles : une version par époque dans chaque groupe tournant */
            '<g class="hz-hour"><g transform="translate(200 200)">'+
            '<path class="t-past" d="M0 18 L-4 0 L0 -88 L4 0Z M0 -50 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0" fill="#3a2716" stroke="#c9993a" stroke-width="1.2"/>'+
            '<rect class="t-now" x="-6" y="-92" width="12" height="112" rx="3" fill="#111"/>'+
            '<line class="t-future" y1="14" y2="-86" stroke="#20e0ff" stroke-width="7" stroke-linecap="round" filter="url(#hz-glow)"/>'+
            '</g></g>'+
            '<g class="hz-minute"><g transform="translate(200 200)">'+
            '<path class="t-past" d="M0 22 L-3 0 L0 -128 L3 0Z" fill="#3a2716" stroke="#c9993a" stroke-width="1"/>'+
            '<rect class="t-now" x="-4" y="-150" width="8" height="172" rx="2" fill="#111"/>'+
            '<line class="t-future" y1="18" y2="-138" stroke="#bff6ff" stroke-width="4" stroke-linecap="round" filter="url(#hz-glow)"/>'+
            '</g></g>'+
            '<g class="hz-sec"><g transform="translate(200 200)">'+
            '<g class="t-past"><line y1="30" y2="-140" stroke="#8a3b1f" stroke-width="1.6"/><circle cy="-112" r="5" fill="none" stroke="#8a3b1f" stroke-width="1.6"/></g>'+
            '<g class="t-now"><line y1="34" y2="-162" stroke="#e03a2b" stroke-width="2.4"/><rect x="-3" y="18" width="6" height="22" fill="#e03a2b"/></g>'+
            '<g class="t-future" filter="url(#hz-glow)"><line y1="26" y2="-150" stroke="#ff40c0" stroke-width="2"/><circle cy="-150" r="5" fill="#ff40c0"/></g>'+
            '</g></g>'+
            '<g class="t-past"><circle cx="200" cy="200" r="9" fill="url(#hz-gold)" stroke="#5b3d12" stroke-width="1.5"/><circle cx="200" cy="200" r="3" fill="#3a2716"/></g>'+
            '<g class="t-now"><circle cx="200" cy="200" r="9" fill="#111"/><circle cx="200" cy="200" r="3.5" fill="#e03a2b"/></g>'+
            '<g class="t-future" filter="url(#hz-glow)"><circle cx="200" cy="200" r="9" fill="#02060c" stroke="#20e0ff" stroke-width="2.5"/><circle cx="200" cy="200" r="3.5" fill="#ff40c0"/></g>'+
            '</svg>'+
            '<p class="hz-legend">'+ERAS[cur].name+'</p>'+
            '<div class="hz-hint">Touches 1 · 2 · 3</div>'+
            '</div>';
        document.body.appendChild(box);

        // sous la barre de navigation si la page en a une
        function place(){var nav=document.getElementById("nav");box.style.top=((nav?nav.getBoundingClientRect().bottom:0)+14)+"px";}
        place();addEventListener("resize",place);

        // le panneau ne doit pas déclencher les contrôles tactiles du musée
        ["touchstart","touchmove","touchend","mousedown","click"].forEach(function(t){box.addEventListener(t,function(e){e.stopPropagation()},{passive:true})});

        var q=function(s){return box.querySelector(s)};
        var marks=q(".hz-marks"),romans=["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"];
        function el(tag,attrs,parent){var e=document.createElementNS(NS,tag);for(var k in attrs)e.setAttribute(k,attrs[k]);parent.appendChild(e);return e;}
        for(var i=0;i<60;i++){                                  // 2006 : graduations + chiffres romains
            var big=i%5===0;
            el("line",{x1:200,x2:200,y1:200-(big?150:153),y2:44,stroke:"#3a2716","stroke-width":big?2.2:1,transform:"rotate("+i*6+" 200 200)"},marks);
        }
        for(var h=0;h<12;h++){
            var a=h*30*Math.PI/180,x=200+124*Math.sin(a),y=200-124*Math.cos(a);
            el("text",{"class":"num","text-anchor":"middle","dominant-baseline":"central",x:x,y:y,transform:"rotate("+h*30+" "+x+" "+y+")"},marks).textContent=romans[h];
        }
        var mn=q(".hz-marks-now");                               // 2026 : index bâtons, aucun chiffre
        for(var i2=0;i2<60;i2++){
            if(i2%5===0)el("rect",{x:i2%15===0?194:196,y:24,width:i2%15===0?12:8,height:i2%15===0?40:30,fill:"#111",transform:"rotate("+i2*6+" 200 200)"},mn);
            else el("line",{x1:200,x2:200,y1:24,y2:34,stroke:"#9a9a96","stroke-width":2,transform:"rotate("+i2*6+" 200 200)"},mn);
        }
        var mf=q(".hz-marks-fut");                               // 2046 : traits néon + chiffres numériques
        for(var i3=0;i3<60;i3++){
            var hr=i3%5===0;
            el("line",{x1:200,x2:200,y1:44,y2:hr?66:52,stroke:hr?"#20e0ff":"#2a6a80","stroke-width":hr?4:1.5,"stroke-linecap":"round",transform:"rotate("+i3*6+" 200 200)"},mf);
        }
        ["12","03","06","09"].forEach(function(txt,k){var a=k*Math.PI/2;
            el("text",{"class":"num-f","text-anchor":"middle","dominant-baseline":"central",x:200+92*Math.sin(a),y:200-92*Math.cos(a)},mf).textContent=txt;});

        var crans=[],cg=q(".hz-crans");
        ERAS.forEach(function(e,k){
            var deg=(k-1)*ANG,rad=deg*Math.PI/180,g=document.createElementNS(NS,"g");
            g.setAttribute("class","hz-cran"+(k===cur?" on":""));g.setAttribute("tabindex","0");g.setAttribute("role","button");
            g.setAttribute("aria-label",e.year+" : "+e.name);
            g.innerHTML='<rect class="slot" x="193" y="6" width="14" height="26" rx="4" transform="rotate('+deg+' 200 200)"/>'+
                '<circle cx="'+(200+212*Math.sin(rad))+'" cy="'+(200-212*Math.cos(rad))+'" r="40" fill="transparent"/>'+
                '<text x="'+(200+240*Math.sin(rad))+'" y="'+(200-240*Math.cos(rad))+'" text-anchor="middle" dominant-baseline="central">'+e.year+'</text>';
            g.addEventListener("click",function(){go(k)});
            g.addEventListener("keydown",function(ev){if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();go(k)}});
            cg.appendChild(g);crans.push(g);
        });
        q(".hz-min").addEventListener("click",function(){var s=box.classList.toggle("small");this.textContent=s?"+":"–";});

        // ---------- animation ----------
        var hourEl=q(".hz-hour"),minEl=q(".hz-minute"),secEl=q(".hz-sec"),indexEl=q(".hz-index"),scan=q(".hz-scan"),yearEl=q(".hz-year"),legend=q(".hz-legend");
        var off=offOf(cur),anim=null,leaving=false;
        // EFFETS_TOUJOURS = true : éclairs et flashs même si l'ordinateur demande de réduire les animations
        // (mettre false pour respecter ce réglage d'accessibilité)
        var EFFETS_TOUJOURS=true;
        var reduce=!EFFETS_TOUJOURS&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        function ease(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}

        // =================== EFFETS « RETOUR VERS LE FUTUR » ===================
        var GO_MS=reduce?500:3400, ARRIVE_MS=reduce?400:3600;
        var fx=document.createElement("canvas");fx.className="hz-fx";var c2=fx.getContext("2d");
        var tc=document.createElement("div");tc.className="hz-tc";
        tc.innerHTML=
            '<div class="hz-row r"><span>Destination</span><b></b></div>'+
            '<div class="hz-row g"><span>Présent</span><b></b></div>'+
            '<div class="hz-row a"><span>Dernier départ</span><b></b></div>';
        document.body.appendChild(fx);document.body.appendChild(tc);
        var tcRows=tc.querySelectorAll(".hz-row b");
        var MOIS=["JAN","FÉV","MAR","AVR","MAI","JUIN","JUIL","AOÛ","SEP","OCT","NOV","DÉC"];
        function stamp(year){var d=new Date(),z=function(n){return(n<10?"0":"")+n};
            return MOIS[d.getMonth()]+" "+z(d.getDate())+" "+year+" "+z(d.getHours())+":"+z(d.getMinutes());}
        var fxState=null;
        function sizeFx(){fx.width=innerWidth;fx.height=innerHeight;}
        sizeFx();addEventListener("resize",sizeFx);

        // --- son : sifflement qui monte puis triple bang (Web Audio, aucun fichier) ---
        var actx=null;
        function audio(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==="suspended")actx.resume();return actx;}catch(e){return null}}
        // ====== SON ======
        // SON_FICHIER : laisse "" pour le son de saut en hyperespace généré par le navigateur,
        // ou mets le nom d'un fichier audio à toi (ex. "hyperespace.mp3") placé dans le même dossier.
        var SON_FICHIER="";
        var NB_BOUMS=12;   // nombre de flashs blancs pendant le départ
        var BOUMS=[];for(var bi=0;bi<NB_BOUMS;bi++)BOUMS.push(.9-.5*Math.pow(1-bi/(NB_BOUMS-1),1.5)); // de plus en plus rapprochés
        var comp=null;
        function out(a){if(!comp){comp=a.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=6;comp.connect(a.destination);}return comp;}
        function whine(dur){var a=audio();if(!a)return;var o=a.createOscillator(),g=a.createGain(),t=a.currentTime;
            o.type="sawtooth";o.frequency.setValueAtTime(60,t);o.frequency.exponentialRampToValueAtTime(1400,t+dur);
            g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.05,t+dur*.9);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
            var f=a.createBiquadFilter();f.type="lowpass";f.frequency.value=2200;o.connect(f);f.connect(g);g.connect(out(a));o.start(t);o.stop(t+dur);}
        function noise(a,sec){var n=a.sampleRate*sec|0,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;return b;}
        function env(g,t,peak,att,rel){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+att+rel);}
        // saut en hyperespace : souffle qui monte, « vwoum » qui plonge, grondement, le tout balayé de gauche à droite
        function hyperJump(delay){var a=audio();if(!a)return;var t=a.currentTime+delay,o=out(a);
            var pan=a.createStereoPanner?a.createStereoPanner():a.createGain();
            if(pan.pan){pan.pan.setValueAtTime(-.9,t-.6);pan.pan.linearRampToValueAtTime(.9,t+1.2);}pan.connect(o);
            var s=a.createBufferSource();s.buffer=noise(a,2.4);var bp=a.createBiquadFilter();bp.type="bandpass";bp.Q.value=1.4;
            bp.frequency.setValueAtTime(250,t-.6);bp.frequency.exponentialRampToValueAtTime(5200,t);bp.frequency.exponentialRampToValueAtTime(120,t+1.6);
            var gs=a.createGain();gs.gain.setValueAtTime(.0001,t-.6);gs.gain.exponentialRampToValueAtTime(.5,t);gs.gain.exponentialRampToValueAtTime(.0001,t+1.7);
            s.connect(bp);bp.connect(gs);gs.connect(pan);s.start(t-.6);s.stop(t+1.8);
            [-12,0,9].forEach(function(det){var v=a.createOscillator();v.type="sawtooth";v.detune.value=det;
                v.frequency.setValueAtTime(1500,t);v.frequency.exponentialRampToValueAtTime(48,t+1.3);
                var f=a.createBiquadFilter();f.type="lowpass";f.frequency.setValueAtTime(7000,t);f.frequency.exponentialRampToValueAtTime(260,t+1.3);
                var g=a.createGain();env(g,t,.16,.03,1.4);v.connect(f);f.connect(g);g.connect(pan);v.start(t);v.stop(t+1.5);});
            var th=a.createOscillator(),gt=a.createGain();th.type="sine";th.frequency.setValueAtTime(95,t);th.frequency.exponentialRampToValueAtTime(28,t+.7);
            env(gt,t,.55,.01,.8);th.connect(gt);gt.connect(o);th.start(t);th.stop(t+.9);
        }
        // sortie d'hyperespace à l'arrivée : souffle qui redescend + petit grondement
        function hyperExit(delay){var a=audio();if(!a)return;var t=a.currentTime+delay,o=out(a);
            var s=a.createBufferSource();s.buffer=noise(a,1.4);var bp=a.createBiquadFilter();bp.type="bandpass";bp.Q.value=1.2;
            bp.frequency.setValueAtTime(4800,t);bp.frequency.exponentialRampToValueAtTime(140,t+1.1);
            var g=a.createGain();env(g,t,.5,.02,1.1);s.connect(bp);bp.connect(g);g.connect(o);s.start(t);s.stop(t+1.3);
            var th=a.createOscillator(),gt=a.createGain();th.frequency.setValueAtTime(70,t);th.frequency.exponentialRampToValueAtTime(30,t+.5);
            env(gt,t,.6,.01,.6);th.connect(gt);gt.connect(o);th.start(t);th.stop(t+.7);
        }
        function playFile(){try{var au=new Audio(SON_FICHIER);au.volume=.9;au.play().catch(function(){});}catch(e){}}
        function boom(delay,vol){var a=audio();if(!a)return;var t=a.currentTime+delay,n=a.sampleRate*.9,buf=a.createBuffer(1,n,a.sampleRate),d=buf.getChannelData(0);
            for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);
            var s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=buf;f.type="lowpass";f.frequency.value=900;
            g.gain.value=vol;s.connect(f);f.connect(g);g.connect(out(a));s.start(t);}

        // --- dessin ---
        function bolt(x1,y1,x2,y2,w){
            var pts=[[x1,y1]],n=14;
            for(var i=1;i<n;i++){var t=i/n,j=90*Math.sin(t*Math.PI);pts.push([x1+(x2-x1)*t+(Math.random()-.5)*j,y1+(y2-y1)*t+(Math.random()-.5)*j]);}
            pts.push([x2,y2]);
            [[w*3,"rgba(90,170,255,.35)",30],[w,"rgba(190,230,255,.95)",14],[w*.4,"#fff",0]].forEach(function(s){
                c2.lineWidth=s[0];c2.strokeStyle=s[1];c2.shadowBlur=s[2];c2.shadowColor="#5ab4ff";
                c2.beginPath();pts.forEach(function(p,i){i?c2.lineTo(p[0],p[1]):c2.moveTo(p[0],p[1])});c2.stroke();
            });
            c2.shadowBlur=0;
        }
        function edgePoint(){var W=fx.width,H=fx.height,s=Math.random()*4|0,r=Math.random();
            return s===0?[r*W,0]:s===1?[W,r*H]:s===2?[r*W,H]:[0,r*H];}
        function speedLines(k){var W=fx.width,H=fx.height,cx=W/2,cy=H/2,R=Math.hypot(W,H)/2;
            c2.strokeStyle="rgba(200,230,255,"+(.25+.5*k)+")";c2.lineWidth=1+2*k;c2.beginPath();
            for(var i=0;i<40+220*k;i++){var a=Math.random()*6.283,r0=R*(.15+Math.random()*.6),L=R*(.05+.5*k)*Math.random();
                c2.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);c2.lineTo(cx+Math.cos(a)*(r0+L),cy+Math.sin(a)*(r0+L));}
            c2.stroke();}
        function shake(a){document.body.style.transform=a?"translate("+((Math.random()-.5)*a)+"px,"+((Math.random()-.5)*a)+"px)":"";}

        function drawFx(now){
            if(!fxState)return;
            var t=now-fxState.t0,W=fx.width,H=fx.height;
            c2.clearRect(0,0,W,H);
            if(fxState.mode==="go"){
                var p=Math.min(1,t/GO_MS),k=Math.min(1,p/.72);
                c2.fillStyle="rgba(0,4,16,"+(.2+.55*k)+")";c2.fillRect(0,0,W,H);
                if(!reduce){
                    speedLines(k);
                    var nb=p>.72?3:(Math.random()<k*.55?1+(Math.random()*2|0):0);
                    for(var i=0;i<nb;i++){var e=edgePoint();bolt(e[0],e[1],W/2+(Math.random()-.5)*W*.3,H/2+(Math.random()-.5)*H*.3,1.5+3*k);}
                    shake(k>.4?(k-.4)*22+(p>.72?14:0):0);
                    BOUMS.forEach(function(f,i){var d=p-f;if(d>=0&&d<.03){c2.fillStyle="rgba(255,255,255,"+((.35+.65*i/(NB_BOUMS-1))*(1-d/.03))+")";c2.fillRect(0,0,W,H);}});
                }
                if(p>.9){c2.fillStyle="rgba(255,255,255,"+Math.min(1,(p-.9)/.08)+")";c2.fillRect(0,0,W,H);}
                if(p>=1)return "done";
            }else{
                if(!reduce){
                    if(t<900&&Math.random()<.5){var e2=edgePoint();bolt(e2[0],e2[1],W/2+(Math.random()-.5)*W*.4,H*.6,2);}}
                var wa=Math.max(0,1-t/650);if(wa>0){c2.fillStyle="rgba(255,255,255,"+wa+")";c2.fillRect(0,0,W,H);}
                if(t>Math.min(2200,ARRIVE_MS*.6))tc.classList.remove("show");
                if(t>=ARRIVE_MS){fxState=null;fx.classList.remove("show");tc.classList.remove("show");c2.clearRect(0,0,W,H);}
            }
        }

        // arrivée depuis un autre musée : on termine le voyage
        var from=null;try{from=sessionStorage.getItem("hz-from");sessionStorage.removeItem("hz-from");}catch(e){}
        var fi=ERAS.findIndex(function(e){return e.key===from});
        if(fi>=0&&fi!==cur){
            off=offOf(fi);anim={from:off,to:offOf(cur),t0:performance.now(),dur:reduce?300:1600};
            tcRows[0].textContent=stamp(ERAS[cur].year);tcRows[1].textContent=stamp(ERAS[cur].year);tcRows[2].textContent=stamp(ERAS[fi].year);
            tc.classList.add("show");fx.classList.add("show");
            fxState={mode:"arrive",t0:performance.now()};
            if(!SON_FICHIER)hyperExit(0); // peut rester muet : le navigateur bloque parfois le son sans clic
        }

        function go(k){
            if(leaving||k<0||k>=ERAS.length||k===cur)return;
            leaving=true;
            if(document.exitPointerLock&&document.pointerLockElement)document.exitPointerLock();
            crans.forEach(function(c,j){c.classList.toggle("on",j===k)});
            box.dataset.era=ERAS[k].key;legend.textContent="Destination : "+ERAS[k].year;
            anim={from:off,to:offOf(k),t0:performance.now(),dur:GO_MS};
            tcRows[0].textContent=stamp(ERAS[k].year);tcRows[1].textContent=stamp(ERAS[cur].year);
            tcRows[2].textContent=fi>=0?stamp(ERAS[fi].year):"-- -- ---- --:--";
            tc.classList.add("show");fx.classList.add("show");
            fxState={mode:"go",t0:performance.now(),target:k};
            if(SON_FICHIER)playFile();
            else if(!reduce){whine(GO_MS/1000*.6);hyperJump(GO_MS/1000*.55);}
        }
        function frame(now){
            if(anim){
                var p=Math.min(1,(now-anim.t0)/anim.dur);
                off=anim.from+(anim.to-anim.from)*ease(p);
                if(p===1)anim=null;
            }
            if(drawFx(now)==="done"){
                var k=fxState.target;fxState=null;
                try{sessionStorage.setItem("hz-from",ERAS[cur].key);}catch(e){}
                location.href=ERAS[k].file;
            }
            var d=Date.now()+off,local=d-new Date(d).getTimezoneOffset()*60000;
            hourEl.setAttribute("transform","rotate("+((local/43200000%1)*360)+" 200 200)");
            minEl.setAttribute("transform","rotate("+((local/3600000%1)*360)+" 200 200)");
            secEl.setAttribute("transform","rotate("+((local/60000%1)*360)+" 200 200)");
            indexEl.setAttribute("transform","rotate("+(off/HOURS*ANG)+" 200 200)");
            secEl.style.opacity=anim?0:1;
            scan.setAttribute("transform","rotate("+(now/40%360)+" 200 200)");
            yearEl.textContent=2026+Math.round(off/HOURS*20);
            requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);

        // touches 1 · 2 · 3 (marchent même pendant la visite, souris capturée)
        addEventListener("keydown",function(e){
            if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
            var map={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2};
            if(e.code in map)go(map[e.code]);
        });
        // retour arrière du navigateur : on remet tout à zéro
        addEventListener("pageshow",function(e){if(e.persisted){leaving=false;fxState=null;fx.classList.remove("show");tc.classList.remove("show");shake(0);
            crans.forEach(function(c,j){c.classList.toggle("on",j===cur)});
            box.dataset.era=ERAS[cur].key;legend.textContent=ERAS[cur].name;off=offOf(cur);anim=null;}});
    }
})();