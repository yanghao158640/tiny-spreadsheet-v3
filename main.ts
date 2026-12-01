let f=require("fs"),e=process.env,I=e.MAKEFUN_INPUT_DIR||"/input",O=e.MAKEFUN_OUTPUT_DIR||"/output",EC="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(" "),TR="TRUE",FA="FALSE",q=v=>Array.isArray(v),F=Math.floor,Mi=Math.min,Ma=Math.max,N=v=>typeof v=="number",tp=v=>N(v)?0:v+""===v?1:2,UP=x=>x.toUpperCase(),DV=[0,"",false],C={},M={},Y={},s,i,R,P,m,z,w,
U=v=>q(v)||N(v)?v:v==null?0:tp(v)==2?v+0:(m=/^[+-]?\d*\.?\d+(e[+-]?\d+)?(%?)$/i.exec(v.trim()))?parseFloat(v)/(m[2]?100:1):[1],
T=v=>q(v)?v:tp(v)==1?v:v==null?"":tp(v)==2?v?TR:FA:+v.toPrecision(15)+"",
B=v=>q(v)?v:v==null?false:tp(v)==2?v:N(v)?v!=0:(w=UP(v))==TR||w==FA?w==TR:[1],
J=v=>q(z=U(v))?z:Math.trunc(z),
TH=x=>{if(q(x))throw x;return x},
CP=(a,b)=>{let x=tp(a),y=tp(b);a==null&&(a=DV[y],x=y);b==null&&(b=DV[x],y=x);return x!=y?x<y?-1:1:(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))},
G=x=>{let c=C[x];return !c?null:c[0]?c[1]:Y[x]?[6]:x in M?M[x]:M[x]=EV(c[1])},
OR=n=>n[0]==3?[n[1],1,1]:[n[2]*26+n[1],n[3]-n[1]+1,n[4]-n[2]+1],
CS=n=>{let o=OR(n),r=[],j;for(j=0;j<o[1]*o[2];j++)r.push(G(o[0]+F(j/o[1])*26+j%o[1]));return r},
DS=a=>q(a)&&a.length>1,
CV=v=>DS(v)?v[0]==3?G(v[1]):[1]:v,
LK=(v,L,t,st)=>{let p=-1,tv=tp(v),j,c,x;for(j=0;j<L.length;j+=st||1)if((c=L[j])!=null&&!q(c)&&tp(c)==tv){x=CP(c,v);if(t*x>0)break;p=!t&&x?p:j;if(!t&&!x)break}return p},
DC=(y,m,d)=>{let k=F((m-1)/12),e2,o;return y+=k,m-=k*12,y-=m<=2,e2=F(y/400),o=y-e2*400,e2*146097+o*365+F(o/4)-F(o/100)+F((153*((m+9)%12)+2)/5)+d-693900},
YM=(sr,f)=>{let y=1900+F((sr-61)/365),m=1;while(DC(y+1,1,1)<=sr)y++;while(DC(y,1,1)>sr)y--;while(DC(y,m+1,1)<=sr)m++;return f==14?y:f==15?m:sr-DC(y,m,1)+1},
FN="SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY",
MM="1111123221111311199999343392213111",
JC=v=>TH(J(v)),
FC=(f,A)=>{let L=A.length,V=A.map(CV),c,b,u,sm,ct,o,t,nn,y,m,d,sr,p,ty,a,v;try{return f<0?[3]:L<+MM[f]||MM[f+17]<"9"&&L>+MM[f+17]?[1]:
f<5||f==9?(sm=0,ct=0,o="",(()=>{for(a of A)for(v of DS(a)?CS(a):[a])if(f==4){if(DS(a)?N(v):v!=null&&!q(U(v)))ct++}else{TH(v);if(f==9)o+=T(v);else if(!DS(a)||N(v)){u=TH(DS(a)?v:U(v));ct++;if(f<2){sm+=u;if(!isFinite(sm))TH([5])}else sm=ct==1?u:(f==2?Mi:Ma)(sm,u)}}})(),f==4?ct:f==9?o:f==0?sm:f==1?ct?sm/ct:TH([0]):ct?sm:0):
f==5?(c=TH(V[0]),b=TH(B(c)),b?V[1]:L>2?V[2]:false):
f>9?(c=TH(V[0]),f<13?(t=T(c),nn=L>1?JC(V[1]):1,f==12?t.length:nn<0?TH([1]):f==10?t.slice(0,nn):t.slice(Ma(t.length-nn,0))):f==13?(y=TH(J(c)),m=JC(V[1]),d=JC(V[2]),y<1900||y>9999?TH([5]):(sr=DC(y,m,d),sr>=61&&sr<=2958465?sr:TH([5]))):(sr=F(TH(U(c))),sr<61||sr>2958465?TH([5]):YM(sr,f))):
f==7?(DS(A[0])||TH([1]),o=OR(A[0]),u=JC(V[1]),L>2?b=JC(V[2]):o[2]==1&&o[1]>1?(b=u,u=1):b=1,u<1||b<1?TH([1]):u>o[2]||b>o[1]?TH([2]):G(o[0]+(u-1)*26+b-1)):
(c=TH(V[0]),c==null?TH([4]):DS(A[1])||TH([1]),o=OR(A[1]),f==6&&(u=JC(V[2])),ty=f==6?TH(L>3?B(V[3]):1):L>2?JC(V[2]):1,ty=f==6?ty?1:0:ty>0?1:ty<0?-1:0,f==6?u<1?TH([1]):u>o[1]?TH([2]):0:o[2]>1&&o[1]>1?TH([4]):0,p=LK(c,CS(A[1]),ty,f==6?o[1]:1),p<0?TH([4]):f==6?G(o[0]+p/o[1]*26+u-1):p+1)}catch(e){return e}},
BI=(o,a,b)=>{let x,y;try{a=TH(CV(a));return o<7?(b=TH(CV(b)),o<6?[(x=CP(a,b))==0,x!=0,x<0,x>0,x<=0,x>=0][o]:T(a)+T(b)):(x=TH(U(a)),y=TH(U(TH(CV(b)))),o==10&&!y?TH([0]):o==11&&!x&&y<=0?y?TH([0]):TH([5]):isFinite(a=[x+y,x-y,x*y,x/y,x**y][o-7])?a:TH([5]))}catch(e){return e}},
EV=p=>{let S=[],v,x,y,n,t;for(n of p){t=n[0];S.push(t<3?n[1]:t<5?n:t==6?[3]:t==7?(v=CV(S.pop()),q(v)?v:n[1]==1?v:q(x=U(v))?x:isFinite(y=n[1]==2?x/100:-x)?y:[5]):t==8?BI(n[1],...S.splice(-2)):FC(n[1],S.splice(S.length-n[2])))}return CV(S[0])},
K=()=>{while(s[i]<=" ")i++},PS=x=>P.push(x),
OP=()=>{let c=s[i],d=s[i+1],o="=<>&+-*/^".indexOf(c);return c=="<"?d=="="?20:d==">"?17:2:c==">"?d=="="?21:3:o<0?-1:o+(o>2?3:o?1:0)},
E=(mn=0)=>{SG();let o,p;while(K(),(o=OP())>=0&&(p=+"000000122334"[o&15])>=mn){i+=o>15?2:1;E(p+1);PS([8,o&15])}},
RF2=t=>{let m=/^\$?([A-Za-z])\$?(\d+)$/.exec(t),r=m&&+m[2];return r>0&&r<1000?[UP(m[1]).charCodeAt(0)-65,r-1]:null},
SG=()=>{K();let c=s[i],mm,k,g,h,r,cc,w,c1,c2,r1,r2,w2;
if(c=="-"||c=="+")return i++,SG(),PS([7,c=="-"^1]);
mm=/^(?:(\d*\.?\d+(e[+-]?\d+)?)|"(([^"]|"")*)"|([\w$]+)|(.))/.exec(s.slice(i));i+=mm[0].length;
if(mm[1])PS([0,+mm[1]]);
else if(mm[3]!=null)PS([1,mm[3].replace(/""/g,'"')]);
else if(mm[6]=="("){E();K();i++}
else{w=mm[5]||"";for(k=i;s[k]<=" ";)k++;if(s[k]=="("&&!w.includes("$")){let fi=FN.split(" ").indexOf(UP(w)),ac=0;i=k+1;for(K();s[i]!=")";K()){ac++;s[i]==","?PS([0,null]):E();K();if(s[i]==",")i++;else break}i++;PS([9,fi,ac])}else if(g=RF2(w)){K();if(s[i]==":"){i++;K();w2=/^[\w$]+/.exec(s.slice(i))[0];i+=w2.length;h=RF2(w2);c1=Mi(g[0],h[0]);c2=Ma(g[0],h[0]);r1=Mi(g[1],h[1]);r2=Ma(g[1],h[1]);for(r=r1;r<=r2;r++)for(cc=c1;cc<=c2;cc++)R.push(r*26+cc);PS([4,c1,r1,c2,r2])}else{R.push(r=g[1]*26+g[0]);PS([3,r])}}else{w=UP(w);PS(w==TR||w==FA?[2,w==TR]:[6])}}
for(;K(),s[i]=="%";PS([7,2]))i++};
for(let id of f.readdirSync(I)){C={};M={};Y={};let FL=[];
for(let ln of f.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n")){let[rf,ct]=ln.split("\t");if(ct==null)continue;let g2=RF2(rf),x=g2[1]*26+g2[0];C[x]=ct[0]=="="?(s=ct.slice(1),i=0,R=[],P=[],FL.push([rf,x]),E(),[0,P,R]):ct[0]=="'"?[1,ct.slice(1)]:ct==TR||ct==FA?[1,ct==TR]:/^-?\d+(\.\d+)?$/.test(ct)?[1,+ct]:[1,ct]}
let SU=x=>C[x][2].filter(y=>C[y]&&!C[y][0]),st,sn,y,v,out="";
for(let[,x]of FL){st=SU(x);sn={};while(st.length){y=st.pop();if(y==x){Y[x]=1;break}sn[y]||(sn[y]=1,st.push(...SU(y)))}}
for(let[rf,x]of FL)out+=rf+"\t"+(q(v=G(x))?EC[v[0]]:v==null?0:N(v)?v:tp(v)==2?v?TR:FA:JSON.stringify(v))+"\n";
f.mkdirSync(O+"/"+id,{recursive:true});f.writeFileSync(O+"/"+id+"/values.txt",out)}
