// Shunting-yard spreadsheet evaluator.
import fs from "node:fs"
var M=Math,F=M.floor,T=c=>{throw{c}},VL="#VALUE!",NA="#N/A",NU="#NUM!",DV="#DIV/0!",RF="#REF!",NM="#NAME?",CC="#CIRC!",
iE=v=>v&&v.e,isN=v=>typeof v=="number",TS=v=>typeof v=="string",
ty=v=>{if(iE(v))T(v.e);return typeof v},
tn=v=>{var t=ty(v);if(t=="number")return v;if(t=="boolean")return v?1:0;if(v===null)return 0;if(t=="string"){var m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?Number(m[1])/(m[2]?100:1):T(VL)}T(VL)},
tt=v=>{var t=ty(v);return t=="string"?v:v===null?"":t=="boolean"?v?"TRUE":"FALSE":t=="number"?String(+v.toPrecision(15)):T(VL)},
tb=v=>{var t=ty(v);if(t=="boolean")return v;if(v===null)return false;if(t=="number")return v!==0;if(t=="string")return{"TRUE":true,"FALSE":false}[v.toUpperCase()]??T(VL);T(VL)},
ti=v=>M.trunc(tn(v)),P=o=>o=="&"?2:"+-".includes(o)?3:"*/".includes(o)?4:o=="^"?5:1,
pf=s=>{var A=s.match(/\d+(\.\d+)?|"(?:[^"]|"")*"|[A-Za-z_$][\w.$:]*|<>|<=|>=|\S/g),S=[],O=[],ex=true,fd=e=>{var r=O.pop();O.push(e[0]==9?[...r,[9]]:[...O.pop(),...r,[7,e[0]]])},pp=p=>{while(S.length&&S.at(-1)[1]>=p)fd(S.pop())}
for(let i=0;i<A.length;i++){var w=A[i],c=w[0];let k=null
if(/\d/.test(c))k=[0,+w];
else if(c=='"')k=[1,w.slice(1,-1).replaceAll('""','"')];
else if(/[\w$]/.test(c)){var m=/^([A-Za-z])(\d+)(?::([A-Za-z])(\d+))?$/.exec(w.replaceAll("$",""));
if(m){var a=m[1].charCodeAt(0)-64,b=+m[2];k=m[3]?[3,a,b,m[3].charCodeAt(0)-64,+m[4]]:[2,a,b]}
else{var u=w.toUpperCase();if(A[i+1]=="("){S.push({f:u,p:O.length});i++;ex=true;continue}k=u=="TRUE"||u=="FALSE"?[6,u=="TRUE"]:[4,u]}}
if(k){O.push([k]);ex=false;continue}
if(w=="("||w==","){if(w=="(")S.push(1);else pp(0);ex=true}
else if(w==")"){pp(0);var o=S.pop();if(o.f)O.push([[10,o.f,O.splice(o.p)]]);ex=false}
else if(w=="%"){pp(7);O.push([...O.pop(),[8]]);ex=false}
else if(ex&&(w=="-"||w=="+")){if(w=="-")S.push([9,7])}
else{pp(P(w));S.push([w,P(w)]);ex=true}}
for(let e;e=S.pop();)if(Array.isArray(e))fd(e);return O[0]||[]},
TR=f=>{if(f.length!=1)return null;var t=f[0];if(t[0]==2)return[t[1],t[2],t[1],t[2]];if(t[0]==3)return[M.min(t[1],t[3]),M.min(t[2],t[4]),M.max(t[1],t[3]),M.max(t[2],t[4])];return null},
cmp=(a,b)=>{var k=v=>isN(v)?0:TS(v)?1:2,ra=k(a),rb=k(b);if(ra!=rb)return ra<rb?-1:1;if(TS(a)){var x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}if(ra==2)return a==b?0:a?1:-1;return a<b?-1:a>b?1:0},
cl,mm,cc,stk,rn=(c,r)=>String.fromCharCode(64+c)+r,
cv=ref=>{if(mm[ref]!==undefined)return mm[ref];var e=cl[ref],i=stk.indexOf(ref),v;if(!e)return null;if(i>=0){stk.slice(i).forEach(x=>cc[x]=1);T(CC)}stk.push(ref);try{v=R(e.frag)}catch(e){v={e:e.c||VL}}stk.pop();if(cc[ref])v={e:CC};if(v==null)v=0;mm[ref]=v;return v},
rc=t=>{var g=TR(t),L=[];if(!g)return null;for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++)L.push(cv(rn(c,r)));return L},
agg=(A,m)=>{var N=[],ps=[],v;for(var t of A){var u=rc(t);if(u)for(var v of u){if(m==2){if(isN(v))N.push(1)}else{if(iE(v))T(v.e);if(m==4)ps.push(tt(v));else if(isN(v))N.push(v)}}else{if(m==4)ps.push(tt(R(t)));else if(m==2){try{v=R(t)}catch(e){v={e:e.c||VL}}if(!iE(v)){if(isN(v)||typeof v=="boolean")N.push(1);else if(TS(v))try{tn(v);N.push(1)}catch{}}}else N.push(tn(R(t)))}}if(m==4)return ps.join("");if(m==2)return N.length;if(m==3)return N;var s=N.reduce((a,n)=>a+n,0);if(!isFinite(s))T(NU);return m==1?N.length?s/N.length:T(DV):s},
sl=(A,l)=>{if(!A.length||A.length>2)T(VL);var s=tt(R(A[0])),n=A.length==2?ti(R(A[1])):1;if(n<0)T(VL);return l?s.slice(0,n):n==0?"":s.slice(-n)},
LQ=(A,m)=>{if(A.length<(m?2:3)||A.length>(m?3:4))T(VL)
var v=R(A[0]),y,k;if(iE(v))T(v.e);if(v===null)T(NA);var g=TR(A[1])||T(VL)
if(m==0){k=ti(R(A[2]));y=A.length==4?tb(R(A[3]))?1:0:1;if(k<1)T(VL);if(k>g[2]-g[0]+1)T(RF)}
else{y=A.length==3?M.sign(ti(R(A[2]))):1;if(g[3]>g[1]&&g[2]>g[0])T(NA)}
var u=m==0?rc([[3,g[0],g[1],g[0],g[3]]]):rc(A[1]),q=i=>m==0?cv(rn(g[0]+k-1,g[1]+i)):i+1,h=-1
for(let i=0;i<u.length;i++){var e=u[i];if(e===null||iE(e)||typeof e!=typeof v)continue;var c=cmp(e,v);if(y==0){if(c==0)return q(i)}else if(y==1){if(c<=0)h=i;else break}else{if(c>=0)h=i;else break}}
if(h<0)T(NA);return q(h)},
FN={SUM:A=>agg(A,0),AVERAGE:A=>agg(A,1),COUNT:A=>agg(A,2),CONCAT:A=>agg(A,4),
MIN:A=>{var N=agg(A,3);return N.length?M.min(...N):0},MAX:A=>{var N=agg(A,3);return N.length?M.max(...N):0},
IF:A=>{if(A.length<2||A.length>3)T(VL);return tb(R(A[0]))?R(A[1]):A.length==3?R(A[2]):false},
VLOOKUP:A=>LQ(A,0),MATCH:A=>LQ(A,1),
INDEX:A=>{if(A.length<2||A.length>3)T(VL);var g=TR(A[0])||T(VL),h=g[3]-g[1]+1,w=g[2]-g[0]+1,r=ti(R(A[1])),c=1;if(A.length==3)c=ti(R(A[2]));else if(h==1&&w>1){c=r;r=1}if(r<1||c<1)T(VL);if(r>h||c>w)T(RF);return cv(rn(g[0]+c-1,g[1]+r-1))},
LEFT:A=>sl(A,true),RIGHT:A=>sl(A,false),
LEN:A=>{if(A.length!=1)T(VL);return tt(R(A[0])).length},
DATE:A=>{if(A.length!=3)T(VL);let[y,m,d]=A.map(t=>R(t)).map(ti);if(y<1900||y>9999)T(NU);y+=F((m-1)/12);m=((m-1)%12+12)%12+1;var w=m<=2?y-1:y,a=F(w/400),e=w-a*400,p=m>2?m-3:m+9,s=a*146097+e*365+F(e/4)-F(e/100)+F((153*p+2)/5)+d-693900;if(s<61||s>2958465)T(NU);return s},
YEAR:A=>dp(A,0),MONTH:A=>dp(A,1),DAY:A=>dp(A,2)},
dp=(A,w)=>{if(A.length!=1)T(VL);var s=F(tn(R(A[0]))),z=s+693899,a=F(z/146097),o=z-a*146097,y=F((o-F(o/1460)+F(o/36524)-F(o/146096))/365),j=o-(365*y+F(y/4)-F(y/100)),p=F((5*j+2)/153),d=j-F((153*p+2)/5)+1,m=p+(p<10?3:-9);if(s<61||s>2958465)T(NU);return[y+a*400+(m<=2?1:0),m,d][w]},
R=frag=>{var S=[];for(var t of frag){var k=t[0];if(k<=1||k==6)S.push(t[1]);else if(k==4)T(NM);
else if(k==2){var v=cv(rn(t[1],t[2]));S.push(iE(v)?T(v.e):v)}
else if(k==3)S.push({e:VL});else if(k==8||k==9){var n=tn(S.pop());S.push(k==8?n/100:n==0?0:-n)}
else if(k==7){var b=S.pop(),a=S.pop(),o=t[1];if(iE(a))T(a.e);if(iE(b))T(b.e)
if(o=="&")S.push(tt(a)+tt(b));
else if(P(o)==1){if(a===null)a=b===null?0:isN(b)?0:TS(b)?"":false;if(b===null)b=isN(a)?0:TS(a)?"":false;var c=cmp(a,b);S.push({"=":c==0,"<>":c!=0,"<":c<0,">":c>0,"<=":c<=0,">=":c>=0}[o])}
else{var x=tn(a),y=tn(b),r;if(o=="/"){if(y==0)T(DV);r=x/y}else if(o=="^"){if(x==0&&y==0)T(NU);if(x==0&&y<0)T(DV);r=M.pow(x,y);if(isNaN(r))T(NU)}else r=o=="+"?x+y:o=="-"?x-y:x*y;if(!isFinite(r))T(NU);S.push(r)}}
else if(k==10){var f=FN[t[1]];S.push(f?f(t[2]):T(NM))}}return S.at(-1)},
inDir=process.env.MAKEFUN_INPUT_DIR||"/input",outDir=process.env.MAKEFUN_OUTPUT_DIR||"/output"
for(var id of fs.readdirSync(inDir)){
cl={};mm={};cc={};stk=[];var order=[]
for(var line of fs.readFileSync(inDir+"/"+id+"/workbook.txt","utf8").split("\n")){if(!line)continue;var[r,x]=line.split("\t")
if(x[0]=="="){cl[r]={frag:pf(x.slice(1))};order.push(r)}
else{var v=x[0]=="'"?x.slice(1):{"TRUE":true,"FALSE":false}[x]??(/^-?\d+(\.\d+)?$/.test(x)?+x:x);mm[r]=v}}
var lines=order.map(ref=>{var v=cv(ref);return ref+"\t"+(iE(v)?v.e:v===true?"TRUE":v===false?"FALSE":TS(v)?JSON.stringify(v):String(v))})
fs.mkdirSync(outDir+"/"+id,{recursive:true});fs.writeFileSync(outDir+"/"+id+"/values.txt",lines.length?lines.join("\n")+"\n":"")}
