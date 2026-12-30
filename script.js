const el = id => document.getElementById(id);
const cards = [...document.querySelectorAll('article')];
function filter(){
  const words = el('q').value.toLowerCase().trim().split(/\s+/);
  const kind = el('kind').value, budget = el('budget').value;
  let count=0;
  for(const card of cards){
    const {type,price,keys}=card.dataset;
    const text=(keys+' '+card.textContent).toLowerCase();
    const affordable=!budget || (budget==='ask' ? price==='ask' : Number(price)<=Number(budget));
    card.hidden=!(affordable && (!kind||kind===type) && words.every(w=>text.includes(w)));
    if(!card.hidden) count++;
  }
  el('results').textContent=count ? count+' matching project'+(count===1?'':'s') : 'No matches. Clear filters or try another location.';
}
el('finder').onsubmit=e=>{e.preventDefault();filter();el('projects').scrollIntoView()};
el('reset').onclick=()=>{el('finder').reset();filter()};
function money(n){return '₹'+Math.round(n).toLocaleString('en-IN')}
function calculate(){
  const p=+el('amount').value,r=+el('rate').value/1200,n=+el('years').value*12;
  if(!el('calc').checkValidity()){
    el('monthly').textContent='—';
    el('interest').textContent='Enter a valid amount, rate and term.';
    return;
  }
  const emi=r ? p*r/(-Math.expm1(-n*Math.log1p(r))) : p/n;
  el('monthly').textContent=money(emi);
  el('interest').textContent='Total interest '+money(emi*n-p)+' · Repayment '+money(emi*n);
}
el('calc').oninput=calculate;
el('calc').onsubmit=e=>e.preventDefault();
calculate();
