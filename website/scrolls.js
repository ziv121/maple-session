import {evaluate} from './scroll-math.mjs';
const ids=['base','target','baseCost','scrollCost','slots','chance','gain'],el=id=>document.getElementById(id),num=new Intl.NumberFormat('en-US',{maximumFractionDigits:2});
const percent=x=>x>0&&x<.0001?'<0.01%':num.format(x*100)+'%';
const fmt=x=>x===null?'Not reachable':num.format(x),money=x=>x===null?'Not reachable':fmt(x)+'m';
let current=null;
const params=new URL(location.href).searchParams;
for(const id of ids){const v=params.get(id),input=el(id),old=input.value;if(v!==null&&v.trim()&&Number.isFinite(Number(v))){input.value=v;if(!input.validity.valid)input.value=old;}}
el('stopEarly').checked=params.get('stopEarly')==='1';
if(params.has('buy')){el('buy').value=params.get('buy');if(!el('buy').validity.valid)el('buy').value='';}
function read(){
 for(const id of [...ids,'buy'])if(!el(id).validity.valid)throw new Error('Check your numbers. Slots and ATK must be whole numbers; costs cannot be negative.');
 return {base:el('base').valueAsNumber,target:el('target').valueAsNumber,baseCost:el('baseCost').valueAsNumber,scrollCost:el('scrollCost').valueAsNumber,slots:el('slots').valueAsNumber,chance:el('chance').valueAsNumber/100,gain:el('gain').valueAsNumber,stopEarly:el('stopEarly').checked};
}
function update(){
 try{
  const s=read(),r=evaluate(s);current={s,r};el('error').textContent='';el('share').disabled=false;
  el('results-title').textContent='At least '+s.target+' ATK';el('probability').textContent=percent(r.probability);el('meanCost').textContent=money(r.meanCost);el('meanAttempts').textContent=fmt(r.meanAttempts);el('tries50').textContent=fmt(r.tries50);el('tries90').textContent=fmt(r.tries90);
  el('explanation').textContent=r.required===0?'Your starting item already meets the target. No scrolls are needed.':r.probability===0?'This target cannot be reached with these slots, chance and scroll effect.':r.required+' or more successes needed. '+fmt(r.expectedScrolls)+' scrolls and '+money(r.attemptCost)+' spent per fresh attempt on average.';
  const buy=el('buy').valueAsNumber;el('comparison').hidden=!Number.isFinite(buy)||r.meanCost===null;
  if(!el('comparison').hidden){const difference=buy-r.meanCost;el('comparison').textContent='That listing is '+money(Math.abs(difference))+' '+(difference>=0?'above':'below')+' the average crafting spend. Compare the same ATK, other stats and remaining slots. Resale of failed items is not included.';}
  const rows=document.createDocumentFragment();
  for(let k=0;k<=s.slots;k++){
   const atk=s.base+k*s.gain,entry=evaluate({...s,target:atk}),tr=document.createElement('tr');
   if(k===r.required)tr.className='selected';
   for(const text of [atk,percent(entry.probability),money(entry.meanCost),fmt(entry.meanAttempts)]){const td=document.createElement('td');td.textContent=String(text);tr.append(td);}
   rows.append(tr);
  }
  el('targets').replaceChildren(rows);el('share-status').textContent='';el('share-fallback').hidden=true;
 }catch(e){current=null;el('error').textContent=e.message;el('share').disabled=true;for(const id of ['probability','meanCost','meanAttempts','tries50','tries90'])el(id).textContent='—';el('explanation').textContent='Update the inputs to calculate a result.';el('comparison').hidden=true;el('targets').replaceChildren();}
}
el('inputs').addEventListener('submit',e=>e.preventDefault());el('inputs').addEventListener('input',update);
for(const b of document.querySelectorAll('[data-base]'))b.addEventListener('click',()=>{el('base').value=b.dataset.base;el('baseCost').value=b.dataset.cost;update();});
el('share').addEventListener('click',async()=>{
 if(!current)return;
 const u=new URL('/scrolls',location.origin);for(const id of ids)u.searchParams.set(id,el(id).value);if(el('stopEarly').checked)u.searchParams.set('stopEarly','1');if(el('buy').value)u.searchParams.set('buy',el('buy').value);
 const {s,r}=current,text=`At least ${s.target} ATK: ${num.format(r.probability*100)}% chance per item; ${money(r.meanCost)} average crafting spend. ${s.base} starting ATK, ${s.slots} slots, ${s.chance*100}% scrolls (+${s.gain} ATK), item ${money(s.baseCost)}, scroll ${money(s.scrollCost)}. ${s.stopEarly?'Stop when target is impossible.':'Use every slot.'} Failed-item resale/fees excluded; prices are my inputs, not live quotes. Maple Session calculator: ${u.href}`;
 try{await navigator.clipboard.writeText(text);el('share-status').textContent='Copied. The link includes your chosen numbers.';}catch{el('share-text').value=text;el('share-fallback').hidden=false;el('share-text').focus();el('share-text').select();el('share-status').textContent='Select and copy the result below.';}
});
update();
