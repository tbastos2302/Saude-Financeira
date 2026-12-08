/* Mantém a tela do dia aberta depois de salvar, excluir ou cancelar um lançamento */
(function(){
 let ctx=null,atDay=false;
 const oDay=dayModal,oTx=txModal,oOcc=occModal,oClose=closeM;
 window.dayModal=dayModal=function(d){ctx=d;atDay=true;oDay(d)};
 window.txModal=txModal=function(){atDay=false;return oTx.apply(this,arguments)};
 window.occModal=occModal=function(){atDay=false;return oOcc.apply(this,arguments)};
 window.closeM=closeM=function(){
  oClose();
  if(atDay||!ctx){ctx=null;atDay=false;return}
  const d=ctx;
  setTimeout(()=>{if(ctx===d&&!document.getElementById('modalRoot').innerHTML)dayModal(d)},0);
 };
})();
