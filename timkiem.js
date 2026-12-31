(function(){
var KINH="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' fill='none' stroke='%236e6e73' stroke-width='2'%3E%3Ccircle cx='9' cy='9' r='7'/%3E%3Cpath d='M14 14l6 6'/%3E%3C/svg%3E\")";
var MUI="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='20' fill='none' stroke='%236e6e73' stroke-width='2'%3E%3Cpath d='M3 7l4-4 4 4M3 13l4 4 4-4'/%3E%3C/svg%3E\")";
var st=document.createElement('style');
st.textContent='input:not([type=checkbox]):not([type=radio]):not([type=file]),select{border-radius:999px!important;background-color:var(--fill)!important;border:0;padding:12px 20px!important;min-height:48px}'
+'select{-webkit-appearance:none;appearance:none;background-image:'+MUI+';background-repeat:no-repeat;background-position:right 18px center;padding-right:44px!important}'
+'body input[type=search][type=search][type=search]{-webkit-appearance:none;appearance:none;width:100%;box-sizing:border-box;background-image:'+KINH+';background-repeat:no-repeat;background-position:18px center;padding-left:52px!important}'
+'h2 select{min-height:40px;padding-top:6px!important;padding-bottom:6px!important}';
document.head.appendChild(st);
function khongDau(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().trim()}
var chu={};
function loc(t,q){var k=khongDau(q);[].slice.call(t.rows,1).forEach(function(r){r.style.display=khongDau(r.cells[0].textContent).indexOf(k)>=0?'':'none'})}
function gan(){
 document.querySelectorAll('#v table').forEach(function(t){
  if(t.tk||!t.rows.length)return;
  var h=[].map.call(t.rows[0].cells,function(c){return c.textContent.trim()});
  if(h[0]!=='Nguyên liệu'||h.indexOf('Tồn')<0)return;
  t.tk=1;var k=tab+(h.indexOf('Số lô')>=0?'-kho':'-ql');
  var i=document.createElement('input');i.type='search';i.placeholder='Tìm nguyên liệu…';i.autocomplete='off';i.style.margin='0 0 12px';i.value=chu[k]||'';
  var cho=t.parentNode.classList.contains('cuon10')?t.parentNode:t;
  cho.parentNode.insertBefore(i,cho);loc(t,i.value);
  i.addEventListener('input',function(e){e.stopPropagation();chu[k]=i.value;loc(t,i.value)});
 });
}
var cu=render;
render=function(){cu();gan()};
render();
})();
