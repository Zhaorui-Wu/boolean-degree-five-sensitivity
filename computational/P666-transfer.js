'use strict';
// Independent full-mask check of the two legacy 666 functionals.
// Their coefficient dictionaries are the only data imported.
function transfer666(){
 const linked={"100000":345887,"100010":8619,"100100":116226,"101000":77093,"110000":-206395,"000000":82913,"020000":71526,"001000":-150789,"011001":38019,"031001":-3499,"002000":1655,"012001":1068,"012000":17745,"033003":4377,"000010":-63167,"011010":4815,"021010":2675,"032012":110,"033013":1010,"000020":-10444,"030020":-1663,"012021":279,"022022":10276,"003020":1203,"000100":-284330,"010100":78842,"001100":18338,"011101":18671,"022102":-1047,"013101":-972,"000110":13279,"012110":-684,"000120":10385,"011121":-1812,"012120":-190,"033123":-8397,"000200":17814,"020200":3255,"030200":5116,"011200":-2507,"021200":-531,"022202":-5634,"003200":-31,"033203":1728,"011210":-646,"010220":-296,"031221":1314,"003220":1731,"002300":-735,"022302":-508,"010310":-441,"001310":-1308,"002310":-115,"011321":-5718,"023322":18668,"033323":-21831,"000400":-11869,"001400":-3434,"031401":-1175,"012400":750,"013401":199,"033403":6881,"000410":-1910,"030410":-671,"012410":1650,"023412":4932,"011420":73,"021420":4085,"022422":30499,"011501":10990,"002500":2740,"022502":-4651,"023502":-3307,"020510":184,"011511":23,"011510":1520,"002510":2377,"012511":2156,"022512":144,"023512":-14678,"000520":7407,"030520":586,"001520":37,"011520":4696,"012520":-4081,"022521":-4666,"020100":-25136,"030100":-6525},opposite=Object.fromEntries([["0000",371],["1000",22],["0100",-765],["0200",357],["0300",-40],["0040",-94],["0140",105],["0001",-1070],["1001",-66],["0101",1962],["0341",-66],["0002",745],["0202",90],["0004",-340],["0304",-45],["0044",-25],["0344",-140],["0105",12],["0305",-166],["0201",-738],["0102",-1605]]);
 const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n},gcd=(a,b)=>b?gcd(b,a%b):a;
 const N=16384,wt=Array.from({length:N},(_,x)=>pc(x));
 const check=x=>{if(!Number.isSafeInteger(x))throw Error('precision');return x};
 function cert(link){
  const C=14,tag=x=>link?[x&1,wt[x&C],wt[x&112],wt[x&15872],wt[x&384],wt[(x&C)&(x>>3)]].join(''):[x&1,wt[x&C],wt[x&240],wt[x&16128]].join('');
  const dict=link?linked:opposite,mul={};let den=1;
  for(let x=0;x<N;x++){let k=tag(x);mul[k]=(mul[k]||0)+1}
  for(let k of Object.keys(dict)){
    if(!mul[k])throw Error('orbit');
    if(!link)den=den/gcd(den,mul[k])*mul[k];
  }
  let upper=0,lower=0,mu=[],masses=0;
  for(let x=0;x<N;x++){
    let t=tag(x),v=check((dict[t]||0)*(link?1:den/mul[t]));
    mu.push(v);masses+=Math.abs(v);
    let fix=wt[x]<=2?+(x!==0):null;
    if(link){
      if(!(x&496)&&[1,2].includes(wt[x&15872])&&!!(x&1)!==!!(x&C))fix=1;
    }else if(t==='0102'||t==='0201')fix=1;
    upper=check(upper+32*(fix===null?Math.max(0,v):v*fix));
    lower=check(lower+16*v);
  }
  if(masses*10000>=2**53)throw Error('budget');
  for(let stride=1;stride<N;stride*=2)for(let i=0;i<N;i+=2*stride)for(let j=i;j<i+stride;j++){
    let a=mu[j],b=mu[j+stride];mu[j]=check(a+b);mu[j+stride]=check(a-b);
  }
  let maxAbs=[0,0,0],center=0,known=0;
  for(let x=1;x<N;x++)if([1,3,5].includes(wt[x])){
    let d=wt[x],m=mu[x],a=!!(x&1),c=!!(x&C),r;
    if(a&&c){
      r=d===5&& (link?[18,36,72,384]:[48,192]).every(p=>wt[x&p]===1)
         &&(link||wt[x&C]===2)?1:0;
      known+=r;
    }else{
      r=d===1?(m>=0?2:1):d===3?(m>=0?0:-1):(m>=0?1:-1);
      if(a&&d===5)center=Math.max(center,m);
      if(!a){let i=(d-1)/2;maxAbs[i]=Math.max(maxAbs[i],Math.abs(m))}
    }
    lower=check(lower-r*m);
  }
  const scale=link?1:32*den,charge=Math.max(...maxAbs),gap=lower-upper-center-2*charge;
  if(known!==(link?14:12)||gap<=0)throw Error("666");
  return {known,den,scale,upper,lower,center,maxAbs,charge,gap,normalizedGap:check(gap/scale)};
 }
 return {linked:cert(true),opposite:cert(false)};
}
if(typeof module!=='undefined'&&module.exports)module.exports=transfer666;
transfer666;