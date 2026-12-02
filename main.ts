import fs from"node:fs";
const E=x=>({e:"#"+x}),I=x=>x?.e,U="TRUE",O="FALSE",$=isFinite,D=E("DIV/0!"),V=E("VALUE!"),R=E("REF!"),m=E("NAME?"),z=E("N/A"),w=E("NUM!"),y=E("CIRC!");
const FN={SUM:0,AVERAGE:0,MIN:0,MAX:0,COUNT:0,CONCAT:0,IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,YEAR:11,MONTH:11,DAY:11,DATE:33};
const LV={"&":1,"+":2,"-":2,"*":3,"/":3,"^":4};
let k,p;
function H(){if(k[p]!=")")throw 0;p++}
function P(s){try{k=s.match(/"([^"]|"")*"|\d+\.?\d*|[A-Z$]+\d*|<>|<=|>=|\S/gi);p=0;let a=X(0);if(p-k.length)throw 0;return a}catch{return["e",V]}}
function X(m){let t=k[p],l,L;
if(t=="+"||t=="-"){p++;l=t=="+"?X(5):["-",X(5)]}else{l=A();while(k[p]=="%"){p++;l=["%",l]}}for(;;){t=k[p];L=LV[t];if(L==null&&/^[=<>]/.test(t))L=0;if(t==null||L==null||L<m)break;p++;l=["o",t,l,L==4?X(5):X(L+1)]}return l}
function A(){let t=k[p++];if(!t)throw 0;
if(t[0]=='"')return["s",t.slice(1,-1).replaceAll('""','"')];
if(/\d/.test(t[0]))return["n",+t];
if(/[A-Za-z$]/.test(t[0])){let u=t.replace(/\$/g,"").toUpperCase();
if(/\d/.test(u)){if(k[p]==":"){p++;let v=k[p++]||"";let w=v.replace(/\$/g,"").toUpperCase();if(!/^[A-Z]+\d+$/.test(w))throw 0;return["r",u,w]}return["c",u]}
if(k[p]=="("){p++;let g=[];if(k[p]!=")")for(;;){g.push(X(0));if(k[p]!=",")break;p++}H();return u in FN?["f",u,g]:["u",u,g]}
if(u==U||u==O)return["b",u==U];return["e",m]}
if(t=="("){let e=X(0);H();return e}throw 0}
function N(v){if(I(v))throw v;if(v==null)return 0;if(typeof v!="string")return+v;let m=/^([+-]?(\d*\.?\d+)(e[+-]?\d+)?)(%)?$/i.exec(v.trim());if(!m)throw V;return m[4]?+m[1]/100:+m[1]}
function T(v){return typeof v=="string"?v:v==null?"":v===+v?""+(+v.toPrecision(15)):[O,U][+v]}
function B(v){if(I(v))throw v;if(typeof v!="string")return v==null?!1:!!v;if(/^(true|false)$/i.test(v))return/^t/i.test(v);throw V}
function J(v){return Math.trunc(N(v))}
function K(v){return v===+v?0:v===!0||v===!1?2:1}
function C(a,b){a??=[0,"",!1][K(b)];b??=[0,"",!1][K(a)];let r=K(a)-K(b);if(r)return r>0?1:-1;if(typeof a=="string")a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
function L(v,c,t){let b=0;for(let i=0;i<c.length;i++){let x=c[i];if(x==null||I(x)||K(x)!=K(v))continue;let q=C(x,v);if(!t&&!q)return i+1;if(t){if(q*t>0)break;b=i+1}}return b}
function PR(k){let c=0,i=0;while(/[A-Z]/.test(k[i]))c=c*26+k.charCodeAt(i++)-64;return[c-1,+k.slice(i)]}
function KC(c,r){let s="";for(;c>=0;c=(c/26|0)-1)s=String.fromCharCode(65+c%26)+s;return s+r}
function RC(a,b){let[A1,A2]=PR(a),[B1,B2]=PR(b);return[A1<B1?A1:B1,A2<B2?A2:B2,A1>B1?A1-B1+1:B1-A1+1,A2>B2?A2-B2+1:B2-A2+1]}
function W(q){let o=[];for(let r=q[1];r<q[1]+q[3];r++)for(let c=q[0];c<q[0]+q[2];c++)o.push(KC(c,r));return o}
function S(ls){let cl={},od=[];
for(let ln of ls){let[r,ct]=ln.split("\t");if(ct==null)continue;
if(ct[0]=="="){cl[r]=P(ct.slice(1));od.push(r)}else cl[r]=ct[0]=="'"?ct.slice(1):ct==U?!0:ct==O?!1:/^-?\d*\.?\d+$/.test(ct)?+ct:ct}
function G(n,o){if(n[0]=="c")o.push(n[1]);else if(n[0]=="r")o.push(...W(RC(n[1],n[2])));else for(let c of n)Array.isArray(c)&&G(c,o)}
let ed={};
for(let r of od){let o=[];G(cl[r],o);ed[r]=o.filter(k=>Array.isArray(cl[k]))}
let cy={};
function cyc(t,r,sn){return ed[r].some(x=>x==t||!sn[x]&&(sn[x]=1,cyc(t,x,sn)))}
for(let r of od)cy[r]=cyc(r,r,{})
function gc(r){let c=cl[r];if(!Array.isArray(c))return c;try{return cl[r]=cy[r]?y:ev(c)}catch(e){return cl[r]=e?.e?e:V}}
function rn(n){return"cr".includes(n[0])}
function RK(n){if(!rn(n))throw V;return rr(n)}
function rc(n){return n[0]=="c"?[gc(n[1])]:W(RC(n[1],n[2])).map(gc)}
function rr(n){if(n[0]=="c"){let A=PR(n[1]);return[...A,1,1]}return RC(n[1],n[2])}
function ev(n){let k=n[0];
if(k=="e")throw n[1];
if(k=="c"){let v=gc(n[1]);if(I(v))throw v;return v}
if(k=="r")throw V;
if(k<"0"){let x=N(ev(n[1]));let r=k=="%"?x/100:-x;if(!$(r))throw w;return r||0}
if(n[2]==null)return n[1];
if(k=="o"){let o=n[1],l=ev(n[2]),r=ev(n[3]);
if((LV[o]||0)<2){if(o=="&")return T(l)+T(r);let c=C(l,r);return eval("c"+(o=="="?"==":o=="<>"?"!=":o)+"0")}
let a=N(l),b=N(r);if(o=="/"&&b==0)throw D;if(o=="^"&&a==0&&(b==0||b<0))throw b==0?w:D;
let s=eval("a"+(o=="^"?"**":o)+"b");if(!$(s))throw w;return s||0}
if(k=="u")throw m;
return F(n[1],n[2])}
function F(n,g){let A=FN[n];if(A&&(g.length<(A/10|0)||g.length>A%10))throw V;
if(n=="SUM"||n=="AVERAGE"||n=="MIN"||n=="MAX"){let q=[],s=0;for(let a of g){if(rn(a))for(let v of rc(a)){if(I(v))throw v;if(v===+v){q.push(v);s+=v}}else{let v=N(ev(a));q.push(v);s+=v}}
if(n=="SUM"){if(!$(s))throw w;return s}if(n=="AVERAGE"){if(!q.length)throw D;if(!$(s))throw w;return s/q.length}
return q.length?Math[n=="MIN"?"min":"max"](...q):0}
if(n=="COUNT"){let c=0;for(let a of g){if(rn(a)){for(let v of rc(a))if(v===+v)c++}else{try{let v=ev(a);if(v===+v||v===!0||v===!1)c++;else if(v!==+v&&v!=null){N(v);c++}}catch{}}}return c}
if(n=="IF")return B(ev(g[0]))?ev(g[1]):g[2]?ev(g[2]):!1;
if(n=="VLOOKUP"){let v=ev(g[0]);if(v==null)throw z;let col=J(ev(g[2]));let ap=g[3]?B(ev(g[3])):!0;let q=RK(g[1]);if(col<1||col>q[2])throw col<1?V:R;let f=rc(g[1]).filter((_,i)=>!(i%q[2]));let ps=L(v,f,ap?1:0);if(!ps)throw z;return gc(KC(q[0]+col-1,q[1]+ps-1))}
if(n=="INDEX"){let q=RK(g[0]),rw=J(ev(g[1])),cl2=g[2]?J(ev(g[2])):1;if(!g[2]&&q[3]==1&&q[2]>1){cl2=rw;rw=1}if(rw<1||cl2<1)throw V;if(rw>q[3]||cl2>q[2])throw R;return gc(KC(q[0]+cl2-1,q[1]+rw-1))}
if(n=="MATCH"){let v=ev(g[0]);if(v==null)throw z;let t=g[2]?J(ev(g[2])):1;let q=RK(g[1]);if(q[3]>1&&q[2]>1)throw z;let ps=L(v,rc(g[1]),t);if(!ps)throw z;return ps}
if(n=="CONCAT"){let s="";for(let a of g){if(rn(a))for(let v of rc(a)){if(I(v))throw v;s+=T(v)}else s+=T(ev(a))}return s}
if(n=="LEFT"||n=="RIGHT"){let s=T(ev(g[0])),nn=g[1]?J(ev(g[1])):1;if(nn<0)throw V;return n=="LEFT"?s.slice(0,nn):s.slice(-nn||s.length)}
if(n=="LEN")return T(ev(g[0])).length;
if(n=="DATE"){let[y,m,d]=g.map(a=>J(ev(a)));if(y<1900||y>9999)throw w;let s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;if(!$(s)||s<61||s>2958465)throw w;return s}
if(n=="YEAR"||n=="MONTH"||n=="DAY"){let s=N(ev(g[0]))|0;if(s<61||s>2958465)throw w;let dt=new Date(s*864e5-2209161600000);return dt["getUTC"+{Y:"FullYear",M:"Month",D:"Date"}[n[0]]]()+(n[0]=="M")}
throw V}
let o=[];
for(let r of od){let v=gc(r);o.push(r+"\t"+(v==null?0:I(v)?v.e:v===!0?U:v===!1?O:JSON.stringify(v)))}return o.join("\n")+"\n"}
let{MAKEFUN_INPUT_DIR:i="/input",MAKEFUN_OUTPUT_DIR:o="/output"}=process.env;
for(let e of fs.readdirSync(i)){let t;try{t=fs.readFileSync(i+"/"+e+"/workbook.txt","utf8")}catch{continue}fs.mkdirSync(o+"/"+e,{recursive:!0});fs.writeFileSync(o+"/"+e+"/values.txt",S(t.split("\n")))}
