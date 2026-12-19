"""Xếp mỗi từ trong từ điển vào 1 bài ngữ pháp (69 bài, 8 tầng). Máy chấm điểm: cấp từ -> tầng, loại từ -> ô, cách dùng -> bài."""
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
KIND={};load=collections.Counter();out={};why=collections.Counter()
CAP={1:65,2:15,3:39,4:28,5:50,6:99,7:92,8:151}  # = số từ của tầng / số bài trong tầng
for w in sorted(W,key=lambda w:(int(w['b']),-int(w['f']))):
  ph=POSP.get(w['pos'].split(' / ')[0].strip(),3);cl,labs=pat(w);a,b=tr(w);best=None
  # bước A: mẫu, bài ở tầng a-1 .. b+2
  A=[n for n in range(1,70) if a-1<=TANG[n]<=b+2 and not (n in(36,45,46) and TANG[n]<a) and mau(n,w,ph,cl,labs)]
  if A:best=min(A,key=lambda n:(abs(TANG[n]-a),load[n]));why['mẫu']+=1;KIND[w['w']]='m'
  else:
    # bước B: tầng trong khoảng có ô của từ; nhiều tầng thì từ hay gặp vào tầng sớm
    for k in (0,1,2,3,7):
      Ts=[t for t in range(max(1,a-k),min(8,b+k)+1) if any(TANG[n]==t and ph in PHS[n] for n in range(1,70))]
      if Ts:break
    if Ts:
      t=Ts[0] if int(w['b'])<=1 or len(Ts)==1 else Ts[min(len(Ts)-1,(int(w['b'])-1)//2+ (0 if len(Ts)>2 else 0))]
      C=[n for n in range(1,70) if TANG[n]==t and ph in PHS[n]]
      if ph==6 and t<=2:C=[n for n in C if (n==9)==obj(labs)] or C
      cap=CAP[t];C2=[n for n in C if load[n]<cap] or [n for n in range(1,70) if TANG[n]==t and load[n]<cap] or C
      best=min(C2,key=lambda n:(load[n],n));why['nền']+=1;KIND[w['w']]='n'
    else:
      t=min(8,max(1,a));C=[n for n in range(1,70) if TANG[n]==t];best=min(C,key=lambda n:(load[n],n));why['không ô']+=1
  load[best]+=1;out.setdefault(best,[]).append(w['w'])
json.dump({n:[[x,KIND.get(x,'n')] for x in L] for n,L in out.items()},open('tu-bai.json','w'),ensure_ascii=False)
TT=collections.Counter();[TT.update({TANG[n]:len(L)}) for n,L in out.items()];print('tầng',sorted(TT.items()))
print(why,len(out),'/69 bài có từ');print(sorted(load.items()))
