(function(){
function phieu(){
 var g={};S.outs.forEach(function(o){(g[o.t]=g[o.t]||[]).push(o)});
 return Object.keys(g).sort(function(a,b){return b-a}).map(function(t){
  var a=g[t],o=a[0],s=o.saleId?S.sales.filter(function(x){return x.id===o.saleId})[0]:null;
  var ten=o.mon?o.mon+' × '+fq(o.ly):s?s.product+' × '+fq(s.qty)+' (bán hàng)':'Xuất kho';
  var m={},rows=[];
  a.forEach(function(x){if(!m[x.itemId]){var i=item(x.itemId)||{name:'?',unit:''};rows.push(m[x.itemId]={ten:i.name,dv:i.unit,q:0,tien:0})}
   m[x.itemId].q+=x.qty;m[x.itemId].tien+=x.amount});
  rows.forEach(function(r){r.q=Math.round(r.q*1000)/1000;r.tien=Math.round(r.tien)});
  return {t:t,ngay:fd(o.date),ten:ten,rows:rows,tong:rows.reduce(function(s,r){return s+r.tien},0)}});
}
function chon(){var v=document.getElementById('ip').value;return phieu().filter(function(p){return p.t===v})[0]}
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
  +a.slice(0,50).map(function(p){return '<option value="'+p.t+'">'+p.ngay+' · '+esc(p.ten)+'</option>'}).join('')
  +'</select><button type="button" class="btn" id="ipin">In phiếu</button><button type="button" class="btn" id="ipxl">Xuất Excel phiếu này</button></div>';
};
var st=document.createElement('style');
st.textContent='#inph{display:none}@media print{body>*{display:none!important}body>#inph{display:block!important;color:#000;font:14px sans-serif}#inph table{width:100%;border-collapse:collapse}#inph td,#inph th{border:1px solid #000;padding:6px;color:#000}body{background:#fff!important}}';
document.head.appendChild(st);
document.addEventListener('click',function(e){
 var id=e.target.id;if(id!=='ipin'&&id!=='ipxl')return;
 var p=chon();if(!p)return toast('Không tìm thấy phiếu.',1);
 if(id==='ipin'){
  var d=document.getElementById('inph')||document.body.appendChild(document.createElement('div'));d.id='inph';
  d.innerHTML='<h2>PHIẾU XUẤT KHO</h2><p>Ngày: '+p.ngay+'<br>Nội dung: '+esc(p.ten)+'</p><table><tr><th>Nguyên liệu</th><th>Số lượng</th><th>Đơn vị</th><th>Thành tiền (đ)</th></tr>'
   +p.rows.map(function(r){return '<tr><td>'+esc(r.ten)+'</td><td>'+fq(r.q)+'</td><td>'+esc(r.dv)+'</td><td>'+fm(r.tien)+'</td></tr>'}).join('')
   +'<tr><th colspan="3">Tổng</th><th>'+fm(p.tong)+'</th></tr></table><p style="margin-top:30px">Người xuất: ____________ &nbsp; Người nhận: ____________</p>';
  window.print();
 }else{
  if(typeof XLSX==='undefined')return toast('Chưa tải được thư viện Excel, hãy kiểm tra mạng.',1);
  var ws=XLSX.utils.aoa_to_sheet([['PHIẾU XUẤT KHO'],['Ngày',p.ngay],['Nội dung',p.ten],[],['Nguyên liệu','Số lượng','Đơn vị','Thành tiền (đ)']]
   .concat(p.rows.map(function(r){return [r.ten,r.q,r.dv,r.tien]}),[['Tổng','','',p.tong]]));
  ws['!cols']=[{wch:28},{wch:14},{wch:10},{wch:16}];
  var wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Phiếu xuất');
  saveXlsx(XLSX.write(wb,{type:'array',bookType:'xlsx'}),'phieu-xuat-'+p.ngay.replace(/\//g,'-')+'.xlsx');
 }
});
})();
