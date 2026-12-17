import json,re,sys,unicodedata
def chunks(vi):
  vi=re.sub(r'\([^)]*\)','',vi)
  return [c.strip().lower() for c in re.split(r'[;,/]',vi) if c.strip()]
def khop(vi,exVi):
  e=exVi.lower()
  for c in chunks(vi):
    ws=c.split()
    if c in e: return True
    # chấp nhận khi ≥ 1 âm tiết có nghĩa (dài ≥ 2) trùng, bỏ từ đệm
    if any(w in e.split() for w in ws if w not in ('sự','việc','cái','người','làm','được','có','một','các','những','của','cho')): return True
  return False
def nghi(o):
  r=[]
  items=[('ex',o['vi'],o.get('exVi',''))] if not o.get('lt') else [('lt:'+l['p'],l['vi'],l['exVi']) for l in o['lt']]
  if o.get('ng'): items+= [('ng:%d'%i,n['vi'],n.get('exVi') or '') for i,n in enumerate(o['ng'])]
  for cho,vi,ev in items:
    if not khop(vi,ev): r.append(cho)
  return r
if __name__=='__main__':
  for f in sys.argv[1:]:
    L=json.load(open(f));n=0
    for o in L:
      r=nghi(o)
      if r: n+=1
    print(f.split('/')[-1],len(L),'nghi',n)
