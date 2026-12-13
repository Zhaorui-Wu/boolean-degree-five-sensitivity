function firm777(u,opt={}){
 let {E,F,G,L,Q}=ap(),A=F.project([...L.list(7,7,7)][27]),{D}=E;
 let V=Q.filter(x=>D[x]===4&&x<128&&x!==u),pool=[],need=31|u;
 function full(R){
   let m=0,t=R[0];
   for(let a of R)m|=a;
   if((need&~m)!==0)return;
   let seen=[R[0]];
   for(let a of seen)for(let v of R)if(!seen.includes(v)&&D[v&a]===3)seen.push(v);
   if(seen.length<4)return;
   pool.push(R.slice());
 }
 function rec(R,i){if(R.length===4)return full(R);for(let k=i;k<V.length;k++){R.push(V[k]);rec(R,k+1);R.pop()}}
 rec([],0);
 let nodes=0,depth=0,leaves=0,iters=0,low=1e15,fail=null,non=0;
 function go(P,X,d){
   if(fail)return;
   if(nodes++>=(opt.limit??800)){fail=['limit',P.length];return}
   depth=Math.max(depth,d);
   let counts=new Int16Array(512);for(let t of P)for(let v of t)counts[v]++;
   let neg=V.filter(x=>counts[x]===P.length),forbid=Q.filter(x=>!counts[x]);
   let z=G.run(A,{s:1,n:4,pos:u,neg,forbid,S:P.length===1?(opt.last??240):d?(opt.steps??32):160,chk:8,X,ret:true});
   iters+=z.V.at(-1)[0];
   if(z.val>0){leaves++;low=Math.min(low,z.val);return}
   if(P.length===1){fail=[P[0],z.val];return}
   let v=fwt(z.U.slice()),j=-1;
   for(let a of V)if(counts[a]&&counts[a]<P.length&&(j<0||v[a]<v[j]))j=a;
   if(j<0)throw Error('branch');
   go(P.filter(t=>t.includes(j)),z.X,d+1);go(P.filter(t=>!t.includes(j)),z.X,d+1)
 }
 if(pool.length)go(pool,null,0);
 if(!fail&&pool.length&&nodes!==2*leaves-1)throw Error("tally");
 return {u,nodes,depth,leaves,low,iters,count:pool.length,fail};
}