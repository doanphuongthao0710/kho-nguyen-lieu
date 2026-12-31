(function(){
var st=document.createElement('style');
st.textContent='tr.sap-het>td{background:rgba(255,204,0,.28)!important}tr.da-het>td{background:rgba(255,59,48,.24)!important}tr.sap-het .tag,tr.da-het .tag{display:none}';
document.head.appendChild(st);
function gan(){
 document.querySelectorAll('#v table').forEach(function(t){
  if(!t.rows.length)return;
  var h=[].map.call(t.rows[0].cells,function(c){return c.textContent.trim()});
  if(h[0]!=='Nguyên liệu'||h.indexOf('Tồn')<0)return;
  [].slice.call(t.rows,1).forEach(function(r){
   var chu=r.cells[0].textContent.trim(),it=null;
   S.items.forEach(function(i){if(chu.indexOf(i.name)===0&&(!it||i.name.length>it.name.length))it=i});
   if(!it)return;
   var q=stockOf(it.id).q;
   r.classList.toggle('da-het',q<=0);
   r.classList.toggle('sap-het',q>0&&q<=(it.min||0));
  });
 });
}
var cu=render;
render=function(){cu();gan()};
render();
})();
