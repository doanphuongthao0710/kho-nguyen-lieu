(function(){
function mo(id){
 var l=lot(id);if(!l)return;var it=item(l.itemId),dung=Math.round((l.qty-l.remain)*1000)/1000;
 var n=document.createElement('div');n.id='sn-nen';
 n.style.cssText='position:fixed;inset:0;z-index:30;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px';
 n.innerHTML='<div class="card" style="width:360px;max-width:100%;max-height:90%;overflow:auto"><h2>Sửa phiếu nhập</h2><div class="mute">'+esc(it.name)+(dung>0?' · đã xuất '+fq(dung)+' '+esc(it.unit):'')+'</div>'
  +'<label>Ngày nhập</label><input id="sn-d" type="date" value="'+l.date+'">'
  +'<label>Số lượng ('+esc(it.unit)+')</label><input id="sn-q" type="number" inputmode="decimal" step="any" min="0" value="'+l.qty+'">'
  +'<label>Tổng tiền của phiếu (đ)</label><input id="sn-t" inputmode="numeric" value="'+Math.round(l.total)+'">'
  +'<button type="button" class="btn" id="sn-ok">Lưu thay đổi</button><button type="button" class="sm" id="sn-huy" style="margin-top:10px">Huỷ</button></div>';
 document.body.appendChild(n);
 n.addEventListener('click',function(e){
  e.stopPropagation();
  if(e.target.id==='sn-huy')return n.remove();
  if(e.target.id!=='sn-ok')return;
  var d=$('sn-d').value,q=parseFloat($('sn-q').value),t=parseInt($('sn-t').value.replace(/\D/g,''),10);
  if(!d||!(q>0)||!(t>=0))return toast('Nhập đủ ngày, số lượng lớn hơn 0 và tổng tiền.',1);
  locked(function(){
   var x=lot(id);if(!x){toast('Phiếu này đã bị xoá.',1);n.remove();return}
   var da=Math.round((x.qty-x.remain)*1000)/1000;
   if(q<da)return toast('Đã xuất '+fq(da)+', số lượng không được nhỏ hơn.',1);
   x.date=d;x.qty=q;x.total=t;x.remain=Math.round((q-da)*1000)/1000;
   var ban={};
   S.outs.forEach(function(o){if(o.lotId===id){o.amount=o.qty*t/q;if(o.saleId)ban[o.saleId]=1}});
   S.sales.forEach(function(s){if(ban[s.id])s.cost=S.outs.reduce(function(a,o){return a+(o.saleId===s.id?o.amount:0)},0)});
   save();n.remove();msg=null;render();
  });
 });
}
function gan(){
 document.querySelectorAll('#v button[data-del]').forEach(function(x){
  var k=x.dataset.del;
  if(/^[ipso]/.test(k)||!lot(k.slice(1))||x.parentNode.querySelector('.sn-sua'))return;
  var b=document.createElement('button');b.type='button';b.className='sm sn-sua';b.textContent='Sửa';b.style.marginRight='6px';
  b.onclick=function(e){e.stopPropagation();mo(k.slice(1))};
  x.parentNode.style.whiteSpace='nowrap';x.parentNode.insertBefore(b,x);
 });
}
function trongSua(){
 var h=[].filter.call(document.querySelectorAll('#v h2'),function(x){return x.textContent.trim()==='Sửa nguyên liệu'})[0];
 if(!h||!edit||h.parentNode.querySelector('.sn-ds'))return;
 var it=item(edit),ds=S.lots.filter(function(l){return l.itemId===edit}).sort(function(a,b){return b.t-a.t});
 var d=document.createElement('div');d.className='sn-ds';d.style.cssText='margin-top:14px;max-height:360px;overflow:auto';
 d.innerHTML='<h2>Số lượng và giá theo phiếu nhập</h2>'+(ds.length?'<table style="width:100%"><tr><th>Ngày</th><th class="r">Số lượng</th><th class="r">Tổng tiền</th><th></th></tr>'
  +ds.map(function(l){return '<tr><td>'+fd(l.date)+'</td><td class="r">'+fq(l.qty)+' '+esc(it.unit)+'</td><td class="r">'+fm(l.total)+' đ</td><td class="r"><button type="button" class="sm" data-lo="'+l.id+'">Sửa</button></td></tr>'}).join('')+'</table>'
  :'<div class="mute">Chưa có phiếu nhập nào.</div>');
 d.addEventListener('click',function(e){var b=e.target.closest('button[data-lo]');if(!b)return;e.stopPropagation();mo(b.dataset.lo)});
 h.parentNode.appendChild(d);
}
var cu=render;
render=function(){cu();gan();trongSua()};
render();
})();
