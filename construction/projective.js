function verifyProjectivePair(){
  const certificates=[{"Vds":-13128908,"t":-2138846,"h":3306509,"C6":4155306,"SJ":2208562,"UF":692551,"K0":3935716,"pF":-7436477,"pG":-5468619,"pR":-5468619,"P6":10937238,"N12":448469,"sc0":1145339,"hc1":1623188,"w01":173803,"w11-":-562654,"hc2":3298238,"w02":-1018019,"w12+":1624025,"w22-":-2685395,"sc3":948245,"w03":408076,"w23":610416,"th0":-2173838,"tc0":469679,"ef0":677534,"et0":-226410,"tp1":2027867,"th1":-6113113,"ta1":1623188,"ef1":-2712491,"tp2":-756105,"th2":-20939,"ta2":561817,"tp3":1477499,"th3":-6788056,"tc3":948245},{"Vds":-11926129,"t":-5114078,"h":4516404,"ta":-70569,"C6":5716074,"SJ":2540477,"UF":846826,"K0":1321125,"pF":-3599009,"pG":-4869248,"pR":-4869248,"P6":9738496,"N12":550437,"sc0":1213261,"w00":179842,"sc1":-70569,"hc1":1617322,"hc2":3105028,"w02":-1343778,"w12+":2468708,"w12-":-218667,"w22-":-3105028,"sc3":792508,"w03":890,"w23":792508,"th0":-1891766,"tc0":1072124,"ef0":178432,"et0":-28324,"tp1":3129991,"th1":-6639229,"ta1":1617322,"ef1":-2983572,"tc2":70569,"ta2":987963,"tp3":2557929,"th3":-7393474,"tc3":863077}];
  function verify(s){
    const λ=certificates[+(s==6)],b0=s<2?2-s:s>4?2*(s-4):0;
    const rhs={Vds:2*(58-s),p:66,t:220,v:12,h:274+2*s,ta:-16-2*s,
      C6:0,SJ:338-2*b0,UF:3*(14-b0),K0:60,N12:20*(52-b0),pF:22,pG:-20,pR:90,P6:2};
    for(let key of ['C6','SJ','UF','K0','N12'])if(!(λ[key]>=0))throw Error("dual sign");
    const bin=x=>x*(x-1)/2,pos=x=>Math.max(0,x),dot=A=>Object.entries(A).reduce((t,[k,v])=>t+(λ[k]||0)*v,0);
    const m={},counts={},put=(A,k,v)=>{A[k]=(A[k]||0)+v};
    function submit(type,A){
      let value=dot(A);
      if(!Number.isSafeInteger(value))throw Error('arithmetic');
      m[type]=Math.min(m[type]??Infinity,value);counts[type]=(counts[type]||0)+1;
    }
    // raw labels 0..5 = S00,S10,S01,X10,X01,X11; S means within a sector.
    const cls=[0,1,1,2,2,3],A=[0,1,0,1,0,1],B=[0,0,1,0,1,1],G=[1,0,0,1,1,0];
    function wedge(l,r){
       let i=cls[l],j=cls[r],sub=A[l]+B[l]==1&&A[r]+B[r]==1?(A[l]==A[r]?'+':'-'):'';
       return 'w'+Math.min(i,j)+Math.max(i,j)+sub;
    }
    for(let i=0;i<=5;i++)for(let j=0;j<=5-i;j++)for(let k=0;k<=6;k++)for(let l=0;l<=6-k;l++){
       let n=[5-i-j,i,j,k,l,6-k-l],a=i+k+n[5],b=j+l+n[5];
       if(a>6||b>6||n[0]+k+l<3)continue;
       let R={v:1,Vds:a+b,SJ:(6-a)**2+(6-b)**2,C6:+(a==6)+ +(b==6)};
       for(let p=0;p<6;p++){
         let c=cls[p];put(R,'sc'+c,n[p]*(a+b));
         if(A[p]+B[p]==1)put(R,'hc'+c,n[p]*(A[p]?a:b));
         for(let q=0;q<=p;q++)put(R,wedge(p,q),p==q?bin(n[p]):n[p]*n[q]);
       }
       submit("v",R);
    }
    for(let l=0;l<6;l++)for(let h=A[l]+B[l];h<=6;h++)for(let a=-3;a<=2;a++)for(let b=-3;b<=2;b++){
       let c=cls[l],g=A[l]+B[l],e=+(l<3),u=G[l],C=bin(a+1)+bin(b+1);
       if(C>5-b0)continue;
       let R={p:1,h,ta:a+b,SJ:(6-h)**2,C6:-2*(pos(a)+pos(b)),UF:3*C,N12:20*C};
       put(R,'tp'+c,-10);put(R,'th'+c,g-h);
       put(R,'sc'+c,h-a-b-24-g-4*u);put(R,'tc'+c,2*e+a+b-8+4*g);
       if(g==1){let t=A[l]?a:b;put(R,'hc'+c,h-t+u-14);put(R,'ta'+c,e+t)}
       if(e){put(R,'ef'+c,-2);put(R,'et'+c,-4);R.pG=-g;R.pR=3*g}
       submit("p",R);
    }
    for(let i=0;i<6;i++)for(let j=i;j<6;j++)for(let k=j;k<6;k++){
       let z=[i,j,k],e=z.filter(l=>l<3).length;if(e!=1&&e!=3)continue;
       let u=A[i]+A[j]+A[k],v=B[i]+B[j]+B[k];
       for(let f=0;f<=+(e==3);f++)for(let h=0;h<=1;h++)for(let g=0;g<=1;g++)for(let x=0;x<=1;x++){
          let y=1-h+g-2+e-f-x;if(y<0||y>1)continue;
          let a=2-h-u-x,b=2-h-v-y,need=pos(f-2*a)+pos(f-2*b);
          let R={t:1,SJ:2*(bin(a)+bin(b)),N12:5*need,UF:f?need:0};
          if(e==1&&h&&i==0&&k==5&&(j==3||j==4))R.UF=2;
          if(e==3){R.K0=3*h;R.pF=h;R.pG=-g;R.pR=2*(h+g);R.N12+=40*h}
          for(let p=0;p<3;p++){
            let l=z[p],c=cls[l];put(R,wedge(l,z[(p+1)%3]),-1);
            put(R,'tp'+c,1);put(R,'th'+c,h);put(R,'sc'+c,g);put(R,'tc'+c,a+b);
            if(A[l]+B[l]==1){put(R,'hc'+c,A[l]?x:y);put(R,'ta'+c,A[l]?a:b)}
            if(l<3){put(R,'ef'+c,f);put(R,'et'+c,+(e==3))}
          }
          submit("t",R);
       }
    }
    submit('K',{K0:-1,SJ:2});
    submit('F4',{K0:1,pF:1,pR:1,N12:20});submit('G4',{pG:1,pR:-1});
    submit('F5',{pF:-1});submit('G5',{pG:-1});
    submit('F6',{pF:1,pR:-1,N12:-20,P6:1});submit('G6',{pG:1,pR:1,P6:1});
    let low=12*m.v+66*m.p+220*m.t,high=dot(rhs);
    for(let [k,n] of Object.entries({K:90,F4:30,G4:30,F5:12,G5:12,F6:2,G6:2}))low+=n*Math.min(0,m[k]);
    if(!Number.isSafeInteger(low-high)||low<=high)throw Error('no certificate: '+[s,low,high]);
    return {s,counts,m,low,high,gap:low-high}
  }
  return [-1,0,1,2,3,4,5,6].map(verify)
}