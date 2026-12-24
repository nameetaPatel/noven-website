// Hand-drawn walking characters, drawn frame by frame on <canvas> (no image files).
// STYLE 'mix'   = swaps between pencil, clean line and full colour while walking
// STYLE 'clean' = clean line only
// HOLD          = how many drawings each look stays on screen (12 drawings = 1 second)
// startWalkers(box, ['cat','man','wom']) draws into `box` and returns a stop() function.
export function startWalkers(box, only = ['cat', 'man', 'wom']) {
const RED='#C11220',INK='#0A0A0A',GREY='#373735',PAPER='#FFF6F2',TAU=Math.PI*2,FPS=12,CYCLE=1.17;
const rn=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const ns=(x,s)=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return (rn(i+s*57)*(1-u)+rn(i+1+s*57)*u)*2-1};
const mix=(a,b,t)=>a+(b-a)*t,ez=t=>t*t*(3-2*t),rad=d=>d*Math.PI/180;
/* textures: watercolour red, chalky black, dry-brush black */
const tex=(base,fn)=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,256,256);fn(g);return c};
const wrap=(x,y,r,f)=>{for(const a of [-256,0,256])for(const b of [-256,0,256])if(x+a>-r&&x+a<256+r&&y+b>-r&&y+b<256+r)f(x+a,y+b)};
const Tred=tex(RED,g=>{for(let i=0;i<46;i++){const r=18+rn(i)*46;wrap(rn(i+90)*256,rn(i+190)*256,r,(x,y)=>{const q=g.createRadialGradient(x,y,r*.2,x,y,r),c=i%3?'240,74,66':'132,6,18';q.addColorStop(0,`rgba(${c},.3)`);q.addColorStop(.8,`rgba(${c},.2)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)})}
for(let i=0;i<2600;i++){g.fillStyle=`rgba(255,226,218,${rn(i+.3)*.34})`;g.fillRect(rn(i+.1)*256,rn(i+.2)*256,1.5,1.5)}});
const Tblk=tex(INK,g=>{for(let y=0;y<256;y+=4)for(let x=0;x<256;x+=4){const k=rn(x*3.1+y*7.7);if(k>.34){g.fillStyle=`rgba(255,240,235,${k*.42})`;g.fillRect(x+rn(k*99)*2,y+rn(k*55)*2,k>.8?2.6:1.5,1.3)}}});
const Tgry=tex(GREY,g=>{for(let y=0;y<256;y+=4)for(let x=0;x<256;x+=4){const k=rn(x*2.3+y*5.9);if(k>.4){g.fillStyle=k>.7?`rgba(255,240,235,${k*.32})`:'rgba(0,0,0,.4)';g.fillRect(x+rn(k*99)*2,y+rn(k*55)*2,1.8,1.4)}}});
const wash=(base,d,l)=>tex(base,g=>{for(let i=0;i<30;i++){const r=20+rn(i+3)*40;wrap(rn(i+31)*256,rn(i+77)*256,r,(x,y)=>{const q=g.createRadialGradient(x,y,r*.1,x,y,r),c=i%2?d:l;q.addColorStop(0,`rgba(${c},.28)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)})}for(let i=0;i<900;i++){g.fillStyle=`rgba(${i%2?d:l},.35)`;g.fillRect(rn(i+.5)*256,rn(i+.6)*256,1.4,1.4)}});
const Tskn=wash('#D58E5F','176,92,52','240,178,132'),Thr=wash('#4A2417','24,8,4','122,66,38');
const Tdry=tex(INK,g=>{g.lineCap='round';for(let i=0;i<60;i++){g.strokeStyle=`rgba(255,240,235,${.25+rn(i)*.4})`;g.lineWidth=.6+rn(i+7)*1.4;const x=rn(i+20)*256,y=rn(i+40)*256;g.beginPath();g.moveTo(x,y);g.lineTo(x+20+rn(i+60)*30,y-8+rn(i+80)*8);g.stroke()}});
/* THREE LOOKS that keep swapping while they walk: 0 = pencil sketch, 1 = clean line and flat colour, 2 = full colour.
   HOLD = how many drawings each look stays on screen (12 drawings = 1 second). */
/* STYLE: 'clean' = clean line and flat colour only.  'mix' = keep swapping all three looks. */
const STYLE='mix';
const HOLD=7,BG='#FBE6E3',LOOK={red:['red',RED,'red'],gry:['gry',GREY,'gry'],blk:['blk',INK,'blk'],skin:[BG,BG,'skn'],hair:['~'+INK,INK,'hr'],cloth:[BG,'#FFFCFA','#FFFDFB'],flare:['~'+RED,RED,'red'],shoe:['~'+INK,INK,'blk'],catr:['~'+RED,RED,'red'],catb:[BG,INK,'blk'],scarf:['~'+GREY,GREY,'gry']};
let g,boil=0,sid=0,P={},M=1;
/* smooth curve through points; poly=true keeps straight, cut-paper edges */
const curve=(p,closed,poly)=>{const o=[],n=p.length,at=i=>closed?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];
for(let i=0;i<(closed?n:n-1);i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2),L=Math.hypot(c[0]-b[0],c[1]-b[1]),m=Math.max(4,Math.ceil(L/2.2));
for(let k=0;k<m;k++){const t=k/m,t2=t*t,t3=t2*t;o.push(poly?[mix(b[0],c[0],t),mix(b[1],c[1],t)]:[0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3)))}}
o.push(closed?o[0].slice():p[n-1].slice());return o};
const rough=(q,amp,s)=>q.map((v,i)=>[v[0]+ns(i*.19,s+boil*3)*amp,v[1]+ns(i*.19,s+boil*3+40)*amp]);
const trace=q=>{g.beginPath();q.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]))};
const pencil=(q,w,col)=>{g.strokeStyle=col||INK;g.lineCap=g.lineJoin='round';for(let i=0;i<q.length-1;i+=6){g.lineWidth=w*(.72+.5*rn(i+sid));g.globalAlpha=.82+.18*rn(i*3+sid);trace(q.slice(i,i+7));g.stroke()}g.globalAlpha=1};
const scrib=(q,col)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;q.forEach(v=>{a=Math.min(a,v[0]);b=Math.min(b,v[1]);c=Math.max(c,v[0]);d=Math.max(d,v[1])});g.save();trace(q);g.fillStyle=BG;g.fill();g.clip();const z=[],h=d-b;let k=0;for(let x=a-h*.5;x<c+4;x+=2.7,k++){const j=rn(k+sid+boil*9)*5;z.push(k%2?[x+h*.5+j,b-2+j*.6]:[x,d+2-j])}g.strokeStyle=col;g.lineJoin='round';g.lineWidth=1.25;g.globalAlpha=.85;trace(z);g.stroke();g.restore()};
const shape=(p,fill,o={})=>{sid++;const c=o.open?0:1,q=curve(p,c,o.poly);
if(LOOK[fill])fill=LOOK[fill][M];if(fill&&fill[0]==='~'){scrib(q,fill.slice(1))}else if(fill){const f=rough(q,M===1?.35:.8,M===1?sid:sid+200);g.save();if(M!==1)g.translate(o.off||0,(o.off||0)*.6);trace(f);if(P[fill]){const t=P[fill];if(t.setTransform&&o.at)t.setTransform(new DOMMatrix().translate(o.at[0],o.at[1]).scale(.6));g.fillStyle=t}else g.fillStyle=fill;g.fill();g.restore()}
if(o.w!==0){const w=o.w||2;if(M===1){g.strokeStyle=o.col||INK;g.lineCap=g.lineJoin='round';g.lineWidth=w*.95;trace(rough(q,.35,sid));g.stroke()}else pencil(rough(q,o.amp||1.1,sid),w*(w<2.5?.72:1),o.col);if(w<2.5&&M!==1){sid++;g.save();g.globalAlpha=1;pencil(rough(q,2.1,sid+77),w*.3,o.col);g.restore()}}};
const line=(p,w,col,poly)=>shape(p,0,{open:1,w,col,poly});
/* two-bone leg: hip + ankle -> knee */
const knee=(h,a,l1,l2,dir)=>{let dx=a[0]-h[0],dy=a[1]-h[1],d=Math.hypot(dx,dy),m=l1+l2-.5;if(d>m){a[0]=h[0]+dx*m/d;a[1]=h[1]+dy*m/d;dx=a[0]-h[0];dy=a[1]-h[1];d=m}
const k=Math.acos(Math.min(1,Math.max(-1,(l1*l1+d*d-l2*l2)/(2*l1*d)))),t=Math.atan2(dy,dx)-k*dir;return [h[0]+Math.cos(t)*l1,h[1]+Math.sin(t)*l1]};
/* one step: plant, roll off the toe, swing through */
const step=(u,S,H)=>{u=((u%1)+1)%1;if(u<.6){const s=u/.6,e=s>.68?ez((s-.68)/.32):0;return{x:mix(S,-S,s),y:-e*H*.7,r:s<.16?-20*(1-s/.16):e*42}}
const s=(u-.6)/.4;return{x:mix(-S,S,ez(s)),y:-(H*.7*(1-s)+Math.sin(s*Math.PI)*H*.75),r:s<.3?42:mix(42,-20,ez((s-.3)/.7))}};
const limb=(p,w)=>{const L=[],Rr=[];p.forEach((v,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d;L.push([v[0]+nx*w[i]/2,v[1]+ny*w[i]/2]);Rr.unshift([v[0]-nx*w[i]/2,v[1]-ny*w[i]/2])});return L.concat(Rr)};
const spin=(x,y,r,f)=>{g.save();g.translate(x,y);g.rotate(rad(r));f();g.restore()};
/* hand-painted letters */
const el=(a,b,n=16)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return[.5+.5*Math.cos(t),.5+.5*Math.sin(t)]});
const GL={N:[[[0,1],[0,0],[1,1],[1,0]]],O:[el(-1.6,TAU-1.5)],V:[[[0,0],[.5,1],[1,0]]],E:[[[1,0],[0,0],[0,1],[1,1]],[[0,.5],[.82,.5]]],D:[[[0,0],[0,1],[.45,1],[.85,.82],[1,.5],[.85,.18],[.45,0],[0,0]]],I:[[[.5,0],[.5,1]]],G:[el(-.75,-TAU+.1).concat([[1,.55],[.58,.55]])],T:[[[0,0],[1,0]],[[.5,0],[.5,1]]],A:[[[0,1],[.5,0],[1,1]],[[.2,.66],[.8,.66]]],L:[[[0,0],[0,1],[1,1]]]};
const letters=(s,W,H,lw,col)=>{if(M===1){lw*=.78;W-=6}const wd=[...s].map(c=>c==='I'?.12:c==='E'||c==='L'?.78:1),gp=.44,tot=wd.reduce((a,b)=>a+b,0)+gp*(s.length-1),u=W/tot;let x=-W/2;
[...s].forEach((c,i)=>{const w=wd[i]*u,dy=M===1?0:(rn(i+4)-.5)*3;const qs=GL[c].map(k=>{sid++;return rough(curve(k.map(v=>[x+v[0]*w,-H/2+v[1]*H+dy]),0,c!=='O'),M===1?.3:.9,sid)});g.lineCap=M===1?'round':'butt';g.lineJoin=M===1?'round':'bevel';
if(M===2){g.strokeStyle=INK;g.lineWidth=lw+2.4;qs.forEach(q=>{const e=(a,b)=>{const d=Math.hypot(a[0]-b[0],a[1]-b[1])||1;return[a[0]+(a[0]-b[0])/d*1.2,a[1]+(a[1]-b[1])/d*1.2]},n=q.length;trace([e(q[0],q[1]),...q,e(q[n-1],q[n-2])]);g.stroke()})}
g.strokeStyle=M===1?LOOK[col][1]:P[col];g.lineWidth=lw;qs.forEach(q=>{trace(q);g.stroke()});x+=w+gp*u})};

/* board with a gap in the lettering, so the arm crosses it without hiding any letter */
const split=(W,H,L,Rt,lw,lh,col)=>{shape([[-W/2,-H/2],[W/2,-H/2+2],[W/2-2,H/2],[-W/2+1,H/2-1]],'cloth',{poly:1,w:2});
[L,Rt].forEach(([s,a,b])=>{g.save();g.translate((a+b)/2,4);letters(s,b-a,H*lh,lw,col);g.restore()})};
const kick=(a,r)=>spin(a[0],a[1],r,()=>{shape([[-14,-12],[11,-12],[19,-2],[38,3],[44,14],[-15,14],[-17,1]],'shoe',{w:1.9,at:[0,0]});shape([[24,1],[38,3],[44,14],[26,14]],'cloth',{w:1.5});shape([[-17,13],[45,13],[44,20],[-16,20]],'cloth',{poly:1,w:1.7});if(M)line([[8,-6],[17,-9]],1.3,PAPER)});
/* fist: fingers curl over an edge */
const fist=(x,y,r)=>spin(x,y,r,()=>{shape([[-12,-9],[-3,-13],[9,-11],[14,-3],[12,8],[2,12],[-10,9]],'skin',{w:1.8,at:[0,0]});line([[-3,-12],[-4,-3]],1.3);line([[4,-12],[3,-3]],1.3)});

/* PREMIUM LOOK: tailored suits, natural skin, soft shading */
const SKIN='#CE9166',SKSH='rgba(120,58,28,.24)',SUIT='#37373A',SUIT2='#1F1F21',SEAM='#7d7a78',SHA='rgba(0,0,0,.2)',HL='#6e5a50';
/* each colour in the three looks: [pencil + paint, clean line, full colour] */
Object.assign(LOOK,{[SUIT]:['blk',SUIT,'gry'],[SUIT2]:['~'+INK,SUIT2,'blk'],[RED]:['red',RED,'red'],'#8F0C18':['~'+RED,'#8F0C18','red'],[SKIN]:[BG,SKIN,'skn'],'#17110f':['~'+INK,'#17110f','hr'],'#3a2a24':[BG,'#3a2a24','hr'],'#1b120f':['~'+INK,'#1b120f','hr'],[INK]:['~'+INK,INK,'blk'],'#D9B36A':[BG,'#D9B36A','#D9B36A'],'#C9A25B':[BG,'#C9A25B','#C9A25B'],'#5b2a1c':[BG,'#5b2a1c','#5b2a1c']});
const tone=(p,col)=>M&&shape(p,col,{w:0});
const inside=(p,poly,f)=>{g.save();trace(curve(p,1,poly));g.clip();f();g.restore()};
const side=(p,w,k,poly)=>inside(limb(p,w),poly,()=>tone(limb(p.map((v,i)=>[v[0]-w[i]*k,v[1]]),w.map(x=>x*.42)),SHA));
const hand=(x,y,r)=>spin(x,y,r,()=>{g.scale(.9,.9);shape([[-12,-8],[-4,-12],[8,-11],[13,-4],[12,8],[3,13],[-9,11],[-13,2]],SKIN,{w:1.9});tone([[-11,3],[2,6],[12,4],[10,10],[2,13],[-9,10]],SKSH);[-5,1,7].forEach(q=>line([[q,-11],[q-.8,-1]],1.3))});
/* polished oxford and pointed heel */
const oxford=(a,r)=>spin(a[0],a[1],r,()=>{shape([[-13,-10],[10,-11],[19,1],[36,6],[44,15],[-14,15],[-16,2]],INK,{w:1.7});line([[22,5],[33,9]],2,'#8b8784');line([[11,0],[15,7],[27,8]],1.1,SEAM);shape([[-15,14.5],[45,14.5],[45,19],[8,18.5],[6,20],[-15,20]],'#5b2a1c',{poly:1,w:1.3})});
const pump=(a,r)=>spin(a[0],a[1],r,()=>{shape([[-11,-8],[7,-9],[17,5],[36,13],[49,19],[28,20],[13,14],[1,7],[-11,8]],INK,{w:1.6});line([[21,9],[35,15]],1.8,'#8b8784');shape([[-11,4],[-5,4],[-7,20],[-10,20]],RED,{poly:1,w:1.2})});

const man=t=>{const b=10+8*Math.cos(2*TAU*(t-.3)),hip=[190,272-b],sw=Math.sin(t*TAU*2),fl=Math.sin(t*TAU*2+1)*2.5;
const leg=(u,near)=>{const f=step(u,86,34),a=[190+f.x,442+f.y],k=knee(hip,a,97,95,1),P=[[hip[0],hip[1]-10],k,[a[0]-1,a[1]-3]],W=[46,36,30];oxford(a,f.r);
shape(limb(P,W),near?SUIT:SUIT2,{poly:1,w:2});if(near)side(P,W,.27,1);
line([[mix(hip[0],k[0],.3)+4,mix(hip[1],k[1],.3)],[k[0]+6,k[1]],[a[0]+5,a[1]-9]],1.1,near?SEAM:'#4c4a49',1)};
leg(t+.5);leg(t,1);
g.save();g.translate(0,-b);
/* white shirt, red silk tie, waistcoat, two-button jacket */
shape([[176,118],[194,110],[211,121],[219,176],[215,270],[170,270]],'cloth',{w:2});
shape([[200,120],[207,118],[210,125],[217,170],[212,186],[204,172],[203,127]],RED,{w:1.5});line([[205,136],[212,133]],1,'#7c0a14');line([[207,146],[214,143]],1,'#7c0a14');
shape([[164,125],[182,111],[195,114],[205,152],[210,200],[212,250],[218+fl,304],[188+fl*.5,308],[153+fl,304],[157,240],[157,172]],SUIT,{w:2});
inside([[157,172],[212,172],[212,250],[218+fl,304],[188+fl*.5,308],[153+fl,304],[157,240]],0,()=>tone([[150,250],[174,250],[170+fl,312],[146+fl,312]],SHA));
shape([[184,111],[195,113],[202,126],[196,132],[203,141],[206,162],[188,138]],SUIT2,{w:1.6});
line([[176+fl*.6,287],[196+fl*.6,284]],1.3,SEAM);line([[170+fl*.6,292],[169+fl,305]],1.3,SEAM);
/* head */
g.save();g.translate(63,24.5);g.scale(.81,.81);spin(150,100,sw,()=>{g.translate(-150,-100);
shape([[143,76],[164,86],[167,114],[153,119],[140,112]],SKIN,{w:2.1});tone([[143,82],[164,93],[166,103],[150,99],[142,94]],SKSH);
shape([[146,38],[168,35],[180,45],[182,55],[190,67],[185,71],[187,76],[184,80],[186,88],[177,97],[163,95],[147,85],[139,64]],SKIN,{w:2.2});
tone([[149,74],[160,84],[176,91],[182,90],[176,96],[163,94],[148,85]],SKSH);
/* side parting, tapered sides */
shape([[138,46],[154,42],[153,56],[149,61],[147,75],[141,79],[135,64]],'#3a2a24',{w:1.4});
shape([[137,54],[132,44],[134,32],[143,22],[157,16],[172,15],[184,19],[191,28],[189,38],[182,42],[173,38],[162,38],[156,44],[154,52],[146,50]],'#17110f',{w:2.1});
[[[141,37],[151,27],[168,22]],[[148,42],[160,31],[180,28]],[[172,34],[182,35],[187,33]]].forEach(p=>line(p,1.5,HL));
shape([[148,61],[154,57],[157,65],[151,73]],SKIN,{w:1.7});line([[151,62],[153,67]],1.1);
line([[169,50],[176,47],[183,49]],2.8);line([[171,57],[177,55],[183,57]],1.9);line([[178,57],[178,60.5]],3.2);line([[185,71],[181,72]],1.3);
line([[174,83.5],[180,85],[186,81.5]],1.9);
shape([[141,101],[153,111],[167,108],[174,121],[163,127],[152,119],[140,114]],'cloth',{poly:1,w:1.9});line([[153,111],[163,127]],1.4)});g.restore();
/* board against the body, arm over it, hand under the edge */
spin(186,132,sw*.8-3.5,()=>{g.translate(-186,-132);
g.save();g.translate(192,212);split(252,130,['NO',-114,-47],['VEN',15,104],12,.5,'red');g.restore();
const P=[[184,133],[168,196],[180,261]],W=[36,30,24];shape(limb(P,W),SUIT,{w:2});side(P,W,.27);line([[159,192],[171,196]],1.2,SEAM);
[[173,239],[174,245],[175,251]].forEach(p=>line([p,[p[0]+.5,p[1]]],2.6,SEAM));
shape([[170,257],[191,255],[192,265],[172,267]],'cloth',{poly:1,w:1.5});shape([[173,266],[191,264],[191,270],[174,272]],'#C9A25B',{poly:1,w:1.2});hand(183,281,-6);hand(320,196,82)});
g.restore()};

const wom=t=>{const b=10+8*Math.cos(2*TAU*(t-.3)),hip=[190,272-b],w=Math.sin(t*TAU*2),s=k=>Math.sin(t*TAU*2-k)*3*k;
const RD='#8F0C18';
const leg=(u,near)=>{const f=step(u,82,32),a=[190+f.x,442+f.y],k=knee(hip,a,97,95,1),W=[42,42,38,48],P=[[hip[0],hip[1]-10],[mix(hip[0],k[0],.45),mix(hip[1],k[1],.45)],k,[a[0]-1,a[1]+5]];pump(a,f.r);
shape(limb(P,W),near?RED:RD,{poly:1,w:2});if(near)side(P,W,.27,1);
line([[P[1][0]+3,P[1][1]-14],[k[0]+6,k[1]],[a[0]+6,a[1]-4]],1.2,near?'#7c0a14':'#5c0710',1)};
leg(t+.5,0);leg(t,1);
g.save();g.translate(0,-b);
/* black silk top, fitted red blazer */
shape([[174,122],[190,114],[207,121],[216,150],[213,178],[207,230],[207,284],[172,284]],SUIT2,{w:2});
shape([[165,127],[181,113],[192,115],[200,146],[205,186],[201,226],[206,262],[168,262],[168,220],[162,172]],RED,{w:2.1});
shape([[167,246],[205,246],[212,280],[217+w*2.5,310],[188+w*2,314],[151+w*2.5,309],[160,280]],RED,{poly:1,w:2.1});inside([[167,246],[205,246],[212,280],[217+w*2.5,310],[188+w*2,314],[151+w*2.5,309],[160,280]],1,()=>tone([[160,240],[180,250],[172+w*2,318],[144+w*2.5,318]],SHA));
line([[176+w,290],[195+w,287]],1.5,'#7c0a14');line([[176+w,295],[195+w,292]],1.1,'#7c0a14');
shape([[182,113],[192,114],[202,131],[195,137],[203,145],[205,170],[187,142]],RD,{w:1.7});
/* head */
g.save();g.translate(63.5,-20.5);g.scale(.83,.83);spin(152,156,w,()=>{g.translate(-152,-156);
/* long blow-dried hair */
shape(limb([[144,102],[129,120],[123,148+s(.3)],[119,176+s(.8)],[106,202+s(1.3)]],[22,36,40,38,20]),'#1b120f',{w:2.1});
[[[124,122],[114,150+s(.3)],[110,178+s(.8)],[101,200+s(1.3)]],[[134,130],[128,156+s(.4)],[123,182+s(.9)],[110,203+s(1.3)]]].forEach(p=>line(p,1.6,HL));
shape([[145,140],[162,148],[164,172],[152,177],[142,171]],SKIN,{w:2.1});tone([[145,145],[162,153],[163,163],[148,160],[143,154]],SKSH);
shape([[150,102],[168,102],[178,111],[180,121],[187,131],[182,134],[184,139],[182,143],[183,148],[177,155],[165,156],[148,146],[138,126]],SKIN,{w:2.1});
tone([[150,138],[160,147],[175,151],[180,150],[176,155],[165,155],[149,146]],SKSH);tone(el(0,TAU-.5,7).map(v=>[161+v[0]*12,131+v[1]*8]),'rgba(193,18,32,.2)');
shape([[183,117],[180,104],[168,94],[151,92],[136,98],[127,112],[127,134],[133,150],[143,152],[147,140],[149,130],[156,119],[168,109]],'#1b120f',{w:2.1});
[[[172,102],[155,107],[142,124],[138,144]],[[158,97],[143,104],[134,122]]].forEach(p=>line(p,1.6,HL));
line([[167,117.5],[174,114],[180,116]],2);line([[167,126],[173,122.5],[180,124]],2.3);line([[167,126],[164.5,124.5]],1.6);line([[175,124.5],[175.3,127.5]],3);line([[182,134],[179,135]],1.1);
shape([[173.5,142],[179,140.5],[184,142.5],[180,146],[177,145.5]],RED,{w:0});line([[171,141],[177,143],[184,142.5]],1.1);
/* gold drop earring */
shape(el(0,TAU-.5,7).map(v=>[147+v[0]*5.5,138+v[1]*5.5]),'#D9B36A',{w:1.2});shape([[149.5,144],[153,152],[149.5,157],[146,152]],'#D9B36A',{w:1.2})});g.restore();
/* board against the body */
spin(186,136,w*.9+4.5,()=>{g.translate(-186,-136);
g.save();g.translate(192,216);split(258,128,['DIG',-117,-48],['ITAL',15,112],10.5,.5,'gry');g.restore();
const P=[[185,140],[167,202],[180,263]],W=[33,27,22];shape(limb(P,W),RED,{w:2.1});side(P,W,.27);line([[157,197],[169,201]],1.2,'#7c0a14');
[[174,242],[175,248]].forEach(p=>line([p,[p[0]+.5,p[1]]],2.8,'#D9B36A'));
shape([[172,265],[190,263],[190,268],[173,270]],'#D9B36A',{poly:1,w:1.1});hand(183,280,-6);hand(292,154,8)});
g.restore()};

const cat=dark=>t=>{const main=dark?'catb':'catr',S=24,b=Math.sin(t*TAU*2)*1.6;
const leg=(u,hx,hind,far)=>{const f=step(u,S,13),h=[hx,96+b],a=[hx+(hind?-3:3)+f.x,150+f.y],k=knee(h,a,29,30,hind?-1:(f.y<-1?1:-.35));
shape(limb([[h[0],h[1]-8],k,[a[0],a[1]]],[hind?25:18,11,9]),main,{w:1.6,at:k});
spin(a[0],a[1],f.r*.5,()=>shape([[-6,-6],[5,-6],[12,1],[11,6],[-6,6]],PAPER,{w:1.6}))};
leg(t+.5,78,1,1);leg(t+.75,164,0,1);
const q=k=>Math.sin(t*TAU-k)*7*k;
shape(limb([[62,82+b],[44,66],[36+q(.6),44],[40+q(1.1),24],[52+q(1.5),10]],[13,12,11,11,8]),main,{w:1.7,at:[0,0]});if(!dark)[[39+q(.7),42],[40+q(1),28]].forEach(p=>line([[p[0]-5,p[1]],[p[0]+6,p[1]-2]],3));
shape([[56,84+b],[74,68+b],[110,72-b],[148,66-b],[176,74-b],[184,94-b],[166,110],[120,113+b],[80,112+b],[58,102+b]],main,{w:1.8,at:[40,30],off:1});
if(!dark)for(let i=0;i<6;i++){const x=78+i*15;line([[x,71],[x+5,80],[x+2,89+rn(i)*6]],3.2)}
else if(!M){shape([[74,70],[108,73],[150,68],[172,75],[150,86],[118,82],[88,88]],'gry',{w:0,at:[0,0]});shape([[66,96],[78,88],[92,98],[88,112],[72,110]],'gry',{w:0,at:[9,9]})}
else shape([[150,109],[172,96],[184,92],[182,103],[166,112]],PAPER,{w:1.3});
leg(t,70,1);leg(t+.25,170,0);
spin(190,72,b*1.6,()=>{g.translate(-190,-72);
shape([[176,52],[175,30],[190,43]],main,{poly:1,w:1.8,at:[0,0]});shape([[197,43],[211,29],[212,52]],main,{poly:1,w:1.8,at:[0,0]});
shape([[176,48],[194,41],[212,48],[219,64],[222,72],[212,84],[194,88],[176,81],[170,64]],main,{w:1.9,at:[20,20]});
shape([[205,68],[216,65],[223,73],[212,85],[200,82]],PAPER,{w:1.4});shape([[218,65],[225,66],[221,71]],dark?'red':INK,{w:1,poly:1,at:[0,0]});
line([[202,60],[206,63],[211,60]],2.1,dark&&M?PAPER:INK);line([[214,77],[218,79]],1.5);
line([[222,74],[240,69]],1.1);line([[222,78],[240,79]],1.1);line([[220,81],[236,88]],1.1);
if(!dark)[[186,45],[193,43],[200,44]].forEach(p=>line([p,[p[0]+1,p[1]+9]],2.6));
else shape([[172,80],[184,88],[196,87],[194,93],[180,93],[170,86]],'red',{w:1.4,at:[0,0]})})};

const W=[['cat',260,164,cat(0),.7,.3],['man',380,466,man,0,0],['wom',380,466,wom,.25,.42],['cat',260,164,cat(1),.95,.7]];

const A=W.filter(([c])=>only.includes(c)).map(([c,w,h,fn,e,ph])=>{const k=document.createElement('canvas');k.className='wk '+c;k.style.cssText=`--e:${e}s;aspect-ratio:${w}/${h}`;box.append(k);return{k,w,h,fn,ph,x:k.getContext('2d')}});
const fit=()=>A.forEach(a=>{const s=Math.min(devicePixelRatio||1,2)*(a.k.clientWidth||a.w)/a.w;a.k.width=Math.round(a.w*s);a.k.height=Math.round(a.h*s);a.s=s;
a.p={red:a.x.createPattern(Tred,'repeat'),blk:a.x.createPattern(Tblk,'repeat'),gry:a.x.createPattern(Tgry,'repeat'),dry:a.x.createPattern(Tdry,'repeat'),skn:a.x.createPattern(Tskn,'repeat'),hr:a.x.createPattern(Thr,'repeat')}});
const draw=n=>{boil=Math.floor(n/2)%4;A.forEach(a=>{g=a.x;P=a.p;sid=0;M=STYLE==='clean'?1:[2,0,1][Math.floor(n/HOLD+a.ph*2.4)%3];g.setTransform(a.s,0,0,a.s,0,0);g.clearRect(0,0,a.w,a.h);a.fn(n/FPS/CYCLE+a.ph)})};
let last=-1,seen=true;fit();draw(2);const onResize=()=>{fit();draw(Math.max(last,2))};window.addEventListener('resize',onResize);let raf=0,io=null;
const stop=()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',onResize);if(io)io.disconnect();A.forEach(a=>a.k.remove())};
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return stop;
io=new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting});io.observe(box);
(function loop(ms){const n=Math.floor((ms||0)/1000*FPS);if(seen&&n!==last){last=n;draw(n)}raf=requestAnimationFrame(loop)})(0);
return stop;
}
