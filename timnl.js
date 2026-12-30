(function(){
function khongDau(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().trim()}
function gan(){
 document.querySelectorAll('#ni,#xi,select.rl-i').forEach(function(sel){
  if(sel.tim)return;
  var i=document.createElement('input');i.type='search';i.placeholder='Gõ để tìm nguyên liệu…';i.autocomplete='off';i.style.marginBottom='6px';
  var g=document.createElement('div');g.className='mute';
  sel.parentNode.insertBefore(i,sel);sel.parentNode.insertBefore(g,sel.nextSibling);
  sel.tim=i;var tatCa=[].slice.call(sel.options);
  function loc(){
   var k=khongDau(i.value),cu=sel.value;
   var ds=tatCa.filter(function(o){return o.value!=='__new'&&khongDau(o.text).indexOf(k)>=0});
   var moi=tatCa.filter(function(o){return o.value==='__new'});
   sel.replaceChildren.apply(sel,ds.length?ds.concat(moi):tatCa);
   var chon=cu;
   if(k&&ds.length&&!ds.some(function(o){return o.value===cu}))chon=ds[0].value;
   sel.value=chon;
   g.textContent=k&&!ds.length?'Không tìm thấy. Đang chọn: '+sel.options[sel.selectedIndex].text:'';
   if(sel.value!==cu){sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}))}
  }
  i.addEventListener('input',function(e){e.stopPropagation();loc()});
  i.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();sel.focus()}});
 });
}
new MutationObserver(gan).observe(document.getElementById('v'),{childList:true,subtree:true});
gan();
})();
