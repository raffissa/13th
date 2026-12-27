const $=id=>document.getElementById(id);

/* ---------- 10 original illustrations ---------- */
const heart=(x,y,s,c,o=1)=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}" d="M0 12C-18-2-14-18-4-15Q0-13 0-8Q0-13 4-15C14-18 18-2 0 12Z"/>`;
const dot=(x,y,r,c,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const stars=n=>many(n,i=>dot((i*137)%400,(i*89)%320,1+i%3*.7,'#fff',.5+i%2*.4));
const rose=(x,y,s,c='#e8667a')=>`<g transform="translate(${x} ${y}) scale(${s})">${dot(0,0,30,c)}<path fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" d="M-3 2c-4-9 12-10 10 1s-22 12-22-4 22-22 33-7 2 34-19 32"/></g>`;
const bloom=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">${many(5,i=>`<ellipse rx="11" ry="20" cy="-18" fill="${c}" transform="rotate(${i*72})"/>`)}${dot(0,0,9,'#ffe08a')}</g>`;
const couple=(x,y,s,c='#5a2a46')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="-26" cy="-78" r="22"/><path d="M-62 30Q-60-52-26-55Q4-52 4 30Z"/><circle cx="20" cy="-68" r="20"/><path d="M-8 30Q-6-46 21-47Q52-44 56 30Z"/></g>`;
const teddy=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">${dot(-38,-92,18,c)}${dot(38,-92,18,c)}${dot(0,20,62,c)}${dot(0,-58,48,c)}${dot(-50,5,22,c)}${dot(50,5,22,c)}${dot(-35,70,28,c)}${dot(35,70,28,c)}${dot(0,-42,22,'#fbe3cc')}${dot(-17,-66,5,'#3b2222')}${dot(17,-66,5,'#3b2222')}${dot(0,-50,7,'#3b2222')}${heart(0,20,1.8,'#e8667a')}${dot(-35,72,13,'#fbe3cc')}${dot(35,72,13,'#fbe3cc')}</g>`;
const fly=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(-15)" fill="${c}"><ellipse cx="-17" cy="-10" rx="18" ry="14"/><ellipse cx="17" cy="-10" rx="18" ry="14"/><ellipse cx="-12" cy="12" rx="12" ry="10"/><ellipse cx="12" cy="12" rx="12" ry="10"/><rect x="-2.5" y="-20" width="5" height="42" rx="2" fill="#6b3450"/></g>`;
const sea=c=>`<rect y="330" width="400" height="170" fill="${c}"/>${many(9,i=>`<rect x="${200-90+i*8}" y="${340+i*17}" width="${180-i*16}" height="4" rx="2" fill="#fff" opacity=".45"/>`)}`;

const art=[
 ['#8a5a9e','#ffb08a',()=>dot(200,300,85,'#fff0b8')+sea('#b8648a')+couple(200,440,1.25)+'<rect y="475" width="400" height="30" fill="#5a2a46"/>'],
 ['#fff6ee','#ffd6e0',()=>`<path stroke="#6f9a6a" stroke-width="6" d="M200 450L110 210M200 450L200 160M200 450L290 215M200 450L150 170M200 450L255 165"/><path fill="#f7b9c8" d="M115 300L285 300L215 470H185Z"/>`+rose(110,215,1.5)+rose(290,215,1.5,'#f48ba0')+rose(148,160,1.4,'#f7a8b8')+rose(255,162,1.4)+rose(200,120,1.6,'#d94f68')+rose(200,230,1.7,'#f48ba0')+heart(200,350,2,'#e8667a')],
 ['#ffe3d6','#f8b4c4',()=>`${dot(200,250,150,'#fff',.35)}<path fill="none" stroke="#e9ad8f" stroke-width="54" stroke-linecap="round" d="M-20 360Q90 300 190 260"/><path fill="none" stroke="#c98468" stroke-width="54" stroke-linecap="round" d="M420 360Q310 300 215 265"/><path fill="none" stroke="#e9ad8f" stroke-width="17" stroke-linecap="round" d="M180 245q45-20 65 12M175 270q45-8 62 22"/>`+heart(202,150,3.5,'#e8667a')],
 ['#fff0f4','#ffc2cf',()=>many(30,i=>{const t=i/30*2*Math.PI;return bloom(200+9.5*16*Math.sin(t)**3,240-9.5*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)),.85,['#e8667a','#ff9fb6','#fff'][i%3])})+heart(200,240,4,'#e8667a',.8)],
 ['#1d1b4b','#8b5c93',()=>stars(110)+`<path stroke="#fff" stroke-width="3" stroke-linecap="round" d="M70 70l85 40"/><path fill="#2c1d45" d="M0 500V390Q100 340 210 400T400 370V500Z"/>`+couple(200,385,.8,'#130c28')+heart(203,240,1.6,'#ff9fb6')],
 ['#ffe6ee','#ffd1bd',()=>`<ellipse cx="200" cy="430" rx="190" ry="34" fill="#e8899b" opacity=".35"/>`+teddy(128,320,1.1,'#b9825b')+teddy(278,335,1,'#e6b98f')+heart(204,130,3.5,'#e8667a')+heart(110,110,1.4,'#ff9fb6')+heart(310,150,1.8,'#fff')],
 ['#232a5c','#c58fb4',()=>stars(60)+dot(245,170,105,'#fff6d8',.18)+dot(245,170,78,'#fff6d8')+dot(220,145,13,'#eadfb8')+dot(268,195,19,'#eadfb8')+sea('#3d376b')+many(4,i=>`<ellipse cx="${60+i*110}" cy="${270+i%2*25}" rx="85" ry="18" fill="#e9c3da" opacity=".4"/>`)],
 ['#ff8f9c','#ffe0a8',()=>dot(200,285,70,'#fff5c9')+`<path fill="#c96b86" d="M0 360Q120 270 240 350T400 320V500H0Z"/><path fill="#7d3b60" d="M0 500V420Q200 340 400 420V500Z"/><rect x="120" y="398" width="160" height="12" rx="5" fill="#4a1f38"/><path stroke="#4a1f38" stroke-width="9" d="M135 405v45M265 405v45"/>`+couple(200,370,1,'#4a1f38')],
 ['#dff0ff','#ffd6e0',()=>many(16,i=>`<path stroke="#7fae78" stroke-width="4" d="M${i*27} 500V${350+i*47%90}"/>`+bloom(i*27,350+i*47%90,.9+i%3*.2,['#ff9fb6','#f48ba0','#fff'][i%3]))+fly(120,160,1.5,'#f48ba0')+fly(285,220,1.1,'#c79be0')+fly(230,90,.8,'#ffb37a')],
 ['#7a3b6e','#ffb3c1',()=>stars(70)+dot(200,230,170,'#fff',.1)+heart(200,235,11,'#ff8ea6',.35)+heart(200,235,8,'#e8667a')+heart(200,225,4,'#ffd6e0')+many(12,i=>heart(200+165*Math.cos(i*.524),235+185*Math.sin(i*.524),1+i%3*.3,i%2?'#fff':'#ff9fb6'))]
];
const drawn=art.map(([a,b,f])=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="800" height="1000"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="500" fill="url(#g)"/>${f()}</svg>`));

/* ---------- gallery ---------- */
const slides=[...drawn],imgs=$('view').children;
let cur=0,top_=0;
function show(n){cur=(n+10)%10;top_^=1;imgs[top_].src=slides[cur];imgs[top_].classList.add('on');imgs[top_^1].classList.remove('on');$('count').textContent=`${cur+1}/10`}
imgs[0].src=slides[0];
/* use the pictures listed in index.html; keep the illustration if a file is missing */
document.querySelectorAll('#myImages img').forEach((el,i)=>{
  const t=new Image();
  t.onload=()=>{slides[i]=t.src;if(i===cur)imgs[top_].src=t.src};
  t.src=el.dataset.src;
});
$('prev').onclick=()=>show(cur-1);
$('next').onclick=()=>show(cur+1);
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
let sx=0,swiped=false;
$('view').addEventListener('pointerdown',e=>{sx=e.clientX;swiped=false});
$('view').addEventListener('pointerup',e=>{const d=e.clientX-sx;if(Math.abs(d)>50){swiped=true;show(cur+(d<0?1:-1))}});
$('view').addEventListener('dragstart',e=>e.preventDefault());

/* ---------- floating stickers and click hearts ---------- */
const icons=['','❤️','🤍','🌹','🦋','⭐','✨','🎀','💗'],rnd=(a,b)=>a+Math.random()*(b-a);
function add(cls,ch,css){const s=document.createElement('span');s.className=cls;s.textContent=ch;s.style.cssText=css;document.body.append(s);return s}
for(let i=0,n=innerWidth<600?18:32;i<n;i++){
  const s=add('float',icons[i%9],'');
  const move=()=>{s.style.left=rnd(0,95)+'vw';s.style.fontSize=rnd(14,34)+'px'};
  move();const d=rnd(9,20);s.style.animationDuration=d+'s';s.style.animationDelay=-rnd(0,d)+'s';
  s.addEventListener('animationiteration',move);
}
$('view').addEventListener('click',e=>{if(swiped)return;for(let i=0;i<7;i++){const s=add('pop',['💗','🩷','❤️','✨'][i%4],`left:${e.clientX}px;top:${e.clientY}px;font-size:${rnd(16,32)}px;--x:${rnd(-90,90)}px;animation-delay:${i*40}ms`);setTimeout(()=>s.remove(),1600)}});

/* ---------- music ---------- */

/* ---------- music ---------- */
const audio = $('audio');
let songURL;

function setSong(file) {
    if (songURL) URL.revokeObjectURL(songURL);
    songURL = URL.createObjectURL(file);
    audio.src = songURL;
}

audio.volume = 0.7;

// Attempt autoplay when the website opens
window.addEventListener('load', () => {
    audio.play().catch(() => {
        console.log('Autoplay blocked. Waiting for user interaction.');
    });
});

// Start music after the first interaction if autoplay is blocked
document.addEventListener('click', function startMusic() {
    if (audio.paused) {
        audio.play().catch(() => {});
    }
}, { once: true });

// Music button: play and pause
$('music').onclick = () => {
    if (!audio.paused) {
        audio.pause();
    } else {
        audio.play().catch(() => $('songIn').click());
    }
};

audio.onplay = () => $('music').classList.add('on');
audio.onpause = () => $('music').classList.remove('on');

audio.ontimeupdate = () => {
    if (audio.duration) {
        $('seek').value = audio.currentTime / audio.duration * 100;
    }
};

$('seek').oninput = e => {
    if (audio.duration) {
        audio.currentTime = e.target.value / 100 * audio.duration;
    }
};

$('vol').oninput = e => audio.volume = e.target.value;

// Choose another song
$('songIn').onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    setSong(f);
    audio.play().catch(() => {});
};

/* if the song file is missing, open the file picker instead */
$('music').onclick=()=>{if(!audio.paused)return audio.pause();audio.play().catch(()=>$('songIn').click())};
audio.onplay=()=>$('music').classList.add('on');
audio.onpause=()=>$('music').classList.remove('on');
audio.ontimeupdate=()=>{if(audio.duration)$('seek').value=audio.currentTime/audio.duration*100};
$('seek').oninput=e=>{if(audio.duration)audio.currentTime=e.target.value/100*audio.duration};
$('vol').oninput=e=>audio.volume=e.target.value;

/* ---------- settings ---------- */
$('gear').onclick=()=>$('panel').classList.toggle('open');
$('pickSong').onclick=()=>$('songIn').click();
$('pickPics').onclick=()=>$('picsIn').click();
$('songIn').onchange=e=>{const f=e.target.files[0];if(!f)return;setSong(f);audio.play().catch(()=>{})};
/* several files fill from page 1; one file replaces the page on screen */
$('picsIn').onchange=e=>{const files=[...e.target.files].sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true})).slice(0,10);if(!files.length)return;
  const start=files.length===1?cur:0;
  files.forEach((f,k)=>{const i=start+k;slides[i]=URL.createObjectURL(f)});
  show(start);e.target.value=''};
$('reset').onclick=()=>location.reload();