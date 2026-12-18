#!/usr/bin/env python3
"""Soát từ điển ngữ pháp theo lượt, có mồi, dấu theo mã băm (giống tu-dien/soat.cjs).
  chia <ngu-phap.json> <thư mục lô> <thư mục đáp án ẩn> [seed]   : chia lô ~12 mục, mỗi lô 2 mồi
  cham <thư mục lô> <đáp án ẩn>                                   : chấm mồi từng lô
  ap   <ngu-phap.json> <thư mục lô> <đáp án ẩn> <sổ dấu> <lượt>    : áp sửa (bỏ mồi), tích dấu, ghi ks vào ngu-phap.json
Sổ dấu (commit được, chỉ mã băm): {id: {"h": mã băm nội dung, "l": số lượt}}. Nội dung đổi → dấu về 0."""
import json,sys,random,hashlib,re,os,copy,glob
def H(d,i):
    t=dict(d['R'][i]);t.pop('ks',None)
    L=[l for l in d.get('L',[]) if l['id']==i]
    s=json.dumps([t,[{k:l[k] for k in ('items','nh','cue','sai','rule','sig') if k in l} for l in L]],ensure_ascii=False,sort_keys=True)
    return hashlib.sha1(s.encode()).hexdigest()[:16]
def setp(t,path,v):
    keys=[int(a) if a else b for a,b in re.findall(r'\[(\d+)\]|\.?(\w+)',path)];cur=t
    for k in keys[:-1]:cur=cur[k]
    cur[keys[-1]]=v
cmd=sys.argv[1]
if cmd=='chia':
    f,out,an=sys.argv[2:5];seed=int(sys.argv[5]) if len(sys.argv)>5 else 1;random.seed(seed)
    d=json.load(open(f));ids=list(d['R']);random.shuffle(ids)
    os.makedirs(out,exist_ok=True);os.makedirs(an,exist_ok=True)
    n=max(1,round(len(ids)/12));lots=[ids[i::n] for i in range(n)];moi={}
    allvi=[c['exVi'] for t in d['R'].values() for c in t.get('cd',[]) if c.get('exVi')]
    for k,ls in enumerate(lots,1):
        ent=[]
        for i in ls:
            e={'id':i,'R':copy.deepcopy(d['R'][i])};e['R'].pop('ks',None)
            L=[l for l in d.get('L',[]) if l['id']==i]
            if L:e['luat_moi']={x:L[0][x] for x in ('n','sig','rule','cue','sai','nh','items')}
            else:
                lt=json.load(open(os.path.join(os.path.dirname(f),'lotrinh.json')))['L'];o=[l for l in lt if l['id']==i][0]
                e['luat']={'n':o['n'],'sig':o['sig'],'rule':o['rule']}
            ent.append(e)
        cands=[e for e in ent if len(e['R'].get('bay',[]))>=2 and len(e['R'].get('cd',[]))>=2]
        a,b=random.sample(cands,2);mm=[]
        j=random.randrange(len(a['R']['bay']));bb=a['R']['bay'][j];bb['sai'],bb['dung']=bb['dung'],bb['sai'];mm.append({'id':a['id'],'cho':f'bay[{j}]','kieu':'dao-bay'})
        j=random.randrange(len(b['R']['cd']));old=b['R']['cd'][j]['exVi'];b['R']['cd'][j]['exVi']=random.choice([v for v in allvi if v!=old]);mm.append({'id':b['id'],'cho':f'cd[{j}]','kieu':'doi-dich'})
        moi[f'{k:02d}']=mm
        json.dump({'lo':k,'muc':ent},open(f'{out}/lo-{k:02d}.json','w'),ensure_ascii=False,indent=1)
        print(f'lô {k:02d}: {len(ent)} mục')
    json.dump(moi,open(f'{an}/moi.json','w'),ensure_ascii=False,indent=1)
def caught(m,loi):return any(e['id']==m['id'] and e.get('cho','').startswith(m['cho']) for e in loi)
if cmd=='cham':
    out,an=sys.argv[2:4];moi=json.load(open(f'{an}/moi.json'))
    for k,mm in sorted(moi.items()):
        p=f'{out}/ket-{k}.json'
        if not os.path.exists(p):print(f'lô {k}: chưa có kết quả');continue
        loi=json.load(open(p))['loi'];c=sum(caught(m,loi) for m in mm)
        print(f'lô {k}: mồi {c}/{len(mm)} {"ĐẠT" if c>=len(mm)-0 else "KHÔNG ĐẠT"} · lỗi thật {sum(1 for e in loi if not any(e["id"]==m["id"] and e.get("cho","").startswith(m["cho"]) for m in mm))}')
if cmd=='ap':
    f,out,an,so,luot=sys.argv[2:7];luot=int(luot);d=json.load(open(f));moi=json.load(open(f'{an}/moi.json'))
    sd=json.load(open(so)) if os.path.exists(so) else {}
    doc=set();n=bo=0;sua=[]
    for p in sorted(glob.glob(f'{out}/ket-*.json')):
        k=p[-7:-5];mm=moi.get(k,[]);r=json.load(open(p));doc|=set(r.get('doc',[]))
        for e in r['loi']:
            if any(e['id']==m['id'] and e.get('cho','').startswith(m['cho']) for m in mm):continue
            try:
                la=re.findall(r'(\w+)$',e['cho'])
                if la and isinstance(e['sua'],dict) and la[0] in e['sua']:e['sua']=e['sua'][la[0]]  # thợ ghi cả object cho trường lá (vd. bay[1].vi)
                if e['cho'].startswith('L.'):
                    L=[l for l in d['L'] if l['id']==e['id']]
                    if not L:
                        global LTD
                        if 'LTD' not in globals():LTD=json.load(open(os.path.join(os.path.dirname(f),'lotrinh.json')))
                        L=[l for l in LTD['L'] if l['id']==e['id']]
                    setp(L[0],e['cho'][2:],e['sua'])
                else:setp(d['R'][e['id']],e['cho'],e['sua'])
                n+=1;sua.append(e)
            except Exception as x:print('KHÔNG ÁP',e['id'],e['cho'],x);bo+=1
    for i in d['R']:
        h=H(d,i);o=sd.get(i)
        if i in doc:sd[i]={'h':h,'l':luot}
        elif o and o['h']!=h:sd[i]={'h':h,'l':0}
        d['R'][i]['ks']=sd.get(i,{}).get('l',0)
    if 'LTD' in globals():json.dump(LTD,open(os.path.join(os.path.dirname(f),'lotrinh.json'),'w'),ensure_ascii=False)
    json.dump(d,open(f,'w'),ensure_ascii=False,indent=1);json.dump(sd,open(so,'w'),ensure_ascii=False,indent=1,sort_keys=True)
    json.dump(sua,open(f'{out}/da-ap.json','w'),ensure_ascii=False,indent=1)
    print(f'áp {n} sửa · không áp {bo} · tích {len(doc)} mục lượt {luot}')
