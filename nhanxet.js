var cm='';
function monthOpts(k){var a=monthly().map(function(m){return m.k});if(a.indexOf(k)<0)a.unshift(k);
  return a.map(function(x){return '<option value="'+x+'"'+(x===k?' selected':'')+'>Tháng '+x.slice(5)+'/'+x.slice(0,4)+'</option>'}).join('')}
function mData(k){var r={rv:0,cg:0,sc:0,prod:{},ing:{},days:{}};
 S.sales.forEach(function(s){if(s.date.slice(0,7)!==k)return;var t=saleTot(s),p=product(s.pid),x=r.prod[s.pid]=r.prod[s.pid]||{name:p?p.name:s.product,q:0,r:0,c:0,nr:!!p&&!p.recipe.length};x.q+=s.qty;x.r+=t;x.c+=(s.cost||0);r.rv+=t;r.sc+=(s.cost||0);r.days[s.date]=(r.days[s.date]||0)+t});
 S.outs.forEach(function(o){if(o.date.slice(0,7)!==k)return;r.cg+=o.amount;r.ing[o.itemId]=(r.ing[o.itemId]||0)+o.amount});
 r.pf=r.rv-r.cg;return r}
function prevMonth(k){var y=+k.slice(0,4),mo=+k.slice(5,7)-1;if(mo<1){mo=12;y--}return y+'-'+(mo<10?'0':'')+mo}
function defMonth(){var cur=today().slice(0,7),a=mData(cur);if(a.rv||a.cg)return cur;var ml=monthly();return ml.length?ml[0].k:cur}
function reviewCard(){
 var k=/^\d{4}-\d{2}$/.test(cm)?cm:defMonth(),a=mData(k),b=mData(prevMonth(k)),ml=k.slice(5)+'/'+k.slice(0,4);
 var head='<div class="card"><h2>Nhận xét tình hình kinh doanh trong tháng</h2><label style="margin-top:0">Chọn tháng</label><select id="cm" style="max-width:220px">'+monthOpts(k)+'</select>';
 if(!a.rv&&!a.cg)return head+'<div class="empty">Tháng '+ml+' chưa có doanh thu hoặc xuất kho để nhận xét.</div></div>';
 var ratio=a.rv?a.cg/a.rv:0,mg=a.rv?a.pf/a.rv:0,good=[],warn=[],tips=[],v,vc;
 if(!a.rv){v='Chưa có doanh thu';vc='out'}
 else if(a.pf<0){v='Đang lỗ';vc='bad'}
 else if(!a.cg){v='Có doanh thu nhưng chưa tính được giá vốn';vc='out'}
 else if(ratio>0.5){v='Có lãi nhưng giá vốn cao';vc='out'}
 else if(ratio>0.35){v='Có lãi, ở mức chấp nhận được';vc='in'}
 else{v='Kinh doanh tốt';vc='in'}
 var ov='Tháng '+ml+': doanh thu '+fm(a.rv)+' đ, giá vốn '+fm(a.cg)+' đ'+(a.rv?' ('+pct(a.cg,a.rv)+' doanh thu)':'')+', '+(a.pf<0?'lỗ ':'lãi gộp ')+fm(Math.abs(a.pf))+' đ'+(a.rv?' (biên lãi '+pct(a.pf,a.rv)+')':'')+'.';
 if(!a.cg&&a.rv)warn.push('Chưa có giá vốn trong tháng, nên lãi đang bị tính cao hơn thực tế. Hãy tạo công thức cho các món và xuất kho đúng ngày.');
 if(a.pf<0)warn.push('Giá vốn đang lớn hơn doanh thu '+fm(-a.pf)+' đ. Cần xem lại giá bán, định lượng công thức hoặc hao hụt.');
 else if(a.rv&&ratio>0.5)warn.push('Giá vốn chiếm '+pct(a.cg,a.rv)+' doanh thu, cao so với mức tham khảo khoảng 35% của đồ uống.');
 else if(a.rv&&a.cg&&ratio<=0.35)good.push('Giá vốn chỉ chiếm '+pct(a.cg,a.rv)+' doanh thu, thấp hơn mức tham khảo khoảng 35%.');
 var pr=b.rv>0?b:null;
 if(pr){var dr=a.rv-pr.rv,dp=a.pf-pr.pf,pm=prevMonth(k);
  var s1='So với tháng '+pm.slice(5)+'/'+pm.slice(0,4)+': doanh thu '+(dr>=0?'tăng ':'giảm ')+pct(Math.abs(dr),pr.rv)+' ('+sign(dr)+'), lãi gộp '+(dp>=0?'tăng ':'giảm ')+fm(Math.abs(dp))+' đ.';
  if(dr>=0&&dp>=0)good.push(s1);else if(dr<0&&dr/pr.rv<-0.1)warn.push(s1);else good.push(s1);
  if(dr<0&&dr/pr.rv<-0.1)tips.push('Doanh thu giảm đáng kể: kiểm tra số ngày bán, món bán chạy và giá bán so với tháng trước.')}
 else warn.push('Chưa có dữ liệu tháng trước để so sánh.');
 var ks=Object.keys(a.prod).sort(function(x,y){return a.prod[y].r-a.prod[x].r});
 if(ks.length){var t=a.prod[ks[0]];
  good.push('Món bán chạy nhất theo doanh thu: '+esc(t.name)+' ('+fm(t.r)+' đ, '+pct(t.r,a.rv)+' doanh thu, '+fq(t.q)+' phần).');
  if(ks.length>1&&t.r/a.rv>0.6){warn.push('Doanh thu phụ thuộc nhiều vào một món ('+esc(t.name)+' chiếm '+pct(t.r,a.rv)+').');tips.push('Đẩy mạnh bán thêm các món còn lại hoặc làm combo để giảm phụ thuộc vào một món.')}
  var wr=ks.filter(function(x){return !a.prod[x].nr}).sort(function(x,y){return (a.prod[y].r-a.prod[y].c)-(a.prod[x].r-a.prod[x].c)});
  if(wr.length){var bp=a.prod[wr[0]];if(bp.r-bp.c>0)good.push('Món sinh lãi nhiều nhất: '+esc(bp.name)+' (lãi '+fm(bp.r-bp.c)+' đ, biên '+pct(bp.r-bp.c,bp.r)+').')}
  var lows=wr.filter(function(x){var p=a.prod[x];return p.r>0&&p.r-p.c>=0&&(p.r-p.c)/p.r<0.4}).map(function(x){var p=a.prod[x];return esc(p.name)+' ('+pct(p.r-p.c,p.r)+')'});
  if(lows.length){warn.push('Món có biên lãi dưới 40%: '+lows.join(', ')+'.');tips.push('Xem lại giá bán hoặc định lượng của các món biên lãi thấp.')}
  var losses=wr.filter(function(x){return a.prod[x].r<a.prod[x].c}).map(function(x){var p=a.prod[x];return esc(p.name)+' (lỗ '+fm(p.c-p.r)+' đ)'});
  if(losses.length){warn.push('Món đang lỗ: '+losses.join(', ')+'.');tips.push('Cân nhắc tăng giá, giảm định lượng hoặc ngừng bán các món đang lỗ.')}
  var nrs=ks.filter(function(x){return a.prod[x].nr}).map(function(x){return esc(a.prod[x].name)});
  if(nrs.length){warn.push('Món chưa có công thức nên chưa tính giá vốn: '+nrs.join(', ')+'.');tips.push('Hoàn thiện công thức cho các món chưa có để lãi lỗ chính xác.')}}
 var idle=S.products.filter(function(p){return p.recipe.length&&!a.prod[p.id]}).map(function(p){return esc(p.name)});
 if(idle.length)warn.push('Món chưa bán được lần nào trong tháng: '+idle.slice(0,4).join(', ')+(idle.length>4?'…':'')+'.');
 var ik=Object.keys(a.ing).sort(function(x,y){return a.ing[y]-a.ing[x]});
 if(ik.length&&a.cg>0){var it=item(ik[0]);if(it)good.push('Nguyên liệu tốn nhiều nhất: '+esc(it.name)+' ('+fm(a.ing[ik[0]])+' đ, '+pct(a.ing[ik[0]],a.cg)+' giá vốn).')}
 var oth=a.cg-a.sc;
 if(a.cg>0&&oth/a.cg>0.1){warn.push('Xuất kho ngoài công thức (hao hụt, pha thử, đổ bỏ…) là '+fm(oth)+' đ, chiếm '+pct(oth,a.cg)+' giá vốn.');tips.push('Ghi lại lý do các lần xuất ngoài công thức và kiểm soát định lượng khi pha chế.')}
 var dk=Object.keys(a.days);
 if(dk.length){var best=dk.sort(function(x,y){return a.days[y]-a.days[x]})[0];
  good.push('Có bán trong '+dk.length+' ngày, doanh thu trung bình '+fm(a.rv/dk.length)+' đ mỗi ngày bán; ngày cao nhất '+fd(best)+' ('+fm(a.days[best])+' đ).');
  var dim=new Date(+k.slice(0,4),+k.slice(5,7),0).getDate(),el=k===today().slice(0,7)?+today().slice(8,10):dim;
  if(el>=10&&dk.length<el*0.5)warn.push('Chỉ có dữ liệu bán trong '+dk.length+'/'+el+' ngày, có thể chưa ghi đủ các lần bán.')}
 var low=S.items.filter(function(i){return i.min&&stockOf(i.id).q<=i.min}).map(function(i){return esc(i.name)});
 if(low.length){warn.push('Nguyên liệu sắp hết: '+low.join(', ')+'.');tips.push('Lên kế hoạch nhập thêm các nguyên liệu sắp hết.')}
 if(!tips.length)tips.push('Tiếp tục ghi bán hàng và xuất kho đều đặn để nhận xét ngày càng chính xác.');
 function sec(t,arr){return arr.length?'<div style="font-weight:700;margin-top:14px">'+t+'</div><ul style="margin:6px 0 0;padding-left:20px">'+arr.map(function(x){return '<li style="margin-bottom:4px">'+x+'</li>'}).join('')+'</ul>':''}
 return head+'<div style="margin-top:14px;font-size:17px;font-weight:700;color:var(--'+vc+')">'+(vc==='bad'?'⚠ ':vc==='out'?'● ':'✔ ')+v+'</div><div style="margin-top:4px">'+ov+'</div>'+sec('Điểm nổi bật',good)+sec('Cần chú ý',warn)+sec('Gợi ý',tips)
  +'<div class="mute" style="margin-top:14px">Nhận xét tự động từ số liệu trong app. Ngưỡng giá vốn 35% và 50% chỉ là mức tham khảo cho đồ uống; giá vốn chưa gồm tiền thuê, lương, điện nước.</div></div>'}

var chartCardCu=chartCard;
chartCard=function(d){return chartCardCu(d)+reviewCard()};
document.addEventListener('change',function(e){if(e.target.id==='cm'){cm=e.target.value;paint()}});
