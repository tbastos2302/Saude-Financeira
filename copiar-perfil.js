/* Botão "Copiar de outro perfil" (Configurações → Perfis) */
(function(){
 const PARTS=[
  ['plan','Planejamento: receitas, contas fixas e aportes recorrentes (com ajustes de meses)',true],
  ['orc','Orçamento variável (categorias e valores)',true],
  ['card','Cartões de crédito',true],
  ['cfg','Configurações: saldo inicial, cores do saldo e meta',false],
  ['tx','Lançamentos (gastos, faturas, entradas avulsas)',false]
 ];
 const orig=render;
 render=function(){orig();if(BOOTED&&view.page==='cfg')addBtn()};
 function addBtn(){
  if(PROF.length<2||document.getElementById('copyBtn'))return;
  const card=[...document.querySelectorAll('#main .card')].find(c=>{const h=c.querySelector('h2');return h&&h.textContent.trim()==='Perfis'});
  if(!card)return;
  card.querySelector('.row').insertAdjacentHTML('beforeend','<button class="btn sm" id="copyBtn" onclick="copyModal()">⧉ Copiar de outro perfil</button>');
 }
 window.copyModal=function(){
  const src=PROF.filter(p=>p.id!==ACT);
  modal(`<div class="row"><h2 style="margin:0">Copiar para "${esc(profName())}"</h2><span class="sp"></span><button class="btn sm" onclick="closeM()">✕</button></div>
  <div class="f" style="margin-top:12px"><label>Copiar do perfil</label><select id="cpSrc">${src.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></div>
  <div class="sub" style="margin-bottom:6px">O que copiar:</div>
  ${PARTS.map(([k,l,on])=>`<label class="row" style="margin:8px 0;flex-wrap:nowrap;align-items:flex-start"><input type="checkbox" class="cpP" value="${k}" ${on?'checked':''} style="width:20px;height:20px;flex:none"><span>${l}</span></label>`).join('')}
  <div class="note" style="margin-top:10px">Os itens marcados <b>substituem</b> os do perfil "${esc(profName())}". Os itens não marcados ficam como estão. O perfil de origem não é alterado.<br>Dica: faça um backup antes, em Configurações.</div>
  <div class="row" style="margin-top:14px"><span class="sp"></span><button class="btn" onclick="closeM()">Cancelar</button><button class="btn p" onclick="doCopy()">Copiar</button></div>`);
 };
 window.doCopy=function(){
  const id=document.getElementById('cpSrc').value,name=(PROF.find(p=>p.id===id)||{}).name;
  const parts=[...document.querySelectorAll('.cpP:checked')].map(x=>x.value);
  if(!parts.length){toast('Marque pelo menos um item');return}
  const st=readLocal(id);
  if(!st){alert(`Os dados do perfil "${name}" ainda não estão neste aparelho.\nAbra o perfil "${name}" uma vez (com internet), volte para "${profName()}" e tente de novo.`);return}
  if(!confirm(`Substituir os itens marcados em "${profName()}" pelos de "${name}"?`))return;
  const c=JSON.parse(JSON.stringify(st));
  if(parts.includes('plan')){S.recurrences=c.recurrences||[];S.occ=c.occ||{}}
  if(parts.includes('orc'))S.categories=c.categories||[];
  if(parts.includes('card')&&c.cards&&c.cards.length)S.cards=c.cards;
  if(parts.includes('cfg'))S.settings=c.settings;
  if(parts.includes('tx')){S.txs=c.txs||[];S.issues=c.issues||[]}
  save();closeM();render();toast(`Copiado de ${name}`);
 };
})();
