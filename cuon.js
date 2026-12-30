(function(){
var st=document.createElement('style');
st.textContent='.cuon10{overflow:auto;-webkit-overflow-scrolling:touch}.cuon10 tr:first-child th{position:sticky;top:0;z-index:2;background:var(--card)}';
document.head.appendChild(st);
var nho={};
function gan(){
 document.querySelectorAll('#v table').forEach(function(t,i){
  if(t.parentNode.classList.contains('cuon10'))return;
  var lichSu=tab==='log'||[].some.call(t.querySelectorAll('button[data-del]'),function(b){return !/^[ip]/.test(b.dataset.del)})||/lần (nhập|xuất)/.test(t.parentNode.textContent.slice(0,200));
  if(!lichSu||t.rows.length<=11)return;
  var w=document.createElement('div');w.className='cuon10';
  t.parentNode.insertBefore(w,t);w.appendChild(t);
  var cao=t.rows[11].getBoundingClientRect().top-w.getBoundingClientRect().top;
  if(cao>0)w.style.maxHeight=cao+'px';
  var k=tab+i;w.scrollTop=nho[k]||0;
  w.addEventListener('scroll',function(){nho[k]=w.scrollTop});
 });
}
var cu=render;
render=function(){cu();gan()};
render();
})();
