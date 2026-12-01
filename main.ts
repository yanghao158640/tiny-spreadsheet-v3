let f=require("fs"),e=process.env,I=e.MAKEFUN_INPUT_DIR||"/input",O=e.MAKEFUN_OUTPUT_DIR||"/output";
let EC="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(" ");
let q=v=>Array.isArray(v),F=Math.floor,N=v=>typeof v=="number";
let C={},M={},Y={},s,i,R;
let U=v=>{if(q(v))return v;if(N(v))return v;if(typeof v=="boolean")return v?1:0;if(v==null)return 0;let m=/^[+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?(%?)$/.exec(v.trim());if(!m)return[1];let n=parseFloat(v);return m[4]?n/100:n};
let T=v=>q(v)?v:typeof v=="string"?v:v==null?"":typeof v=="boolean"?v?"TRUE":"FALSE":String(Number(v.toPrecision(15)));
let B=v=>{if(q(v))return v;if(typeof v=="boolean")return v;if(N(v))return v!=0;if(v==null)return false;let u=v.toUpperCase();return u=="TRUE"?true:u=="FALSE"?false:[1]};
let J=v=>{let n=U(v);return q(n)?n:Math.trunc(n)};
let CP=(a,b)=>{if(a==null&&b==null)return 0;if(a==null)a=N(b)?0:typeof b=="string"?"":false;if(b==null)b=N(a)?0:typeof a=="string"?"":false;let x=N(a)?0:typeof a=="string"?1:2,y=N(b)?0:typeof b=="string"?1:2;if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
let G=x=>{let c=C[x];if(!c)return null;if(c[0])return c[1];if(Y[x])return[6];if(M[x]!==undefined)return M[x];let v=V(c[1]);M[x]=v;return v};
let CS=n=>{if(n[0]==3)return[G(n[1])];let o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(G(r*26+c));return o};
let OR=n=>n[0]==3?[n[1]%26,F(n[1]/26),1,1]:[n[1],n[2],n[3]-n[1]+1,n[4]-n[2]+1];
let DC=(y,m,d)=>{y-=m<=2?1:0;let e=F(y/400),o=y-e*400;return e*146097+o*365+F(o/4)-F(o/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-1-693899};
let LK=(v,L,t)=>{let p=-1;for(let j=0;j<L.length;j++){let c=L[j];if(c==null||q(c)||typeof c!=typeof v)continue;let x=CP(c,v);if(t==0){if(x==0)return j}else if(t==1){if(x>0)break;p=j}else{if(x<0)break;p=j}}return p};
let FN="SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY".split(" ");
let MN="11111232211113111",MX="99999343392213111";
let IT=(A,h)=>{for(let a of A){if(a[0]==3||a[0]==4){for(let v of CS(a)){let r=h(v,1);if(r)return r}}else{let r=h(V(a),0);if(r)return r}}};
let FC=n=>{let f=n[1],A=n[2];if(f<0)return[3];if(A.length<+MN[f]||A.length>+MX[f])return[1];
if(f<4){let sm=0,ct=0,r=IT(A,(v,rf)=>{if(q(v))return v;if(rf&&!N(v))return;let u=rf?v:U(v);if(q(u))return u;ct++;if(f<2){sm+=u;if(!isFinite(sm))return[5]}else sm=ct==1?u:f==2?Math.min(sm,u):Math.max(sm,u)});if(r)return r;return f==0?sm:f==1?ct?sm/ct:[0]:ct?sm:0}
if(f==4){let ct=0;IT(A,(v,rf)=>{if(rf){if(N(v))ct++}else if(!q(v)&&(N(v)||typeof v=="boolean"||typeof v=="string"&&!q(U(v))))ct++});return ct}
if(f==5){let c=V(A[0]);if(q(c))return c;let b=B(c);if(q(b))return b;return b?V(A[1]):A.length>2?V(A[2]):false}
if(f==9){let o="",r=IT(A,v=>{if(q(v))return v;o+=T(v)});return r||o}
if(f>9&&f<13){let v=V(A[0]);if(q(v))return v;let t=T(v);if(f==12)return t.length;let nn=1;if(A.length>1){nn=J(V(A[1]));if(q(nn))return nn;if(nn<0)return[1]}return f==10?t.slice(0,nn):t.slice(Math.max(t.length-nn,0))}
if(f==13){let y=J(V(A[0]));if(q(y))return y;let m=J(V(A[1]));if(q(m))return m;let d=J(V(A[2]));if(q(d))return d;if(y<1900||y>9999)return[5];m--;y+=F(m/12);m=m-F(m/12)*12+1;let sr=DC(y,m,d);return sr>=61&&sr<=2958465?sr:[5]}
if(f>13){let u=U(V(A[0]));if(q(u))return u;let sr=F(u);if(sr<61||sr>2958465)return[5];let z=sr+693899,e=F(z/146097),de=z-e*146097,o=F((de-F(de/1460)+F(de/36524)-F(de/146096))/365),y=o+e*400,dy=de-(365*o+F(o/4)-F(o/100)),mp=F((5*dy+2)/153),d=dy-F((153*mp+2)/5)+1,m=mp+(mp<10?3:-9);y+=m<=2?1:0;return f==14?y:f==15?m:d}
if(f==6){let v=V(A[0]);if(q(v))return v;if(v==null)return[4];if(A[1][0]!=3&&A[1][0]!=4)return[1];let co=J(V(A[2]));if(q(co))return co;let tp=1;if(A.length>3){let b=B(V(A[3]));if(q(b))return b;tp=b?1:0}let o=OR(A[1]);if(co<1)return[1];if(co>o[2])return[2];let L=[];for(let r=0;r<o[3];r++)L.push(G((o[1]+r)*26+o[0]));let p=LK(v,L,tp);return p<0?[4]:G((o[1]+p)*26+o[0]+co-1)}
if(f==7){if(A[0][0]!=3&&A[0][0]!=4)return[1];let o=OR(A[0]),rw,cl;if(A.length>2){rw=J(V(A[1]));if(q(rw))return rw;cl=J(V(A[2]));if(q(cl))return cl}else{let x=J(V(A[1]));if(q(x))return x;if(o[3]==1&&o[2]>1){rw=1;cl=x}else{rw=x;cl=1}}if(rw<1||cl<1)return[1];if(rw>o[3]||cl>o[2])return[2];return G((o[1]+rw-1)*26+o[0]+cl-1)}
let v=V(A[0]);if(q(v))return v;if(v==null)return[4];if(A[1][0]!=3&&A[1][0]!=4)return[1];let tp=1;if(A.length>2){let t=J(V(A[2]));if(q(t))return t;tp=t>0?1:t<0?-1:0}let o=OR(A[1]);if(o[3]>1&&o[2]>1)return[4];let p=LK(v,CS(A[1]),tp);return p<0?[4]:p+1};
let V=n=>{let t=n[0];if(t<3)return n[1];if(t==3)return G(n[1]);if(t==4)return[1];if(t==5)return null;if(t==6)return[3];
if(t==7){let v=V(n[2]);if(q(v))return v;if(n[1]==43)return v;let u=U(v);if(q(u))return u;let r=n[1]==37?u/100:-u;return isFinite(r)?r:[5]}
if(t==8){let o=n[1],a=V(n[2]);if(o<6){if(q(a))return a;let b=V(n[3]);if(q(b))return b;let c=CP(a,b);return[c==0,c!=0,c<0,c>0,c<=0,c>=0][o]}if(q(a))return a;if(o==11){let b=V(n[3]);if(q(b))return b;return T(a)+T(b)}let x=U(a);if(q(x))return x;let b=V(n[3]);if(q(b))return b;let y=U(b);if(q(y))return y;let r;if(o==9){if(y==0)return[0];r=x/y}else if(o==10){if(x==0&&y==0)return[5];if(x==0&&y<0)return[0];r=Math.pow(x,y)}else r=o==6?x+y:o==7?x-y:x*y;return isFinite(r)?r:[5]}
return FC(n)};
let K=()=>{while(s[i]<=" ")i++};
let D=c=>c>="0"&&c<="9";
let W=c=>c&&/[A-Za-z0-9_$]/.test(c);
let BN=(nx,op)=>{let n=nx();while(1){K();let o=op();if(o<0)return n;n=[8,o,n,nx()]}};
let CO=()=>{let c=s[i];if(c=="=")return i++,0;if(c=="<")return s[i+1]=="="?(i+=2,4):s[i+1]==">"?(i+=2,1):(i++,2);if(c==">")return s[i+1]=="="?(i+=2,5):(i++,3);return -1};
let E=()=>BN(CT,CO);
let CT=()=>BN(AD,()=>s[i]=="&"?(i++,11):-1);
let AD=()=>BN(MU,()=>s[i]=="+"?(i++,6):s[i]=="-"?(i++,7):-1);
let MU=()=>BN(PW,()=>s[i]=="*"?(i++,8):s[i]=="/"?(i++,9):-1);
let PW=()=>BN(SG,()=>s[i]=="^"?(i++,10):-1);
let SG=()=>{K();let c=s[i];if(c=="-"||c=="+"){i++;return[7,c=="-"?45:43,SG()]}return PO()};
let PO=()=>{let n=PR();while(1){K();if(s[i]!="%")return n;i++;n=[7,37,n]}};
let RF=()=>{let j=i;if(s[j]=="$")j++;let c=s[j];if(!c)return null;let u=c.toUpperCase();if(u<"A"||u>"Z")return null;let col=u.charCodeAt(0)-65;j++;if(s[j]=="$")j++;let ds=j;while(D(s[j]))j++;if(j==ds)return null;let row=+s.slice(ds,j);if(row<1||row>999||W(s[j]))return null;i=j;return[col,row-1]};
let PR=()=>{K();let c=s[i];
if(c=="("){i++;let n=E();K();i++;return n}
if(c=='"'){i++;let o="";while(i<s.length){let h=s[i];if(h=='"'){if(s[i+1]=='"'){o+='"';i+=2}else{i++;break}}else{o+=h;i++}}return[1,o]}
if(D(c)||c=="."&&D(s[i+1])){let m=/^\d*\.?\d+([eE][+-]?\d+)?/.exec(s.slice(i));i+=m[0].length;return[0,Number(m[0])]}
if(c!="$"){let j=i;while(W(s[j])&&s[j]!="$")j++;let k=j;while(s[k]<=" ")k++;if(s[k]=="("&&j>i){let nm=s.slice(i,j).toUpperCase();i=k+1;let A=[];while(1){K();if(s[i]==")"){i++;break}if(s[i]==","){A.push([5]);i++;continue}A.push(E());K();if(s[i]==","){i++;continue}if(s[i]==")"){i++;break}break}return[9,FN.indexOf(nm),A]}}
let rf=RF();
if(rf){K();if(s[i]==":"){i++;K();let g=RF(),c1=Math.min(rf[0],g[0]),c2=Math.max(rf[0],g[0]),r1=Math.min(rf[1],g[1]),r2=Math.max(rf[1],g[1]);for(let r=r1;r<=r2;r++)for(let cc=c1;cc<=c2;cc++)R.push(r*26+cc);return[4,c1,r1,c2,r2]}R.push(rf[1]*26+rf[0]);return[3,rf[1]*26+rf[0]]}
let b=i;while(W(s[b]))b++;let w=s.slice(i,b).toUpperCase();i=b;return w=="TRUE"?[2,true]:w=="FALSE"?[2,false]:[6]};
for(let id of f.readdirSync(I).sort()){C={};M={};Y={};let FL=[];
for(let ln of f.readFileSync(I+"/"+id+"/workbook.txt","utf8").split("\n")){let tb=ln.indexOf("\t");if(tb<0)continue;let ref=ln.slice(0,tb),ct=ln.slice(tb+1),x=(+ref.slice(1)-1)*26+ref.charCodeAt(0)-65;
if(ct[0]=="="){s=ct.slice(1);i=0;R=[];C[x]=[0,E(),R];FL.push([ref,x])}
else if(ct[0]=="'")C[x]=[1,ct.slice(1)];
else if(ct=="TRUE")C[x]=[1,true];
else if(ct=="FALSE")C[x]=[1,false];
else if(/^-?\d+(\.\d+)?$/.test(ct))C[x]=[1,Number(ct)];
else C[x]=[1,ct]}
let SU={};for(let[ref,x]of FL)SU[x]=C[x][2].filter(y=>C[y]&&!C[y][0]);
for(let[ref,x]of FL){let st=[...SU[x]],sn={};while(st.length){let y=st.pop();if(y==x){Y[x]=1;break}if(sn[y])continue;sn[y]=1;for(let z of SU[y])st.push(z)}}
let out="";for(let[ref,x]of FL){let v=G(x);out+=ref+"\t"+(q(v)?EC[v[0]]:v==null?"0":N(v)?String(v):typeof v=="boolean"?v?"TRUE":"FALSE":JSON.stringify(v))+"\n"}
f.mkdirSync(O+"/"+id,{recursive:true});f.writeFileSync(O+"/"+id+"/values.txt",out)}
