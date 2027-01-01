export function play(g,menu){
const names=['Raincoat','Jumper','Boots','Sandals','Umbrella','Sun hat'];
g.html(`<style>
.rainWrap{position:absolute;inset:0;display:grid;place-items:center;background:#183638;container-type:size}
.rainRoom{width:min(100cqw,177.68cqh);aspect-ratio:1672/941;position:relative;overflow:hidden;background:center/cover url(room.webp);container-type:inline-size}
.rainRoom button{position:absolute;border:0;box-shadow:none;padding:0;cursor:pointer;border-radius:1cqw;background:transparent;color:#132844;font:bold 2cqw system-ui;touch-action:manipulation}
.rainRoom button:focus-visible,.rainRoom [aria-pressed=true]{outline:.48cqw solid #32ffdb;outline-offset:-.48cqw;box-shadow:inset 0 0 1.5cqw #007870}
.rainRoom .pill{top:3%;background:#fff1d6;box-shadow:0 .3cqw .3cqw #23150470;padding:.55cqw 1.3cqw}
.rainRoom img{position:absolute;pointer-events:none;max-width:none}
</style><div class="rainWrap"><div class="rainRoom">
<div style="position:absolute;left:34%;top:90%;width:17%;height:4%;border-radius:50%;background:#31190688;filter:blur(.55cqw)"></div>
<div class="bodyFit" style="position:absolute;left:31.5%;top:15%;width:22%;aspect-ratio:1/2;pointer-events:none">
<img class="kid" src="mia-fit0.webp" alt="Mia" style="width:100%;top:0;left:-11.13%">
</div>
<div hidden class="boots" style="position:absolute;left:36.82%;width:11.36%;top:74.55%;height:17.8%;pointer-events:none;filter:drop-shadow(0 .18cqw .13cqw #28170870)">
<img src="item0.webp" alt="" style="width:95.5%;height:100%;left:0;clip-path:polygon(0 0,14% 0,14% 4%,18% 6%,25% 7%,34% 7.4%,43% 6.6%,48% 4%,48% 0,50% 0,50% 100%,0 100%)">
<img src="item0.webp" alt="" style="width:95.5%;height:100%;right:0;clip-path:polygon(50% 0,52% 0,52% 4%,57% 6.6%,66% 7.4%,75% 7%,82% 6%,86% 4%,86% 0,100% 0,100% 100%,50% 100%)">
</div>
<img hidden class="shoes" src="sandals-fit.webp" alt="" style="left:35.58%;width:13.75%;top:80.97%">
<img hidden class="sunhat" src="hat-fit.webp" alt="" style="left:28.41%;width:23.203125%;top:14.47%">
<img hidden class="umbrella" src="umbrella-fit.webp" alt="" style="left:21.25%;width:22.5%;top:27.3%;transform-origin:73% 81%;transform:rotate(-11deg)">
<button class="pill more" style="left:2%">‹ Mia & Leo</button>
<button class="pill listen" style="left:66%;transform:translateX(-100%);white-space:nowrap" aria-live="polite">▶ It’s rainy!</button>
${names.map((n,i)=>'<button aria-label="'+n+'" class="wear" aria-pressed="false" style="width:13%;height:23%;left:'+(68+i%2*13.5)+'%;top:'+(10+Math.floor(i/2)*23.8)+'%"></button>').join('')}
<button class="verify" aria-label="Check" style="inset:83% 6% 5% 69%"></button>
</div></div>`);
const q=s=>g.$('.rainRoom .'+s),buttons=g.$$('.rainRoom .wear'),pick=[-1,-1,-1],msg=q('listen');
let done=false;
q('more').onclick=menu;
msg.onclick=()=>g.say(msg.textContent.replace('▶ ',''));
function paint(){
buttons.forEach((b,i)=>b.setAttribute('aria-pressed',pick.includes(i)));
const [top,feet,extra]=pick;

// Each outfit has a different horizontal offset in its 512px sprite.
const kid=q('kid'),src='mia-fit'+(top+1)+'.webp';
kid.onload=()=>{if(kid.naturalWidth && kid.currentSrc.endsWith('/'+src))kid.style.left=(256-[313,293,274][top+1])*100/512+'%'};
kid.src=src;
// Crop the original figure at the neck, wrist and cuffs only when replaced.
const head=extra===5?[[0,319],[158,319],[172,285],[182,244],[330,244],[343,278],[512,278]]:[[0,0],[512,0]];
const bottom=feet===2?804:feet===3?875:1024;
const arm=extra===4?[[0,648],[167,648],[167,588],[0,588]]:[];
const points=[...head,[512,bottom],[0,bottom],...arm];
q('bodyFit').style.clipPath='polygon('+points.map(([x,y])=>x/5.12+'% '+y/10.24+'%').join(',')+')';
q('boots').hidden=feet!==2;
q('shoes').hidden=feet!==3;
q('sunhat').hidden=extra!==5;
q('umbrella').hidden=extra!==4;
}
buttons.forEach((b,i)=>b.onclick=()=>{
if(done)return;
const slot=i>>1;
pick[slot]=pick[slot]===i?-1:i;
msg.textContent='▶ It’s rainy!';
paint();g.say(names[i]);
});
q('verify').onclick=()=>{
if(done){play(g,menu);return}
done=pick.every((x,i)=>x===2*i);
const feedback=done?'Well done!':pick.includes(-1)?'Pick three!':'Try again!';
msg.textContent=feedback;g.say(feedback);
if(done){const b=q('verify');b.textContent='Play again';b.style.background='#007875';b.style.color='white';b.setAttribute('aria-label','Play again')}
};
}
