/* يراجع إجابات math/moasser: node tools/check-moasser-math.js */
const path=require('path');const fs=require('fs'),vm=require('vm');const D=path.join(__dirname,'../math/moasser/');
global.window=global;const src=fs.readFileSync(path.join(__dirname,'../shared/moasser.js'),'utf8');vm.runInThisContext(src);
for(const f of ['auto','cum1','cum2','month','rev1','rev2','ex1','ex2'])vm.runInThisContext(fs.readFileSync(D+f+'.js','utf8'),{filename:f});
const N=s=>String(s).replace(/,(?=\d{3})/g,'').replace(/[ .]/g,'').replace(/s$/,'').toLowerCase();
let n=0,none=[],bad=[],v=0;const cnt={};
for(const s of MO.sets){cnt[s.g]=(cnt[s.g]||0)+s.n;let fig=null;for(const q of s.b){if(q.k==='I'){fig=q.t;continue}if(!q.n)continue;q.fig=fig;fig=null;n++;
 const id=s.id+':'+q.n+' '+(q.q||'').slice(0,110);
 if(q.k==='?'){if(q.a<0||q.o.length<3||new Set(q.o).size!==q.o.length)bad.push('OPT '+id)}
 if(q.k==='B'){const b=(q.q.match(/___/g)||[]).length;if(b&&b!==q.a.length||!b&&q.a.length!==1||q.a.some(x=>!x.length))bad.push('BLANKS '+id+' '+b+' '+q.a.length)}
 let r;try{r=MO.auto(q)}catch(e){bad.push('ERR '+id+e.message);continue}
 if(!q.ara&&!MO.autoAr(q))none.push(id);
 if(r&&r.val!==undefined&&r.val!==null){v++;const a=q.k==='?'?[q.o[q.a]]:q.a.map(x=>x[0]);const alts=q.k==='?'?[[q.o[q.a]]]:q.a;const vals=Array.isArray(r.val)?r.val:[r.val];
  if(!(vals.length===alts.length&&vals.every((x,i)=>alts[i].some(y=>N(y)===N(x)||N(y).replace(/[a-z²]+$/,'')===N(x)))))bad.push('VAL '+id+' => '+alts.map(x=>x[0]).join(';')+' | auto '+vals)}
 // equations inside Arabic solution
 if(q.ara){const t=q.ara.replace(/،/g,' ; ');for(const m of t.matchAll(/([\d(][\d,\s()+×÷−]*[+×÷−][\d,\s()+×÷−]*[\d)])((?: = (?:[\d,]*\d)(?:\s*[+×÷−]\s*[\d,]*\d)*)+)/g)){const L=MO.evalExpr(m[1].replace(/,/g,''));for(const p of m[2].split(' = ').filter(Boolean)){const R=MO.evalExpr(p.replace(/,/g,''));if(L!==null&&R!==null&&L!==R)bad.push('EQ '+s.id+':'+q.n+' '+m[0])}}
  // answers appear in the explanation
  if(process.argv[2]&&q.k==='B'&&q.arq)for(const x of q.a){if(!x.some(y=>q.ara.includes(y)))console.log('ANS? '+s.id+':'+q.n,x[0],'|',q.ara)}}
}}
console.log(n,cnt,'auto-verified',v);console.log('BAD',bad.length);console.log(bad.join('\n'));console.log('NONE',none.length);console.log(none.join('\n'));
