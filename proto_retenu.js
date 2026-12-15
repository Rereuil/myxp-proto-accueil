/* myXP · protos atelier 2 · moteur commun aux trois versions (window.PISTE = 'partie' | 'carte' | 'fusion') */
(function(){
const IMG='img/', AS='../../prototype/assets/';
const sp=n=>`${IMG}sport_${n}.jpg`, u=n=>`${IMG}${n}.jpg`;
const bg=url=>`background-image:url('${url}')`;

/* ---------- données d'exemple (Biarritz, Anglet, Bayonne · semaine du 10/12/2026) ---------- */
const ME={name:'Cindy Soares',first:'Cindy',img:u('u19'),ville:'Biarritz'};
const P=[ // parties : ce qu'un sportif propose à l'avance
 {id:'p1',type:'partie',msg:"Il nous manque un quatrième pour un match en double.",sport:'Padel',img:'padel',when:'now',jour:"Aujourd'hui",h:'18h30',lieu:'Terrains de padel',ville:'Anglet',km:'2,4 km',tot:4,inn:['u03','u08','u06'],niv:'Intermédiaire',org:{n:'Peio E.',i:'u03',p:23},lat:43.4905,lon:-1.5235},
 {id:'p2',type:'partie',msg:"Session d’une heure au coucher du soleil, on se retrouve en bas de l’escalier.",sport:'Surf',img:'surfing',when:'now',jour:"Aujourd'hui",h:'17h',lieu:'Côte des Basques',ville:'Biarritz',km:'1,1 km',tot:5,inn:['u01','u11','u10'],niv:'Tous niveaux',org:{n:'Ane B.',i:'u01',p:41},lat:43.4800,lon:-1.5652},
 {id:'p3',type:'partie',msg:"10 km autour du lac, allure tranquille, on attend tout le monde.",sport:'Running',img:'running',when:'week',jour:'Sam. 12 déc.',h:'9h',lieu:'Lac Marion',ville:'Biarritz',km:'1,8 km',tot:8,inn:['u09','u07','u16','u13','u06'],niv:'10 km, allure tranquille',org:{n:'Maïa D.',i:'u16',p:12},lat:43.4697,lon:-1.5478},
 {id:'p4',type:'partie',msg:"On cherche deux joueurs pour faire un 2 contre 2.",sport:'Beach-volley',img:'beach-volleyball',when:'week',jour:'Sam. 12 déc.',h:'15h',lieu:'Grande Plage',ville:'Biarritz',km:'0,6 km',tot:4,inn:['u08','u10'],niv:'Intermédiaire',org:{n:'Hugo M.',i:'u08',p:17},lat:43.4848,lon:-1.5588},
 {id:'p5',type:'partie',msg:"Partie à main nue au fronton, je montre les règles aux débutants.",sport:'Pelote basque',img:'basque-pelota',when:'week',jour:'Dim. 13 déc.',h:'11h',lieu:'Fronton Plaza Berri',ville:'Biarritz',km:'0,9 km',tot:4,inn:['u11','u03','u07'],niv:'Débutant bienvenu',org:{n:'Ximun L.',i:'u11',p:30},lat:43.4812,lon:-1.5545}
];
const E=[ // events : officiels (mairie, club, myXP)
 {id:'e1',type:'event',titre:"Yoga face à l'océan",sport:'Yoga',img:'yoga',when:'week',jour:'Dim. 13 déc.',h:'10h',lieu:'Plage de la Milady',ville:'Biarritz',par:'Ville de Biarritz',lg:IMG+'org_biarritz.svg',ins:18,max:30,lat:43.4642,lon:-1.5742,amis:['u01','u06']},
 {id:'e2',titre:'Footing de Noël, 8 km',type:'event',sport:'Running',img:'trail-running',when:'week',jour:'Sam. 12 déc.',h:'10h',lieu:"Plage de la Chambre d'Amour",ville:'Anglet',par:'myXP',lg:IMG+'org_myxp.png',ins:42,max:100,lat:43.4983,lon:-1.5397,amis:['u16']}
];
const L=[ // lieux recensés (équipements de la ville)
 {id:'l1',type:'lieu',nom:'Côte des Basques',k:'Spot de surf',ville:'Biarritz',lat:43.4728,lon:-1.5688,parties:2,joueurs:14,ico:'wave',img:sp('surfing'),who:['u01','u11','u10']},
 {id:'l2',type:'lieu',nom:'Lac Marion',k:'Boucle de course, 2 km',ville:'Biarritz',lat:43.4688,lon:-1.5462,parties:1,joueurs:9,ico:'run',img:sp('running'),who:['u09','u16','u07']},
 {id:'l3',type:'lieu',nom:'Fronton Plaza Berri',k:'Fronton couvert',ville:'Biarritz',lat:43.4822,lon:-1.5530,parties:1,joueurs:6,ico:'ball',img:sp('basque-pelota'),who:['u11','u03']},
 {id:'l4',type:'lieu',nom:'Terrains de padel',k:'4 terrains',ville:'Anglet',lat:43.4915,lon:-1.5218,parties:1,joueurs:11,ico:'ball',img:IMG+'lieu_padel.jpg',who:['u03','u08','u06']}
];
const D=[ // sportifs Dispo
 {id:'d1',type:'dispo',n:'Hugo M.',i:'u08',s:'Padel, beach-volley',km:'0,8 km',lat:43.4835,lon:-1.5512,p:17,age:29,v:'Biarritz',ab:48},
 {id:'d2',type:'dispo',n:'Maïa D.',i:'u16',s:'Running',km:'1,2 km',lat:43.4752,lon:-1.5602,p:12,age:26,v:'Biarritz',ab:112},
 {id:'d3',type:'dispo',n:'Ximun L.',i:'u11',s:'Pelote basque',km:'1,5 km',lat:43.4870,lon:-1.5470,p:30,age:34,v:'Anglet',ab:23},
 {id:'d4',type:'dispo',n:'Ane B.',i:'u01',s:'Surf, yoga',km:'2,0 km',lat:43.4730,lon:-1.5640,p:41,age:31,v:'Bidart',ab:67}
];
const NAMES={u03:'Peio E.',u08:'Hugo M.',u06:'Inès R.',u01:'Ane B.',u11:'Ximun L.',u10:'Théo C.',u09:'Lucie P.',u07:'Malo G.',u16:'Maïa D.',u13:'Jon A.'};
const PCOUNT={u03:23,u08:17,u06:8,u01:41,u11:30,u10:5,u09:19,u07:3,u16:12,u13:26};
const FOL=['u08','u06','u01','u16']; // mes abonnements
const SPORTS=[['Tous',null],['Padel','padel'],['Surf','surfing'],['Running','running'],['Beach-volley','beach-volleyball'],['Pelote basque','basque-pelota'],['Yoga','yoga']];
const CL=[ // clubs de démonstration (logos et photos du proto Explore de novembre, voir img/SOURCES.md)
 {id:'c1',type:'club',nom:'Padel Club Anglet',sport:'Padel',ville:'Anglet',cert:1,lg:IMG+'club_padel.svg',img:IMG+'club_padel.jpg',lat:43.4893,lon:-1.5282},
 {id:'c2',type:'club',nom:'Tennis Club Biarritz',sport:'Tennis',ville:'Biarritz',cert:1,lg:IMG+'club_tennis.svg',img:IMG+'club_tennis.jpg',lat:43.4772,lon:-1.5468},
 {id:'c3',type:'club',nom:'Dojo Côte Basque',sport:'Judo',ville:'Biarritz',cert:1,lg:IMG+'club_judo.svg',img:IMG+'club_judo.jpg',lat:43.4672,lon:-1.5575},
 {id:'c4',type:'club',nom:'Académie BJJ Anglet',sport:'Jiu-jitsu brésilien',ville:'Anglet',cert:0,lg:IMG+'club_bjj.svg',img:IMG+'club_bjj.jpg',lat:43.4958,lon:-1.5158}
];
const ALL=[...P,...E,...L,...D,...CL];
const byId=id=>ALL.find(x=>x.id===id);

/* ---------- icônes ---------- */
const I={
 bell:'<svg viewBox="0 0 24 24"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>',
 search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
 back:'<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
 cal:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
 pin:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
 lvl:'<svg viewBox="0 0 24 24"><path d="M5 20v-5M12 20V9M19 20V4"/></svg>',
 ppl:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/></svg>',
 chk:'<svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></svg>',
 map:'<svg viewBox="0 0 24 24"><path d="M9 4 3 6.5v13.5L9 17.5l6 2.5 6-2.5V4L15 6.5z"/><path d="M9 4v13.5M15 6.5V20"/></svg>',
 list:'<svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
 loc:'<svg viewBox="0 0 24 24"><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="6"/></svg>',
 gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
 plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
 bubble:'<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/></svg>',
 spark:'<svg viewBox="0 0 24 24" fill="none"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1"/></svg>',
 wave:'<svg viewBox="0 0 24 24"><path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M7 11c0-4 3-7 7-7"/></svg>',
 run:'<svg viewBox="0 0 24 24"><circle cx="14" cy="4.5" r="2"/><path d="M8 21l3-6 3 2v4M6 12l3-4 4 1 2 4 3 1"/></svg>',
 ball:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M5 7c4 2 10 2 14 0M5 17c4-2 10-2 14 0"/></svg>',
 bellAlt:'<svg viewBox="0 0 24 24"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/></svg>'
};
const chev='<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';

/* ---------- barre d'onglets : icônes reprises des SVG de l'app ---------- */
const TB=AS+'tabbar/';
const ico={
 knotOff:`style="background-image:url('${TB}social.svg');background-position:-62.25px -15px"`,
 knotOn:`style="background-image:url('${TB}explore.svg');background-position:-59.25px -15px"`,
 xOff:`style="background-image:url('${TB}explore.svg');background-position:-157.2px -15px"`,
 xOn:`style="background-image:url('${TB}profil.svg');background-position:-123px -15px"`,
 sparkOff:`style="background-image:url('${TB}explore.svg');background-position:-206.25px -15px"`,
 sparkOn:`style="background-image:url('${TB}social.svg');background-position:-209.25px -15px"`
};
let PISTE=window.PISTE||'partie';
const HOME_LABEL='Explore';
const TABS=[['home',HOME_LABEL,'knot'],['profil','Profil','x'],['social','Social','spark'],['messages','Messagerie','bubble']];

/* ---------- état ---------- */
const S={tab:'home',horizon:'now',sport:'Tous',stack:[],asked:{},dispo:true,mapF:{partie:true,event:true,lieu:true,dispo:true},fusionMap:false,alert:false,req:'pending'};

/* ---------- rendu ---------- */
const root=document.querySelector('.phone');
root.innerHTML=`<div class="notch"></div><div id="views"></div><nav class="tb" id="tb"></nav><div class="scrim" id="scrim"></div><div class="sheet" id="sheet"></div><div class="toast" id="toast"></div>`;
const $=s=>root.querySelector(s);

function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2200)}
function cascade(scope){const els=[...scope.querySelectorAll('.cz')];els.forEach((e,i)=>setTimeout(()=>e.classList.add('in'),60+i*55))}

function tabbar(){
 const icn={knot:'explore',x:'profile',spark:'social',bubble:'message'};
 $('#tb').innerHTML=TABS.map(([k,lb,ic])=>{const on=S.tab===k;
  const badge=(k==='messages'&&S.req==='pending')?'<span class="bdg"></span>':'';
  return `<button class="tab ${on?'on':''}" data-tab="${k}"><span class="ti"><img src="${IMG}tab_${icn[ic]}${on?'_active':''}.svg" alt="">${badge}</span><span class="lb">${lb}</span></button>`}).join('');
}
const statusbar=(lt)=>`<div class="sb ${lt?'lt':''}"><span>9:41</span><i>●●●● ᯤ ▮</i></div>`;
const segH=()=>`<div class="seg ${S.horizon==='week'?'r':''}" role="tablist"><span class="knob"></span><button data-h="now" class="${S.horizon==='now'?'on':''}">En ce moment</button><button data-h="week" class="${S.horizon==='week'?'on':''}">Cette semaine</button></div>`;
const chipsSport=(inHead)=>`<div class="chips">${SPORTS.map(([n,img])=>`<button class="chip ${img?'':'nb'} ${S.sport===n?'on':''}" data-sport="${n}">${img?`<img src="${sp(img)}" alt="">`:''}${n}</button>`).join('')}</div>`;
const bellBtn=()=>`<div class="capsule"><button class="cb" aria-label="Notifications">${I.bell}<span class="dot"></span></button></div>`;


const DOW={Sam:'Sam.',Dim:'Dim.'};
const dateTile=x=>{const now=x.when==='now';const d=now?'Auj.':x.jour.split(' ')[0];const n=now?'10':x.jour.split(' ')[1];return `<span class="dtile"><small>${d.replace('.','')}</small><b>${n}</b><small>déc.</small></span>`};
const offi=x=>`<span class="offi">${I.chk}${x.par}</span>`;
function miniMap(l,w,h){const W=6*TS,H=5*TS;const px=lx(l.lon)-8118*TS,py=ly(l.lat)-5988*TS;return `<span class="mmap" style="width:${w}px;height:${h}px;background-image:url('${IMG}carte_biarritz.jpg');background-size:${W}px ${H}px;background-position:${-(px-w/2)}px ${-(py-h/2)}px"><i></i></span>`}
const avs=(arr,n=4)=>`<span class="avs">${arr.slice(0,n).map(i=>`<i style="${bg(u(i))}"></i>`).join('')}</span>`;

const amisOf=x=>x.type==='event'?(x.amis||[]):x.inn.filter(i=>FOL.includes(i)&&i!==x.org.i);
function amisTxt(x){const a=amisOf(x);if(!a.length)return '';const n=a.map(i=>NAMES[i]);const t=n.length===1?`${n[0]} y va`:`${n[0]} et ${n[1]} y vont`;return `<div class="amis">${avs(a,2)}<span><b>${t}</b>${x.type==='event'?` · ${x.ins} inscrits`:''}</span></div>`}
const orgTxt=p=>`<div class="org"><i style="${bg(u(p.org.i))}"></i><span>Proposée par <b>${p.org.n}</b> · ${p.org.p} abonnés</span></div>`;
function partieCard(p,cls=''){
 const free=p.tot-p.inn.length;const asked=S.asked[p.id];
 const st=p.inn.map(i=>`<i style="${bg(u(i))}"></i>`).join('')+Array.from({length:Math.min(free,2)},()=>'<i class="free"></i>').join('');
 return `<article class="pc cz ${cls}" data-open="${p.id}"><div class="ph" style="${bg(sp(p.img))}"></div><div class="bd">
  <div class="tag"><b>Partie entre sportifs</b> · ${p.sport} · ${p.km}</div>
  <div class="n">${free===1?'Il manque 1 joueur':`Il manque ${free} joueurs`}</div>
  <div class="m">${p.jour} · ${p.h} · ${p.lieu}, ${p.ville} · ${p.niv}</div>
  ${orgTxt(p)}${amisTxt(p)}
  <div class="ft"><div class="stack">${st}</div><span class="ftx">${p.inn.length}/${p.tot}</span>
  <button class="btn ${asked?'c':'k'}" data-ask="${p.id}">${asked?'Demande envoyée':'Rejoindre'}</button></div></div></article>`;
}
function eventCard(e){const asked=S.asked[e.id];return `<article class="ec2 cz" data-open="${e.id}"><div class="ph" style="${bg(sp(e.img))}"></div><div class="bd">
 <div class="top">${dateTile(e)}<div class="tx"><div class="tag">Event officiel</div><div class="n">${e.titre}</div><div class="m">${e.h} · ${e.lieu}, ${e.ville}</div></div></div>
 <div class="org2">${offi(e)}<span>organise · gratuit</span></div>${amisTxt(e)}
 <div class="ft"><span class="ins">${e.ins}/${e.max} inscrits</span><button class="btn ${asked?'c':'k'}" data-ask="${e.id}">${asked?'Inscrit':"S'inscrire"}</button></div></div></article>`}
function dispoRow(){return `<div class="dispo">${D.map(d=>`<div class="dp cz" data-open="${d.id}"><i style="${bg(u(d.i))}"></i><b>${d.n}</b><span>${d.s.split(',')[0]} · ${d.km}</span></div>`).join('')}</div>`}
function noneBlock(){return `<div class="none cz"><h4>Lance ta partie</h4><p>Les sportifs autour de toi sont prévenus.</p>
 <div class="row"><button class="btn c" data-act="propose">Proposer une partie</button><button class="btn o" data-act="alert">${S.alert?'Alerte activée':'M’alerter'}</button></div></div>`}
const fSport=x=>S.sport==='Tous'||x.sport===S.sport;

/* ===== Accueil 1 · Trouver une partie ===== */
function dayBlocks(withEvents,rowMode){
 const items=[...P,...(withEvents?E:[])].filter(fSport);
 const days=[["Aujourd'hui",x=>x.when==='now'],['Samedi 12 décembre',x=>x.jour.startsWith('Sam')],['Dimanche 13 décembre',x=>x.jour.startsWith('Dim')]];
 return days.map(([lb,f])=>{const its=items.filter(f).sort((a,b)=>parseInt(a.h)-parseInt(b.h));if(!its.length)return '';
  return `<div class="day">${lb}</div>`+its.map(x=>rowMode?(x.type==='event'?evRow(x):ptRow(x)):(x.type==='event'?eventCard(x):partieCard(x))).join('')}).join('');
}
function homePartie(){
 let body=`<div class="sec"><h3>Les parties</h3><span>${P.filter(fSport).length} près de toi</span></div>`+dayBlocks(true,false);
 body+=`<div class="sec"><h3>Dispo autour de toi</h3><span>${D.length} sportifs</span></div>`+dispoRow()+noneBlock();
 return `<section class="view pad-b" data-v="home"><header class="hd">${statusbar()}<div class="hdtop"><div class="hdl"><div class="greet">Bonjour ${ME.first}</div><h1 class="ttl">Trouve<br><span>avec qui jouer</span></h1></div>${bellBtn()}</div>
  <div class="fld" data-act="search"><span>Un nom, un club...</span><span class="go">${I.search}</span></div></header>${chipsSport()}<div id="hb">${body}</div></section>`;
}

/* ===== Accueil 3 · Fusion ===== */
function homeFusion(){
 if(S.fusionMap) return mapView({top:'fusion'});
 const now=P.filter(p=>p.when==='now'&&fSport(p));
 let body=`<div class="sec"><h3>Il manque quelqu'un</h3><span>${now.length} aujourd'hui</span></div><div class="hcar">${now.map(p=>partieCard(p)).join('')}</div>`;
 body+=`<div class="sec"><h3>Dispo autour de toi</h3><span>${D.length}</span></div>`+dispoRow();
 const wkP=P.filter(p=>p.when==='week'&&fSport(p)).sort((a,b)=>(a.jour>b.jour?-1:1)),wkE=E.filter(fSport);
 if(wkP.length)body+=`<div class="sec"><h3>Les parties de la semaine</h3><span>${wkP.length}</span></div>`+wkP.map(ptRow).join('');
 if(wkE.length)body+=`<div class="sec"><h3>Les events officiels</h3><span>${wkE.length}</span></div>`+wkE.map(evRow).join('');
 body+=`<div class="sec"><h3>Où jouer à côté</h3><span>${L.length}</span></div><div class="lhz">${L.map(lieuRow).join('')}</div>`+noneBlock();
 return `<section class="view pad-b" data-v="home"><header class="hd">${statusbar()}<div class="hdtop"><div class="hdl"><div class="greet">Bonjour ${ME.first}</div><h1 class="ttl">Explore<br><span>autour de toi</span></h1></div>${bellBtn()}</div>
  <div class="fld" data-act="search"><span>Un nom, un club...</span><span class="go">${I.search}</span></div></header>${chipsSport()}<div id="hb">${body}</div><div style="height:60px"></div></section>`;
}
const ptRow=p=>`<div class="lr pt cz" data-open="${p.id}"><i style="${bg(sp(p.img))}"></i><div class="tx"><div class="tag"><b>Partie</b> · ${p.sport}</div><b>${p.lieu} · ${p.h}</b><span>Proposée par ${p.org.n}${amisOf(p).length?` · <em>${NAMES[amisOf(p)[0]]} y va</em>`:''}</span><span class="who">${avs(p.inn)}${p.inn.length}/${p.tot}</span></div><span class="miss">Il manque ${p.tot-p.inn.length}</span></div>`;
const evRow=e=>`<div class="lr ev cz" data-open="${e.id}">${dateTile(e)}<div class="tx"><div class="tag">Event officiel</div><b>${e.titre}</b><span>${e.h} · ${e.lieu}</span><span class="o2">${offi(e)}${(e.amis||[]).length?`<em>${NAMES[e.amis[0]]} y va</em>`:''}</span></div><span class="insr">${e.ins}/${e.max}<small>inscrits</small></span></div>`;
const lieuRow=l=>`<article class="lc cz" data-open="${l.id}"><div class="vis"><span class="ph" style="${bg(l.img)}"></span>${miniMap(l,118,150)}</div><div class="bd"><div class="tag">${l.k} · ${l.ville}</div><b>${l.nom}</b><div class="ft">${avs(l.who,3)}<span>${l.joueurs} sportifs y jouent · ${l.parties} partie${l.parties>1?'s':''} cette semaine</span></div></div></article>`;
/* ===== Carte (accueil 2, et vue carte de la fusion) ===== */
const Z=14,TS=256;
const lx=lon=>(lon+180)/360*TS*2**Z;
const ly=lat=>{const r=lat*Math.PI/180;return (1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*TS*2**Z};
const C={lat:43.4795,lon:-1.5585};
function visibleMapItems(){
 const k=S.mapT||'tout',ok=t=>k==='tout'||k===t;return [...P.filter(p=>ok('partie')&&fSport(p)),...E.filter(e=>ok('event')&&fSport(e)),...CL.filter(()=>ok('club')),...L.filter(()=>ok('lieu')),...D.filter(()=>ok('dispo'))];
}
function mapView(o){
 const cx=lx(C.lon),cy=ly(C.lat);
 const isF=o.top==='fusion';
 const top=`<div class="mtop">${statusbar()}<div class="msearch" data-act="search">${I.search}<span>Un nom, un club...</span>${isF?'':`<button class="mbell" aria-label="Notifications" onclick="event.stopPropagation()">${I.bell}<span class="dot"></span></button>`}</div>${mapChips()}</div>`;
 return `<section class="view" data-v="home" style="overflow:hidden">
  <div class="map" id="map" data-cx="${cx}" data-cy="${cy}"><div class="tiles" id="tiles"></div><span class="osm">© Esri, OpenStreetMap</span></div>
  ${top}
  <button class="locb" aria-label="Me recentrer">${I.loc}</button>
  ${o.top==='carte'?`<div class="mlist ${S.mlist?'on':''}" id="dwin"></div>`:`<div class="fcar" id="dwin"></div>`}
  ${isF?`<button class="flip mflip" data-act="flip">${I.list}Liste</button>`:''}
 </section>`;
}
function mapChips(){const k=S.mapT||'tout';return `<div class="chips">${[['tout','Tout'],['partie','Parties'],['event','Events'],['club','Clubs'],['lieu','Lieux'],['dispo','Sportifs Dispo']].map(([v,l])=>`<button class="chip ${k===v?'on':''}" data-mf="${v}">${l}</button>`).join('')}</div>`}
function drawMap(){
 const m=$('#map');if(!m)return;const t=$('#tiles');
 const cx=+m.dataset.cx,cy=+m.dataset.cy;const W=390,H=844;
 const ox=cx-W/2,oy=cy-H/2+70; // origine monde du coin haut gauche
 let h=`<img alt="" draggable="false" src="${IMG}carte_biarritz.jpg" style="left:${8118*TS-ox}px;top:${5988*TS-oy}px;width:${6*TS}px;height:${5*TS}px">`;
 const items=visibleMapItems();
 const busy=new Set(items.filter(x=>x.type==='partie'||x.type==='event').map(x=>x.lieu));
 h+=items.filter(it=>!(it.type==='lieu'&&busy.has(it.nom))).map(it=>{const px=lx(it.lon)-ox,py=ly(it.lat)-oy;let cls='',av='',tm='';
  if(it.type==='partie'){av=bg(sp(it.img));tm=it.when==='now'?"Auj. "+it.h:it.jour.split(' ')[0]+' '+it.h}
  if(it.type==='event'){cls='ev';av=bg(sp(it.img));tm=it.jour.split(' ')[0]+' '+it.h}
  if(it.type==='dispo'){cls='dsp';av=bg(u(it.i))}
  if(it.type==='lieu'){cls='li';tm=it.nom}
  if(it.type==='club'){cls='cl';av=bg(it.lg)}
  return `<div class="pin ${cls}" data-pin="${it.id}" style="left:${px}px;top:${py}px"><div class="av" style="${av}">${it.type==='lieu'?I[it.ico]:''}${it.type==='event'?'<i class="ck"></i>':''}</div>${tm?`<span class="tm">${tm}</span>`:''}</div>`}).join('');
 if(PISTE==='carte'&&S.gsel){const x=byId(S.gsel);if(x)h+=`<div class="pcd" style="left:${lx(x.lon)-ox}px;top:${ly(x.lat)-oy}px">${pCard(x)}</div>`}
 h+=`<div class="pin me" style="left:${lx(-1.5585)-ox}px;top:${ly(43.4805)-oy}px"><div class="av"></div></div>`;
 t.innerHTML=h;t.style.transform=`translate(${S.pan?S.pan[0]:0}px,${S.pan?S.pan[1]:0}px)`;
 drawerList();
 // déplacer la carte au doigt
 let d=null;m.onpointerdown=e=>{if(e.target.closest('.pin,.pcd'))return;d=[e.clientX,e.clientY,...(S.pan||[0,0])];m.setPointerCapture(e.pointerId)};
 m.onpointermove=e=>{if(!d)return;S.pan=[d[2]+e.clientX-d[0],d[3]+e.clientY-d[1]];t.style.transform=`translate(${S.pan[0]}px,${S.pan[1]}px)`};
 m.onpointerup=e=>{if(d&&PISTE==='carte'&&S.gsel&&Math.hypot(e.clientX-d[0],e.clientY-d[1])<6)gsel('');d=null};
}
function gRow(x){
 if(x.type==='club')return `<button class="grow" data-gsel="${x.id}"><i class="gim cl" style="${bg(x.lg)}"></i><span class="gtx"><b>${x.nom}</b><span>${x.sport} · ${x.ville}</span></span><span class="gwh"><b>${kmOf(x).replace(' km','')}</b><small>km</small></span></button>`;
 const when=x.type==='partie'?[x.h,x.when==='now'?'Auj.':x.jour.split(' ')[0]]:x.type==='event'?[x.h,x.jour.split(' ').slice(0,2).join(' ')]:x.type==='dispo'?['Dispo',x.km]:[x.parties,'parties'];
 const im=x.type==='dispo'?`<i class="gim r" style="${bg(u(x.i))}"></i>`:x.type==='lieu'?`<i class="gim" style="${bg(x.img)}"></i>`:`<i class="gim" style="${bg(sp(x.img))}">${x.type==='partie'?`<span class="oa" style="${bg(u(x.org.i))}"></span>`:''}</i>`;
 const t=x.type==='partie'?[x.sport,`${x.lieu} · ${x.tot-x.inn.length===1?'1 place libre':(x.tot-x.inn.length)+' places libres'}`]:x.type==='event'?[x.titre,`${x.par} · officiel`]:x.type==='lieu'?[x.nom,`${x.k} · ${x.joueurs} sportifs y jouent`]:[x.n,`${x.age} ans · ${x.s}`];
 return `<button class="grow" data-gsel="${x.id}">${im}<span class="gtx"><b>${t[0]}</b><span>${t[1]}</span></span><span class="gwh"><b>${when[0]}</b><small>${when[1]}</small></span></button>`}
function gDetail(x){
 const km=x.type==='dispo'?x.km:kmOf(x);
 if(x.type==='club')return `<div class="gdet"><button class="gback" data-gsel="">${I.back}Tout autour</button><div class="gph" style="${bg(x.img)}"></div><div class="gclh"><i style="${bg(x.lg)}"></i><div><small class="gk">Club · ${x.sport}</small><h2>${x.nom}</h2></div></div><p>${x.ville} · ${km}</p><div class="gbt"><button class="nbtn k wide">Voir le club</button><button class="nbtn o">Suivre</button></div></div>`;
 if(x.type==='dispo')return `<div class="gdet"><button class="gback" data-gsel="">${I.back}Tout autour</button>
  <div class="gxp"><span class="ph" style="${bg(u(x.i))}"></span><div><img src="${IMG}tab_profile_active.svg" alt=""><b>${x.n}</b><span>${x.age} ans · ${x.v} · France</span><em>${x.ab} abonnés</em></div></div>
  <p class="gk"><i class="gdot"></i>Dispo maintenant · ${km} · ${x.s}</p>
  <div class="gbt"><button class="nbtn k" data-contact="${x.id}">Contacter</button><button class="nbtn o" data-follow="${x.id}">Suivre</button></div></div>`;
 const T=x.type==='partie'?{k:`Partie · proposée par ${x.org.n}`,n:x.sport,s:`${x.lieu} · ${km} · ${x.when==='now'?'Aujourd’hui':x.jour} · ${x.h}`,im:sp(x.img),b:'Rejoindre',a:amisOf(x)}
  :x.type==='event'?{k:`Event officiel · ${x.par}`,n:x.titre,s:`${x.lieu} · ${km} · ${x.jour} · ${x.h}`,im:sp(x.img),b:'S’inscrire',a:x.amis||[]}
  :{k:`${x.k} · accès libre`,n:x.nom,s:`${km} · ${x.parties} parties cette semaine`,im:x.img,b:'Proposer une partie ici',a:x.who||[]};
 return `<div class="gdet"><button class="gback" data-gsel="">${I.back}Tout autour</button><div class="gph" style="${bg(T.im)}"></div>
  <small class="gk">${T.k}</small><h2>${T.n}</h2><p>${T.s}</p>
  ${T.a.length?`<div class="gam">${avs(T.a,3)}<span>${x.type==='lieu'?x.joueurs+' sportifs y jouent':NAMES[T.a[0]]+', que tu suis, y va'}</span></div>`:''}
  <div class="gbt"><button class="nbtn k wide" data-open="${x.id}">${T.b}</button></div></div>`}
function pCard(x){const km=x.type==='dispo'?x.km:kmOf(x);const X=`<button class="pcx" data-gsel="" aria-label="Fermer">×</button>`;
 const foot=(a,txt,btn)=>`<div class="pcf">${a.length?wStack(a,3):''}<span>${txt}</span>${btn}</div>`;
 if(x.type==='partie'){const a=amisOf(x),fr=x.tot-x.inn.length;return `<div class="pcp" style="${bg(sp(x.img))}" data-open="${x.id}">${X}<span class="pcg">${fr} place${fr>1?'s':''} libre${fr>1?'s':''}</span></div>
  <div class="pcb"><div class="pco"><i style="${bg(u(x.org.i))}"></i><span><b>${x.org.n}</b> propose une partie de ${x.sport.toLowerCase()}</span></div><h3>${x.msg||x.sport}</h3><p>${x.when==='now'?'Auj.':x.jour.split(' ')[0]} ${x.h} · ${x.lieu} · ${km}</p>
  ${foot(a.length?a:x.inn.slice(0,3),a.length?`<b>${a.map(i=>NAMES[i].split(' ')[0]).slice(0,2).join(' et ')}</b> y ${a.length>1?'vont':'va'}`:`${x.inn.length} inscrits`,`<button class="pcbt" data-ask="${x.id}">${S.asked[x.id]?'Demande envoyée':'Rejoindre'}</button>`)}</div>`}
 if(x.type==='event'){const a=x.amis||[];return `<div class="pcp" style="${bg(sp(x.img))}" data-open="${x.id}">${X}<span class="pcg">${x.jour} · ${x.h}</span></div>
  <div class="pcb"><div class="pco"><i class="sq" style="${bg(x.lg)}"></i><span><b>${x.par}</b> · event officiel</span></div><h3>${x.titre}</h3><p>${x.lieu} · ${km} · gratuit</p>
  ${foot(a,a.length?`<b>${NAMES[a[0]].split(' ')[0]}</b> y va`:`${x.ins} inscrits`,`<button class="pcbt" data-ask="${x.id}">${S.asked[x.id]?'Inscrit':'S’inscrire'}</button>`)}</div>`}
 if(x.type==='club')return `<div class="pcp" style="${bg(x.img)}">${X}<i class="pcl" style="${bg(x.lg)}"></i></div>
  <div class="pcb pad"><h3>${x.nom}</h3><p>${x.sport} · ${x.ville} · ${km}</p><div class="pcf"><button class="pcbt" onclick="this.textContent=this.textContent==='Suivre'?'Suivi·e':'Suivre'">Suivre</button><button class="pcbt o" data-open="${x.id}">Voir le club</button></div></div>`;
 if(x.type==='lieu')return `<div class="pcp" style="${bg(x.img)}">${X}<span class="pcg">${x.k.split(',')[0]}</span></div>
  <div class="pcb"><h3>${x.nom}</h3><p>${x.k} · ${km} · accès libre</p>${foot(x.who||[],`${x.joueurs} sportifs y jouent`,`<button class="pcbt" data-act="propose">Proposer une partie</button>`)}</div>`;
 return `<div class="pcp tall" style="${bg(u(x.i))}">${X}<span class="pcg"><i class="pcdot"></i>Dispo · ${km}</span></div>
  <div class="pcb"><h3>${x.n}</h3><p>${x.age} ans · ${x.s} · ${x.ab} abonnés</p><div class="pcf"><button class="pcbt" data-contact="${x.id}">Contacter</button><button class="pcbt o" data-follow="${x.id}">Suivre</button></div></div>`}
function gStep(d){const gs=$('#gs');if(!gs)return;if(S.gsel&&d<0){gsel('');return}const st=['peek','mid'];let i=gs.classList.contains('mid')?1:0;i=Math.max(0,Math.min(1,i+d));gs.classList.toggle('mid',st[i]==='mid');const h=gs.querySelector('.ghd span');if(h)h.textContent=st[i]==='mid'?'à moins de 3 km':'Tire pour voir la liste'}
function gWire(){const gs=$('#gs');if(!gs||gs.dataset.w)return;gs.dataset.w=1;let y0=null;
 gs.addEventListener('pointerdown',e=>{if(e.target.closest('.grab,.ghd'))y0=e.clientY});
 gs.addEventListener('pointerup',e=>{if(y0===null)return;const dy=e.clientY-y0;y0=null;if(Math.abs(dy)<8){if(!S.gsel)gStep(gs.classList.contains('mid')?-1:1)}else gStep(dy<0?1:-1)})}
function gsel(id){S.gsel=id||null;if(PISTE==='carte'){S.mlist=false;const ml=$('.mlist');if(ml)ml.classList.remove('on');const b=$('.mlb');if(b)b.innerHTML=I.list+'Liste';const m=$('#map');if(m){if(!m.dataset.cx0){m.dataset.cx0=m.dataset.cx;m.dataset.cy0=m.dataset.cy}const x=id&&byId(id);if(x){m.dataset.cx=lx(x.lon);m.dataset.cy=ly(x.lat)-200;S.pan=null}drawMap();if(id){const pn=root.querySelector(`.pin[data-pin="${id}"]`);if(pn)pn.classList.add('sel')}}return}const gs=$('#gs');if(!gs)return;root.querySelectorAll('.pin.sel').forEach(p=>p.classList.remove('sel'));
 {const m=$('#map');if(m){if(!m.dataset.cx0){m.dataset.cx0=m.dataset.cx;m.dataset.cy0=m.dataset.cy}const x=id&&byId(id);if(x){m.dataset.cx=lx(x.lon);m.dataset.cy=ly(x.lat)+150}else{m.dataset.cx=m.dataset.cx0;m.dataset.cy=m.dataset.cy0}S.pan=null;drawMap()}}
 if(id){const pn=root.querySelector(`.pin[data-pin="${id}"]`);if(pn)pn.classList.add('sel')}
 gs.classList.toggle('open',!!id);drawerList()}
function drawerList(){
 const dw=$('#dwin');if(!dw)return;const it=visibleMapItems();
 if(PISTE==='carte'){
  const G=[['partie','Parties'],['event','Events officiels'],['club','Clubs'],['lieu','Lieux'],['dispo','Sportifs Dispo']];
  dw.innerHTML=`<div class="ghd"><b>${it.length} autour de toi</b><span>à moins de 3 km</span></div>`+G.map(([k,l])=>{const g=it.filter(x=>x.type===k);return g.length?`<h4 class="ggr">${l}</h4>${g.map(gRow).join('')}`:''}).join('')||'<p class="gem">Rien ici pour l’instant.</p>';
  dw.scrollTop=0;return}
 const order=[...it.filter(x=>x.type==='partie'),...it.filter(x=>x.type==='event'),...it.filter(x=>x.type==='lieu'),...it.filter(x=>x.type==='dispo')];
 dw.scrollLeft=0;dw.innerHTML=order.map(miniCard).join('')||'<div class="fc empty">Rien ici pour l’instant. <b data-act="propose">Proposer une partie</b></div>';
}
const miniCard=x=>{
 if(x.type==='partie')return `<div class="fc" data-open="${x.id}"><i class="im" style="${bg(sp(x.img))}"><span class="oa" style="${bg(u(x.org.i))}"></span></i><div class="tx"><div class="k">Partie · ${x.sport}</div><b>${x.lieu}</b><span>${x.when==='now'?'Aujourd’hui':x.jour} · ${x.h}</span><div class="ft"><em class="need">${x.tot-x.inn.length===1?'1 place libre':(x.tot-x.inn.length)+' places libres'}</em>${amisOf(x).length?`<small>${avs(amisOf(x),1)}${NAMES[amisOf(x)[0]]} y va</small>`:''}</div></div></div>`;
 if(x.type==='event')return `<div class="fc" data-open="${x.id}"><i class="im" style="${bg(sp(x.img))}"></i><div class="tx"><div class="k">Event officiel · ${x.jour.split(' ').slice(0,2).join(' ')} déc.</div><b>${x.titre}</b><span>${x.h} · ${x.lieu}</span><div class="ft">${offi(x)}</div></div></div>`;
 if(x.type==='lieu')return `<div class="fc" data-open="${x.id}"><i class="im" style="${bg(x.img)}"></i><div class="tx"><div class="k">${x.k}</div><b>${x.nom}</b><span>${x.parties} partie${x.parties>1?'s':''} cette semaine</span><div class="ft">${avs(x.who,3)}<small>${x.joueurs} sportifs y jouent</small></div></div></div>`;
 return `<div class="fc fxp" data-open="${x.id}"><i class="im" style="${bg(u(x.i))}"></i><div class="tx"><span class="dsp"><i></i>Dispo · ${x.km}</span><b>${x.n}</b><span class="mt">${x.age} ans · ${x.v} · ${x.ab} abonnés</span><div class="xbt"><button class="xb w" data-contact="${x.id}">Contacter</button><button class="xb r" data-follow="${x.id}">Suivre</button></div></div></div>`;
};
function lieuCard(l){const ps=P.filter(p=>p.lieu===l.nom||l.nom.includes(p.lieu));
 return `<div class="lieu cz"><div class="lvis"><span class="ph" style="${bg(l.img)}"></span>${miniMap(l,140,170)}</div><div class="tag" style="margin-top:14px">${l.k} · ${l.ville}</div><h4>${l.nom}</h4><p>Accès libre · ${avs(l.who,3)} ${l.joueurs} sportifs y jouent</p>
 <div class="bx"><div><b>${l.parties}</b><span>partie${l.parties>1?'s':''} cette semaine</span></div><div><b>${l.joueurs}</b><span>sportifs y jouent</span></div></div>
 ${ps.map(p=>`<div class="lr" data-open="${p.id}" style="padding:12px 0 0"><i style="${bg(sp(p.img))};width:52px;height:52px"></i><div class="tx"><div class="tag">Partie · ${p.sport}</div><b>${p.jour} · ${p.h}</b><span>${p.inn.length}/${p.tot}</span></div>${chev}</div>`).join('')}
 <button class="btn c" data-act="propose" data-lieu="${l.nom}">Proposer une partie ici</button></div>`}
function dispoCard(d){return `<div class="lieu cz"><div style="display:flex;gap:14px;align-items:center"><span style="width:64px;height:64px;border-radius:50%;${bg(u(d.i))};background-size:cover;box-shadow:0 0 0 2px #1c1a17,0 0 0 4px var(--state-active);flex:0 0 auto"></span><div><div class="tag">Dispo · ${d.km}</div><h4 style="margin-top:4px">${d.n}</h4><p class="trust" style="margin-top:2px">${I.chk}${d.p} parties jouées</p></div></div>
 <p style="margin-top:12px">${d.s}</p><button class="btn c" data-act="propose">Lui proposer une partie</button></div>`}
function setDrawer(){}

/* ===== Fiche partie / event / dispo ===== */

/* ===== Fiches claires (refonte 10/12) ===== */
const dPartsOf=l=>P.filter(p=>l.nom.includes(p.lieu)||p.lieu.includes(l.nom));
function dMap(x,h=150){const W=6*TS,H=5*TS,px=lx(x.lon)-8118*TS,py=ly(x.lat)-5988*TS;return `<div class="dmap" style="height:${h}px"><img src="${IMG}carte_biarritz.jpg" alt="" style="width:${W}px;height:${H}px;left:calc(50% - ${px}px);top:calc(50% - ${py}px)"><i></i><span class="dmb">${I.pin}Itinéraire</span></div>`}
const dFacts=arr=>`<div class="dfx">${arr.map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>`;
const dWho=(arr,free)=>`<div class="dwho">${arr.map(i=>`<div class="${FOL.includes(i)?'f':''}"><i style="${bg(u(i))}"></i><b>${NAMES[i].split(' ')[0]}</b><small>${FOL.includes(i)?'tu suis':PCOUNT[i]+' parties'}</small></div>`).join('')}${Array.from({length:free},()=>`<div class="fr"><i></i><b>Libre</b><small>&nbsp;</small></div>`).join('')}</div>`;
function dShell(id,hero,body,dock,heroCls=''){return `<section class="view dl off" data-v="d-${id}"><div class="dhero ${heroCls}" style="${hero}"></div><button class="dbk" data-act="back" aria-label="Retour">${I.back}</button><div class="dsh">${body}</div><div class="ddock">${dock}</div></section>`}
function detailOld(id){const x=byId(id);const asked=S.asked[id];
 if(x.type==='partie'){const f=x.tot-x.inn.length,am=amisOf(x);
  return dShell(id,bg(sp(x.img)),`
   <div class="dorg"><i style="${bg(u(x.org.i))}"></i><div><b>${x.org.n} propose</b><span>${x.org.p} abonnés</span></div><button class="nbtn o sm" data-follow="${x.org.i}">Suivre</button></div>
   <h1>${x.sport}, ${x.when==='now'?'aujourd’hui':x.jour.split(' ')[0].replace('Sam.','samedi').replace('Dim.','dimanche')} ${x.h}.</h1>
   ${dFacts([['Durée','1 h 30'],['Niveau',x.niv.split(',')[0]],['Joueurs',x.inn.length+' sur '+x.tot]])}
   <div class="dsec">Où</div><div class="dplace"><b>${x.lieu}</b><span>${x.ville} · à ${x.km}</span></div>${dMap(x)}
   <div class="dsec">Qui joue${am.length?` <em>· ${NAMES[am[0]]} y va</em>`:''}</div>${dWho(x.inn,f)}`,
   `<div class="dl1"><b>${f===1?'1 place libre':f+' places libres'}</b><span>${asked?x.org.n.split(' ')[0]+' te répond vite':x.org.n.split(' ')[0]+' valide ta demande'}</span></div><button class="nbtn k big ${asked?'done':''}" data-ask="${id}">${asked?'Demande envoyée':'Rejoindre'}</button>`)}
 if(x.type==='event'){
  return dShell(id,bg(sp(x.img)),`
   <div class="dorg"><i class="off">${I.chk}</i><div><b>${x.par}</b><span>Compte officiel</span></div><button class="nbtn o sm" data-follow="${x.par}">Suivre</button></div>
   <div class="dtt"><h1>${x.titre}.</h1><div class="dbd"><b>${x.jour.split(' ')[1]}</b><small>déc.</small></div></div>
   ${dFacts([['Quand',x.jour.split(' ')[0]+' '+x.h],['Prix','Entrée libre'],['Pour','Tous niveaux']])}
   <div class="dsec">Où</div><div class="dplace"><b>${x.lieu}</b><span>${x.ville}</span></div>${dMap(x)}
   <div class="dsec">Qui y va</div><div class="dbar"><i style="width:${x.ins/x.max*100}%"></i></div><div class="dins">${nAv(x.amis||[],3,30)}<span>${(x.amis||[]).length?`<b>${(x.amis||[]).map(i=>NAMES[i]).join(' et ')}</b> y vont, avec ${x.ins-(x.amis||[]).length} autres`:x.ins+' inscrits'}</span></div>`,
   `<div class="dl1"><b>${x.max-x.ins} places restantes</b><span>sur ${x.max}</span></div><button class="nbtn k big ${asked?'done':''}" data-ask="${id}">${asked?'Inscrit':'S’inscrire'}</button>`)}
 if(x.type==='lieu'){const ps=dPartsOf(x);
  return dShell(id,bg(x.img),`
   <div class="dkind">${x.k} · ${x.ville}</div><h1 class="xl">${x.nom}.</h1>
   ${dFacts([['Accès','Libre'],['Sportifs',x.joueurs],['Cette semaine',x.parties+' partie'+(x.parties>1?'s':'')]])}
   ${dMap(x,170)}
   ${ps.length?`<div class="dsec">Les prochaines parties ici</div>${ps.map(p=>`<div class="dmini" data-open="${p.id}"><i style="${bg(sp(p.img))}"></i><div><b>${p.sport}, ${p.when==='now'?'aujourd’hui':p.jour.split(' ').slice(0,2).join(' ')} ${p.h}</b><span>${p.org.n} propose</span></div><em>${p.tot-p.inn.length===1?'1 place':(p.tot-p.inn.length)+' places'}</em></div>`).join('')}`:''}
   <div class="dsec">Ils y jouent</div>${dWho(x.who,0)}`,
   `<div class="dl1"><b>Envie d’y jouer ?</b></div><button class="nbtn k big" data-act="propose">Proposer une partie</button>`)}
 // dispo
 const nx=P.filter(p=>p.inn.includes(x.i));
 return dShell(id,bg(u(x.i))+';background-position:center 25%',`
  <div class="ddsp"><span class="dot"></span>Dispo · à ${x.km}</div><h1>${x.n}</h1>
  ${dFacts([['Parties jouées',x.p],['Sports',x.s.split(',').length],['Identité','Vérifiée']])}
  <div class="dsec">Ses sports</div><div class="dchips">${x.s.split(',').map(t=>{const sp2=SPORTS.find(s=>s[0].toLowerCase()===t.trim().toLowerCase());return `<span>${sp2&&sp2[1]?`<img src="${sp(sp2[1])}" alt="">`:''}${sp2?sp2[0]:t.trim()}</span>`}).join('')}</div>
  ${nx.length?`<div class="dsec">Ses prochaines parties</div>${nx.map(p=>`<div class="dmini" data-open="${p.id}"><i style="${bg(sp(p.img))}"></i><div><b>${p.sport}, ${p.when==='now'?'aujourd’hui':p.jour.split(' ').slice(0,2).join(' ')} ${p.h}</b><span>${p.lieu}</span></div><em>${p.tot-p.inn.length===1?'1 place':(p.tot-p.inn.length)+' places'}</em></div>`).join('')}`:''}`,
  `<button class="nbtn o big" data-follow="${x.i}">Suivre</button><button class="nbtn k big" data-act="propose">Lui proposer une partie</button>`,'top');
}

/* ===== Fiches (nuit du 10/12) : une forme par type, une DA par piste =====
   event (officiel) · partie (proposée par un sportif) · profil (sportif Dispo) · club · lieu
   piste 1 nuit = fxn · piste 2 carte, verre crème = fxg · piste 3 pile, couleur pleine = fxp */
const DESC={e1:"Une heure de yoga doux face à l’océan, pour tous les niveaux. Prends ton tapis et une serviette.",e2:"8 km le long des plages, à allure libre, pour finir l’année ensemble. Départ devant le poste de secours."};
const DAYL={'Sam.':'Samedi','Dim.':'Dimanche'};
const ADR={e1:'Avenue de la Milady, Biarritz',e2:'Boulevard des Plages, Anglet'};
const I3={chat:'<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/></svg>',route:'<svg viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/></svg>'};
const I2={share:'<svg viewBox="0 0 24 24"><path d="M12 15V3M7.5 7.5 12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>',clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',tag:'<svg viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/></svg>'};
const fLong=x=>x.type==='partie'&&x.when==='now'?'Aujourd’hui':(DAYL[x.jour.split(' ')[0]]||x.jour.split(' ')[0])+' '+x.jour.split(' ')[1]+' décembre';
const fShort=x=>x.type==='partie'&&x.when==='now'?'Auj.':x.jour.split(' ').slice(0,2).join(' ');
const fFree=p=>{const f=p.tot-p.inn.length;return f===1?'1 place libre':f+' places libres'};
const fFirst=i=>NAMES[i].split(' ')[0];
const fAmis=(a,v1,v2)=>a.length?`<b>${a.slice(0,2).map(fFirst).join(' et ')}</b> ${a.length>1?v2:v1}`:'';
const fPic=x=>x.type==='partie'||x.type==='event'?sp(x.img):x.type==='dispo'?u(x.i):x.img;
const fSports=d=>d.s.split(',').map(t=>{const s=SPORTS.find(z=>z[0].toLowerCase()===t.trim().toLowerCase());return s?{n:s[0],k:s[1]}:{n:t.trim(),k:null}});
const fSpWord=s=>s.toLowerCase();
function fMap(x,h,cls=''){const W=6*TS,H=5*TS,px=lx(x.lon)-8118*TS,py=ly(x.lat)-5988*TS;const pin=x.type==='club'?x.lg:fPic(x);
 return `<div class="fmap ${cls}" style="height:${h}px"><img src="${IMG}carte_biarritz.jpg" alt="" style="width:${W}px;height:${H}px;left:calc(50% - ${px}px);top:calc(50% - ${py}px)"><i class="fmp ${x.type==='club'?'lg':''}" style="${bg(pin)}"></i></div>`}
const fBar=()=>`<div class="fxbar"><div class="fxsb">${statusbar()}</div><button data-act="back" aria-label="Retour">${I.back}</button><button data-act="share" aria-label="Partager">${I2.share}</button></div>`;
const fRow=y=>{const isP=y.type==='partie';return `<button class="frow" data-open="${y.id}"><i style="${bg(fPic(y))}"></i><span><b>${isP?y.sport+' · '+y.lieu:y.titre}</b><small>${isP?y.org.n+' propose':y.par} · ${fShort(y)} à ${y.h}</small></span><em>${isP?fFree(y).replace(/ libres?$/,''):y.ins+' inscrits'}</em></button>`};
const fSec=(t,r='')=>`<div class="fsec"><h3>${t}</h3>${r}</div>`;
const fGauge=e=>`<div class="fgauge"><i style="width:${Math.round(e.ins/e.max*100)}%"></i></div><div class="fzgl"><span>${e.ins} inscrits sur ${e.max}</span><span>${e.max-e.ins} places restantes</span></div>`;
const fSlots=p=>`<div class="fslots">${p.inn.map(i=>`<div><i style="${bg(u(i))}"></i><b>${fFirst(i)}</b><small>${i===p.org.i?'propose':FOL.includes(i)?'tu suis':'&nbsp;'}</small></div>`).join('')}${Array.from({length:p.tot-p.inn.length},()=>`<div class="fzr"><i>${I.plus}</i><b>Libre</b><small>&nbsp;</small></div>`).join('')}</div>`;
const fDockP=p=>{const a=S.asked[p.id];return `<div class="fxdock dock"><div class="fdl"><b>${fFree(p)}</b><span class="nt">${a?p.org.n+' te répond dans Messages.':p.org.n+' valide les demandes.'}</span></div><button class="fbt ${a?'done':''}" data-ask="${p.id}">${a?'Demande envoyée':'Rejoindre'}</button></div>`};
const fDockE=e=>{const a=S.asked[e.id];return `<div class="fxdock dock"><div class="fdl"><b>Places</b><span>${e.max-e.ins} places restantes</span></div><button class="fbt ${a?'done':''}" data-ask="${e.id}">${a?'Inscrit':'S’inscrire à l’event'}</button></div>`};
const fDockL=()=>`<div class="fxdock"><div class="fdl"><b>Envie d’y jouer ?</b><span>Lance ta partie ici.</span></div><button class="fbt" data-act="propose">Proposer une partie</button></div>`;
const STW=['Premiers pas','Fidèle','Pilier'];const fStat=d=>d.id==='me'?'Fidèle':STW[[...String(d.id||d.i)].reduce((a,c)=>a+c.charCodeAt(0),0)%3];
const fXPold=(d,cls='')=>`<div class="fxpc ${cls}"><svg class="ntch" viewBox="0 0 110 17" aria-hidden="true"><path d="M0 16.3H84L100.3 0.7H110" fill="none" stroke="#E9DCC4" stroke-width="1.4"/></svg><div class="xph" style="${bg(u(d.i))}"></div><img class="lg" src="${IMG}tab_profile_active.svg" alt=""><span class="ab"><b>${d.ab}</b>abonnés</span><div class="xpn"><i class="xst">${fStat(d)}</i><b>${d.n.replace(' ','<br>')}</b><span>${d.age?d.age+' ans · ':''}${d.v} · France</span></div></div>`;
const fGal=d=>{const s=fSports(d).filter(z=>z.k);const im=[...s.map(z=>sp(z.k)),u(d.i)];return `<div class="fgal">${im.slice(0,3).map(x=>`<i style="${bg(x)}"></i>`).join('')}</div>`};
const fWrap=(x,cls,inner)=>`<section class="view fx ${cls} off" data-v="d-${x.id}">${fBar()}${inner}</section>`;
const fOrgP=p=>{const d=D.find(z=>z.i===p.org.i);return `<div class="forg p" ${d?`data-open="${d.id}"`:''}><i style="${bg(u(p.org.i))}"></i><span><b>${p.org.n}</b> propose une partie de ${fSpWord(p.sport)}</span></div>`};
const fRel=x=>x.type==='event'?E.filter(e=>e.id!==x.id):x.type==='club'?P.filter(p=>p.sport===x.sport):x.type==='lieu'?dPartsOf(x):x.type==='dispo'?P.filter(p=>p.org.i===x.i||p.inn.includes(x.i)):[];

/* ---------- piste 1 · nuit ---------- */
function fxN(x){const km=x.type==='dispo'||x.type==='partie'?x.km:kmOf(x);
 if(x.type==='event'){const j=x.jour.split(' '),a=x.amis||[],asked=S.asked[x.id];return fWrap(x,'fxn fxn2',`<div class="fhero2" style="${bg(sp(x.img))}"></div><div class="fbody c">
  <div class="forg c"><i class="sq" style="${bg(x.lg)}"></i><span><b>${x.par}</b> · event officiel</span></div>
  <h1 class="fh1 c">${x.titre}</h1>
  <p class="fsport"><i class="fdot w"></i>${x.sport}</p>
  <div class="fbigd"><b>${j[1]}</b><span>déc.</span></div>
  <span class="fpil">${DAYL[j[0]]} à ${x.h} · ${x.lieu.split(',')[0]}</span>
  <div class="f3"><div><b>${x.ins}</b><small>inscrits</small></div><div><b>${x.max-x.ins}</b><small>places</small></div></div>
  <div class="fact"><button class="fbt w ${asked?'done':''}" data-ask="${x.id}">${asked?'Inscrit':'S’inscrire'}</button><button class="frd" data-act="ask" aria-label="Poser une question">${I3.chat}</button></div>
  <p class="fhint">Entrée libre</p>
  <div class="fcard"><div class="fch"><b>Qui y va</b></div><div class="fqv">${a.length?wStack(a,3):''}<span>${a.length?fAmis(a,'y va','y vont')+', que tu suis':x.ins+' inscrits'}</span></div><div class="fgauge"><i style="width:${Math.round(x.ins/x.max*100)}%"></i></div></div>
  <div class="fcard"><div class="fch"><b>Le mot de ${x.par}</b></div><p class="ftxt">${DESC[x.id]||''}</p></div>
  <div class="fcard p0">${fMap(x,160,'')}<div class="fplace pad"><div><b>${x.lieu}</b><span>${ADR[x.id]||x.ville}</span></div><button class="nlink">${I3.route}Itinéraire</button></div></div>
  ${fSec('Autres events cette semaine')}<div class="frows">${fRel(x).map(fRow).join('')}</div></div>
  <div class="fxdock dock lazy"><div class="fdl"><b>${x.titre}</b><span>${fShort(x)} à ${x.h}</span></div><button class="fbt ${asked?'done':''}" data-ask="${x.id}">${asked?'Inscrit':'S’inscrire'}</button></div>`)}
 if(x.type==='partie'){const a=amisOf(x),n=x.niv.split(',');return fWrap(x,'fxn',`<div class="fhero" style="${bg(sp(x.img))}"></div><div class="fbody">
  ${fOrgP(x)}<p class="fmsg">${x.msg}</p>
  <div class="fbento"><div><small>Quand</small><b>${fLong(x)}</b><span>à ${x.h}</span></div><div><small>Niveau</small><b>${n[0]}</b><span>${n[1]?n[1].trim():''}</span></div></div>
  ${fSec('Qui joue',`<span>${x.inn.length} sur ${x.tot}</span>`)}${fSlots(x)}${a.length?`<p class="fnote">${fAmis(a,'y va','y vont')}, ${a.length>1?'deux personnes':'quelqu’un'} que tu suis.</p>`:''}${fSec('Où')}${fMap(x,150,'')}<div class="fplace"><div><b>${x.lieu}</b><span><button class="rc" data-city="${x.ville}">${x.ville}</button></span></div><button class="nlink">Itinéraire ${arw}</button></div>
  </div>${fDockP(x)}`)}
 if(x.type==='dispo'){const sp2=fSports(x),rel=fRel(x);return fWrap(x,'fxn fxn2',`<div class="fhero2 tall" style="${bg(u(x.i))}"></div><div class="fbody c up">
  <p class="fsport g"><i class="fdot"></i>Dispo · ${x.v}</p>
  <h1 class="fh1 c xl">${x.n}</h1>
  <div class="f3"><div><b>${x.ab}</b><small>abonnés</small></div><div><b>${x.age}</b><small>ans</small></div><div><b>${fStat(x)}</b><small>statut</small></div></div>
  <p class="fhint">${x.v} · statut gagné en allant aux events</p>
  <div class="fact"><button class="frd" data-act="share" aria-label="Partager">${I2.share}</button><button class="fbt w" data-follow="${x.i}">Suivre</button><button class="frd" data-contact="${x.id}" aria-label="Contacter">${I3.chat}</button></div>
  <div class="fcard"><div class="fch"><b>Ses sports du moment</b><span>${sp2.length}</span></div><div class="fspr">${sp2.map(s3=>`<div><i style="${s3.k?bg(sp(s3.k)):''}"></i><b>${s3.n}</b></div>`).join('')}</div></div>
  <button class="fxrow" data-act="share"><span class="fxmini">${fXP(x)}</span><span><b>Sa XP Card</b><small>${x.n.split(' ')[0]} · ${x.v}</small></span>${arw}</button>
  ${rel.length?fSec('Ses parties')+`<div class="frows">${rel.map(fRow).join('')}</div>`:''}
  ${fSec('Galerie')}${fGal(x)}</div>`)}
 if(x.type==='club'){const rel=fRel(x);return fWrap(x,'fxn',`<div class="fhero" style="${bg(x.img)}"><i class="flogo" style="${bg(x.lg)}"></i></div><div class="fbody pad">
  <h1 class="fh1">${x.nom}</h1><p class="fsub">${x.sport} · ${x.ville}</p>
  <div class="fbts"><button class="fbt" data-follow="${x.id}">Suivre</button><button class="fbt o" data-act="clubcontact">Contacter le club</button></div>
  ${fSec('Où')}${fMap(x,150,'nm')}<div class="fplace"><div><b>${x.nom}</b><span><button class="rc" data-city="${x.ville}">${x.ville}</button></span></div><button class="nlink">Itinéraire ${arw}</button></div>
  ${rel.length?fSec(`Parties de ${fSpWord(x.sport)} autour`)+`<div class="frows">${rel.map(fRow).join('')}</div>`:''}</div>`)}
 const rel=fRel(x);return fWrap(x,'fxn',`${fMap(x,340,'nm hero')}<div class="fbody">
  <p class="fkind">${x.k} · ${x.ville} · accès libre</p><h1 class="fh1">${x.nom}</h1>
  <div class="fbento st"><i style="${bg(x.img)}"></i><div><b>${x.joueurs}</b><span>sportifs y jouent</span></div><div><b>${x.parties}</b><span>partie${x.parties>1?'s':''} cette semaine</span></div></div>
  ${rel.length?fSec('Prochaines parties ici')+`<div class="frows">${rel.map(fRow).join('')}</div>`:''}
  ${fSec('Ils y jouent')}<div class="fzgo">${wStack(x.who,4)}<span><b>${x.who.slice(0,2).map(fFirst).join(', ')}</b> et ${x.joueurs-2} autres</span></div></div>${fDockL()}`)}

/* ---------- piste 2 · carte d'abord, verre crème ---------- */
function fxG(x){const km=x.type==='dispo'||x.type==='partie'?x.km:kmOf(x);
 const top=fMap(x,330,'gl top')+(x.type==='dispo'?`<span class="fchip g top"><i class="fdot"></i>Dispo · ${x.v}</span>`:'');
 const row=(ic,a,b)=>`<div class="fgr">${ic}<span><b>${a}</b>${b?`<small>${b}</small>`:''}</span></div>`;
 if(x.type==='event'){const a=x.amis||[];return fWrap(x,'fxg',`${top}<div class="fsheet">
  <div class="fpc" style="${bg(sp(x.img))}"></div>
  <div class="forg"><i class="sq" style="${bg(x.lg)}"></i><span><b>${x.par}</b> · event officiel</span></div><h1 class="fh1">${x.titre}</h1><p class="fsport">${x.sport}</p>
  <div class="fgrs">${row(I.cal,fLong(x),'à '+x.h)}${row(I.pin,x.lieu,(ADR[x.id]||x.ville)+' · à '+km)}<button class="fgr lk">${I3.route}<span><b>Itinéraire</b></span>${arw}</button></div>
  ${fSec('Qui y va')}<div class="fzgo">${a.length?wStack(a,3):''}<span>${a.length?fAmis(a,'y va','y vont'):x.ins+' inscrits'}</span></div>${fGauge(x)}
  ${fSec('Le mot de l’organisateur')}<p class="ftxt">${DESC[x.id]||''}</p>
  <button class="fask">Une question ? Écris à ${x.par} ${arw}</button>
  ${fSec('Autour de ce lieu')}<div class="frows">${fRel(x).map(fRow).join('')}</div></div>${fDockE(x)}`)}
 if(x.type==='partie'){const a=amisOf(x);return fWrap(x,'fxg',`${top}<div class="fsheet">
  <div class="fpc" style="${bg(sp(x.img))}"></div>
  ${fOrgP(x)}<p class="fmsg">${x.msg}</p>
  <div class="fgrs">${row(I.cal,fLong(x),'à '+x.h)}${row(I.pin,x.lieu,x.ville+' · à '+km)}${row(I.lvl,x.niv.split(',')[0],x.niv.split(',')[1]||'')}</div>
  ${fSec('Qui joue',`<span>${x.inn.length} sur ${x.tot}</span>`)}${fSlots(x)}${a.length?`<p class="fnote">${fAmis(a,'y va','y vont')}, que tu suis.</p>`:''}</div>${fDockP(x)}`)}
 if(x.type==='dispo'){const rel=fRel(x);return fWrap(x,'fxg',`${top}<div class="fsheet xp">
  <div class="fxpw">${fXP(x)}</div><div class="fbts"><button class="fbt" data-contact="${x.id}">Contacter</button><button class="fbt o" data-follow="${x.i}">Suivre</button></div>
  ${fSec('Ses sports du moment')}<div class="fspc">${fSports(x).map(s=>`<span>${s.k?`<i style="${bg(sp(s.k))}"></i>`:''}${s.n}</span>`).join('')}</div>
  ${rel.length?fSec('Ses parties')+`<div class="frows">${rel.map(fRow).join('')}</div>`:''}
  ${fSec('Galerie')}${fGal(x)}</div>`)}
 if(x.type==='club'){const rel=fRel(x);return fWrap(x,'fxg',`${top}<div class="fsheet">
  <div class="fpc" style="${bg(x.img)}"></div>
  <div class="fclh"><i style="${bg(x.lg)}"></i><div><h1 class="fh1">${x.nom}</h1><p class="fsub">${x.sport} · ${x.ville}</p></div></div>
  <div class="fbts"><button class="fbt" data-follow="${x.id}">Suivre</button><button class="fbt o" data-act="clubcontact">Contacter le club</button></div>
  <div class="fgrs">${row(I.pin,x.ville,'à '+km)}</div>
  ${rel.length?fSec(`Parties de ${fSpWord(x.sport)} autour`)+`<div class="frows">${rel.map(fRow).join('')}</div>`:''}</div>`)}
 const rel=fRel(x);return fWrap(x,'fxg',`${top}<div class="fsheet">
  <div class="fpc" style="${bg(x.img)}"><span class="fchip">${x.k.split(',')[0]}</span></div>
  <h1 class="fh1">${x.nom}</h1><p class="fsub">${x.k} · ${x.ville} · à ${km} · accès libre</p>
  <div class="fgrs two">${row(I.ppl,x.joueurs+' sportifs','y jouent')}${row(I.cal,x.parties+' partie'+(x.parties>1?'s':''),'cette semaine')}</div>
  ${rel.length?fSec('Prochaines parties ici')+`<div class="frows">${rel.map(fRow).join('')}</div>`:''}
  ${fSec('Ils y jouent')}<div class="fzgo">${wStack(x.who,4)}<span><b>${x.who.slice(0,2).map(fFirst).join(', ')}</b> et ${x.joueurs-2} autres</span></div></div>${fDockL()}`)}

/* ---------- piste 3 · la pile, couleur pleine ---------- */
/* fiches partie et event, même ordre dans les trois pistes : quoi, quand et où, qui vient, le mot, un bouton toujours visible */
const pqQui=x=>{const free=x.tot-x.inn.length;return `<div class="pqh"><b>Qui joue</b><span>${x.niv.split(',')[0]}</span></div><div class="pqr">${x.inn.map(i=>`<div><i style="${bg(u(i))}"></i><small>${fFirst(i)}</small></div>`).join('')}${Array.from({length:free},()=>`<div><i class="free">${plus}</i><small>Libre</small></div>`).join('')}</div>`};
const pqGo=x=>{const a=x.amis||[];return `<div class="pqh"><b>Qui y va</b><span>${x.ins} inscrits sur ${x.max}</span></div>${a.length?`<div class="pqf">${wStack(a,3)}<span>${fAmis(a,'y va','y vont')}</span></div>`:''}`};
const pqDock=x=>{const a=S.asked[x.id],ev=x.type==='event';return `<div class="pqdock dock"><div><button class="fbt ${a?'done':''}" data-ask="${x.id}">${ev?(a?'Inscrit':'S’inscrire à l’event'):(a?'Demande envoyée':'Rejoindre')}</button>${ev?``:''}</div><small>${ev?'':x.org.n+' valide les demandes'}</small></div>`};
const pqWhen=(x,km)=>`<div class="pqw"><b>${x.h}</b><span>${fLong(x)}<br>${x.lieu.split(',')[0]}</span></div>`;
const pqRows=(x,km)=>`<div class="fgrs"><div class="fgr">${I.cal}<span><b>${fLong(x)}</b><small>à ${x.h}</small></span></div><div class="fgr">${I.pin}<span><b>${x.lieu}</b><small>${(x.type==='event'&&ADR[x.id])||x.ville} · à ${km}</small></span>${x.type==='event'?'<button class="pqit">Itinéraire</button>':''}</div></div>`;
const pqMap=(x,km,cls)=>`<div class="pqm">${fMap(x,160,cls)}<div class="fplace"><div><b>${x.lieu}</b><span>${(x.type==='event'&&ADR[x.id])||x.ville} · à ${km}</span></div><button class="nlink">Itinéraire</button></div></div>`;
/* piste 3 · pages partie, event, lieu, club : les mêmes cartes que la fiche sport, à plat, sans boîte dans une boîte */
const pdHd=(img,t,s,r='',attr='')=>`<header ${attr}><i style="${bg(img)}"></i><div><strong>${t}</strong><small>${s}</small></div>${r}</header>`;
const pdC=(c,h)=>`<section class="pdk ${c}">${h}</section>`;
const pdRows=ys=>`<ul class="pdl">${ys.map(y=>{const p=y.type==='partie';return `<li><button data-open="${y.id}"><i style="${bg(fPic(y))}"></i><div><b>${p?y.sport+' · '+y.lieu.split(',')[0]:y.titre}</b><small>${p?y.org.n+' propose':y.par} · ${fShort(y)} à ${y.h}</small></div></button></li>`}).join('')}</ul>`;
const pdMap=(x,km,extra='')=>pdC('c-pe pdmp',`${pdHd(fPic(x),x.type==='event'||x.type==='partie'?x.lieu.split(',')[0]:x.ville,'à '+km,extra)}${x.type==='event'?`<p class="pdtx">${ADR[x.id]||x.ville}</p>`:''}${fMap(x,170)}`);
function pdView(x){const km=x.type==='partie'?x.km:kmOf(x),rel=fRel(x),asked=S.asked[x.id];let h='';
 if(x.type==='event'){
  h+=pdC('c-vi',`${pdHd(x.lg,x.par,'Event officiel')}<h1>${x.titre}</h1>${pqWhen(x,km)}${pqGo(x)}<div class="pdim" style="${bg(sp(x.img))}"></div>`);
  h+=pdMap(x,km,`<button class="pdpill">Itinéraire</button>`);
  h+=pdC('c-bk',`<h2>Le mot de l’organisateur</h2><p class="pdtx">${DESC[x.id]||''}</p><button class="pdbt" data-act="ask">Une question ? Écris à ${x.par}</button>`);
  if(rel.length)h+=pdC('c-wh',`<h2>Autres events</h2>${pdRows(rel)}`)}
 else if(x.type==='partie'){const d=D.find(z=>z.i===x.org.i);
  h+=pdC('c-br',`<h1>${x.sport}</h1>${pqWhen(x,x.km)}${pqQui(x)}`);
  h+=pdC('c-wh',`${pdHd(u(x.org.i),x.org.n,'propose la partie','',d?`data-open="${d.id}"`:'')}<p class="pdtx">${x.msg}</p><div class="pdim" style="${bg(sp(x.img))}"></div>`);
  h+=pdMap(x,x.km,`<button class="pdpill">Itinéraire</button>`)}
 else if(x.type==='lieu'){
  h+=pdC('c-pe',`${pdHd(x.img,x.k,x.ville+' · accès libre',`<em>${km}</em>`)}<h1>${x.nom}</h1><div class="pdnum"><div><b>${x.joueurs}</b><span>sportifs y jouent</span></div><div><b>${x.parties}</b><span>partie${x.parties>1?'s':''} cette semaine</span></div></div><button class="pdbt dk" data-act="propose" data-lieu="${x.nom}">Proposer une partie</button><div class="pdim" style="${bg(x.img)}"></div>`);
  if(rel.length)h+=pdC('c-br',`<h2>Prochaines parties ici</h2>${pdRows(rel)}`);
  h+=pdC('c-wh',`<h2>Ils y jouent</h2><div class="pdwho">${wStack(x.who,4)}<span><b>${x.who.slice(0,2).map(fFirst).join(', ')}</b> et ${x.joueurs-2} autres</span></div>`);
  h+=pdC('c-vi pdmp',`<h2>${x.ville} <span>à ${km}</span></h2>${fMap(x,170)}`)}
 else{
  h+=pdC('c-wh',`${pdHd(x.lg,x.sport,x.ville,`<em>${km}</em>`)}<h1>${x.nom}</h1><div class="pdact two"><button class="fbt" data-follow="${x.id}">Suivre</button><button class="pdpill" data-act="clubcontact">Contacter le club</button></div><div class="pdim" style="${bg(x.img)}"></div>`);
  if(rel.length)h+=pdC('c-br',`<h2>Parties de ${fSpWord(x.sport)} autour</h2>${pdRows(rel)}`);
  h+=pdMap(x,km)}
 return fWrap(x,x.type==='event'||x.type==='partie'?'pd pq pq3':'pd',`<div class="pdp">${h}</div>${x.type==='event'||x.type==='partie'?pqDock(x):''}`)}
function fxP(x){if(x.type!=='dispo')return pdView(x);const km=x.type==='dispo'||x.type==='partie'?x.km:kmOf(x);
 if(x.type==='event'){const j=x.jour.split(' '),a=x.amis||[];return fWrap(x,'fzxp fvev',`<div class="fbody">
  <div class="fpill"><i style="${bg(x.lg)}"></i>${x.par}</div><span class="fpill s">${x.sport}</span>
  <div class="fdate"><b>${j[1]}</b><span>${DAYL[j[0]]}<br>décembre<br>${x.h}</span></div>
  <h1 class="fh1 xl">${x.titre}</h1>
  <div class="fpc" style="${bg(sp(x.img))}"></div>
  <div class="fblk"><div class="fbh"><b>${x.lieu}</b><span>à ${km}</span></div><p class="fadr">${ADR[x.id]||x.ville}</p>${fMap(x,140)}<button class="nlink it">${I3.route}Itinéraire</button></div>
  <div class="fblk"><div class="fbh"><b>Qui y va</b></div><div class="fzgo">${a.length?wStack(a,3):''}<span>${a.length?fAmis(a,'y va','y vont'):x.ins+' inscrits'}</span></div>${fGauge(x)}</div>
  <div class="fblk"><div class="fbh"><b>Le mot de l’organisateur</b></div><p class="ftxt">${DESC[x.id]||''}</p><button class="fask">Une question ? Écris à ${x.par} ${arw}</button></div>
  ${fSec('Autres events')}<div class="frows">${fRel(x).map(fRow).join('')}</div></div>${fDockE(x)}`)}
 if(x.type==='partie'){const a=amisOf(x);return fWrap(x,'fzxp fvpt',`<div class="fbody">
  ${fOrgP(x)}<h1 class="fh1 xxl">${x.sport}</h1><p class="fwhen">${fLong(x)} · ${x.h}<br><span>${x.lieu} · ${km}</span></p>
  <div class="fbub">${x.msg}</div>
  <div class="fpc" style="${bg(sp(x.img))}"><span class="fchip">${fFree(x)}</span></div>
  <div class="fblk"><div class="fbh"><b>Qui joue</b><span>${x.inn.length} sur ${x.tot} · ${x.niv.split(',')[0]}</span></div>${fSlots(x)}${a.length?`<p class="fnote">${fAmis(a,'y va','y vont')}, que tu suis.</p>`:''}</div>
  <div class="fblk"><div class="fbh"><b>${x.lieu}</b><span><button class="rc" data-city="${x.ville}">${x.ville}</button></span></div>${fMap(x,140)}</div></div>${fDockP(x)}`)}
 if(x.type==='dispo'){const rel=fRel(x);return fWrap(x,'fzxp fvdp',`<div class="fbody">
  <div class="fxpw">${fXP(x)}</div>
  <p class="fdspt"><i class="fdot"></i>Dispo maintenant · à ${km}</p>
  <div class="fbts"><button class="fbt" data-contact="${x.id}">Contacter</button><button class="fbt o" data-follow="${x.i}">Suivre</button></div>
  ${fSec('Ses sports du moment')}<div class="fsps c">${fSports(x).map((s,k)=>`<div style="--t:${['#FFC9B0','#B9B3FF','#FAF0E5'][k%3]}"><i style="${s.k?bg(sp(s.k)):''}"></i><b>${s.n}</b></div>`).join('')}</div>
  ${rel.length?fSec('Ses parties')+`<div class="frows">${rel.map(fRow).join('')}</div>`:''}
  ${fSec('Galerie')}${fGal(x)}</div>`)}
 if(x.type==='club'){const rel=fRel(x);return fWrap(x,'fzxp fvcl',`<div class="fbody">
  <i class="flogo big" style="${bg(x.lg)}"></i><h1 class="fh1 xl">${x.nom}</h1><p class="fsub">${x.sport} · ${x.ville}</p>
  <div class="fbts"><button class="fbt" data-follow="${x.id}">Suivre</button><button class="fbt o" data-act="clubcontact">Contacter le club</button></div>
  <div class="fpc" style="${bg(x.img)}"></div>
  <div class="fblk"><div class="fbh"><b>${x.ville}</b><span>à ${km}</span></div>${fMap(x,140)}</div>
  ${rel.length?`<div class="fblk"><div class="fbh"><b>Parties de ${fSpWord(x.sport)} autour</b></div><div class="frows">${rel.map(fRow).join('')}</div></div>`:''}</div>`)}
 const rel=fRel(x);return fWrap(x,'fzxp fvli',`<div class="fbody">
  <p class="fkind">${x.k} · ${x.ville} · accès libre</p><h1 class="fh1 xl">${x.nom}</h1>
  <div class="fbig"><div><b>${x.joueurs}</b><span>sportifs<br>y jouent</span></div><div><b>${x.parties}</b><span>partie${x.parties>1?'s':''}<br>cette semaine</span></div></div>
  <div class="fpc" style="${bg(x.img)}"></div>
  <div class="fblk"><div class="fbh"><b>À ${km}</b><span>${x.ville}</span></div>${fMap(x,140)}</div>
  ${rel.length?`<div class="fblk"><div class="fbh"><b>Prochaines parties ici</b></div><div class="frows">${rel.map(fRow).join('')}</div></div>`:''}
  <div class="fblk"><div class="fbh"><b>Ils y jouent</b></div><div class="fzgo">${wStack(x.who,4)}<span><b>${x.who.slice(0,2).map(fFirst).join(', ')}</b> et ${x.joueurs-2} autres</span></div></div></div>${fDockL()}`)}
/* ---------- mon profil (onglet Profil), même langage que les fiches ---------- */
const MEP={id:'me',type:'dispo',n:'Cindy S.',i:'u19',v:'Biarritz',ab:128,s:'Surf, padel, running, yoga',lat:43.4805,lon:-1.5585,km:''};
const MEACT=[['surfing','Surf · Côte des Basques','Dim. 6 déc. · avec Ane B.'],['padel','Padel · Anglet','Jeu. 3 déc. · avec Peio E. et Hugo M.'],['yoga','Yoga · Plage de la Milady','Dim. 29 nov. · event de la Ville de Biarritz']];
function profilV1(){const x=MEP,cls=PISTE==='carte'?'fxg':PISTE==='fusion'?'fzxp fvdp':'fxn';
 const ag=[byId('p3'),...[...P,...E].filter(y=>S.asked[y.id]&&y.id!=='p3')];
 const tg=`<button class="ftg ${S.dispo?'on':''}" data-act="dispo"><i></i>Dispo</button>`;
 const head=`<div class="fxbar"><div class="fxsb">${statusbar()}</div><button aria-label="Paramètres" class="r">${I.gear}</button></div>`;
 const sports=`${fSec('Mes sports du moment',`<button class="fmod">Modifier</button>`)}<div class="fsps ${PISTE==='fusion'?'c':''}">${fSports(x).map((s2,k)=>`<div style="--t:${['#FFC9B0','#B9B3FF','#FAF0E5','#FFC9B0'][k]}"><i style="${s2.k?bg(sp(s2.k)):''}"></i><b>${s2.n}</b></div>`).join('')}</div>`;
 const agenda=`${fSec('À venir',`<span>${ag.length} à venir</span>`)}<div class="frows">${ag.map(fRow).join('')}</div>`;
 const acts=`${fSec('Mes activités')}<div class="frows">${MEACT.map(([k,a,b2])=>`<div class="frow"><i style="${bg(sp(k))}"></i><span><b>${a}</b><small>${b2}</small></span></div>`).join('')}</div>`;
 const btns=`<div class="fbts">${tg}<button class="fbt o">Modifier mon profil</button></div><div class="fstat"><span class="fsto">${fStat(x)}</span><span><b>Ton statut</b><small>Il grandit à chaque event où tu vas. Il s’affiche sur ta XP Card.</small></span></div>`;
 let top;
 if(PISTE==='carte')top=`${fMap(x,300,'gl top')}<span class="fchip g top">${S.dispo?'<i class="fdot"></i>Visible dans ta zone':'Invisible sur la carte'}</span><div class="fsheet xp"><div class="fxpw">${fXP(x)}</div><p class="fsub c">${x.v} · France · ${x.ab} abonnés</p>${btns}`;
 else if(PISTE==='fusion')top=`<div class="fbody"><div class="fxpw">${fXP(x)}</div><p class="fsub c">${x.v} · France · ${x.ab} abonnés</p>${btns}`;
 else top=`<div class="fhero tall" style="${bg(u(x.i))}"></div><div class="fbody"><h1 class="fh1 xl">Cindy Soares</h1><p class="fsub">${x.v} · France · ${x.ab} abonnés</p>${btns}<button class="fxrow" data-act="share"><span class="fxmini">${fXP(x)}</span><span><b>Ma XP Card</b><small>La partager en story</small></span>${arw}</button>`;
 return `<section class="view fx ${cls} fme pad-b" data-v="profil">${head}${top}${sports}${agenda}${acts}<div style="height:110px"></div></div></section>`}
/* ===== XP Card, d'après les exports de l'app (CARTE/) : onglet en haut, photo, nom, trois cases ; au dos, l'expérience =====
   Bordure selon le statut gagné aux events (A41) : Premiers pas crème, Fidèle argent, Pilier or. */
const XW=240,XH=336;
function xpPath(W,H,o,r,back){const a=Math.round(W*.26),b=Math.round(W*.38);
 if(!back)return `M0,${o+r} Q0,${o} ${r},${o} L${a-6},${o} Q${a},${o} ${a+4},${o-4} L${b-4},4 Q${b},0 ${b+6},0 L${W-r},0 Q${W},0 ${W},${r} L${W},${H-r} Q${W},${H} ${W-r},${H} L${r},${H} Q0,${H} 0,${H-r} Z`;
 return `M${W},${o+r} Q${W},${o} ${W-r},${o} L${W-a+6},${o} Q${W-a},${o} ${W-a-4},${o-4} L${W-b+4},4 Q${W-b},0 ${W-b-6},0 L${r},0 Q0,0 0,${r} L0,${H-r} Q0,${H} ${r},${H} L${W-r},${H} Q${W},${H} ${W},${H-r} Z`}
const XG={'Premiers pas':['#F4EBDA','#A39985','#F4EBDA',1.6],'Fidèle':['#FFFFFF','#8E8E9A','#EDEDF3',2.4],'Pilier':['#FFF0C2','#B98E3A','#FFE29A',3]};
const xpSvg=(st,back)=>{const g=XG[st]||XG['Premiers pas'],id='xg'+Math.random().toString(36).slice(2,7);
 return `<svg class="xbd" viewBox="-3 -3 ${XW+6} ${XH+6}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset=".45" stop-color="${g[1]}"/><stop offset=".7" stop-color="${g[2]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient></defs><path d="${xpPath(XW,XH,22,14,back)}" fill="#0C0C0D" stroke="url(#${id})" stroke-width="${g[3]}"/></svg>`};
const xClip=back=>`clip-path:path('${xpPath(XW-12,XH-12,18,10,back)}')`;
const SPX={
 me:[{k:'surfing',n:'Surf',pr:'Loisir',niv:'Intermédiaire',fr:'2 fois / sem.',ex:'6 ans',pg:'En progrès',ob:'Passer au shortboard',car:[['Position','Goofy'],['Vague préférée','Gauche'],['Mon rituel','Un café à la jetée avant de me mettre à l’eau.']],eq:[['Planche','Mayhem','pexels_13670636',0,86,'2022'],['Combinaison','Quiksilver','',0,60,'2023'],['Leash','Oxbow','',1,86,'2022']]},
  {k:'padel',n:'Padel',pr:'Loisir',niv:'Débutant',fr:'1 fois / sem.',ex:'1 an',pg:'En progrès',ob:'Premier tournoi loisir',car:[['Côté préféré','Gauche'],['Coup fort','Bandeja'],['Mon rituel','Un café avant, une revanche après.']],eq:[['Raquette','Nox','eq_raquette',0,14,'2025'],['Sac','Head Tour','',0,0,''],['Chaussures','Trail','eq_chaussures',0,30,'']],club:'c1',lic:1},
  {k:'running',n:'Running',pr:'Loisir',niv:'Intermédiaire',fr:'3 fois / sem.',ex:'4 ans',pg:'Stable',ob:'Semi de Biarritz',car:[['Distance préférée','10 km']],eq:[['Chaussures','Trail','eq_chaussures',0,52,'2024']]},
  {k:'yoga',n:'Yoga',pr:'Loisir',niv:'Tous niveaux',fr:'1 fois / sem.',ex:'2 ans',pg:'En progrès',ob:'Tenir le corbeau',car:[['Style','Vinyasa']],eq:[]}],
 d1:[{k:'padel',n:'Padel',pr:'Compétiteur',niv:'Confirmé',fr:'3 fois / sem.',ex:'8 ans',pg:'En progrès',ob:'Monter en P250',car:[['Côté préféré','Droite'],['Coup fort','Vibora']],eq:[['Raquette','Nox','eq_raquette',1,41,'2023']],club:'c1',pal:[['1er','Tournoi P100','Anglet, oct. 2025'],['Top 4','Demi-finale, tournoi du club','déc. 2025']]},
  {k:'beach-volleyball',n:'Beach-volley',pr:'Loisir',niv:'Intermédiaire',fr:'1 fois / sem.',ex:'3 ans',pg:'Stable',ob:'Jouer tout l’été',car:[['Poste','Défense']],eq:[['Ballon','Mikasa','eq_ballon',1,23,'2024']]}]};
const POSTS={
 me:[{im:'post_bodysurf',k:'Surf',t:'Première vraie gauche à la Côte des Basques ce matin, avec Ane.',d:'Dim. 6 déc.',sk:14},
  {im:'post_padel_femme',k:'Padel',t:'Deuxième partie de la semaine, la bandeja commence à rentrer.',d:'Jeu. 3 déc.',sk:9},
  {im:null,k:'Yoga',t:'Yoga face à l’océan avec la Ville de Biarritz. On y retourne dimanche.',d:'Dim. 29 nov.',sk:11},
  {im:'post_run_piste',k:'Running',t:'Fractionné sur la piste, 6 fois 400 m.',d:'Mar. 24 nov.',sk:6}],
 d1:[{im:'post_padel_coup',k:'Padel',t:'Tournoi du club samedi, on passe en demi-finale.',d:'Sam. 5 déc.',sk:21},
  {im:null,k:'Beach-volley',t:'Dernier 2 contre 2 au soleil à la Grande Plage avant l’hiver.',d:'Dim. 29 nov.',sk:15},
  {im:'post_padel_duo',k:'Padel',t:'Nouveau partenaire de double, ça promet.',d:'Mer. 25 nov.',sk:8}]};
const GALS={me:['post_run_rue',u('u19'),sp('surfing'),'post_run_course',sp('yoga'),sp('padel')],d1:[u('u08'),sp('beach-volleyball'),'post_padel_coup',sp('padel')]};
const gi=s=>s.startsWith('img/')?s:IMG+s+'.jpg';
const pSp=x=>SPX[x.id]||fSports(x).filter(s=>s.k).map(s=>({k:s.k,n:s.n}));
const pSub=x=>[x.age?x.age+' ans':'',x.v,'France'].filter(Boolean).join(' · ');
function fXP(d,cls='',o={}){const st=fStat(d),s=o.s||1,spo=o.sport,sps=pSp(d),nm=d.n.replace(' ','<br>');
 const tiles=spo?[[spo.niv||'·','niveau'],[spo.fr||'·','fréquence'],[spo.ex||'·','expérience']]:[[d.ab,'abonnés'],[sps.length,sps.length>1?'sports':'sport'],[(CL.filter(c=>sps.some(z=>z.club===c.id)).length)||'·','club']];
 const front=`<div class="xf fr">${xpSvg(st,0)}<div class="xcl" style="${xClip(0)}"><div class="xph" style="${bg(spo?sp(spo.k):u(d.i))}"></div>
  <img class="xlg" src="${IMG}tab_profile_active.svg" alt=""><b class="xtag xn lv"><small>LVL</small>${npart(d,'')}</b>
  <div class="xnm"><b>${d.n}</b><span>${spo?spo.n+' • ':''}${pSub(d).replace(/ · /g,' • ')}</span></div>
  <div class="xtl">${tiles.map(([v,l])=>`<div><b class="${String(v).length>5?'lg':''}">${v}</b><small>${l}</small></div>`).join('')}</div></div></div>`;
 const backIn=spo?`<div class="xbk"><div class="xcar">${(spo.car||[]).map(([l,v])=>`<div><small>${l}</small><b>${v}</b></div>`).join('')}<div><small>Objectif</small><b>${spo.ob||''}</b></div></div><div class="xeq">${(spo.eq||[]).map(([l,v])=>`<div><small>${l}</small><b>${v}</b></div>`).join('')}</div></div>`
  :`<div class="xbk sp">${sps.slice(0,4).map(z=>`<div><i style="${bg(sp(z.k))}"></i><b>${z.n}</b><small>${z.niv||''}</small></div>`).join('')}</div>`;
 const back=`<div class="xf bk">${xpSvg(st,1)}<div class="xcl" style="${xClip(0)};transform:scaleX(-1)"><div class="xun" style="transform:scaleX(-1);position:absolute;inset:0"><b class="xtag l">${spo?'Expérience':'Sports'}</b>${backIn}</div></div></div>`;
 return `<div class="xpz ${cls}" style="--s:${s};width:${Math.round(XW*s)}px;height:${Math.round(XH*s)}px">${d.type==='dispo'&&o.dispo!==0&&s>=.9?`<span class="xdsp" style="left:${Math.round(10*s)}px;top:${Math.round(3*s)}px;font-size:${(8.5*Math.max(s,.9)).toFixed(1)}px"><i></i>Dispo</span>`:''}<div class="xpc st${STW.indexOf(st)}" ${o.flip?'data-act="xflip"':''}><div class="xin">${front}${o.flip?back:''}</div></div></div>`}

/* ===== Profil, trois UX (atelier, banque d'idées 7 ter : XP Card en héros, sports en onglets, journal) =====
   Mon profil : je contribue (Modifier, Dispo, +). Le profil d'un autre : je le lis (Suivre, Contacter, En commun). */
S.pfk=S.pfk||{};S.pft=S.pft||{};S.p3k=S.p3k||{};
const SUIV=['d1','d4','d2','d3'];
const spark='<svg viewBox="0 0 40 38" class="spk"><path d="M23.4277 4.63098L21.0056 14.0468C20.8889 14.5853 20.4511 14.893 19.9988 14.893C19.5319 14.893 19.1088 14.5853 18.9921 14.0468L16.5846 4.63098C16.5116 4.35405 16.4824 4.03096 16.4824 3.72325C16.4824 1.61546 18.0582 0 19.9988 0C21.9394 0 23.5152 1.61546 23.5152 3.72325C23.5152 4.03096 23.486 4.35405 23.4277 4.63098Z"/><path d="M16.1373 22.2383L9.41213 29.1427C8.71694 29.8269 7.84039 30.2002 6.91851 30.2002C4.83294 30.2002 3.24609 28.4585 3.24609 26.4214C3.24609 24.6797 4.37956 23.2024 6.02686 22.7981L15.0794 20.31C15.7142 20.1545 16.3036 20.4811 16.4547 21.0875C16.5454 21.5229 16.4245 21.9584 16.1373 22.2383Z"/><path d="M33.1741 30.2002C32.1917 30.2002 31.285 29.7816 30.5898 29.0841L23.8646 22.2019C23.5774 21.9229 23.4565 21.5199 23.5472 21.1169C23.6983 20.4658 24.2877 20.1558 24.8922 20.3108L34.0053 22.8219C35.6979 23.2714 36.7558 24.6975 36.7558 26.4335C36.7558 28.4951 35.0934 30.2002 33.1741 30.2002Z"/><path d="M34.5536 14.6397L23.7407 18.9284C22.489 19.4 21.7652 20.638 21.916 21.9496L23.6352 33.1798C23.6653 33.3419 23.6804 33.5335 23.6804 33.6809C23.6804 35.6999 22.0064 37.2327 20.046 37.2327C17.9347 37.2327 16.2456 35.4052 16.4266 33.3272L18.0252 21.9054C18.191 20.579 17.4973 19.2968 16.2456 18.8989L5.5836 14.6839C4.09061 14.1534 3.24609 12.8712 3.24609 11.3827C3.24609 9.3636 4.88989 7.86035 6.82021 7.86035C7.64965 7.86035 8.43384 8.15511 9.08231 8.65619L18.1156 15.5534C18.6585 15.9956 19.3523 16.2019 20.0309 16.2019C20.7397 16.2019 21.4032 15.9661 21.9763 15.5387L30.9794 8.61198C31.6128 8.09615 32.397 7.86035 33.136 7.86035C35.1266 7.86035 36.7553 9.42255 36.7553 11.3827C36.7553 12.9154 35.8656 14.1386 34.5536 14.6397Z"/></svg>';
const plus='<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
const pPost=(p,x)=>`<article class="pp ${p.im?'':'tx'}">${p.im?`<i style="${bg(gi(p.im))}">${p.score&&PISTE!=='carte'?`<em class="psc">${p.score}</em>`:''}</i>${p.score&&PISTE==='carte'?`<span class="p2sc">${p.score}</span>`:''}`:''}<div>${p.t?`<p>${p.t}</p>`:''}${!p.im&&p.score?`<p class="psc2">${p.score}</p>`:''}<footer><span>${p.k} · ${p.d}</span><em>${spark}${p.sk}</em></footer></div></article>`;
function pPosts(x,mine,k){const ps=(POSTS[x.id]||[]).filter(p=>!k||p.k===k);const col=[[],[]];ps.forEach((p,i)=>col[i%2].push(pPost(p,x)));
 if(mine)col[1].unshift(`<button class="pp add" data-act="raconte">${plus}<b>Raconter une activité</b><small>Une photo, une phrase</small></button>`);
 return ps.length||mine?`<div class="ppg"><div>${col[0].join('')}</div><div>${col[1].join('')}</div></div>`:`<p class="pempty">Pas encore d’activité racontée.</p>`}
const pSuiv=()=>`<div class="psv">${SUIV.map(id=>{const d=byId(id);return `<button data-open="${id}"><i style="${bg(u(d.i))}"></i><span>${d.n.split(' ')[0]}</span></button>`}).join('')}<button class="more"><i>+6</i><span>Voir tout</span></button></div>`;
const pCom=x=>`<div class="pcom">${wStack(['u01','u03','u06'],3)}<span><b>Ane, Peio et Inès</b> le suivent aussi</span></div>`;
const IEDIT='<svg viewBox="12 12 21 18"><path d="M21.6357 26.5908H27.6357"/><path d="M25.0776 15.0297C25.3586 14.7487 25.7398 14.5908 26.1372 14.5908C26.5347 14.5908 26.9158 14.7487 27.1968 15.0297C27.4779 15.3108 27.6357 15.6919 27.6357 16.0893C27.6357 16.4868 27.4779 16.8679 27.1968 17.1489L18.7186 25.6279C18.5506 25.7959 18.343 25.9187 18.115 25.9851L16.0875 26.5767C16.0268 26.5944 15.9624 26.5955 15.9011 26.5798C15.8398 26.5641 15.7839 26.5322 15.7391 26.4874C15.6944 26.4427 15.6625 26.3867 15.6468 26.3255C15.6311 26.2642 15.6321 26.1998 15.6499 26.139L16.2414 24.1116C16.3079 23.8838 16.4308 23.6765 16.5986 23.5087L25.0776 15.0297Z"/></svg>';
const pSec=(t,r='')=>fSec(t,r);
/* ===== Profil, refonte (10/12 nuit) : on part du profil de l'app (EXPORT_PAGE_APP + arborescence v1.7) =====
   Tout ce que fait l'app reste : Modifier par zone, + Ajouter, Créer, Voir tout chez les autres, XP Card, Paramètres.
   Piste 1 : le profil pour jouer. Piste 2 : le profil en tiroir, par onglets. Piste 3 : le profil en pile. */
const PFX=id=>id==='me'?MEP:byId(id);
const SPOTS={me:[{k:'surfing',l:'l1',n:'Côte des Basques',lat:43.4728,lon:-1.5688,j:'Dim.',h:'8h'},{k:'padel',l:'l4',n:'Terrains de padel, Anglet',lat:43.4915,lon:-1.5218,j:'Mar.',h:'19h'},{k:'running',l:'l2',n:'Lac Marion',lat:43.4688,lon:-1.5462,j:'Jeu.',h:'7h'},{k:'yoga',n:'Plage de la Milady',lat:43.4630,lon:-1.5720,j:'Dim.',h:'10h'}],
 d1:[{k:'padel',l:'l4',n:'Terrains de padel, Anglet',lat:43.4915,lon:-1.5218,j:'Mar.',h:'19h'},{k:'beach-volleyball',n:'Grande Plage',lat:43.4840,lon:-1.5590,j:'Sam.',h:'15h'}]};
const spotOf=(x,k)=>(SPOTS[x.id]||[]).find(q=>q.k===k);const mineX=x=>x.id==='me';
const PV=()=>PISTE==='carte'?'p2':PISTE==='fusion'?'p3':'p1';
const NPART={me:{'':30,surfing:12,padel:8,running:7,yoga:3},d1:{'':52,padel:41,'beach-volleyball':11},d2:{'':34,running:34},d3:{'':27,'pelote-basque':27},d4:{'':41,surfing:41}};
const npart=(x,k='')=>(NPART[x.id]||{})[k]||'·';
const IFLIP='<svg viewBox="0 0 24 24"><path d="M4 11a8 8 0 0 1 14-4.9L20 8M20 3.5V8h-4.5M20 13a8 8 0 0 1-14 4.9L4 16M4 20.5V16h4.5"/></svg>';
const ICAM2='<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
const IHD='<svg viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/></svg>';
const IX='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const ICHK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const IXPC='<svg viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/></svg>';
const ST={me:{yoga:'legacy'}};
const stOf=(x,k)=>(ST[x.id]||{})[k]||'actif';
const stTag=()=>'';
/* en-tête de section : « Modifier » sur mon profil, « Voir tout » chez les autres */
const secE=(t,mine,ed,o={})=>fSec(t,mine?(ed?`<button class="pmod" data-open="ed:${ed}">${o.lab||'Modifier'}</button>`:''):(o.all?`<button class="pmod" data-open="${o.all}">Voir tout</button>`:''));
/* parties et events du profil : les cartes de l'Explore de chaque piste, telles quelles (10/12) */
const pAgC=(y,i)=>{const v=PV();if(!y)return '';
 if(v==='p1')return y.type==='event'?nTicket(y):nCardN(y);
 if(v==='p2')return gRow(y).replace('data-gsel=','data-open=');
 const T=['#F8E7DA','#DDE6FB','#EADFF6','#DCE7D4'];return y.type==='event'?dkEC(y,T[(i+1)%4]):dkPC(y,y.id==='p4'?'#700202':T[i%4],y.id==='p4')};
const pAgW=it=>{const v=PV();return `<div class="pagx ${v==='p1'?'wv-nuit nccl hz1':v==='p2'?'pgr':'pdk'}">${it.map(pAgC).join('')}</div>`};
const pAgRow=y=>{const isP=y.type==='partie',now=isP&&y.when==='now',j=(y.jour||'').split(' ');
 return `<button class="agrw ${isP?'':'ev'}" data-open="${y.id}"><span class="agw"><small>${now?'Auj.':j[0]}</small><b>${now?'':j[1]}</b></span><span class="agx"><small>${isP?y.sport:'Event officiel'} · ${y.h}</small><b>${isP?y.lieu:y.titre}</b><em>${isP?y.org.n+' propose · '+fFree(y):y.par+' · '+(y.max-y.ins)+' places'}</em></span>${arw}</button>`};
const pNext=y=>{if(!y)return '';if(1)return pAgW([y]);const isP=y.type==='partie',now=isP&&y.when==='now';
 return `<button class="pnx" data-open="${y.id}"><i style="${bg(sp(y.img||''))}"></i><span class="pnxb"><small>${now?'Aujourd’hui':y.jour} · ${y.h}</small><b>${isP?y.sport+' · '+y.lieu:y.titre}</b><em>${isP?y.org.n+' propose · '+fFree(y):y.par}</em></span><span class="pnxa">Voir${arw}</span></button>`};
const pSpList=(x,mine)=>`<div class="pspl">${pSp(x).map(z=>`<button class="psr" data-open="sp:${x.id}:${z.k}"><i style="${bg(sp(z.k))}"></i><span><b>${z.n}</b><small>${z.niv||''} · ${z.fr||''}</small></span><em>${npart(x,z.k)}<small>parties</small></em>${arw}</button>`).join('')}${mine?`<button class="psr add" data-open="ed:addsp"><i>${plus}</i><span><b>Ajouter un sport</b></span></button>`:''}</div>`;
const pSpApp=(x,mine,g)=>`<div class="asp ${g||''}">${pSp(x).map(z=>`<button class="asc" data-open="sp:${x.id}:${z.k}" style="${bg(sp(z.k))}"><b>${z.n}</b><span class="asf">${g?`<span class="ascn">${npart(x,z.k)} activités</span>`:''}${z.niv?`<em>${z.niv}</em>`:''}</span></button>`).join('')}${mine?`<button class="asc add" data-open="ed:addsp"><span>+</span><b>Ajouter</b></button>`:''}</div>`;
const pFeed=x=>{const ps=(POSTS[x.id]||[]).filter(p=>p.im);return ps.length?`<div class="pfeed">${ps.map(p=>`<article><i style="${bg(gi(p.im))}">${p.score&&PISTE!=='carte'?`<em class="psc">${p.score}</em>`:''}</i>${p.score&&PISTE==='carte'?`<span class="p2sc">${p.score}</span>`:''}<p>${p.t||''}</p><footer><span>${p.k} · ${p.d}</span><em>${spark}${p.sk}</em></footer></article>`).join('')}</div>`:''};
const pSpBands=(x,mine)=>`<div class="pband">${pSp(x).map((z,i)=>`<button class="pbd ${PCOL[i%4]}" data-open="sp:${x.id}:${z.k}"><span><b>${z.n}</b><small>${z.niv||''} · ${z.fr||''}</small><em>${npart(x,z.k)} activités</em></span><i style="${bg(sp(z.k))}"></i></button>`).join('')}${mine?`<button class="pbd add" data-open="ed:addsp">${plus}<b>Ajouter un sport</b></button>`:''}</div>`;
const myAg=()=>[byId('p3'),...[...P,...E].filter(y=>S.asked[y.id]&&y.id!=='p3')];
const pCreate=z=>`<div class="pcre"><button class="agadd" data-act="propose">${plus}Proposer une partie</button><button class="agadd o" data-open="ed:event${z?':'+z.k:''}">${plus}Créer un event</button></div>`;
const pAg=(x,mine,z,skip)=>{let it=mine?myAg():fRel(x);if(skip)it=it.slice(1);if(z)it=it.filter(y=>(y.sport||'')===z.n);
 return `${pAgW(it)}${mine?pCreate(z):`<button class="agadd" data-act="propose">${plus}Lui proposer une partie</button>`}`};
const pActC=(x,k)=>{const ps=(POSTS[x.id]||[]).filter(p=>!k||p.k===k);return ps.length?`<div class="pfeed">${ps.map(p=>`<article>${p.im?`<i style="${bg(gi(p.im))}">${p.score&&PISTE!=='carte'?`<em class="psc">${p.score}</em>`:''}</i>${p.score&&PISTE==='carte'?`<span class="p2sc">${p.score}</span>`:''}`:''}<p>${p.t||''}</p><footer><span>${p.k} · ${p.d}</span><em>${spark}${p.sk}</em></footer></article>`).join('')}</div>`:`<p class="pempty">Pas encore d’activité${k?' en '+k.toLowerCase():''}.</p>`};
const pTag=(x,mine)=>`<span class="pdtag"><i></i>Dispo${mine?'':' · à '+x.km}</span>`;
const pActs=(x,mine,v)=>mine?``:`<div class="pact"><button class="fbt ${v==='p1'?'w':''}" data-follow="${x.i}">Suivre</button><button class="fbt o" data-contact="${x.id}">Contacter</button></div>`;
const pGal=(x,mine)=>`<div class="pgal">${mine?`<button class="add" data-open="ed:gal" aria-label="Ajouter une photo">${plus}</button>`:''}${(GALS[x.id]||[u(x.i)]).slice(0,mine?5:6).map(s=>`<i style="${bg(gi(s))}"></i>`).join('')}</div>`;
const pClubs=(x,mine)=>{const cs=CL.filter(c=>pSp(x).some(z=>z.club===c.id));return `<div class="pcls">${cs.map(c=>`<button class="pclub" data-open="${c.id}"><i style="${bg(c.lg)}"></i><span><b>${c.nom}</b><small>${c.sport} · ${c.ville}</small></span>${arw}</button>`).join('')}${mine?`<button class="pclub add" data-open="ed:clubs">${plus}<span><b>Ajouter un club</b><small>Le club où tu joues</small></span></button>`:''}</div>`};
/* mes sports, comme dans l'app : une carte par sport avec son statut ; toucher ouvre la fiche */
const pSpCards=(x,mine)=>`<div class="pspc">${pSp(x).map(z=>`<button class="pskc" data-open="sp:${x.id}:${z.k}"><i style="${bg(sp(z.k))}">${stTag(x,z.k)}</i><b>${z.n}</b><small>${z.niv||''} · ${npart(x,z.k)} activités</small></button>`).join('')}${mine?`<button class="pskc add" data-open="ed:addsp"><i>${plus}</i><b>Ajouter</b><small>un sport</small></button>`:''}</div>`;
const xpBtn=(x,mine,k='')=>`<button class="pxpb" data-act="xbig" data-id="${x.id}" data-k="${k}">${IXPC}${k?'XP Card du sport':mine?'Ma XP Card':'Sa XP Card'}</button>`;
const pHead=(x,mine)=>mine?`<div class="fxbar pfbar"><div class="fxsb">${statusbar()}</div><button aria-label="Partager ma XP Card" class="r3" data-act="share">${I2.share}</button><button aria-label="Modifier mon profil" class="r2" data-open="ed:id">${IEDIT}</button><button aria-label="Paramètres" class="r" data-open="ed:param">${I.gear}</button></div>`:fBar();
/* la XP Card : ses faces se font défiler (points comme Instagram), le picto la retourne */
/* un profil = une XP Card + « Retourner », partout pareil (plus de traits) */
const xCar=(x,s)=>`<div class="rxp">${fXP(x,'hero',{s:1.25,flip:1})}<button class="rflip" data-rflip="1">${IFLIP}Retourner</button></div>`;
/* la XP Card : un petit trait par face, comme les stories */
document.addEventListener('scroll',e=>{const c=e.target;if(!c.classList||!c.classList.contains('xcar')||!c.id)return;const i=Math.round(c.scrollLeft/c.clientWidth);const b=c.parentNode.querySelector(`.xbars[data-for="${c.id}"]`);if(b)[...b.children].forEach((d,k)=>d.classList.toggle('on',k===i))},true);
document.addEventListener('click',e=>{const d=e.target.closest&&e.target.closest('[data-xbar]');if(!d)return;const w=d.parentNode,c=w.parentNode.querySelector('#'+w.dataset.for);if(c)c.scrollTo({left:c.clientWidth*d.dataset.xbar,behavior:'smooth'})});

/* ===== la fiche sport, la même sur les trois pistes (d'après la fiche surf de l'app) ===== */
const spWhere=(x,z)=>{const q=spotOf(x,z.k);if(!q)return '';const me=mineX(x);const v=PV(),fn=(x.n||'').split(' ')[0],jj=({'Lun.':'lundi','Mar.':'mardi','Mer.':'mercredi','Jeu.':'jeudi','Ven.':'vendredi','Sam.':'samedi','Dim.':'dimanche'})[q.j]||q.j;
 if(v==='p1')return `<div class="spwh">${secE(me?'Ma semaine de '+z.n.toLowerCase():'Sa semaine de '+z.n.toLowerCase(),false)}<div class="wk1">${WD.map(([d,n])=>`<div class="${d===q.j?'on':''}"><small>${d.slice(0,3)}</small><b>${n}</b>${d===q.j?`<em>${q.h}</em>`:''}</div>`).join('')}</div><div class="wk1t"><b>${me?'Tu joues':fn+' joue'} souvent le ${jj} à ${q.h}</b><small>${q.n}</small></div>${me?'':`<button class="nbtn wide wk1b" data-act="propose">Le rejoindre ${jj}</button>`}</div>`;
 if(v==='p3')return `<div class="spwh">${secE(me?'Mon spot':'Son spot',false)}<button class="sp3w" ${q.l?`data-open="${q.l}"`:''}><small>${me?'Tu y es':fn+' y est'} souvent le ${jj}</small><b>${q.h}</b><span>${q.n}</span>${arw}</button></div>`;

 return `<div class="spwh">${secE(me?'Où je joue':'Où '+(x.n||'').split(' ')[0]+' joue',false)}<button class="spwc" ${q.l?`data-open="${q.l}"`:''}>${q.lat?mapTile({...q,img:u(x.i||'u19')},350,200,'spwm'):''}<span class="spwt"><b>${q.n}</b><small>Souvent le ${({'Lun.':'lundi','Mar.':'mardi','Mer.':'mercredi','Jeu.':'jeudi','Ven.':'vendredi','Sam.':'samedi','Dim.':'dimanche'})[q.j]||q.j} à ${q.h}</small></span>${arw}</button></div>`};
const spHead=(x,mine,z)=>`<div class="sph3"><i class="sp3p" style="${bg(sp(z.k))}"></i><div class="sp3b">${mine?'':`<small>${x.n}</small>`}<div class="sp3h"><h1>${z.n}</h1></div><p class="sp3s">${z.pr||'Loisir'} · ${npart(x,z.k)} activités</p><div class="tot3">${[['Fréquence',z.fr],['Niveau',z.niv],['Objectif',z.ob]].map(([l,v])=>`<div><b>${v||'·'}</b><small>${l}</small></div>`).join('')}</div></div></div>
 ${spWhere(x,z)}`;
function sportBody(x,mine,z){const club=CL.find(c=>c.id===z.club);const seen=mine?myAg():fRel(x);const pts=P.filter(p=>p.sport===z.n&&!seen.includes(p));
 return `${secE('Caractéristiques',mine,'car:'+z.k)}<div class="pcar">${(z.car||[]).map(([l,v],i)=>`<div class="c${i%3}"><small>${l}</small><b>${v}</b></div>`).join('')}${mine?`<button class="cadd" data-open="ed:car:${z.k}">${plus}Ajouter</button>`:''}</div>
 ${club||mine?secE('Club',mine,club?'clubs':'')+(club?`<div class="pclr"><button class="pclub" data-open="${club.id}"><i style="${bg(club.lg)}"></i><span><b>${club.nom}</b><small>${club.ville}</small></span>${arw}</button></div>`:`<button class="pclub add" data-open="ed:clubs">${plus}<span><b>Ajouter ton club</b><small>Le club où tu joues</small></span></button>`):''}
 ${secE('Équipements',mine,'eq:'+z.k)}<div class="peq2">${(z.eq||[]).map(([l,v,im])=>`<div class="eqc">${im?`<i style="${bg(IMG+im+'.jpg')}"></i>`:''}<small>${l}</small><b>${v}</b></div>`).join('')}${mine?`<button class="eqc add" data-open="ed:eq:${z.k}">${plus}<b>Ajouter</b></button>`:''}</div>
 ${secE(mine?'Mes activités':'Ses activités',false)}${pActC(x,z.n)}
 ${secE(mine?'Mes parties de '+z.n.toLowerCase():'Ses parties de '+z.n.toLowerCase(),false)}${pAg(x,mine,z)}
 ${pts.length?secE('Parties de '+z.n.toLowerCase()+' autour',false)+`${pAgW(pts)}`:''}`}

/* ===== Fiche sport : trois fonctionnements (10/12)
   P1 mon historique : frise des parties et activités de ce sport.
   P2 jouer ensemble : qui y joue près de toi, prochaines parties, ce qui vous rapproche.
   P3 la carte du sport : XP Card sport qu'on retourne, puis la galerie du sport. ===== */
const spDay=d=>{const m=(d||'').match(/(\d+)\s+([a-zéû]+\.?)\s*$/i);return m?[m[1],m[2]]:['·',d||'']};
const spChips=(z,mine)=>`<div class="spch">${(z.car||[]).map(([l,v])=>`<span><small>${l}</small><b>${v}</b></span>`).join('')}${mine?`<button data-open="ed:car:${z.k}">${plus}</button>`:''}</div>`;

/* caractéristiques et équipements, un usage par piste (options : référentiel quand il existe, sinon exemple) */
const CARQ={padel:{'Côté préféré':['Gauche','Droite','Les deux'],'Coup fort':['Bandeja','Vibora','Smash','Lob']},surfing:{'Position':['Regular','Goofy'],'Vague préférée':['Gauche','Droite','Les deux']},running:{'Distance préférée':['5 km','10 km','Semi','Marathon']},yoga:{'Style':['Hatha','Vinyasa','Yin']},'beach-volleyball':{'Poste':['Défense','Bloc','Les deux']}};
const carV=(z,l)=>((z.car||[]).find(c=>c[0]===l)||[])[1];
const SIDE={Gauche:'g',Droite:'d','Les deux':'b'};
function spSchema(z){const k=z.k;
 if(k==='padel'){const c=SIDE[carV(z,'Côté préféré')]||'';return `<svg class="schm" viewBox="0 0 200 130" aria-hidden="true"><rect x="30" y="4" width="140" height="122" rx="8" fill="#232227"/><line x1="24" y1="65" x2="176" y2="65" stroke="#FAF0E5" stroke-opacity=".6" stroke-width="3"/><line x1="30" y1="22" x2="170" y2="22" stroke="#FAF0E5" stroke-opacity=".2"/><line x1="30" y1="108" x2="170" y2="108" stroke="#FAF0E5" stroke-opacity=".2"/><line x1="100" y1="65" x2="100" y2="108" stroke="#FAF0E5" stroke-opacity=".2"/>${c==='g'||c==='b'?'<rect x="33" y="68" width="65" height="55" rx="6" fill="#B3261E"/>':''}${c==='d'||c==='b'?'<rect x="102" y="68" width="65" height="55" rx="6" fill="#B3261E"/>':''}<text x="100" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#FAF0E5" fill-opacity=".45" font-family="Roboto,sans-serif">FILET</text></svg><span class="schl">${c==='b'?'Joue des deux côtés':c?'Joue côté '+(c==='g'?'gauche':'droit'):''}</span>`}
 if(k==='surfing'){const v=carV(z,'Vague préférée'),l=v==='Gauche';return `<svg class="schm" viewBox="0 0 200 120" aria-hidden="true"><rect width="200" height="120" rx="8" fill="#232227"/><path d="${l?'M190 96 C150 96 120 92 96 70 C78 54 70 30 92 22 C108 16 116 34 104 44':'M10 96 C50 96 80 92 104 70 C122 54 130 30 108 22 C92 16 84 34 96 44'}" fill="none" stroke="#FAF0E5" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/><path d="${l?'M150 84 L60 84':'M50 84 L140 84'}" stroke="#B3261E" stroke-width="4" stroke-linecap="round"/><path d="${l?'M72 74 L58 84 L72 94':'M128 74 L142 84 L128 94'}" fill="none" stroke="#B3261E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="schl">${v?'Surfe les '+(v==='Les deux'?'gauches et les droites':v.toLowerCase()+'s'):''}</span>`}
 if(k==='beach-volleyball'){const v=carV(z,'Poste');return `<svg class="schm" viewBox="0 0 200 120" aria-hidden="true"><rect x="10" y="6" width="180" height="108" rx="8" fill="#2A2520"/><line x1="100" y1="2" x2="100" y2="118" stroke="#FAF0E5" stroke-opacity=".6" stroke-width="3"/>${v!=='Bloc'?'<rect x="12" y="8" width="52" height="104" rx="6" fill="#B3261E"/>':''}${v!=='Défense'?'<rect x="68" y="8" width="30" height="104" rx="6" fill="#B3261E" fill-opacity="'+(v==='Bloc'?1:.55)+'"/>':''}</svg><span class="schl">${v==='Bloc'?'Joue au filet':v==='Défense'?'Joue en défense, au fond':'Filet et défense'}</span>`}
 return ''}
function spCE(x,mine,z,club,mz){const v=PV(),car=z.car||[],eq=z.eq||[],fn=(x.n||'').split(' ')[0];
 const same=(l,val)=>mz&&(mz.car||[]).some(([a,b])=>a===l&&b===val);
 const addEq=mine?`<button class="eqx add" data-open="ed:eq:${z.k}">${plus}<b>Ajouter</b></button>`:'';
 if(v==='p1'){const sc=spSchema(z);
  const car1=`${secE(mine?'Mon style de jeu':'Son style de jeu',mine,'car:'+z.k)}<div class="cs1">${sc?`<div class="cs1s">${sc}</div>`:''}${car.filter(([l])=>!(sc&&l===({padel:'Côté préféré',surfing:'Vague préférée','beach-volleyball':'Poste'})[z.k])).map(([l,val])=>`<div class="cs1r"><small>${l}</small><b>${val}</b>${same(l,val)?'<em class="ctoi">Comme toi</em>':''}</div>`).join('')}${mine&&!car.length?`<button class="cs1r add" data-open="ed:car:${z.k}">${plus}Dis comment tu joues</button>`:''}</div>`;
  const eq1=eq.length||mine?`${secE(mine?'Dans mon sac':'Dans son sac',mine,'eq:'+z.k)}<div class="eq1">${eq.map(([l,val,im],i)=>`<div class="eqx${i===0?' big':''}"><i style="${bg(im?IMG+im+'.jpg':sp(z.k))}"></i><span><small>${l}</small><b>${val}</b></span></div>`).join('')}${addEq}</div>`:'';
  return {car:car1,eq:eq1}}
 if(v==='p2'){const mc=mz&&carV(mz,'Côté préféré'),hc=carV(z,'Côté préféré');
  const comp=!mine&&mc&&hc&&mc!==hc&&mc!=='Les deux'&&hc!=='Les deux';
  const duo=comp?`<div class="cs2d"><div class="cs2a"><i style="${bg(u('u19'))}"></i><i style="${bg(u(x.i))}"></i></div><b>Vous êtes complémentaires en double</b><p>${fn} joue à ${hc==='Droite'?'droite':'gauche'}, toi à ${mc==='Droite'?'droite':'gauche'}.</p><button class="nbtn k wide" data-act="propose">Lui proposer un double</button></div>`:'';
  const car2=`${secE('Caractéristiques',mine,'car:'+z.k)}${duo}<div class="cs2">${car.map(([l,val])=>`<div class="cs2r"><small>${l}</small><b>${val}</b>${same(l,val)?'<em class="ctoi">Comme toi</em>':''}</div>`).join('')}${mine?`<p class="cs2h">Ça sert à te proposer des partenaires qui te complètent.</p>`:''}</div>`;
  const eq2=eq.length||mine?`${secE('Équipements',mine,'eq:'+z.k)}<div class="eq2">${eq.map(([l,val,im,pr],i)=>`<div class="eq2r"><i style="${bg(im?IMG+im+'.jpg':sp(z.k))}"></i><span><b>${l} ${val}</b><small>${pr?(mine?'Tu peux la prêter':fn+' peut la prêter'):(mine?'Prêter à un débutant ?':'')}</small></span>${mine?`<button class="tgl${pr?' on':''}" data-act="pret" aria-pressed="${pr?'true':'false'}" aria-label="Je peux prêter : ${l}"><i></i></button>`:pr?`<button class="eq2b" data-contact="${x.id}">Demander</button>`:''}</div>`).join('')}${mine?`<button class="eq2r add" data-open="ed:eq:${z.k}"><i>${plus}</i><span><b>Ajouter un équipement</b></span></button>`:''}</div>`:'';
  return {car:car2,eq:eq2}}
 const Q=CARQ[z.k]||{},T=['t0','t1','t2'];
 const car3=mine?`${secE('Comment tu joues',false)}<div class="cs3q">${Object.entries(Q).map(([q,opts])=>`<div class="cs3row"><small>${q}</small><div class="cs3o">${opts.map(o=>`<button class="${carV(z,q)===o?'on':''}" data-act="carpk" data-q="${q}" data-k="${z.k}" aria-pressed="${carV(z,q)===o}">${o}</button>`).join('')}</div></div>`).join('')}</div>`
  :`${secE('Comment '+fn+' joue',false)}<div class="cs3">${car.map(([l,val],i)=>`<div class="${T[i%3]}"><small>${l}</small><b>${val}</b>${same(l,val)?'<em class="ctoi">Comme toi</em>':''}</div>`).join('')}</div>`;
 const eq3=eq.length||mine?`${secE(mine?'Ma collection':'Sa collection',mine,'eq:'+z.k)}<div class="eq3">${eq.map(([l,val,im,pr,n,d],i)=>`<div class="eq3c ${T[i%3]}"><i style="${bg(im?IMG+im+'.jpg':sp(z.k))}"></i><span><small>${l}</small><b>${val}</b><em>${n?n+' parties':''}${d?' · depuis '+d:''}</em></span></div>`).join('')}${mine?`<button class="eq3c add" data-open="ed:eq:${z.k}">${plus}<b>Ajouter</b></button>`:''}</div>`:'';
 return {car:car3,eq:eq3}}
const spBlk=(x,mine,z)=>{const club=CL.find(c=>c.id===z.club);const mz=mine?null:(SPX.me||[]).find(s=>s.k===z.k);const same=(l,v)=>mz&&(mz.car||[]).some(([a,b])=>a===l&&b===v);
 const B0={car0:`${secE('Caractéristiques',mine,'car:'+z.k)}<div class="pcar">${(z.car||[]).map(([l,v],i)=>`<div class="c${i%3}">${same(l,v)?'<em class="ctoi">Comme toi</em>':''}<small>${l}</small><b>${v}</b></div>`).join('')}${mine?`<button class="cadd" data-open="ed:car:${z.k}">${plus}Ajouter</button>`:''}</div>`,
 club:club||mine?secE('Club',mine,club?'clubs':'')+(club?`<div class="pclr"><button class="pclub" data-open="${club.id}"><i style="${bg(club.lg)}"></i><span><b>${club.nom}</b><small>${club.ville}</small></span>${arw}</button></div>`:`<button class="pclub add" data-open="ed:clubs">${plus}<span><b>Ajouter ton club</b><small>Le club où tu joues</small></span></button>`):'',
 eq0:`${secE('Équipements',mine,'eq:'+z.k)}<div class="peq2">${(z.eq||[]).map(([l,v,im])=>`<div class="eqc">${im?`<i style="${bg(IMG+im+'.jpg')}"></i>`:''}<small>${l}</small><b>${v}</b></div>`).join('')}${mine?`<button class="eqc add" data-open="ed:eq:${z.k}">${plus}<b>Ajouter</b></button>`:''}</div>`};return Object.assign(B0,spCE(x,mine,z,club,mz))};
function spBody1(x,mine,z){const ps=(POSTS[x.id]||[]).filter(p=>p.k===z.n),ag=(mine?myAg():fRel(x)).filter(p=>p.sport===z.n),nmz=z.n.toLowerCase();
 const rows=ps.map(p=>{const [n,m]=spDay(p.d);const rel=/Aujourd|Hier/.test(p.d||'');return `<article class="shr"><span class="shdt">${rel?`<b class="w">${p.d.replace('Aujourd’hui','Auj.')}</b>`:`<b>${n}</b><small>${m}</small>`}</span><i style="${bg(p.im?gi(p.im):sp(z.k))}"></i><span class="shx"><b>${p.t||z.n}</b><span class="shm">${p.score?`<em>${p.score}</em>`:''}<small>${spark}${p.sk}</small></span></span></article>`});
 const B=spBlk(x,mine,z);return `${B.car}${B.club}${B.eq}
 ${secE('À venir',false)}${ag.length?pAgW(ag):''}${mine?pCreate(z):`<button class="agadd pnew" data-act="propose">${plus}Lui proposer une partie de ${nmz}</button>`}
 ${secE('Historique',false)}<div class="shl">${rows.join('')||`<p class="pempty">Pas encore d’activité en ${nmz}.</p>`}</div>`}
function spBody2(x,mine,z){const B=spBlk(x,mine,z);const nmz=z.n.toLowerCase(),seen=mine?myAg():fRel(x);
 const ppl=D.filter(d=>d.id!==x.id&&d.s.toLowerCase().includes(nmz));P.filter(p=>p.sport===z.n).forEach(p=>p.inn.forEach(i=>{if(i!=='u19'&&NAMES[i]&&!ppl.some(d=>d.i===i))ppl.push({i,n:NAMES[i],s:z.n,km:p.km})}));
 const pts=P.filter(p=>p.sport===z.n);
 const mz=mine?null:(SPX.me||[]).find(s=>s.k===z.k);
 const same=([l,v])=>mz&&(mz.car||[]).some(([l2,v2])=>l2===l&&v2===v);
 return `${spotOf(x,z.k)?'':''}
 ${mine?secE('Ils jouent au '+nmz+' près de toi',false):''}
 ${mine?`<div class="s2pl spp">${ppl.map(d=>`<article class="s2pc" ${d.id?`data-open="${d.id}"`:''}><i style="${bg(u(d.i))}"></i><b>${d.n}</b><small>${d.s}</small><span class="km">${rc(d.v)}</span><button class="s2fol" data-follow="${d.i}">Suivre</button></article>`).join('')}</div>`
  :''}
 ${secE('Prochaines parties de '+nmz,false)}${pAgW(pts)}
 <button class="agadd pnew" data-act="propose">${plus}${mine?'Proposer une partie de '+nmz:'Lui proposer une partie de '+nmz}</button>
 ${B.car}${B.club}${B.eq}${secE(mine?'Mes activités':'Ses activités',false)}${pActC(x,z.n)}`}
function spView3(x,mine,z){const ps=(POSTS[x.id]||[]).filter(p=>p.k===z.n&&p.im);
 return `<div class="sp3x"><div class="sp3xc">${fXP(x,'hero',{s:1.18,flip:1,sport:z})}</div><p class="sp3xh">Touche la carte pour la voir au dos</p></div>
 ${spWhere(x,z)}
 ${(B=>B.car+B.club+B.eq)(spBlk(x,mine,z))}
 ${secE('Galerie '+z.n.toLowerCase(),mine,'gal')}<div class="sp3g">${ps.map(p=>`<i style="${bg(gi(p.im))}">${p.score?`<em>${p.score}</em>`:''}</i>`).join('')}${mine?`<button data-act="raconte">${plus}</button>`:''}</div>
 ${secE(mine?'Mes parties':'Ses parties',false)}${pAg(x,mine,z)}`}

/* ===== FICHE SPORT v3 : un ordre commun (parties, jeu, palmarès, club, équipement, activités), une direction par piste ===== */
const DAYF={'Lun.':'lundi','Mar.':'mardi','Mer.':'mercredi','Jeu.':'jeudi','Ven.':'vendredi','Sam.':'samedi','Dim.':'dimanche'};
const longV=v=>(v||'').length>9;
const rk=b=>{const m=(b||'').match(/^(\d+)(er|e|re|ème)$/);return m?`${m[1]}<sup>${m[2]}</sup>`:b};
function spHero(x,mine,z){const v=PV(),n=npart(x,z.k),nm=mine?'':`<small class="hxn">${x.n}</small>`;
 if(v==='p1')return `<div class="hx1"><i class="hxg" style="${bg(sp(z.k))}"></i><i class="hxp" style="${bg(sp(z.k))}"></i><div class="hxb">${nm}<h1>${z.n}</h1>
  <div class="hxm"><div class="big"><b>${n}</b><small>parties jouées</small></div><div><b>${z.niv||'·'}</b><small>Niveau</small></div><div><b>${z.fr||'·'}</b><small>Fréquence</small></div>${z.ob?`<div class="w"><small>Objectif</small><b>${z.ob}</b></div>`:''}</div></div></div>`;
 if(v==='p2')return `<div class="hx2"><i class="hxp" style="${bg(sp(z.k))}"></i><div class="hxb">${nm}<h1>${z.n} <span>${n} parties</span></h1>
  <div class="hxc">${[z.pr,z.niv,z.fr].filter(Boolean).map(t=>`<span>${t}</span>`).join('')}</div>${z.ob?`<p class="hxo">Objectif : <b>${z.ob}</b></p>`:''}</div></div>`;
 return `<div class="hx3"><div class="hxr"><i style="${bg(sp(z.k))}"></i></div>${nm}<h1>${z.n}</h1>
  <div class="hxt"><div class="t0"><b>${n}</b><small>parties</small></div><div class="t1"><b>${z.niv||'·'}</b><small>niveau</small></div><div class="t2"><b>${(z.fr||'·').replace(' fois / sem.','×')}</b><small>par semaine</small></div></div>
  <button class="hxx" data-act="xbig" data-id="${x.id}" data-k="${z.k}">Voir ${mine?'ma':'sa'} XP Card</button></div>`}
function spParts(x,mine,z){const q=spotOf(x,z.k),fn=(x.n||'').split(' ')[0],nmz=z.n.toLowerCase();
 const it=(mine?myAg():fRel(x)).filter(p=>p.sport===z.n);
 const hab=q?`<p class="hab">${mine?'Tu joues':fn+' joue'} souvent le ${DAYF[q.j]||q.j} à ${q.h} · <b>${q.n}</b></p>`:'';
 return `${secE(mine?'Mes parties':'Ses parties',false)}${hab}${it.length?pAgW(it):''}${mine?pCreate(z):`<button class="agadd pnew" data-act="propose">${plus}Lui proposer une partie de ${nmz}</button>`}`}
function spJeu(x,mine,z){const v=PV(),car=z.car||[],fn=(x.n||'').split(' ')[0];const mz=mine?null:(SPX.me||[]).find(s=>s.k===z.k);
 const same=(l,val)=>mz&&(mz.car||[]).some(([a,b])=>a===l&&b===val);
 const mc=mz&&carV(mz,'Côté préféré'),hc=carV(z,'Côté préféré');const comp=!mine&&mc&&hc&&mc!==hc&&mc!=='Les deux'&&hc!=='Les deux';
 const duo=comp?`<div class="duo"><div class="duoa"><i style="${bg(u('u19'))}"></i><i style="${bg(u(x.i))}"></i></div><div><b>Vous êtes complémentaires en double</b><small>${fn} joue à ${hc.toLowerCase()}, toi à ${mc.toLowerCase()}.</small></div><button class="nbtn k" data-act="propose">Proposer</button></div>`:'';
 const ttl=secE(mine?'Comment je joue':'Comment '+fn+' joue',mine,'car:'+z.k);
 const add=mine?`<button class="jadd2" data-open="ed:car:${z.k}">${plus}<span>${car.length?'Ajouter':'Ton côté, ton coup fort, ton style'}</span></button>`:'';
 if(!car.length&&!mine)return '';
 if(v==='p2'){const duo2=comp?`<div class="duo2"><div class="duo2p"><figure><i style="${bg(u('u19'))}"></i><figcaption><b>${mc}</b><small>Toi</small></figcaption></figure><span class="duo2x">+</span><figure><i style="${bg(u(x.i))}"></i><figcaption><b>${hc}</b><small>${fn}</small></figcaption></figure></div><p>Vous êtes complémentaires en double</p><button class="nbtn k wide" data-act="propose">Lui proposer un double</button></div>`:'';
  const rest=car.filter(([l])=>!(comp&&l==='Côté préféré'));
  return `${ttl}${duo2}<div class="j2t">${rest.map(([l,val],i)=>`<div class="${longV(val)?'w':''}"><b>${val}</b><small>${l}</small>${same(l,val)?'<em class="ctoi">Comme toi</em>':''}</div>`).join('')}${add}</div>`}
 if(false)return `${ttl}${duo}<div class="j2">${car.map(([l,val])=>`<p><b>${val}</b> <span>${l.toLowerCase()}</span>${same(l,val)?' <em class="ctoi">Comme toi</em>':''}</p>`).join('')}${add}</div>`;
 const T=['t0','t1','t2'];
 return `${ttl}${duo}<div class="j${v==='p1'?1:3}">${car.map(([l,val],i)=>`<div class="${v==='p3'?T[i%3]:''}${(v==='p3'?(val||'').length>6:longV(val))?' w':''}"><small>${l}</small><b>${val}</b>${same(l,val)?'<em class="ctoi">Comme toi</em>':''}</div>`).join('')}${add}</div>`}
function spPal(x,mine,z){const v=PV(),pal=z.pal||[];if(!pal.length&&!mine)return '';
 const ttl=secE('Palmarès',mine,'pal:'+z.k);const add=mine?`<button class="jadd2" data-open="ed:pal:${z.k}">${plus}<span>Ajoute un résultat, un classement</span></button>`:'';
 return `${ttl}<div class="palx pv${v.slice(1)}">${pal.map(([b,l,d],i)=>`<div class="pr pr${i%3}"><i class="md md${i?1:0}"><b>${rk(b)}</b></i><span><strong>${l}</strong><small>${d}</small></span></div>`).join('')}${add}</div>`}
function spFiche(x,mine,z){const v=PV();if(v==='p1')return nfNuit(x,mine,z);if(v==='p2')return nfCreme(x,mine,z);if(v==='p3')return p3SportInline(x,mine,z);const B=spBlk(x,mine,z);const ps=(POSTS[x.id]||[]).filter(p=>p.k===z.n&&p.im);
 const act=v==='p3'?`${secE('Galerie '+z.n.toLowerCase(),mine,'gal')}<div class="sp3g">${ps.map(p=>`<i style="${bg(gi(p.im))}">${p.score?`<em>${p.score}</em>`:''}</i>`).join('')}${mine?`<button data-act="raconte">${plus}</button>`:''}</div>`:`${secE(mine?'Mes activités':'Ses activités',false)}${pActC(x,z.n)}`;
 return `${spHero(x,mine,z)}${spParts(x,mine,z)}${spJeu(x,mine,z)}${spPal(x,mine,z)}${B.club}${B.eq}${act}`}
function sportView(x,mine,k){const z=pSp(x).find(s=>s.k===k)||{};const v=PV();
 const cls=`view fx pf spv ${v} ${v==='p1'?'fxn fxn2':v==='p2'?'fxg':'fzxp'}`;
 return `<section class="${cls} off" data-v="sp-${x.id}-${k}" data-tt="${v==='p1'?z.n:x.n}">${mine?`<div class="fxbar pfbar"><div class="fxsb">${statusbar()}</div><button data-act="back" aria-label="Retour">${I.back}</button><button class="r2" data-act="share" aria-label="Partager">${I2.share}</button><button class="r" data-open="ed:sp:${k}" aria-label="Modifier mon ${(z.n||'').toLowerCase()}">${IEDIT}</button></div>`:fBar()}<div class="pfb">${spFiche(x,mine,z)}</div></section>`.replace(/(<div class="nzdock">.*?<\/div>)(<\/div><\/section>)$/s,'</div>$1</section>')}

const WD=[['Lun.',7],['Mar.',8],['Mer.',9],['Jeu.',10],['Ven.',11],['Sam.',12],['Dim.',13]];
function pWeek(x,mine){const ag=mine?myAg():fRel(x);const fn=x.n.split(' ')[0];
 return `<div class="pwk">${WD.map(([d,n])=>{const hab=(SPOTS[x.id]||[]).filter(q=>q.j===d),pts=ag.filter(y=>(y.when==='now'&&d==='Jeu.')||(y.jour||'').startsWith(d));
  return `<div class="pwd ${hab.length||pts.length?'':'off'}"><small>${d.slice(0,3)}</small><b>${n}</b>${pts.map(y=>`<button class="pws p" data-open="${y.id}"><i style="${bg(sp(y.img||''))}"></i>${y.h}</button>`).join('')}${hab.map(q=>`<button class="pws" data-act="propose"><i style="${bg(sp(q.k))}"></i>${q.h}</button>`).join('')}${!hab.length&&!pts.length?`<button class="pws e" data-act="propose" aria-label="Proposer une partie ${d}">${plus}</button>`:''}</div>`}).join('')}</div>
 <p class="pwn">${mine?'Tes créneaux habituels, en clair, et tes parties, en couleur. Touche un jour pour proposer une partie.':`Les créneaux où ${fn} joue d’habitude. Touche-en un pour lui proposer une partie.`}</p>`}
/* ===== Vues de sports et progression, une par piste (10/12) ===== */
const PAL=n=>n<20?['Bronze','Argent']:n<40?['Argent','Or']:['Or','Platine'];
const PRG=n=>{const r=n%10||7;return {lv:n,p:r/10,left:10-r,pal:PAL(n)}};
const pProg=x=>{if(!mineX(x))return '';const g=PRG(npart(x));return `<div class="pprog"><span class="pgl">LVL ${g.lv}</span><span class="pgb"><i style="width:${g.p*100}%"></i><em class="pgfl" style="left:${g.p*100}%" aria-hidden="true">🔥</em></span><span class="pgr">LVL ${g.lv+1}</span></div><p class="pgn">Encore ${g.left} activités</p>`};
const pSpBig=(x,mine)=>`<div class="pbig">${pSp(x).map(z=>`<button class="pbc" data-open="sp:${x.id}:${z.k}"><i style="${bg(sp(z.k))}"><span class="pbgo">${arw}</span></i><span class="pbn"><b>${z.n}</b><small>${z.pr||'Loisir'} · ${npart(x,z.k)} activités</small></span><span class="pbt">${[['Niveau',z.niv],['Fréquence',z.fr],['Objectif',z.ob]].map(([l,v])=>`<span><small>${l}</small><b>${v||'·'}</b></span>`).join('')}</span><span class="pbf">Voir la fiche ${z.n.toLowerCase()}${arw}</span></button>`).join('')}${mine?`<button class="pbc add" data-open="ed:addsp">${plus}<b>Ajouter un sport</b></button>`:''}</div>`;
S.p2f=S.p2f||{};
const p2Focus=(x,mine)=>{const ss=pSp(x),k=S.p2f[x.id]||ss[0].k,z=ss.find(q=>q.k===k)||ss[0];const club=CL.find(c=>c.id===z.club);
 return `<div class="pfch">${ss.map(q=>`<button class="${q.k===z.k?'on':''}" data-act="p2f" data-id="${x.id}" data-k="${q.k}">${q.n}</button>`).join('')}${mine?`<button class="add" data-open="ed:addsp" aria-label="Ajouter un sport">${plus}</button>`:''}</div>
 <div class="pfoc"><button class="pfph" data-open="sp:${x.id}:${z.k}" style="${bg(sp(z.k))}"><span>${npart(x,z.k)} activités</span></button><div class="pfto">${[['Niveau',z.niv],['Fréquence',z.fr],['Objectif',z.ob]].map(([l,v])=>`<div><b>${v||'·'}</b><small>${l}</small></div>`).join('')}</div></div>
 ${club?`<button class="pfcl" data-open="${club.id}"><i style="${bg(club.lg)}"></i><span><b>${club.nom}</b><small>Club</small></span>${arw}</button>`:''}
 <button class="pfgo" data-open="sp:${x.id}:${z.k}">Voir la fiche ${z.n.toLowerCase()}${arw}</button>`};
const p2Pal=x=>{const g=PRG(npart(x));return `<div class="p2pal"><span>Encore ${g.left} activités pour le LVL ${g.lv+1}</span></div>`};
/* ===== piste 1 · nuit · LE PROFIL POUR JOUER : la XP Card, puis mes parties, puis tout le reste ===== */
function pf1(x,mine){
 return `${pHead(x,mine)}<div class="pfb">
 <div class="pfamb" aria-hidden="true"><i style="background-image:url(img/halo_${x.i}.png)"></i></div>
 <div class="xcw">${xCar(x,1.25)}</div>${mine?`<button class="pbio" data-open="ed:id">${S.bio||'Surf le matin, padel le soir. Toujours ok pour un footing au lac.'}</button>`:''}${pProg(x)}
 ${mine?'':pActs(x,false,'p1')+pCom(x)}
 ${secE(mine?'Mes sports':'Ses sports',mine,'sports')}${pSpApp(x,mine,'g2')}
 ${secE('À venir',false)}${pAg(x,mine)}
 ${secE(mine?'Mes activités':'Ses activités',false)}${pFeed(x)}
 ${secE(mine?'Mes clubs':'Ses clubs',mine,'clubs')}${pClubs(x,mine)}
 ${secE('Galerie',mine,'gal',{all:'ls:gal:'+x.id})}${pGal(x,mine)}
 ${secE(mine?'Suivis':'Ses suivis',mine,'suivis',{lab:'Voir tout',all:'ls:suivis:'+x.id})}${pSuiv()}
 <div style="height:120px"></div></div>`}

/* ===== piste 2 · verre crème · LE PROFIL EN TIROIR : la photo, un tiroir, quatre onglets ; un sport s'ouvre dans le tiroir ===== */
S.p2t=S.p2t||{};
const P2T=[['sports','Sports'],['gal','Galerie'],['cercle','Cercle']];
function p2Tab(x,mine){const t=S.p2t[x.id]||'sports',k=S.pft[x.id]||'';
 if(t==='sports'){
  if(k){const z=pSp(x).find(s=>s.k===k)||{};return `<button class="p2back" data-act="pfsp" data-id="${x.id}" data-k="">${I.back}${mine?'Tous mes sports':'Tous ses sports'}</button>${spHead(x,mine,z)}${sportBody(x,mine,z)}`}
  return secE(mine?'Mes sports':'Ses sports',mine,'sports')+`<div id="pf2-${x.id}">${p2Focus(x,mine)}</div>`}
 if(t==='agenda')return secE(mine?'Mes parties et events':'Ses parties',false)+pAg(x,mine);
 if(t==='gal')return secE('Galerie',mine,'gal',{all:'ls:gal:'+x.id})+pGal(x,mine)+secE(mine?'Mes activités':'Ses activités',false)+pActC(x);
 return secE(mine?'Mes clubs':'Ses clubs',mine,'clubs')+pClubs(x,mine)+secE(mine?'Suivis':'Ses suivis',mine,'suivis',{lab:'Voir tout',all:'ls:suivis:'+x.id})+pSuiv()+(mine?'':secE('En commun',false)+pCom(x))}
S.p2s=S.p2s||{};
function p2Map(x){const sp2=SPOTS[x.id]||[];const c={lat:sp2.reduce((a,q)=>a+q.lat,0)/sp2.length,lon:sp2.reduce((a,q)=>a+q.lon,0)/sp2.length};const sel=S.p2s[x.id]||0;const xs=sp2.map(q=>lx(q.lon)),ys=sp2.map(q=>ly(q.lat));const k=Math.min(1,240/Math.max(1,Math.max(...xs)-Math.min(...xs)),100/Math.max(1,Math.max(...ys)-Math.min(...ys)));
 return `<div class="p2map"><div class="p2mi"><img src="${IMG}carte_biarritz.jpg" alt="" style="left:${-(lx(c.lon)-8118*TS)+195}px;top:${-(ly(c.lat)-5988*TS)+250}px;width:${6*TS}px;height:${5*TS}px"></div>${sp2.map((q,i)=>`<button class="p2pin ${i===sel?'on':''}" data-act="p2spot" data-id="${x.id}" data-i="${i}" style="left:${(lx(q.lon)-lx(c.lon))*k+195}px;top:${(ly(q.lat)-ly(c.lat))*k+250}px"><i style="${bg(sp(q.k))}"></i><span>${(pSp(x).find(z=>z.k===q.k)||{}).n||''}</span></button>`).join('')}</div>`}
function p2Spot(x,mine){const q=(SPOTS[x.id]||[])[S.p2s[x.id]||0];if(!q)return '';const z=pSp(x).find(s2=>s2.k===q.k)||{};const ps=(POSTS[x.id]||[]).filter(p=>p.k===z.n);const com=!mine&&SPOTS.me.some(m=>m.n===q.n);
 return `<div class="p2sp"><div class="p2sph"><i style="${bg(sp(q.k))}"></i><span><small>${z.n} · ${z.niv||''}</small><b>${q.n}</b><em>${mine?'Tu y joues':'Il y joue'} souvent · ${q.j} ${q.h}</em></span></div>${com?`<p class="p2com">${I.pin}Vous jouez tous les deux ici</p>`:''}
 ${ps.length?`<div class="pac">${ps.map(p=>pPost(p,x)).join('')}</div>`:''}
 <div class="p2spb"><button class="agadd" data-act="propose">${plus}${mine?'Proposer une partie ici':'Lui proposer une partie ici'}</button><button class="agadd o" data-act="pfsp" data-id="${x.id}" data-k="${q.k}">Fiche ${z.n.toLowerCase()}</button></div></div>`}
function pf2(x,mine){
 return `${pHead(x,mine)}<div class="p2xc">${xCar(x,1.18)}</div>${p2Pal(x)}<div class="pfb p2b">
 ${mine?'':`<div class="p2ac">${pActs(x,false,'p2')}</div>${pCom(x)}`}
 ${secE(mine?'Mes sports':'Ses sports',mine,'sports')}<div id="pf2-${x.id}">${p2Focus(x,mine)}</div>
 ${secE('À venir',false)}${pAg(x,mine)}
 ${secE('Galerie',mine,'gal',{all:'ls:gal:'+x.id})}${pGal(x,mine)}
 ${secE(mine?'Mes activités':'Ses activités',false)}${pFeed(x)}
 ${secE(mine?'Mes clubs':'Ses clubs',mine,'clubs')}${pClubs(x,mine)}
 ${secE(mine?'Suivis':'Ses suivis',mine,'suivis',{lab:'Voir tout',all:'ls:suivis:'+x.id})}${pSuiv()}<div style="height:120px"></div></div>`}

/* ===== piste 3 · couleur pleine · LE PROFIL EN PILE : mes sports en cartes de couleur qu'on fait glisser, puis ce qui arrive et le journal ===== */
const PCOL=['pe','li','br','cr'];
function pSpPile(x,mine){const ag=mine?myAg():fRel(x);
 return `<div class="ppile">${pSp(x).map((z,i)=>{const nx=ag.find(y=>y.sport===z.n);return `<button class="ppc ${PCOL[i%4]}" data-open="sp:${x.id}:${z.k}"><i style="${bg(sp(z.k))}">${stTag(x,z.k)}</i><span class="ppt"><b>${z.n}</b><small>${z.pr||'Loisir'}</small></span><span class="ppn mtot"><span><small>Niveau</small><b>${z.niv||'·'}</b></span><span><small>Fréquence</small><b>${z.fr||'·'}</b></span></span>${nx?`<span class="ppx">Prochaine : ${nx.when==='now'?'auj. '+nx.h:nx.jour+' · '+nx.h}</span>`:''}<em>Voir la fiche${arw}</em></button>`}).join('')}${mine?`<button class="ppc add" data-open="ed:addsp"><span>${plus}</span><b>Ajouter un sport</b></button>`:''}</div>`}
function pJour(x,mine){const ps=POSTS[x.id]||[];
 const jr=ps.map(p=>({d:p.d,h:`<div class="jb jw">${p.im?`<i style="${bg(gi(p.im))}"></i>`:''}${p.t?`<p>${p.t}</p>`:''}${p.score?`<p class="psc2">${p.score}</p>`:''}<footer><span>${p.k}</span><em>${spark}${p.sk}</em></footer></div>`}));
 if(mine)jr.splice(Math.min(2,jr.length),0,{d:'Dim. 29 nov.',h:`<div class="jb jl" data-open="e1"><small>Event · Ville de Biarritz</small><b>Yoga face à l’océan</b><span>10h · plage de la Milady</span></div>`});
 if(pSp(x).some(z=>z.club==='c1'))jr.push({d:'Sam. 21 nov.',h:`<div class="jb jp"><small>Club</small><b>A rejoint le Padel Club Anglet</b></div>`});
 const dayN=d=>(d.match(/\d+/)||[''])[0],mon=d=>d.includes('nov')?'nov.':'déc.';
 return jr.length?jr.map(e=>`<div class="jr"><div class="jd"><b>${dayN(e.d)}</b><small>${mon(e.d)}</small></div>${e.h}</div>`).join(''):`<p class="pempty">Rien dans le journal.</p>`}
/* onglet par sport sur le profil (piste 3) : la suite de la fiche sport, échangée en place, sans page séparée */
/* Mon style, mon matos : mosaïque unique (12/12) */
const MSI={pos:'<path d="M8 3.5c1.900 0 2.900 1.900 2.900 4.400 0 2.200-.9 3.400-.9 5.100H6.400c0-1.900-1.100-3.300-1.100-5.600S6.200 3.500 8 3.500zM6.500 15.500h3.400v1.800a1.700 1.700 0 01-3.4 0zM16 7c1.800 0 2.700 1.600 2.700 3.900 0 2.300-1.100 3.500-1.100 5.100H14c0-1.700-.9-2.700-.9-4.700S14.100 7 16 7z"/>',
 vague:'<path d="M2.500 18c3.800 0 2.800-12 11-12 4 0 6.5 2.800 6.5 5.200-2.200-2-6-1.600-6 1.800 0 3 3 5 7.500 5z"/>',
 cote:'<rect x="4" y="3.500" width="16" height="17" rx="2.500"/><path d="M12 3.500v17M4 12h16"/><circle cx="8" cy="16.200" r="1.500" fill="currentColor"/>',
 coup:'<path d="M13 2.500L5 13.500h6l-1 8 8-11h-6z"/>',
 poste:'<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="3"/><path d="M12 3.500V9m0 6v5.500"/>',
 dist:'<circle cx="6" cy="18" r="2.500"/><circle cx="18" cy="6" r="2.500"/><path d="M8.500 18H15a3 3 0 000-6H9a3 3 0 010-6h6.500"/>',
 style:'<circle cx="13" cy="4.500" r="2"/><path d="M5 9.500l5-2 4 1.500 2 3.500 3.500 1M11 13l-1 3.500L5.500 19M12 13.500l3 2.500v5"/>',
 spot:'<path d="M12 21s7-6 7-11.500a7 7 0 10-14 0C5 15 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
 rituel:'<path d="M5 9h11v5a5.500 5.500 0 01-11 0zM16 10h1.500a2.500 2.500 0 010 5H16M8 3.500v2.500M11.500 3.500v2.500"/>',
 cap:'<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
 autre:'<path d="M12 3c.6 5 3.5 8 9 9-5.500 1-8.4 4-9 9-.6-5-3.500-8-9-9 5.500-1 8.400-4 9-9z"/>',
 planche:'<path d="M12 2.500c4 3 5.5 7.500 4.500 12.500-.6 3.500-2 5.800-4.500 6.500-2.500-.7-3.900-3-4.500-6.500C6.500 10 8 5.500 12 2.500zM12 7v9"/>',
 combi:'<path d="M9 3h6l5 3-1.500 4-2.500-1v4l.5 8h-3L12 15l-1.500 6h-3L8 13V9l-2.5 1L4 6z"/>',
 leash:'<path d="M5 4.500h3v3H5zM6.5 7.500c0 8 3 13 8 13 3 0 4.500-2 4.500-4s-1.500-3.500-3.500-3.500-3 1.200-3 2.800"/>',
 raquette:'<path d="M14.500 3a6.500 6.500 0 00-6.200 8.500L3.500 18a1.800 1.800 0 002.500 2.500l6.500-4.800A6.500 6.500 0 1014.500 3z"/><path d="M13 8h.01M16.500 8h.01M13 11.500h.01M16.500 11.500h.01"/>',
 chaussure:'<path d="M3 8l4 1 3 4 7 1.500c2.500.5 4 1.500 4 3.500v1H3zM3 16h9M10.500 11.500l2-1.500M12.500 13.500l2-1.500"/>',
 ballon:'<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500c-1 5 1.500 10 7.500 12M3.800 10c5-1 10 1.500 11.500 10.300M7 19c-.5-6 3-11.500 11-12.500"/>',
 tapis:'<rect x="3" y="7" width="15" height="10" rx="2"/><ellipse cx="18" cy="12" rx="3" ry="5"/><path d="M6.500 7v10"/>',
 sac:'<path d="M5 8.500h14l-1 12H6zM9 8.500V7a3 3 0 016 0v1.500"/>'};
const msK=l=>{const t=l.toLowerCase();return [[/position|pied/,'pos'],[/vague/,'vague'],[/côté/,'cote'],[/coup|geste|prise/,'coup'],[/poste|rôle/,'poste'],[/distance|parcours/,'dist'],[/style|jeu/,'style'],[/spot|lieu|fronton|terrain/,'spot'],[/rituel/,'rituel'],[/travaille|cap|objectif/,'cap'],[/planche|board/,'planche'],[/combi/,'combi'],[/leash/,'leash'],[/raquette|pala/,'raquette'],[/chauss/,'chaussure'],[/ballon|balle/,'ballon'],[/sac|accessoire/,'sac'],[/tapis/,'tapis']].find(r=>r[0].test(t))?.[1]||'autre'};
const MSP={Raquette:'Ma raquette',Planche:'Ma planche',Combinaison:'Ma combi',Leash:'Mon leash',Chaussures:'Mes chaussures',Sac:'Mon sac',Ballon:'Mon ballon'};
function msMix(z,mine){const car=(z.car||[]).map(([l,v])=>({c:1,l,v})),eq=(z.eq||[]).map(([l,v,im,,,y])=>({c:0,l,v,im,y}));
 if(!car.length&&!eq.length)return '';
 const word=v=>Math.max(...v.split(/[\s-]+/).map(w=>w.length)),long=o=>o.v.length>(o.c?14:18)||word(o.v)>11,q=[];let a=car.slice(),b=eq.slice();
 if(b[0]&&b[0].im&&a.length>1&&!long(a[0])&&!long(a[1])){q.push(Object.assign(b.shift(),{s:'tall'}),Object.assign(a.shift(),{s:'half'}),Object.assign(a.shift(),{s:'half'}))}
 const mixed=[];while(a.length||b.length){for(const o of [a.shift(),b.shift()])if(o)mixed.push(o)}
 const sh=mixed.filter(o=>!long(o)),lg=mixed.filter(long);
 lg.forEach(o=>q.push(Object.assign(o,{s:'wide'})));
 while(sh.length>1)q.push(Object.assign(sh.shift(),{s:'half'}),Object.assign(sh.shift(),{s:'half'}));if(sh.length)q.push(Object.assign(sh[0],{s:'wide'}));
 const tones=['w','br','w','dk'],ARW='<i class="ar"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></i>';let n=0;
 return '<div class="msm">'+q.map(o=>{const tag=mine?'button':'div',open=mine?` data-open="ed:${o.c?'car':'eq'}:${z.k}"`:'';
  const pr=!o.c&&/planche|combi|leash/.test(o.im||''),tone=o.c?(o.v.length>26?'dk':tones[n++%tones.length]):(o.im?(pr?'w pr':'img'):'w');
  const size=o.v.length>16||o.v.trim().split(/\s+/).length>3?'xs':!o.c||o.v.length>9||word(o.v)>7?'m':'';
  return `<${tag} class="ms ${o.s} ${tone}"${open}>${!o.c&&o.im?`<i class="mph" style="background-image:url(${IMG}${o.im}.jpg)"></i>`:''}<small>${mine&&!o.c&&MSP[o.l]||o.l}</small>${mine?ARW:''}<span>${!o.c&&o.y?`<em>depuis ${o.y}</em>`:''}<b class="${size}">${o.v}</b></span></${tag}>`}).join('')+'</div>'}
function nfNuit(x,mine,z){if(!z||!z.k)return `<p class="pempty">Ajoute un sport pour commencer.</p>`;
 const n=npart(x,z.k),nmz=z.n.toLowerCase(),fn=(x.n||'').split(' ')[0];
 const ic=d=>`<svg viewBox="0 0 24 24">${d}</svg>`;
 const h2=(t,ed,lab)=>`<h2>${t}${mine&&ed?`<button data-open="${ed}">${lab||'Modifier'}</button>`:''}</h2>`;
 const nx=(mine?myAg():fRel(x)).filter(y=>y.sport===z.n)[0],q=spotOf(x,z.k);
 const ex=(z.ex||'').split(' ');
 const tot=[['Fréquence',z.fr],['Niveau',z.niv],['Objectif',z.ob]];
 const hero=`<header class="nzh"><i style="${bg(sp(z.k))}"></i><span></span><div><h1>${z.n}</h1><div class="gtags"><span class="gtag">${z.pr||'Loisir'}</span>${z.ex?`<span class="gtag">${z.ex} de pratique</span>`:''}</div></div></header><div class="nztot">${tot.map(([l,v])=>`<${mine&&!v?`button data-open="ed:sp:${z.k}"`:'div'}><b class="${l==='Fréquence'&&v?'n':(v||'').length>11&&!/ /.test(v)?'l':''}">${l==='Fréquence'&&v?v.replace(' fois',''):v||(mine?'Ajouter':'·')}</b><small>${l}</small></${mine&&!v?'button':'div'}>`).join('')}</div>`;
 const day=d=>(DAYF[d]||d);
 let rdv='';
 if(nx)rdv=`${h2('Prochaine partie')}<div class="nzc">${nx.type==='event'?nTicket(nx):rFriendCard(nx)}</div>`;
 else if(q)rdv=`${h2(mine?'Ton rendez-vous':'Son rendez-vous')}<div class="nfbox nzr"><div class="nzmap"><i></i></div><div class="nzrt"><span>Le plus souvent</span><b>${day(q.j)}, ${q.h}</b><em>${q.n}</em></div></div>`;
 const car=z.car||[];
 const CI={'Position':'<path d="M8.500 3.500c2 0 3 2 3 4.500s-1 3.500-1 5.500h-4c0-2-1-3.500-1-6s1-4 3-4zM7 16h3v2a1.500 1.500 0 01-3 0zM15.500 7.500c2 0 3 1.500 3 4s-1 3.500-1 5.500h-3c0-2-1-3-1-5s0-4.500 2-4.500z"/>','Vague préférée':'<path d="M3 18c4 0 3-12 11-12 4 0 6 3 6 5-2-2-6-2-6 2 0 3 3 5 7 5H3z"/>','Côté préféré':'<path d="M4 4h16v16H4zM12 4v16M7.500 12h.01"/>','Coup fort':'<circle cx="9.500" cy="9.500" r="6"/><path d="M14 14l6 6"/>','Distance préférée':'<path d="M5 19c8 0-2-14 8-14h4m-3-3l3 3-3 3"/>','Style':'<circle cx="12" cy="5" r="2"/><path d="M4 11l8-2 8 2M12 9v6l-4 6m4-6l4 6"/>'};
 const jeu=car.length?`${h2(mine?'Comment je joue':'Comment '+fn+' joue','ed:car:'+z.k)}<div class="nzcar">${car.map(([l,v])=>`<div><b>${v}</b><small>${l}</small></div>`).join('')}</div>`:'';
 const pal=z.pal||[];
 const palm=pal.length?`${h2('Palmarès','ed:pal:'+z.k)}<div class="nfbox">${pal.map(([r,l,d],i)=>`<div class="nfrow tall"><i class="rg${i?'':' r1'}${String(r).length>3?' lg':''}">${rk(r)}</i><span><strong>${l}</strong><small>${d}</small></span></div>`).join('')}</div>`:'';
 const eq=z.eq||[];
 const matos=eq.length?`${h2(mine?'Mon matos':'Son matos','ed:eq:'+z.k)}<div class="nfrail">${eq.map(([l,v,im,,,y])=>`<figure><i><img src="${im?IMG+im+'.jpg':sp(z.k)}" alt=""></i><b>${v}</b><small>${l}${y?' · '+y:''}</small></figure>`).join('')}</div>`:'';
 const c=CL.find(k=>k.id===z.club);
 const club=c?`${h2(mine?'Mon club':'Son club','ed:clubs')}<div class="nzc">${mine?nClubN(c).replace('data-nfol="1">Suivre','data-open="'+c.id+'">Voir le club'):nClubN(c)}</div>`:'';
 const add=(t,lab,ed,d)=>`${h2(t)}<div class="nfbox"><button class="nfrow" data-open="${ed}"><span class="nfic">${ic(d)}</span><em class="w">${lab}</em>${ic('<path d="M9 6l6 6-6 6"/>')}</button></div>`;
 const vJeu=jeu||(mine?add('Comment je joue','Ajouter ton style','ed:car:'+z.k,'<circle cx="12" cy="12" r="7"/>'):'');
 const vMatos=matos||(mine?add('Mon matos','Ajouter ton matos','ed:eq:'+z.k,'<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2"/>'):'');
 const vPalm=palm||(mine?add('Palmarès','Ajouter un résultat','ed:pal:'+z.k,'<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H4.500c0 3 1.500 4.500 3.800 4.800M16 6h3.500c0 3-1.500 4.500-3.800 4.800M12 13v4m-3.500 3h7"/>'):'');
 const vClub=club||(mine?add('Mon club','Ajouter ton club','ed:clubs','<path d="M12 3l8 3v6c0 5-3.500 7.800-8 9-4.500-1.200-8-4-8-9V6z"/>'):'');
 const ps=(POSTS[x.id]||[]).filter(p=>p.k===z.n);
 const act=ps.length?`${h2(mine?'Mes activités '+nmz:'Ses activités '+nmz)}<div class="rjl nzj">${ps.map(p=>`<div class="rjr"><div class="rjd"><b>${(p.d.match(/\d+/)||[''])[0]}</b><small>${p.d.includes('nov')?'nov.':'déc.'}</small></div><article class="rj">${p.im?`<i class="rj-ph" style="${bg(gi(p.im))}"></i>`:''}${p.t?`<p>${p.t}</p>`:''}<footer><span>${z.n}</span>${sSpark(p)}</footer></article></div>`).join('')}</div>`:'';
 const dock=`<div class="nzdock"><button class="p" data-act="propose">${mine?'Proposer une partie':'Lui proposer une partie'}</button></div>`;
 const mix=msMix(z,mine);
  const more=[[!car.length,'Ajouter ton style','ed:car:'],[!eq.length,'Ajouter ton matos','ed:eq:']];
  const vMix=mix?`<h2>${mine?'Mon style, mon matos':'Son style, son matos'}${mine?`<button data-mixadd="${z.k}" data-t="Modifier">Modifier</button>`:''}</h2>${mix}${mine?`<div class="msadd"><button data-mixadd="${z.k}">${plus}Ajouter</button></div>`:''}`:vJeu+vMatos;
  return `<div class="nf nz">${hero}${vMix}${vPalm}${vClub}${act}${rdv}</div>${dock}`}
const NFI=d=>`<svg viewBox="0 0 24 24">${d}</svg>`;
const nfChev='<path d="M9 6l6 6-6 6"/>';
function nfD(x,mine,z){const nx=(mine?myAg():fRel(x)).filter(y=>y.sport===z.n)[0],q=spotOf(x,z.k),c=CL.find(k=>k.id===z.club);
 const rd=nx?{t:'Prochaine partie',h:nx.h,j:nx.when==='now'?'aujourd’hui':nx.jour,l:nx.lieu,o:nx.id}:q?{t:mine?'Ton rendez-vous':'Son rendez-vous',h:q.h,j:DAYF[q.j]||q.j,l:q.n}:null;
 const ps=(POSTS[x.id]||[]).filter(p=>p.k===z.n);
 return {n:npart(x,z.k),nmz:z.n.toLowerCase(),fn:(x.n||'').split(' ')[0],rd,c,car:z.car||[],pal:z.pal||[],eq:z.eq||[],ps,ph:ps.filter(p=>p.im),
 miss:mine?[!(z.pal||[]).length&&['Un résultat','pal:'+z.k],!(z.eq||[]).length&&['Ton matos','eq:'+z.k],!c&&['Ton club','clubs']].filter(Boolean):[]}}
const nfEd=(mine,ed)=>mine?`<button class="nfed" data-open="ed:${ed}">Modifier</button>`:'';
const nfPost=(D)=>D.ps.map(p=>`<article>${p.im?`<i style="${bg(gi(p.im))}"></i>`:''}<p>${p.t||''}</p><footer><span>${p.d}</span><b>${spark}${p.sk}</b></footer></article>`).join('');
/* piste 2 · carte d'abord : le lieu sur la carte, feuille et tuiles blanches, comme son accueil et son profil */
function nfCreme(x,mine,z){if(!z||!z.k)return '';const D=nfD(x,mine,z);
 const sec=(t,ed,body)=>`<div class="m2s"><h2>${t}${ed?nfEd(mine,ed):''}</h2>${body}</div>`;
 const tot=[['Fréquence',(z.fr||'·').replace(' fois / sem.','× / sem.')],['Niveau',z.niv||'·'],['Objectif',z.ob||'·']];
 let h=`<div class="m2"><div class="m2hd"><i style="${bg(sp(z.k))}"></i><span></span><div class="m2hb"><h1>${z.n}</h1><p>${z.pr||'Loisir'}${z.ex?' · '+z.ex+' de pratique':''}</p></div></div><div class="m2tot">${tot.map(([l,v])=>`<div><b>${v}</b><small>${l}</small></div>`).join('')}</div>`;
 if(D.rd)h+=`<div class="m2sheet"><div class="m2spot"><small>${D.rd.t}</small><b>${D.rd.l}</b><em>${D.rd.j}, ${D.rd.h}</em></div><button class="m2cta" data-act="propose">${plus}${mine?'Proposer une partie':'Lui proposer une partie'}</button></div>`;
 else h+=`<div class="m2sheet"><button class="m2cta" data-act="propose">${plus}Proposer une partie</button></div>`;
 const tiles=D.car.map(([l,v])=>[v,l]);
 if(tiles.length)h+=sec(mine?'Mon jeu':'Son jeu','car:'+z.k,`<div class="m2g">${tiles.map(([v,l],i)=>`<div class="${tiles.length%2&&i===tiles.length-1?'w':''}"><b>${v}</b><small>${l}</small></div>`).join('')}</div>`);
 if(D.eq.length)h+=sec(mine?'Mon matos':'Son matos','eq:'+z.k,`<div class="m2eq">${D.eq.map(([l,v,im])=>`<figure><i><img src="${im?IMG+im+'.jpg':sp(z.k)}" alt=""></i><b>${v}</b><small>${l}</small></figure>`).join('')}</div>`);
 if(D.pal.length)h+=sec('Palmarès','pal:'+z.k,`<div class="m2l">${D.pal.map(([r,l,d])=>`<p><b>${rk(r)}</b><span>${l}<small>${d}</small></span></p>`).join('')}</div>`);
 if(D.c)h+=sec(mine?'Mon club':'Son club','clubs',`<div class="m2l"><button data-open="${D.c.id}"><i style="${bg(D.c.lg)}"></i><span>${D.c.nom}<small>${D.c.ville}</small></span>${NFI(nfChev)}</button></div>`);
 if(D.ps.length)h+=sec(mine?'Mes activités':'Ses activités','',`<div class="m2ps">${nfPost(D)}</div>`);
 if(D.miss.length)h+=sec('À compléter','',`<div class="m2ms">${D.miss.map(([t,ed])=>`<button data-open="ed:${ed}">${plus}${t}</button>`).join('')}</div>`);
 return h+'</div>'}
/* piste 3 · la pile de grandes cartes de son accueil, sous les onglets */
const SKI={pen:'<path d="M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4"/>',go:'<path d="M7 17L17 7M9 7h8v8"/>',
 'Position':'<path d="M8.500 3.500c2 0 3 2 3 4.500s-1 3.500-1 5.500h-4c0-2-1-3.500-1-6s1-4 3-4zM7 16h3v2a1.500 1.500 0 01-3 0zM15.500 7.500c2 0 3 1.500 3 4s-1 3.500-1 5.500h-3c0-2-1-3-1-5s0-4.500 2-4.500z"/>',
 'Vague préférée':'<path d="M3 18c4 0 3-12 11-12 4 0 6 3 6 5-2-2-6-2-6 2 0 3 3 5 7 5H3z"/>'};
const skIc=(k)=>NFI(SKI[k]||'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="1.500"/>');
function p3SportInline(x,mine,z){if(!z||!z.k)return `<p class="pempty">Ajoute un sport pour commencer.</p>`;const D=nfD(x,mine,z);
 const C=(cl,inner)=>`<section class="sk ${cl}">${inner}</section>`;
 const btn=(act,lab,ic)=>`<button class="skr" ${act} aria-label="${lab}">${NFI(ic)}</button>`;
 const ed=(e,lab)=>mine?btn(`data-open="ed:${e}"`,lab,SKI.pen):'';
 const head=(thumb,t,sub,right)=>`<header>${thumb}<div><strong>${t}</strong><small>${sub}</small></div>${right||''}</header>`;
 const ph=`<i class="skt" style="${bg(sp(z.k))}"></i>`;
 const ic=(p)=>`<i class="skt ic">${NFI(p)}</i>`;
 const fq=(z.fr||'').match(/^(\d+)/);
 const tot=[fq?[fq[1]+'×','par semaine']:null,z.niv?[z.niv,'niveau']:null,z.ex?[z.ex,'de pratique']:null].filter(Boolean);
 let h='<div class="skp">';
 h+=C('c-vi',`${head(ph,z.ob?'Mon objectif':z.n,z.pr||'Loisir',ed('sp:'+z.k,'Modifier mon '+D.nmz))}<p class="skbig">${z.ob?z.ob:z.n}</p><div class="sktot">${tot.map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join('')}</div><div class="skim" style="${bg(sp(z.k))}"></div>`);
 if(D.rd){const pt=D.rd.o?(P.find(p=>p.id===D.rd.o)||{}):{},who=(pt.inn||[]).slice(0,4);
  h+=C('c-br',`${head(ic(SKI['Vague préférée']&&'<path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),D.rd.t,D.rd.o?'Tu y vas':'Le plus souvent',`<button class="skpill" data-act="propose">${mine?'Proposer':'Lui proposer'}</button>`)}<div class="skdate"><p>${D.rd.l}</p><span><b>${D.rd.h}</b>${D.rd.j}</span></div>${who.length?`<div class="skav">${who.map(i=>`<i style="${bg(u(i))}"></i>`).join('')}</div>`:''}`)}
 else h+=C('c-br',`<button class="skpill big" data-act="propose">${mine?'Proposer une partie':'Lui proposer une partie'}</button>`);
 if(D.car.length)h+=C('c-wh',`${head(ic('<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>'),mine?'Comment je joue':'Comment '+D.fn+' joue',D.car.length+(D.car.length>1?' caractéristiques':' caractéristique'),ed('car:'+z.k,'Modifier'))}<div class="skcar">${D.car.map(([l,v])=>`<div><b>${v}</b><small>${l}</small></div>`).join('')}</div>`);
 if(D.eq.length)h+=C('c-pe',`${head(ic('<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2"/>'),mine?'Mon matos':'Son matos',D.eq.length+(D.eq.length>1?' pièces':' pièce'),ed('eq:'+z.k,'Modifier mon matos'))}<ul class="skmt">${D.eq.map(([l,v,im,,,y])=>`<li><i><img src="${im?IMG+im+'.jpg':sp(z.k)}" alt=""></i><div><b>${v}</b><small>${l}${y?' · depuis '+y:''}</small></div></li>`).join('')}</ul>`);
 if(D.pal.length)h+=C('c-bk',`${head(ic('<path d="M8 4h8v6a4 4 0 01-8 0zM8 6H5c0 3 1 4 3 4M16 6h3c0 3-1 4-3 4M12 14v5M8 20h8"/>'),'Palmarès',D.pal.length+(D.pal.length>1?' résultats':' résultat'),ed('pal:'+z.k,'Modifier le palmarès'))}${D.pal.map(([r,l,d])=>`<div class="skpl"><b>${rk(r)}</b><span><strong>${l}</strong><small>${d}</small></span></div>`).join('')}`);
 if(D.c)h+=C('c-wh',head(`<i class="skt" style="${bg(D.c.lg)}"></i>`,D.c.nom,(mine?'Mon club':'Son club')+' · '+D.c.ville,btn(`data-open="${D.c.id}"`,'Voir le club',SKI.go)));
 if(D.miss.length)h+=C('c-bk',`${head(ic('<path d="M12 5v14M5 12h14"/>'),'À ajouter','Sur ma fiche '+D.nmz,'')}<div class="skadd">${D.miss.map(([t,e])=>`<button data-open="ed:${e}"><span>${t}</span><i>${plus}</i></button>`).join('')}</div>`);
 return h+'</div>'}
function pf3(x,mine){const g=PRG(npart(x)),nm=x.n.split(' ');const _sps=pSp(x),selK=_sps.some(z=>z.k===S.p3k[x.id])?S.p3k[x.id]:(_sps[0]||{}).k,selZ=_sps.find(z=>z.k===selK)||{};
 return `${pHead(x,mine)}<div class="ah3"><i class="ahp" style="${bg(u(x.i))}"></i><div class="ahb">
 <span class="ahd"><i></i>Dispo</span>
 <div class="ahr"><h1>${nm[0]}<br>${nm.slice(1).join(' ')}</h1><button class="ahc" data-act="xbig" data-id="${x.id}" aria-label="Voir ma XP Card"><small>LVL</small><b>${g.lv}</b><em>XP Card</em></button></div>
 <p class="ahm">${x.age?x.age+' ans · ':''}Biarritz · France</p>
 <div class="ahk"><span><b>${x.ab}</b> abonnés</span><span><b>${npart(x)}</b> parties</span><span><b>${pSp(x).length}</b> sports</span></div>
 <div class="ahg"><i style="width:${Math.round(g.p*100)}%"></i></div><p class="ahn">Encore ${g.left||3} activités pour le LVL ${g.lv+1}</p>
 ${mine?'':`<div class="aha">${pActs(x,false,'p3')}</div>${pCom(x)}`}</div></div>
 <div class="p3tabs" role="tablist" aria-label="Mes sports">${_sps.map(z=>`<button class="p3tab ${z.k===selK?'on':''}" role="tab" aria-selected="${z.k===selK}" data-act="pftab" data-id="${x.id}" data-k="${z.k}">${z.n}</button>`).join('')}${mine?`<button class="p3tab add" data-open="ed:addsp" aria-label="Ajouter un sport">${plus}</button>`:''}</div>
 <div id="p3sport" class="p3sport">${p3SportInline(x,mine,selZ)}</div>
 <div class="p3s">${secE('Journal',false)}<div class="p3j">${pJour(x,mine)}</div></div>
 <div class="p3s">${secE('Galerie',mine,'gal',{all:'ls:gal:'+x.id})}${pGal(x,mine)}</div>
 <div class="p3s">${secE('Suivis',mine,'suivis',{lab:'Voir tout',all:'ls:suivis:'+x.id})}${pSuiv()}</div><div style="height:120px"></div>`}

function pf(x,mine){const v=PV();
 const inner=v==='p1'?pf1(x,mine):v==='p2'?pf2(x,mine):pf3(x,mine);
 const cls=`view fx pf ${v} ${v==='p1'?'fxn fxn2':v==='p2'?'fxg':'fzxp'} ${mine?'fme':'fme fother'}`;
 return mine?`<section class="${cls} pad-b" data-v="profil">${inner}</section>`:`<section class="${cls} off" data-v="d-${x.id}">${inner}</section>`}
function profil(){return pf(MEP,true)}

/* ===== les écrans d'édition et de création, comme dans l'app (édition par zone) ===== */
const SPALL=['surfing','padel','running','yoga','tennis','football','beach-volleyball','basque-pelota','trail-running'];
const SPN={surfing:'Surf',padel:'Padel',running:'Running',yoga:'Yoga',tennis:'Tennis',football:'Football','beach-volleyball':'Beach-volley','basque-pelota':'Pelote basque','trail-running':'Trail'};
function edView(key){const [kind,k]=key.split(':');const x=MEP;const z=k?pSp(x).find(s=>s.k===k)||{k,n:SPN[k]}:null;const v=PV();
 const fld=(l,val,ph='')=>`<label class="edf"><small>${l}</small><input value="${val||''}" placeholder="${ph}"></label>`;
 const chips=(l,opts,on)=>`<div class="edf"><small>${l}</small><div class="edch">${opts.map(o=>`<button class="${o===on?'on':''}" data-act="edch">${o}</button>`).join('')}</div></div>`;
 const tog=(l,sub,on)=>`<div class="edt"><span><b>${l}</b><small>${sub}</small></span><button class="edsw ${on?'on':''}" data-act="sw" aria-label="${l}"><i></i></button></div>`;
 const row=(st,b1,s1,extra='',hd=1)=>`<div class="edr">${hd?`<span class="edhd">${IHD}</span>`:''}${st!==null?`<i style="${st}"></i>`:''}<span class="tx"><b>${b1}</b><small>${s1}</small></span>${extra}</div>`;
 const lnk=(b1,s1,to='')=>`<button class="edl" ${to?`data-open="${to}"`:''}><span><b>${b1}</b><small>${s1}</small></span>${arw}</button>`;
 let t='',b='',ok='Enregistrer',msg='Enregistré';
 if(kind==='id'){t='Modifier mon profil';b=`<button class="edph" style="${bg(u(x.i))}"><span>${ICAM2}Changer la photo</span></button>${fld('Prénom','Cindy')}${fld('Nom','Soares')}${fld('Pseudo','@cindy.soares')}${fld('Ville','Biarritz')}<label class="edf"><small>Bio, 120 caractères</small><input maxlength="120" value="${S.bio||'Surf le matin, padel le soir. Toujours ok pour un footing au lac.'}" oninput="S.bio=this.value;document.querySelectorAll('.pbio').forEach(b=>b.textContent=this.value||'Ajoute ta bio')"></label>${tog('Dispo','Les sportifs autour de toi peuvent te proposer une partie.',true)}<p class="edn">Sur ton profil, ton nom s’affiche « Cindy S. ». Ton nom complet n’est jamais public.</p>`}
 else if(kind==='param'){t='Paramètres';ok='';b=`${tog('Dispo','Tu apparais dans Explore, on peut te proposer une partie.',true)}${tog('Profil public','Tout le monde peut voir ton profil.',true)}${lnk('Notifications','Parties, events, Spark')}${lnk('Confidentialité','Qui voit quoi, ta zone')}${lnk('Mon compte','E-mail, mot de passe, tes données')}${lnk('Aide','Questions, nous écrire')}`}
 else if(kind==='sports'){t='Mes sports';b=pSp(x).map(s=>row(bg(sp(s.k)),s.n,`${s.niv} · ${s.fr}`,`<button class="edi" data-open="ed:sp:${s.k}" aria-label="Modifier ${s.n}">${IEDIT}</button>`)).join('')+`<button class="edadd" data-open="ed:addsp">${plus}Ajouter un sport</button><p class="edn">Glisse pour changer l’ordre : le premier sport passe en premier sur ton profil et ta XP Card.</p>`}
 else if(kind==='sp'){t='Modifier · '+z.n;b=`<button class="edph w" style="${bg(sp(z.k))}"><span>${ICAM2}Changer la photo</span></button>${chips('Pratique',['Loisir','Compétiteur','Pro'],z.pr)}${chips('Niveau',['Débutant','Intermédiaire','Confirmé','Expert'],z.niv)}${fld('Fréquence',z.fr)}${fld('Objectif',z.ob)}${fld('Où tu joues',(SPOTS.me.find(q=>q.k===z.k)||{}).n||'')}${lnk('Club et licence',z.club?(CL.find(c=>c.id===z.club)||{}).nom:'Ajouter ton club','ed:clubs')}`}
 else if(kind==='car'){t='Caractéristiques · '+z.n;b=(z.car||[]).map(([l,v2])=>row(null,v2,l,`<button class="edi" aria-label="Modifier">${IEDIT}</button>`)).join('')+`<button class="edadd">${plus}Ajouter une caractéristique</button>`}
 else if(kind==='eq'){t='Équipements · '+z.n;b=(z.eq||[]).map(([l,v2,im])=>row(im?bg(IMG+im+'.jpg'):'',v2,l,`<button class="edi" aria-label="Retirer">${IX}</button>`,0)).join('')+`<button class="edadd">${plus}Ajouter un équipement</button><p class="edn">Une catégorie, une marque, un nom, une photo.</p>`}
 else if(kind==='clubs'){t='Mes clubs';b=CL.filter(c=>pSp(x).some(s=>s.club===c.id)).map(c=>row(bg(c.lg),c.nom,c.sport+' · '+c.ville,`<button class="edi" aria-label="Retirer">${IX}</button>`)).join('')+`<button class="edadd">${plus}Trouver un club</button>`}
 else if(kind==='gal'){t='Galerie';ok='';b=`<div class="edgal"><button class="add">${plus}<small>Ajouter</small></button>${(GALS.me||[]).map(s=>`<button class="ph" data-act="edsel" style="${bg(gi(s))}"><i>${ICHK}</i></button>`).join('')}</div><p class="edn">Touche une photo pour la sélectionner, glisse-la pour changer l’ordre.</p><button class="edadd o">${IX}Retirer la sélection</button>`}
 else if(kind==='suivis'){t='Suivis';ok='';b=D.map(d=>row(bg(u(d.i)),d.n,d.s,`<button class="edfol on" data-follow="${d.i}">Suivi·e</button>`,0)).join('')}
 else if(kind==='event'){t='Créer un event';ok='Publier';msg='Event publié';b=`${fld('Titre','','Ex. Session surf au lever du soleil')}${chips('Sport',pSp(x).map(s=>s.n),z?z.n:pSp(x)[0].n)}${chips('Quand',['Sam. 13 déc.','Dim. 14 déc.','Autre date'],'Sam. 13 déc.')}${fld('Heure','9h')}${fld('Lieu','','Une plage, un terrain, un club')}${chips('Places',['5','10','20','Sans limite'],'10')}${tog('Ouvert à tous','Sinon, seuls tes abonnés le voient.',true)}`}
 else if(kind==='addsp'){t='Ajouter un sport';ok='Suivant';msg='Étape 2 sur 4 : ta pratique';b=`${fld('Sport','','Cherche un sport')}<div class="edsg">${SPALL.filter(s=>!pSp(x).some(y=>y.k===s)).map(s=>`<button data-act="edch"><i style="${bg(sp(s))}"></i><b>${SPN[s]}</b></button>`).join('')}</div>`}
 return `<section class="view ed ${v} off" data-v="ed-${key}"><div class="edbar">${statusbar()}<div class="edh"><button class="edbk" data-act="back" aria-label="Retour">${I.back}</button><b>${t}</b>${ok?`<button class="edok" data-act="edsave" data-l="${msg}">${ok}</button>`:'<span></span>'}</div></div><div class="edb">${b}</div></section>`}
/* « Voir tout » chez les autres : en lecture seule */
function lsView(key){const [kind,id]=key.split(':');const x=PFX(id);const v=PV();
 const b=kind==='gal'?`<div class="edgal ro">${(GALS[x.id]||[]).map(s=>`<i style="${bg(gi(s))}"></i>`).join('')}</div>`:D.filter(d=>d.id!==x.id).map(d=>`<button class="edr" data-open="${d.id}"><i style="${bg(u(d.i))}"></i><span class="tx"><b>${d.n}</b><small>${d.s}</small></span>${arw}</button>`).join('');
 return `<section class="view ed ${v} off" data-v="ls-${key}"><div class="edbar">${statusbar()}<div class="edh"><button class="edbk" data-act="back" aria-label="Retour">${I.back}</button><b>${kind==='gal'?'Galerie de '+x.n.split(' ')[0]:'Suivis de '+x.n.split(' ')[0]}</b><span></span></div></div><div class="edb">${b}</div></section>`}



/* ===== Social (10/12) : une activité = ce que j'ai fait. Photo seule, phrase seule, ou les deux ; ou un event relayé.
   Elle peut dire où (géoloc), avec qui, un score en champ libre (chaque sport compte à sa façon), une date, et le sport.
   Le sport relie le post à la fiche sport du profil : chaque activité s'ajoute au profil. ===== */
const SOC=[
 {id:'s1',by:'u01',k:'Surf',im:sp('surfing'),t:'Session de 7 h, personne à l’eau, le rêve.',lieu:'Côte des Basques',avec:['u19'],d:'Aujourd’hui',sk:18},
 {id:'s2',by:'u03',k:'Padel',im:'post_padel_coup',ims:['post_padel_coup','post_padel_duo','post_padel_femme'],t:'Partie serrée avec Hugo, revanche jeudi ?',lieu:'Terrains de padel, Anglet',avec:['u08'],score:'6-4 · 4-6 · 7-5',d:'Hier',sk:9},
 {id:'s3',by:'u06',k:'Yoga',ev:'e1',t:'Allez venez les copains, on garde des tapis !',d:'Hier',sk:21},
 {id:'s4',by:'u16',k:'Running',im:null,t:'3 tours du lac, on était 6. On remet ça samedi, qui vient ?',lieu:'Lac Marion',avec:['u06','u13'],score:'10 km en 54 min',d:'Mer. 9 déc.',sk:12},
 {id:'s5',by:'u08',k:'Beach-volley',im:sp('beach-volleyball'),t:null,lieu:'Grande Plage',d:'Mar. 8 déc.',sk:15},
 {id:'s6',by:'u19',k:'Surf',im:'post_bodysurf',ims:['post_bodysurf',sp('surfing')],t:'Première vraie gauche à la Côte des Basques ce matin.',lieu:'Côte des Basques',avec:['u01'],d:'Dim. 6 déc.',sk:14},
 {id:'s7',by:'u11',k:'Pelote basque',im:sp('basque-pelota'),t:'Premier match de la saison.',lieu:'Fronton Plaza Berri',score:'40 à 35',d:'Dim. 6 déc.',sk:7},
 {id:'s8',by:'u08',k:'Padel',im:'post_padel_duo',t:'Tournoi du club samedi, on passe en demi-finale.',lieu:'Padel Club Anglet',avec:['u03'],score:'Demi-finale',d:'Sam. 5 déc.',sk:21},
 {id:'s9',by:'u19',k:'Padel',im:'post_padel_femme',t:'Deuxième partie de la semaine, la bandeja commence à rentrer.',lieu:'Terrains de padel, Anglet',avec:['u03','u08'],score:'6-2 · 3-6',d:'Jeu. 3 déc.',sk:9},
 {id:'s10',by:'u13',k:'Running',ev:'e2',t:'Qui fait le footing de Noël avec moi ?',d:'Jeu. 3 déc.',sk:6},
 {id:'s11',by:'u19',k:'Yoga',im:null,t:'Yoga face à l’océan avec la Ville de Biarritz. On y retourne dimanche.',lieu:'Plage de la Milady',d:'Dim. 29 nov.',sk:11},
 {id:'s12',by:'u19',k:'Running',im:'post_run_piste',t:null,lieu:'Piste d’Aguiléra',score:'6 × 400 m',d:'Mar. 24 nov.',sk:6}];
const WHO=i=>i==='u19'?'Cindy S.':NAMES[i]||'';
const IDOF={u19:'me',u08:'d1'};
/* le profil lit les mêmes activités */
POSTS.me=SOC.filter(p=>p.by==='u19');POSTS.d1=SOC.filter(p=>p.by==='u08');
S.socSp=S.socSp||'Tous';S.socT=S.socT||'autour';
const SPK=n=>(SPORTS.find(z=>z[0]===n)||[])[1];
const IUS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M16 5.2a3 3 0 0 1 0 5.6M18 14.8c1.7.7 3 2.4 3 5.2"/></svg>';
const sAvec=p=>(p.avec||[]).length?`<span class="sav">${IUS}<span>avec ${p.avec.map(i=>WHO(i).split(' ')[0]).join(', ')}</span></span>`:'';
const sLieu=p=>p.lieu?`<span class="slieu">${I.pin}${p.lieu}</span>`:'';
const sScore=p=>p.score?`<span class="sscore">${p.score}</span>`:'';
const sEv=(e,cls='')=>{const j=e.jour.split(' ');return `<div class="sev ${cls}" data-open="${e.id}"><span class="cal"><small>${j[0].replace('.','')}</small><b>${j[1]}</b><small>${e.h}</small></span><div><span class="o"><i style="${bg(e.lg)}"></i>${e.par} · event officiel</span><b>${e.titre}</b><span>${e.lieu} · ${e.ins} inscrits</span></div><button class="sevb" data-ask="${e.id}">${S.asked[e.id]?'Inscrit':'S’inscrire'}</button></div>`};
const sAu=p=>{const id=IDOF[p.by];return `<div class="sau" ${id&&id!=='me'?`data-open="${id}"`:''}><i style="${bg(u(p.by))}"></i><span><b>${WHO(p.by)}</b><small>${p.ev?'relaie un event':p.k} · ${p.d}</small></span></div>`};
const SPKI='<svg viewBox="0 0 40 38" class="spk"><path d="M23.4277 4.63098L21.0056 14.0468C20.8889 14.5853 20.4511 14.893 19.9988 14.893C19.5319 14.893 19.1088 14.5853 18.9921 14.0468L16.5846 4.63098C16.5116 4.35405 16.4824 4.03096 16.4824 3.72325C16.4824 1.61546 18.0582 0 19.9988 0C21.9394 0 23.5152 1.61546 23.5152 3.72325C23.5152 4.03096 23.486 4.35405 23.4277 4.63098Z"/><path d="M16.1373 22.2383L9.41213 29.1427C8.71694 29.8269 7.84039 30.2002 6.91851 30.2002C4.83294 30.2002 3.24609 28.4585 3.24609 26.4214C3.24609 24.6797 4.37956 23.2024 6.02686 22.7981L15.0794 20.31C15.7142 20.1545 16.3036 20.4811 16.4547 21.0875C16.5454 21.5229 16.4245 21.9584 16.1373 22.2383Z"/><path d="M33.1741 30.2002C32.1917 30.2002 31.285 29.7816 30.5898 29.0841L23.8646 22.2019C23.5774 21.9229 23.4565 21.5199 23.5472 21.1169C23.6983 20.4658 24.2877 20.1558 24.8922 20.3108L34.0053 22.8219C35.6979 23.2714 36.7558 24.6975 36.7558 26.4335C36.7558 28.4951 35.0934 30.2002 33.1741 30.2002Z"/><path d="M34.5536 14.6397L23.7407 18.9284C22.489 19.4 21.7652 20.638 21.916 21.9496L23.6352 33.1798C23.6653 33.3419 23.6804 33.5335 23.6804 33.6809C23.6804 35.6999 22.0064 37.2327 20.046 37.2327C17.9347 37.2327 16.2456 35.4052 16.4266 33.3272L18.0252 21.9054C18.191 20.579 17.4973 19.2968 16.2456 18.8989L5.5836 14.6839C4.09061 14.1534 3.24609 12.8712 3.24609 11.3827C3.24609 9.3636 4.88989 7.86035 6.82021 7.86035C7.64965 7.86035 8.43384 8.15511 9.08231 8.65619L18.1156 15.5534C18.6585 15.9956 19.3523 16.2019 20.0309 16.2019C20.7397 16.2019 21.4032 15.9661 21.9763 15.5387L30.9794 8.61198C31.6128 8.09615 32.397 7.86035 33.136 7.86035C35.1266 7.86035 36.7553 9.42255 36.7553 11.3827C36.7553 12.9154 35.8656 14.1386 34.5536 14.6397Z"/></svg>';
const sSpark=p=>`<button class="ssk" data-act="spark" aria-label="Spark"><b>${p.sk}</b>${SPKI}</button>`;
const socList=()=>SOC.filter(p=>S.socSp==='Tous'||p.k===S.socSp).filter(p=>S.socT==='autour'||['u01','u08','u16','u03'].includes(p.by));
const socSports=v=>{const ks=['Tous',...new Set(SOC.map(p=>p.k))];
 if(v==='o1')return `<div class="nths soc1">${ks.map(n=>`<button class="nth ${S.socSp===n?'on':''}" data-socsp="${n}"><i style="${SPK(n)?bg(sp(SPK(n))):''}">${SPK(n)?'':SPKI}</i><span>${n}</span></button>`).join('')}</div>`;
 return `<div class="socch ${v}">${ks.map(n=>`<button class="${S.socSp===n?'on':''}" data-socsp="${n}">${SPK(n)?`<i style="${bg(sp(SPK(n)))}"></i>`:''}${n}</button>`).join('')}</div>`};
/* event relayé : la carte de l'event, lisible seule (photo, date, qui organise, titre, lieu, Rejoindre) */
const sEvC=(e,cls)=>{const j=e.jour.split(' ');return `<div class="sevc ${cls}" data-open="${e.id}"><i class="evp" style="${bg(sp(e.img))}"><span class="evd"><small>${j[0].replace('.','')}</small><b>${j[1]}</b></span></i>
 <div class="evb"><span class="evo"><i style="${bg(e.lg)}"></i>${e.par} · officiel</span><b>${e.titre}</b><span class="evl">${e.h} · ${e.lieu}</span><span class="evl">${e.ins} inscrits</span></div>
 <button class="evgo" data-ask="${e.id}">${S.asked[e.id]?'Inscrit':'S’inscrire'}</button></div>`};
/* piste 1 · nuit : un carnet en une colonne, une couleur par sorte de post */
const SIM='<svg viewBox="0 0 24 24"><rect x="7" y="3" width="14" height="14" rx="3"/><path d="M3 7v11a3 3 0 0 0 3 3h11"/></svg>';
const sPh=(p,extra='')=>{const ims=p.ims||[p.im];if(ims.length<2)return `<i class="sph" style="${bg(gi(p.im))}">${extra}</i>`;
 return `<div class="sphc"><div class="sphs">${ims.map(m=>`<i class="sph" style="${bg(gi(m))}"></i>`).join('')}</div>${extra}<span class="sphn">1/${ims.length}</span><span class="sdots">${ims.map((m,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</span></div>`};
function sPost1(p){const e=p.ev&&byId(p.ev);
 if(e)return `<article class="sp1 c-ev">${sAu(p)}<p class="stx q">« ${p.t} »</p>${sEvC(e,'n1')}<footer><span></span>${sSpark(p)}</footer></article>`;
 if(!p.im&&p.score)return `<article class="sp1 c-sc">${sAu(p)}<div class="sbig">${p.score}</div>${p.t?`<p class="stx">${p.t}</p>`:''}<footer><span class="sme">${sLieu(p)}${sAvec(p)}</span>${sSpark(p)}</footer></article>`;
 if(!p.im)return `<article class="sp1 c-tx">${sAu(p)}<p class="stx">${p.t}</p><footer><span class="sme">${sLieu(p)}${sAvec(p)}</span>${sSpark(p)}</footer></article>`;
 return `<article class="sp1">${sAu(p)}${p.t?`<p class="stx">${p.t}</p>`:''}${sPh(p)}
 <footer><span class="sme">${p.score?`<span class="sscore">${p.score}</span>`:''}${sLieu(p)}${sAvec(p)}</span>${sSpark(p)}</footer></article>`}
/* piste 2 · verre : deux colonnes comme l'app, photo puis auteur, phrase et Spark */
/* piste 2 : deux colonnes, un format par sorte de post ; certains prennent toute la largeur */
const s2Wide=p=>false;
const s2H=p=>p.ev?4.2:(p.ims||[]).length===2?2.6:(p.im||p.ims)?3.2:p.score?2:1.8;
function s2Ft(p){const nm=WHO(p.by).split(' ')[0];return `${(p.avec||[]).length?`<span class="s2av">${IUS}avec ${p.avec.map(i=>WHO(i).split(' ')[0]).join(', ')}</span>`:''}<div class="s2ft"><span class="s2au"><i style="${bg(u(p.by))}"></i><b>${nm}</b></span>${sSpark(p)}</div>`}
const s2People=()=>`<section class="s2ppl"><div class="s2ph"><b>Sportifs autour de toi</b><small>Ils jouent aux mêmes sports que toi</small></div><div class="s2pl">${D.map(d=>`<article class="s2pc" data-open="${d.id}"><i style="${bg(u(d.i))}"></i><b>${d.n}</b><small>${d.s}</small><span class="km">${rc(d.v)}</span><button class="s2fol" data-follow="${d.i}">Suivre</button></article>`).join('')}</div></section>`;
const TXV=new Map();const txv=t=>{if(!TXV.has(t))TXV.set(t,['tx-brique','tx-noir',''][TXV.size%3]);return TXV.get(t)};
function sPost2(p,i=0){const e=p.ev&&byId(p.ev),nm=WHO(p.by).split(' ')[0],ims=p.ims||(p.im?[p.im]:[]);
 if(PISTE==='carte'){const au=`<div class="p2who"><span class="p2au"><i style="${bg(u(p.by))}"></i><b>${nm}</b></span>${sSpark(p)}</div>`;
  if(e){const d=e.jour.split(' ');return `<article class="p2c" data-open="${e.id}"><div class="p2cm"><div class="p2cs"><i style="${bg(sp(e.img))}"></i></div>${cTags(e.sport,1)}</div><p>${e.titre}</p>${cMeta(e)}<div class="p2f"><button class="s2go" data-ask="${e.id}">${S.asked[e.id]?'Inscrit':'S’inscrire'}</button></div>${au}</article>`}
  if(!ims.length)return `<article class="p2c txt ${txv(p.t)}">${p.score?`<b class="p2big">${p.score}</b>`:''}<p>${p.t}</p>${au}</article>`;
  const full=p.score?`<div class="p2full"><span class="p2sc">${p.score}</span>${p.lieu?`<span class="p2li">${I.pin}${p.lieu.split(',')[0]}</span>`:''}${(p.avec||[]).length?`<span class="p2li">${IUS}avec ${p.avec.map(x=>WHO(x).split(' ')[0]).join(', ')}</span>`:''}</div>`:'';
  return `<article class="p2c"><div class="p2cm"><div class="p2cs">${ims.map(m=>`<i style="${bg(gi(m))}"></i>`).join('')}</div>${ims.length>1?`<span class="p2bar">${ims.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</span>`:''}${p.k?`<span class="p2tag">${p.k}</span>`:''}</div>${p.t?`<p>${p.t}</p>`:''}${full}${au}</article>`}
 const lieu=p.lieu?`<span class="s2lieu">${I.pin}${p.lieu.split(',')[0]}</span>`:'';
 if(e){const j=e.jour.split(' '),am=e.amis||[];return `<article class="sp2 ev3" data-open="${e.id}"><div class="s2rl"><i style="${bg(u(p.by))}"></i><p><b>${nm}</b> ${p.t}</p></div><i class="sph" style="${bg(sp(e.img))}"><span class="evd"><small>${j[0].replace('.','')}</small><b>${j[1]}</b></span></i><div class="s2bd"><span class="s2o"><i style="${bg(e.lg)}"></i>Officiel</span><b class="s2et">${e.titre}</b><small class="s2eh">${e.h} · ${e.lieu.split(',')[0]}</small><div class="s2ft">${am.length?`<span class="s2am">${wStack(am,2)}${am.length} amis</span>`:'<span></span>'}<button class="s2go" data-ask="${e.id}">${S.asked[e.id]?'Inscrit':'S’inscrire'}</button></div></div></article>`}
 if(ims.length>2)return `<article class="sp2 ph mul">${sPh(p)}<div class="s2bd">${p.t?`<p class="stx">${p.t}</p>`:''}<div class="s2meta">${p.score?`<span class="sscore">${p.score}</span>`:''}${lieu}</div>${s2Ft(p)}</div></article>`;
 if(ims.length===2)return `<article class="sp2 duo"><div class="s2duo"><i style="${bg(gi(ims[0]))}"></i><i style="${bg(gi(ims[1]))}"></i></div><div class="s2bd">${p.t?`<p class="stx">${p.t}</p>`:''}${lieu}${s2Ft(p)}</div></article>`;
 if(!ims.length&&p.score)return `<article class="sp2 sc"><small>${p.k}</small><b class="s2num">${p.score}</b>${p.t?`<p class="stx">${p.t}</p>`:''}${lieu}${s2Ft(p)}</article>`;
 if(!ims.length){const c=['li','pe','br'][i%3];return `<article class="sp2 tx ${c}"><span class="s2qq">“</span><p class="s2big">${p.t}</p>${lieu}${s2Ft(p)}</article>`}
 return `<article class="sp2 ph ${i%3===1?'sq':''}"><i class="sph" style="${bg(gi(ims[0]))}">${p.score?`<em class="s2sc">${p.score}</em>`:''}</i><div class="s2bd">${p.t?`<p class="stx">${p.t}</p>`:''}${lieu}${s2Ft(p)}</div></article>`}
/* piste 3 · la pile : une activité par écran, on fait défiler la pile */
function sPost3(p,i,n){const e=p.ev&&byId(p.ev);const top=`<div class="p3hd">${sAu(p)}</div>`;
 const ft=`<footer><span class="sme">${sLieu(p)}${sAvec(p)}</span>${sSpark(p)}</footer>`;
 if(e){const d=e.jour.split(' '),asked=S.asked[e.id];return `<article class="sp3 cli rel">${top}<p class="stx xl">${p.t}</p><div class="relim" data-open="${e.id}" style="${bg(sp(e.img))}"></div><div class="relif" data-open="${e.id}"><strong>${e.titre}</strong><small>${d[0]} ${d[1]} décembre · ${e.h} · ${e.lieu}</small><small>${e.par} · officiel · ${e.ins} inscrits</small></div><button class="relgo" data-ask="${e.id}">${asked?'Inscrit':'S’inscrire'}</button><footer><span></span>${sSpark(p)}</footer></article>`}
 if(p.score&&!p.im)return `<article class="sp3 cbr">${top}<div class="sbig">${p.score}</div>${p.t?`<p class="stx">${p.t}</p>`:''}${ft}</article>`;
 if(!p.im)return `<article class="sp3 cpe">${top}<p class="stx xl">${p.t}</p>${ft}</article>`;
 return `<article class="sp3 cwh">${top}${sPh(p)}${p.score?`<span class="sscore">${p.score}</span>`:''}${p.t?`<p class="stx">${p.t}</p>`:''}${ft}</article>`}
function socFeed(){const v=PISTE==='partie'?'o1':PISTE==='carte'?'o2':'o3',ps=socList();
 if(!ps.length)return `<p class="sempt">Rien en ${S.socSp.toLowerCase()} pour l’instant. Raconte la tienne !</p>`;
 if(v==='o2'){const cols=arr=>{const c=[[],[]],h=[0,0];arr.forEach((p,j)=>{const k=h[0]<=h[1]?0:1;c[k].push(sPost2(p,j));h[k]+=s2H(p)});return `<div class="sg2"><div>${c[0].join('')}</div><div>${c[1].join('')}</div></div>`};
  const cut=S.socSp==='Tous'&&ps.length>6?6:ps.length;return cols(ps.slice(0,cut))+(cut<ps.length?s2People()+cols(ps.slice(cut)):'')}
 if(v==='o3')return racHTML()+ps.map((p,i)=>sPost3(p,i,ps.length)).join('');
 return ps.map(sPost1).join('')}
/* piste 3 : la carte « Raconte ta séance » se transforme sur place en éditeur de post */
const RAC={open:false,k:'Surf',t:'',ph:'',lieu:'',avec:[],score:'',tool:''};
const RPH={Surf:['post_bodysurf'],Padel:[],Running:[],Yoga:[]};
function racPics(){const z=SPX.me.find(q=>q.n===RAC.k)||SPX.me[0];return [...(RPH[RAC.k]||[]),sp(z.k)]}
function racHTML(){const me=`<i class="skt" style="${bg(ME.img)}"></i>`;
 if(!RAC.open)return `<div class="rac"><button class="racl" data-rac="open">${me}<span>Raconte ta séance…</span></button></div>`;
 const tool=(k,l,v)=>`<button class="${RAC.tool===k?'on':''} ${v?'set':''}" data-rac="tool" data-v="${k}">${v||l}</button>`;
 const opt=(k,v,lab,on)=>`<button class="${on?'on':''}" data-rac="${k}" data-v="${v}">${lab}</button>`;
 let sub='';
 if(RAC.tool==='ph')sub=`<div class="racph">${racPics().map(s=>`<button class="${RAC.ph===s?'on':''}" data-rac="ph" data-v="${s}" aria-label="Choisir la photo" style="${bg(s.includes('/')?s:IMG+s+'.jpg')}"></button>`).join('')}</div>`;
 if(RAC.tool==='lieu')sub=`<div class="racop">${ALL.filter(x=>x.type==='lieu').map(x=>opt('lieu',x.nom,x.nom,RAC.lieu===x.nom)).join('')}</div>`;
 if(RAC.tool==='avec')sub=`<div class="racop">${SUIV.map(id=>{const d=byId(id);return opt('avec',d.i,d.n,RAC.avec.includes(d.i))}).join('')}</div>`;
 if(RAC.tool==='score')sub=`<input id="racs" class="racin" placeholder="6-2 · 3-6, ou 42 min" aria-label="Score ou temps" value="${RAC.score}">`;
 const pic=RAC.ph?(RAC.ph.includes('/')?RAC.ph:IMG+RAC.ph+'.jpg'):'';
 return `<div class="rac open"><header>${me}<div><strong>Cindy S.</strong><small>${RAC.k} · Aujourd’hui</small></div><button class="racx" data-rac="close" aria-label="Fermer">×</button></header>
 <textarea id="ract" rows="3" placeholder="Raconte ta séance…" aria-label="Ton texte">${RAC.t}</textarea>
 ${pic?`<div class="racim" style="${bg(pic)}"></div>`:''}
 <div class="racsp">${SPX.me.map(z=>opt('k',z.n,z.n,RAC.k===z.n)).join('')}</div>
 <div class="racto">${tool('ph','Photo',RAC.ph?'1 photo':'')}${tool('lieu','Où',RAC.lieu)}${tool('avec','Avec qui',RAC.avec.map(i=>WHO(i).split(' ')[0]).join(', '))}${tool('score','Score',RAC.score)}</div>
 ${sub}
 <button class="racgo" data-rac="pub">Publier</button><button class="racev" data-rac="event">Relayer plutôt un event</button></div>`}
document.addEventListener('input',e=>{if(e.target.id==='ract')RAC.t=e.target.value;if(e.target.id==='racs')RAC.score=e.target.value});
document.addEventListener('click',e=>{const b=e.target.closest('[data-rac]');if(!b)return;e.stopPropagation();const a=b.dataset.rac,v=b.dataset.v,card=b.closest('.rac');
 if(a==='event'){openCompose();CP.mode='ev';$('#cpb').innerHTML=composeBody();return}
 if(a==='pub'){if(!RAC.t.trim()&&!RAC.ph&&!RAC.score){card.querySelector('#ract').focus();toast('Écris un mot ou ajoute une photo');return}
  const np={id:'n'+Date.now(),by:'u19',k:RAC.k,im:RAC.ph||null,ims:RAC.ph?[RAC.ph]:[],t:RAC.t.trim()||null,ev:null,lieu:RAC.lieu||null,avec:[...RAC.avec],score:RAC.score,d:'Aujourd’hui',sk:0};
  SOC.unshift(np);POSTS.me.unshift(np);Object.assign(RAC,{open:false,t:'',ph:'',lieu:'',avec:[],score:'',tool:''});renderRoot();toast('Publié dans le Social');return}
 if(a==='open'){RAC.open=true;if(S.socSp&&S.socSp!=='Tous')RAC.k=S.socSp}
 if(a==='close'){RAC.open=false;RAC.tool=''}
 if(a==='tool')RAC.tool=RAC.tool===v?'':v;
 if(a==='k'){RAC.k=v;RAC.ph=''}
 if(a==='ph')RAC.ph=RAC.ph===v?'':v;
 if(a==='lieu')RAC.lieu=RAC.lieu===v?'':v;
 if(a==='avec')RAC.avec=RAC.avec.includes(v)?RAC.avec.filter(i=>i!==v):[...RAC.avec,v];
 card.outerHTML=racHTML();if(a==='open')$('#ract').focus()},true);
function social(){const v=PISTE==='partie'?'o1':PISTE==='carte'?'o2':'o3';
 return `<section class="view soc2 ${v} pad-b" data-v="social"><div class="sohd">${statusbar()}<div class="sotop"><h1>Social</h1>${v!=='o3'?`<button class="fab2" data-act="raconte">${plus}<span>Raconter</span></button>`:''}<button class="sme2" data-tab="profil" style="${bg(ME.img)}" aria-label="Mon profil"></button></div>
 ${false?`<div class="sotg"><button class="${S.socT==='autour'?'on':''}" data-soct="autour">Autour de toi</button><button class="${S.socT==='abo'?'on':''}" data-soct="abo">Abonnements</button></div>`:''}
 ${socSports(v)}</div><div class="sofeed" id="sofeed">${socFeed()}</div><div style="height:${v==='o3'?200:150}px"></div>
 </section>`}

/* ===== Raconter une activité ===== */
/* ===== Raconter une activité : trois UX (10/12 soir)
   Piste 1 : la photo d'abord (grille, puis la phrase et des étiquettes).
   Piste 2 : la bottom sheet de l'app (une phrase, une barre d'icônes, un panneau par icône).
   Piste 3 : pas à pas, une question par écran, chacune se passe. ===== */
const CP={mode:'act',k:'Surf',ph:'post_bodysurf',phs:['post_bodysurf'],t:'Première vraie gauche à la Côte des Basques ce matin.',avec:['u01'],date:'Aujourd’hui',ev:'e1',prof:true,score:'',lieu:'Côte des Basques',step:0,tool:'',sk:0};
window.CP=CP;
const CPH={Surf:'Ex. 3 vagues, 2 h à l’eau',Padel:'Ex. 6-4, 6-2',Running:'Ex. 10 km en 54 min',Yoga:'Ex. 1 h de vinyasa'};
const CPG=['post_bodysurf',sp('surfing'),'post_run_rue','post_padel_femme','post_padel_duo','post_run_piste','post_run_course',sp('yoga'),'post_padel_coup'];
const CPL=['Côte des Basques','Lac Marion','Grande Plage','Terrains de padel, Anglet'];
const CPA=['u01','u03','u08','u06','u16'];
const ICAM='<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8.5 6l1.5-2.5h4L15.5 6"/></svg>';
const ITAG='<svg viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/></svg>';
const ISPT='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3.5 9.5c5 1.5 12 1.5 17 0M3.5 14.5c5-1.5 12-1.5 17 0M12 3v18"/></svg>';
const IEVT='<svg viewBox="0 0 24 24"><path d="M4 9h12l-3-3M20 15H8l3 3"/></svg>';
const vOf=()=>PISTE==='partie'?'o1':PISTE==='carte'?'o2':'o3';
const ta=(ph,rows=2)=>`<textarea class="cpta" rows="${rows}" placeholder="${ph}" oninput="CP.t=this.value">${CP.t||''}</textarea>`;
const spCh=()=>`<div class="cpsp">${SPX.me.map(z=>`<button class="${CP.k===z.n?'on':''}" data-cp="k" data-v="${z.n}"><i style="${bg(sp(z.k))}"></i>${z.n}</button>`).join('')}</div>`;
const avCh=()=>`<div class="cpav2">${CPA.map(i=>`<button class="${CP.avec.includes(i)?'on':''}" data-cp="avec" data-v="${i}"><i style="${bg(u(i))}"></i><span>${WHO(i).split(' ')[0]}</span></button>`).join('')}</div>`;
const evCh=()=>`<div class="cpev">${E.map(e=>`<button class="${CP.ev===e.id?'on':''}" data-cp="ev" data-v="${e.id}">${sEv(e,'c').replace(/<button class="sevb"[^>]*>[^<]*<\/button>/,'')}</button>`).join('')}</div>`;
const gal=(cls='')=>`<div class="cpgal ${cls}">${CPG.map(s=>`<button class="${CP.phs.includes(s)?'on':''}" data-cp="ph" data-v="${s}" style="${bg(gi(s))}">${CP.phs.includes(s)?`<b>${CP.phs.indexOf(s)+1}</b>`:'<b class="o"></b>'}</button>`).join('')}</div>`;

/* piste 1 : la photo d'abord */
function cmp1(){
 if(CP.mode==='ev')return `<div class="c1top"><button data-cp="mode" data-v="act">Retour</button><b>Relayer un event</b><button class="go" data-act="publish2">Publier</button></div>
  <div class="cpb">${evCh()}<div class="cpl">Ton mot</div>${ta('Allez venez les copains !')}</div>`;
 if(!CP.step)return `<div class="c1top"><button data-act="back">Annuler</button><b>Nouvelle activité</b><button class="go" data-cp="step" data-v="1">Suivant</button></div>
  <div class="c1big" style="${CP.phs[0]?bg(gi(CP.phs[0])):''}">${CP.phs.length>1?`<span class="sphn">${CP.phs.length} photos</span>`:''}${CP.phs.length?'':'<span class="c1no">Pas de photo, juste une phrase</span>'}</div>
  <div class="c1bar"><b>Récents</b><span>Plusieurs photos : touche-les dans l’ordre</span></div>${gal('g3')}
  <div class="c1alt"><button data-cp="step" data-v="1" onclick="CP.phs=[];CP.ph=''">Sans photo</button><button data-cp="mode" data-v="ev">Relayer un event</button></div>`;
 const tok=(ic,l,v,on)=>`<button class="c1tk ${on?'on':''}" data-cp="tool" data-v="${l}">${ic}<span>${v}</span></button>`;
 const pan={Sport:spCh(),Où:`<div class="cpsp">${CPL.map(l=>`<button class="${CP.lieu===l?'on':''}" data-cp="lieu" data-v="${l}">${l}</button>`).join('')}</div>`,'Avec qui':avCh(),Score:`<input class="cpsc big" placeholder="${CPH[CP.k]||'Ton résultat'}" value="${CP.score}" oninput="CP.score=this.value">`,Quand:`<div class="cpsp">${['Aujourd’hui','Hier','Choisir'].map(d=>`<button class="${CP.date===d?'on':''}" data-cp="date" data-v="${d}">${d}</button>`).join('')}</div>`};
 return `<div class="c1top"><button data-cp="step" data-v="0">Retour</button><b>Nouvelle activité</b><button class="go" data-act="publish2">Publier</button></div>
 <div class="cpb"><div class="c1w">${CP.phs.length?`<i style="${bg(gi(CP.phs[0]))}">${CP.phs.length>1?`<b>${CP.phs.length}</b>`:''}</i>`:''}${ta('Raconte en une phrase…',4)}</div>
 <div class="c1tks">${tok(ISPT,'Sport',CP.k,1)}${tok(I.pin,'Où',CP.lieu||'Où ?',CP.lieu)}${tok(I.ppl||'','Avec qui',CP.avec.length?CP.avec.map(i=>WHO(i).split(' ')[0]).join(', '):'Avec qui ?',CP.avec.length)}${tok(ITAG,'Score',CP.score||'Un score ?',CP.score)}${tok(I.cal,'Quand',CP.date,1)}</div>
 ${CP.tool?`<div class="c1pan"><div class="cpl">${CP.tool}</div>${pan[CP.tool]||''}</div>`:''}
 <button class="cptg ${CP.prof?'on':''}" data-cp="prof" data-v="x"><span><b>Ajouter à ma fiche ${CP.k}</b><small>Elle apparaît aussi sur ton profil</small></span><i></i></button></div>`}

/* piste 2 : bottom sheet */
function cmp2(){const tools=[['photo',ICAM,'Photos'],['sport',ISPT,'Sport'],['lieu',I.pin,'Où'],['avec',I.ppl||'','Avec qui'],['score',ITAG,'Score'],['date',I.cal,'Quand'],['ev',IEVT,'Event']];
 const pan={photo:gal('g4'),sport:spCh(),lieu:`<div class="cpsp">${CPL.map(l=>`<button class="${CP.lieu===l?'on':''}" data-cp="lieu" data-v="${l}">${l}</button>`).join('')}</div>`,avec:avCh(),score:`<input class="cpsc" placeholder="${CPH[CP.k]||'Ton résultat'}" value="${CP.score}" oninput="CP.score=this.value">`,date:`<div class="cpsp">${['Aujourd’hui','Hier','Choisir'].map(d=>`<button class="${CP.date===d?'on':''}" data-cp="date" data-v="${d}">${d}</button>`).join('')}</div>`,ev:evCh()};
 const chips=[CP.k&&`<span>${ISPT}${CP.k}</span>`,CP.lieu&&`<span>${I.pin}${CP.lieu}</span>`,CP.avec.length&&`<span>avec ${CP.avec.map(i=>WHO(i).split(' ')[0]).join(', ')}</span>`,CP.score&&`<span>${CP.score}</span>`,`<span>${CP.date}</span>`].filter(Boolean).join('');
 return `<div class="c2scrim" data-act="back"></div><div class="c2sh"><i class="c2grab"></i>
 <div class="c2hd"><i style="${bg(ME.img)}"></i>${ta('Qu’as-tu fait aujourd’hui ?',2)}</div>
 ${CP.phs.length?`<div class="c2ph">${CP.phs.map(s=>`<i style="${bg(gi(s))}"></i>`).join('')}</div>`:''}
 <div class="c2ch">${chips}</div>
 ${CP.tool?`<div class="c2pan">${pan[CP.tool]}</div>`:''}
 <div class="c2tb">${tools.map(([k,ic,l])=>`<button class="${CP.tool===k?'on':''}" data-cp="tool" data-v="${k}" aria-label="${l}">${ic}</button>`).join('')}<button class="go" data-act="publish2">Publier</button></div></div>`}

/* piste 3 : une question par écran */
const C3=[{q:'Tu as fait quoi ?',c:'cpe'},{q:'Où ça ?',c:'cwh'},{q:'Avec qui ?',c:'cli'},{q:'Un score, un temps ?',c:'cbr'},{q:'Une photo, un mot ?',c:'cwh'}];
function cmp3(){const s=CP.step,st=C3[s];
 const body=[()=>`<div class="c3sp">${SPX.me.map(z=>`<button class="${CP.k===z.n?'on':''}" data-cp="k" data-v="${z.n}"><i style="${bg(sp(z.k))}"></i><b>${z.n}</b></button>`).join('')}</div><button class="c3ev" data-cp="mode" data-v="ev">${IEVT}Plutôt relayer un event</button>`,
  ()=>`<div class="c3l">${CPL.map((l,i)=>`<button class="${CP.lieu===l?'on':''}" data-cp="lieu" data-v="${l}">${I.pin}<span><b>${l}</b><small>${i?'déjà venu ici':'ta position actuelle'}</small></span></button>`).join('')}</div>`,
  ()=>avCh(),
  ()=>`<input class="cpsc huge" placeholder="${CPH[CP.k]||'Ton résultat'}" value="${CP.score}" oninput="CP.score=this.value"><p class="c3h">Écris-le comme tu veux, chaque sport compte à sa façon.</p>`,
  ()=>`${gal('g3')}${ta('Un mot pour raconter…',2)}<button class="cptg ${CP.prof?'on':''}" data-cp="prof" data-v="x"><span><b>Ajouter à ma fiche ${CP.k}</b><small>Elle apparaît aussi sur ton profil</small></span><i></i></button>`];
 if(CP.mode==='ev')return `<div class="c3top"><button data-cp="mode" data-v="act">Retour</button></div><div class="c3card cli"><h2>Quel event ?</h2>${evCh()}${ta('Allez venez les copains !')}</div><div class="c3nav"><span></span><button class="go" data-act="publish2">Publier</button></div>`;
 return `<div class="c3top"><button data-act="back">Annuler</button><div class="c3pr">${C3.map((z,i)=>`<i class="${i<=s?'on':''}"></i>`).join('')}</div><button data-cp="step" data-v="${Math.min(s+1,4)}">${s<4&&s>0?'Passer':''}</button></div>
 <div class="c3card ${st.c}"><small>${s+1} sur 5</small><h2>${st.q}</h2>${body[s]()}</div>
 <div class="c3nav">${s?`<button data-cp="step" data-v="${s-1}">Retour</button>`:'<span></span>'}${s<4?`<button class="go" data-cp="step" data-v="${s+1}">Suivant</button>`:`<button class="go" data-act="publish2">Publier</button>`}</div>`}
function composeBody(){const v=vOf();return v==='o1'?cmp1():v==='o2'?cmp2():cmp3()}
function composeView(){const v=vOf();return `<section class="view cmp ${v} off" data-v="compose">${v==='o2'?'':`<div class="cphd">${statusbar()}</div>`}<div id="cpb" class="cpw">${composeBody()}</div></section>`}
function openCompose(){CP.step=0;CP.tool='';CP.mode='act';const v=$('#views');const cur=v.lastElementChild;const sheet=vOf()==='o2';v.insertAdjacentHTML('beforeend',composeView());const nx=v.lastElementChild;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{nx.classList.remove('off');if(!sheet)cur.classList.add('back')}));S.stack.push('compose');root.classList.add('deep')}

function detail(id){if(String(id).startsWith('ed:'))return edView(id.slice(3));if(String(id).startsWith('ls:'))return lsView(id.slice(3));if(String(id).startsWith('sp:')){const [,o,k]=id.split(':');return sportView(PFX(o),o==='me',k)}const x=byId(id);if(x.type==='dispo')return pf(x,false);return PISTE==='carte'?fxG(x):PISTE==='fusion'?fxP(x):fxN(x)}

/* ===== Profil ===== */
function profilOld(){return `<section class="view pf pad-b" data-v="profil"><div class="cap"><div class="capsule"><button class="cb" aria-label="Paramètres">${I.gear}</button></div></div>
 <div class="hero" style="${bg(ME.img)}"></div>
 <div class="id"><div class="l"><h1>${ME.name}</h1><div class="sub">${ME.ville} · France</div>
  <div class="meta"><button class="tg ${S.dispo?'on':''}" data-act="dispo"><span class="sw"></span>Dispo</button><button class="mod">Modifier</button></div></div>
  <div class="xpc"><img src="${AS}icons/xpcard.svg" alt=""><b>myXP<br>CARD</b><span class="trust" style="justify-content:center;gap:4px">${I.chk}14 parties</span></div></div>
 <div class="num"><div><b>128</b><span>Abonnés</span></div><div><b>86</b><span>Abonnements</span></div></div>
 <div class="sec"><h3>Mes sports</h3><span>4</span></div>
 <div class="sports">${[['Surf','surfing','Depuis 2014'],['Padel','padel','Depuis 2021'],['Running','running','Depuis 2018'],['Yoga','yoga','Depuis 2023']].map(([n,i,d])=>`<div class="spc"><i style="${bg(sp(i))}"></i><b>${n}</b><span>${d}</span></div>`).join('')}</div>
 <div class="sec"><h3>Mes prochaines parties</h3><span>1</span></div>
 <div class="act"><i style="${bg(sp('running'))}"></i><div><b>Running · Lac Marion</b><span>Sam. 12 déc. · 9h · avec Maïa D. et 4 autres</span></div></div>
 <div class="sec"><h3>Mes dernières activités</h3><span>3</span></div>
 ${[['surfing','Surf · Côte des Basques','Dim. 6 déc. · avec Ane B.'],['padel','Padel · Anglet','Jeu. 3 déc. · avec Peio E., Hugo M.'],['yoga',"Yoga · Plage de la Milady",'Dim. 29 nov. · event de la Ville de Biarritz']].map(([i,a,b])=>`<div class="act"><i style="${bg(sp(i))}"></i><div><b>${a}</b><span>${b}</span></div></div>`).join('')}
</section>`}

/* ===== Social ===== */
function socialOld(){const posts=[
 ['surfing','u01','Ane B.','Surf · Côte des Basques','Session de 7 h, personne à l’eau, le rêve.',18,170],
 ['padel','u03','Peio E.','Padel · Anglet','Partie serrée avec Hugo, revanche jeudi ?',9,120],
 ['running','u16','Maïa D.','Running · Lac Marion','3 tours, on était 6. On remet ça samedi.',12,150],
 ['basque-pelota','u11','Ximun L.','Pelote basque · Plaza Berri','Premier match de la saison.',7,130],
 ['yoga','u06','Inès R.','Event · Ville de Biarritz','Le yoga face à l’océan, merci la mairie.',21,160],
 ['beach-volleyball','u08','Hugo M.','Beach-volley · Grande Plage','Encore 2 places samedi, viens.',5,120]];
 const card=p=>`<div class="post cz"><div class="ph" style="${bg(sp(p[0]))};height:${p[6]}px"></div><div class="au"><i style="${bg(u(p[1]))}"></i>${p[2]}</div><div class="tgd">${p[3]}</div><p>${p[4]}</p><div class="sk">${p[5]} ${I.spark}</div></div>`;
 return `<section class="view soc" data-v="social">${statusbar()}<div class="hd2"><h1>Social</h1><span class="me" style="${bg(ME.img)}"></span></div>
 <div class="cols"><div class="col">${posts.filter((_,i)=>i%2===0).map(card).join('')}</div><div class="col">${posts.filter((_,i)=>i%2===1).map(card).join('')}</div></div>
 <button class="fab" aria-label="Raconter une activité">${I.plus}</button></section>`}

/* ===== Messagerie : demande avant d'écrire ===== */
function messages(){return `<section class="view msg" data-v="messages">${statusbar()}<h1>Messagerie</h1>
 ${S.req==='pending'?`<div class="lab">Demandes · 1</div><div class="rq cz"><div class="t"><i style="${bg(u('u08'))}"></i><div><b>Hugo M. veut t'écrire</b><span>Vous avez joué au padel jeudi à Anglet</span></div></div><div class="a"><button class="btn k" data-act="accept">Accepter</button><button class="btn l" data-act="refuse">Refuser</button></div></div>`:''}
 <div class="lab">Conversations</div>
 ${S.req==='ok'?`<div class="cv cz"><i style="${bg(u('u08'))}"></i><div class="tx"><b>Hugo M.</b><span>Vous pouvez maintenant vous écrire</span></div><em>à l'instant</em></div>`:''}
 <div class="cv cz"><i style="${bg(u('u03'))}"></i><div class="tx"><b>Partie de padel · jeudi</b><span>Peio E. : Terrain 2, on se retrouve à 18h20</span></div><em>21:04</em></div>
 <div class="cv cz"><i style="${bg(u('u01'))}"></i><div class="tx"><b>Ane B.</b><span>Super session ce matin !</span></div><em>Dim.</em></div>
 <div class="cv cz"><i style="${bg(u('u16'))}"></i><div class="tx"><b>Running · Lac Marion</b><span>Maïa D. : RDV au parking côté golf</span></div><em>Ven.</em></div>
</section>`}

/* ===== Feuille « Propose une partie » ===== */
let F={sport:'Padel',jour:"Aujourd'hui",n:4,niv:'Tous niveaux',lieu:'Terrains de padel, Anglet'};
function sheet(){const sh=$('#sheet');
 const o=(k,arr)=>`<div class="opts">${arr.map(v=>{const img=Array.isArray(v)?v[1]:null;const val=Array.isArray(v)?v[0]:v;return `<button class="op ${F[k]===val?'on':''}" data-f="${k}" data-v="${val}">${img?`<img src="${sp(img)}" alt="">`:''}${val}</button>`}).join('')}</div>`;
 sh.innerHTML=`<div class="hdl2"></div><div class="top"><h2>Propose une partie</h2><button data-act="close">Annuler</button></div><div class="in">
 <div class="lbl">Sport</div>${o('sport',SPORTS.slice(1).map(([n,i])=>[n,i]))}
 <div class="lbl">Quand</div>${o('jour',["Aujourd'hui",'Demain','Sam. 12','Dim. 13'])}<div class="pill" style="margin-top:10px">${I.cal}18h30<span>Modifier</span></div>
 <div class="lbl">Où</div><div class="pill">${I.pin}${F.lieu}<span>Modifier</span></div>
 <div class="lbl">Joueurs en tout</div><div class="step"><button data-act="minus">−</button><b id="nn">${F.n}</b><button data-act="plus">+</button></div>
 <div class="lbl">Niveau</div>${o('niv',['Tous niveaux','Débutant','Intermédiaire','Confirmé'])}
 </div><div class="foot"><button class="btn g" data-act="publish">Publier la partie</button></div>`;
}
function openSheet(lieu){if(lieu)F.lieu=lieu;sheet();$('#sheet').classList.add('on');$('#scrim').classList.add('on')}
function closeSheet(){$('#sheet').classList.remove('on');$('#scrim').classList.remove('on')}


/* ===== Recherche : résultats en direct (Meetup) + filtres simples (Airbnb) ===== */
const SF={q:'',quoi:{partie:true,event:true,lieu:true,dispo:true,club:true},t:'tout',sport:'Tous',quand:'Toute la semaine',dist:'10 km',niv:'Tous niveaux'};
const KM=x=>parseFloat((x.km||'1').replace(',','.'));
function searchResults(allT){
 const q=SF.q.trim().toLowerCase();
 const txt=x=>[x.sport,x.lieu,x.ville,x.titre,x.nom,x.n,x.s,x.k,x.par].filter(Boolean).join(' ').toLowerCase();
 const dmax=parseFloat(SF.dist);
 return ALL.filter(x=>SF.quoi[x.type]).filter(x=>allT||SF.t==='tout'||x.type===SF.t)
  .filter(x=>!q||txt(x).includes(q))
  .filter(x=>SF.sport==='Tous'||(x.sport||x.s||'').includes(SF.sport)||(x.type==='lieu'&&x.k.toLowerCase().includes(SF.sport.toLowerCase())))
  .filter(x=>SF.quand==='Toute la semaine'||x.type==='lieu'||x.type==='dispo'?true:SF.quand==="Aujourd'hui"?x.when==='now':SF.quand==='Ce week-end'?x.when==='week':false)
  .filter(x=>x.type!=='partie'||SF.niv==='Tous niveaux'||x.niv===SF.niv||x.niv==='Tous niveaux'||x.niv.startsWith('Débutant')&&SF.niv==='Débutant')
  .filter(x=>(x.lat?parseFloat(kmOf(x).replace(',','.')):KM(x))<=dmax);
}
const dispoRowL=d=>`<div class="lr" data-open="${d.id}"><i style="${bg(u(d.i))};border-radius:50%;box-shadow:0 0 0 2px #000,0 0 0 4px var(--state-active)"></i><div class="tx"><div class="tag">Dispo · ${d.km}</div><b>${d.n}</b><span>${d.s}</span></div>${chev}</div>`;
function resultsHTML(){const r=searchResults();
 if(!r.length)return `<div class="sempty"><b>Rien pour l’instant</b><span>Élargis la distance, ou propose ta partie.</span><button class="nbtn k" data-act="propose">Proposer une partie</button></div>`;
 const g=[['partie','Parties'],['event','Events officiels'],['lieu','Lieux'],['dispo','Sportifs Dispo']];
 return g.map(([k,l])=>{const it=r.filter(x=>x.type===k);if(!it.length)return '';return `<div class="sgh">${l}<span>${it.length}</span></div>`+it.map(x=>{
  if(k==='partie')return `<div class="srow" data-open="${x.id}"><i style="${bg(sp(x.img))}"></i><div><b>${x.sport}, ${x.when==='now'?'aujourd’hui':x.jour.split(' ').slice(0,2).join(' ')} ${x.h}</b><span>${x.lieu} · ${x.org.n} propose</span></div><em>${x.tot-x.inn.length===1?'1 place':(x.tot-x.inn.length)+' places'}</em></div>`;
  if(k==='event')return `<div class="srow" data-open="${x.id}"><i style="${bg(sp(x.img))}"></i><div><b>${x.titre}</b><span>${x.par} · ${x.jour.split(' ').slice(0,2).join(' ')} · ${x.h}</span></div><em class="o">${I.chk}</em></div>`;
  if(k==='lieu')return `<div class="srow" data-open="${x.id}"><i style="${bg(x.img)}"></i><div><b>${x.nom}</b><span>${x.k} · ${x.joueurs} sportifs</span></div></div>`;
  return `<div class="srow" data-open="${x.id}"><i class="ds" style="${bg(u(x.i))}"></i><div><b>${x.n}</b><span>${x.s} · à ${x.km}</span></div></div>`}).join('')}).join('');}
const SP={sport:['Tous',...SPORTS.map(x=>x[0]).filter(n=>n!=='Tous')],quand:['Toute la semaine',"Aujourd'hui",'Ce week-end'],dist:['10 km','1 km','5 km','20 km']};
const SPL={sport:v=>v==='Tous'?'Sport':v,quand:v=>v==='Toute la semaine'?'Quand':v,dist:v=>v==='10 km'?'Distance':'À '+v};
function filtersHTML(open){return `<div class="sfrow">${Object.keys(SP).map(k=>`<button class="sp ${open===k?'open':''} ${SPL[k](SF[k])!==({sport:'Sport',quand:'Quand',dist:'Distance'})[k]?'set':''}" data-sp="${k}">${SPL[k](SF[k])}<svg viewBox="0 0 12 12"><path d="M3 4.5l3 3 3-3"/></svg></button>`).join('')}</div>
 ${open?`<div class="sopts2">${SP[open].map(v=>`<button class="so2 ${SF[open]===v?'on':''}" data-sf="${open}" data-v="${v}">${v==='Tous'?'Tous les sports':v==='Toute la semaine'?'Toute la semaine':v}</button>`).join('')}</div>`:''}`}
/* ===== Recherche, une par piste (10/12) =====
   Ce que l'app a aujourd'hui : un nom ou un club, un sport, une ville, un rayon (1 à 50 km), filtres Disponible · Club · Événement.
   Ce que l'atelier a mis : tous les sports (A43), « En ce moment · Cette semaine » week-end en tête (A46), partie · event · lieu (A45). */
const SQ=[['Toute la semaine','Cette semaine'],["Aujourd'hui","Aujourd’hui"],['Ce week-end','Ce week-end']];
const STY=[['tout','Tout'],['partie','Parties'],['event','Events'],['lieu','Lieux'],['dispo','Dispo'],['club','Clubs']];
const SDI=['1 km','2 km','5 km','10 km','20 km','50 km'];
const sKm=x=>x.lat?kmOf(x):(x.km||'');
const sKmN=x=>parseFloat(sKm(x).replace(',','.'))||0;
const sFree=p=>p.tot-p.inn.length;
const sDay=x=>x.when==='now'?'Aujourd’hui':(DAYL[x.jour.split(' ')[0]]||x.jour.split(' ')[0])+' '+x.jour.split(' ')[1];
const sPl=p=>sFree(p)===1?'1 place':sFree(p)+' places';
/* une forme par type, dans chaque piste */
function sRow(x,v){const km=sKm(x);
 if(x.type==='partie')return `<div class="sr ${v} tp" data-open="${x.id}"><i class="ph" style="${bg(sp(x.img))}"></i><div><b>${x.sport}${v==='s1'?'':' · '+(x.when==='now'?'auj. ':x.jour.split(' ')[0]+' ')+x.h}</b><span>${x.org.n} propose · ${x.lieu}</span></div><em>${sPl(x)}</em></div>`;
 if(x.type==='event'){const j=x.jour.split(' ');return `<div class="sr ${v} te" data-open="${x.id}"><span class="cal"><small>${j[0].replace('.','')}</small><b>${j[1]}</b></span><div><b>${x.titre}</b><span><i class="lg" style="${bg(x.lg)}"></i>${x.par} · ${x.h}</span></div><em class="g">${x.ins} inscrits</em></div>`}
 if(x.type==='lieu')return `<div class="sr ${v} tl" data-open="${x.id}"><i class="lp" style="${bg(x.img)}"><b>${I.pin}</b></i><div><b>${x.nom}</b><span>${x.k} · ${x.joueurs} sportifs y jouent</span></div><em class="n">${km}</em></div>`;
 if(x.type==='club')return `<div class="sr ${v} tc" data-open="${x.id}"><i class="lgo" style="${bg(x.lg)}"></i><div><b>${x.nom}</b><span>Club de ${x.sport.toLowerCase()} · ${x.ville}</span></div><em class="n">${km}</em></div>`;
 return `<div class="sr ${v} td" data-open="${x.id}"><i class="av" style="${bg(u(x.i))}"></i><div><b>${x.n}</b><span>${x.s}</span></div><em class="d">Dispo · ${x.km}</em></div>`}
/* piste 3 : un résultat = une carte, comme sur la fiche sport. Rien d'imbriqué. */
function s3Card(x){const km=sKm(x),pic=(u_)=>`<i class="skt" style="${bg(u_)}"></i>`;
 const card=(cl,thumb,t,sub,pill,big,side,foot)=>`<article class="s3c-i ${cl}" data-open="${x.id}"><header>${thumb}<div><strong>${t}</strong><small>${sub}</small></div>${pill?`<em>${pill}</em>`:''}</header>${big?`<div class="s3b3"><p>${big}</p>${side||''}</div>`:''}${foot?`<footer>${foot}</footer>`:''}</article>`;
 if(x.type==='partie')return card('c-br',pic(x.org.i?u(x.org.i):sp(x.img)),x.org.n,'propose une partie',sPl(x),x.sport,`<span><b>${x.h}</b>${x.when==='now'?'Aujourd’hui':sDay(x)}</span>`,`${x.lieu}${km?' · '+km:''}`);
 if(x.type==='event'){const d=x.jour.split(' ');return card('c-vi',pic(x.lg),x.par,'Event officiel',x.ins+' inscrits',x.titre,`<span><b>${d[1]}</b>${d[0]}</span>`,`${x.h} · ${x.lieu}`)}
 if(x.type==='lieu')return card('c-pe',pic(x.img),x.nom,x.k,km,'',null,`${x.joueurs} sportifs y jouent`);
 if(x.type==='club')return card('c-wh',pic(x.lg),x.nom,'Club de '+x.sport.toLowerCase()+' · '+x.ville,km,'',null,'');
 return card('c-bk',pic(u(x.i)),x.n,x.s,'Dispo · '+x.km,'',null,'')}
function sEmpty(){return `<div class="sempty"><b>Rien pour l’instant</b><span>Élargis la distance, ou propose ta partie.</span><button class="nbtn k" data-act="propose">Proposer une partie</button></div>`}
const SIC={tout:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></svg>',
 partie:'<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M14.5 14.6c.8-.4 1.6-.6 2.5-.6 2.2 0 3.8 1.5 4.3 4"/></svg>',
 event:'<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
 lieu:'<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
 dispo:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/></svg>',
 club:'<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V6z"/></svg>'};
const STY2=[['tout','Tout'],['partie','Parties'],['event','Events'],['lieu','Lieux'],['dispo','Sportifs'],['club','Clubs']];
/* piste 2 : une annonce par partie (photo en grand), un billet par event, des gens en ronds, des lieux sur la carte */
function s2Block(k,it){
 if(k==='partie')return `<div class="s2p ${SF.t==='partie'?'v':''}">${it.map(x=>`<article class="s2pc" data-open="${x.id}"><i style="${bg(sp(x.img))}"><em>${sPl(x)}</em></i><div><b>${x.sport} · ${x.when==='now'?'aujourd’hui':sDay(x).toLowerCase()} ${x.h}</b><span>${x.org.n} propose · ${x.lieu}</span><span>à ${sKm(x)}</span></div></article>`).join('')}</div>`;
 if(k==='event')return `<div class="s2e">${it.map(x=>{const j=x.jour.split(' ');return `<article class="s2ec" data-open="${x.id}"><span class="cal"><small>${j[0].replace('.','')}</small><b>${j[1]}</b><small>${x.h}</small></span><div><span class="o"><i style="${bg(x.lg)}"></i>${x.par} · officiel</span><b>${x.titre}</b><span>${x.lieu} · ${x.ins} inscrits</span></div><i class="ph" style="${bg(sp(x.img))}"></i></article>`}).join('')}</div>`;
 if(k==='dispo')return `<div class="s2d2">${it.map(x=>`<button data-open="${x.id}"><i style="${bg(u(x.i))}"></i><b>${x.n}</b><span>${x.s}</span><em>Dispo · ${x.km}</em></button>`).join('')}</div>`;
 if(k==='lieu')return `<div class="s2l">${it.map(x=>`<button data-open="${x.id}">${mapTile(x,0,72,'s2t')}<span><b>${x.nom}</b><small>${x.k} · ${x.joueurs} sportifs y jouent</small></span><em>${sKm(x)}</em></button>`).join('')}</div>`;
 return `<div class="s2l">${it.map(x=>`<button data-open="${x.id}"><i class="lgo" style="${bg(x.lg)}"></i><span><b>${x.nom}</b><small>Club de ${x.sport.toLowerCase()} · ${x.ville}</small></span><em>${sKm(x)}</em></button>`).join('')}</div>`}
function resultsHTML(){const r=searchResults(),v=PISTE==='partie'?'s1':PISTE==='carte'?'s2':'s3';
 if(v==='s1'){ /* nuit : comme l'accueil. Parties à l'heure, events en billet, clubs et lieux en cartes */
  if(!r.length)return sEmpty();
  const ps=r.filter(x=>x.type==='partie').sort((a,b)=>(a.when==='now'?0:parseInt(a.jour.split(' ')[1]))-(b.when==='now'?0:parseInt(b.jour.split(' ')[1]))||parseInt(a.h)-parseInt(b.h));
  const days=[...new Set(ps.map(sDay))];let h='';
  if(ps.length)h+=`<div class="s1h">Parties<span>${ps.length}</span></div>`+days.map(d=>`<div class="s1d">${d}</div>`+ps.filter(x=>sDay(x)===d).map(x=>`<div class="s1t"><b>${x.h}</b>${sRow(x,v)}</div>`).join('')).join('');
  const ev=r.filter(x=>x.type==='event').sort((a,b)=>parseInt(a.jour.split(' ')[1])-parseInt(b.jour.split(' ')[1]));
  if(ev.length)h+=`<div class="s1h">Events officiels<span>${ev.length}</span></div><div class="ntkl s1k">${ev.map(nTicket).join('')}</div>`;
  const ds=r.filter(x=>x.type==='dispo');if(ds.length)h+=`<div class="s1h">Sportifs Dispo<span>${ds.length}</span></div>`+ds.map(x=>sRow(x,v)).join('');
  const cs=r.filter(x=>x.type==='club');if(cs.length)h+=`<div class="s1h">Clubs<span>${cs.length}</span></div><div class="khz s1z">${cs.map(nClubN).join('')}</div>`;
  const ls=r.filter(x=>x.type==='lieu');if(ls.length)h+=`<div class="s1h">Où jouer<span>${ls.length}</span></div><div class="khz s1z">${ls.map(nLieuN).join('')}</div>`;
  return h}
 if(v==='s2'){
  if(!r.length)return sEmpty();
  const G=[['partie','Parties'],['event','Events officiels'],['dispo','Sportifs Dispo'],['lieu','Lieux'],['club','Clubs']];
  return G.map(([k,l])=>{const it=r.filter(x=>x.type===k).sort((a,b)=>sKmN(a)-sKmN(b));return it.length?`<div class="s2h">${l}<span>${it.length}</span></div>${s2Block(k,it)}`:''}).join('')}
 /* pile : d'abord « que cherches-tu ? », puis les résultats rangés par couleur */
 const open=!SF.q.trim()&&SF.t==='tout'&&SF.sport==='Tous';
 if(open){const all=searchResults(true),c=k=>all.filter(x=>x.type===k).length;
  return `<div class="s3d">Que cherches-tu ?</div><div class="s3w">${[['partie','Une partie','Rejoindre des gens qui jouent','kbr'],['event','Un event','Officiel, de la ville ou d’un club','kli'],['dispo','Quelqu’un','Un sportif, un ami','kbk'],['lieu','Un lieu','Un terrain, un spot','kpe'],['club','Un club','Pour s’inscrire ou le suivre','kwh']].map(([k,l,d,cl])=>`<button class="s3r ${cl}" data-sf="t" data-v="${k}"><span><b>${l}</b><small>${d}</small></span><em>${c(k)}</em></button>`).join('')}</div>
  <div class="s3d">Récemment</div><div class="s3rec">${['Padel','Ane B.','Côte des Basques'].map(q=>`<button data-rq="${q}">${I.search}<span>${q}</span></button>`).join('')}</div>`}
 if(!r.length)return sEmpty();
 const G=[['partie','Parties'],['event','Events officiels'],['lieu','Lieux'],['dispo','Sportifs Dispo'],['club','Clubs']];
 return G.map(([k,l])=>{const it=r.filter(x=>x.type===k);return it.length?`<div class="s3d">${l}<span>${it.length}</span></div><div class="s3c">${it.map(s3Card).join('')}</div>`:''}).join('')}
function filtersHTML(){const v=PISTE==='partie'?'s1':PISTE==='carte'?'s2':'s3';
 if(v==='s1'){const th=SPORTS.map(([n,img])=>`<button class="nth ${SF.sport===n?'on':''}" data-sf="sport" data-v="${n}"><i style="${img?bg(sp(img)):''}">${img?'':I.spark}</i><span>${n}</span></button>`).join('');
  return `<div class="nths s1n">${th}</div><div class="sty s1">${STY.map(([k,l])=>`<button class="${SF.t===k?'on':''}" data-sf="t" data-v="${k}">${l}</button>`).join('')}</div>`}
 if(v==='s2'){const ql=(SQ.find(q=>q[0]===SF.quand)||SQ[0])[1];const nd=SDI[(SDI.indexOf(SF.dist)+1)%SDI.length],nq=SQ[(SQ.findIndex(q=>q[0]===SF.quand)+1)%SQ.length][0];
  return `<div class="s2cat">${STY2.map(([k,l])=>`<button class="${SF.t===k?'on':''}" data-sf="t" data-v="${k}">${SIC[k]}<span>${l}</span></button>`).join('')}</div>
  <div class="s2f"><button data-sf="dist" data-v="${nd}"><small>Où</small><b>Dans ${SF.dist}</b></button><button data-sf="quand" data-v="${nq}"><small>Quand</small><b>${ql}</b></button></div>`}
 const tl=(STY.find(z=>z[0]===SF.t)||[])[1];
 return `<div class="ssp s3">${SF.t!=='tout'?`<button class="on" data-sf="t" data-v="tout"><span>${tl}</span><b>×</b></button>`:''}${SPORTS.filter(z=>z[1]).map(([n,k])=>`<button class="${SF.sport===n?'on':''}" data-sf="sport" data-v="${SF.sport===n?'Tous':n}"><i style="${bg(sp(k))}"></i><span>${n}</span></button>`).join('')}</div>`}
function searchView(){const v=PISTE==='partie'?'s1':PISTE==='carte'?'s2':'s3';return `<section class="view srch v${v} off" data-v="search"><div class="shd">${statusbar()}
 <div class="sbar"><button class="sbk" data-act="back" aria-label="Retour">${I.back}</button><label class="sin">${I.search}<input id="sq" type="search" placeholder="${v==='s3'?'Un nom, un club...':'Un nom, un club...'}" value="${SF.q}" autocomplete="off"></label></div>
 </div>
 <div class="sres"><div id="sfw">${filtersHTML()}</div><div class="scount" id="scount"></div><div id="sres"></div></div>
 <div class="dock"><button class="btn c" data-act="sgo" id="sgo"></button></div></section>`;}
function searchViewOld(){return `<section class="view srch lt2 off" data-v="search"><div class="shd">${statusbar()}
 <div class="sbar"><button class="sbk" data-act="back" aria-label="Retour">${I.back}</button><label class="sin">${I.search}<input id="sq" type="search" placeholder="Un nom, un club..." value="${SF.q}" autocomplete="off"></label></div>
 <div id="sfw">${filtersHTML()}</div></div>
 <div class="sres"><div class="scount" id="scount"></div><div id="sres"></div></div>
 <div class="dock"><button class="btn c" data-act="sgo" id="sgo"></button></div></section>`;}
function refreshSearch(){const r=searchResults();const n=r.length;
 $('#sres').innerHTML=resultsHTML();$('#sres').querySelectorAll('.cz').forEach(e=>e.classList.add('in'));$('#scount').textContent='';
 $('#sgo').textContent=PISTE==='partie'?(n?`Voir les ${n} résultats`:'Aucun résultat'):PISTE==='carte'?`Voir les ${n} sur la carte`:`Voir les ${n} dans la pile`;
}
function openSearch(){const v=$('#views');const cur=v.lastElementChild;v.insertAdjacentHTML('beforeend',searchView());const nx=v.lastElementChild;refreshSearch();
 requestAnimationFrame(()=>requestAnimationFrame(()=>{nx.classList.remove('off');cur.classList.add('back')}));S.stack.push('search');root.classList.add('deep');const f=root.querySelector('.flip.ext');if(f){f.style.opacity=0;f.style.pointerEvents='none'}
 const inp=nx.querySelector('#sq');inp.addEventListener('input',()=>{SF.q=inp.value;refreshSearch()});setTimeout(()=>inp.focus({preventScroll:true}),420);}

/* ---------- navigation ---------- */

/* ===== Accueil clair (refonte 10/12, d'après les inspis) ===== */
const nAv=(arr,n=3,sz=26)=>`<span class="nav">${arr.slice(0,n).map(i=>`<i style="${bg(u(i))};width:${sz}px;height:${sz}px"></i>`).join('')}</span>`;
function nInvite(){const p=P.find(x=>x.id==='p4');return `<div class="ninv cz" data-open="p4"><i class="a" style="${bg(u('u08'))}"></i><div class="t"><b>Hugo M. t’invite au beach-volley</b><span>Samedi 15h · Grande Plage</span></div><button class="nbtn k" data-ask="p4">${S.asked.p4?'Demande envoyée':'Rejoindre'}</button></div>`}
function nPartie(p,big){const free=p.tot-p.inn.length,am=amisOf(p);
 return `<article class="npc cz ${big?'big':''}" data-open="${p.id}"><div class="ph" style="${bg(sp(p.img))}"></div><div class="when2">${p.when==='now'?'Aujourd’hui':p.jour.split(' ').slice(0,2).join(' ')} · ${p.h}</div>
 <div class="by"><i style="${bg(u(p.org.i))}"></i><span><b>${p.org.n}</b> propose</span></div>
 <h4>${p.sport}<em>${p.lieu}</em></h4>
 <div class="ft">${nAv(p.inn,4,24)}<span class="pl">${free===1?'1 place libre':free+' places libres'}</span>${am.length?`<span class="fzr">${NAMES[am[0]]} y va</span>`:''}</div></article>`}
function nEvent(e){const j=e.jour.split(' ');return `<article class="nev2 cz" data-open="${e.id}"><div class="evp" style="${bg(sp(e.img))}"></div><div class="evb"><div class="evt"><span class="cal"><small>${j[0].replace('.','')}</small><b>${j[1]}</b><small>déc.</small></span><div><h4>${e.titre}</h4><span>${e.h} · ${e.lieu}</span></div></div><div class="evo"><i>${I.chk}</i><b>${e.par}</b><span>officiel</span></div><div class="evc"><span class="am">${nAv(e.amis||[],2,22)}${(e.amis||[]).length?`<b>${NAMES[e.amis[0]]}</b><span class="yv">y va</span>`:`${e.ins} inscrits`}</span><button class="nbtn blue sm" data-ask="${e.id}">${S.asked[e.id]?'Inscrit':'S’inscrire'}</button></div></div></article>`}

const kmOf=x=>{const dy=(x.lat-C.lat)*111.2,dx=(x.lon-C.lon)*111.2*Math.cos(C.lat*Math.PI/180);return (Math.round(Math.hypot(dx,dy)*10)/10).toString().replace('.',',')+' km'};
function mapTile(x,w,h,cls=''){const W=6*TS,H=5*TS,px=lx(x.lon)-8118*TS,py=ly(x.lat)-5988*TS;return `<span class="mtile ${cls}" style="height:${h}px"><img src="${IMG}carte_biarritz.jpg" alt="" style="width:${W}px;height:${H}px;left:calc(50% - ${px}px);top:calc(50% - ${py}px)"><i class="mp" style="${bg(x.img)}"></i></span>`}
function nLieu(l,i){return `<article class="nlm cz" data-open="${l.id}">${mapTile(l,236,128)}<div class="b"><small>${l.k}</small><h4>${l.nom}</h4><div class="w">${nAv(l.who,3,22)}<span>${l.joueurs} sportifs y jouent · ${l.parties} partie${l.parties>1?'s':''} cette semaine</span></div></div></article>`}

const xpc=(d,cls='')=>`<span class="xpc ${cls}"><span class="ph" style="${bg(u(d.i))}"></span><img class="lg" src="${IMG}tab_profile_active.svg" alt=""><span class="ab"><b>${d.ab}</b>abonnés</span><span class="nm">${d.n.replace(' ','<br>')}</span><span class="mt">${d.age} ans · ${d.v} · France</span></span>`;
const dispoBtns=(d,k='')=>`<div class="xbt ${k}"><button class="xb o" data-contact="${d.id}">Contacter</button><button class="xb r" data-follow="${d.id}">Suivre</button></div>`;
function nDispo(){return `<div class="nxd">${D.map(d=>`<div class="xd cz" data-open="${d.id}">${xpc(d)}<div class="xdt"><span class="dsp"><i></i>Dispo · ${d.km}</span><small>${d.s}</small></div>${dispoBtns(d)}</div>`).join('')}</div>`}
const nSec=(t,n)=>`<div class="nsec"><h3>${t}</h3>${n?`<button>Voir tout</button>`:''}</div>`;
function nBody(){
 const now=P.filter(p=>p.when==='now'&&fSport(p)),wk=P.filter(p=>p.when==='week'&&fSport(p)).sort((a,b)=>(a.jour>b.jour?-1:1));
 let b=nInvite();
 const all=[...now,...wk];if(all.length)b+=nSec('Les prochaines parties',1)+`<div class="nhz">${all.map(p=>nPartie(p)).join('')}</div>`;
 b+=nSec('Events officiels',1)+`<div class="nhz ev">${E.filter(fSport).map(nEvent).join('')}</div>`;
 b+=nSec('Dispo autour de toi')+nDispo();
 b+=`<div class="nsec"><h3>Où jouer à côté</h3><button data-act="lieuxmap">Voir sur la carte</button></div>`+`<div class="nhz li">${L.map(nLieu).join('')}</div>`;
 b+=`<div class="nlaunch cz"><div><b>Rien ne colle ?</b><span>Propose ta partie, on prévient les sportifs autour.</span></div><button class="nbtn k" data-act="propose">Proposer</button></div>`;
 return b;
}

/* ===== Trouver une partie : liste verticale (Meetup, Playtomic), carrousels seulement pour le secondaire ===== */
function vPartie(p){const f=p.tot-p.inn.length,am=amisOf(p);
 const stack=p.inn.slice(0,4).map(i=>`<i style="${bg(u(i))}" class="${FOL.includes(i)?'f':''}"></i>`).join('');
 const who=am.length?`<b>${NAMES[am[0]].split(' ')[0]}</b> y va`:`${p.inn.length} inscrits`;
 const day=p.when==='now'?'Aujourd’hui':p.jour;
 return `<article class="vp cz" data-open="${p.id}">
 <div class="vh"><i class="av" style="${bg(u(p.org.i))}"></i><div class="o"><b>${p.org.n}</b><span>propose une partie</span></div><div class="t"><b>${p.h}</b><span>${day}</span></div></div>
 <h4>${p.sport}</h4><div class="vlieu">${p.lieu} · ${p.km} · ${p.niv.split(',')[0]}</div>
 <div class="vph" style="${bg(sp(p.img))}"></div>
 <div class="vf"><div class="st">${stack}</div><span class="w">${who}</span><span class="pl">${f===1?'1 place libre':f+' places libres'}</span></div></article>`}
function vBody(){
 const ps=P.filter(fSport);
 const pour=ps.filter(p=>amisOf(p).length).slice(0,2);
 let b=nInvite();
 if(pour.length)b+=nSec('Tes amis y vont')+pour.map(vPartie).join('');
 const days=[["Aujourd’hui",x=>x.when==='now'],['Samedi 12',x=>x.jour.startsWith('Sam')],['Dimanche 13',x=>x.jour.startsWith('Dim')]];
 b+=`<div class="nsec"><h3>Les autres parties</h3><span class="cnt">${ps.length-pour.length} autres près de toi</span></div>`;
 days.forEach(([l,f])=>{const it=ps.filter(f).filter(p=>!pour.includes(p));if(!it.length)return;b+=`<div class="vday">${l}</div>`+it.slice(0,2).map(vPartie).join('')+(it.length>2?`<button class="vmore">Voir les ${it.length-2} autres</button>`:'')});
 b+=nSec('Events officiels',1)+`<div class="nhz ev">${E.filter(fSport).map(nEvent).join('')}</div>`;
 b+=nSec('Dispo autour de toi')+nDispo();
 b+=`<div class="nsec"><h3>Où jouer à côté</h3><button data-act="lieuxmap">Voir sur la carte</button></div>`+`<div class="nhz li">${L.map(nLieu).join('')}</div>`;
 b+=`<div class="nlaunch cz"><div><b>Rien ne colle ?</b><span>Propose ta partie, on prévient les sportifs autour.</span></div><button class="nbtn k" data-act="propose">Proposer</button></div>`;
 return b}


/* ===== Piste 1 · Trouver une partie : DA blanc éditorial (Morten, Daniel) =====
   Fond gris très clair, cartes blanches posées bord à bord, grands titres en Clash, une seule couleur d'accent (brique). */
const wDay=p=>p.when==='now'?'Aujourd’hui':p.jour.replace('Sam.','Samedi').replace('Dim.','Dimanche').replace(' déc.','');
const wFree=p=>{const f=p.tot-p.inn.length;return f===1?'1 place libre':f+' places libres'};
const wStack=(ids,n=4)=>`<span class="wst">${ids.slice(0,n).map(i=>`<i style="${bg(u(i))}" class="${FOL.includes(i)?'f':''}"></i>`).join('')}${ids.length>n?`<i class="m">+${ids.length-n}</i>`:''}</span>`;
function wInvite(){const p=byId('p4');return `<article class="winv cz" data-open="p4"><i class="wia" style="${bg(u(p.org.i))}"></i>
 <div class="t"><b>${p.org.n} t’invite</b><span>Beach-volley · ${wDay(p)} à ${p.h}</span></div><button class="wbtn acc" data-ask="p4">${S.asked.p4?'Demande envoyée':'Rejoindre'}</button></article>`}
function wFeat(p){const am=amisOf(p);
 return `<article class="wft cz" data-open="${p.id}"><div class="wfh"><i style="${bg(u(p.org.i))}"></i><div><b>${p.org.n} propose</b><span>une partie de ${p.sport.toLowerCase()}</span></div><button class="wbtn" data-ask="${p.id}">${S.asked[p.id]?'Demande envoyée':'Rejoindre'}</button></div>
 <div class="wfm"><div><h2>${p.sport}</h2><p class="wq">« ${p.msg} »</p><p>${wWhen(p)} · ${p.lieu} · ${p.km} · ${p.niv.split(',')[0]}</p></div></div>
 <div class="wfl"><span class="wfr">${am.length?`${wStack(am,2)}<span><b>${NAMES[am[0]]}</b> y va</span>`:''}</span><span class="wpl">${wFree(p)}</span></div>
 <div class="wph" style="${bg(sp(p.img))}"><span class="wglass">${wStack(p.inn,4)}</span></div></article>`}
const wWhen=p=>(p.when==='now'?'Aujourd’hui':p.jour.replace(' déc.','').replace('Sam.','Samedi').replace('Dim.','Dimanche'))+' à '+p.h;
function wWith(p){const am=amisOf(p);if(am.length)return `<b class="g">${NAMES[am[0]].split(' ')[0]}</b> y va`;const o=p.inn.filter(i=>i!==p.org.i).map(i=>(NAMES[i]||'').split(' ')[0]).filter(Boolean);return o.length?`Avec ${o.slice(0,2).join(', ')}${o.length>2?' et '+(o.length-2)+' autre'+(o.length>3?'s':''):''}`:''}
function wCard(p){return `<article class="wpc cz" data-open="${p.id}"><div class="wph2"><i class="o" style="${bg(u(p.org.i))}"></i><div><b>${p.org.n} propose</b><span>${wWhen(p)}</span></div><i class="ph" style="${bg(sp(p.img))}"></i></div>
 <h4>${p.sport}<span> · ${p.niv.split(',')[0].toLowerCase()}</span></h4><p>« ${p.msg} »</p><div class="wpl2">${p.lieu} · ${p.km}</div>
 <div class="wpf">${wStack(p.inn,3)}<span>${wWith(p)}</span><em>${wFree(p)}</em></div></article>`}
function wRow(p){const am=amisOf(p);
 return `<button class="wrow cz" data-open="${p.id}"><span class="wt"><b>${p.h}</b><small>${p.when==='now'?'Auj.':p.jour.split(' ')[0]}</small></span>
 <span class="wm"><b>${p.sport}</b><span>${p.lieu} · ${p.km}</span><span class="wmf">${wStack(p.inn,3)}${am.length?`<small>${NAMES[am[0]].split(' ')[0]} y va</small>`:`<em>${wFree(p)}</em>`}</span></span>
 <i class="wim" style="${bg(sp(p.img))}"><span style="${bg(u(p.org.i))}"></span></i></button>`}
function wEvent(e){const d=e.jour.replace(' déc.','').replace('Sam.','Samedi').replace('Dim.','Dimanche');return `<article class="wev cz" data-open="${e.id}"><div class="evh"><i class="evlg" style="${e.lg?bg(e.lg):''}">${e.lg?'':I.chk}</i><div><b>${e.par}<i class="vf">${I.chk}</i></b><span>${d} à ${e.h}</span></div></div>
 <div class="wevp" style="${bg(sp(e.img))}"></div><div class="wevb"><div><h4>${e.titre}</h4><span>${e.lieu} · ${kmOf(e)} · ${e.ins} inscrits</span></div></div>
 <div class="wevf"><span>${(e.amis||[]).length?`${wStack(e.amis,2)}<span><b>${NAMES[e.amis[0]]}</b> y va</span>`:''}</span><button class="wbtn k" data-ask="${e.id}">${S.asked[e.id]?'Inscrit':'S’inscrire'}</button></div></article>`}
function wClub(c){return `<article class="wcl cz" data-open="${c.id}"><i style="${bg(c.lg)}"></i><b>${c.nom}</b><span>${c.sport} · ${rc(c.ville)}</span><button class="wbtn o" onclick="event.stopPropagation();this.textContent=this.textContent==='Suivre'?'Suivi·e':'Suivre'">Suivre</button></article>`}
const wSec=(t,r='')=>`<div class="wsec"><h3>${t}</h3>${r}</div>`;
function wBody(){
 const ps=P.filter(fSport),pour=ps.filter(p=>amisOf(p).length).slice(0,1);
 let b=wInvite();
 if(pour.length)b+=wSec('Tes amis y vont')+pour.map(wFeat).join('');
 const days=[["Aujourd’hui",x=>x.when==='now'],['Samedi 12',x=>x.jour.startsWith('Sam')],['Dimanche 13',x=>x.jour.startsWith('Dim')]];
 const rest=days.flatMap(([l,f])=>ps.filter(f)).filter(p=>!pour.includes(p));if(rest.length)b+=wSec('Parties près de toi',`<span class="wcnt">${rest.length} cette semaine</span>`)+`<div class="wlist">${rest.map(wCard).join('')}</div>`;
 const ev=E.filter(fSport);if(ev.length)b+=wSec('Events officiels',`<button>Voir tout</button>`)+`<div class="whz">${ev.map(wEvent).join('')}</div>`;
 b+=wSec('Dispo autour de toi')+nDispo();
 b+=wSec('Clubs près de toi')+`<div class="whz">${CL.map(wClub).join('')}</div>`;
 b+=wSec('Où jouer à côté',`<button data-act="lieuxmap">Voir sur la carte</button>`)+`<div class="nhz li">${L.map(nLieu).join('')}</div>`;
 b+=`<div class="wend"><h3>Rien ne colle ?</h3><p>Propose ta partie, on prévient les sportifs autour de toi.</p><button class="wbtn acc" data-act="propose">Proposer une partie</button></div>`;
 return b}

/* ===== Piste 1, deux versions de DA (10/12) =====
   Chaque carte répond dans l'ordre : qui propose, ce qu'on va faire, quand et où (en petit), avec qui, est-ce que je peux venir.
   « calme » : Meetup, Luma. Fond blanc, lignes séparées par un filet, vignette photo à droite, rien de gros sauf le titre de page.
   « phrase » : Lex, Morten. La phrase de l'organisateur est le titre, photo à fond perdu, une seule carte en couleur (brique). */
const WV=(location.search.match(/wv=(\w+)/)||[])[1]||'nuit';
const arw=`<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const wSecR=(t,r='')=>`<div class="ksec"><h3>${t}</h3>${r}</div>`;
const wPl=p=>{const f=p.tot-p.inn.length;return f===1?'1 place libre':f+' places libres'};
/* --- calme --- */
function kRow(p){return `<article class="krow cz" data-open="${p.id}"><div class="kl">
 <div class="kwho"><i style="${bg(u(p.org.i))}"></i><b>${p.org.n}</b><span>propose</span></div>
 <h4>${p.sport}<em>${p.niv.split(',')[0]}</em></h4><p>${p.msg}</p>
 <div class="kmeta">${wWhen(p)} · ${p.lieu} · ${p.km}</div>
 <div class="kft">${wStack(p.inn,3)}<span>${wWith(p)}</span><em>${wPl(p)}</em></div></div>
 <i class="kph" style="${bg(sp(p.img))}"></i></article>`}
function kEv(e){const d=e.jour.replace(' déc.','').replace('Sam.','Samedi').replace('Dim.','Dimanche');return `<article class="kev cz" data-open="${e.id}"><i class="kevp" style="${bg(sp(e.img))}"></i>
 <div class="korg"><i style="${bg(e.lg)}"></i><b>${e.par}</b><span class="vf">${I.chk}</span></div><h4>${e.titre}</h4><div class="kmeta">${d} à ${e.h} · ${e.lieu}</div>
 <div class="kft">${(e.amis||[]).length?`${wStack(e.amis,2)}<span><b>${NAMES[e.amis[0]].split(' ')[0]}</b> y va · ${e.ins} inscrits</span>`:`<span>${e.ins} inscrits</span>`}</div></article>`}
function kClub(c){return `<article class="kclub cz" data-open="${c.id}"><i style="${bg(c.lg)}"></i><b>${c.nom}</b><span>${c.sport}${c.cert?` · <u>${I.chk}certifié</u>`:''}</span></article>`}
function kBody(){
 const ps=P.filter(fSport),fr=ps.filter(p=>amisOf(p).length),rest=ps.filter(p=>!fr.includes(p)).sort((a,b)=>(a.when==='now'?0:1)-(b.when==='now'?0:1));
 let b=`<div class="kinv cz" data-open="p4"><i style="${bg(u('u08'))}"></i><div><b>Hugo M. t’invite au beach-volley</b><span>Samedi 12 à 15h · Grande Plage</span></div><button class="kbtn acc" data-ask="p4">${S.asked.p4?'Demande envoyée':'Rejoindre'}</button></div>`;
 if(fr.length)b+=wSecR('Tes amis y vont')+`<div class="klist">${fr.map(kRow).join('')}</div>`;
 if(rest.length)b+=wSecR('Près de toi',`<span>${rest.length} partie${rest.length>1?'s':''} cette semaine</span>`)+`<div class="klist">${rest.map(kRow).join('')}</div>`;
 const ev=E.filter(fSport);if(ev.length)b+=wSecR('Events officiels',`<button>Voir tout</button>`)+`<div class="khz">${ev.map(kEv).join('')}</div>`;
 b+=wSecR('Dispo autour de toi')+nDispo();
 b+=wSecR('Clubs près de toi')+`<div class="khz">${CL.map(kClub).join('')}</div>`;
 b+=wSecR('Où jouer à côté',`<button data-act="lieuxmap">Voir sur la carte</button>`)+`<div class="nhz li">${L.map(nLieu).join('')}</div>`;
 b+=`<div class="kend"><b>Rien ne colle ?</b><span>Propose ta partie, on prévient les sportifs autour de toi.</span><button class="kbtn k" data-act="propose">Proposer une partie</button></div>`;
 return b}
/* --- phrase --- */
function fCard(p,acc){const am=amisOf(p);return `<article class="fcard cz ${acc?'acc':''}" data-open="${p.id}">
 <div class="fh"><i style="${bg(u(p.org.i))}"></i><div><b>${p.org.n}</b><span>${p.sport} · ${p.niv.split(',')[0].toLowerCase()}</span></div><button class="fzgo" data-ask="${p.id}" aria-label="Rejoindre">${S.asked[p.id]?I.chk:arw}</button></div>
 <h4>${p.msg}</h4>
 <div class="fmeta"><span>${wWhen(p)}</span><span>${p.lieu} · ${p.km}</span></div>
 <div class="fph" style="${bg(sp(p.img))}"><span class="fzgl">${wStack(p.inn,4)}</span><span class="fzgl t">${wPl(p)}</span></div>
 ${am.length?`<div class="ffr">${wStack(am,2)}<span><b>${am.map(i=>NAMES[i].split(' ')[0]).join(' et ')}</b> ${am.length>1?'y vont':'y va'}</span></div>`:''}</article>`}
function fEv(e){const d=e.jour.replace(' déc.','').replace('Sam.','Samedi').replace('Dim.','Dimanche');return `<article class="fev cz" data-open="${e.id}"><div class="fevp" style="${bg(sp(e.img))}"></div>
 <div class="fevb"><div class="korg"><i style="${bg(e.lg)}"></i><b>${e.par}</b><span class="vf">${I.chk}</span></div><h4>${e.titre}</h4><div class="kmeta">${d} à ${e.h} · ${e.lieu}</div>
 <div class="fevf"><span>${(e.amis||[]).length?`${wStack(e.amis,2)}<b>${NAMES[e.amis[0]].split(' ')[0]}</b>&nbsp;y va`:`${e.ins} inscrits`}</span><button class="kbtn k" data-ask="${e.id}">${S.asked[e.id]?'Inscrit':'S’inscrire'}</button></div></div></article>`}
function fBody(){
 const ps=P.filter(fSport),fr=ps.filter(p=>amisOf(p).length),rest=ps.filter(p=>!fr.includes(p)).sort((a,b)=>(a.when==='now'?0:1)-(b.when==='now'?0:1));
 let b=`<div class="kinv f cz" data-open="p4"><i style="${bg(u('u08'))}"></i><div><b>Hugo M. t’invite au beach-volley</b><span>Samedi 12 à 15h · Grande Plage</span></div><button class="kbtn acc" data-ask="p4">${S.asked.p4?'Demande envoyée':'Rejoindre'}</button></div>`;
 if(fr.length)b+=wSecR('Tes amis y vont')+fr.map(p=>fCard(p,1)).join('');
 if(rest.length)b+=wSecR('Près de toi',`<span>${rest.length} partie${rest.length>1?'s':''} cette semaine</span>`)+rest.map(p=>fCard(p,0)).join('');
 const ev=E.filter(fSport);if(ev.length)b+=wSecR('Events officiels',`<button>Voir tout</button>`)+`<div class="khz">${ev.map(fEv).join('')}</div>`;
 b+=wSecR('Dispo autour de toi')+nDispo();
 b+=wSecR('Clubs près de toi')+`<div class="khz">${CL.map(kClub).join('')}</div>`;
 b+=wSecR('Où jouer à côté',`<button data-act="lieuxmap">Voir sur la carte</button>`)+`<div class="nhz li">${L.map(nLieu).join('')}</div>`;
 b+=`<div class="kend f"><b>Rien ne colle ?</b><span>Propose ta partie, on prévient les sportifs autour de toi.</span><button class="kbtn acc" data-act="propose">Proposer une partie</button></div>`;
 return b}


/* --- nuit (inspis de Cindy pour la piste 1, 10/12 : Run Summary, fil uisamurai, coach de surf, Austria) ---
   Fond nuit, cartes gris clair à grands rayons, photo en tête avec les participants qui flottent dessus et une pastille en verre,
   puis qui propose et sa phrase, puis une ligne de pastilles à icônes (quand, où, niveau). */
function nCardN(p){const am=amisOf(p);const fl=`<span class="ncap">${wStack(p.inn,4)}</span>`;
 return `<article class="ncn cz" data-open="${p.id}"><div class="ncp" style="${bg(sp(p.img))}">${fl}<span class="nglass">${I.ppl}${wPl(p)}</span></div>
 <div class="ncb"><div class="ncw"><i style="${bg(u(p.org.i))}"></i><span><b>${p.org.n}</b> propose une partie de ${p.sport.toLowerCase()}</span></div>
 <h4>${p.msg}</h4>
 <div class="ncs"><span>${I.cal}${p.when==='now'?'Auj.':p.jour.split(' ')[0]} ${p.h}</span><span>${I.pin}${p.lieu} · ${p.km}</span></div>
 <div class="ncf"><span>${am.length?`${wStack(am,2)}<span><b>${am.map(i=>NAMES[i].split(' ')[0]).join(' et ')}</b> ${am.length>1?'y vont':'y va'}</span>`:`${I.lvl}${p.niv.split(',')[0]}`}</span><button class="ngo" data-ask="${p.id}">${S.asked[p.id]?'Demande envoyée':'Rejoindre'}</button></div></div></article>`}
function nCompact(p){const am=amisOf(p);return `<article class="ncc cz" data-open="${p.id}"><div class="nccp" style="${bg(sp(p.img))}"><span class="nglass s">${wPl(p)}</span></div>
 <div class="nccb"><div class="ncw d"><i style="${bg(u(p.org.i))}"></i><span><b>${p.org.n}</b> · ${p.sport}</span></div><h4>${p.msg}</h4>
 <div class="nccm">${I.cal}${p.when==='now'?'Auj.':p.jour.split(' ')[0]} ${p.h}<i></i>${p.km}</div>
 <div class="nccf">${wStack(p.inn,3)}<button class="ngo s" data-ask="${p.id}">${S.asked[p.id]?'Demande envoyée':'Rejoindre'}</button></div></div></article>`}
function nDuo(p){return `<div class="nduo cz" data-open="${p.id}"><article class="ndp"><i class="o" style="${bg(u(p.org.i))}"></i><b>${p.org.n}</b><span>propose une partie de ${p.sport.toLowerCase()}</span><p>${p.msg}</p><small class="ndl"><span>${p.lieu} · ${rc(p.ville)}</span></small><small class="ndpl">${wPl(p)}</small><button class="ngo s d" data-ask="${p.id}">${S.asked[p.id]?'Demande envoyée':'Rejoindre'}</button></article>
 <article class="ndi" style="${bg(sp(p.img))}"><span class="nglass t">${I.cal}${p.when==='now'?'Auj.':p.jour.split(' ')[0]} ${p.h}</span><span class="ncap">${wStack(p.inn,3)}</span></article></div>`}
function nSplit(p){return `<article class="nsp cz" data-open="${p.id}"><div class="nspb"><div class="ncw d"><i style="${bg(u(p.org.i))}"></i><span><b>${p.org.n}</b> · ${p.sport}</span></div><h4>${p.msg}</h4>
 <div class="nccm">${p.when==='now'?'Auj.':p.jour.split(' ')[0]} ${p.h} · ${rc(p.ville)}</div><button class="ngo s" data-ask="${p.id}">${S.asked[p.id]?'Demande envoyée':'Rejoindre'}</button></div>
 <div class="nspi" style="${bg(sp(p.img))}"><span class="nglass s">${wPl(p)}</span></div></article>`}
function nEvN(e){const d=e.jour.replace(' déc.','').replace('Sam.','Samedi').replace('Dim.','Dimanche');return `<article class="nevn cz" data-open="${e.id}"><div class="nevp" style="${bg(sp(e.img))}">${(e.amis||[]).length?`<span class="ncap">${wStack(e.amis,3)}</span>`:''}<span class="nglass">${e.ins} inscrits</span></div>
 <div class="nevb"><div class="korg"><i style="${bg(e.lg)}"></i><b>${e.par}</b><span class="vf">${I.chk}</span></div><h4>${e.titre}</h4><div class="kmeta">${d} à ${e.h} · ${e.lieu}</div>
 <button class="ngo s" data-ask="${e.id}">${S.asked[e.id]?'Inscrit':'S’inscrire'}</button></div></article>`}
function nClubN(c){return `<article class="nclb cz" data-open="${c.id}"><div class="nclp" style="${bg(c.img)}"><i style="${bg(c.lg)}"></i></div>
 <div class="nclt"><b>${c.nom}</b><span>${c.sport} · ${rc(c.ville)}</span><small>Club${E.filter(e=>e.par===c.nom).length?` · ${E.filter(e=>e.par===c.nom).length} event à venir`:''}</small><button class="ngo s" data-nfol="1">Suivre</button></div></article>`}
function nLieuN(l){return `<article class="nlie cz" data-open="${l.id}">${mapTile(l,276,150,'nmt')}<span class="nglass t">${l.k.split(',')[0]}</span>
 <div class="nliet"><b>${l.nom}</b><span>${l.ville}</span><div class="nlief">${wStack(l.who,3)}<span>${l.joueurs} sportifs y jouent · ${l.parties} partie${l.parties>1?'s':''} cette semaine</span></div></div></article>`}
function nTicket(e){const j=e.jour.split(' '),dn={'Sam.':'Samedi','Dim.':'Dimanche'}[j[0]]||j[0];const am=e.amis||[];
 return `<article class="ntk cz" data-open="${e.id}"><div class="ntks"><small>${dn}</small><b>${j[1]}</b><small>déc.</small><span>${e.h}</span></div>
 <div class="ntkm"><div class="ntko"><i style="${bg(e.lg)}"></i><span>${e.par}</span></div><h4>${e.titre}</h4><p>${e.lieu}</p>
 <div class="ntkw">${am.length?`${wStack(am,2)}<span><b>${NAMES[am[0]].split(' ')[0]}</b> y va · ${e.ins} inscrits</span>`:`<span>${e.ins} inscrits</span>`}</div><div class="ntkf"><button class="ntkb" data-ask="${e.id}">${S.asked[e.id]?'Inscrit':'S’inscrire'}</button></div></div>
 <i class="ntkp" style="${bg(sp(e.img))}"></i></article>`}
function nightBody(){
 const ps=P.filter(fSport),fr=ps.filter(p=>amisOf(p).length),rest=ps.filter(p=>!fr.includes(p)).sort((a,b)=>(a.when==='now'?0:1)-(b.when==='now'?0:1));
 let b=`<div class="ninvn cz" data-open="p4"><i style="${bg(u('u08'))}"></i><div><b>Hugo M. t’invite</b><span>Beach-volley · samedi 12 à 15h</span></div><button class="kbtn acc" data-ask="p4">${S.asked.p4?'Demande envoyée':'Rejoindre'}</button></div>`;
 if(fr.length)b+=wSecR('Tes amis y vont')+fr.map(nCardN).join('');
 if(rest.length)b+=wSecR('Près de toi',`<span>${rest.length} partie${rest.length>1?'s':''} cette semaine</span>`)+`<div class="nccl">${rest.map(nDuo).join('')}</div>`;
 const ev=E.filter(fSport);if(ev.length)b+=wSecR('Events officiels',`<button>Voir tout</button>`)+`<div class="ntkl">${[...ev].sort((a,b)=>parseInt(a.jour.split(" ")[1])-parseInt(b.jour.split(" ")[1])).map(nTicket).join('')}</div>`;
 b+=wSecR('Dispo autour de toi')+nDispo();
 b+=wSecR('Clubs près de toi')+`<div class="khz">${CL.map(nClubN).join('')}</div>`;
 b+=wSecR('Où jouer à côté',`<button data-act="lieuxmap">Voir sur la carte</button>`)+`<div class="khz">${L.map(nLieuN).join('')}</div>`;
 b+=`<div class="kend n"><b>Rien ne colle ?</b><span>Propose ta partie, on prévient les sportifs autour de toi.</span><button class="kbtn w" data-act="propose">Proposer une partie</button></div>`;
 return b}

function homeNight(){const cur=S.sport||'Tous';
 const th=SPORTS.map(([n,img])=>`<button class="nth ${cur===n?'on':''}" data-sport="${n}"><i style="${img?bg(sp(img)):''}">${img?'':I.spark}</i><span>${n}</span></button>`).join('');
 return `<section class="view lt wv wv-nuit pad-b" data-v="home"><div class="wbar">${statusbar()}<div class="row nrow"><i class="nme" style="${bg(ME.img)}"></i><small>Bonjour ${ME.first}</small><button class="wic" data-act="search" aria-label="Rechercher">${I.search}</button><button class="wic" aria-label="Notifications">${I.bell}<span class="dot"></span></button></div></div>
 <header class="whd nhd2"><h1>Trouve avec<br>qui jouer.</h1><div class="nths">${th}</div></header>
 <div id="hb">${nightBody()}</div><div style="height:130px"></div></section>`}
function homeWhite(){if(WV==='nuit')return homeNight();
 const tabs=`<div class="wtabs">${SPORTS.map(([n])=>`<button class="${S.sport===n||(!S.sport&&n==='Tous')?'on':''}" data-sport="${n}">${n}</button>`).join('')}</div>`;
 return `<section class="view lt wv wv-${WV} pad-b" data-v="home"><div class="wbar">${statusbar()}<div class="row"><small>Bonjour ${ME.first}</small><button class="wic dksr" data-act="search" aria-label="Rechercher">${I.search}</button><button class="wic" aria-label="Notifications">${I.bell}<span class="dot"></span></button></div></div><header class="whd">
 <h1>Trouve avec<br>qui jouer.</h1><div class="wsearch" data-act="search">${I.search}<span>Un nom, un club...</span></div>${tabs}</header>
 <div id="hb">${WV==='phrase'?fBody():WV==='nuit'?nightBody():kBody()}</div><div style="height:130px"></div></section>`}

function homeLight(){
 const isF=PISTE==='fusion';
 const head=isF
  ?`<div class="nmap" id="nmap"><img src="${IMG}carte_biarritz.jpg" alt="" style="left:${-(lx(C.lon)-8118*TS)+195}px;top:${-(ly(C.lat)-5988*TS)+150}px">${[...P,...E].map(x=>`<span class="np ${x.type==='event'?'e':''}" style="left:${lx(x.lon)-lx(C.lon)+195}px;top:${ly(x.lat)-ly(C.lat)+150}px;${bg(sp(x.img))}"></span>`).join('')}<span class="me" style="left:195px;top:150px"></span><div class="nmsb">${statusbar()}</div><button class="nopen" data-act="flip">${I.map}Plein écran</button></div>`
  :'';
 return `<section class="view lt pad-b" data-v="home">${isF?head:''}<header class="nhd ${isF?'f':''}">${isF?'':statusbar()}<div class="row"><div><small>Bonjour ${ME.first}</small><h1>${isF?'Autour de toi':'Trouve<br>avec qui jouer'}</h1></div><button class="nbell" aria-label="Notifications">${I.bell}<span class="dot"></span></button></div>
  <div class="nsearch" data-act="search">${I.search}<span>Un nom, un club...</span></div></header>
  ${isF?'':chipsSport()}<div id="hb">${vBody()}</div><div style="height:120px"></div></section>`;
}
function nScroll(){const v=root.querySelector('.view.lt');if(!v)return;const m=v.querySelector('#nmap');
 const sr=v.querySelector('.dksr'),sb=v.querySelector('.dktop .nsearch,.dktop [data-act=search]:not(.dksr),.whd .wsearch');
 v.addEventListener('scroll',()=>{const y=v.scrollTop;if(sr&&sb)sr.classList.toggle('show',sb.getBoundingClientRect().bottom<sr.closest('.row').getBoundingClientRect().bottom+8);if(m){m.style.transform=`translateY(${y*.5}px) scale(${1+Math.max(0,-y)/400})`;m.style.opacity=Math.max(0,1-y/320)}},{passive:true});}


/* ===== Piste 3 · La pile : une proposition à la fois, cartes empilées ===== */
function dkMini(x){return dkMini0(x).replace('<span class="dkm"','<span class="dkm" data-act="flip" title="Voir sur la carte"')}
function dkMini0(x){const W=6*TS,H=5*TS,px=lx(x.lon)-8118*TS,py=ly(x.lat)-5988*TS;return `<span class="dkm" style="background-image:url('${IMG}carte_biarritz.jpg');background-size:${W}px ${H}px;background-position:${-(px-60)}px ${-(py-60)}px"><i></i></span>`}
const slots=(p,n=4)=>{const f=p.tot-p.inn.length;return p.inn.slice(0,n).map(i=>`<i style="${bg(u(i))}" class="${FOL.includes(i)?'f':''}"></i>`).join('')+(p.inn.length>n?`<i class="more">+${p.inn.length-n}</i>`:'')+Array.from({length:Math.min(f,2)},()=>`<i class="free">+</i>`).join('')};
const dayW=p=>p.when==='now'?'Aujourd’hui':p.jour.split(' ')[0].replace('Sam.','Samedi').replace('Dim.','Dimanche');
const dkPC=(p,tint,inv)=>{const f=p.tot-p.inn.length,am=amisOf(p);return `<article class="dk pt" style="--bgc:${tint}" data-open="${p.id}">
  ${inv?'<div class="dkinvt">Invitation pour toi</div>':''}<div class="pth"><i style="${bg(u(p.org.i))}"></i><div><b>${p.org.n}</b><span>${inv?'t’invite à jouer':'propose une partie'}</span></div><div class="ptt"><b>${p.h}</b><span>${dayW(p)}</span></div></div>
  <h2>${p.sport}</h2><p class="ptm">${p.msg}</p><div class="ptl">${p.lieu} · ${p.km} · ${p.niv.split(',')[0]}</div>
  <div class="ptp" style="${bg(sp(p.img))}"></div>
  <div class="pts"><div class="slots">${slots(p)}</div><span class="pl">${f===1?'1 place libre':f+' places libres'}</span></div>
  ${am.length?`<div class="ptam">${NAMES[am[0]]}, que tu suis, y va</div>`:''}
  <button class="nbtn k wide" data-ask="${p.id}">${S.asked[p.id]?'Demande envoyée':(inv?'Rejoindre':'Rejoindre')}</button></article>`};
const dkEC=(e,tint)=>{const j=e.jour.split(' ');return `<article class="dk ev2" style="--bgc:${tint}" data-open="${e.id}">
  <div class="evh"><i class="evlg" style="${e.lg?bg(e.lg):''}">${e.lg?'':I.chk}</i><div><b>${e.par}</b><span>organise cet event</span></div><span class="evtag">${I.chk}Event officiel</span></div>
  <div class="evp" style="${bg(sp(e.img))}"></div>
  <div class="evb"><div class="evt"><span class="cal"><small>${j[0].replace('.','')}</small><b>${j[1]}</b><small>déc.</small></span><div><h2>${e.titre}</h2><span>${e.h} · ${e.lieu}</span></div></div>
  <div class="evo2">Entrée libre · ouvert à tous</div>
  <div class="evbar"><i style="width:${Math.round(e.ins/e.max*100)}%"></i></div><div class="evc"><span>${e.ins} inscrits sur ${e.max}</span>${(e.amis||[]).length?`<span class="am">${nAv(e.amis,2,22)}${NAMES[e.amis[0]]} y va</span>`:''}</div>
  <button class="nbtn blue wide" data-ask="${e.id}">${S.asked[e.id]?'Inscrit':'S’inscrire'}</button></div></article>`};
function homeDeck(){const pc=dkPC,ec=dkEC;
 const p2=byId('p2'),p1=byId('p1'),p3=byId('p3'),e1=byId('e1'),l1=byId('l1'),e2=byId('e2');
 const lc=(l,tint)=>`<article class="dk li" style="--bgc:${tint}" data-open="${l.id}">
  <div class="dkh"><i class="lg2">${I.pin}</i><div><b>${l.k}</b><span>${l.ville} · accès libre</span></div></div>
  <h2 class="big">${l.nom}.</h2>
  <div class="dkst"><div><b>${l.joueurs}</b><span>sportifs y jouent</span></div><div><b>${l.parties}</b><span>parties cette semaine</span></div></div>
  ${mapTile(l,330,230,'dkmt')}<div class="dkw">${nAv(l.who,3,26)}<span>Ils y jouent cette semaine</span></div>
  <button class="nbtn o wide" data-act="propose">Proposer une partie ici</button></article>`;
 const cards=[pc(byId('p4'),'#E3F1E6',1),pc(p2,'#FFFFFF'),ec(e1,'#DDE6FB'),pc(p1,'#F8E7DA'),lc(l1,'#DCE7D4'),pc(p3,'#FFFFFF'),ec(e2,'#EADFF6')];
 const dc=(d)=>`<article class="dk dkxp" style="--bgc:#0d0d0d" data-open="${d.id}"><svg class="ntch" viewBox="0 0 110 17" aria-hidden="true"><path d="M0 16.3H84L100.3 0.7H110" fill="none" stroke="#E9DCC4" stroke-width="1.4"/></svg>
  <div class="xph" style="${bg(u(d.i))}"></div><img class="lg" src="${IMG}tab_profile_active.svg" alt=""><span class="ab"><b>${d.ab}</b>abonnés</span>
  <div class="xpn"><i class="xst">${fStat(d)}</i><b>${d.n.replace(' ','<br>')}</b><span>${d.age} ans · ${d.v} · France</span></div>
  <div class="dkxi"><span class="dsp"><i></i>Dispo maintenant · ${d.km}</span><p>${d.s}</p>
  <div class="xbt"><button class="xb w" data-contact="${d.id}">Contacter</button><button class="xb g" data-act="propose">Lui proposer une partie</button></div></div></article>`;
 cards.splice(4,0,dc(byId('d1')));cards.length=8;
 const SPT=[['Padel','padel'],['Surf','surfing'],['Running','running'],['Beach-volley','beach-volleyball'],['Pelote basque','basque-pelota'],['Yoga','yoga']];
 const grid=SPT.map(([n,k])=>{const np=P.filter(x=>x.sport===n).length,ne=E.filter(x=>x.sport===n).length;const t=[np?np+' partie'+(np>1?'s':''):'',ne?ne+' event'+(ne>1?'s':''):''].filter(Boolean).join(' · ')||'Personne encore';return `<button class="spt cz" data-act="search"><span style="${bg(sp(k))}"></span><b>${n}</b><small>${t}</small></button>`}).join('');
 return `<section class="view lt dkv pad-b" data-v="home"><div class="dkbar">${statusbar()}<div class="row"><small>Bonjour ${ME.first}</small><button class="dksr" data-act="search" aria-label="Rechercher">${I.search}</button><button class="dkmb" data-act="flip">${I.map}Carte</button><button class="nbell" aria-label="Notifications">${I.bell}<span class="dot"></span></button></div></div><div class="dktop"><h1>Autour de toi</h1>
  <div class="nsearch" data-act="search">${I.search}<span>Un nom, un club...</span></div></div>
  <div class="dks">${cards.map((c,i)=>c.replace('style="--bgc','style="--i:'+i+';--bgc')).join('')}</div><div class="sptw"><h3>Explore par sport</h3><p>Tout ce qui se joue cette semaine, sport par sport.</p><div class="sptg">${grid}</div></div><div class="dkend"><b>Rien ne te tente ?</b><span>Élargis à 20 km, ou lance ta partie : on prévient les sportifs Dispo.</span><div class="r"><button class="nbtn o">Voir à 20 km</button><button class="nbtn k" data-act="propose">Proposer une partie</button></div></div><div style="height:150px"></div></section>`;
}


const DECK=['p4','p2','e1','p1','d1','l1','p3','e2'];
const dkLabel=x=>x.type==='partie'?(x.id==='p4'?'Invitation pour toi':'Partie'):x.type==='event'?'Event officiel':x.type==='lieu'?'Lieu':'Dispo maintenant';
const walk=x=>{const k=parseFloat(kmOf(x).replace(',','.'));return Math.max(2,Math.round(k*12))+' min à pied'};
function dkCard(x,k){const id=x.id;
 const T=x.type==='partie'?{c:id==='p4'?'k-inv':'k-pt',k:id==='p4'?'Invitation de '+x.org.n:'Partie · '+x.org.n,n:x.sport,s:`${x.lieu} · ${x.when==='now'?'Aujourd’hui':x.jour} · ${x.h}`,b:id==='p4'?'Rejoindre':'Rejoindre',m:`${x.tot-x.inn.length===1?'1 place libre':(x.tot-x.inn.length)+' places libres'}`,im:sp(x.img)}
  :x.type==='event'?{c:'k-ev',k:'Event officiel · '+x.par,n:x.titre,s:`${x.lieu} · ${x.jour} · ${x.h}`,b:'S’inscrire',m:`${x.ins} inscrits sur ${x.max}`,im:sp(x.img)}
  :x.type==='club'?{c:'k-cl',k:'Club · '+x.sport,n:x.nom,s:x.ville,b:'Voir le club',m:x.cert?'Certifié':'Club',im:x.lg}
  :x.type==='lieu'?{c:'k-li',k:x.k+' · accès libre',n:x.nom,s:`${x.parties} parties cette semaine`,b:'Proposer une partie ici',m:`${x.joueurs} sportifs y jouent`,im:x.img}
  :{c:'k-dp',k:'Dispo maintenant · '+x.km,n:x.n,s:`${x.age} ans · ${x.v} · ${x.s}`,b:'Contacter',m:`${x.ab} abonnés`,im:u(x.i)};
 return `<article class="dms ${T.c}" style="--d:${k}" data-open="${id}"><div class="dmsh"><i style="${bg(T.im)}"></i><div><small>${T.k}</small><b>${T.n}</b><span>${T.s}</span></div></div>
 <div class="dmsf"><em>${T.m}</em><span class="dmsw">${x.type==='dispo'?x.km:kmOf(x)} · ${walk(x)}</span></div>
 <div class="dmsb"><button class="nbtn k wide" data-open="${id}">${T.b}</button><button class="dmnx" data-act="dknext">Suivant</button></div></article>`}
function dkIds(){const it=visibleMapItems().map(x=>x.id);return [...DECK.filter(id=>it.includes(id)),...it.filter(id=>!DECK.includes(id))]}
function deckMap(){S.dkl=dkIds();if((S.dk||0)>=S.dkl.length)S.dk=0;
 const pins=S.dkl.map((id,k)=>{const x=byId(id);const img=x.type==='dispo'?u(x.i):x.type==='club'?x.lg:(x.type==='lieu'?x.img:sp(x.img));const c=x.type==='partie'?(id==='p4'?'k-inv':'k-pt'):x.type==='event'?'k-ev':x.type==='lieu'?'k-li':x.type==='club'?'k-cl':'k-dp';return `<button class="dmp ${c}" data-dk="${k}" style="left:${lx(x.lon)}px;top:${ly(x.lat)}px"><i style="${bg(img)}"></i></button>`}).join('');
 return `<section class="view dkmapv3" data-v="home"><div class="dmw"><div class="dmt" id="dmt"><img src="${IMG}carte_biarritz.jpg" alt="" style="left:${8118*TS}px;top:${5988*TS}px;width:${6*TS}px;height:${5*TS}px">
 <span class="dmme" style="left:${lx(C.lon)}px;top:${ly(C.lat)}px"></span>${pins}</div></div>
 <div class="dmtop">${statusbar()}<div class="row"><button class="dmback" data-act="flip">${I.back}La pile</button><span class="dmcnt" id="dmcnt"></span></div>${mapChips()}</div>
 <div class="dmstack" id="dmstack"></div></section>`}
function dkGo(i,anim){const LST=S.dkl||DECK;if(!LST.length)return;i=(i+LST.length)%LST.length;S.dk=i;const x=byId(LST[i]);
 const t=$('#dmt');if(!t)return;t.style.transform=`translate(${195-lx(x.lon)}px,${300-ly(x.lat)}px)`;
 document.querySelectorAll('.dmp').forEach(e=>e.classList.toggle('on',+e.dataset.dk===i));
 $('#dmcnt').textContent=`${i+1} sur ${LST.length}`;
 const st=$('#dmstack');const draw=()=>{st.innerHTML=[2,1,0].filter(d=>d<LST.length).map(d=>dkCard(byId(LST[(i+d)%LST.length]),d)).join('')};
 const top=st.querySelector('.dms[style*="--d:0"]');
 if(anim&&top){top.classList.add('out');setTimeout(draw,260)}else draw()}

function renderRoot(){
 const v=$('#views');
 const home=PISTE==='partie'?homeWhite():PISTE==='carte'?mapView({top:'carte'}):(S.fusionMap?deckMap():homeDeck());
 v.innerHTML={home:()=>home,profil,social,messages}[S.tab]();
 S.stack=[];root.classList.remove('deep');tabbar();cascade(v);nScroll();if($('#map'))drawMap();if($('#dmt')){$('#dmt').style.transition='none';dkGo(S.dk||0);requestAnimationFrame(()=>requestAnimationFrame(()=>{$('#dmt').style.transition=''}))}
 {let b=$('#dkmap');if(!b){b=document.createElement('button');b.id='dkmap';b.className='dkmap';b.dataset.act='flip';b.innerHTML=I.map+'Carte';$('#tb').before(b)}b.hidden=true}
}
function refreshHome(){ // garde la vue, ne redessine que ce qui change
 if($('#map')){const top=$('.mtop');const tmp=document.createElement('div');tmp.innerHTML=(PISTE==='carte'?mapView({top:'carte'}):mapView({top:'fusion'}));top.replaceWith(tmp.querySelector('.mtop'));drawMap();return}
 renderRoot();
}
document.addEventListener('scroll',e=>{const c=e.target;if(c.classList&&c.classList.contains('sphs')){const i=Math.round(c.scrollLeft/c.clientWidth),w=c.parentElement;w.querySelectorAll('.sdots i').forEach((b,j)=>b.classList.toggle('on',j===i));const n=w.querySelector('.sphn');if(n)n.textContent=(i+1)+'/'+c.children.length;return}if(!c.classList||!c.classList.contains('xcar'))return;clearTimeout(c._t);c._t=setTimeout(()=>{const i=Math.round(c.scrollLeft/c.clientWidth);const d=document.getElementById('xd-'+c.dataset.id);if(d)d.querySelectorAll('i').forEach((b,j)=>b.classList.toggle('on',j===i))},60)},true);
function push(id){const v=$('#views');const cur=v.lastElementChild;v.insertAdjacentHTML('beforeend',detail(id));const nx=v.lastElementChild;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{nx.classList.remove('off');cur.classList.add('back')}));S.stack.push(id);root.classList.add('deep')}
function pop(){const v=$('#views');const top=v.lastElementChild,under=top.previousElementSibling;top.classList.add('off');under.classList.remove('back');setTimeout(()=>top.remove(),450);S.stack.pop();if(!S.stack.length)root.classList.remove('deep')}

root.addEventListener('click',e=>{
 const t=e.target.closest('[data-tab],[data-h],[data-sport],[data-open],[data-ask],[data-act],[data-mf],[data-pin],[data-gsel],[data-dk],[data-f],[data-follow],[data-contact],[data-sf],[data-sq],[data-rq],[data-socsp],[data-soct],[data-cp],[data-sg],[data-sp],#dsw,#scrim');if(!t)return;
 if(t.dataset.contact){const d=byId(t.dataset.contact);t.classList.add('done');t.textContent='Demande envoyée';toast(d.n.split(' ')[0]+' reçoit ta demande, il te répond dans la Messagerie');return}
 if(t.dataset.sf){SF[t.dataset.sf]=t.dataset.v;$('#sfw').innerHTML=filtersHTML();refreshSearch();return}
 if(t.dataset.sp){const o=t.classList.contains('open');$('#sfw').innerHTML=filtersHTML(o?null:t.dataset.sp);return}
 if(t.dataset.socsp){S.socSp=t.dataset.socsp;renderRoot();return}
 if(t.dataset.soct){S.socT=t.dataset.soct;renderRoot();return}
 if(t.dataset.cp){const k=t.dataset.cp,v=t.dataset.v;if(k==='step'){CP.step=+v;CP.tool=''}else if(k==='tool'){CP.tool=CP.tool===v?'':v}else if(k==='lieu'){CP.lieu=v}else if(k==='ph'&&v){CP.phs=CP.phs.includes(v)?CP.phs.filter(i=>i!==v):[...CP.phs,v];CP.ph=CP.phs[0]||''}else if(k==='avec'){CP.avec=CP.avec.includes(v)?CP.avec.filter(i=>i!==v):[...CP.avec,v]}else if(k==='prof')CP.prof=!CP.prof;else CP[k]=v;$('#cpb').innerHTML=composeBody();return}
 if(t.dataset.rq){SF.q=t.dataset.rq;const i=$('#sq');if(i)i.value=SF.q;refreshSearch();return}
 if(t.dataset.sq){SF.quoi[t.dataset.sq]=!SF.quoi[t.dataset.sq];t.classList.toggle('on');refreshSearch();return}
 if(t.dataset.sg){SF.q=t.dataset.sg==='Ce soir'?'':t.dataset.sg;if(t.dataset.sg==='Ce soir'){SF.quand="Aujourd'hui";$('#sfw').innerHTML=filtersHTML()}$('#sq').value=SF.q;refreshSearch();return}
 if(t.id==='scrim'){closeSheet();return}
 if(t.id==='dsw'){S.dispo=!S.dispo;t.classList.toggle('on',S.dispo);toast(S.dispo?'Tu es Dispo : les sportifs autour te voient':'Tu n’es plus visible sur la carte');return}
 if(t.dataset.tab){S.tab=t.dataset.tab;S.fusionMap=false;S.pan=null;renderRoot();return}
  if(t.dataset.sport){S.sport=t.dataset.sport;if($('#map')){root.querySelectorAll('[data-sport]').forEach(b=>b.classList.toggle('on',b===t));drawMap()}else renderRoot();return}
 if(t.dataset.mf&&$('.dkmapv3')){S.mapT=t.dataset.mf;S.dk=0;const v=$('.dkmapv3');v.outerHTML=deckMap();const tt=$('#dmt');tt.style.transition='none';dkGo(0);requestAnimationFrame(()=>requestAnimationFrame(()=>{tt.style.transition=''}));return}
 if(t.dataset.mf){S.mapT=t.dataset.mf;{const it=visibleMapItems();if(it.length&&S.mapT!=='tout'){const m=$('#map'),ox=+m.dataset.cx-195,oy=+m.dataset.cy-422+70;const xs=it.map(x=>lx(x.lon)),ys=it.map(x=>ly(x.lat));const inView=it.filter(x=>{const px=lx(x.lon)-ox,py=ly(x.lat)-oy;return px>40&&px<350&&py>200&&py<560}).length;const fit=Math.max(...xs)-Math.min(...xs)<300&&Math.max(...ys)-Math.min(...ys)<340;if(inView>=Math.min(2,it.length)&&!fit)S.pan=null;else{const mx=fit?(Math.max(...xs)+Math.min(...xs))/2:xs[0],my=fit?(Math.max(...ys)+Math.min(...ys))/2:ys[0];S.pan=[195-(mx-ox),380-(my-oy)]}}else S.pan=null}root.querySelectorAll('[data-mf]').forEach(b=>b.classList.toggle('on',b===t));drawMap();return}
 if(PISTE==='carte'&&t.dataset.pin){gsel(t.dataset.pin);return}
 if(t.dataset.gsel!==undefined){gsel(t.dataset.gsel);return}
 if(t.dataset.pin){root.querySelectorAll('.pin.sel').forEach(p=>p.classList.remove('sel'));t.classList.add('sel');const it=byId(t.dataset.pin);const card=root.querySelector(`#dwin [data-open="${it.id}"]`);if(card){card.parentElement.scrollTo({left:card.offsetLeft-16,behavior:'smooth'});card.classList.add('hl');setTimeout(()=>card.classList.remove('hl'),900)}return}
 if(t.dataset.ask){e.stopPropagation();const id=t.dataset.ask;S.asked[id]=!S.asked[id];
  root.querySelectorAll(`[data-ask="${id}"]`).forEach(b=>{const x=byId(id);b.textContent=S.asked[id]?(x.type==='event'?(b.closest('.dock')?'Inscrit':'Inscrit'):'Demande envoyée'):(x.type==='event'?(b.closest('.dock')?"S’inscrire":"S'inscrire"):(b.closest('.dock')?'Rejoindre':'Rejoindre'));if(b.classList.contains('fbt'))b.classList.toggle('done',!!S.asked[id]);if(b.classList.contains('nbtn')){b.classList.toggle('done',!!S.asked[id]);if(b.closest('.ddock'))b.textContent=S.asked[id]?(x.type==='event'?'Inscrit':'Demande envoyée'):(x.type==='event'?'S’inscrire':'Rejoindre');else b.textContent=S.asked[id]?(x.type==='event'?'Inscrit':'Demande envoyée'):(x.type==='event'?'S’inscrire':'Rejoindre')}else if(!b.classList.contains('fbt')&&!b.classList.contains('pcbt')&&!b.classList.contains('nlink'))b.className='btn '+(S.asked[id]?'c':(b.closest('.dock')?'g':'k'))});
  const nt=t.closest('.dock')&&t.closest('.dock').querySelector('.nt');const x=byId(id);if(nt&&x.type==='partie')nt.textContent=t.closest('.fxdock')?(S.asked[id]?x.org.n+' te répond dans Messages.':x.org.n+' valide les demandes.'):(S.asked[id]?x.org.n+' te répond ici et dans Messages.':x.org.n+' valide les demandes. Ensuite, vous pouvez vous écrire.');
  if(S.asked[id])toast(x.type==='event'?'Inscrit':'Demande envoyée à '+x.org.n);return}
 if(t.dataset.follow){t.classList.toggle('on');t.textContent=t.classList.contains('on')?'Suivi·e':'Suivre';return}
 if(t.dataset.f){F[t.dataset.f]=t.dataset.v;if(t.dataset.f==='sport'){const m={Padel:'Terrains de padel, Anglet',Surf:'Côte des Basques, Biarritz',Running:'Lac Marion, Biarritz','Beach-volley':'Grande Plage, Biarritz','Pelote basque':'Fronton Plaza Berri, Biarritz',Yoga:'Plage de la Milady, Biarritz'};F.lieu=m[t.dataset.v]}sheet();return}
 if(t.dataset.dk!==undefined){dkGo(+t.dataset.dk);return}
 if(t.dataset.open){push(t.dataset.open);return}
 const a=t.dataset.act;
 if(a==='ask'){toast('Ta question part à l’organisateur, sa réponse arrive dans Messages');return}
 if(a==='xflip'){t.classList.toggle('xfl');return}
 if(a==='xbig'){const x=PFX(t.dataset.id);const zk=t.dataset.k?pSp(x).find(s=>s.k===t.dataset.k):null;const o=document.createElement('div');o.className='xbigo';o.innerHTML=`<div class="xbigc">${fXP(x,'hero',{s:1.3,flip:1,sport:zk})}<p>Touche la carte pour la voir au dos</p></div>`;o.addEventListener('click',ev=>{if(!ev.target.closest('.xpc'))o.remove()});root.appendChild(o);requestAnimationFrame(()=>o.classList.add('on'));return}
 if(a==='edsave'){pop();toast(t.dataset.l);return}
 if(a==='sw'){t.classList.toggle('on');return}
 if(a==='edch'){t.parentElement.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===t));return}
 if(a==='edsel'){t.classList.toggle('on');return}
 if(a==='p2f'){S.p2f[t.dataset.id]=t.dataset.k;const h=document.getElementById('pf2-'+t.dataset.id);if(h)h.innerHTML=p2Focus(PFX(t.dataset.id),t.dataset.id==='me');return}
 if(a==='story'){const x=PFX(t.dataset.id),z=pSp(x).find(s2=>s2.k===t.dataset.k);const ps=(POSTS[x.id]||[]).filter(p=>p.k===z.n);const fr=[...ps.flatMap(p=>(p.ims||(p.im?[p.im]:[])).map(m=>({im:gi(m),t:p.t,d:p.d}))),{im:sp(z.k),t:z.n+' · '+z.niv+' · '+z.fr,d:''}];let i=0;
  const o=document.createElement('div');o.className='stov';const draw=()=>{o.innerHTML=`<div class="stbar">${fr.map((f,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div><div class="sth"><i style="${bg(u(x.i))}"></i><b>${x.n}</b><small>${z.n}</small><button class="stx" aria-label="Fermer">${IX}</button></div><div class="stim" style="${bg(fr[i].im)}"></div><div class="stc"><p>${fr[i].t||''}</p><small>${fr[i].d}</small></div>`};draw();
  o.addEventListener('click',ev=>{if(ev.target.closest('.stx')){o.remove();return}const r=o.getBoundingClientRect();if(ev.clientX-r.left<r.width/3)i=Math.max(0,i-1);else if(i<fr.length-1)i++;else{o.remove();return}draw()});root.appendChild(o);return}
 if(a==='shweek'){const x=MEP;const o=document.createElement('div');o.className='shov';const ph=(GALS.me||[]).slice(0,3);
  o.innerHTML=`<div class="shc"><div class="shcard"><small>Ma semaine sur myXP</small><h2>3 parties,<br>2 sports</h2><div class="shg">${ph.map(m=>`<i style="${bg(gi(m))}"></i>`).join('')}</div><div class="shft"><i style="${bg(u(x.i))}"></i><b>${x.n}</b><span>LVL ${npart(x)}</span></div></div><button class="shgo">${I2.share}Partager en story</button><button class="shno">Fermer</button></div>`;
  o.addEventListener('click',ev=>{if(ev.target.closest('.shgo')){o.remove();toast('Image prête, elle s’ouvre dans Instagram');return}if(ev.target.closest('.shno')||ev.target===o)o.remove()});root.appendChild(o);return}
 if(a==='p2spot'){const id=t.dataset.id,x=PFX(id);S.p2s[id]=+t.dataset.i;t.parentElement.querySelectorAll('.p2pin').forEach(b=>b.classList.toggle('on',b===t));const h=document.getElementById('p2sp-'+id);if(h)h.innerHTML=p2Spot(x,id==='me');return}
 if(a==='p2tab'){const id=t.dataset.id,x=PFX(id);S.p2t[id]=t.dataset.t;S.pft[id]='';t.parentElement.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===t));const h=document.getElementById('pt-'+id);if(h){h.innerHTML=p2Tab(x,id==='me');const vw=h.closest('.view');if(vw&&vw.scrollTop>h.offsetTop-150)vw.scrollTo({top:h.offsetTop-150,behavior:'smooth'})}return}
 if(a==='xflipb'){const c=document.getElementById('xc-'+t.dataset.id);if(c){const i=Math.round(c.scrollLeft/c.clientWidth);c.children[i].querySelector('.xpc').classList.toggle('xfl')}return}
 if(a==='pfsp'){const id=t.dataset.id,k=t.dataset.k,x=PFX(id),mine=id==='me';t.parentElement.querySelectorAll('.nth').forEach(b=>b.classList.toggle('on',b===t));
  if(PISTE==='carte'){S.pft[id]=k;const h=document.getElementById('pt-'+id);if(h){h.innerHTML=p2Tab(x,mine);const vw=h.closest('.view');if(vw)vw.scrollTo({top:Math.max(0,h.offsetTop-110),behavior:'smooth'})}}return}
 if(a==='xsw'){const id=t.dataset.id,x=id==='me'?MEP:byId(id);S.pfk[id]=t.dataset.k;const h=document.getElementById('ph-'+id);if(h)h.innerHTML=xMain(x,t.dataset.k);t.parentElement.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===t));return}
 if(a==='ptab'){const id=t.dataset.id,x=id==='me'?MEP:byId(id);S.pft[id]=t.dataset.k;const h=document.getElementById('pt-'+id);if(h){h.innerHTML=p2Tab(x,id==='me');h.querySelectorAll('.cz').forEach(e=>e.classList.add('in'))}t.parentElement.querySelectorAll('[data-act=ptab]').forEach(b=>b.classList.toggle('on',b===t));return}
 if(a==='pftab'){const id=t.dataset.id,x=id==='me'?MEP:byId(id),mine=x===MEP;S.p3k[id]=t.dataset.k;const z=pSp(x).find(s=>s.k===t.dataset.k)||{};const h=document.getElementById('p3sport');if(h)h.innerHTML=p3SportInline(x,mine,z);t.parentElement.querySelectorAll('[data-act=pftab]').forEach(b=>{const on=b===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});return}
 if(a==='raconte'){openCompose();return}
 if(a==='spark'){t.classList.toggle('on');const b=t.querySelector('b');b.textContent=+b.textContent+(t.classList.contains('on')?1:-1);return}
 if(a==='publish2'){const np={id:'n'+Date.now(),by:'u19',k:CP.k,im:CP.mode==='act'?CP.phs[0]||null:null,ims:CP.mode==='act'?[...CP.phs]:null,t:CP.t||(CP.mode==='ev'?'Allez venez les copains !':null),ev:CP.mode==='ev'?CP.ev:null,lieu:CP.mode==='act'?CP.lieu:null,avec:CP.mode==='act'?[...CP.avec]:[],score:CP.mode==='act'?CP.score:'',d:CP.date==='Choisir'?'Aujourd’hui':CP.date,sk:0};
  SOC.unshift(np);if(CP.prof&&CP.mode==='act')POSTS.me.unshift(np);pop();setTimeout(()=>{if(S.tab==='social'||S.tab==='profil')renderRoot()},450);toast(CP.mode==='ev'?'Event relayé dans le Social':CP.prof?'Publié dans le Social et dans ta fiche '+CP.k:'Publié dans le Social');return}
 if(a==='share'){toast('Lien copié : la fiche s’ouvre même sans compte');return}
 if(a==='clubcontact'){toast('Téléphone, mail et adresse du club s’ouvrent ici');return}
 if(a==='back')pop();
 if(a==='search')openSearch();
 if(a==='carpk'){const z=(SPX.me||[]).find(q=>q.k===t.dataset.k);if(z){z.car=z.car||[];const c=z.car.find(c=>c[0]===t.dataset.q);c?c[1]=t.textContent:z.car.push([t.dataset.q,t.textContent])}t.parentNode.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b===t);b.setAttribute('aria-pressed',b===t)});return}
 if(a==='pret'){const on=!t.classList.contains('on');t.classList.toggle('on',on);t.setAttribute('aria-pressed',on);const sm=t.parentNode.querySelector('small');if(sm)sm.textContent=on?'Tu peux la prêter':'Prêter à un débutant ?';toast(on?'Visible sur ta fiche : un débutant peut te la demander':'Retiré');return}
 if(a==='dknext'){dkGo((S.dk||0)+1,1);return}
 if(a==='dkprev'){dkGo((S.dk||0)-1);return}
 if(a==='lieuxmap'){toast('Ouvre la carte sur les lieux');return}
 if(a==='mapgo')toast('La carte s’ouvre ici');
 if(a==='sftoggle'){$('#sfw').classList.toggle('on');t.classList.toggle('on')}
 if(a==='sgo'){pop();if(PISTE==='fusion'&&!S.fusionMap){S.fusionMap=true;renderRoot()}toast(PISTE==='partie'?'Résultats appliqués au fil':'Résultats affichés sur la carte')}
 if(a==='propose')openSheet(t.dataset.lieu?t.dataset.lieu+', '+(L.find(l=>l.nom===t.dataset.lieu)||{}).ville:null);
 if(a==='close')closeSheet();
 if(a==='mlist'){S.mlist=!S.mlist;if(S.mlist&&S.gsel){S.gsel=null;drawMap()}$('.mlist').classList.toggle('on',S.mlist);t.innerHTML=S.mlist?I.map+'Carte':I.list+'Liste';$('.mlist').scrollTop=0;return}
 if(a==='minus'){F.n=Math.max(2,F.n-1);$('#nn').textContent=F.n}
 if(a==='plus'){F.n=Math.min(22,F.n+1);$('#nn').textContent=F.n}
 if(a==='publish'){closeSheet();toast('Partie publiée : 6 sportifs Dispo prévenus')}
 if(a==='alert'){S.alert=!S.alert;t.textContent=S.alert?'Alerte activée':'M’alerter';if(S.alert)toast('On te prévient dès qu’une partie s’ouvre près de toi')}
 if(a==='dispo'){S.dispo=!S.dispo;t.classList.toggle('on',S.dispo);toast(S.dispo?'Tu es Dispo':'Tu n’es plus Dispo')}
 if(a==='accept'){S.req='ok';renderRoot();toast('Hugo M. peut maintenant t’écrire')}
 if(a==='refuse'){S.req='no';renderRoot();toast('Demande refusée, Hugo n’est pas prévenu')}
 if(a==='flip'){S.fusionMap=!S.fusionMap;S.pan=null;renderRoot();if(!S.fusionMap)return}
 if(a==='dtoggle')setDrawer(!S.dOpen);
 if(a==='dclose'){root.querySelectorAll('.pin.sel').forEach(p=>p.classList.remove('sel'));drawerList();setDrawer(0)}
});
// tiroir : glisser la poignée
root.addEventListener('pointerdown',e=>{const h=e.target.closest('.drawer .hdl2');if(!h)return;const y0=e.clientY;const up=ev=>{const dy=ev.clientY-y0;if(Math.abs(dy)>20)setDrawer(dy<0);root.removeEventListener('pointerup',up)};root.addEventListener('pointerup',up)});

// bouton Carte de la fusion (posé sur la liste, hors du défilement)
function fusionFlip(){root.querySelectorAll('.flip.ext').forEach(b=>b.remove());if(PISTE!=='fusion'||S.tab!=='home'||S.fusionMap)return;root.insertAdjacentHTML('beforeend',`<button class="flip ext" data-act="flip">${I.map}Carte</button>`)}
const _r=renderRoot;renderRoot=function(){_r();fusionFlip()};
const _push=push,_pop=pop;
push=function(id){_push(id);const f=root.querySelector('.flip.ext');if(f)f.style.opacity=0,f.style.pointerEvents='none'};
pop=function(){_pop();if(!S.stack.length){const f=root.querySelector('.flip.ext');if(f)f.style.opacity=1,f.style.pointerEvents='auto'}};
root.addEventListener('scroll',e=>{const v=e.target;if(v.classList&&v.classList.contains('fx')){const on=v.scrollTop>(v.classList.contains('spv')?200:v.classList.contains('pf')?380:220);v.classList.toggle('sc',on);const sb=v.querySelector('.fxsb');if(sb&&!sb.querySelector('.fxt')){const h=v.dataset.tt?{innerHTML:v.dataset.tt,querySelector:()=>null}:v.querySelector('.sp3h h1,.xnm,h1');if(h){const t=document.createElement('b');t.className='fxt';const hb=h.querySelector('b')||h;t.textContent=hb.innerHTML.replace(/<br\s*\/?>/g,' ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();sb.appendChild(t)}}}v.classList.toggle('sc2',v.scrollTop>520)},true);

/* ===================== VERSION RETENUE · atelier du 10/12 (consignes du 11/12) =====================
   DA axe 1. Explore (axe 1) · profil (axe 1, sports axe 2, journal axe 3, galerie axe 2) · Social (fil axe 2,
   raconter axe 3, sports axe 1). Règle partout : jamais de distance, la ville, cliquable vers sa page. */
const PIN='<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
const CITYLOGO={Biarritz:IMG+'org_biarritz.svg'};
const cityMark=(v,cls='')=>CITYLOGO[v]?`<i class="rlogo ${cls}" style="${bg(CITYLOGO[v])}"></i>`:`<i class="rlogo ini ${cls}">${v[0]}</i>`;
const rc=(v,cls='')=>`<button class="rc ${cls}" data-city="${v}"><span>${v}</span></button>`;
const dsp=()=>"";
const chevR='<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
const IMAP='<svg viewBox="0 0 24 24"><path d="M9 4 3 6.5v13.500L9 17l6 3 6-2.500V4l-6 2.500zM9 4v13M15 6.500V20"/></svg>';
const ILIST='<svg viewBox="0 0 24 24"><path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>';
const dayLong=x=>x.when==='now'?'Aujourd’hui':x.jour.replace(' déc.','').replace('Sam.','Samedi').replace('Dim.','Dimanche');

/* Cartes partie et event : même structure (tags glass sur la photo, date avec le lieu) */
function cTags(sport,off){return `<span class="gtags"><span class="gtag">${sport}</span></span>${off?'<span class="gev" aria-label="Event officiel"><svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg></span>':''}`}
function cMeta(o){return `<div class="cmeta"><span>${I.cal}<em>${o.when==='now'?'Aujourd’hui':o.jour} · ${o.h}</em></span><span>${I.pin}<em>${o.lieu} · ${o.ville}</em></span></div>`}

/* ---------- Explore ---------- */
function rFriendCard(p){const free=p.tot-p.inn.length,am=amisOf(p);
 return `<article class="rfc" data-open="${p.id}"><div class="rfc-ph" style="${bg(sp(p.img))}"><span class="rfc-pl">${free} place${free>1?'s':''} libre${free>1?'s':''}</span></div>
 <div class="rfc-b"><div class="rfc-by"><i style="${bg(u(p.org.i))}"></i><span><b>${p.org.n}</b> · ${p.sport}</span></div><p>${p.msg}</p>
 <div class="rfc-m"><span>${p.when==='now'?'Auj.':p.jour.replace(' déc.','')} · ${p.h} · ${rc(p.ville)}</span></div>
 <div class="rfc-f">${am.length?`<span class="rfc-am">${wStack(am,3)}<span>${am.length>1?am.length+' amis y vont':NAMES[am[0]].split(' ')[0]+' y va'}</span></span>`:'<span></span>'}<button class="rbtn sm" data-ask="${p.id}">${S.asked[p.id]?'Demande envoyée':'Rejoindre'}</button></div></div></article>`}
nCardN=rFriendCard;
nTicket=function(e){const am=e.amis||[];
 return `<article class="rev" data-open="${e.id}"><div class="rev-ph" style="${bg(sp(e.img))}">${cTags(e.sport,1)}</div>
 <div class="rev-b"><h4>${e.titre}</h4>${cMeta(e)}
 <div class="rev-f">${am.length?`<span class="rfc-am">${wStack(am,2)}<span>${e.ins} inscrits</span></span>`:`<span class="rfc-am"><span>${e.ins} inscrits</span></span>`}<button class="rbtn sm" data-ask="${e.id}">${S.asked[e.id]?'Inscrit':'S’inscrire'}</button></div></div></article>`};
nDispo=function(){return `<div class="rdl">${D.map(d=>`<article class="rd" data-open="${d.id}"><div class="rd-ph" style="${bg(u(d.i))}">${dsp()}</div>
 <b>${d.n}</b><small>${d.s}</small>${rc(d.v)}<button class="rbtn sm wide" data-follow="${d.i}">Suivre</button></article>`).join('')}</div>`};
nLieuN=function(l){return `<article class="rpl" data-open="${l.id}">${mapTile(l,264,128,'rpl-map')}
 <div class="rpl-b"><div class="rpl-h">${cityMark(l.ville,'lg')}<div><b>${l.nom}</b><span>${l.k} · ${rc(l.ville)}</span></div></div>
 <div class="rpl-f">${wStack(l.who,3)}<span>${l.joueurs} sportifs · ${l.parties} partie${l.parties>1?'s':''} cette semaine</span></div></div></article>`};
/* « Tes amis y vont » en rangée qu'on fait glisser */
const _night2=nightBody;
nightBody=function(){const box=document.createElement('div');box.innerHTML=_night2();
 const f=[...box.querySelectorAll(':scope>.rfc')];if(f.length){const r=document.createElement('div');r.className='rfl';f[0].before(r);f.forEach(c=>r.appendChild(c))}
 return box.innerHTML};

/* ---------- carte (façon Airbnb) ---------- */
const MT={tout:'Tout',partie:'Parties',event:'Events',lieu:'Lieux',dispo:'Dispo',club:'Clubs'};
const RM={f:'tout',sel:'l1',x:0,y:0};
const mapItems=()=>[...P,...E,...L,...CL].filter(x=>x.lat&&(RM.f==='tout'||x.type===RM.f)&&(S.sport==='Tous'||!x.sport||x.sport===S.sport));
const mImg=x=>x.type==='dispo'?u(x.i):x.type==='club'?x.lg:x.type==='lieu'?x.img:sp(x.img);
const mTitle=x=>x.type==='partie'?`Partie de ${x.sport.toLowerCase()}`:x.type==='event'?x.titre:x.type==='dispo'?x.n:x.nom;
const mSub=x=>x.type==='partie'?`${dayLong(x)} à ${x.h}`:x.type==='event'?`${dayLong(x)} à ${x.h}`:x.type==='dispo'?x.s:x.type==='club'?x.sport:x.k;
const mCta=x=>x.type==='partie'?'Rejoindre':x.type==='event'?'S’inscrire':x.type==='lieu'?'Proposer une partie':x.type==='dispo'?'Voir le profil':'Voir le club';
const mPos=x=>({left:lx(x.lon)-8118*TS,top:ly(x.lat)-5988*TS});
function mPins(){return mapItems().map(x=>{const p=mPos(x);return `<button class="rpin ${x.type} ${RM.sel===x.id?'on':''}" data-rpin="${x.id}" style="left:${p.left}px;top:${p.top}px" aria-label="${mTitle(x)}"><i style="${bg(mImg(x))}"></i></button>`}).join('')}
function mInfo(x){const pin=`<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`;
 const row=(ic,t)=>`<span class="rmi">${ic}${t}</span>`;
 if(x.type==='partie')return {head:`<span class="rmo"><i style="${bg(u(x.org.i))}"></i>${x.org.n} propose</span>`,rows:row(I.cal,`${dayLong(x)} à ${x.h}`)+row(pin,`${x.lieu} · ${rc(x.ville)}`)+row(I.lvl,x.niv),foot:`<span class="rmf">${wStack(x.inn,3)}<em>${wPl(x)}</em></span>`};
 if(x.type==='event')return {head:`<span class="rmo"><i style="${bg(x.lg)}"></i>${x.par}</span>`,rows:row(I.cal,`${dayLong(x)} à ${x.h}`)+row(pin,`${x.lieu} · ${rc(x.ville)}`),foot:`<span class="rmf">${(x.amis||[]).length?wStack(x.amis,3):''}<em>${x.ins} inscrits sur ${x.max}</em></span>`};
 if(x.type==='club'){const n=E.filter(e=>e.par===x.nom).length;return {head:`<span class="rmo">Club</span>`,rows:row(I.lvl,x.sport)+row(pin,rc(x.ville)),foot:n?`<span class="rmf"><em>${n} event${n>1?'s':''} à venir</em></span>`:''}}
 if(x.type==='lieu')return {head:`<span class="rmo">${x.k.split(',')[0]}</span>`,rows:row(pin,`${ADR[x.id]||x.ville} · ${rc(x.ville)}`),foot:''};
 return {head:'',rows:row(I.lvl,x.s||'')+row(pin,rc(x.v||'Biarritz')),foot:''}}
function mCard(){const x=mapItems().find(i=>i.id===RM.sel);if(!x)return '';const m=mInfo(x);
 return `<article class="rmc" data-open="${x.id}"><i style="${bg(x.type==='club'?x.img:mImg(x))}"></i><div><b>${mTitle(x)}</b>${m.head}<div class="rmr">${m.rows}</div><div class="rmb">${m.foot}<button class="ngo s" ${x.type==='partie'||x.type==='event'?`data-ask="${x.id}"`:x.type==='lieu'?`data-act="propose"`:''}>${mCta(x)}</button></div></div></article>`}
function mapRet(){return `<section class="view rmap off" data-v="d-rmap"><div class="rm-w"><div class="rm-t" id="rmt"><img src="${IMG}carte_biarritz.jpg" alt="" style="width:${6*TS}px;height:${5*TS}px">${mPins()}</div></div>
 <div class="rm-top">${statusbar()}<div class="rs-bar"><button class="rs-back" data-act="back" aria-label="Retour">${I.back}</button><button class="rs-in" data-act="search">${I.search}<span>Un nom, un club...</span></button></div>
 <div class="rchips">${Object.entries(MT).filter(([k])=>k!=="dispo").map(([k,l])=>`<button class="${RM.f===k?'on':''}" data-rmf="${k}">${l}</button>`).join('')}</div></div>
 <div class="rm-bot"><button class="rfab" data-act="back">${ILIST}Liste</button><div id="rmc">${mCard()}</div></div></section>`}
function mCenter(anim){const t=$('#rmt');if(!t)return;const x=ALL.find(i=>i.id===RM.sel)||L[0],p=mPos(x);RM.x=root.offsetWidth/2-p.left;RM.y=root.offsetHeight*.46-p.top;mMove(anim)}
function mMove(anim){const t=$('#rmt');RM.x=Math.min(0,Math.max(root.offsetWidth-6*TS,RM.x));RM.y=Math.min(0,Math.max(root.offsetHeight-5*TS,RM.y));t.style.transition=anim?'transform .45s cubic-bezier(.22,1,.36,1)':'none';t.style.transform=`translate(${RM.x}px,${RM.y}px)`}
function mRedraw(){const t=$('#rmt');t.querySelectorAll('.rpin').forEach(p=>p.remove());t.insertAdjacentHTML('beforeend',mPins());$('#rmc').innerHTML=mCard()}
root.addEventListener('pointerdown',e=>{if(!e.target.closest('.rm-w')||e.target.closest('.rpin'))return;const x0=e.clientX,y0=e.clientY,ox=RM.x,oy=RM.y,k=root.getBoundingClientRect().width/root.offsetWidth||1;
 const mv=ev=>{RM.x=ox+(ev.clientX-x0)/k;RM.y=oy+(ev.clientY-y0)/k;mMove()},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)});

/* ---------- page ville ---------- */
const CITYHERO={Biarritz:IMG+'sport_surfing.jpg',Anglet:IMG+'sport_beach-volleyball.jpg'};
function cityView(v){const ev=E.filter(e=>e.ville===v),pa=P.filter(p=>p.ville===v),li=L.filter(l=>l.ville===v),di=D.filter(d=>d.v===v),cl=CL.filter(c=>c.ville===v);
 const row=(id,img,t,s)=>`<button class="rrow" data-open="${id}"><i style="${bg(img)}"></i><span><b>${t}</b><small>${s}</small></span>${chevR}</button>`;
 const head=(t)=>`<div class="rct"><h3>${t}</h3></div>`;
 const sec=(t,a)=>a.length?head(t)+`<div class="rrows">${a.join('')}</div>`:'';
 const tot=(n,l)=>`<div class="rtot"><b class="n">${n}</b><small>${l}</small></div>`;
 const at=cl[0]||li[0]||P[0];
 return `<section class="view rcity off" data-v="d-city-${v}"><div class="rcity-bar">${statusbar()}<button class="rs-back" data-act="back" aria-label="Retour">${I.back}</button></div><div class="rcity-hero" style="${bg(CITYHERO[v]||IMG+'sport_running.jpg')}">${cityMark(v,'xl')}</div>
 <div class="rcity-id"><h1>${v}</h1><p>Pyrénées-Atlantiques · France</p><div class="rtots">${tot(ev.length,ev.length>1?'Events':'Event')}${tot(cl.length,'Clubs')}${tot(di.length,'Prêts à jouer')}</div></div>
 <div class="rcity-b"><div class="rct"><h3>La carte des sports</h3><button data-rcmap="${at.id}">Explorer</button></div>
 <button class="rcmap" data-rcmap="${at.id}" aria-label="Ouvrir la carte de ${v}">${(()=>{const C={Biarritz:[43.4790,-1.5560],Anglet:[43.4920,-1.5240]}[v]||[at.lat,at.lon],cx=lx(C[1]),cy=ly(C[0]);return `<img src="${IMG}carte_biarritz.jpg" alt="" style="left:calc(50% - ${cx-8118*TS}px);top:${90-(cy-5988*TS)}px;width:${6*TS}px;height:${5*TS}px">`+[...li,...cl].map(x=>`<i style="left:calc(50% + ${lx(x.lon)-cx}px);top:${90+ly(x.lat)-cy}px"></i>`).join('')})()}<span>${li.length} lieu${li.length>1?'x':''} · ${cl.length} club${cl.length>1?'s':''}</span></button>
 ${cl.length?head((/^[AEIOUÉÈ]/.test(v)?'Les clubs d’':'Les clubs de ')+v)+`<div class="rclubs">${cl.map(c=>`<button data-open="${c.id}"><i style="${bg(c.lg)}"></i><small>${c.sport}</small><b>${c.nom}</b></button>`).join('')}</div>`:''}
 ${sec('Events',ev.map(e=>row(e.id,sp(e.img),e.titre,`${dayLong(e)} à ${e.h} · ${e.lieu}`)))}
 ${sec('Parties',pa.map(p=>row(p.id,sp(p.img),`${p.sport} avec ${p.org.n}`,`${dayLong(p)} à ${p.h} · ${p.lieu}`)))}
 ${sec('Où jouer',li.map(l=>row(l.id,l.img,l.nom,l.k)))}
 ${sec('Prêts à jouer',di.map(d=>row(d.id,u(d.i),d.n,d.s)))}
 <button class="rbtn wide" data-act="propose">Proposer une partie à ${v}</button></div></section>`}
root.addEventListener('scroll',e=>{const v=e.target;if(v.classList?.contains('rcity'))v.classList.toggle('sc',v.scrollTop>250)},true);
root.addEventListener('click',e=>{const m=e.target.closest('[data-rcmap]');if(!m)return;e.stopPropagation();RM.sel=m.dataset.rcmap;RM.f='tout';push('rmap')},true);

/* ---------- recherche ---------- */
const RS={q:'',sport:'Tous',t:'tout'};
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function rsList(){const q=norm(RS.q);
 const all=[...P.map(x=>({x,t:'partie',img:sp(x.img),a:x.sport,b:`${dayLong(x)} à ${x.h} · ${x.org.n}`,v:x.ville,sp:x.sport})),
  ...E.map(x=>({x,t:'event',img:sp(x.img),a:x.titre,b:`${dayLong(x)} à ${x.h}`,v:x.ville,sp:x.sport})),
  ...L.map(x=>({x,t:'lieu',img:x.img,a:x.nom,b:x.k,v:x.ville,sp:''})),
  ...D.map(x=>({x,t:'dispo',img:u(x.i),a:x.n,b:x.s,v:x.v,sp:x.s})),
  ...CL.map(x=>({x,t:'club',img:x.lg,a:x.nom,b:x.sport,v:x.ville,sp:x.sport}))];
 return all.filter(r=>(RS.t==='tout'||r.t===RS.t)&&(RS.sport==='Tous'||norm(r.sp).includes(norm(RS.sport)))&&(!q||norm([r.a,r.b,r.v,r.sp].join(' ')).includes(q)))}
function rsResults(){const l=rsList();if(!l.length)return `<div class="rempty"><b>Rien pour l’instant</b><span>Change de sport, ou propose ta partie.</span><button class="rbtn" data-act="propose">Proposer une partie</button></div>`;
 const H={partie:'Parties',event:'Events',lieu:'Lieux',dispo:'Dispo',club:'Clubs'};
 return Object.entries(H).map(([k,h])=>{const g=l.filter(r=>r.t===k);return g.length?`<h3 class="rh">${h}<span>${g.length}</span></h3><div class="rrows">${g.map(r=>`<div class="rrow" data-open="${r.x.id}"><i class="${k==='dispo'||k==='club'?'o':''}" style="${bg(r.img)}"></i><span><b>${r.a}</b><small>${r.b} · ${rc(r.v)}</small></span>${chevR}</div>`).join('')}</div>`:''}).join('')}
searchView=function(){return `<section class="view rsrch off" data-v="search"><div class="rs-hd">${statusbar()}<div class="rs-bar"><button class="rs-back" data-act="back" aria-label="Retour">${I.back}</button><label class="rs-in">${I.search}<input id="sq" type="search" placeholder="Un nom, un club..." value="${RS.q}" autocomplete="off"></label></div>
 <div class="rtiles">${SPORTS.map(([n,k])=>`<button class="${RS.sport===n?'on':''}" data-rssp="${n}"><i style="${k?bg(sp(k)):''}">${k?'':SPKI}</i><span>${n}</span></button>`).join('')}</div>
 <div class="rtabs">${Object.entries(MT).map(([k,l])=>`<button class="${RS.t===k?'on':''}" data-rst="${k}">${l}</button>`).join('')}</div></div>
 <div class="rs-res" id="sres">${rsResults()}</div><button class="rfab srch" data-rmapopen="1">${IMAP}Carte</button></section>`};
openSearch=function(){const v=$('#views');const cur=v.lastElementChild;v.insertAdjacentHTML('beforeend',searchView());const nx=v.lastElementChild;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{nx.classList.remove('off');cur.classList.add('back')}));S.stack.push('search');root.classList.add('deep');
 const i=nx.querySelector('#sq');i.addEventListener('input',()=>{RS.q=i.value;nx.querySelector('#sres').innerHTML=rsResults()})};

/* ---------- fiches : ville en avant ---------- */
const _detail=detail;
detail=function(id){id=String(id);if(id==='rmap')return mapRet();if(id.startsWith('city:'))return cityView(id.slice(5));return _detail(id)};
const _push2=push;
push=function(id){_push2(id);if(id==='rmap'){mCenter();}
 const el=$('#views').lastElementChild,x=byId(id);if(!x||!x.type)return;
 if(x.type==='event'){const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const ns=[];let n;while(n=w.nextNode())if(n.nodeValue.includes(' à ')&&n.nodeValue.includes(' · '+x.lieu))ns.push(n);ns.forEach(n=>{const t=document.createElement('span');t.innerHTML=n.nodeValue.replace(' · '+x.lieu,' · '+rc(x.ville));n.replaceWith(t)})}
 const hi=el.querySelector('.fbento.st>i');if(hi){const m=hi.style.backgroundImage;hi.style.setProperty('background',m+' center/cover no-repeat','important')}
 el.querySelectorAll('.fkind,.fsub').forEach(n=>{if(x.ville&&!n.querySelector('.rc'))n.innerHTML=n.innerHTML.replace(x.ville,rc(x.ville))});
 if(x.type==='partie'){const l=[...el.querySelectorAll('*')].filter(e=>e.textContent.includes('propose une partie de')).pop(),p=l&&(l.tagName==='B'?l.parentElement:l);p?.insertAdjacentHTML('beforeend',` · ${rc(x.ville)}`)}};

/* ville sans lieu ni club : pas de carte vide */
const _pc=push;push=function(id){_pc(id);const v=$('#views').lastElementChild,lg=v.querySelector('.fhero>.flogo'),fb=v.querySelector('.fbody');if(lg&&fb)fb.prepend(lg);const m=v.querySelector('.rcmap');if(m&&/^\s*0 lieu · 0 club/.test(m.textContent)){m.previousElementSibling?.remove();m.remove()}};

/* Suivre = plein ; Suivi·e, Inscrit, Envoyé = contour (se reclique) */
const markF=()=>root.querySelectorAll('button').forEach(b=>b.classList.toggle('isf',/^(Suivi·e|Inscrit(·e)?|Envoyée?|Demande envoyée)( ✓)?$/.test(b.textContent.trim())));
new MutationObserver(markF).observe(root,{subtree:true,childList:true,characterData:true});setTimeout(markF,0);

/* ---------- ajouter un ami (feuille du bas) ---------- */
const FRIENDS=['u08','u06','u01','u16','u11','u03','u09'];
let INV={};
function friendSheet(pid){const p=byId(pid)||P[0];const list=FRIENDS.filter(i=>!p.inn.includes(i));
 closeF();root.insertAdjacentHTML('beforeend',`<div class="rscrim" data-fclose="1"></div><div class="rsheet" role="dialog" aria-label="Ajouter un ami"><i class="rgrab"></i>
 <header><div><h2>Ajouter un ami</h2><small>${p.sport} · ${dayLong(p)} à ${p.h}</small></div><button data-fclose="1" aria-label="Fermer">${IX}</button></header>
 <label class="rsheet-in">${I.search}<input placeholder="Chercher un nom" id="fq"></label>
 <div class="rsheet-l">${list.map(i=>`<div class="rpp"><i style="${bg(u(i))}"></i><span><b>${NAMES[i]}</b><small>${FOL.includes(i)?'Tu le suis':'Dans ton cercle'}</small></span><button class="rbtn sm ${INV[pid+i]?'done':''}" data-inv="${pid+i}">${INV[pid+i]?'Invité':'Inviter'}</button></div>`).join('')}</div></div>`);
 const sh=root.querySelector('.rsheet'),sc=root.querySelector('.rscrim');requestAnimationFrame(()=>requestAnimationFrame(()=>{sh.classList.add('on');sc.classList.add('on')}));
 sh.querySelector('#fq').addEventListener('input',e=>{sh.querySelectorAll('.rpp').forEach(r=>r.hidden=!norm(r.querySelector('b').textContent).includes(norm(e.target.value)))})}
function closeF(){root.querySelectorAll('.rsheet,.rscrim').forEach(e=>e.remove())}

/* un seul « Ajouter » : la feuille demande style ou matos */
function mixSheet(k,t0='Ajouter'){const row=(t,ic,l,d)=>`<button class="msrow" data-open="ed:${t}:${k}"><i>${NFI(MSI[ic])}</i><span><b>${l}</b><small>${d}</small></span>${chevR}</button>`;
 closeF();root.insertAdjacentHTML('beforeend',`<div class="rscrim" data-fclose="1"></div><div class="rsheet" role="dialog" aria-label="${t0}"><i class="rgrab"></i><header><div><h2>${t0}</h2></div><button data-fclose="1" aria-label="Fermer">${IX}</button></header><div class="msch">${row('car','style','Mon style','Ce qui te caractérise dans ce sport')}${row('eq','sac','Mon matos','Une marque, un modèle, une photo')}</div></div>`);
 const sh=root.querySelector('.rsheet'),sc=root.querySelector('.rscrim');requestAnimationFrame(()=>requestAnimationFrame(()=>{sh.classList.add('on');sc.classList.add('on')}))}
root.addEventListener('click',e=>{const b=e.target.closest('[data-mixadd]');if(b){mixSheet(b.dataset.mixadd,b.dataset.t);return}const m=e.target.closest('.msrow');if(m){const add=m.closest('.rsheet').getAttribute('aria-label')==='Ajouter',f=m.dataset.open.slice(3);setTimeout(()=>{closeF();if(add)setTimeout(()=>formFor(f),380)},0)}});

/* ---------- profil ---------- */
const ICAL2=I.cal||'';
const rTot=z=>[['Niveau',z.niv],['Fréquence',z.fr],['Objectif',z.ob]].map(([l,v])=>`<div class="rtot"><b class="${String(v||'').length>12?'sm':''}">${v||'·'}</b><small>${l}</small></div>`).join('');
function rSport(x,mine=true){const ss=pSp(x),k=S.p2f[x.id]||ss[0].k,z=ss.find(q=>q.k===k)||ss[0],club=CL.find(c=>c.id===z.club);
 return `<div class="rsch">${ss.map(q=>`<button class="${q.k===z.k?'on':''}" data-rsp="${q.k}">${q.n}</button>`).join('')}${mine?`<button class="add" data-open="ed:addsp" aria-label="Ajouter un sport">${plus}</button>`:''}</div>
 <div class="rsph" data-open="sp:${x.id}:${z.k}" style="${bg(sp(z.k))}"><span>${npart(x,z.k)} activités</span></div>
 ${z.niv&&String(z.niv)!=='0'?`<div class="rtots">${rTot(z)}</div>`:''}
 <button class="rbtn ghost wide" data-open="sp:${x.id}:${z.k}">Voir la fiche ${z.n.toLowerCase()}</button>`}
function rJour(x,mine=true){const ps=(POSTS[x.id]||[]);
 const it=ps.map(p=>({d:p.d,h:`<article class="rj">${p.im?`<i class="rj-ph" style="${bg(gi(p.im))}"></i>`:''}${p.score?`<b class="rj-sc">${p.score}</b>`:''}${p.t?`<p>${p.t}</p>`:''}<footer><span>${p.k}</span>${sSpark(p)}</footer></article>`}));
 if(mine)it.splice(Math.min(2,it.length),0,{d:'Dim. 29 nov.',h:`<article class="rj ev" data-open="e1"><small>Event · Ville de Biarritz</small><b>Yoga face à l’océan</b><span>10h · plage de la Milady</span></article>`});
 return it.map(e=>`<div class="rjr"><div class="rjd"><b>${(e.d.match(/\d+/)||[''])[0]}</b><small>${e.d.includes('nov')?'nov.':'déc.'}</small></div>${e.h}</div>`).join('')}
const rGal=(x,mine=true)=>{const g=[...new Set(GALS[x.id]||[u(x.i)])].slice(0,mine?5:3);return `<div class="rgal">${mine?`<button data-open="ed:gal" aria-label="Ajouter une photo">${plus}</button>`:''}${g.map(s=>`<i style="${bg(gi(s))}"></i>`).join('')}</div>`};
const _pf1=pf1;
pf1=function(x,mine){if(!mine)return `${pHead(x,false)}<div class="pfb">
 <div class="pfamb" aria-hidden="true"><i style="background-image:url(img/halo_${x.i}.png)"></i></div>
 <div class="rxp">${fXP(x,'hero',{s:1.25,flip:1})}<button class="rflip" data-rflip="1">${IFLIP}Retourner</button></div>
 <div class="fact">${pActs(x,false,'p1')}${pCom(x)}</div>
 ${secE('Ses sports',false,'sports')}<div class="rsport" data-id="${x.id}">${rSport(x,false)}</div>
 ${secE('À venir',false)}${pAg(x,false)}
 ${(POSTS[x.id]||[]).length?`${secE('Ses activités',false)}<div class="rjl">${rJour(x,false)}</div>`:''}
 ${CL.some(c=>pSp(x).some(q=>q.club===c.id))?`${secE('Ses clubs',false,'clubs')}${pClubs(x,false)}`:''}
 ${secE('Galerie',false,'gal',{all:'ls:gal:'+x.id})}${rGal(x,false)}
 ${secE('Ses suivis',false,'suivis',{lab:'Voir tout',all:'ls:suivis:'+x.id})}${pSuiv()}
 <div style="height:120px"></div></div>`;
 const bar=`<div class="fxbar pfbar rpfbar"><div class="fxsb">${statusbar()}</div><button class="rdbtn ${S.dispo?'on':''}" data-rdispo="1" aria-pressed="${S.dispo}"><i></i><span>Dispo</span></button><button aria-label="Partager ma XP Card" class="r3" data-act="share">${I2.share}</button><button aria-label="Modifier mon profil" class="r2" data-open="ed:id">${IEDIT}</button><button aria-label="Paramètres" class="r" data-open="ed:param">${I.gear}</button></div>`;
 return `${bar}<div class="pfb">
 <div class="pfamb" aria-hidden="true"><i style="background-image:url(img/halo_${x.i}.png)"></i></div>
 <div class="rxp">${fXP(x,'hero',{s:1.25,flip:1,dispo:0})}<button class="rflip" data-rflip="1">${IFLIP}Retourner</button></div>
 <button class="pbio" data-open="ed:id">${S.bio||'Surf le matin, padel le soir. Toujours ok pour un footing au lac.'}</button>${pProg(x)}
 ${secE('Mes sports',true,'sports')}<div class="rsport" data-id="me">${rSport(x)}</div>
 ${secE('À venir',false)}${pAg(x,mine)}
 ${secE('Mes activités',false)}<div class="rjl">${rJour(x)}</div>
 ${secE('Mes clubs',true,'clubs')}${pClubs(x,mine)}
 ${secE('Galerie',true,'gal',{all:'ls:gal:'+x.id})}${rGal(x)}
 ${secE('Suivis',true,'suivis',{lab:'Voir tout',all:'ls:suivis:'+x.id})}${pSuiv()}
 <div style="height:120px"></div></div>`};

/* ---------- Social ---------- */
const asPiste=(p,fn)=>{const o=PISTE;PISTE=p;try{return fn()}finally{PISTE=o}};
const rBar=()=>`<button class="rcomp" data-rcomp="1"><i style="${bg(ME.img)}"></i><span>Raconte ta séance…</span></button>`;
social=function(){const feed=asPiste('carte',()=>socFeed()),tiles=asPiste('partie',()=>socSports('o1'));
 return `<section class="view rsoc soc2 o2 pad-b" data-v="social"><div class="rsoc-top">${statusbar()}<div class="rsoc-h"><h1>Social</h1><button data-tab="profil" style="${bg(ME.img)}" aria-label="Mon profil"></button></div>${tiles}</div>
 <div class="rsoc-body">${rBar()}<div class="sofeed" id="sofeed">${feed}</div><div style="height:140px"></div></div></section>`};
function rStick(){const v=root.querySelector('#views>.rsoc');let s=root.querySelector('.rstick');if(!s){root.insertAdjacentHTML('beforeend',`<div class="rstick">${statusbar()}<div><b>Social</b><button data-rcomp="1"><i style="${bg(ME.img)}"></i>${plus}Raconter</button></div></div>`);s=root.querySelector('.rstick')}
 const b=v&&v.querySelector('.rcomp');s.classList.toggle('on',!!(b&&v.scrollTop>b.offsetTop+b.offsetHeight-60&&!root.classList.contains('deep')))}
document.addEventListener('scroll',e=>{if(e.target.classList&&e.target.classList.contains('rsoc'))rStick()},true);

/* ---------- raconter + clavier ---------- */
const KB={t:'',k:'Surf',ph:'',lieu:'',avec:[],score:'',pan:'kb',maj:true};
const KROWS=[['a','z','e','r','t','y','u','i','o','p'],['q','s','d','f','g','h','j','k','l','m'],['maj','w','x','c','v','b','n','’','del']];
const kbd=()=>`<div class="rkb">${KROWS.map(r=>`<div>${r.map(k=>k==='maj'?`<button class="fn ${KB.maj?'on':''}" data-key="maj" aria-label="Majuscule">⇧</button>`:k==='del'?`<button class="fn" data-key="del" aria-label="Effacer">⌫</button>`:`<button data-key="${k}">${KB.maj?k.toUpperCase():k}</button>`).join('')}</div>`).join('')}<div><button class="fn w2" data-key=",">,</button><button class="sp" data-key=" ">espace</button><button class="fn w2" data-key=".">.</button><button class="fn w2" data-key="\n">↵</button></div></div>`;
const TOOLS=[['ph',ICAM,'Photo'],['sport',ISPT,'Sport'],['lieu',I.pin,'Où'],['avec',I.ppl||PIN,'Avec'],['score',ITAG,'Score']];
const kSet={ph:()=>!!KB.ph,sport:()=>true,lieu:()=>!!KB.lieu,avec:()=>KB.avec.length>0,score:()=>!!KB.score};
function kPanel(){const p=KB.pan;if(p==='kb')return kbd();
 if(p==='ph')return `<div class="rpan grid">${CPG.slice(0,9).map(s=>`<button class="${KB.ph===s?'on':''}" data-kv="ph|${s}" style="${bg(gi(s))}" aria-label="Choisir la photo"></button>`).join('')}</div>`;
 if(p==='sport')return `<div class="rpan list">${SPX.me.map(z=>`<button class="${KB.k===z.n?'on':''}" data-kv="k|${z.n}"><i style="${bg(sp(z.k))}"></i><b>${z.n}</b></button>`).join('')}</div>`;
 if(p==='lieu')return `<div class="rpan list">${L.map(l=>`<button class="${KB.lieu===l.nom?'on':''}" data-kv="lieu|${l.nom}">${cityMark(l.ville)}<b>${l.nom}</b><small>${l.ville}</small></button>`).join('')}</div>`;
 if(p==='avec')return `<div class="rpan list">${CPA.map(i=>`<button class="${KB.avec.includes(i)?'on':''}" data-kv="avec|${i}"><i class="o" style="${bg(u(i))}"></i><b>${NAMES[i]}</b></button>`).join('')}</div>`;
 return `<div class="rpan score">${(KB.k==='Padel'?['6-4 · 6-2','7-5 · 6-3','4-6 · 6-3 · 7-5']:KB.k==='Running'?['5 km en 28 min','10 km en 54 min','8 km en 44 min']:KB.k==='Surf'?['2 h à l’eau','1 h 30 à l’eau','7 h à l’eau']:['1 h','1 h 30','45 min']).map(s=>`<button class="${KB.score===s?'on':''}" data-kv="score|${s}">${s}</button>`).join('')}</div>`}
const kChips=()=>[['k',KB.k],['lieu',KB.lieu],['avec',KB.avec.length?'avec '+KB.avec.map(i=>NAMES[i].split(' ')[0]).join(', '):''],['score',KB.score]].filter(c=>c[1]).map(c=>`<span>${c[1]}</span>`).join('');
function kDraw(){const o=root.querySelector('.rpost');if(!o)return;
 o.querySelector('.rpost-who small').textContent=`${KB.k} · Aujourd’hui`;
 o.querySelector('.rpost-t').innerHTML=KB.t?`${KB.t.replace(/</g,'&lt;').replace(/\n/g,'<br>')}<i class="car"></i>`:`<i class="car"></i><em>Raconte ta séance…</em>`;
 o.querySelector('.rpost-ph').innerHTML=KB.ph?`<div style="${bg(gi(KB.ph))}"><button data-kv="ph|" aria-label="Retirer la photo">${IX}</button></div>`:'';
 const sps=o.querySelector('.rpost-sp'),x=sps.scrollLeft;sps.innerHTML=SPX.me.map(z=>`<button class="${KB.k===z.n?'on':''}" data-kv="k|${z.n}">${z.n}</button>`).join('');sps.scrollLeft=x;
 const val={ph:KB.ph?'1 photo':'',lieu:KB.lieu,avec:KB.avec.map(i=>NAMES[i].split(' ')[0]).join(', '),score:KB.score},lab={ph:'Photo',lieu:'Où',avec:'Avec qui',score:'Score'};
 o.querySelector('.rpost-tools').innerHTML=TOOLS.filter(t=>t[0]!=='sport').map(([k])=>`<button class="${KB.pan===k?'on':''} ${val[k]?'set':''}" data-kt="${KB.pan===k?'kb':k}">${val[k]||lab[k]}</button>`).join('');
 o.querySelector('.rpost-p').innerHTML=kPanel();
 o.querySelector('.pub').disabled=!(KB.t.trim()||KB.ph||KB.score)}
function kOpen(){Object.assign(KB,{t:'',ph:'',lieu:'',avec:[],score:'',pan:'kb',maj:true});
 root.insertAdjacentHTML('beforeend',`<div class="rpost">${statusbar()}<header><i style="${bg(ME.img)}"></i><span class="rpost-who"><b>${ME.name}</b><small></small></span><button class="x" data-kclose="1" aria-label="Fermer">${IX}</button></header>
 <div class="rpost-b" data-kt="kb"><p class="rpost-t"></p><div class="rpost-ph"></div></div>
 <div class="rpost-sp"></div><div class="rpost-bar"><div class="rpost-tools"></div></div><button class="pub" data-kpub="1">Publier</button><div class="rpost-p"></div></div>`);kDraw();
 const o=root.querySelector('.rpost');requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.add('on')))}
function kClose(){const o=root.querySelector('.rpost');if(!o)return;o.classList.remove('on');setTimeout(()=>o.remove(),380)}
function kType(k){if(k==='maj'){KB.maj=!KB.maj}else if(k==='del'){KB.t=KB.t.slice(0,-1);KB.maj=!KB.t}else{KB.t+=KB.maj&&k.length===1?k.toUpperCase():k;KB.maj=/[.!?]\s$|\n$/.test(KB.t)}kDraw()}
document.addEventListener('keydown',e=>{const o=root.querySelector('.rpost.on');if(!o||e.metaKey||e.ctrlKey)return;if(e.key==='Backspace')kType('del');else if(e.key==='Enter')kType('\n');else if(e.key.length===1){KB.maj=false;kType(e.key)}else return;e.preventDefault()});

/* ---------- clics de la version retenue (avant ceux du moteur) ---------- */
root.addEventListener('click',e=>{
 const t=e.target.closest('[data-city],[data-rpin],[data-rmf],[data-rmapopen],[data-rssp],[data-rst],[data-rsp],[data-rdispo],[data-rflip],[data-rcomp],[data-kt],[data-kv],[data-key],[data-kclose],[data-kpub],[data-fclose],[data-inv],.fzr,.pqr i.free');
 if(!t)return;e.stopPropagation();const d=t.dataset;
 if(d.city){if(S.stack[S.stack.length-1]!=='city:'+d.city)push('city:'+d.city)}
 else if(d.rpin){RM.sel=d.rpin;mRedraw();mCenter(1)}
 else if(d.rmf){RM.f=d.rmf;const l=mapItems();if(!l.some(i=>i.id===RM.sel))RM.sel=l[0]&&l[0].id;t.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===t));mRedraw();mCenter(1)}
 else if(d.rmapopen){RM.f=t.closest('.rsrch')?RS.t:'tout';const l=mapItems();RM.sel=(l.find(i=>i.id==='p2')||l[0]||{}).id;push('rmap')}
 else if(d.rssp){RS.sport=d.rssp;const v=t.closest('.rsrch');v.querySelectorAll('[data-rssp]').forEach(b=>b.classList.toggle('on',b===t));v.querySelector('#sres').innerHTML=rsResults()}
 else if(d.rst){RS.t=d.rst;const v=t.closest('.rsrch');v.querySelectorAll('[data-rst]').forEach(b=>b.classList.toggle('on',b===t));v.querySelector('#sres').innerHTML=rsResults()}
 else if(d.rsp){const b=t.closest('.rsport'),id=b.dataset.id;S.p2f[id]=d.rsp;b.innerHTML=rSport(id==='me'?MEP:PFX(id),id==='me')}
 else if(d.rdispo){S.dispo=!S.dispo;t.classList.toggle('on',S.dispo);t.setAttribute('aria-pressed',S.dispo);toast(S.dispo?'Tu es Dispo':'Tu n’es plus Dispo')}
 else if(d.rflip){t.parentNode.querySelector('.xpc').classList.toggle('xfl')}
 else if(d.rcomp)kOpen();
 else if(d.kt){KB.pan=d.kt;kDraw()}
 else if(d.kv!==undefined){const [k,v]=d.kv.split('|');if(k==='avec')KB.avec=KB.avec.includes(v)?KB.avec.filter(i=>i!==v):[...KB.avec,v];else KB[k]=KB[k]===v&&k!=='k'?'':v;kDraw()}
 else if(d.key!==undefined)kType(d.key);
 else if(d.kclose)kClose();
 else if(d.kpub){const np={id:'n'+Date.now(),by:'u19',k:KB.k,im:KB.ph||null,ims:KB.ph?[KB.ph]:null,t:KB.t,score:KB.score,lieu:KB.lieu||null,avec:[...KB.avec],d:'Aujourd’hui',sk:0};SOC.unshift(np);POSTS.me.unshift(np);kClose();setTimeout(()=>{renderRoot();toast('Publié dans le Social et sur ta fiche '+np.k)},380)}
 else if(d.fclose)closeF();
 else if(d.inv){INV[d.inv]=!INV[d.inv];t.classList.toggle('done',INV[d.inv]);t.textContent=INV[d.inv]?'Invité':'Inviter'}
 else friendSheet(S.stack[S.stack.length-1]);
},true);

const _render=renderRoot;
renderRoot=function(){_render();root.classList.toggle('pi-carte',S.tab==='social');root.querySelectorAll('.rstick,.rfab.home,.rsheet,.rscrim').forEach(e=>e.remove());
 if(S.tab==='home')root.insertAdjacentHTML('beforeend',`<button class="rfab home" data-rmapopen="1">${IMAP}Carte</button>`)};

/* ---------- Dispo autour de toi = XP Cards ---------- */
const MW=172,MH=240;
nDispo=function(){return `<div class="rdl">${D.map((d,k)=>`<article class="dxc" data-open="${d.id}"><div class="rxc">
 <svg viewBox="-2 -2 ${MW+4} ${MH+4}" aria-hidden="true"><defs><linearGradient id="rxg${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#8E8E9A"/><stop offset=".7" stop-color="#EDEDF3"/><stop offset="1" stop-color="#8E8E9A"/></linearGradient></defs><path d="${xpPath(MW,MH,16,12,0)}" fill="#0C0C0D" stroke="url(#rxg${k})" stroke-width="2.4"/></svg>
 <div class="rxin" style="clip-path:path('${xpPath(MW-8,MH-8,13,9,0)}')"><i style="${bg(u(d.i))}"></i><img src="${IMG}tab_profile_active.svg" alt=""><b class="rxab">${npart(d,'')}<small>LVL</small></b>
 <div class="rxtx">${dsp()}<h4>${d.n}</h4><span>${d.age} ans · <u data-city="${d.v}">${d.v}</u></span></div></div></div>
 <button class="rbtn sm" data-rfol="${d.i}">${FOL.includes(d.i)?'Suivi·e':'Suivre'}</button></article>`).join('')}</div>`};
root.addEventListener('click',e=>{const b=e.target.closest('[data-rfol]');if(!b)return;e.stopPropagation();const i=b.dataset.rfol,k=FOL.indexOf(i);k<0?FOL.push(i):FOL.splice(k,1);b.textContent=k<0?'Suivi·e':'Suivre'},true);
/* ---------- rien de vide ni de « · » à l'écran ---------- */
const clean=el=>{if(!el)return;
 el.querySelectorAll('.pcls,.pgal,.pactg,.psv').forEach(n=>{if(!n.children.length){n.previousElementSibling?.remove();n.remove()}});
 el.querySelectorAll('.fsec').forEach(h=>{const n=h.nextElementSibling;if(!n||n.classList.contains('fsec'))h.remove()});
 el.querySelectorAll('.ascn').forEach(n=>{if(n.textContent.startsWith('·'))n.remove()});
 el.querySelectorAll('.xtag.lv').forEach(n=>{if(!/\d/.test(n.textContent))n.remove()});
 el.querySelectorAll('b').forEach(n=>{if(n.textContent==='·'&&!n.children.length)n.textContent='0'})};
const _pushClean=push;
push=function(id){_pushClean(id);clean($('#views').lastElementChild)};
root.addEventListener('scroll',e=>{const v=e.target;if(v.dataset?.v==='home')v.classList.toggle('sc',v.scrollTop>40)},true);
/* ---------- Carte : zoom + mairies au dézoom ---------- */
const MAIRIES=[['Biarritz',43.4832,-1.5586],['Anglet',43.4893,-1.5178]];
RM.s=1;const ZOUT=.62;
const mairPins=()=>MAIRIES.map(([v,la,lo])=>{const p=mPos({lat:la,lon:lo});return `<button class="rmair" data-rmair="${v}" style="left:${p.left}px;top:${p.top}px" aria-label="Mairie ${/^[AEIOUÉ]/.test(v)?'d’':'de '}${v}"><i>${cityMark(v,'lg')}</i><span>Mairie ${/^[AEIOUÉ]/.test(v)?'d’':'de '}${v}</span></button>`}).join('');
const _mPins=mPins;mPins=function(){return RM.s<1?mairPins():_mPins()};
const _mCard=mCard;mCard=function(){return RM.s<1?'':_mCard()};
mMove=function(anim){const t=$('#rmt');if(!t)return;const s=RM.s;RM.x=Math.min(0,Math.max(root.offsetWidth-6*TS*s,RM.x));RM.y=Math.min(0,Math.max(Math.min(0,root.offsetHeight-5*TS*s),RM.y));t.style.transformOrigin='0 0';t.style.setProperty('--s',s);t.style.transition=anim?'transform .45s cubic-bezier(.22,1,.36,1)':'none';t.style.transform=`translate(${RM.x}px,${RM.y}px) scale(${s})`};
mCenter=function(anim){const t=$('#rmt');if(!t)return;const x=ALL.find(i=>i.id===RM.sel)||L[0],p=mPos(x);RM.x=root.offsetWidth/2-p.left*RM.s;RM.y=root.offsetHeight*.46-p.top*RM.s;mMove(anim)};
mRedraw=function(){const t=$('#rmt');t.querySelectorAll('.rpin,.rmair').forEach(p=>p.remove());t.insertAdjacentHTML('beforeend',mPins());$('#rmc').innerHTML=mCard()};
const _mapRet=mapRet;mapRet=function(){RM.s=1;return _mapRet()};
function mZoom(out){if((RM.s<1)===out)return;const cx=root.offsetWidth/2,cy=root.offsetHeight*.46,wx=(cx-RM.x)/RM.s,wy=(cy-RM.y)/RM.s;RM.s=out?ZOUT:1;RM.x=cx-wx*RM.s;RM.y=cy-wy*RM.s;if(out){const m=MAIRIES.map(([v,la,lo])=>mPos({lat:la,lon:lo})),mx=(m[0].left+m[1].left)/2,my=(m[0].top+m[1].top)/2;RM.x=cx-mx*RM.s;RM.y=cy-my*RM.s}mMove(true);mRedraw()}
root.addEventListener('click',e=>{const z=e.target.closest('[data-rmz]');if(z){e.stopPropagation();mZoom(z.dataset.rmz==='out');return}const m=e.target.closest('[data-rmair]');if(m){e.stopPropagation();push('city:'+m.dataset.rmair)}},true);
root.addEventListener('wheel',e=>{if(!e.target.closest('.rm-w'))return;e.preventDefault();mZoom(e.deltaY>0)},{passive:false});
/* pincement à deux doigts, sans boutons + / − */
{let d0=0,done=false;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
root.addEventListener('touchstart',e=>{if(e.touches.length===2&&e.target.closest('.rm-w')){d0=dist(e.touches);done=false}},{passive:true});
root.addEventListener('touchmove',e=>{if(e.touches.length!==2||!d0||done)return;const r=dist(e.touches)/d0;if(r>1.25){mZoom(false);done=true}else if(r<.8){mZoom(true);done=true}},{passive:true});
root.addEventListener('touchend',()=>{d0=0},{passive:true})}
/* ===================== Finition du 12/12 : cartes détaillées, post en grand ===================== */
{
const ICAL=I.cal,IPIN=I.pin;
const whenS=p=>p.when==='now'?'Auj.':p.jour.replace(' déc.','');
rFriendCard=function(p){const free=p.tot-p.inn.length,am=amisOf(p);
 return `<article class="rfc" data-open="${p.id}"><div class="rfc-ph" style="${bg(sp(p.img))}">${cTags(p.sport)}</div>
 <div class="rfc-b"><div class="rfc-by"><i style="${bg(u(p.org.i))}"></i><span><b>${p.org.n}</b></span></div><p>${p.msg}</p>
 ${cMeta(p)}
 <div class="rfc-f"><span class="rfc-am">${am.length?wStack(am,3):''}<span><b>${fFree(p)}</b>${am.length?`<small>${am.length>1?am.length+' amis y vont':NAMES[am[0]].split(' ')[0]+' y va'}</small>`:''}</span></span><button class="rbtn sm" data-ask="${p.id}">${S.asked[p.id]?'Demande envoyée':'Rejoindre'}</button></div></div></article>`};
nCardN=rFriendCard;
nDuo=function(p){const free=p.tot-p.inn.length;
 return `<div class="nduo cz" data-open="${p.id}"><article class="ndq"><div class="ndq-h"><i style="${bg(u(p.org.i))}"></i><span><b>${p.org.n}</b></span></div>
 <p>${p.msg}</p>${cMeta(p)}
 <div class="ndq-f"><span class="ndq-n"><b>${free}</b><small>place${free>1?'s':''}<br>libre${free>1?'s':''}</small></span><button class="ngo s d" data-ask="${p.id}">${S.asked[p.id]?'Demande envoyée':'Rejoindre'}</button></div></article>
 <article class="ndi" style="${bg(sp(p.img))}">${cTags(p.sport)}<span class="ncap">${wStack(p.inn,3)}</span></article></div>`};
/* post en grand au toucher */
const pv=document.createElement('div');pv.className='pview';pv.setAttribute('aria-hidden','true');
pv.innerHTML='<div class="pv-bg"></div><div class="pv-c"><button class="pv-x" aria-label="Fermer"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="pv-ph"></div><div class="pv-b"><small></small><p></p><em></em></div></div>';
document.querySelector('.phone').appendChild(pv);
const pvClose=()=>{pv.classList.remove('on');pv.setAttribute('aria-hidden','true')};
pv.addEventListener('click',e=>{if(e.target.closest('.pv-x')||e.target.classList.contains('pv-bg'))pvClose()});
document.addEventListener('click',e=>{const a=e.target.closest('.rj:not(.ev),.pp:not(.add),.pfeed article');if(!a||e.target.closest('button,a'))return;
 const im=a.querySelector('.rj-ph')||a.querySelector(':scope>i'),t=a.querySelector('p'),f=a.querySelector('footer span'),sk=a.querySelector('footer>:last-child:not(span:first-child)');
 const row=a.closest('.rjr'),dt=row?row.querySelector('.rjd'):null;
 const ph=pv.querySelector('.pv-ph');ph.style.cssText=im?im.getAttribute('style')||'':'';ph.classList.toggle('none',!im);
 pv.querySelector('small').textContent=(f?f.textContent:'')+(dt?' · '+dt.textContent.replace(/(\d+)/,'$1 '):'');pv.querySelector('p').textContent=t?t.textContent:'';
 pv.querySelector('em').innerHTML=sk&&sk!==f?sk.innerHTML:'';pv.classList.add('on');pv.removeAttribute('aria-hidden')},true);
}

renderRoot();
/* ===== Messagerie, notifications, paramètres : la structure de la preprod (11/12), dans la DA retenue ===== */
const dBy=n=>D.find(d=>d.n.startsWith(n))||D[0];
const THREADS={
 u03:{n:'Peio E.',m:[[0,'On joue à 18h30 à Anglet, il nous manque un quatrième.'],[1,'Je suis chaude, j’arrive à 18h20.'],[0,'Terrain 2, on se retrouve à 18h20.']],h:'21:04'},
 u01:{n:'Ane B.',m:[[0,'Super session ce matin !']],h:'Dim.'},
 u16:{n:'Maïa D.',m:[[0,'RDV au parking côté golf.']],h:'Ven.'}};
const thKey=d=>d.i||d.id;
messages=function(){return `<section class="view msg hm" data-v="messages">${statusbar()}<div class="hmh"><h1>Messagerie</h1><button data-nav="notif" aria-label="Notifications">${I.bell}</button></div>
 <div class="hml">${Object.entries(THREADS).map(([k,t])=>`<button class="hmr" data-chat="${k}"><i style="${bg(u(k))}"></i><span><b>${t.n}</b><small>${t.m.length?t.m[t.m.length-1][1]:'Écris-lui'}</small></span><em>${t.h}</em></button>`).join('')}</div>
 <button class="hmfab" data-nav="newchat" aria-label="Nouvelle conversation">${plus}</button></section>`};
const sub=(key,title,body,cls='')=>`<section class="view hs off ${cls}" data-v="${key}">${statusbar()}<div class="hsh"><button class="hsbk" data-act="back" aria-label="Retour">${I.back}</button><b>${title}</b><span></span></div><div class="hsb">${body}</div></section>`;
function chatView(k){const club=CL.find(c=>c.id===k),t=THREADS[k]||(THREADS[k]={n:club?club.nom:NAMES[k],m:[],h:'À l’instant'});
 return `<section class="view hs chat off" data-v="chat-${k}">${statusbar()}<div class="hsh"><button class="hsbk" data-act="back" aria-label="Retour">${I.back}</button><b>${t.n}</b><span></span></div>
 <div class="hsb">${t.m.map(([me,x])=>`<p class="${me?'me':''}">${x}</p>`).join('')}</div>
 <form class="chf" data-k="${k}"><input aria-label="Ton message" placeholder="Ton message…" autocomplete="off"><button aria-label="Envoyer">${arw}</button></form></section>`}
function notifView(){const row=(img,who,txt,when,to)=>`<button class="hnr" ${to}><i style="${bg(img)}"></i><span><b>${who}</b> ${txt}</span><em>${when}</em></button>`;
 return sub('notif','Notifications',`<h3>7 derniers jours</h3>
 ${row(u('u08'),'Hugo M.','t’invite à un beach-volley','Auj.','data-open="p4"')}
 ${row(u('u03'),'Peio E.','t’a envoyé un message','21:04','data-chat="u03"')}
 ${row(u('u01'),'Ane B.','te suit','Dim.',`data-open="${dBy('Ane').id}"`)}
 <h3>30 derniers jours</h3>
 ${row(sp('yoga'),'Ville de Biarritz','a créé l’event « Yoga face à l’océan »','29 nov.','data-open="e1"')}
 ${row(u('u16'),'Maïa D.','a donné un Spark à ton activité','24 nov.','data-tab="social"')}`)}
const hrow=(l,to,sm='',cls='')=>`<button class="hpr ${cls}" ${to?`data-nav="${to}"`:''}><span><b>${l}</b>${sm?`<small>${sm}</small>`:''}</span>${arw}</button>`;
const hsw=(l,sm,on=true)=>`<div class="hpr hptg"><span><b>${l}</b>${sm?`<small>${sm}</small>`:''}</span><button class="edsw ${on?'on':''}" data-act="sw" aria-label="${l}"><i></i></button></div>`;
const PARAMS={
 param:['Paramètres',()=>hrow('Mon compte','ed:id')+hrow('Sécurité','')+hrow('Confidentialité','conf')+hrow('Notifications','pnotif')+hrow('Aide & Support','')+hrow('CGU & Mentions','')+hrow('Déconnexion','')+hrow('Supprimer le compte','','Action irréversible','danger')],
 conf:['Confidentialité',()=>`<h3>Visibilité</h3>${hsw('Page publique','')}<h3>Qui peut m’écrire ?</h3>${hsw('Mes abonnés','')}${hsw('Mes suivis','')}${hrow('Comptes bloqués','')}<h3>Disponible</h3>${hsw('Dispo','Visible dans Explore')}<h3>Données affichées</h3>${hsw('Afficher mon âge','')}${hsw('Afficher ma ville','')}${hsw('Afficher mon pays','')}${hsw('Afficher mes suivis','')}`],
 pnotif:['Notifications',()=>`<h3>Push</h3>${hsw('Interactions avec moi','Abonnés, Sparks, messages')}${hsw('Activité des personnes suivies','Publications et événements')}${hsw('Mes événements','Inscriptions et changements')}<h3>Emails</h3><div class="hseg">${['Jamais','Quotidien','Hebdomadaire'].map((x,i)=>`<button class="${i===2?'on':''}" data-seg="1">${x}</button>`).join('')}</div>`]};
const _detH=detail;
detail=function(id){id=String(id);
 if(id==='notif')return notifView();
 if(id.startsWith('chat:'))return chatView(id.slice(5));
 if(id==='newchat')return sub('newchat','Nouveau message',D.map(d=>`<button class="hnr" data-chat="${thKey(d)}"><i style="${bg(u(d.i))}"></i><span><b>${d.n}</b></span></button>`).join(''));
 if(id==='ed:param')id='param';
 if(PARAMS[id])return sub(id,PARAMS[id][0],PARAMS[id][1](),'hp');
 return _detH(id)};
window.addEventListener('click',e=>{if(!root.contains(e.target))return;const stop=()=>{e.stopPropagation();e.preventDefault()};
 const t=e.target.closest('button,[data-open]');if(!t)return;const d=t.dataset;
 if(d.nfol){stop();const on=t.classList.toggle('isf');t.firstChild.textContent=on?'Suivi·e ':'Suivre '}
 else if(t.classList.contains('nlink')&&/Itinéraire/.test(t.textContent)){stop();push('rmap')}
 else if(d.chat){stop();push('chat:'+d.chat)}
 else if(d.nav){stop();push(d.nav)}
 else if(d.seg){stop();t.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===t))}
 else if(d.contact){stop();const x=byId(d.contact);push('chat:'+(x.i||x.id))}
 else if(t.getAttribute('aria-label')==='Notifications'&&!t.classList.contains('edsw')){stop();push('notif')}
 else if(d.act==='lieuxmap'){stop();push('rmap')}
 else if(t.classList.contains('more')){stop();push('ed:suivis')}
 else if(t.classList.contains('edph')){stop();push('ed:gal')}
 else if(t.classList.contains('edi')&&d.act===undefined&&t.getAttribute('aria-label')==='Retirer'){stop();t.closest('.edr').remove()}
 else if(t.classList.contains('edadd')&&/club/i.test(t.textContent)){stop();openSearch();root.querySelector('#views').lastElementChild.querySelector('[data-rst="club"]')?.click()}
 else if(t.textContent.trim()==='Voir tout'&&/Events/.test(t.parentNode.textContent)){stop();openSearch();root.querySelector('#views').lastElementChild.querySelector('[data-rst="event"]')?.click()}
},true);
root.addEventListener('submit',e=>{e.preventDefault();const f=e.target.closest('.chf');if(!f)return;const i=f.querySelector('input'),v=i.value.trim();if(!v)return;
 const t=THREADS[f.dataset.k];t.m.push([1,v]);t.h='À l’instant';const p=document.createElement('p');p.className='me';p.textContent=v;f.previousElementSibling.appendChild(p);p.scrollIntoView({block:'end'});i.value=''});

/* ===== Repasse du 12/12 : les mécanismes qui manquaient (style, matos, palmarès, galerie, paramètres) ===== */
const PROP={car:{surfing:['Position','Vague préférée','Mon rituel','Mon spot'],padel:['Côté préféré','Coup fort','Poste','Mon rituel'],running:['Distance préférée','Allure','Terrain','Mon rituel'],yoga:['Style','Posture préférée','Mon rituel'],'':['Mon point fort','Mon poste','Mon rituel']},
 eq:{surfing:['Planche','Combinaison','Leash','Ailerons'],padel:['Raquette','Chaussures','Sac','Balles'],running:['Chaussures','Montre','Sac'],yoga:['Tapis','Brique','Sangle'],'':['Chaussures','Sac','Tenue']}};
const RANGS=['1er','2e','3e','Top 4','Finaliste','Participation'];
const mz=k=>SPX.me.find(s=>s.k===k);
const esc=v=>String(v||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const _ev=edView;
edView=function(key){const [kind,k,o]=key.split(':');
 let h=_ev(kind==='pal'?'car:'+k:key);
 if(kind==='car'){let i=0,j=0;h=h.replace(/<button class="edi" aria-label="Modifier">/g,()=>`<button class="edi" data-form="car:${k}:${i++}" aria-label="Modifier">`).replace('<button class="edadd">',`<button class="edadd" data-form="car:${k}">`)}
 if(kind==='eq'){let i=0;h=h.replace(/<button class="edi" aria-label="Retirer">/g,()=>`<button class="edi" data-form="del:eq:${k}:${i++}" aria-label="Retirer cet équipement">`).replace('<button class="edadd">',`<button class="edadd" data-form="eq:${k}">`)}
 if(kind==='pal'){const z=mz(k)||{},l=z.pal||[];
  const b=l.map(([r,n,d],i)=>`<div class="edr"><em class="edrg">${r}</em><span class="tx"><b>${esc(n)}</b><small>${esc(d)}</small></span><button class="edi" data-form="del:pal:${k}:${i}" aria-label="Retirer ce résultat">${IX}</button></div>`).join('')+`<button class="edadd" data-form="pal:${k}">${plus}Ajouter un résultat</button>${l.length?'':'<p class="edn">Un tournoi, une course, une place : note ce dont tu es fier.</p>'}`;
  h=h.replace(/<b>[^<]*<\/b>(<button class="edok"|<span><\/span>)/,`<b>Palmarès · ${SPN[k]||''}</b>$1`).replace(/<div class="edb">[\s\S]*<\/div><\/section>$/,`<div class="edb">${b}</div></section>`)}
 if(kind==='gal')h=h.replace('<button class="add">','<button class="add" data-form="gal">').replace('<button class="edadd o">','<button class="edadd o" data-form="galdel">');
 return h};
/* re-dessine toutes les pages ouvertes après un changement, sans perdre la position */
function redraw(){const v=$('#views'),els=[...v.children];S.stack.forEach((id,i)=>{const el=els[i+1];if(!el||!/^(ed:(car|eq|pal|gal)|sp:me)/.test(id))return;const y=el.scrollTop;const d=document.createElement('div');d.innerHTML=detail(id);const nx=d.firstElementChild;nx.className=el.className;el.replaceWith(nx);nx.scrollTop=y})}
function sheetF(title,body,onSave,ok='Enregistrer'){closeF();root.insertAdjacentHTML('beforeend',`<div class="rscrim" data-fclose="1"></div><div class="rsheet fz" role="dialog" aria-label="${title}"><i class="rgrab"></i><header><div><h2>${title}</h2></div><button data-fclose="1" aria-label="Fermer">${IX}</button></header><div class="fzb">${body}</div><button class="fzok">${ok}</button></div>`);
 const sh=root.querySelector('.rsheet'),sc=root.querySelector('.rscrim');requestAnimationFrame(()=>requestAnimationFrame(()=>{sh.classList.add('on');sc.classList.add('on')}));
 sh.querySelector('.fzok').addEventListener('click',e=>{e.stopPropagation();if(onSave(sh)!==false)closeF()});
 sh.querySelectorAll('.fzc').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}))}
const fzChips=(n,opts,on)=>`<div class="fzc" data-n="${n}">${opts.map(o=>`<button type="button" class="${o===on?'on':''}">${o}</button>`).join('')}</div>`;
const fzIn=(n,l,val,ph)=>`<label class="edf"><small>${l}</small><input name="${n}" value="${esc(val)}" placeholder="${ph}" autocomplete="off"></label>`;
const got=(sh,n)=>{const c=sh.querySelector(`.fzc[data-n="${n}"] .on`);if(c)return c.dataset.v||c.textContent;const i=sh.querySelector(`[name="${n}"]`);return i?i.value.trim():''};
function formFor(spec){const [kind,a,b,c]=spec.split(':');
 if(kind==='car'){const z=mz(a);if(!z)return;z.car=z.car||[];const cur=b!==undefined?z.car[+b]:null;const opts=[...new Set([...(cur?[cur[0]]:[]),...(PROP.car[a]||PROP.car[''])])];
  sheetF(cur?'Modifier':'Mon style',fzChips('l',opts,cur?cur[0]:opts[0])+fzIn('v','Avec tes mots',cur?cur[1]:'','Écris ce qui te caractérise'),sh=>{const v=got(sh,'v');if(!v){toast('Écris quelques mots');return false}const row=[got(sh,'l'),v];if(cur)z.car[+b]=row;else z.car.push(row);redraw();toast('Enregistré')})}
 else if(kind==='eq'){const z=mz(a);if(!z)return;z.eq=z.eq||[];const opts=PROP.eq[a]||PROP.eq[''];
  sheetF('Mon matos',fzChips('l',opts,opts[0])+fzIn('v','Marque et modèle','','Ce que tu utilises')+fzIn('y','Depuis','','Année')+`<div class="edf"><small>Photo en action</small><div class="fzc ph" data-n="p">${CPG.slice(0,6).map(s=>`<button type="button" data-v="${s}" style="${bg(gi(s))}" aria-label="Choisir cette photo"></button>`).join('')}</div></div>`,sh=>{const v=got(sh,'v');if(!v){toast('Ajoute la marque ou le modèle');return false}const p=got(sh,'p');z.eq.push([got(sh,'l'),v,p&&!p.startsWith('img/')?p:'',0,0,got(sh,'y')]);redraw();toast('Ajouté à ta fiche')},'Ajouter')}
 else if(kind==='pal'){const z=mz(a);if(!z)return;z.pal=z.pal||[];
  sheetF('Mon palmarès',fzChips('r',RANGS,RANGS[0])+fzIn('n','Compétition','','Tournoi, course, rencontre')+fzIn('d','Lieu et date','','Anglet, oct. 2025'),sh=>{const n=got(sh,'n');if(!n){toast('Nomme la compétition');return false}z.pal.push([got(sh,'r'),n,got(sh,'d')]);redraw();toast('Ajouté à ton palmarès')},'Ajouter')}
 else if(kind==='del'){const z=mz(b);if(!z||!z[a])return;z[a].splice(+c,1);redraw();toast('Retiré')}
 else if(kind==='gal'){const have=new Set(GALS.me);const more=CPG.filter(s=>!have.has(s));
  sheetF('Ajouter une photo',`<div class="fzc ph" data-n="p">${more.map(s=>`<button type="button" data-v="${s}" style="${bg(gi(s))}" aria-label="Choisir cette photo"></button>`).join('')}</div>`,sh=>{const p=got(sh,'p');if(!p){toast('Choisis une photo');return false}GALS.me.unshift(p);redraw();toast('Photo ajoutée')},'Ajouter')}
 else if(kind==='galdel'){const all=[...root.querySelectorAll('#views>*:last-child .edgal .ph')],ix=all.map((e,i)=>e.classList.contains('on')?i:-1).filter(i=>i>=0);if(!ix.length){toast('Touche d’abord une photo');return}ix.reverse().forEach(i=>GALS.me.splice(i,1));redraw();toast(ix.length>1?'Photos retirées':'Photo retirée')}
 else if(kind==='out')sheetF('Te déconnecter ?','<p class="fzp">Tu retrouveras ton profil en te reconnectant.</p>',()=>toast('Tu es déconnecté'),'Me déconnecter');
 else if(kind==='drop')sheetF('Supprimer ton compte ?','<p class="fzp">Ton profil, tes activités et ta XP Card seront effacés. Cette action est irréversible.</p>',()=>toast('Demande de suppression envoyée'),'Supprimer mon compte');
 else if(kind==='msg')sheetF('Signaler un problème',`<label class="edf"><small>Que se passe-t-il ?</small><textarea name="t" rows="4" placeholder="Décris-nous le problème"></textarea></label>`,sh=>{if(!got(sh,'t')){toast('Écris ton message');return false}toast('Message envoyé')},'Envoyer')
 else if(kind==='say')toast(a)}
window.addEventListener('click',e=>{const t=e.target.closest('[data-form]');if(!t||!root.contains(t))return;e.stopPropagation();e.preventDefault();formFor(t.dataset.form)},true);
const srow=(l,form,sm='',cls='')=>`<button class="hpr ${cls}" data-form="${form}"><span><b>${l}</b>${sm?`<small>${sm}</small>`:''}</span>${arw}</button>`;
PARAMS.param[1]=()=>hrow('Mon compte','ed:id')+hrow('Sécurité','secu')+hrow('Confidentialité','conf')+hrow('Notifications','pnotif')+hrow('Aide & Support','aide')+hrow('CGU & Mentions','cgu')+srow('Déconnexion','out')+srow('Supprimer le compte','drop','Action irréversible','danger');
PARAMS.secu=['Sécurité',()=>srow('Mot de passe','say:Un lien part à ton adresse e-mail','Le changer par e-mail')+hrow('Adresse e-mail','ed:id')];
PARAMS.aide=['Aide & Support',()=>srow('Nous écrire','say:contact@my-xp.fr','contact@my-xp.fr')+srow('Signaler un problème','msg')];
PARAMS.cgu=['CGU & Mentions',()=>['Conditions générales d’utilisation','Politique de confidentialité','Mentions légales'].map(l=>srow(l,'say:La page s’ouvre sur my-xp.fr')).join('')];

/* ===== Haut de page : clair dès que la feuille blanche passe dessous ===== */
{const LIGHT='.pfb>.fact,.pfb>.fsec,.nf h2,.fbody,.rcity-b,.rsoc-body';
 const lite=v=>{if(!v.classList||!v.classList.contains('view'))return;let on=v.matches('.ed,.hm,.hs');if(!on){const s=v.querySelector(LIGHT);if(s){const a=v.getBoundingClientRect(),k=a.height/v.offsetHeight||1;on=(s.getBoundingClientRect().top-a.top)/k<104}}v.classList.toggle('lite',on)};
 const all=()=>root.querySelectorAll('.view').forEach(lite);
 document.addEventListener('scroll',e=>lite(e.target),true);
 new MutationObserver(all).observe(root,{childList:true,subtree:true});
 document.addEventListener('click',()=>setTimeout(all,450),true);all()}
{const hm=location.hash.match(/open=([a-z0-9:-]+)/);if(hm&&['profil','social','home'].includes(hm[1])){S.tab=hm[1];renderRoot()}else if(hm&&/^(sp|ed|ls):/.test(hm[1])){S.tab='profil';renderRoot();push(hm[1])}else if(hm&&byId(hm[1]))push(hm[1])}
})();

document.addEventListener('scroll',e=>{const c=e.target;if(!c.classList||!c.classList.contains('p2cs'))return;const n=Math.round(c.scrollLeft/c.clientWidth);c.parentNode.querySelectorAll('.p2bar i').forEach((b,i)=>b.classList.toggle('on',i===n))},true);
{const tb=document.querySelector('.phone .tb');if(tb)tb.insertAdjacentHTML('beforebegin','<div class="tbveil" aria-hidden="true"></div>')}

/* feuille crème du profil : démarre au premier titre de section */
{const place=()=>document.querySelectorAll('.view.fme .pfb').forEach(b=>{const f=b.querySelector('.fact')||b.querySelector('.fsec');if(f)b.style.setProperty('--sh',Math.max(0,f.offsetTop-6)+'px')});
document.addEventListener('click',()=>setTimeout(place,80),true);window.addEventListener('load',()=>setTimeout(place,300));setTimeout(place,500)}

/* classe .scd sur une vue défilée (barre du haut pleine) */
document.addEventListener('scroll',e=>{const v=e.target;if(v&&v.classList&&v.classList.contains('view'))v.classList.toggle('scd',v.scrollTop>90)},true);
