(function(){
function so(n){return (n<10?'0':'')+n}
function gan(){
 document.querySelectorAll('#v button[data-del]').forEach(function(b){
  var k=b.dataset.del,id=k.slice(1),r=b.closest('tr');
  if(!r||/^[ip]/.test(k)||r.querySelector('.gio'))return;
  var x=k[0]==='s'?S.sales.filter(function(a){return a.id===id})[0]:k[0]==='o'?S.outs.filter(function(a){return a.phieu===id})[0]:lot(id);
  var o=[].filter.call(r.cells,function(c){return !c.classList.contains('xn-cot')})[0];
  if(!x||!x.t||!o)return;
  var d=new Date(x.t),div=document.createElement('div');div.className='mute gio';div.style.fontSize='12px';div.style.whiteSpace='nowrap';
  div.textContent=so(d.getHours())+':'+so(d.getMinutes())+':'+so(d.getSeconds());
  o.appendChild(div);
 });
}
var cu=render;
render=function(){cu();gan()};
render();
})();
