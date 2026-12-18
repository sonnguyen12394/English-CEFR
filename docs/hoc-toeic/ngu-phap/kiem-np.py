#!/usr/bin/env python3
"""Kiểm khuôn Từ điển ngữ pháp. Dùng: kiem-np.py <tệp> [lotrinh.json]
Tệp có thể là {"R":{...},"L":[...]} hoặc chỉ {"R":...} hoặc chỉ {"L":...}."""
import json,sys,re
f=sys.argv[1];d=json.load(open(f));ids=set()
if len(sys.argv)>2: ids|={l['id'] for l in json.load(open(sys.argv[2]))['L']}
ids|={l['id'] for l in d.get('L',[])}
E_=[]
def e(m):E_.append(m)
def rng(k,x,a,b,id_):
    n=len(x or [])
    if not a<=n<=b:e(f'{id_}: {k} có {n} mục, cần {a}–{b}')
for id_,t in d.get('R',{}).items():
    if t.get('muc') not in (450,650,850,990):e(f'{id_}: muc sai')
    if not t.get('y'):e(f'{id_}: thiếu y')
    rng('ct',t.get('ct'),2,5,id_);rng('cd',t.get('cd'),2,5,id_);rng('tin',t.get('tin'),2,4,id_);rng('bay',t.get('bay'),2,4,id_);rng('nham',t.get('nham'),1,3,id_);rng('lq',t.get('lq'),1,4,id_)
    for c in t.get('ct',[]):
        if not(isinstance(c,list) and len(c)==2 and all(c)):e(f'{id_}: ct hỏng {c}')
    for c in t.get('cd',[]):
        for k in ('nh','vi','ex','exVi'):
            if not c.get(k):e(f'{id_}: cd thiếu {k}')
        if c.get('ex') and len(c['ex'].split())>18:e(f'{id_}: ex dài >18 chữ: {c["ex"]}')
    for b in t.get('bay',[]):
        for k in ('sai','dung','vi'):
            if not b.get(k):e(f'{id_}: bay thiếu {k}')
        if b.get('sai')==b.get('dung'):e(f'{id_}: bay sai = đúng')
    for n in t.get('nham',[]):
        for k in ('a','b','vi'):
            if not n.get(k):e(f'{id_}: nham thiếu {k}')
    if not t.get('de'):e(f'{id_}: thiếu de')
    # kiểu dữ liệu: mọi chữ hiển thị phải là chuỗi (lượt 5 từng áp nhầm object vào bay[1].vi)
    def S(v,ch):
        if not isinstance(v,str):e(f'{id_}: {ch} không phải chuỗi')
    S(t.get('y',''),'y');S(t.get('de',''),'de')
    for j,x in enumerate(t.get('tin',[])):S(x,f'tin[{j}]')
    for j,c in enumerate(t.get('ct',[])):
        for q,x in enumerate(c if isinstance(c,list) else []):S(x,f'ct[{j}][{q}]')
    for nm,ks in (('cd',('nh','vi','ex','exVi')),('bay',('sai','dung','vi')),('nham',('a','b','vi'))):
        for j,c in enumerate(t.get(nm,[])):
            for k in ks:S(c.get(k,''),f'{nm}[{j}].{k}')
    if ids:
        for q in t.get('lq',[]):
            if q not in ids:e(f'{id_}: lq không có thật {q}')
        if id_ not in ids:e(f'{id_}: id không có trong danh sách luật')
for l in d.get('L',[]):
    i=l.get('id','?')
    for k in ('ch','id','n','lv','sig','rule'):
        if not l.get(k):e(f'{i}: thiếu {k}')
    if l.get('ch')!=7 or not str(i).startswith('n7:'):e(f'{i}: ch / id sai')
    rng('cue',l.get('cue'),3,4,i);rng('sai',l.get('sai'),4,4,i);rng('nh',l.get('nh'),5,5,i);rng('items',l.get('items'),15,15,i)
    for q in l.get('nh',[]):
        if q.get('a') not in q.get('o',[]) or len(q.get('o',[]))!=4 or len(set(q['o']))!=4:e(f'{i}: nh hỏng: {q.get("q")}')
    seen=set()
    for it in l.get('items',[]):
        s=it.get('s','')
        if s.count('___')!=1:e(f'{i}: câu không có đúng 1 ___: {s}')
        o=it.get('o',[])
        if len(o)!=4 or len({x[0] for x in o})!=4:e(f'{i}: cần 4 phương án khác nhau: {s}')
        elif it.get('a')!=o[0][0]:e(f'{i}: a phải = o[0][0]: {s}')
        if not all(len(x)==2 and x[1] for x in o):e(f'{i}: phương án thiếu nhãn: {s}')
        for k in ('why','vi'):
            if not it.get(k):e(f'{i}: thiếu {k}: {s}')
        if not isinstance(it.get('ci'),int) or not 0<=it['ci']<len(l.get('cue',[])):e(f'{i}: ci sai: {s}')
        if s in seen:e(f'{i}: câu trùng: {s}')
        seen.add(s)
print(f'{len(d.get("R",{}))} mục, {len(d.get("L",[]))} luật mới, {len(E_)} lỗi')
for m in E_[:80]:print(' -',m)
sys.exit(1 if E_ else 0)
