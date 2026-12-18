import json,random,math
d=json.load(open('kc.json'));R=[l['id'] for l in d['L']];NI={l['id']:len(l['items']) for l in d['L']}
def run(sched,model,lpd,days=730,seed=1):
  rnd=random.Random(seed);st={r:None for r in R};seen={r:set() for r in R};res={}
  g,dec=(2.5,0.5) if model=='nhe' else (1.8,0.3)
  for day in range(days):
    for _ in range(lpd):
      qs=['c']*6+['o']*3
      for t in qs:
        if sched=='ngau':r=rnd.choice(R)
        else:
          # ưu tiên: chưa học > đến hạn (p<0.8) thấp nhất > ngẫu nhiên
          new=[x for x in R if st[x] is None]
          due=[(math.exp(-(day-st[x][1])/st[x][0]),x) for x in R if st[x] and math.exp(-(day-st[x][1])/st[x][0])<0.8]
          r=min(due)[1] if due else (new[0] if new else rnd.choice(R))
        if t=='c':seen[r].add(rnd.randrange(NI[r]) if sched=='ngau' else len(seen[r])%NI[r])
        if st[r] is None: st[r]=[1.0,day];continue
        S_,last=st[r];p=math.exp(-(day-last)/S_)
        ok=rnd.random()<p+(1-p)*(0.25 if t=='c' else 0.25)
        st[r]=[min(S_*g,400) if ok else max(1,S_*dec),day]
    nho=sum(1 for x in R if st[x] and math.exp(-(day-st[x][1])/st[x][0])>=0.8 and st[x][0]>=30)
    for m in (50,80,95):
      if nho>=len(R)*m/100 and m not in res:res[m]=day+1
    for m in (1,2):
      k='it%d'%m
      if k not in res and sum(len(s) for s in seen.values())>=sum(NI.values())*(m/2):res[k]=day+1
  res['cuoi']=nho;res['luot_c_moi_luat']=None;return res
for model in ('nhe','khac'):
  for sched in ('ngau','uutien'):
    for lpd in (1,2):
      print(model,sched,lpd,'lượt/ngày',run(sched,model,lpd))
