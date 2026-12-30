(function(){
var chon={},cho=false,bat={};
var st=document.createElement('style');
st.textContent='table:not(.xn-bat) .xn-cot{display:none}';
document.head.appendChild(st);
function o(cls){var c=document.createElement('input');c.type='checkbox';c.className=cls;c.style.cssText='width:18px;height:18px;margin:0;padding:0';return c}
function nhan(){
 document.querySelectorAll('#v .xn-nut').forEach(function(b){
  var on=!!bat[tab];
  b.xnBang.classList.toggle('xn-bat',on);b.style.display=on?'':'none';b.xnMo.textContent=on?'Xong':'Chọn';
  var n=b.xnBang.querySelectorAll('.xn-o:checked').length;
  b.disabled=!n;b.textContent=n?(cho?'Bấm lại để xoá ':'Xoá ')+n+' dòng đã chọn':'Chưa chọn dòng nào';
  var all=b.xnBang.querySelector('.xn-all'),tong=b.xnBang.querySelectorAll('.xn-o').length;all.checked=n>0&&n===tong;
 });
}
function gan(){
 document.querySelectorAll('#v table').forEach(function(t){
  if(t.querySelector('.xn-all'))return;
  var co=[].some.call(t.querySelectorAll('button[data-del]'),function(b){return !/^[ip]/.test(b.dataset.del)});
  if(!co)return;
  [].forEach.call(t.rows,function(r,i){
   var cell=document.createElement(i?'td':'th');cell.className='xn-cot';r.insertBefore(cell,r.firstChild);
   if(!i){cell.appendChild(o('xn-all'));return}
   var b=r.querySelector('button[data-del]');if(!b||/^[ip]/.test(b.dataset.del))return;
   var c=o('xn-o');c.value=b.dataset.del;c.checked=!!chon[c.value];cell.appendChild(c);
  });
  var nut=document.createElement('button');nut.type='button';nut.className='sm warn xn-nut';nut.xnBang=t;nut.style.marginBottom='8px';
  t.parentNode.insertBefore(nut,t);
  var mo=document.createElement('button');mo.type='button';mo.className='sm xn-mo';mo.style.cssText='margin:0 8px 8px 0';
  t.parentNode.insertBefore(mo,nut);nut.xnMo=mo;
 });
 nhan();
}
var cu=render;
render=function(){cu();gan()};
document.addEventListener('change',function(e){
 var c=e.target;
 if(c.classList.contains('xn-o'))chon[c.value]=c.checked;
 else if(c.classList.contains('xn-all'))c.closest('table').querySelectorAll('.xn-o').forEach(function(x){x.checked=c.checked;chon[x.value]=c.checked});
 else return;
 cho=false;nhan();
});
document.addEventListener('click',function(e){
 var b=e.target;
 if(b.classList.contains('xn-mo')){bat[tab]=!bat[tab];cho=false;
  if(!bat[tab]){chon={};document.querySelectorAll('#v .xn-o,#v .xn-all').forEach(function(x){x.checked=false})}
  return nhan()}
 if(!b.classList.contains('xn-nut'))return;
 var ds=[].map.call(b.xnBang.querySelectorAll('.xn-o:checked'),function(x){return x.value});
 if(!ds.length)return;
 if(!cho){cho=true;return nhan()}
 cho=false;
 locked(function(){
  var ok=0,loi=0;
  ds.forEach(function(k){
   var id=k.slice(1),con=k[0]==='s'?S.sales.some(function(x){return x.id===id}):k[0]==='o'?S.outs.some(function(x){return x.phieu===id}):!!lot(id);
   if(!con)return;
   msg=null;pend=k;doDel(k);if(msg&&msg.e)loi++;else ok++;
  });
  chon={};
  msg={e:loi?1:0,h:'Đã xoá '+ok+' dòng.'+(loi?' '+loi+' lô nhập chưa xoá được vì đã xuất, hãy xoá phiếu xuất của lô đó trước.':'')};
  render();toast(msg.h,loi);
 });
});
render();
})();
