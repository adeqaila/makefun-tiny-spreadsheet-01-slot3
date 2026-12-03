import{readFileSync as a,writeFileSync as b,mkdirSync as c}from'node:fs';
import{join as d}from'node:path';
const E=e=>({e}),I=v=>v&&typeof v==='object',Q=v=>({number:0,string:1})[typeof v]??2,H=Date.UTC(1900,2,1),V0='#VALUE!',NU='#NUM!',NA='#N/A',DV='#DIV/0!',RF='#REF!',NM='#NAME?';
function N(v){if(v===null)return 0;if(typeof v==='number')return v;if(typeof v==='boolean')return v?1:0;if(I(v))return v;const m=v.match(/^\s*([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)(%?)\s*$/);if(!m)return E(V0);return +m[1]/(m[2]?100:1);}
const T=v=>v===null?'':typeof v==='string'?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):I(v)?v:''+(+v.toPrecision(15));
const B=v=>v===null?false:typeof v==='boolean'?v:typeof v==='number'?!!v:I(v)?v:(v=v.toLowerCase())==='true'?true:v==='false'?false:E(V0);
const F=v=>v===null?'0':I(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):''+v;
function O(a,b){if(typeof a==='string'){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;}
function Z(v,t){return v===null?(typeof t==='number'?0:typeof t==='string'?'':false):v;}
function C(a,b,op){if(I(a))return a;if(I(b))return b;const x=Z(a,b),y=Z(b,a),u=Q(x),v=Q(y),k=u!==v?(u<v?-1:1):O(x,y);return{'=':k===0,'<>':k!==0,'<':k<0,'>':k>0,'<=':k<=0,'>=':k>=0}[op];}
function A(o,a,b){const x=N(a);if(I(x))return x;const y=N(b);if(I(y))return y;let r;if(o==='/'){if(y===0)return E(DV);r=x/y;}else if(o==='^'){if(x===0&&y<=0)return E(y===0?NU:DV);r=x**y;}else r={'+':x+y,'-':x-y,'*':x*y}[o];return isFinite(r)?r:E(NU);}
const D=(y,m,d)=>((Date.UTC(y,m-1,d)-H)/86400000|0)+61;
let s='',p=0,RL=[],RG={};
function w(){while(s[p]===' ')p++;}
function f(x,k){s=x;p=0;RG[k]=RL=[];return pC();}
function pC(){let l=pA();for(;;){w();const m=s.slice(p).match(/^(<=|>=|<>|=|<|>)/);if(!m)break;p+=m[0].length;l=['cmp',m[0],l,pA()];}return l;}
function bl(nx,ops){let l=nx();for(w();ops.includes(s[p]);w()){l=['op',s[p++],l,nx()];}return l;}
function pA(){let l=pM();for(;;){w();const c=s[p];if(c==='&'||c==='+'||c==='-'){p++;l=c==='&'?['cat',l,pA()]:['op',c,l,pM()];}else break;}return l;}
function pM(){return bl(pP,'*/');}
function pP(){return bl(pU,'^');}
function pU(){w();const c=s[p];if(c==='-'||c==='+'){p++;const n=pU();return c==='-'?['neg',n]:n;}let n=pR();for(w();s[p]==='%';w()){p++;n=['pct',n];}return n;}
function pS(){const m=s.slice(p).match(/^"((?:""|[^"])*)"/);p+=m[0].length;return m[1].replace(/""/g,'"');}
function pr(){if(s[p]==='$')p++;const L=s.slice(p).match(/^[A-Za-z]*/)[0];p+=L.length;if(s[p]==='$')p++;const d=s.slice(p).match(/^\d*/)[0];p+=d.length;return[L.length===1&&d?(L.charCodeAt(0)|32)-97:-1,d?+d-1:-1,L,d];}
function pR(){const c=s[p];if(c==='('){p++;const n=pC();w();if(s[p]===')')p++;return n;}if(c==='"')return pS();if(/\d/.test(c)){const m=s.slice(p).match(/^\d*\.?\d*/)[0];p+=m.length;return +m;}if(/[A-Z$]/i.test(c)){const[col,row,L,d]=pr();if(col>=0){w();if(s[p]===':'){p++;w();const[c2,r2]=pr();if(c2>=0){const nd=['rng',col,row,c2,r2];RL.push(...G(nd));return nd;}}RL.push(col+','+row);return['ref',col,row];}const wd=(L+d).toUpperCase();w();if(s[p]==='('){p++;const ag=[];for(;s[p]!==')';p++){ag.push(pC());if(s[p]!==',')break;}w();if(s[p]===')')p++;return['call',wd,ag];}if(wd==='TRUE'||wd==='FALSE')return wd==='TRUE';}return E(NM);}
function G(n){let a,b,c,d;if(n[0]==='ref')a=c=n[1],b=d=n[2];else if(n[0]==='rng'){a=Math.min(n[1],n[3]);c=Math.max(n[1],n[3]);b=Math.min(n[2],n[4]);d=Math.max(n[2],n[4]);}else return null;const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(x+','+r);o.w=c-a+1;o.h=d-b+1;o.c=a;o.r=b;return o;}
function L(v,k,t,g){let b=-1;for(let i=0;i<k.length;i++){const y=g(k[i]);if(y===null||I(y)||typeof y!==typeof v)continue;const c=O(y,v);if(t===0){if(c===0)return i;}else if(t*c<=0)b=i;else break;}return b;}
function solve(wb){
const ce={},od=[];RG={};
for(const line of wb.split('\n')){if(!line)continue;const[rr,ct]=line.split('\t'),u=ct.toUpperCase(),k=(rr.charCodeAt(0)|32)-97+','+(rr.slice(1)-1);od.push([k,rr]);ct[0]==='='?ce[k]=f(ct.slice(1),k):ct[0]==="'"?ce[k]=ct.slice(1):u==='TRUE'?ce[k]=true:u==='FALSE'?ce[k]=false:/^-?\d+(\.\d+)?$/.test(ct)?ce[k]=+ct:ce[k]=ct;}
const cy={};
for(const z of Object.keys(RG)){const sn={},st=[...(RG[z]||[])];while(st.length){const x=st.pop();if(x===z){cy[z]=1;break;}if(sn[x])continue;sn[x]=1;for(const y of RG[x]||[])if(RG[y]!==undefined)st.push(y);}}
const mm={};
function g(k){if(k in mm)return mm[k];const v=cy[k]?E('#CIRC!'):ce[k]!==undefined?e(ce[k]):null;return mm[k]=v;}
function e(n){if(typeof n!='object')return n;const U=(i,j,f)=>{const a=e(n[i]);if(I(a))return a;const b=e(n[j]);if(I(b))return b;return f(a,b);};switch(n[0]){case 'ref':return g(n[1]+','+n[2]);case 'rng':return E(V0);case 'neg':case 'pct':{const v=N(e(n[1]));return I(v)?v:n[0]==='neg'?-v:v/100;}case 'op':return U(2,3,(a,b)=>A(n[1],a,b));case 'cat':return U(1,2,(a,b)=>T(a)+T(b));case 'cmp':return U(2,3,(a,b)=>C(a,b,n[1]));case 'call':return K(n[1],n[2]);}return E(NM);}
const Y=ag=>ag.flatMap(a=>{const cs=G(a);return cs?cs.map(k=>[g(k),1]):[[e(a),0]];});
function J(a){const v=N(e(a));return I(v)?v:Math.trunc(v);}
function K(nm,ag){const n=ag.length;switch(nm){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{if(n<1)return E(V0);const vs=[];for(let[v,r]of Y(ag)){if(I(v))return v;if(!r)v=N(v);if(I(v))return v;if(typeof v==='number')vs.push(v);}if(nm==='MIN'||nm==='MAX')return vs.length?Math[nm==='MIN'?'min':'max'](...vs):0;const s=vs.reduce((a,b)=>a+b,0);if(!isFinite(s))return E(NU);return nm==='SUM'?s:vs.length?s/vs.length:E(DV);}
case 'COUNT':{if(n<1)return E(V0);let c=0;for(const[v,r]of Y(ag)){if(I(v))continue;if(typeof v==='number')c++;else if(!r&&(typeof v==='boolean'||typeof v==='string'&&!I(N(v))))c++;}return c;}
case 'CONCAT':{if(n<1)return E(V0);let s='';for(const[v]of Y(ag)){if(I(v))return v;s+=T(v);}return s;}
case 'IF':{if(n<2||n>3)return E(V0);const c=B(e(ag[0]));if(I(c))return c;if(c)return e(ag[1]);return n===3?e(ag[2]):false;}
case 'VLOOKUP':{if(n<3||n>4)return E(V0);const vl=e(ag[0]);if(I(vl))return vl;if(vl===null)return E(NA);const t=G(ag[1]);if(!t)return E(V0);const ci=J(ag[2]),ap=n===4?B(e(ag[3])):true;if(I(ci))return ci;if(I(ap))return ap;if(ci<1)return E(V0);if(ci>t.w)return E(RF);const h=L(vl,G(['rng',t.c,t.r,t.c,t.r+t.h-1]),ap?1:0,g);if(h<0)return E(NA);return g((t.c+ci-1)+','+(t.r+h));}
case 'INDEX':{if(n<2||n>3)return E(V0);const t=G(ag[0]);if(!t)return E(V0);const a1=J(ag[1]);if(I(a1))return a1;let rw=1,cl2=a1;if(n===2){if(t.h!==1||t.w<=1){rw=a1;cl2=1;}}else{rw=a1;cl2=J(ag[2]);if(I(cl2))return cl2;}if(rw<1||cl2<1)return E(V0);if(rw>t.h||cl2>t.w)return E(RF);return g((t.c+cl2-1)+','+(t.r+rw-1));}
case 'MATCH':{if(n<2||n>3)return E(V0);const vl=e(ag[0]);if(I(vl))return vl;if(vl===null)return E(NA);const t=G(ag[1]);if(!t)return E(V0);const v=n===3?J(ag[2]):1;if(I(v))return v;const ty=v===0?0:v<0?-1:1;if(t.h>1&&t.w>1)return E(NA);const h=L(vl,t,ty,g);return h<0?E(NA):h+1;}
case 'LEFT':case 'RIGHT':{if(n<1||n>2)return E(V0);const t=T(e(ag[0]));if(I(t))return t;let m=1;if(n===2){m=J(ag[1]);if(I(m))return m;}if(m<0)return E(V0);return nm==='LEFT'?t.slice(0,m):m===0?'':t.slice(-m);}
case 'LEN':{if(n!==1)return E(V0);const t=T(e(ag[0]));if(I(t))return t;return t.length;}
case 'DATE':{if(n!==3)return E(V0);const y=J(ag[0]),mo=J(ag[1]),d=J(ag[2]);if(I(y))return y;if(I(mo))return mo;if(I(d))return d;if(y<1900||y>9999)return E(NU);const s=D(y,mo,d);if(s<61||s>2958465)return E(NU);return s;}
case 'YEAR':case 'MONTH':case 'DAY':{if(n!==1)return E(V0);const s=N(e(ag[0]));if(I(s))return s;const v=Math.floor(s);if(v<61||v>2958465)return E(NU);const dt=new Date(H+(v-61)*86400000);return nm==='YEAR'?dt.getUTCFullYear():nm==='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate();}
default:return E(NM);}}
return od.reduce((o,[k,rr])=>RG[k]?o+rr+'\t'+F(g(k))+'\n':o,'');}
const IN=process.env.MAKEFUN_INPUT_DIR||'/input',OUT=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(let i=1;i<=10;i++){const id='i0'+(i<10?'0'+i:i);try{const wb=a(d(IN,id,'workbook.txt'),'utf8');c(d(OUT,id),{recursive:true});b(d(OUT,id,'values.txt'),solve(wb));}catch{}}
