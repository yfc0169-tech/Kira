// 数学题目生成器：人教版 1–3 年级（中文）和 Singapore Math 1–3（英文）。
// MATH.items(L) -> [{w(key), q(html), ask, qsay, a(answer label), opts?(labels), say, line, lang, num(bool)}]
(function(){
const PICS=['🍎','🍓','⭐','🐟','🎈','🐥','🍪','🌸','🚗','🐞'];
const SHAPES=[['圆形','⚪','circle'],['正方形','🟦','square'],['三角形','🔺','triangle'],['长方形','▬','rectangle'],['星形','⭐','star'],['心形','❤️','heart']];
const SOLIDS=[['长方体','📦','cuboid'],['正方体','🎲','cube'],['圆柱','🥫','cylinder'],['球','⚽','sphere']];
function rng(seed){let h=1779033703;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),3432918353),h=h<<13|h>>>19;
  return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
const sh=(a,R)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const row=(n,pic,gone=0)=>Array.from({length:n},(_,i)=>i>=n-gone?`<span style="opacity:.25;text-decoration:line-through">${pic}</span>`:pic).join('');
const eq=t=>`<div class="mq">${t}</div>`,small=t=>`<div class="mhint">${t}</div>`,pics=t=>`<div class="mpics">${t}</div>`;
function clockSVG(h,m=0,size=170){const ma=m*6*Math.PI/180,ha=((h%12)+m/60)*30*Math.PI/180;let t='';
  for(let k=1;k<=12;k++){const b=k*30*Math.PI/180;t+=`<text x="${50+38*Math.sin(b)}" y="${50-38*Math.cos(b)+4}" font-size="10" text-anchor="middle" font-weight="800" fill="#3b2453">${k}</text>`}
  for(let k=0;k<60;k++)if(k%5){const b=k*6*Math.PI/180;t+=`<circle cx="${50+44*Math.sin(b)}" cy="${50-44*Math.cos(b)}" r=".7" fill="#aaa"/>`}
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" style="display:block;margin:0 auto"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#8b5cf6" stroke-width="4"/>${t}<line x1="50" y1="50" x2="${50+23*Math.sin(ha)}" y2="${50-23*Math.cos(ha)}" stroke="#3b2453" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="${50+35*Math.sin(ma)}" y2="${50-35*Math.cos(ma)}" stroke="#ec4899" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3.5" fill="#3b2453"/></svg>`}
function pieSVG(k,n,size=130){if(n===1)return `<svg viewBox="0 0 100 100" width="${size}" height="${size}"><circle cx="50" cy="50" r="45" fill="${k?'#f472b6':'#fff'}" stroke="#3b2453" stroke-width="2"/></svg>`;
  let p='';for(let i=0;i<n;i++){const a0=i/n*2*Math.PI-Math.PI/2,a1=(i+1)/n*2*Math.PI-Math.PI/2;
  p+=`<path d="M50 50 L${50+45*Math.cos(a0)} ${50+45*Math.sin(a0)} A45 45 0 ${1/n>.5?1:0} 1 ${50+45*Math.cos(a1)} ${50+45*Math.sin(a1)}Z" fill="${i<k?'#f472b6':'#fff'}" stroke="#3b2453" stroke-width="2"/>`}
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" style="display:block;margin:0 auto">${p}</svg>`}
function rectSVG(l,w,unit,grid){const s=Math.min(200/l,110/w),W=l*s,H=w*s;let g='';
  if(grid){for(let i=1;i<l;i++)g+=`<line x1="${20+i*s}" y1="20" x2="${20+i*s}" y2="${20+H}" stroke="#c4b5fd"/>`;for(let j=1;j<w;j++)g+=`<line x1="20" y1="${20+j*s}" x2="${20+W}" y2="${20+j*s}" stroke="#c4b5fd"/>`}
  return `<svg viewBox="0 0 ${W+70} ${H+50}" width="${Math.min(300,W+70)}" style="display:block;margin:0 auto"><rect x="20" y="20" width="${W}" height="${H}" fill="#fde7f3" stroke="#ec4899" stroke-width="3"/>${g}${grid?'':`<text x="${20+W/2}" y="14" text-anchor="middle" font-size="13" font-weight="800">${l}${unit}</text><text x="${28+W}" y="${24+H/2}" font-size="13" font-weight="800">${w}${unit}</text>`}</svg>`}
function angleSVG(deg){const a=deg*Math.PI/180;return `<svg viewBox="0 0 160 110" width="200" style="display:block;margin:0 auto"><line x1="30" y1="95" x2="150" y2="95" stroke="#3b2453" stroke-width="4" stroke-linecap="round"/><line x1="30" y1="95" x2="${30+110*Math.cos(a)}" y2="${95-110*Math.sin(a)}" stroke="#3b2453" stroke-width="4" stroke-linecap="round"/>${deg===90?'<path d="M30 80 L45 80 L45 95" fill="none" stroke="#ec4899" stroke-width="2"/>':`<path d="M50 95 A20 20 0 0 0 ${30+20*Math.cos(a)} ${95-20*Math.sin(a)}" fill="none" stroke="#ec4899" stroke-width="2"/>`}<circle cx="30" cy="95" r="4" fill="#3b2453"/></svg>`}
function bondSVG(whole,a,b){const c=(x,y,v,big)=>`<circle cx="${x}" cy="${y}" r="${big?26:22}" fill="${v==='?'?'#fff7cc':'#fff'}" stroke="#8b5cf6" stroke-width="3"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="${String(v).length>2?16:20}" font-weight="900" fill="#3b2453">${v}</text>`;
  return `<svg viewBox="0 0 200 140" width="220" style="display:block;margin:0 auto"><line x1="100" y1="38" x2="50" y2="100" stroke="#8b5cf6" stroke-width="3"/><line x1="100" y1="38" x2="150" y2="100" stroke="#8b5cf6" stroke-width="3"/>${c(100,32,whole,1)}${c(50,106,a)}${c(150,106,b)}</svg>`}
function barSVG(bars,total){// bars:[{label,len,text}] , total:{label} brace over first? keep simple
  const mx=Math.max(...bars.map(b=>b.len)),s=200/mx;let y=12,g='';
  bars.forEach(b=>{g+=`<text x="4" y="${y+18}" font-size="13" font-weight="800" fill="#3b2453">${b.label}</text><rect x="70" y="${y}" width="${b.len*s}" height="26" fill="${b.color||'#fbcfe8'}" stroke="#ec4899" stroke-width="2"/>${b.parts?b.parts.map(p=>`<line x1="${70+p*s}" y1="${y}" x2="${70+p*s}" y2="${y+26}" stroke="#ec4899" stroke-width="2"/>`).join(''):''}<text x="${70+b.len*s/2}" y="${y+18}" text-anchor="middle" font-size="13" font-weight="900">${b.text??''}</text>`;y+=40});
  return `<svg viewBox="0 0 290 ${y+4}" width="320" style="display:block;margin:0 auto">${g}</svg>`}
const compass={'北':[0,-1],'南':[0,1],'东':[1,0],'西':[-1,0],'东北':[1,-1],'东南':[1,1],'西北':[-1,-1],'西南':[-1,1]};

function items(L){
  const R=rng(L.id),ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pick=a=>a[Math.floor(R()*a.length)];
  const en=L.lang==='en',T=(z,e)=>en?e:z,out=[],used=new Set();
  const add=(id,o)=>{const k=(L.lang==='en'?'sg:':'ma:')+L.id+':'+id;if(used.has(k))return;used.add(k);
    out.push(Object.assign({w:k,lang:en?'en':'zh',num:/^-?\d+(\.\d+)?$/.test(o.a)},o,{a:String(o.a),qsay:o.qsay||o.ask}))};
  const arith=(x,op,y,id,q2)=>{const v=op==='+'?x+y:op==='−'?x-y:op==='×'?x*y:x/y;const ow={'+':['加','plus'],'−':['减','minus'],'×':['乘','times'],'÷':['除以','divided by']}[op];
    add(id||`${x}${op}${y}`,{q:eq(`${x} ${op} ${y} = ?`)+(q2||''),ask:T('等于几？','What is the answer?'),qsay:T(`${x}${ow[0]}${y}等于几？`,`What is ${x} ${ow[1]} ${y}?`),a:v,say:T(`${x}${ow[0]}${y}等于${v}`,`${x} ${ow[1]} ${y} is ${v}`),line:`${x} ${op} ${y} = ${v}`})};
  const conv=(list)=>list.forEach(([q,a,s],i)=>add('c'+i,{q:eq(q),ask:T('填一填','Fill in the blank.'),qsay:s||q.replace('?',T('多少','what')),a,say:(s||q).replace('?',a),line:q.replace('?',a)}));
  const choice=(list,cls)=>list.forEach(([q,a,opts,s],i)=>add('o'+i,{q:q.startsWith('<')?q:eq(q),ask:T('选一选','Choose the answer.'),qsay:s||q.replace(/<[^>]+>/g,'').replace('（ ）','什么'),a,opts,say:(s||'')+a,line:`${q.replace(/<[^>]+>/g,'').replace('（ ）',`（${a}）`)}`,cls}));
  const K=L.kind;const N=L.n||12;
  const loop=(f)=>{let g=0;while(out.length<N&&g++<400)f()};
  // ---------- grade 1 ----------
  if(K==='count')for(let n=L.lo;n<=L.hi;n++){const p=PICS[(n*3+L.lo)%PICS.length];add(n,{q:pics(row(n,p)),ask:T('数一数，有几个？','How many are there?'),a:n,say:T(n+'个','There are '+n),line:`${n} 个`})}
  if(K==='compare')loop(()=>{const m=L.max||10,x=ri(1,m),y=ri(1,m);if(x===y)return;const b=Math.max(x,y);add(x+'_'+y,{q:eq(`${x} 　 ${y}`),ask:T('哪个数大？','Which number is greater?'),a:b,opts:[String(x),String(y)],say:T(`${b}比${Math.min(x,y)}大`,`${b} is greater`),line:`${b} > ${Math.min(x,y)}`})});
  if(K==='add'||K==='sub')loop(()=>{const m=L.max,x=ri(1,m-1),y=ri(1,m-x);if(K==='add')arith(x,'+',y,0,m<=10?pics(row(x,'🍎')+' ➕ '+row(y,'🍎')):'');else{const t=x+y;arith(t,'−',y,0,m<=10?pics(row(t,'🍓',y)):'')}});
  if(K==='shape')(L.set==='solid'?SOLIDS:SHAPES).forEach(([z,e,n],i,A)=>add(i,{q:eq(T(z,n)),ask:T(`哪个是${z}？`,`Which one is a ${n}?`),a:e,opts:sh([e,...sh(A.map(x=>x[1]).filter(x=>x!==e),R).slice(0,3)],R),cls:'emo',say:T(z,n),line:`${T(z,n)} ${e}`}));
  if(K==='teen')for(let n=11;n<=20;n++){const t=Math.floor(n/10),o=n%10;add(n,{q:eq(T(`${t}个十和${o}个一`,`${t} ten${t>1?'s':''} and ${o} ones`)),ask:T('是几？','What number is it?'),a:n,say:T(`${t}个十和${o}个一是${n}`,`${t} tens and ${o} ones make ${n}`),line:`${t}个十 ${o}个一 = ${n}`})}
  if(K==='add20')loop(()=>{const x=ri(2,9),y=ri(11-x,9);arith(x,'+',y,0,small(T('先凑成 10','Make 10 first')))});
  if(K==='sub20')loop(()=>{const t=ri(11,18),y=ri(t-9,9);if(t-y>9||y<=t%10)return;arith(t,'−',y,0,small(T('想加算减','Think of addition')))});
  if(K==='clock')for(let h=1;h<=12;h++)add(h,{q:clockSVG(h),ask:T('现在是几时？','What time is it?'),a:T(h+'时',h+" o'clock"),opts:[...new Set([h,(h%12)+1,((h+10)%12)+1,((h+5)%12)+1])].map(x=>T(x+'时',x+" o'clock")),say:T(h+'时',h+" o'clock"),line:`${h}:00`});
  if(K==='hundred')loop(()=>{const t=ri(2,9),o=ri(0,9),n=t*10+o,f=ri(0,2);
    if(f===0)add('c'+n,{q:eq(T(`${t}个十和${o}个一`,`${t} tens and ${o} ones`)),ask:T('是几？','What number is it?'),a:n,say:`${n}`,line:`${t}个十 ${o}个一 = ${n}`});
    else if(f===1)add('t'+n,{q:eq(T(`${n} 里面有几个十？`,`How many tens are in ${n}?`)),ask:T('有几个十？','How many tens?'),a:t,say:T(`${n}里面有${t}个十`,`${n} has ${t} tens`),line:`${n} = ${t}个十 + ${o}个一`});
    else{const s=ri(1,2)*(R()<.5?1:10),a0=ri(10,99-3*s);add('n'+a0+'_'+s,{q:eq(`${a0}, ${a0+s}, ${a0+2*s}, ?`),ask:T('下一个是几？','What comes next?'),a:a0+3*s,say:`${a0+3*s}`,line:`${a0}, ${a0+s}, ${a0+2*s}, ${a0+3*s}`})}});
  if(K==='add100'||K==='add2')loop(()=>{const x=ri(11,79),y=K==='add2'?ri(11,99-x):pick([ri(1,9),ri(1,9)*10]);if(x+y>100)return;arith(x,'+',y)});
  if(K==='sub100'||K==='sub2')loop(()=>{const x=ri(21,99),y=K==='sub2'?ri(11,x-1):pick([ri(1,9),Math.floor(x/10)*10-ri(0,1)*10||10]);if(y>=x||y<=0)return;arith(x,'−',y)});
  if(K==='money')conv([['1元 = ? 角',10],['1角 = ? 分',10],['10角 = ? 元',1],['5角 + 5角 = ? 元',1],['2元 = ? 角',20],['1元 − 3角 = ? 角',7],['1元5角 = ? 角',15],['8角 + 2角 = ? 元',1],['6角 + 3角 = ? 角',9],['10元 − 5元 = ? 元',5],['3元 + 4元5角 = ? 角',75],['20元 − 8元 = ? 元',12]]);
  if(K==='pattern')[['🍎🍌🍎🍌🍎','🍌'],['🔴🔵🔴🔵🔴','🔵'],['⭐⭐🌙⭐⭐','🌙'],['🐱🐶🐶🐱🐶','🐶'],['🔺🟦⚪🔺🟦','⚪'],['🚗🚌🚗🚌🚗','🚌'],['2, 4, 6, 8, ?','10'],['5, 10, 15, 20, ?','25'],['1, 3, 5, 7, ?','9'],['20, 18, 16, 14, ?','12']].forEach(([s,a],i)=>{const isN=/\d/.test(s);
    add(i,{q:isN?eq(s):pics(s+' ❓'),ask:T('找规律，下一个是什么？','What comes next?'),a,opts:isN?undefined:[...new Set([a,...[...s].filter(c=>/\p{Extended_Pictographic}/u.test(c)),'🍪','🎈'])].slice(0,4),cls:isN?'':'emo',say:T('下一个是'+a,'Next is '+a),line:`${s.replace('?',a)}`})});
  // ---------- grade 2 ----------
  if(K==='len')choice([['1米 = （ ）厘米','100',['10','100','1000']],['300厘米 = （ ）米','3',['3','30','300']],['铅笔长约18（ ）','厘米',['厘米','米']],['教室门高约2（ ）','米',['厘米','米']],['一张课桌高约70（ ）','厘米',['厘米','米']],['爸爸身高约175（ ）','厘米',['厘米','米']],['1米 − 40厘米 = （ ）厘米','60',['60','40','96']],['5米 = （ ）厘米','500',['50','500','5000']],['旗杆高约12（ ）','米',['厘米','米']],['一根手指宽约1（ ）','厘米',['厘米','米']],['80厘米 + 20厘米 = （ ）米','1',['1','100','10']],['大树高约8（ ）','米',['厘米','米']]]);
  if(K==='angle')[40,60,90,120,150,90,30,135,90,75,160,90].forEach((d,i)=>add(i,{q:angleSVG(d),ask:T('这是什么角？','Compare it with a right angle.'),a:d===90?T('直角','equal to a right angle'):d<90?T('锐角','smaller than a right angle'):T('钝角','greater than a right angle'),opts:en?['smaller than a right angle','equal to a right angle','greater than a right angle']:['锐角','直角','钝角'],say:'',line:`${d}°`}));
  if(K==='mul'||K==='div')loop(()=>{const a=ri(L.lo,L.hi),b=ri(K==='div'?1:1,9);if(K==='mul')arith(a,'×',b);else arith(a*b,'÷',a)});
  if(K==='time5')loop(()=>{const h=ri(1,12),m=ri(0,11)*5,lab=(H,M)=>`${H}:${String(M).padStart(2,'0')}`;
    add(h+'_'+m,{q:clockSVG(h,m),ask:T('现在是几时几分？','What time is it?'),a:lab(h,m),opts:[...new Set([lab(h,m),lab((h%12)+1,m),lab(h,(m+30)%60),lab(h,m?60-m:30)])].slice(0,4),say:T(`${h}时${m}分`,`${h} ${m?m:"o'clock"}`),line:lab(h,m)})});
  if(K==='mix')loop(()=>{const f=ri(0,3),a=ri(2,9),b=ri(2,9),c=ri(2,9);let s,v;
    if(f===0){s=`${a*b} + ${c} × ${b}`;v=a*b+c*b}else if(f===1){s=`${a} × ${b} − ${c}`;v=a*b-c}else if(f===2){s=`(${a} + ${b}) × ${c}`;v=(a+b)*c}else{s=`${a*b+c*a} ÷ ${a} − ${c}`;v=b}
    add(s,{q:eq(s+' = ?'),ask:T('先算乘除，再算加减；有括号先算括号里','Work it out.'),qsay:T('算一算','Work it out'),a:v,say:`${v}`,line:`${s} = ${v}`})});
  if(K==='rem')loop(()=>{const d=ri(2,9),q=ri(2,9),r=ri(1,d-1),n=d*q+r,lab=(Q,Rr)=>`${Q}……${Rr}`;
    add(n+'_'+d,{q:eq(`${n} ÷ ${d} = ?`),ask:T('商是几，余数是几？','Quotient and remainder?'),a:lab(q,r),opts:[...new Set([lab(q,r),lab(q+1,r>1?r-1:r+1),lab(q-1,r+d>9?r:r+d),lab(q,r===1?2:r-1)])].slice(0,4),say:T(`${n}除以${d}等于${q}余${r}`,`${n} divided by ${d} is ${q} remainder ${r}`),line:`${n} ÷ ${d} = ${q}……${r}`})});
  if(K==='big')loop(()=>{const th=ri(1,9),hu=ri(0,9),te=ri(0,9),on=ri(0,9),n=th*1000+hu*100+te*10+on,f=ri(0,2);
    if(f===0)add('c'+n,{q:eq(T(`${th}个千、${hu}个百、${te}个十和${on}个一`,`${th} thousands, ${hu} hundreds, ${te} tens and ${on} ones`)),ask:T('组成的数是多少？','What is the number?'),a:n,say:`${n}`,line:`= ${n}`});
    else if(f===1)add('h'+n,{q:eq(T(`${n} 的百位上是几？`,`What digit is in the hundreds place of ${n}?`)),ask:T('百位上是几？','Hundreds digit?'),a:hu,say:`${hu}`,line:T(`${n} 百位是 ${hu}`,`${n}: hundreds digit ${hu}`)});
    else{const m=n+pick([1,10,100,1000]);if(m>9999)return;add('m'+n,{q:eq(T(`比 ${n} 多 ${m-n} 的数是？`,`What is ${m-n} more than ${n}?`)),ask:T('是多少？','What number?'),a:m,say:`${m}`,line:`${n} + ${m-n} = ${m}`})}});
  if(K==='mass')choice([['1千克 = （ ）克','1000',['10','100','1000']],['3000克 = （ ）千克','3',['3','30','300']],['一个鸡蛋约重50（ ）','克',['克','千克']],['一袋大米重10（ ）','千克',['克','千克']],['一个苹果约重200（ ）','克',['克','千克']],['小明体重约30（ ）','千克',['克','千克']],['2千克 = （ ）克','2000',['200','2000','20']],['1千克 − 400克 = （ ）克','600',['600','400','1400']],['一块橡皮约重10（ ）','克',['克','千克']],['一个西瓜约重5（ ）','千克',['克','千克']],['500克 + 500克 = （ ）千克','1',['1','10','1000']],['一本书约重300（ ）','克',['克','千克']]]);
  if(K==='combo')choice([['3件上衣，2条裤子，有几种穿法？','6',['5','6','8']],['用 1、2、3 能组成几个不同的两位数（数字不重复）？','6',['3','6','9']],['4个小朋友，每两人握一次手，一共握几次？','6',['4','6','8']],['2种面包，3种饮料，各选一种，有几种选法？','6',['5','6','9']],['3个人排成一排照相，有几种排法？','6',['3','6','9']],['从家到学校有2条路，学校到公园有3条路，从家经学校到公园有几种走法？','6',['5','6','9']]]);
  // ---------- grade 3 ----------
  if(K==='hms')choice([['1分 = （ ）秒','60',['10','60','100']],['1时 = （ ）分','60',['60','100','24']],['2分 = （ ）秒','120',['120','200','62']],['180秒 = （ ）分','3',['3','18','30']],['1时20分 = （ ）分','80',['80','120','70']],['跑50米大约用10（ ）','秒',['秒','分','时']],['看一场电影大约用2（ ）','时',['秒','分','时']],['吃一顿午饭大约用20（ ）','分',['秒','分','时']],['3时 = （ ）分','180',['180','300','36']],['眨一下眼大约用1（ ）','秒',['秒','分','时']],['8:00 到 8:45 经过了（ ）分','45',['45','15','85']],['9:30 到 11:00 经过了（ ）分','90',['90','130','70']]]);
  if(K==='add3'||K==='sub3')loop(()=>{const x=ri(120,899),y=ri(105,K==='add3'?999-x:x-10);if(y<100)return;if(K==='add3')arith(x,'+',y);else arith(x,'−',y)});
  if(K==='times')loop(()=>{const a=ri(2,9),k=ri(2,9),f=ri(0,1);if(f)add('t'+a+'_'+k,{q:eq(T(`${a*k} 是 ${a} 的几倍？`,`${a*k} is how many times ${a}?`)),ask:T('是几倍？','How many times?'),a:k,say:T(`${a*k}是${a}的${k}倍`,`${a*k} is ${k} times ${a}`),line:`${a*k} ÷ ${a} = ${k}`});
    else add('k'+a+'_'+k,{q:eq(T(`${a} 的 ${k} 倍是多少？`,`What is ${k} times ${a}?`)),ask:T('是多少？','What is it?'),a:a*k,say:`${a*k}`,line:`${a} × ${k} = ${a*k}`})});
  if(K==='mul1')loop(()=>{const x=ri(12,L.big?399:99),y=ri(2,9);arith(x,'×',y)});
  if(K==='mul2')loop(()=>{const x=ri(11,49),y=ri(11,29);arith(x,'×',y)});
  if(K==='div1')loop(()=>{const d=ri(2,9),q=ri(L.big?21:11,L.big?199:49);arith(d*q,'÷',d)});
  if(K==='perim')loop(()=>{const l=ri(3,12),w=ri(2,l),sq=R()<.25;const L2=sq?w:l;add(L2+'x'+w,{q:rectSVG(L2,w,T('厘米','cm')),ask:T(sq?'这个正方形的周长是多少厘米？':'这个长方形的周长是多少厘米？','What is the perimeter (cm)?'),a:2*(L2+w),say:`${2*(L2+w)}`,line:`(${L2} + ${w}) × 2 = ${2*(L2+w)}`})});
  if(K==='area')loop(()=>{const l=ri(2,9),w=ri(2,l);add(l+'x'+w,{q:rectSVG(l,w,T('米','m'),en),ask:T('这个长方形的面积是多少平方米？',`What is the area in square units?`),a:l*w,say:`${l*w}`,line:`${l} × ${w} = ${l*w}`})});
  if(K==='frac')loop(()=>{const n=ri(2,8),k=ri(1,n-1);add(k+'/'+n,{q:pieSVG(k,n),ask:T('涂色部分是几分之几？','What fraction is shaded?'),a:`${k}/${n}`,opts:[...new Set([`${k}/${n}`,`${n-k}/${n}`,`${k}/${n+1}`,`${n}/${k}`,`1/${n}`])].filter(x=>x!==`${n}/${k}`||k!==1).slice(0,4),say:T(`${n}分之${k}`,`${k} out of ${n}`),line:`${k}/${n}`})});
  if(K==='dir'){const ani=['🐶','🐱','🐰','🐼','🦊','🐸','🐧','🐵'];Object.keys(compass).forEach((d,i)=>{const [x,y]=compass[d];let g='';for(let r=-1;r<=1;r++)for(let c=-1;c<=1;c++)g+=`<span>${r===0&&c===0?'🏫':(c===x&&r===y?ani[i]:'')}</span>`;
    add(d,{q:`<div class="mgrid">${g}</div>`+small('上北 下南 左西 右东'),ask:`${ani[i]} 在学校的什么方向？`,a:d,opts:[...new Set([d,...sh(Object.keys(compass).filter(z=>z!==d),R).slice(0,3)])],say:d,line:`${ani[i]}在学校的${d}方向`})})}
  if(K==='ymd')choice([['一年有（ ）个月','12',['10','12','52']],['一年有（ ）个大月','7',['5','6','7']],['大月每月有（ ）天','31',['29','30','31']],['小月每月有（ ）天','30',['28','30','31']],['平年的2月有（ ）天','28',['28','29','30']],['闰年全年有（ ）天','366',['364','365','366']],['8月有（ ）天','31',['30','31']],['6月有（ ）天','30',['30','31']],['下午3时用24时计时法是（ ）','15:00',['3:00','13:00','15:00']],['20:00 是晚上（ ）时','8',['8','10','2']],['一个星期有（ ）天','7',['5','7','10']],['2024年是（ ）','闰年',['平年','闰年']]]);
  if(K==='dec')choice([['3元5角 = （ ）元','3.5',['3.5','35','0.35']],['0.6 表示十分之（ ）','6',['6','60','0.6']],['1.2 + 0.5 = （ ）','1.7',['1.7','6.2','17']],['4元8角 = （ ）元','4.8',['4.8','48','0.48']],['5分米 = （ ）米','0.5',['0.5','5','50']],['2.6 − 1.4 = （ ）','1.2',['1.2','1.4','4.0']],['0.9 和 1.1 哪个大？','1.1',['0.9','1.1']],['3.7 + 2.3 = （ ）','6',['5.10','6','6.1']],['7角 = （ ）元','0.7',['0.7','7','0.07']],['1米2分米 = （ ）米','1.2',['1.2','12','1.02']]]);
  if(K==='stat'){const fr=[['🍎','苹果'],['🍌','香蕉'],['🍇','葡萄'],['🍓','草莓']];for(let t=0;t<6;t++){const c=fr.map(()=>ri(2,9));if(new Set(c).size<4){t--;continue}const mi=c.indexOf(Math.max(...c)),f=t%3;
    const q=`<div class="mstat">${fr.map((x,i)=>`<div>${x[0]} ${'■'.repeat(c[i])} <b>${c[i]}</b></div>`).join('')}</div>`;
    if(f===0)add(t,{q,ask:'喜欢哪种水果的人最多？',a:fr[mi][0],opts:fr.map(x=>x[0]),cls:'emo',say:fr[mi][1],line:`${fr[mi][1]}最多`});
    else if(f===1)add(t,{q,ask:`喜欢${fr[0][1]}和${fr[1][1]}的一共有几人？`,a:c[0]+c[1],say:`${c[0]+c[1]}人`,line:`${c[0]} + ${c[1]} = ${c[0]+c[1]}`});
    else add(t,{q,ask:`喜欢${fr[2][1]}的比喜欢${fr[3][1]}的多几人？（可以是负数就选差）`,qsay:`喜欢${fr[2][1]}和${fr[3][1]}的相差几人？`,a:Math.abs(c[2]-c[3]),say:`相差${Math.abs(c[2]-c[3])}人`,line:`相差 ${Math.abs(c[2]-c[3])}`})}}
  // ---------- Singapore (English) ----------
  if(K==='bond')loop(()=>{const m=L.max||10,w=ri(Math.min(5,m),m),a=ri(1,w-1),b=w-a,f=ri(0,2);
    const v=f===0?[ '?',a,b]:f===1?[w,'?',b]:[w,a,'?'];add(v.join('_'),{q:bondSVG(...v),ask:'Find the missing number.',qsay:'Find the missing number in the number bond.',a:f===0?w:f===1?a:b,say:`${a} and ${b} make ${w}`,line:`${a} + ${b} = ${w}`})});
  if(K==='ord'){const ani=['🐶','🐱','🐰','🐼','🦊','🐸','🐧'],ords=['1st','2nd','3rd','4th','5th','6th','7th'];for(let i=0;i<7;i++){const s=sh(ani,R);add(i,{q:pics(s.join(' '))+small('← left　　　right →'),ask:`Which animal is ${ords[i]} from the left?`,a:s[i],opts:sh([s[i],...s.filter(x=>x!==s[i]).slice(0,3)],R),cls:'emo',say:`The ${ords[i]} animal`,line:`${ords[i]}: ${s[i]}`})}
    for(let i=0;i<5;i++){const s=sh(ani,R),k=ri(0,6);add('r'+i,{q:pics(s.join(' '))+small('← left　　　right →'),ask:`What position is ${s[k]} from the left?`,a:ords[k],opts:[...new Set([ords[k],ords[(k+1)%7],ords[(k+6)%7],ords[(k+3)%7]])],say:ords[k],line:`${s[k]} is ${ords[k]}`})}}
  if(K==='mental')loop(()=>{const f=ri(0,3),x=ri(21,89);if(f===0){const y=9;arith(x,'+',y,0,small('Hint: add 10, then subtract 1'))}else if(f===1){arith(x,'−',9,0,small('Hint: subtract 10, then add 1'))}else if(f===2){const y=ri(1,9)*10;if(x+y<=100)arith(x,'+',y,0,small('Hint: add the tens'))}else{const y=ri(1,Math.floor(x/10))*10;arith(x,'−',y,0,small('Hint: subtract the tens'))}});
  if(K==='bar'){const names=['Ali','Mei','Ben','Siti','Kira','Kenneth','Sam','Lily'],things=['stickers','marbles','stamps','beads','cards','shells'];const ops=L.ops||['pw','more','less'];
    loop(()=>{const o=pick(ops),A=pick(names),B=pick(names.filter(x=>x!==A)),th=pick(things),mx=L.max||100;let q,a,line;const lo=Math.max(2,Math.round(mx/10)),half=Math.max(lo+2,Math.floor(mx/2));
      if(o==='pw'){const x=ri(lo,mx-lo-1),y=ri(lo,mx-x);q=`${A} has ${x} ${th}. ${B} has ${y} ${th}. How many ${th} do they have altogether?`;a=x+y;line=`${x} + ${y} = ${a}`;q=barSVG([{label:A,len:x,text:x},{label:B,len:y,text:y}])+`<p class="mword">${q}</p>`}
      else if(o==='more'){const x=ri(lo,half),d=ri(2,Math.max(3,mx-x-1));q=`${A} has ${x} ${th}. ${B} has ${d} more ${th} than ${A}. How many ${th} does ${B} have?`;a=x+d;line=`${x} + ${d} = ${a}`;q=barSVG([{label:A,len:x,text:x},{label:B,len:x+d,text:'?',parts:[x]}])+`<p class="mword">${q}</p>`}
      else if(o==='less'){const x=ri(half,mx),d=ri(2,x-2);q=`${A} has ${x} ${th}. ${B} has ${d} fewer ${th} than ${A}. How many ${th} does ${B} have?`;a=x-d;line=`${x} − ${d} = ${a}`;q=barSVG([{label:A,len:x,text:x},{label:B,len:x-d,text:'?'}])+`<p class="mword">${q}</p>`}
      else if(o==='left'){const x=ri(half,mx),d=ri(2,x-2);q=`${A} had ${x} ${th}. ${A} gave ${d} ${th} to ${B}. How many ${th} does ${A} have left?`;a=x-d;line=`${x} − ${d} = ${a}`;q=barSVG([{label:A,len:x,text:'',parts:[x-d]}])+`<p class="mword">${q}</p>`}
      else if(o==='mult'){const g=ri(2,L.hi||10),e=ri(2,10);q=`There are ${g} boxes. Each box has ${e} ${th}. How many ${th} are there in all?`;a=g*e;line=`${g} × ${e} = ${a}`;q=barSVG([{label:'boxes',len:g*e,text:'?',parts:Array.from({length:g-1},(_,i)=>(i+1)*e)}])+`<p class="mword">${q}</p>`}
      else if(o==='div'){const g=ri(2,L.hi||10),e=ri(2,10);q=`${A} shares ${g*e} ${th} equally among ${g} friends. How many ${th} does each friend get?`;a=e;line=`${g*e} ÷ ${g} = ${a}`;q=barSVG([{label:'total',len:g*e,text:g*e,parts:Array.from({length:g-1},(_,i)=>(i+1)*e)}])+`<p class="mword">${q}</p>`}
      else if(o==='times'){const x=ri(3,12),k=ri(2,5);q=`${A} has ${x} ${th}. ${B} has ${k} times as many ${th} as ${A}. How many ${th} does ${B} have?`;a=x*k;line=`${x} × ${k} = ${a}`;q=barSVG([{label:A,len:x,text:x},{label:B,len:x*k,text:'?',parts:Array.from({length:k-1},(_,i)=>(i+1)*x)}])+`<p class="mword">${q}</p>`}
      add(o+a+A+B,{q,ask:'Draw a bar model in your head, then answer.',qsay:q.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').replace(/^.*?([A-Z][a-z]+ (has|had|shares)|There are)/,'$1'),a,say:`The answer is ${a}`,line})})}
  if(K==='money_en')choice([['$1 = ? cents','100',['10','100','1000']],['50¢ + 50¢ = ?','$1',['$1','$10','$0.50']],['$2.50 + $1.20 = ?','$3.70',['$3.70','$3.50','$4.70']],['$5 − $1.50 = ?','$3.50',['$3.50','$4.50','$3.00']],['$3 = ? cents','300',['30','300','3000']],['250¢ = ?','$2.50',['$25','$2.50','$0.25']],['$1 − 35¢ = ?','65¢',['65¢','75¢','35¢']],['$4.80 + 20¢ = ?','$5',['$5','$4.82','$6']],['$10 − $6.40 = ?','$3.60',['$3.60','$4.60','$4.40']],['A pen costs $2. How much do 4 pens cost?','$8',['$6','$8','$10']]]);
  if(K==='equiv')[[1,2,4],[1,2,6],[1,3,6],[2,3,6],[1,4,8],[3,4,8],[1,2,8],[2,5,10],[1,5,10],[3,5,10]].forEach(([k,n,m],i)=>add(i,{q:`<div style="display:flex;gap:16px;justify-content:center">${pieSVG(k,n,110)}${pieSVG(k*m/n,m,110)}</div>`+eq(`${k}/${n} = ?/${m}`),ask:'Find the missing numerator.',qsay:`${k} over ${n} equals what over ${m}?`,a:k*m/n,say:`${k}/${n} = ${k*m/n}/${m}`,line:`${k}/${n} = ${k*m/n}/${m}`}));
  if(K==='measure_en')choice([['1 m = ? cm','100',['10','100','1000']],['1 km = ? m','1000',['100','1000','10']],['1 kg = ? g','1000',['100','1000','10']],['1 ℓ = ? mℓ','1000',['100','1000','10']],['3 m 20 cm = ? cm','320',['320','302','3200']],['2 kg 500 g = ? g','2500',['2500','2050','250']],['A pencil is about 15 ? long.','cm',['cm','m','km']],['A bag of rice weighs about 5 ?','kg',['g','kg']],['A bottle holds about 1 ? of water.','ℓ',['mℓ','ℓ']],['4000 g = ? kg','4',['4','40','400']]]);
  if(K==='graph_en'){const fr=[['🍎','apples'],['🍐','pears'],['🍊','oranges'],['🍌','bananas']];for(let t=0;t<6;t++){const c=fr.map(()=>ri(2,8));if(new Set(c).size<4){t--;continue}
    const q=`<div class="mstat">${fr.map((x,i)=>`<div>${x[1]}: ${x[0].repeat(c[i])}</div>`).join('')}</div>`+small('Each picture stands for 1 fruit.');const f=t%3,mi=c.indexOf(Math.max(...c));
    if(f===0)add(t,{q,ask:'Which fruit is there the most of?',a:fr[mi][0],opts:fr.map(x=>x[0]),cls:'emo',say:`There are most ${fr[mi][1]}`,line:`Most: ${fr[mi][1]}`});
    else if(f===1)add(t,{q,ask:`How many ${fr[0][1]} and ${fr[1][1]} are there altogether?`,a:c[0]+c[1],say:`${c[0]+c[1]}`,line:`${c[0]} + ${c[1]} = ${c[0]+c[1]}`});
    else add(t,{q,ask:`What is the difference between the number of ${fr[2][1]} and ${fr[3][1]}?`,a:Math.abs(c[2]-c[3]),say:`${Math.abs(c[2]-c[3])}`,line:`difference ${Math.abs(c[2]-c[3])}`})}}
  if(K==='time_en')loop(()=>{const h=ri(1,12),m=L.half?ri(0,1)*30:ri(0,11)*5,lab=(H,M)=>`${H}:${String(M).padStart(2,'0')}`;add(h+'_'+m,{q:clockSVG(h,m),ask:'What time is it?',a:lab(h,m),opts:[...new Set([lab(h,m),lab((h%12)+1,m),lab(h,(m+30)%60),lab(((h+10)%12)+1,m)])].slice(0,4),say:lab(h,m),line:lab(h,m)})});
  return out.slice(0,Math.max(N,out.length>N?N:out.length));
}
window.MATH={items};
})();
