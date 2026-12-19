# Gộp phần thợ soạn (nb-gop.json) + sửa sau soát (nb-sua.json nếu có) vào nen.json
import json,os
N=json.load(open('nen.json'));A=json.load(open('nb-gop.json'))
F=json.load(open('nb-sua.json')) if os.path.exists('nb-sua.json') else {}
for t in N['W']:
  a=A.get(t['w'],{});a.update(F.get(t['w'],{}))
  for k,k2 in [('us','us'),('ht','ht'),('m','m'),('b','bay')]:
    if a.get(k) is not None:t[k2]=a[k]
  t.pop('col',None)
N['_']='Từ nền lấy từ a1.json / a2.json của app (19/12/2026) + phiên âm Mỹ, họ từ, mẫu dùng, bẫy do thợ Sonnet soạn, soat-lai soát'
json.dump(N,open('nen.json','w'),ensure_ascii=False)
import collections;c=collections.Counter(k for t in N['W'] for k in t);print({k:c[k] for k in ['us','ht','m','bay','cz','b']})
