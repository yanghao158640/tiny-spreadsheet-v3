let f=require("fs"),e=process.env,I=e.MAKEFUN_INPUT_DIR||"/input",O=e.MAKEFUN_OUTPUT_DIR||"/output",
EC="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(" "),TR="TRUE",FA="FALSE",
q=Array.isArray,F=Math.floor,Mi=Math.min,Ma=Math.max,N=v=>typeof v=="number",
tp=v=>N(v)?0:v+""===v?1:2,UP=x=>x.toUpperCase(),DV=[0,"",false],C={},M={},Y={},
s,i,R,m,z,w,id,od,
U=v=>q(v)||N(v)?v:v==null?0:tp(v)==2?v+0:(m=/^[+-]?\d*\.?\d+(e[+-]?\d+)?(%?)$/i.exec(v.trim()))?parseFloat(v)/(m[2]?100:1):[1],
T=v=>tp(v)==1?v:v==null?"":tp(v)==2?v?TR:FA:+v.toPrecision(15)+"",
B=v=>q(v)?v:v==null?false:tp(v)==2?v:N(v)?v!=0:(w=UP(v))==TR||w==FA?w==TR:[1],
TH=x=>{if(q(x))throw x;return x},ER=c=>{throw[c]},TU=v=>TH(U(v)),
CP=(a,b,x,y)=>{x=tp(a);y=tp(b);a==null&&(a=DV[y],x=y);b==null&&(b=DV[x],y=x);return x!=y?x<y?-1:1:(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))},
G=(x,c)=>{c=C[x];return !c?null:c[0]?c[1]:Y[x]?[6]:x in M?M[x]:M[x]=EV(c[1])},
OR=n=>n[0]==3?[n[1],1,1]:[n[2]*26+n[1],n[3]-n[1]+1,n[4]-n[2]+1],
CS=(n,a,b,c,r,j)=>{[a,b,c]=OR(n);r=[];for(j=0;j<b*c;j++)r[j]=G(a+F(j/b)*26+j%b);return r},
DS=a=>a[0]>2&&a[0]<5,
LK=(v,L,t,st,p,tv,j,c,x)=>{p=-1;tv=tp(v);
for(j=0;j<L.length;j+=st||1)if((c=L[j])!=null&&!q(c)&&tp(c)==tv)t*(x=CP(c,v))>0?j=L.length:(p=!t&&x?p:j,!t&&!x&&(j=L.length));return p},
DC=(y,m,d,k,e2,o)=>{k=F((m-1)/12);return y+=k,m-=k*12,y-=m<=2,e2=F(y/400),o=y-e2*400,e2*146097+o*365+F(o/4)-F(o/100)+F((153*((m+9)%12)+2)/5)+d-693900},
YM=(sr,f,y,m)=>{y=1900+F((sr-61)/365);m=1;while(DC(y+1,1,1)<=sr)y++;while(DC(y,1,1)>sr)y--;while(DC(y,m+1,1)<=sr)m++;return f==14?y:f==15?m:sr-DC(y,m,1)+1},
FN="SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY",MM="1111123221111311199999343392213111",
JC=v=>Math.trunc(TU(v)),
EV=(n,t,u1,u2,u3,v,x,y,a,b,o,f,L,V,c,u,o1,o2,o3,rf,A,j)=>{[t,u1,u2,u3]=n;try{return t<3?u1:t==3?G(u1):t==4?[1]:t==7?(v=TH(EV(u2)),u1==1?v:(x=TU(v),isFinite(y=u1==2?x/100:-x)||ER(5),y)):t==8?(a=TH(EV(u2)),o=u1,b=EV(u3),
o<7?(TH(b),o<6?[(x=CP(a,b))==0,!!x,x<0,x>0,x<=0,x>=0][o]:T(a)+T(b)):(x=TU(a),y=TU(b),o==10&&!y?ER(0):o==11&&!x&&y<=0?ER(y?0:5):isFinite(a=[x+y,x-y,x*y,x/y,x**y][o-7])?a:ER(5))):
(f=u1,A=u2,L=A.length,V=A.map(EV),f<0?ER(3):L<+MM[f]||MM[f+17]<"9"&&L>+MM[f+17]?ER(1):f<5||f==9?(x=f==9?"":0,y=0,(()=>{for(j=0;j<L;j++)for(v of (rf=DS(a=A[j]))?CS(a):[V[j]])f==4?(rf?N(v):v!=null&&!q(U(v)))&&y++:(TH(v),f==9?x+=T(v):!rf||N(v)?(u=rf?v:TU(v),y++,f<2?(x+=u,isFinite(x)||ER(5)):(x=y==1?u:(f==2?Mi:Ma)(x,u),0)):0)})(),
f==4?y:f==9||!f?x:f==1?y?x/y:ER(0):y?x:0):
(f==7?DS(a=A[0])||ER(1):c=TH(V[0]),f==5?(TH(B(c))?V[1]:L>2?V[2]:false):f>9?(f<13?(x=T(c),y=L>1?JC(V[1]):1,f==12?x.length:y<0?ER(1):f==10?x.slice(0,y):x.slice(-y||x.length)):f==13?(x=JC(c),y=JC(V[1]),u=JC(V[2]),x<1900||x>9999?ER(5):(x=DC(x,y,u),x>=61&&x<=2958465?x:ER(5))):(x=F(TU(c)),x<61||x>2958465?ER(5):YM(x,f))):
(f==7?0:c==null?ER(4):DS(a=A[1])||ER(1),[o1,o2,o3]=OR(a),f==7?(u=JC(V[1]),L>2?b=JC(V[2]):o3==1&&o2>1?(b=u,u=1):b=1,u<1||b<1?ER(1):u>o3||b>o2?ER(2):G(o1+(u-1)*26+b-1)):(f==6&&(u=JC(V[2])),y=f==6?(TH(L>3?B(V[3]):1)?1:0):Math.sign(L>2?JC(V[2]):1),f==6?u<1?ER(1):u>o2?ER(2):0:o3>1&&o2>1?ER(4):0,x=LK(c,CS(a),y,f==6?o2:1),x<0?ER(4):f==6?G(o1+x/o2*26+u-1):x+1))))}catch(e){return e}},
K=()=>{while(s[i]<=" ")i++},
E=(mn=0,l,o,p,c,d)=>{K();c=s[i];if(c=="-"||c=="+"){i++;l=[7,c=="-"^1,E(6)]}else{l=SG();while(K(),s[i]=="%")i++,l=[7,2,l]}
while(K(),c=s[i],d=s[i+1],o="=<>&+-*/^".indexOf(c),o=d=="="?c=="<"?20:c==">"?21:o:c=="<"?d==">"?17:2:o<0?-1:o+(o>2?3:o?1:0),o>=0&&(p=+"000000122334"[o&15])>=mn)i+=o>15?2:1,l=[8,o&15,l,E(p+1)];return l},
RF2=(t,m,r)=>{m=/^\$?([a-z])\$?(\d+)$/i.exec(t);r=m&&+m[2];return r&&r<1000?[UP(m[1]).charCodeAt(0)-65,r-1]:null},
SG=(c,mm,g,h,r,cc,w,c1,c2,r1,r2,w2,fi,ag,l)=>{mm=/^(?:(\d*\.?\d+(e[+-]?\d+)?)|"(([^"]|"")*)"|([\w$]+)|(.))/.exec(s.slice(i));i+=mm[0].length;
l=mm[1]?[0,+mm[1]]:mm[3]!=null?[1,mm[3].replace(/""/g,'"')]:mm[6]=="("?(l=E(),K(),i++,l):(w=mm[5]||"",K(),s[i]=="("&&/^\w+$/.test(w)?(fi=FN.split(" ").indexOf(UP(w)),ag=[],i++,(()=>{while(K(),s[i]!=")")ag.push(s[i]==","?[0,null]:E()),K(),s[i]==","&&i++})(),i++,l=[9,fi,ag]):
(g=RF2(w))?(K(),s[i]==":"?(i++,K(),h=RF2(w2=/^[\w$]+/.exec(s.slice(i))[0]),i+=w2.length,c1=Mi(g[0],h[0]),c2=Ma(g[0],h[0]),r1=Mi(g[1],h[1]),r2=Ma(g[1],h[1]),(()=>{for(r=r1;r<=r2;r++)for(cc=c1;cc<=c2;cc++)R.push(r*26+cc)})(),l=[4,c1,r1,c2,r2]):(R.push(r=g[1]*26+g[0]),l=[3,r])):(w=UP(w),l=w==TR||w==FA?[2,w==TR]:[1,[3]]),l);return l};
for(id of f.readdirSync(I)){C={};M={};Y={};let FL=[],x,g2,ln,rf,ct;
for(ln of f.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n")){if([rf,ct]=ln.split("\t"),ct!=null){[x,g2]=RF2(rf),x=g2*26+x;C[x]=ct[0]=="="?(s=ct.slice(1),i=0,R=[],FL.push([rf,x]),[0,E(),R]):[1,ct[0]=="'"?ct.slice(1):ct==TR||ct==FA?ct==TR:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct]}}
let SU=x=>C[x][2].filter(y=>C[y]&&!C[y][0]),st,sn,y,v,out="";
for([,x]of FL){st=SU(x);sn={};while(st.length)if((y=st.pop())==x){Y[x]=1;break}else sn[y]||(sn[y]=1,st.push(...SU(y)))}
for([rf,x]of FL)out+=rf+"\t"+(q(v=G(x))?EC[v[0]]:v==null?0:N(v)?v:tp(v)==2?v?TR:FA:JSON.stringify(v))+"\n";
f.mkdirSync(od=O+"/"+id,{recursive:true}),f.writeFileSync(od+"/values.txt",out)}
