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
var st2=document.createElement('style');
st2.textContent='.tk-bar{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px;margin:0 0 12px}'
+'.tk-ten{font-weight:600;font-size:14px;margin:0 0 6px}.tk-nut{display:flex;flex-wrap:wrap;gap:8px}'
+'.tk-nut button{font:inherit;font-size:13px;height:36px;padding:0 14px;border-radius:999px;border:1.5px solid var(--ink);background:transparent;color:var(--ink);cursor:pointer}'
+'.tk-nut button.het{border-color:transparent;background:rgba(255,59,48,.22)}.tk-nut button.sap{border-color:transparent;background:rgba(255,204,0,.3)}'
+'.tk-nut button[aria-pressed=true]{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}'
+'.tk-bar input[type=search][type=search][type=search]{width:220px;max-width:100%;min-height:36px;height:36px;padding:0 12px 0 40px!important;font-size:14px;background-position:13px center;background-size:17px}'
+'@media(max-width:600px){.tk-bar input[type=search][type=search][type=search]{width:100%}}';
document.head.appendChild(st2);
var chu={},kieu={};
function mon(r){var c=[].filter.call(r.cells,function(x){return !x.classList.contains('xn-cot')})[0],s=c.textContent.trim(),it=null;
 S.items.forEach(function(i){if(s.indexOf(i.name)===0&&(!it||i.name.length>it.name.length))it=i});return it}
function loc(t,k){
 var q=khongDau(chu[k]||''),m=kieu[k],ds=[].slice.call(t.rows,1);
 ds.forEach(function(r,i){if(r.tkStt===undefined)r.tkStt=i;var it=mon(r);r.tkTon=it?stockOf(it.id).q:0;r.tkMin=it?(it.min||0):0;
  var hien=khongDau(r.cells[0].textContent).indexOf(q)>=0;
  if(m==='het')hien=hien&&r.tkTon<=0;
  if(m==='sap')hien=hien&&r.tkTon>0&&r.tkTon<=r.tkMin;
  r.style.display=hien?'':'none'});
 ds.sort(function(a,b){return (m==='nhieu'?b.tkTon-a.tkTon:m==='it'?a.tkTon-b.tkTon:0)||a.tkStt-b.tkStt});
 ds.forEach(function(r){r.parentNode.appendChild(r)});
}
function gan(){
 document.querySelectorAll('#v table').forEach(function(t){
  if(t.tk||!t.rows.length)return;
  var h=[].map.call(t.rows[0].cells,function(c){return c.textContent.trim()});
  if(h[0]!=='Nguyên liệu'||h.indexOf('Tồn')<0)return;
  t.tk=1;var k=tab+(h.indexOf('Số lô')>=0?'-kho':'-ql');
  var bar=document.createElement('div');bar.className='tk-bar';
  bar.innerHTML='<div><div class="tk-ten">Sắp xếp theo</div><div class="tk-nut">'
   +[['het','Nguyên liệu hết'],['sap','Nguyên liệu sắp hết'],['nhieu','Tồn nhiều'],['it','Tồn ít']].map(function(x){
     return '<button type="button" class="'+x[0]+'" data-k="'+x[0]+'" aria-pressed="'+(kieu[k]===x[0])+'">'+x[1]+'</button>'}).join('')+'</div></div>';
  var i=document.createElement('input');i.type='search';i.placeholder='Tìm…';i.autocomplete='off';i.value=chu[k]||'';bar.appendChild(i);
  var cho=t.parentNode.classList.contains('cuon10')?t.parentNode:t;
  cho.parentNode.insertBefore(bar,cho);loc(t,k);
  i.addEventListener('input',function(e){e.stopPropagation();chu[k]=i.value;loc(t,k)});
  bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;e.stopPropagation();
   kieu[k]=kieu[k]===b.dataset.k?'':b.dataset.k;
   bar.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',kieu[k]===x.dataset.k)});loc(t,k)});
 });
}
var cu=render;
render=function(){cu();gan()};
render();
})();
