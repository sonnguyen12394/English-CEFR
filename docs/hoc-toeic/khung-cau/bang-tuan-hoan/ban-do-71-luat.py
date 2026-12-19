import json
d=json.load(open('../kc-bot/kc.json'));N={l['id']:l['n'] for l in d['L']}
M={'L1 Chỗ định loại':'g:mao g:chu g:gioi g:tn g:thi nh:so','L2 Phím nổi':'g:truocN g:sauBe g:sauV g:truocA',
'L3 Bánh răng':'g:modal dt:goc nh:vdang dt:to dt:ing n7:gd n7:sk n7:bdn','L4 Lồng câu':'dl:qn dl:qv dl:qs n7:qh n7:dn n7:rgq',
'L5 Nối × nghĩa':'cn:them cn:vi cn:tg cn:vt cn:doi cn:kq cn:dk cn:md n7:gl','L6 Ai làm?':'nh:nguoi nh:edng',
'Ô con Đại từ':'dl:cn dl:tn dl:ss dl:ds dl:pt','Ô con Lượng từ':'dl:l1 dl:ln dl:lk dl:lo n7:oth','Ô con So sánh':'ct:shon ct:snhat ct:sbang ct:kep',
'Ô con ⑨ Trạng từ dễ nhầm':'n7:tr','⑥ 12 thì + điều kiện':'dt:hd dt:qd dt:td dt:tl dt:htht dt:hth dt:bd dt:dk n7:thn n7:hh',
'Biến thể':'ct:dk ct:dao n7:rgt n7:ng ct:sothat ct:cap','Lớp từ (cổng, cụm cố định)':'ch:E ch:F','Ngoài câu':'n7:p6 ch:J ch:NN'}
seen=[x for v in M.values() for x in v.split()]
print('xếp',len(set(seen)),'thiếu',set(N)-set(seen),'lạ',set(seen)-set(N),'trùng',[x for x in set(seen) if seen.count(x)>1])
h='<h2>71 LUẬT NẰM Ở ĐÂU · đủ 71 / 71</h2>'+''.join(f'<div class="lop" style="--c:var(--k4)"><h3>{k} <span class="pc">{len(v.split())}</span></h3><p class="ex" style="font-size:12.5px">{" · ".join(N[i].split(" · ")[-1] for i in v.split())}</p></div>' for k,v in M.items())
b=open('bang-cau-tu.html').read();i=b.index('</main>');open('bang-cau-tu.html','w').write(b[:i]+h+b[i:])
