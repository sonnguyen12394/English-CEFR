"""v4 xoắn ốc (19/12/2026): bài ngữ pháp quyết định LOẠI từ (ô), cấp từ quyết định GÓI trong bài.
Mỗi từ vào 1 bài có ô của nó (ô chính trước, rồi ô phụ), chia đều; bài dạy mẫu (to V, V-ing, giới từ đi kèm…) nhận đúng từ có mẫu.
Gói: 1 = Pre-A1–A1, 2 = A2, 3 = B1, 4 = B2, 5 = C1+. Lần 1 học gói hợp trình độ, các lần sau quay lại bài mở gói cao hơn."""
import json,re,collections,sys
S='/tmp/claude-0/-home-user-English-CEFR/73530c6e-eab3-54c8-8d82-a9d83ae6aa9a/scratchpad/'
W=json.load(open(S+'so-luyen/v2/tuvung.json'))['W'];DC={x['w']:x for x in json.load(open(S+'dia-chi/dia-chi.json'))}
CD=json.load(open(S+'so-luyen/v2/cach-dung.json'))
PH={int(k):v for k,v in json.load(open(S+'bct-app/ph.json')).items()}
PHS={1:[3,6],2:[3,6],3:[3,5,6],4:[3,6,7],5:[1,3],6:[1,3],7:[1,3],8:[6,7,9],9:[6,7],10:[1,3],11:[5,6,9],12:[9,5,6],13:[9,6,3],14:[2,3,7],15:[7,4,3],16:[5,6],17:[5,6],18:[5,6],19:[5,6],20:[8,6],21:[8,2],22:[2,8],23:[2,8],24:[1,3],25:[1,3],26:[5,6],27:[6,7],28:[6,7],29:[0],30:[0],31:[3,7],32:[3],33:[5,6],34:[5,6],35:[5,6],36:[2],37:[5,6],38:[0,5],39:[3,4],40:[4,3],41:[0],42:[0],43:[0],44:[0],45:[6,7],46:[6,7],47:[5,6],48:[5,6,7],49:[0,5],50:[2,0],51:[2,9],52:[4],53:[4],54:[0],55:[1,3],56:[6,7],57:[5,6],58:[3,6],59:[8],60:[3,2],61:[0,8],62:[3,9],63:[5,6],64:[9,0],65:[9,8,5],66:[9],67:[10],68:[10],69:[10]}
TANG={};lo=[(1,3),(4,10),(11,17),(18,23),(24,32),(33,46),(47,61),(62,69)]
for t,(a,b) in enumerate(lo,1):
  for n in range(a,b+1):TANG[n]=t
POSP={'noun':3,'verb':6,'adjective':2,'adverb':8,'determiner':1,'number':1,'pronoun':3,'modal verb':5,'preposition':7,'conjunction':0,'phrasal verb':6,'phrase':7,'exclamation':9}
def tr(w):
  lv=w['lv'];b=int(w['b'])
  if lv=='TOEIC' or lv not in('A1','A2','A2+','B1','B1+','B2','B2+','C1','C2'):
    return (1,3) if b<=2 else (4,5) if b<=4 else (6,6) if b==5 else (7,7) if b==6 else (8,8)
  return {'A1':(1,3),'A2':(4,5),'A2+':(4,5),'B1':(6,6),'B1+':(6,6),'B2':(7,7),'B2+':(7,7),'C1':(8,8),'C2':(8,8)}[lv]
DEG={'very','extremely','highly','quite','fairly','rather','really','too','so','pretty','slightly','completely','totally','fully','almost','nearly','particularly','especially','relatively','increasingly'}
def pat(w):
  d=DC.get(w['w'],{});cl=set(c for k,_ in d.get('moc',[]) for c in k);labs=' '.join(m[0] for m in (CD.get(w['w'],{}).get('m') or [])).lower()
  return cl,labs
def diem(n,w,ph,cl,labs):
  s=0
  if PH[n]==ph:s+=2
  elif ph in PHS[n]:s+=1
  else:return 0
  word=w['w'].lower();v=ph==6
  obj=bool(re.search(r'\+ ?n\b|\bsb\b|\bsth\b|\+ người|\+ cái',labs))
  if n==2 and v and not obj:s+=3
  if n==9 and v and obj:s+=3
  if n==27 and ({'nhà to V','nhà sb to V'}&cl):s+=4
  if n==28 and 'nhà Ving' in cl:s+=4
  if n==56 and word in('have','get','make','let','help'):s+=5
  if n==46 and 'cụm cố định' in cl:s+=2
  if n==45 and any(c.startswith('cổng') for c in cl):s+=1
  if n==62 and 'nhà that' in cl:s+=3
  if n==36 and ph==2 and re.search(r'(ed|ing)$',word):s+=3
  if n==32 and ph==3 and re.search(r'(er|or|ee|ist|ant|ent|ment|tion|sion|ance|ence|ity|ness)$',word):s+=1
  if n in(22,23) and 'ô So sánh' in cl:s+=3
  if n==21 and word in DEG:s+=4
  if n==20 and ph==8 and word.endswith('ly'):s+=1
  if n==15 and ph==7:s+=3
  if n in(67,68):s=max(s,1)
  return s

def mau(n,w,ph,cl,labs):
  """Từ khớp đúng mẫu của bài (bước A)."""
  word=w['w'].lower()
  if n==27:return ph==6 and bool({'nhà to V','nhà sb to V'}&cl)
  if n==28:return ph==6 and 'nhà Ving' in cl
  if n==56:return word in('have','get','make','let','help')
  if n==22:return 'ô So sánh' in cl
  if n==21:return word in DEG
  if n==36:return ph==2 and bool(re.search(r'(ed|ing)$',word))
  if n==15:return ph==7
  if n==26 or n==16:return ph==5
  if n==62:return 'nhà that' in cl and ph in(6,2)
  if n==46:return 'cụm cố định' in cl and ph==3
  if n==45:return ph in(2,6) and any(c.startswith('cổng') for c in cl) and not obj0(labs)
  return False
def obj0(labs):return False
def obj(labs):return bool(re.search(r'\+ ?n\b|\bsb\b|\bsth\b|\+ người|\+ cái',labs))

# ===== v4 xoắn ốc
NEN=json.load(open(S+'bo-sung/nen.json'))['W']
for x in NEN:x.setdefault('b',1);x.setdefault('f',0)
TV={x['w'] for x in W};ALL=W+[x for x in NEN if x['w'] not in TV]
CH={x['w'].lower() for x in json.load(open(S+'bo-sung/chuc.json'))['W']}
ALL=[x for x in ALL if x['w'].lower() not in CH]
def goi(w):
  lv=w.get('lv','')
  if lv in('Pre-A1','A1'):return 1
  if lv in('A2','A2+'):return 2
  if lv in('B1','B1+'):return 3
  if lv in('B2','B2+'):return 4
  if lv in('C1','C2'):return 5
  b=int(w['b']);return 1 if b<=1 else 2 if b<=3 else 3 if b<=5 else 4 if b<=6 else 5
BI=json.load(open(S+'bo-sung/bien-gop.json'));TI={x['w'] for x in json.load(open(S+'bo-sung/tinh.json'))['W']}
CAPM=150
# ===== lượt 2 (19/12/2026, sau soát: 5/12 bài trượt — 6, 15, 22, 27, 45). Quy tắc lọc:
SO=set('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million billion first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth twentieth thirtieth fortieth fiftieth hundredth thousandth millionth'.split())
MAU=set('red blue green yellow black white grey gray brown pink purple orange'.split())
TOV=set('want need plan agree decide hope offer refuse manage fail afford tend promise learn try expect seem choose ask tell allow encourage remind invite wish arrange attempt intend prepare would like forget remember'.split())
WH=('how ','what ','where ','when ','who ','why ','which ')
TV2={x['w'] for x in ALL}
def bien_the(ww):
  """Cách viết Anh-Anh khi đã có bản Anh-Mỹ (TOEIC dùng Anh-Mỹ)."""
  if ww in('grey','towards','jewellery','cancelation','fulfil'):return True
  for a,b in(('ise','ize'),('yse','yze'),('our','or'),('ising','izing'),('ised','ized'),('isation','ization'),('tre','ter'),('ogue','og')):
    if ww.endswith(a) and ww[:-len(a)]+b in TV2:return True
  return False
FORM={}
for k,x in BI.items():
  if ' ' in k:continue
  v=x.get('v') or {}
  for key in('v2','v3'):
    for f2 in str(v.get(key) or '').replace('/',' ').split():
      if f2!=k and f2.isalpha():FORM.setdefault(f2,('v',k))
  p=(x.get('n') or {}).get('pl')
  if p and p!=k and str(p).isalpha():FORM.setdefault(p,('n',k))
def so_sanh(ww,x):
  a=x.get('a') or {}
  if a.get('so')!='Y' or ww in MAU:return False
  if re.search(r'(able|ible|al|ary|ory|ior|ic)$',ww) or re.match(r'(un|non|in|im)',ww) and ww[2:] in TV2:return False
  return True
PD={x['w'].lower():x['pos'] for x in ALL}
PREP=set('in on at out of by for with under from because'.split())
NOT27=set('unite collaborate utilize equip honor stimulate qualify'.split())   # to V chỉ mục đích, không phải mẫu V + to V
DAP=set(["thank you","see you","me too","you're welcome","no problem","thanks","goodbye","good morning","good night","hello","hi","bye","sorry","please"])
CODINH={'would like':(16,'m'),'be called':(37,'m'),'look like':(46,'m'),'paid leave':(60,'m'),'board of directors':(46,'m'),'check in':(46,'m'),
  'spite':(46,'m'),'behalf':(46,'m'),'meantime':(46,'m'),'accord':(46,'m'),'several':(25,'n'),'designate':(9,'n'),'environmentally friendly':(60,'m'),'out of order':(46,'m'),'all right':(1,'g')}
NOT8=set('occur coincide wane dissatisfy stun inherit resurface frustrate'.split())   # không ra lệnh được
TU_GHEP=lambda ww,pos:(' ' in ww or '-' in ww) and pos.startswith('noun')
LG=collections.Counter()
def capg(n,g,cap=40):
  """Bài mẫu lớn (24, 45): tối đa 40 từ mỗi gói, từ hay gặp vào trước; phần dư học ở bài cùng loại từ."""
  if LG[(n,g)]>=cap:return False
  LG[(n,g)]+=1;return True
def uu_tien(w,ph,g,pos):
  """Bài bắt buộc (ưu tiên trước mọi bài khác), trả (bài, kiểu) hoặc None."""
  ww=w['w'].lower();x=BI.get(w['w'],{});ML=[m[0].lower() for m in (CD.get(w['w'],{}).get('m') or [])];lab=' '.join(ML);lab1=ML[0] if ML else ''   # lượt 3: bài 45 chỉ xét cách dùng CHÍNH (đầu tiên)
  if ww in SO:return (6 if re.search(r'(st|nd|rd|th)$',ww) else 5),'m'   # lượt 3: số thứ tự đi với the → bài 6
  if ww in FORM and ' ' not in ww and (pos.startswith('verb') or FORM[ww][0]=='n'):   # lượt 3: chỉ khi từ điển ghi là động từ; tính từ -ed theo loại của nó
    t,_=FORM[ww];return (18 if t=='v' else 5),'n'
  if ww in CODINH:return CODINH[ww]   # lượt 4: chỗ cố định cho từ / cụm bị soát ra sai bài
  if ww in DAP:return 1,'g'             # câu đáp xã giao: học từ tầng 1, cùng S + V
  if pos.startswith('pronoun'):return 31,'n'
  if pos.startswith('adjective') and (' ' in ww or '-' in ww):return 60,'m'   # tính từ ghép
  if TU_GHEP(ww,pos):return 60,'m'
  if pos=='phrase':
    if ww.startswith(WH):return 12,'m'
    if len(ww.split())==2 and all(t in TV2 for t in ww.split()) and not re.match(r'(go|get|take|make|have|do|be|come|look) ',ww) and re.search(r'(ion|er|or|ment|ce|ty|ness|ure|ist|ck|sk|ce|rd|ne|se|ge|st|ge|nt)$',ww):return 60,'m'
    t0=ww.split()[0];p0=(PD.get(t0) or '').split(' ')[0]
    if t0 in PREP:return 46,'n'
    tk=ww.split();pl=(PD.get(tk[-1]) or '').split(' ')[0]
    if tk[-1] in('me','you','it','in','on','up','out','off','down'):return 8,'g'   # excuse me, log in: câu nói / cụm động từ
    if ((p0 in('noun','adjective','number','adjective /') or 'noun' in (PD.get(t0) or '') or 'adjective' in (PD.get(t0) or '')) or tk[0].endswith(('ing','ed'))) and 'noun' in (PD.get(tk[-1]) or 'noun') and len(tk)>=2:return 60,'m'
    if len(tk)==3 and tk[1]=='of' and 'noun' in (PD.get(tk[0]) or ''):return 60,'m'
    return 8,'g'
  if ph==6 and (x.get('v') or {}).get('bqt') and g<=2:return 18,'m'
  if ph==6 and ww not in NOT27 and (ww in TOV or re.search(r'\b'+re.escape(ww)+r' (\+ )?((sb|sth|n|người) )?to v\b',lab)):return 27,'m'
  if ph in(2,6) and re.match(r'(be )?'+re.escape(ww)+r' (on|in|for|with|about|of|from|at|into|to(?! v\b| \+ ?v))\b(?! \+ ?sb)',lab1) and g>=2 and capg(45,g):return 45,'m'
  if ph==3 and (x.get('n') or {}).get('d')=='P':return 5,'m'   # lượt 3: chỉ có số nhiều (jeans, goods) → bài 5
  if ph==3 and (x.get('n') or {}).get('d')=='U' and capg(24,g):return 24,'m'
  return None
def mau4(n,w,ph,cl,labs,g):
  x=BI.get(w['w'],{});ww=w['w']
  if n==35:return ph==6 and x.get('v',{}).get('bqt') and g>=3
  if n==17:return ww in TI
  if n==22:return ph==2 and so_sanh(ww.lower(),x) and not str(x['a'].get('hon','')).startswith('more') and g<=3
  if n in(18,24,27,45,15):return False   # 18/24/27/45 xếp ở uu_tien; 15 chỉ nhận giới từ (đã ở chuc)
  return mau(n,w,ph,cl,labs)
load=collections.Counter();out={};KIND={};G={};BO=[]
CONT=[n for n in range(1,70) if PH[n] not in(0,9,10)]
for w in sorted(ALL,key=lambda w:(goi(w),int(w['b']),-int(w['f']))):
  if bien_the(w['w'].lower()):BO.append(w['w']);continue
  pos=w['pos'].split(' / ')[0].split(' (')[0].strip();ph=POSP.get(pos,3);cl,labs=pat(w);g=goi(w);G[w['w']]=g
  u=uu_tien(w,ph,g,w['pos'])
  if u:best,KIND[w['w']]=u
  else:
    A=[n for n in range(1,70) if mau4(n,w,ph,cl,labs,g) and not (n in(36,45,46) and g<=2) and load[n]<CAPM]
    if A:best=min(A,key=lambda n:load[n]);KIND[w['w']]='m'
    else:
      x=BI.get(w['w'],{})
      C=[n for n in CONT if PH[n]==ph]+[n for n in CONT if ph in PHS[n] and PH[n]!=ph]
      C=[n for n in C if n not in(15,18,24,27,45,5,60)]
      if w['w'].lower() in NOT8:C=[n for n in C if n!=8]           # bài mẫu chỉ nhận từ đúng mẫu
      if ph==2 and not so_sanh(w['w'].lower(),x):C=[n for n in C if n not in(22,23)]
      if ph==3 and (x.get('n') or {}).get('d') in('U','P'):C=[n for n in C if n!=6]
      if ph==6 and g<=2:C=[n for n in C if not (n in(2,9)) or (n==9)==obj(labs)] or C
      if not C:C=[n for n in range(1,70) if ph in PHS[n]] or CONT
      best=min(C,key=lambda n:(load[n]-(15 if PH[n]==ph else 0),n));KIND[w['w']]='n'
  load[best]+=1;out.setdefault(best,[]).append(w['w'])
# Động từ bất quy tắc gói 1–2 hiện thêm ở bài 33 (V3) để ôn: kiểu 'o'
for x in list(out.get(18,[])):
  if KIND.get(x)=='m':out.setdefault(33,[]).append(x)
json.dump({n:[[x,('o' if n==33 and n!=18 and x in out.get(18,[]) else KIND[x]),G[x]] for x in L] for n,L in out.items()},open('tu-bai4.json','w'),ensure_ascii=False)
P={x['w']:POSP.get(x['pos'].split(' / ')[0].split(' (')[0].strip(),3) for x in ALL}
N=sum(len(L) for L in out.values());ok=sum(P[x] in PHS[n] or KIND[x] in('m','g') for n,L in out.items() for x in L)
print('từ',N,'| đúng ô bài hoặc mẫu',round(ok*100/N,1),'%')
v=sorted(load.values());print('bài có từ',len(out),'| ít nhất',v[:3],'| nhiều nhất',v[-5:],'| trung vị',v[len(v)//2])
print('không có từ (bài cấu trúc cả câu / nối):',sorted(set(range(1,70))-set(out)))
print('bỏ (cách viết Anh-Anh):',len(BO),BO[:12])
for n in (5,6,8,12,15,18,22,24,27,31,33,45,60):
  c=collections.Counter(G[x] for x in out.get(n,[]));print(f'bài {n}:',len(out.get(n,[])),'từ, gói',dict(sorted(c.items())),out.get(n,[])[:8])
