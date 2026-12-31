(function(){
function el(i){return document.getElementById(i)}
var MAC={'820':40,'425':20};
function nho(k){try{return localStorage.getItem('dao_lat_'+k)||MAC[k]}catch(e){return MAC[k]}}
function laDao(){
 var s=el('ni');if(!s)return false;
 var it=s.value==='__new'?{name:el('nn').value,unit:el('nu').value}:item(s.value);
 return !!it&&String(it.name||'').normalize('NFC').toLowerCase().indexOf('đào')>=0&&['lát','lat'].indexOf(String(it.unit||'').trim().normalize('NFC').toLowerCase())>=0;
}
function so(){var h=parseFloat(el('dh').value)||0,l=parseFloat(el('ds').value)||0;return {hop:h,lat:l,tong:Math.round(h*l)}}
var box='<div id="dbox" style="display:none"><div class="row"><div><label>Loại hộp</label><select id="dl"><option value="820">820 g</option><option value="425">425 g</option></select></div>'
 +'<div><label>Số hộp</label><input id="dh" type="number" inputmode="numeric" min="0" step="1"></div></div>'
 +'<label>Số lát trong 1 hộp (đếm thật)</label><input id="ds" type="number" inputmode="numeric" min="1" step="1"></div>';
var kg=nhapKg;
nhapKg=function(){var x=kg();if(laDao()){x.hop=so().hop;x.tong=Math.round(x.hop*x.gia)||0}return x};
var h0=hints;
hints=function(){h0();
 if(!el('nt')||!laDao())return;
 var x=nhapKg(),d=so();
 el('nt').previousElementSibling.textContent='Giá tiền cho 1 hộp (đ)';
 el('nh').textContent=d.tong>0?'Lưu '+d.tong+' lát'+(x.tong>0?' · Thành tiền: '+fm(x.tong)+' đ · '+fm(Math.round(x.tong/d.tong))+' đ/lát':''):'';
};
function cap(){
 var b=el('dbox');if(!b)return;var on=laDao();
 b.style.display=on?'':'none';el('nq').readOnly=on;
 if(on){if(!el('ds').dataset.dien){el('ds').dataset.dien=1;if(!el('ds').value)el('ds').value=nho(el('dl').value)}var d=so();el('nq').value=d.tong||''}
 hints();
}
var cu=vIn;
vIn=function(){setTimeout(cap,0);return cu().replace('<div class="row"><div><label>Ngày nhập',function(m){return box+m})};
document.addEventListener('input',function(e){var id=e.target.id;
 if(id==='ds')try{localStorage.setItem('dao_lat_'+el('dl').value,e.target.value)}catch(x){}
 if(id==='dh'||id==='ds'||id==='nn'||id==='nu')cap()});
document.addEventListener('change',function(e){var id=e.target.id;
 if(id==='dl'){el('ds').value=nho(e.target.value);cap()}
 if(id==='ni'){if(el('dh'))el('dh').value='';if(el('nq'))el('nq').value='';cap()}});
})();
