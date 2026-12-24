// Zkouška rozpoznávání na umělých zvucích. Spuštění: node test/ear.test.js
const fs=require('fs');const src=fs.readFileSync(require('path').join(__dirname,'../src/ear.js'),'utf8');const {Ear,verdict,count,runs}=new Function(src+';return {Ear,verdict,count,runs}')();
const sr=48000;let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/1073741823.5-1};
function bp(x,f,bw){const r=Math.exp(-Math.PI*bw/sr),a=2*r*Math.cos(2*Math.PI*f/sr),b=-r*r;let y1=0,y2=0;return x.map(v=>{const y=v*(1-r)+a*y1+b*y2;y2=y1;y1=y;return y})}
function norm(x,g){let m=0;for(const v of x)m+=v*v;m=Math.sqrt(m/x.length);return x.map(v=>v*g/m)}
// voice: pulse train through formants; hiss: noise at ~4 kHz
function snd({d,f0=120,F=[500,1500,2500],v=.1,h=0,hf=4200,tr=0,dep=.85}){const n=d*sr|0;let ph=0,p=new Float64Array(n);for(let i=0;i<n;i++){ph+=f0*(1+.02*Math.sin(i/9000))/sr;if(ph>=1){ph-=1;p[i]=1}}
 let y=new Float64Array(n);if(v)for(const [k,f] of F.entries()){const q=norm(bp(p,f,90+40*k),v/(k*2+1));for(let i=0;i<n;i++)y[i]+=q[i]}
 if(h){let z=Float64Array.from({length:n},rnd);z=norm(bp(bp(z,hf,1800),hf,1800),h);for(let i=0;i<n;i++)y[i]+=z[i]}
 if(tr)for(let i=0;i<n;i++){const c=.5-.5*Math.cos(2*Math.PI*tr*i/sr);y[i]*=1-dep*Math.pow(c,3)}
 const e=.015*sr;for(let i=0;i<n;i++)y[i]*=Math.min(1,i/e,(n-i)/e);return y}
const cat=(...a)=>{const o=[];for(const x of a)for(const v of x)o.push(v);return Float32Array.from(o,v=>v+rnd()*.0006)};
const sil=d=>new Float64Array(d*sr|0),a=d=>snd({d,F:[750,1300,2500]}),i=d=>snd({d,F:[300,2200,3000]});
for(const f0 of [100,210]){const B={f0},r=d=>snd({d,...B,F:[480,1300,2300],tr:26}),z=d=>snd({d,...B,F:[320,1700,2500],v:.05,h:.06}),R=(d,x)=>snd({d,...B,F:[450,1600,2500],v:.05,h:.06,tr:28,...x}),s=d=>snd({d,v:0,h:.06,hf:7600});
const T={'ř':['ok',R(1)],'ř neznělé':['ok',R(.6,{v:0})],'ř mělké':['ok',R(.8,{dep:.5})],'r':['r',r(.8)],'ž':['z',z(.8)],'š':['z',snd({d:.6,v:0,h:.07,hf:3800})],'rž':['rz',cat(r(.35),z(.45))],
'zářře':['ok',cat(z(.08),a(.25),R(.4),i(.25))],'zárre':['r',cat(a(.25),r(.4),i(.25))],'zárže':['rz',cat(a(.2),r(.3),z(.35),i(.25))],'zážže':['z',cat(a(.25),z(.4),i(.25))],'střřelec':['ok',cat(s(.12),sil(.05),R(.4,{v:0}),i(.15),a(.2))],'strelec':['r',cat(s(.12),sil(.05),r(.3),i(.15),a(.2))],'á-í':['kratke',cat(a(.4),i(.4))],'ssss':['kratke',s(.8)],'ř 0.1 s':['?',cat(a(.25),R(.1),i(.25))],'ř 0.25 s':['?',cat(a(.25),R(.25),i(.25))]};
for(const [k,[w,x]] of Object.entries(T)){const e=new Ear(sr);const y=cat(sil(.4),x,sil(.4));const st=e.push(y),g=verdict(st);const ac=st.filter(q=>q.active),m=ac[ac.length>>1]||{};if(w!=='?'&&w!==g)process.exitCode=1;console.log(f0,(w===g?'OK ':w==='?'?'-- ':'BAD'),k,'→',g,'hiss',m.hiss?.toFixed(1),'trill',m.trill?.toFixed(1),w!==g?runs(st).map(q=>q.k+q.n).join(' '):'')}}
