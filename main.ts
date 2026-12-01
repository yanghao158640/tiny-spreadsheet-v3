let f=require("fs"),e=process.env,I=e.MAKEFUN_INPUT_DIR||"/input",O=e.MAKEFUN_OUTPUT_DIR||"/output",EC="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(" "),q=v=>Array.isArray(v),F=Math.floor,Mi=Math.min,Ma=Math.max,N=v=>typeof v=="number",tp=v=>N(v)?0:typeof v=="string"?1:2,C={},M={},Y={},s,i,R,m,z,w,
U=v=>q(v)||N(v)?v:v==null?0:tp(v)==2?v+0:(m=/^[+-]?(\d+(\.\d+)?|\.\d+)(e[+-]?\d+)?(%?)$/i.exec(v.trim()))?parseFloat(v)/(m[4]?100:1):[1],
T=v=>q(v)?v:tp(v)==1?v:v==null?"":tp(v)==2?v?"TRUE":"FALSE":String(+v.toPrecision(15)),
B=v=>q(v)?v:v==null?false:tp(v)==2?v:N(v)?v!=0:(w=v.toUpperCase())=="TRUE"?true:w=="FALSE"?false:[1],
J=v=>q(z=U(v))?z:Math.trunc(z),
CP=(a,b)=>{a==null&&(a=[0,"",false][tp(b)]);b==null&&(b=[0,"",false][tp(a)]);let x=tp(a),y=tp(b);return x!=y?x<y?-1:1:(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:a>b?1:0)},
G=x=>{let c=C[x];return !c?null:c[0]?c[1]:Y[x]?[6]:x in M?M[x]:M[x]=V(c[1])},
OR=n=>n[0]==3?[n[1]%26,F(n[1]/26),1,1]:[n[1],n[2],n[3]-n[1]+1,n[4]-n[2]+1],
CS=n=>{let o=OR(n),r=[];for(let j=0;j<o[2]*o[3];j++)r.push(G((o[1]+F(j/o[2]))*26+o[0]+j%o[2]));return r},
RR=a=>a[0]==3||a[0]==4,
LK=(v,L,t,st)=>{let p=-1;for(let j=0;j<L.length;j+=st||1){let c=L[j];if(c==null||q(c)||tp(c)!=tp(v))continue;let x=CP(c,v);if(!t){if(!x)return j}else if(t*x>0)break;else p=j}return p},
FN="SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY".split(" "),
MM="1111123221111311199999343392213111",
IT=(A,h)=>{let r;for(let a of A)for(let v of RR(a)?CS(a):[V(a)])if(r=h(v,RR(a)))return r},
FC=n=>{let f=n[1],A=n[2],L=A.length,c,b,u;if(f<0)return[3];if(L<+MM[f]||L>+MM[f+17])return[1];
if(f<5||f==9){let sm=0,ct=0,o="",r=IT(A,(v,rf)=>{if(f==4)return rf?(N(v)&&ct++,0):(!q(v)&&v!=null&&(N(v)||tp(v)==2||tp(v)==1&&!q(U(v)))&&ct++,0);if(q(v))return v;if(f==9)return o+=T(v),0;if(rf&&!N(v))return 0;if(q(u=rf?v:U(v)))return u;ct++;return f<2?(sm+=u,isFinite(sm)?0:[5]):(sm=ct==1?u:f==2?Mi(sm,u):Ma(sm,u),0)});return r||(f==4?ct:f==9?o:f==0?sm:f==1?ct?sm/ct:[0]:ct?sm:0)}
if(f==5)return q(c=V(A[0]))?c:q(b=B(c))?b:b?V(A[1]):L>2?V(A[2]):false;
if(f>9){if(q(c=V(A[0])))return c;
if(f<13){let t=T(c);if(f==12)return t.length;let nn=L>1?J(V(A[1])):1;return q(nn)?nn:nn<0?[1]:f==10?t.slice(0,nn):t.slice(Ma(t.length-nn,0))}
if(f==13){let y=J(c),m,d,k,e2,o,sr;return q(y)?y:q(m=J(V(A[1])))?m:q(d=J(V(A[2])))?d:y<1900||y>9999?[5]:(m--,y+=k=F(m/12),m-=k*12-1,y-=m<=2,e2=F(y/400),o=y-e2*400,sr=e2*146097+o*365+F(o/4)-F(o/100)+F((153*((m+9)%12)+2)/5)+d-693900,sr>=61&&sr<=2958465?sr:[5])}
let sr=U(c);if(q(sr))return sr;sr=F(sr);if(sr<61||sr>2958465)return[5];let zz=sr+693899,e2=F(zz/146097),de=zz-e2*146097,o=F((de-F(de/1460)+F(de/36524)-F(de/146096))/365),dy=de-365*o-F(o/4)+F(o/100),mp=F((5*dy+2)/153),d=dy-F((153*mp+2)/5)+1,m=(mp+2)%12+1;return f==14?o+e2*400+(m<=2):f==15?m:d}
if(f==7){if(!RR(A[0]))return[1];let o=OR(A[0]);if(q(u=J(V(A[1]))))return u;if(L>2){if(q(b=J(V(A[2]))))return b}else o[3]==1&&o[2]>1?(b=u,u=1):b=1;return u<1||b<1?[1]:u>o[3]||b>o[2]?[2]:G((o[1]+u-1)*26+o[0]+b-1)}
if(q(c=V(A[0])))return c;if(c==null)return[4];if(!RR(A[1]))return[1];let o=OR(A[1]);
if(f==6){if(q(u=J(V(A[2]))))return u;let ty=1;if(L>3){if(q(b=B(V(A[3]))))return b;ty=b?1:0}if(u<1)return[1];if(u>o[2])return[2];let p=LK(c,CS(A[1]),ty,o[2]);return p<0?[4]:G((o[1]+p/o[2])*26+o[0]+u-1)}
let ty=1;if(L>2){if(q(b=J(V(A[2]))))return b;ty=b>0?1:b<0?-1:0}if(o[3]>1&&o[2]>1)return[4];let p=LK(c,CS(A[1]),ty);return p<0?[4]:p+1},
V=n=>{let t=n[0],a,b,x,y;return t<3?n[1]:t==3?G(n[1]):t==4?[1]:t==5?null:t==6?[3]:t==7?(a=V(n[2]),q(a)?a:n[1]==1?a:q(x=U(a))?x:isFinite(y=n[1]==2?x/100:-x)?y:[5]):t==8?(a=V(n[2]),n[1]<6?q(a)?a:q(b=V(n[3]))?b:[(x=CP(a,b))==0,x!=0,x<0,x>0,x<=0,x>=0][n[1]]:q(a)?a:n[1]==11?q(b=V(n[3]))?b:T(a)+T(b):q(x=U(a))?x:q(b=V(n[3]))?b:q(y=U(b))?y:n[1]==9&&!y?[0]:n[1]==10&&!x&&!y?[5]:n[1]==10&&!x&&y<0?[0]:isFinite(a=n[1]==6?x+y:n[1]==7?x-y:n[1]==8?x*y:n[1]==9?x/y:Math.pow(x,y))?a:[5]):FC(n)},
K=()=>{while(s[i]<=" ")i++},D=c=>c>="0"&&c<="9",W=c=>c&&/[A-Za-z0-9_$]/.test(c),
BN=(x,p)=>{let n=x(),o;while(K(),(o=p())>=0)n=[8,o,n,x()];return n},
CO=()=>{let c=s[i],d=s[i+1];return c=="="?(i++,0):c=="<"?d=="="?(i+=2,4):d==">"?(i+=2,1):(i++,2):c==">"?d=="="?(i+=2,5):(i++,3):-1},
E=()=>BN(CT,CO),CT=()=>BN(AD,()=>s[i]=="&"?(i++,11):-1),AD=()=>BN(MU,()=>s[i]=="+"?(i++,6):s[i]=="-"?(i++,7):-1),MU=()=>BN(PW,()=>s[i]=="*"?(i++,8):s[i]=="/"?(i++,9):-1),PW=()=>BN(SG,()=>s[i]=="^"?(i++,10):-1),
SG=()=>{K();let c=s[i];return c=="-"||c=="+"?(i++,[7,c=="-"?0:1,SG()]):PO()},
PO=()=>{let n=PR();for(;K(),s[i]=="%";n=[7,2,n])i++;return n},
RF=()=>{let j=i+(s[i]=="$"),c=s[j];if(!c)return null;let u=c.toUpperCase();if(u<"A"||u>"Z")return null;j+=1+(s[j+1]=="$");let d=j;while(D(s[j]))j++;let r=+s.slice(d,j);return j==d||r<1||r>999||W(s[j])?null:(i=j,[u.charCodeAt(0)-65,r-1])},
PR=()=>{K();let c=s[i],n,j,k;
if(c=="(")return i++,n=E(),K(),i++,n;
if(c=='"'){for(i++,n="";s[i];){let h=s[i++];if(h=='"'){if(s[i]!='"')break;i++}n+=h}return[1,n]}
if(D(c)||c=="."&&D(s[i+1])){let mm=/^\d*\.?\d+(e[+-]?\d+)?/i.exec(s.slice(i));return i+=mm[0].length,[0,+mm[0]]}
if(c!="$"){for(j=i;W(s[j])&&s[j]!="$";)j++;for(k=j;s[k]<=" ";)k++;if(s[k]=="("&&j>i){let A=[],fi=FN.indexOf(s.slice(i,j).toUpperCase());i=k+1;for(;;){K();if(s[i]==")"){i++;break}s[i]==","?A.push([5]):A.push(E());K();if(s[i]==",")i++;else{s[i]==")"&&i++;break}}return[9,fi,A]}}
let g=RF();
if(g){K();if(s[i]==":"){i++;K();let h=RF(),c1=Mi(g[0],h[0]),c2=Ma(g[0],h[0]),r1=Mi(g[1],h[1]),r2=Ma(g[1],h[1]),r,cc;for(r=r1;r<=r2;r++)for(cc=c1;cc<=c2;cc++)R.push(r*26+cc);return[4,c1,r1,c2,r2]}return R.push(g[1]*26+g[0]),[3,g[1]*26+g[0]]}
for(j=i;W(s[j]);)j++;let w2=s.slice(i,j).toUpperCase();i=j;return w2=="TRUE"||w2=="FALSE"?[2,w2=="TRUE"]:[6]};
for(let id of f.readdirSync(I)){C={};M={};Y={};let FL=[];
for(let ln of f.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n")){let tb=ln.indexOf("\t");if(tb<0)continue;let rf=ln.slice(0,tb),ct=ln.slice(tb+1),x=(+rf.slice(1)-1)*26+rf.charCodeAt(0)-65;C[x]=ct[0]=="="?(s=ct.slice(1),i=0,R=[],FL.push([rf,x]),[0,E(),R]):ct[0]=="'"?[1,ct.slice(1)]:ct=="TRUE"||ct=="FALSE"?[1,ct=="TRUE"]:/^-?\d+(\.\d+)?$/.test(ct)?[1,+ct]:[1,ct]}
let SU=x=>C[x][2].filter(y=>C[y]&&!C[y][0]);
for(let[,x]of FL){let st=SU(x),sn={};while(st.length){let y=st.pop();if(y==x){Y[x]=1;break}sn[y]||(sn[y]=1,st.push(...SU(y)))}}
let out="";for(let[rf,x]of FL){let v=G(x);out+=rf+"\t"+(q(v)?EC[v[0]]:v==null?0:N(v)?v:tp(v)==2?v?"TRUE":"FALSE":JSON.stringify(v))+"\n"}
f.mkdirSync(O+"/"+id,{recursive:true});f.writeFileSync(O+"/"+id+"/values.txt",out)}
