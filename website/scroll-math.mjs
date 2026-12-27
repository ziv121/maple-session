export function distribution(n,p){
 let d=[1];
 for(let i=0;i<n;i++){
  const next=Array(d.length+1).fill(0);
  d.forEach((v,j)=>{next[j]+=v*(1-p);next[j+1]+=v*p;});
  d=next;
 }
 return d;
}
export function evaluate({base,target,slots,chance,gain,baseCost,scrollCost,stopEarly=false}){
 if(![base,target,slots,chance,gain,baseCost,scrollCost].every(Number.isFinite)||base<0||target<0||!Number.isInteger(slots)||slots<0||slots>15||chance<0||chance>1||gain<=0||baseCost<0||scrollCost<0)throw new RangeError('Invalid calculator inputs');
 const required=Math.max(0,Math.ceil((target-base)/gain));
 if(required===0)return {required,probability:1,expectedScrolls:0,attemptCost:baseCost,meanCost:baseCost,meanAttempts:1,tries50:1,tries90:1};
 const probability=required>slots?0:Math.min(1,distribution(slots,chance).slice(required).reduce((a,b)=>a+b,0));
 let expectedScrolls=required>slots?0:slots;
 if(stopEarly&&required<=slots){
  expectedScrolls=0;
  for(let used=0;used<slots;used++){
   const needed=Math.max(0,required-(slots-used));
   expectedScrolls+=distribution(used,chance).slice(needed).reduce((a,b)=>a+b,0);
  }
 }
 const attemptCost=baseCost+scrollCost*expectedScrolls;
 const tries=q=>probability<=0?null:probability>=1?1:Math.ceil(Math.log1p(-q)/Math.log1p(-probability));
 return {required,probability,expectedScrolls,attemptCost,meanCost:probability>0?attemptCost/probability:null,meanAttempts:probability>0?1/probability:null,tries50:tries(.5),tries90:tries(.9)};
}
