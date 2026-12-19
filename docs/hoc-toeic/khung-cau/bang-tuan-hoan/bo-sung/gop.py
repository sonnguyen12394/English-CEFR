# Gộp kết quả thợ vào bien.json: tính từ (ss-ra-*, ss-sua) và nhãn đếm được (dd.json, dd-sua.tsv nếu có)
import json,os
B=json.load(open('bien.json'));S={}
for f in ['ss-ra-1.tsv','ss-ra-2.tsv','ss-sua.tsv']:
  for l in open(f).read().splitlines():
    p=(l.split('\t')+['','',''])[:4];S[p[0]]=p
n=0
for w,p in S.items():
  if w in B and 'a' in B[w]:
    h=[x.strip() for x in p[2].split('|')] if p[1]=='Y' else [None,None]
    B[w]['a']={'so':p[1],'hon':h[0],'nhat':h[1] if len(h)>1 else None,'g':p[3].strip()};n+=1
D=json.load(open('dd.json'))
if False:
  for l in open('dd-sua.tsv').read().splitlines():
    p=(l.split('\t')+['',''])[:3];D[p[0]]={'d':p[1],'g':p[2]}
for w,v in D.items():
  B.setdefault(w,{})
  nn=B[w].get('n',{'pl':None});nn['d']=v['d'];nn['g']=v['g']
  if v['d'] in('U','P'):nn['pl']=None
  B[w]['n']=nn
json.dump(B,open('bien-gop.json','w'),ensure_ascii=False)
print('tính từ',n,'/',sum('a' in v for v in B.values()),'; danh từ',len(D))
