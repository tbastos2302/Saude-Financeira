/* Lançar conta/receita/aporte a partir do Planejamento (puxa o valor planejado, editável) */
(function(){
 const KIND={saida:'conta fixa',entrada:'receita',investimento:'aporte'};
 const origModal=txModal,origSave=saveTx;
 const ymSel=()=>{const d=document.getElementById('tDate');return d&&d.value?d.value.slice(0,7):E.curYm};
 function list(kind,ym){return S.recurrences.filter(r=>r.kind===kind&&r.active!==false&&r.start<=ym&&(!r.end||ym<=r.end)).sort((a,b)=>a.day-b.day)}
 function planned(r,ym){const o=S.occ[r.id+'|'+ym]||{};return o.amount!=null?o.amount:recAmount(r,ym)}
 let auto=null;

 window.txModal=txModal=function(id,def={}){
  origModal(id,def);
  const ty=document.getElementById('tType');
  if(id||!ty||!KIND[ty.value])return;
  const kind=ty.value,ym=ymSel(),rs=list(kind,ym);
  if(!rs.length)return;
  const grid=ty.nextElementSibling;
  grid.insertAdjacentHTML('beforebegin',`<div class="f"><label>Escolher do Planejamento (${KIND[kind]})</label>
   <select id="tRec"><option value="">— lançamento avulso (fora do planejamento) —</option>
   ${rs.map(r=>{const o=S.occ[r.id+'|'+ym]||{};return `<option value="${r.id}">${esc(r.name)} · dia ${r.day} · ${fmt(planned(r,ym))}${o.status==='realizado'?' · já realizado':''}</option>`}).join('')}</select></div>`);
  auto=null;
  const sel=document.getElementById('tRec');
  sel.onchange=()=>fill(true);
  document.getElementById('tDate').addEventListener('change',()=>fill(false));
  if(window._presetRec){sel.value=window._presetRec;window._presetRec=null;fill(true)}
 };
 function fill(fromSelect){
  const sel=document.getElementById('tRec');if(!sel)return;
  const r=S.recurrences.find(x=>x.id===sel.value),amt=document.getElementById('tAmt'),desc=document.getElementById('tDesc');
  const note=document.getElementById('tRecNote');note&&note.remove();
  if(!r){auto=null;return}
  const ym=ymSel(),v=planned(r,ym),txt=String(Math.round(v*100)/100).replace('.',',');
  if(fromSelect||amt.value===auto||!amt.value){amt.value=txt;auto=txt}
  if(fromSelect||!desc.value)desc.value=r.name;
  const st=document.getElementById('tSt');if(st&&fromSelect)st.value='realizado';
  sel.parentElement.insertAdjacentHTML('afterend',`<div class="note" id="tRecNote" style="margin:-4px 0 10px">Planejado em ${MES[+ym.slice(5)-1]}/${ym.slice(0,4)}: <b>${fmt(v)}</b>. Pode editar o valor e a data. Ao salvar, <b>substitui</b> o valor planejado deste mês (não soma). Os outros meses não mudam.${r.payment==='cartao'?' Esta conta é paga no cartão: o valor entra na fatura, não sai da conta direto.':''}</div>`);
 }

 window.saveTx=saveTx=function(id){
  const sel=document.getElementById('tRec');
  if(id||!sel||!sel.value)return origSave(id);
  const r=S.recurrences.find(x=>x.id===sel.value),amt=num(document.getElementById('tAmt').value);
  if(!amt){toast('Informe o valor');return}
  const date=document.getElementById('tDate').value,ym=date.slice(0,7);
  const k=r.id+'|'+ym,old=S.occ[k]||{};
  if(old.status==='realizado'&&!confirm(`${r.name} de ${MES[+ym.slice(5)-1]}/${ym.slice(0,4)} já está como realizado (${fmt(old.amount)}). Substituir?`))return;
  const st=document.getElementById('tSt');
  S.occ[k]={amount:amt,date,status:st?st.value:'realizado'};
  save();closeM();render();toast(`${r.name}: ${fmt(amt)} lançado`);
 };
})();
