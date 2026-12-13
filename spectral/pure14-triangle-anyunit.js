'use strict';
// node pure14-triangle-anyunit.js
function triFamilies(d,cb){
 const sz=d.length,set=[];
 let n=0;
 function rec(i,l){
  if(i===sz){n++;cb(set);return;}
  if(!d[i]){
   let sum=0,max=0;for(let j=i+1;j<sz;j++){sum+=d[j];max=Math.max(max,d[j]);}
   if(max*3<=sum)rec(i+1,0);
   return;
  }
  for(let j=i+1;j<sz-1;j++)if(d[j])
   for(let k=j+1;k<sz;k++)if(d[k]&&j*sz+k>=l){
    d[i]--;d[j]--;d[k]--;
    set.push((1<<i)|(1<<j)|(1<<k));rec(i,j*sz+k+1);set.pop();
    d[i]++;d[j]++;d[k]++;
   }
 }
 rec(0,0);return n;
}
function main(){
 const V=Array.from({length:8},(_,j)=>1<<j),pc=x=>x?1+pc(x&(x-1)):0,A=Array.from({length:256},(_,j)=>j),E=A.filter(e=>pc(e)===2),sub=(m,h)=>(m&h)===h;
 const seen=new Set(),graphs=new Map(),stat={};
 const bynum=(a,b)=>a-b,enc=(v,p)=>V.reduce((s,b,i)=>s|(v&b?p[i]:0),v&1792);
 function perms(tags,order,cb){
    let p=[1];
    function gen(r){
      let k=p.length;
      if(!r){cb(p);return;}
      for(let j=1;j<8;j++)if((r&V[j])&&tags[j]===order[k]){
        p.push(V[j]);gen(r^V[j]);p.pop();
      }
    }
    gen(254);
 }
 function orbit(T,kind){
   let code=T.slice().sort(bynum).join(',');
   if(seen.has(code))return;
   let d=V.map(i=>T.filter(t=>t&i).length);
   perms(d,d,p=>seen.add(T.map(x=>enc(x,p)).sort(bynum).join(',')));
   stat.orbits=(stat.orbits||0)+1;
   let odd=E.filter(e=>T.reduce((s,t)=>s+sub(t,e),0)&1);
   if(kind===3)odd.push(3,5,6);
   const need=V.map((v,i)=>odd.filter(e=>e&v).length/2-!!i);
   if(need.some(x=>x<0))return;
   let r=(odd.length-7)/2;
   if(r<1)return;
   let neg=[];
   function rec(i){
     while(i<8&&!need[i])i++;
     if(i===8){graph();return;}
     let opts=V.map((v,k)=>k>i&&need[k]&&odd.includes(v|V[i])?k:-1).filter(k=>k>=0);
     function take(j,s){
       if(!s){rec(i+1);return;}
       for(let a=j;a<=opts.length-s;a++){
         let k=opts[a],e=V[i]|V[k];
         neg.push(e);need[k]--;take(a+1,s-1);need[k]++;neg.pop();
       }
     }
     take(0,need[i]);
   }
   function graph(){
     let tags=V.map(i=>neg.filter(e=>e&i).length);
     if(tags.some((v,i)=>v!==odd.filter(e=>e&V[i]).length/2-!!i))throw Error("assignment");
     stat.signs=(stat.signs||0)+1;
     let pos=odd.filter(e=>!neg.includes(e));
     let order=[tags[0],...tags.slice(1).sort(bynum)],list=[],best=null;
     perms(order,tags,p=>{
       let h=neg.map(e=>enc(e,p)).sort(bynum),g=pos.map(e=>enc(e,p)).sort(bynum),key=h.join(',')+'/'+g.join(',');
       if(best===null||key<best){best=key;list=[];}
       if(key===best)list.push([p.slice(),h,g]);
     });
     if(!graphs.has(best))graphs.set(best,{neg:list[0][1],pos:list[0][2],W:new Map()});
     const {W}=graphs.get(best);
     for(let [p] of list){
       if(kind===1){let T1=T.map(t=>enc(t,p)).concat([769,1281,1537]).sort(bynum);W.set(T1.join(','),T1);}
       else {
         for(let u of [1,2,4])for(let v of [1,2,4])if(v!==u){
           let w=7^u^v;
           let T3=T.concat([768|u,1280|v,1536|w,256|u|v,512|u|w,1024|v|w]).map(t=>enc(t,p)).sort(bynum);
           W.set(T3.join(','),T3);
         }
       }
     }
   }
   rec(0);
 }
 stat.families=[];
 for(let d of [[1,3,3,3,3,3,3,2],[2,3,3,3,3,3,2,2]])stat.families.push(triFamilies(d,T=>orbit(T,1)));
 for(let d of [[1,3,2,2,2,2],[2,2,2,2,2,2]])stat.families.push(triFamilies(d,T=>orbit(T.map(t=>(t&1)|((t&62)<<2)),3)));
 stat.labeled=seen.size;
 const counts={};for(let {neg,W} of graphs.values()){let v=counts[neg.length]??=[0,0,0,0];v[0]++;v[1]+=W.size;v[2]=Math.max(v[2],W.size);v[3]+=W.size*(W.size+1)/2;}
 return {stat,counts,graphs};
}
function finish(input){
 const {graphs,stat,counts}=input;
 const sub=(m,h)=>(m&h)===h,pc=x=>x?1+pc(x&(x-1)):0,A=Array.from({length:2048},(_,i)=>i),ns=A.map(m=>pc(m&255)),ps=A.map(m=>pc(m&1792)),mult=A.map(m=>pc(m)>=2);
 const delta5=[],result={};
 for(let {neg,pos,W} of graphs.values()){
   const r=neg.length,st=result[r]??=[0,0,0,0];
   const gg=A.map(m=>pos.reduce((a,t)=>a+sub(m,t),0)-neg.reduce((a,t)=>a+sub(m,t),0)-ps[m]*(ps[m]-1)/2);
   // z is bit 0. It is active at both b,c, but T_bcz = 0, not 1.
   const D=A.map(m=>1+ps[m]-ns[m]+(m&1)+gg[m]);
   let links=[];
   for(let T of W.values()){
     let f=new Int8Array(2048),good=true;
     st[0]++;
     for(let m=0;m<2048;m++){
       let b=gg[m];for(let t of T)b+=mult[m&t];
       if(b&1)throw Error('parity');
       let g=-1+ns[m]-b/2;f[m]=g;
       if(Math.abs(g)>2||Math.abs(g+D[m])>2){good=false;break;}
     }
     if(!good)continue;
     st[1]++;
     links.push({T,f});
     for(let {T:U,f:h} of links){
       st[2]++;
       let m=0;
       while(m<2048&&Math.abs(f[m]-h[m])<=2&&Math.abs(f[m]+h[m]+D[m])<=2)m++;
       if(m<2048)continue;
       st[3]++;
       // Only the r=1, delta=5 continuation is needed for the U12 selector.
       if(r===1){
         const stats=require('./pure14-c3one5.js').twoLight(neg,pos,T,U);
         if(stats.hits)throw Error('unresolved two-light extension');
         delta5.push({neg,pos,T,U,stats});
       }
     }
   }
 }
 return {stat,counts,result,delta5};
}
console.log(JSON.stringify(finish(main())));
