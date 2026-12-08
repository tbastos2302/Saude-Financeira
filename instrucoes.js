/* Aba "Instruções" do app Saúde Financeira */
(function(){
 const css=document.createElement('style');
 css.textContent=`
 .help details{background:#fff;border:1px solid var(--line);border-radius:14px;margin-bottom:10px;overflow:hidden}
 .help summary{cursor:pointer;padding:14px 16px;font-weight:600;list-style:none;display:flex;gap:10px;align-items:center}
 .help summary::-webkit-details-marker{display:none}
 .help summary:after{content:'＋';margin-left:auto;color:var(--mut)}
 .help details[open] summary:after{content:'－'}
 .help details[open] summary{border-bottom:1px solid var(--line);background:#f7faf9}
 .help .bd{padding:12px 18px 16px;line-height:1.55}
 .help .bd ol,.help .bd ul{padding-left:20px;margin:6px 0}
 .help .bd li{margin:4px 0}
 .help .num{background:var(--pri);color:#fff;border-radius:50%;width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;flex:none}
 .help .sw{display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:middle;margin-right:6px}
 .help table td,.help table th{text-align:left;white-space:normal}
 .help .tip{background:#eef6f2;border-left:4px solid var(--pri);padding:8px 12px;border-radius:8px;margin:8px 0}`;
 document.head.appendChild(css);

 // adiciona a aba logo depois de Configurações
 PAGES.push(['help','Instruções','?']);

 const S1=(n,t,body,open)=>`<details ${open?'open':''}><summary><span class="num">${n}</span>${t}</summary><div class="bd">${body}</div></details>`;

 function pHelp(){
  const b=S.settings.bands;
  $('#main').innerHTML=`<h1>Instruções</h1>
  <div class="sub" style="margin-bottom:14px">Guia rápido de uso. Toque em cada tópico para abrir.</div>
  <div class="help">
  ${S1(1,'Primeiros passos (faça uma vez)',`
   <ol>
    <li><b>Saldo inicial:</b> em <a href="#" onclick="go('cfg');return false">Configurações</a>, informe a data e o saldo da sua conta bancária nesse dia. Tudo é calculado a partir dele.</li>
    <li><b>Cartões:</b> em Planejamento → <b>Cartões</b>, cadastre seus cartões com dia de fechamento, vencimento e a sua parte (100% ou 50% no cartão dividido).</li>
    <li><b>Receitas:</b> em Planejamento → <b>Receitas</b>, cadastre salário, adiantamento etc. uma única vez. Marque “conta como renda” para salário, 13º, PLR e férias.</li>
    <li><b>Contas fixas:</b> em Planejamento → <b>Contas fixas</b>, cadastre aluguel, água, luz, internet, seguros… Se a conta é paga no cartão, escolha “Cartão de crédito”.</li>
    <li><b>Aportes planejados:</b> em Planejamento → <b>Aportes planejados</b>, cadastre quanto pretende investir todo mês.</li>
    <li><b>Orçamento variável:</b> em Planejamento → <b>Orçamento variável</b>, defina quanto pretende gastar por mês em mercado, transporte, lazer etc.</li>
   </ol>
   <div class="tip">Pronto: o app já projeta seu saldo dia a dia para os próximos meses e anos.</div>`,true)}

  ${S1(2,'Rotina: o que fazer no dia a dia',`
   <ul>
    <li><b>Gastei na conta (Pix, débito, dinheiro):</b> toque no <b>+</b> → <b>Gasto do dia (conta)</b> → valor → Salvar. Ele substitui a estimativa do dia; não soma em cima.</li>
    <li><b>Atualizei o cartão:</b> toque no <b>+</b> → <b>Fatura do cartão</b> → informe o <b>valor total atual</b> da fatura (o app aplica a sua parte) com a data do vencimento.</li>
    <li><b>Recebi ou paguei algo previsto:</b> no Fluxo de Caixa, toque no dia → <b>Editar mês</b> → ajuste o valor real e mude o status para <b>Realizado</b>.</li>
    <li><b>Conferir com o banco:</b> no Dashboard, toque em <b>Conferir saldo do banco</b> e digite o saldo real. O app cria um ajuste com a diferença e corrige toda a projeção.</li>
   </ul>
   <div class="tip">Dica: se não quiser lançar gasto por gasto, use só “Conferir saldo do banco” e “Fatura do cartão” uma ou duas vezes por semana.</div>`)}

  ${S1(3,'Como funciona o cartão de crédito',`
   <ul>
    <li>Compras no cartão <b>não</b> tiram dinheiro da conta na hora: o saldo só cai na <b>data de vencimento</b> da fatura.</li>
    <li>Enquanto você não informa a fatura, o orçamento variável vira uma <b>estimativa diária</b>.</li>
    <li>Quando informa a fatura, o app recalcula o que sobra do orçamento:<br><i>restante = orçamento do mês − gastos reais na conta − fatura informada</i><br>e distribui esse valor nos dias que faltam. Nada é contado duas vezes.</li>
    <li>Informar a fatura de novo no mesmo mês <b>substitui</b> o valor anterior.</li>
    <li>Também dá para lançar <b>Compra no cartão</b> uma a uma: ela entra na previsão da próxima fatura.</li>
   </ul>`)}

  ${S1(4,'Lendo o Fluxo de Caixa',`
   <ul>
    <li><b>Mensal:</b> todos os dias do mês com Entradas, Saídas, Diário (gastos + cartão 💳), Investimentos e Saldo. <b>Anual:</b> resumo dos 12 meses; toque num mês para abrir.</li>
    <li>Valores em <span class="est">itálico cinza</span> são <b>estimativas</b>. O dia de hoje fica com fundo cinza e contorno tracejado.</li>
    <li>Toque em qualquer dia para ver os lançamentos que explicam aquele saldo, editar ou lançar algo.</li>
    <li>Status: <span class="tag r">realizado</span> já aconteceu · <span class="tag p">planejado</span> previsto · <span class="tag w">confirmar</span> data passou e ainda não foi confirmado.</li>
   </ul>
   <b>Cores do saldo</b> (ajustáveis em Configurações):
   <table style="margin-top:6px"><tr><td><span class="sw" style="background:#6aa84f"></span>acima de ${fmt(b.b1)}</td><td>confortável</td></tr>
   <tr><td><span class="sw" style="background:#b7e1cd"></span>${fmt(b.b2)} a ${fmt(b.b1)}</td><td>ok</td></tr>
   <tr><td><span class="sw" style="background:#ffe599"></span>${fmt(b.b3)} a ${fmt(b.b2)}</td><td>atenção</td></tr>
   <tr><td><span class="sw" style="background:#f4cccc"></span>${fmt(b.b4)} a ${fmt(b.b3)}</td><td>negativo</td></tr>
   <tr><td><span class="sw" style="background:#ff0000"></span>abaixo de ${fmt(b.b4)}</td><td>crítico</td></tr></table>`)}

  ${S1(5,'Planejamento: mudar valores sem bagunçar o histórico',`
   <ul>
    <li><b>Mudar só um mês</b> (ex.: conta de luz mais alta): Fluxo de Caixa → toque no dia → <b>Editar mês</b>.</li>
    <li><b>Aumento de salário ou reajuste</b>: Planejamento → Editar → <b>Novo valor</b> + <b>Válido a partir de</b>. Os meses anteriores não mudam.</li>
    <li><b>Pular um mês</b>: Editar mês → <b>Suspender este mês</b>.</li>
    <li><b>Encerrar uma conta</b>: Planejamento → Editar → <b>Encerrar após</b> (mês final).</li>
    <li>Se a conta vence dia 31 e o mês tem menos dias, o app usa o <b>último dia</b> do mês.</li>
   </ul>`)}

  ${S1(6,'Orçamento variável e avisos',`
   <ul>
    <li>Gasto diário estimado = <b>orçamento do mês ÷ (dias do mês − 1)</b>. O último dia fica sem estimativa porque é o dia de pagar o cartão.</li>
    <li>Para um mês diferente (ex.: dezembro mais caro), preencha a coluna do mês em Orçamento variável. Em branco = usa o padrão.</li>
    <li>⚠️ <b>Aviso amarelo:</b> o que sobra por dia ficou abaixo da metade do planejado.</li>
    <li>🔴 <b>Aviso vermelho:</b> o realizado já passou do orçamento do mês.</li>
   </ul>`)}

  ${S1(7,'Economia e meta de investimento',`
   <ul>
    <li><b>Taxa de economia = investimentos ÷ renda elegível.</b> No ano, soma tudo antes de dividir (não é média dos meses).</li>
    <li>Só entra como renda o que estiver marcado “conta como renda”. Reembolsos, devoluções de empréstimo, rendimentos da conta e resgates mexem no saldo, mas não na renda.</li>
    <li>Investimentos (aportes) reduzem o saldo da conta e contam para a meta.</li>
    <li>Se um aporte pertence a outro mês, use o campo <b>Mês de competência</b> ao lançar.</li>
    <li>Meses encerrados usam o realizado; meses futuros usam o planejado. A meta (padrão 30%) é alterável em Configurações.</li>
   </ul>`)}

  ${S1(8,'Perfis',`
   <ul>
    <li>Troque de perfil pelos botões no topo do menu (no celular, no alto da tela).</li>
    <li>Cada perfil tem saldo, cartões, orçamento e lançamentos separados, todos dentro da sua conta Google.</li>
    <li>Criar, renomear ou excluir: Configurações → <b>Perfis</b>.</li>
   </ul>`)}

  ${S1(9,'Sincronização, offline e backup',`
   <ul>
    <li>Tudo é salvo automaticamente e sincronizado entre os aparelhos em que você entrar com o <b>mesmo Gmail</b>.</li>
    <li>Sem internet o app continua funcionando; envia as alterações quando a conexão volta. O status aparece no rodapé do menu.</li>
    <li><b>Backup no Google Drive:</b> Configurações → Backup no Google Drive (inclui todos os perfis). Faça de vez em quando.</li>
    <li><b>Restaurar:</b> Configurações → Importar → escolha o arquivo de backup.</li>
   </ul>`)}

  ${S1(10,'Instalar no tablet ou celular',`
   <ul>
    <li><b>Android (Chrome):</b> ⋮ → <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.</li>
    <li><b>iPhone (Safari):</b> botão Compartilhar → <b>Adicionar à Tela de Início</b>.</li>
    <li>Faça o primeiro login com internet. Depois funciona offline.</li>
   </ul>`)}

  ${S1('?','Dúvidas frequentes',`
   <p><b>O saldo do app não bate com o banco.</b> Use “Conferir saldo do banco” no Dashboard. A diferença vira um ajuste e a projeção é corrigida.</p>
   <p><b>Lancei um gasto e o saldo futuro mudou pouco.</b> Normal: o gasto real substitui a estimativa, e o restante do orçamento é redistribuído nos próximos dias.</p>
   <p><b>Mudei o orçamento e o passado mudou?</b> Não. Valores realizados nunca são alterados pelo orçamento.</p>
   <p><b>Apareceu “confirmar” num lançamento antigo.</b> A data já passou e ele ainda está como planejado. Abra e marque Realizado, ajuste o valor ou suspenda.</p>`)}
  </div>`;
 }

 const orig=render;
 window.render=render=function(){
  if(view.page!=='help')return orig();
  if(!BOOTED)return;
  pendingRender=false;engine();nav();pHelp();
  if(PROF.length>1)$('#main').insertAdjacentHTML('afterbegin',`<div class="mprof prof">${profBtns()}</div>`);
 };
})();
