(function(){
function phieu(){
 var g={};S.outs.forEach(function(o){(g[o.t]=g[o.t]||[]).push(o)});
 return Object.keys(g).sort(function(a,b){return b-a}).map(function(t){
  var a=g[t],o=a[0],s=o.saleId?S.sales.filter(function(x){return x.id===o.saleId})[0]:null;
  var ten=o.mon||(s?s.product:'Xuất kho'),sl=o.mon?fq(o.ly):s?fq(s.qty):'';
  var m={},rows=[];
  a.forEach(function(x){if(!m[x.itemId]){var i=item(x.itemId)||{name:'?',unit:''};rows.push(m[x.itemId]={ten:i.name,dv:i.unit,q:0,tien:0})}
   m[x.itemId].q+=x.qty;m[x.itemId].tien+=x.amount});
  rows.forEach(function(r){r.q=Math.round(r.q*1000)/1000;r.tien=Math.round(r.tien)});
  if(!o.mon&&!s){
   if(rows.length===1){ten=rows[0].ten;sl=fq(rows[0].q)+' '+rows[0].dv}
   else ten='Xuất kho ('+rows.length+' nguyên liệu)'}
  return {t:t,ngay:fd(o.date),ten:ten,sl:sl,rows:rows,tong:rows.reduce(function(s,r){return s+r.tien},0)}});
}
function chon(){var v=document.getElementById('ip').value;return phieu().filter(function(p){return p.t===v})[0]}
function mau(p){
 return '<h1>PHIẾU XUẤT KHO</h1><div class="ng">Ngày: '+p.ngay+'</div>'
  +'<div class="nd"><span>Nội dung: '+esc(p.ten)+'</span><span>'+(p.sl?'Số lượng: '+p.sl:'')+'</span></div>'
  +'<div class="khung"><table><tr><th>Nguyên liệu</th><th>Số lượng</th><th>Đơn vị</th><th>Thành tiền (đ)</th></tr>'
  +p.rows.map(function(r){return '<tr><td>'+esc(r.ten)+'</td><td>'+fq(r.q)+'</td><td>'+esc(r.dv)+'</td><td>'+fm(r.tien)+'</td></tr>'}).join('')
  +'<tr class="tg"><td colspan="3">Tổng</td><td>'+fm(p.tong)+'</td></tr></table></div>'
  +'<div class="ky"><span>Người xuất: ____________</span><span>Người nhận: ____________</span></div>';
}
var spCu=doOutProd;
doOutProd=function(){
 var p=product(document.getElementById('mp')?document.getElementById('mp').value:''),q=parseFloat(document.getElementById('mq').value),n=S.outs.length;
 spCu();
 S.outs.slice(n).forEach(function(o){o.mon=p.name;o.ly=q});
};
var cu=vOut;
vOut=function(){
 var a=phieu();if(!a.length)return cu();
 return cu()+'<div class="card"><h2>In phiếu xuất</h2><label>Chọn lần xuất</label><select id="ip">'
  +a.slice(0,50).map(function(p){return '<option value="'+p.t+'">'+p.ngay+' - '+esc(p.ten)+(p.sl?' - '+esc(p.sl):'')+'</option>'}).join('')
  +'</select><button type="button" class="btn" id="ipin">In phiếu</button><button type="button" class="btn" id="ipxl">Xuất Excel phiếu này</button></div>';
};
var st=document.createElement('style');
st.textContent='@media screen{#inph{display:none}}@media print{body>*{display:none!important}body>#inph{display:block!important;color:#000;font:15px Arial,sans-serif}html,body{display:block!important;width:100%!important;margin:0!important;padding:0!important;min-height:0!important;zoom:1!important;background:#fff!important}@page{margin:15mm}body>#inph{width:100%!important;max-width:none!important;margin:0 auto!important;box-sizing:border-box}#inph h1{text-align:center;font-size:24px;margin:0}#inph .ng{text-align:center;margin:4px 0 22px}#inph .nd{display:flex;justify-content:space-between;margin-bottom:12px}#inph .khung{border:1.5px solid #000}#inph table{width:100%;border-collapse:collapse}#inph th,#inph td{border-bottom:1px solid #bbb;border-right:1px solid #bbb;padding:8px 10px;text-align:right;color:#000}#inph th:first-child,#inph td:first-child{text-align:left}#inph tr>:last-child{border-right:0}#inph .tg td{font-weight:700}#inph .ky{display:flex;gap:28px;margin-top:34px}}';
document.head.appendChild(st);
document.addEventListener('click',function(e){
 var id=e.target.id;if(id!=='ipin'&&id!=='ipxl')return;
 var p=chon();if(!p)return toast('Không tìm thấy phiếu.',1);
 if(id==='ipin'){
  var d=document.getElementById('inph')||document.body.appendChild(document.createElement('div'));d.id='inph';
  d.innerHTML=mau(p);
  window.print();
 }else{
  if(typeof XLSX==='undefined')return toast('Chưa tải được thư viện Excel, hãy kiểm tra mạng.',1);
  var ws=XLSX.utils.aoa_to_sheet([['PHIẾU XUẤT KHO'],['Ngày',p.ngay],['Nội dung',p.ten],['Số lượng',p.sl],[],['Nguyên liệu','Số lượng','Đơn vị','Thành tiền (đ)']]
   .concat(p.rows.map(function(r){return [r.ten,r.q,r.dv,r.tien]}),[['Tổng','','',p.tong]]));
  ws['!cols']=[{wch:28},{wch:14},{wch:10},{wch:16}];
  var wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Phiếu xuất');
  saveXlsx(XLSX.write(wb,{type:'array',bookType:'xlsx'}),'phieu-xuat-'+p.ngay.replace(/\//g,'-')+'.xlsx');
 }
});
})();
