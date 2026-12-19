# Từ nền Pre-A1 → A2+ có trong app (a1.json, a2.json) mà từ điển Sổ luyện thiếu -> nen.json (tệp riêng, không đụng tuvung.json / Nắm từ điển)
import json
R='/home/user/English-CEFR/'
T=json.load(open('../so-luyen/v2/tuvung.json'));D={t['w'].lower() for t in T['W']}
LV={'pre':'Pre-A1','a1':'A1','a2':'A2','a2p':'A2+'};out=[];seen=set()
for f in ['a1.json','a2.json']:
  for u in json.load(open(R+f))['units']:
    for x in u.get('words',[]):
      w=x['w'];lv=x.get('lv') or u.get('lv')
      if w.lower() in D or w.lower() in seen:continue
      seen.add(w.lower())
      out.append({k:v for k,v in {'w':w,'pos':x.get('pos',''),'ipa':x.get('ipa',''),'vi':x.get('vi',''),'ex':x.get('ex',''),'exVi':x.get('exVi',''),'lv':LV.get(lv,lv),'en':x.get('en','')}.items() if v})
json.dump({'_':'Từ nền lấy từ a1.json / a2.json của app (19/12/2026), cho Bảng câu / Khung từ.','W':out},open('nen.json','w'),ensure_ascii=False)
import collections;print(len(out),collections.Counter(x['lv'] for x in out),collections.Counter(x['pos'] for x in out).most_common(12))
print(sum(not x.get('ex') for x in out),'thiếu câu;',sum(not x.get('ipa') for x in out),'thiếu ipa')
