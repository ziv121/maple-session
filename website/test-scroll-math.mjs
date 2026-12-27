import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluate} from './scroll-math.mjs';
const base={base:36,target:48,slots:7,chance:.6,gain:2,baseCost:5,scrollCost:.75};
test('at least 48 includes six and seven successes, not just six',()=>{
 const r=evaluate(base),p=7*.6**6*.4+.6**7;
 assert.ok(Math.abs(r.probability-p)<1e-12);
 assert.ok(Math.abs(r.meanCost-10.25/p)<1e-9);
 assert.equal(r.tries50,5);assert.equal(r.tries90,14);
 assert.ok(1-(1-p)**r.tries90>=.9);assert.ok(1-(1-p)**(r.tries90-1)<.9);
});
test('early-stop spending matches all 128 possible seven-scroll outcomes',()=>{
 let totalCost=0,successProbability=0;
 for(let mask=0;mask<128;mask++){
  const bits=Array.from({length:7},(_,i)=>(mask>>i)&1),count=bits.reduce((a,b)=>a+b,0),weight=.6**count*.4**(7-count);
  let used=0,successes=0;
  for(const bit of bits){if(successes+7-used<6)break;successes+=bit;used++;}
  totalCost+=weight*(5+.75*used);if(successes>=6)successProbability+=weight;
 }
 const r=evaluate({...base,stopEarly:true});
 assert.ok(Math.abs(r.attemptCost-totalCost)<1e-10);
 assert.ok(Math.abs(r.probability-successProbability)<1e-12);
 assert.ok(Math.abs(r.meanCost-totalCost/successProbability)<1e-9);
 assert.ok(r.meanCost<evaluate(base).meanCost);
});
test('already met, impossible, zero chance and certain success',()=>{
 assert.equal(evaluate({...base,target:36}).meanCost,5);
 assert.equal(evaluate({...base,target:51}).meanCost,null);
 assert.equal(evaluate({...base,chance:0}).tries90,null);
 assert.equal(evaluate({...base,chance:1}).meanCost,10.25);
 assert.equal(evaluate({...base,slots:0}).probability,0);
 assert.throws(()=>evaluate({...base,chance:1.1}),RangeError);
 assert.throws(()=>evaluate({...base,slots:7.5}),RangeError);
});
test('odd target uses the next reachable ATK and probability decreases with target',()=>{
 assert.equal(evaluate({...base,target:49}).probability,evaluate({...base,target:50}).probability);
 let previous=1;for(let target=36;target<=51;target++){const r=evaluate({...base,target});assert.ok(r.probability<=previous);previous=r.probability;}
});
