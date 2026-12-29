(function(){
function el(i){return document.getElementById(i)}
function monDangChon(){
 var s=el('ni');if(!s)return null;
 return s.value==='__new'?{name:el('nn').value,unit:el('nu').value}:item(s.value);
}
function hop(){var g=el('qg'),d=el('qd');
 return {g:parseFloat(g.value)||0,d:parseFloat(String(d.value).replace(',','.'))||0}}
function cap(tinh){
 var box=el('qbox');if(!box)return;
 var it=monDangChon(),
     sua=!!it&&String(it.name||'').normalize('NFC').toLowerCase().indexOf('sữa đặc')>=0;
 box.style.display=sua?'':'none';
 if(!sua)return;
 var ml=String(it.unit||'').trim().toLowerCase()==='ml', x=hop();
 if(!ml){el('qk').textContent='Nguyên liệu này đang tính bằng "'+it.unit+'", nên không tự đổi sang ml.';return}
 if(x.g>0&&x.d>0){
  var v=Math.round(x.g/x.d);
  el('qk').textContent=fq(x.g)+' g ≈ '+fq(v)+' ml';
  if(tinh){el('nq').value=v;hints()}
 }else el('qk').textContent='';
}
var d0='1.3';try{d0=localStorage.getItem('sua_dac_g_ml')||d0}catch(e){}
var box='<div id="qbox" style="display:none"><label>Nhập theo gram (1 hộp = 1284 g)</label>'
 +'<input id="qg" type="number" inputmode="decimal" min="0" step="any" placeholder="Ví dụ: 1284">'
 +'<label>1 ml nặng bao nhiêu gram</label><input id="qd" type="number" inputmode="decimal" min="0" step="any" value="'+d0+'">'
 +'<div class="mute" id="qk" style="margin-top:6px"></div></div>';
var cu=vIn;
vIn=function(){setTimeout(function(){cap(false)},0);
 return cu().replace('<div class="row"><div><label>Ngày nhập',function(m){return box+m})};
document.addEventListener('input',function(e){
 var id=e.target.id;
 if(id==='qd')try{localStorage.setItem('sua_dac_g_ml',e.target.value)}catch(x){}
 if(id==='qg'||id==='qd')cap(true);
 if(id==='nn'||id==='nu')cap(false);
});
document.addEventListener('change',function(e){if(e.target.id==='ni'){if(el('qg'))el('qg').value='';cap(false)}});
})();
