(function(){
function gia(id){
 var q=0,a=0,lots=S.lots.filter(function(l){return l.itemId===id});
 lots.forEach(function(l){if(l.remain>0){q+=l.remain;a+=l.remain*l.total/l.qty}});
 if(q>0)return a/q;
 var l=lots.sort(function(a,b){return b.t-a.t})[0];return l?l.total/l.qty:0;
}
/* Ghi bán hàng: chỉ ghi doanh thu, KHÔNG trừ kho */
doSale=function(){
 var p=product($('sn')?$('sn').value:''),d=$('sd').value,q=parseFloat($('sq').value),pr=pv('sp');
 if(!p||!d||!(q>0)||!(pr>0)){msg={e:1,h:'Chọn mặt hàng, nhập ngày, số lượng và đơn giá bán lớn hơn 0.'};return render()}
 var cost=p.recipe.reduce(function(s,r){return s+r.qty*q*gia(r.itemId)},0);
 S.sales.push({id:uid(),t:Date.now(),date:d,pid:p.id,product:p.name,qty:q,price:pr,cost:cost});save();
 msg={h:'Đã ghi bán '+fq(q)+' '+esc(p.name)+': doanh thu '+fm(q*pr)+' đ. Kho KHÔNG bị trừ, nhớ ghi ở mục Xuất hàng.'};render();
};
var TEN='Chênh lệch giữa xuất kho và công thức';
function doi(s){return s
 .replace(/Nếu đã ghi bán ở mục Doanh thu thì kho đã tự trừ, đừng xuất lại\./g,'Ghi bán hàng không trừ kho, nên hãy xuất kho tại đây.')
 .replace('Khi lưu, kho tự trừ nguyên liệu theo công thức của mặt hàng.','Mục này chỉ ghi doanh thu, không trừ kho.')
 .replace(/Khi bán, kho tự trừ nguyên liệu theo công thức \(FIFO\) và giá vốn thực tế lấ[^<]*/,'Ghi bán hàng không trừ kho.')
 .replace('Xuất kho khác (hao hụt, ngoài công thức)',TEN)}
var a=vOut,b=vSale,c=vProd,d=pCard;
vOut=function(){return doi(a())};
vSale=function(){return doi(b())};
vProd=function(){return doi(c())};
pCard=function(x){return doi(d(x))+'<div class="mute">Giá vốn theo từng món là ước tính theo công thức. Dòng Tổng tính theo nguyên liệu thực xuất.</div>'};
doXl0=eval('('+doXl0.toString().replace('Xuất kho khác (hao hụt, ngoài công thức)',TEN)+')');
})();
