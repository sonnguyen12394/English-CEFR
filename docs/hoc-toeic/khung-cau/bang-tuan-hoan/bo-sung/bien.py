# Sinh dạng biến đổi cho từ điển: động từ (-s, -ing, V2, V3), danh từ (số nhiều), tính từ (so sánh).
# Nguồn 1: lemminflect (MIT). Nguồn 2: luật chính tả tự viết. Lệch nhau -> danh sách xem tay.
import json,re,sys
from lemminflect import getInflection as G
T=json.load(open('../so-luyen/v2/tuvung.json'));W=T['W']+json.load(open('nen.json'))['W']
IRR=json.load(open('/home/user/English-CEFR/content/irr.json'))['w']
# Sửa tay (phiên chính 19/12/2026): ưu tiên dạng Mỹ dùng trong TOEIC
FIXV={'forecast':('forecast','forecast'),'fit':('fit','fit'),'quit':('quit','quit'),'ski':('skied','skied'),'blend':('blended','blended'),'bid':('bid','bid'),'broadcast':('broadcast','broadcast'),'lean':('leaned','leaned'),'proofread':('proofread','proofread'),'weave':('wove','woven'),'smell':('smelled','smelled'),'spoil':('spoiled','spoiled'),'relay':('relayed','relayed'),'forgo':('forwent','forgone'),'wake':('woke','woken'),'get':('got','gotten'),'learn':('learned','learned'),'spell':('spelled','spelled'),'burn':('burned','burned'),'dream':('dreamed','dreamed')}
AIRR={'good':('better','best'),'well':('better','best'),'bad':('worse','worst'),'far':('farther','farthest'),'little':('less','least'),'many':('more','most'),'much':('more','most')}
V='aeiou'
def syl(w):return max(1,len(re.findall(r'[aeiouy]+',re.sub(r'e$','',w))))
def dbl(w):  # nhân đôi phụ âm cuối: CVC, 1 âm tiết (hoặc nhấn cuối - không biết nên chỉ 1 âm tiết)
  return syl(w)==1 and re.search(r'[^aeiou][aeiou][^aeiouwxy]$',w)
def r_s(w):
  if re.search(r'(s|x|z|ch|sh|o)$',w):return w+'es'
  if re.search(r'[^aeiou]y$',w):return w[:-1]+'ies'
  return w+'s'
def r_ing(w):
  if w.endswith('ie'):return w[:-2]+'ying'
  if re.search(r'[^aeiou]e$',w) and not w.endswith('ee') and not w.endswith('ye'):return w[:-1]+'ing'
  if dbl(w):return w+w[-1]+'ing'
  return w+'ing'
def r_ed(w):
  if w.endswith('e'):return w+'d'
  if re.search(r'[^aeiou]y$',w):return w[:-1]+'ied'
  if dbl(w):return w+w[-1]+'ed'
  return w+'ed'
def r_pl(w):return r_s(w) if not re.search(r'(f|fe)$',w) else None
def r_cmp(w):
  if syl(w)==1:
    b=w[:-1] if w.endswith('e') else (w+w[-1] if dbl(w) else w);return b+'er',b+'est'
  if syl(w)==2 and re.search(r'[^aeiou]y$',w):return w[:-1]+'ier',w[:-1]+'iest'
  return 'more '+w,'most '+w
def g1(w,t):
  r=G(w,t);return r[0] if r else None
OUT={};LECH=[]
def cmp(w,k,a,b):
  if a and b and a!=b:LECH.append([w,k,a,b])
for t in W:
  w0=t['w'];ps=[p.strip() for p in t['pos'].split('/')]
  head,rest=(w0.split(' ',1)+[''])[:2] if ' ' in w0 else (w0,'')
  if not re.fullmatch(r'[a-z]+',head):continue
  tail=(' '+rest) if rest else ''
  o={}
  if any(p in('verb','phrasal verb') for p in ps):
    a={'s':g1(head,'VBZ'),'ing':g1(head,'VBG'),'v2':g1(head,'VBD'),'v3':g1(head,'VBN')}
    b={'s':r_s(head),'ing':r_ing(head),'v2':r_ed(head),'v3':r_ed(head)}
    for k in a:cmp(w0,k,a[k],b[k])
    a['s']=b['s'];
    if head in FIXV:a['v2'],a['v3']=FIXV[head]
    o['v']={k:(a[k] or b[k])+tail for k in a}
    reg={head+'ed',head+'d',head[:-1]+'ied',head+head[-1]+'ed',head+'ked'}
    o['v']['bqt']=int(o['v']['v2'].split(' ')[0] not in reg or o['v']['v3'].split(' ')[0] not in reg)
    if head in IRR and IRR[head]['k']=='v':
      f=dict(IRR[head]['f']);q=f.get('quá khứ',[]);p=f.get('quá khứ phân từ (V3)',[])
      if (q and o['v']['v2'].split(' ')[0] not in q) or (p and o['v']['v3'].split(' ')[0] not in p):LECH.append([w0,'irr.json',o['v']['v2']+'/'+o['v']['v3'],q+p])
  if 'noun' in ps and not rest:
    a=g1(head,'NNS');b=r_pl(head);cmp(w0,'pl',a,b)
    if a==head:o['n']={'pl':None,'u':1}  # lemminflect: số nhiều = chính nó -> nghi không đếm được (bước 3 xét lại)
    else:o['n']={'pl':a or b,'bqt':int(bool(a and a!=head+'s' and a!=head+'es' and a!=head[:-1]+'ies'))}
    if head in IRR and IRR[head]['k']=='n':o['n']['pl']=dict(IRR[head]['f']).get('số nhiều',[o['n']['pl']])[0];o['n']['bqt']=1
  if 'adjective' in ps and not rest:
    c,s=r_cmp(head);a=g1(head,'JJR');aa=g1(head,'JJS')
    irr=head in AIRR
    if irr:c,s=AIRR[head]
    o['a']={'hon':c,'nhat':s,'bqt':int(bool(irr))}
  if o:OUT[w0]=o
json.dump(OUT,open('bien.json','w'),ensure_ascii=False)
json.dump(LECH,open('lech.json','w'),ensure_ascii=False,indent=0)
import collections
print(len(OUT),'từ;',collections.Counter(k for v in OUT.values() for k in v),'; lệch',len(LECH),collections.Counter(x[1] for x in LECH))
print('V bqt',sum(v.get('v',{}).get('bqt',0) for v in OUT.values()),'N bqt',sum(v.get('n',{}).get('bqt',0) for v in OUT.values()),'A bqt',[w for w,v in OUT.items() if v.get('a',{}).get('bqt')])
# Sửa tay sau cùng (phiên chính 19/12/2026)
VI={t['w']:t.get('vi','') for t in W}
SP={'forgo':{'ing':'forgoing'},'hang':{'v2':'hung (treo cổ: hanged)','v3':'hung (treo cổ: hanged)'},'have':{'s':'has'},'be':{'s':'am / is / are','v2':'was / were'},'do':{'s':'does'},'go':{'s':'goes'}}
for k,v in SP.items():
  if k in OUT and 'v' in OUT[k]:OUT[k]['v'].update(v)
if 'lie' in OUT:OUT['lie']['v'].update({'v2':'lay (nằm) / lied (nói dối)','v3':'lain (nằm) / lied (nói dối)'})
for k,v in {'beef':{'pl':None,'u':1},'appendix':{'pl':'appendices / appendixes','bqt':1},'fish':{'pl':'fish (nhiều loài: fishes)','bqt':1}}.items():
  if k in OUT and 'n' in OUT[k]:OUT[k]['n']=v
json.dump(OUT,open('bien.json','w'),ensure_ascii=False)
print('lie:',VI.get('lie'),OUT.get('lie'))
