(function(){
function so(id){var e=document.getElementById(id);return e?parseFloat(String(e.value).replace(',','.'))||0:0}
function o(id,ten,gt,goiy){return '<label>'+ten+'</label><input id="'+id+'" type="number" inputmode="decimal" min="0" step="any" value="'+(gt||'')+'" placeholder="'+(goiy||'')+'">'}
var card=function(){return '<div class="card" id="qcard" style="display:none"><h2>Sữa đặc: quy đổi gram → ml</h2>'
 +o('qg','Khối lượng hộp (gram)',1284)
 +o('qd','1 ml nặng bao nhiêu gram',1.3)
 +'<div class="mute" style="margin-top:8px">Muốn chính xác hơn, hãy đong thử và cân, rồi điền 2 ô dưới:</div>'
 +o('qv','Số ml đã đong','','Ví dụ: 200')+o('qc','Số gram cân được (đã trừ bì)')
 +o('qn','Số hộp nhập',1)+o('qp','Giá 1 hộp (đ)')
 +'<p id="qk" style="font-weight:600"></p><button type="button" class="btn" id="qb">Điền vào phiếu nhập</button></div>'};
function tinh(){
 var d=so('qv')>0&&so('qc')>0?so('qc')/so('qv'):so('qd'), ml=d>0?so('qg')/d:0;
 return {d:d,ml:ml,tong:ml*so('qn'),lit:ml>0?so('qp')/ml*1000:0};
}
function laSuaDac(){
 var s=document.getElementById('ni');if(!s)return false;
 var ten=s.value==='__new'?(document.getElementById('nn')||{}).value:(item(s.value)||{}).name;
 return String(ten||'').normalize('NFC').toLowerCase().indexOf('sữa đặc')>=0;
}
function hien(){
 var c=document.getElementById('qcard');if(c)c.style.display=laSuaDac()?'':'none';
 var k=document.getElementById('qk');if(!k)return;var x=tinh();
 k.textContent=x.ml?'1 hộp ≈ '+fq(Math.round(x.ml))+' ml ('+fq(Math.round(x.d*1000)/1000)+' g/ml)'+(x.lit?' · Giá 1 lít ≈ '+fm(Math.round(x.lit))+' đ':''):'';
}
var cu=vIn;vIn=function(){setTimeout(hien,0);return cu()+card()};
document.addEventListener('input',function(e){if(/^(q[gdvcnp]|nn|ni)$/.test(e.target.id))hien()});
document.addEventListener('change',function(e){if(e.target.id==='ni')hien()});
document.addEventListener('click',function(e){
 if(e.target.id!=='qb')return;
 var x=tinh(),sv=$('ni').value,u=(sv==='__new'?$('nu').value:item(sv).unit).trim().toLowerCase();
 if(u!=='ml')return toast('Hãy chọn (hoặc tạo) nguyên liệu có đơn vị ml ở phiếu nhập.',1);
 if(!(x.tong>0))return toast('Chưa đủ số để quy đổi.',1);
 $('nq').value=Math.round(x.tong);
 if(x.lit)$('nt').value=String(Math.round(x.lit));
 hints();toast('Đã điền. Kiểm tra rồi bấm Lưu nhập kho.');
});
})();
