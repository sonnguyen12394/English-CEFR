"""Địa chỉ từ trên Bảng câu và từ (bản sau soát lượt 4, 19/12/2026). Chạy: python3 dia-chi-tu.py <thư mục Sổ luyện có tuvung.json, cach-dung.json> <mẫu.tsv> <seed>. Đầu ra dia-chi.json KHÔNG commit (chứa nội dung từ điển). Mỗi mẫu có thể thuộc NHIỀU lớp."""
import json,re,sys,collections,random
V=sys.argv[1];W=json.load(open(V+'/tuvung.json'))['W'];CD=json.load(open(V+'/cach-dung.json'))
PH={'noun':'④','adjective':'③','verb':'⑦','adverb':'⑨','pronoun':'②④','determiner':'②','number':'②','modal verb':'⑥',
    'preposition':'cổng','conjunction':'①','exclamation':'ngoài','phrase':'cụm','phrasal verb':'⑦'}
TAG={'(v)':'⑦','(n)':'④','(v,':'⑦','(n,':'④','(động từ':'⑦','(danh từ':'④','(tính từ':'③','(adj':'③','(adj)':'③','v:':'⑦','n:':'④','adj:':'③','adv:':'⑨'}
def phim(pos):
  out=[]
  for p in re.split(r'\s*/\s*',pos or ''):
    k=PH.get(re.sub(r'\s*\(.*\)','',p).strip())
    if k and k not in out:out.append(k)
  return out
PREP='for|to|in|on|with|of|about|at|from|by|into|onto|as|over|against|between|among|through|without|within|toward|towards|under|across|around|upon|throughout|despite|during|via|per|beyond|up|down|off|out|near|like|regarding|before|after|behind|above|below|along|past|since|until|except|beside|besides|inside|outside'
MOD={'will','would','can','could','shall','should','may','might','must'}
VERB={x['w'] for x in W if x['pos'].startswith('verb') or x['pos'].endswith('verb')}
DELEX={'make','take','do','have','give','meet','miss','reach','pay','catch','run','raise','set','place','draw','hold','break','keep','lose','gain','bear','come','go','get'}
COLL={'cast','exercise','play','lay','pose','strike','pay','come','get','keep','take','make','do','have','give','catch','bear','hold','run'}
NPOS={x['w'] for x in W if x['pos']=='noun'}
LINK={'be','look','feel','keep','seem','become','get','stay','remain','sound'}
def lop(lab,hw,pos):
  l=lab.lower();bare=re.sub(r'\b'+re.escape(hw.lower())+r'\w*\b',' ',l)  # bỏ chính từ gốc
  S=set()
  core=re.sub(r'\(.*?\)|^(n|v|adj|adv):\s*','',l).strip()
  cw=[x for x in re.findall(r"[a-z][a-z\-']*",core) if x not in ('a','an','the','some','my','your')]
  hwl=hw.lower()
  if '+' not in core and cw and all(x==hwl or x.startswith(hwl[:max(4,len(hwl)-2)]) or hwl.startswith(x[:max(4,len(x)-2)]) or x in('co-'+hwl,) or hwl in x for x in cw) and len(cw)<=2 and not any(x in ('/' ,) for x in cw):
    return {'nhãn rỗng'}
  if re.fullmatch(r"[\w\-' ]*\((n|v|adj|adv|không tân ngữ|số nhiều)[^)]*\)\s*",l) or len(re.findall(r'[a-z]+',re.sub(r'\(.*?\)','',l)))<=1 and '+' not in l:
    return {'nhãn rỗng'}
  if re.fullmatch(r'(preposition|conjunction)( / (preposition|conjunction|adverb))*',pos):
    if 'conjunction' in pos:return {'① nối'}
    return {'cổng '+hw.lower()}|({'nhà that'} if re.search(r'\bthat\b',l) else set())
  if re.search(r'(^|[;,]\s*)[\w ]*\+?\s*,\s*\+?\s*(mệnh đề|câu)',l) or 'conjunction' in pos or re.search(r'\b(either|neither|both|not only)\b.*\b(or|nor|and|but)\b',l):S.add('① nối')
  if re.search(r'\b(sb|sth|người|o)\s+(\+\s*)?\(?to\)?\s+(\+\s*)?v\b(?!-)',l) or re.search(r'^(ask|tell|invite|allow|require|encourage|advise|remind|expect|help) (the|a|an) \w+ to v\b',l):S.add('nhà sb to V')
  elif re.search(r'\bto\s+(\+\s*)?v\b(?!-ing)',bare) or re.search(r'\bto\s+v nguyên',l):S.add('nhà to V')
  if re.search(r'\b(that|whether|why|what|how|where|who|if)\b[^/;]*\+?\s*(mệnh đề|s \+ v)',bare) and '① nối' not in S:S.add('nhà that')
  elif re.search(r'\+\s*(mệnh đề|s \+ v)',l) and '① nối' not in S:S.add('nhà that')
  if hwl=='let':S.add('nhà V0')
  preps=set(re.findall(r'\b('+PREP+r')\b',bare))
  if 'to' in preps and re.search(r'\bto\s+(\+\s*)?v\b(?!-ing)',bare) and not re.search(r'\bto\s+(\+\s*)?(n|v-ing|sb|sth|người|nơi)\b',bare):preps.discard('to')
  if re.search(r'\(to\)\s*v\b',l):preps.discard('to')
  if re.search(r'\bto\s+'+re.escape(hwl)+r'\w*',l):
    preps.discard('to');S.discard('nhà to V')
  for p in preps:S.add('cổng '+p)
  for m in re.finditer(r'v-ing',bare):
    pre=bare[:m.start()]
    if not re.search(r'\b('+PREP+r')\s*\+?\s*((n|sb|sth)\s*/\s*)?$',pre):S.add('nhà Ving')
  if (pos=='modal verb' or re.search(r'\b(make|let|help|had better|would rather)\b',l)) and re.search(r'\bv\b(?!-)|v nguyên|v gốc|v0',l):S.add('nhà V0')
  if re.search(r'(?<!rather )\bthan\b|so sánh|-est\b|\bthe most\b|\bmore \+|\bless \+|\bever\b.*(so sánh|-est)',l):S.add('ô So sánh')
  if hw.lower() in MOD or re.search(r'\b(will|would) be \+|\bis / are being\b|\b(have|has|had)\b[^/]*\bv3\b|should have|could have|be going to',l):S.add('ô Thì')
  if hw.lower() in MOD and re.search(r'\+\s*(v|adj)\b|be \+',l):S.add('nhà V0')
  fw0=cw[0] if cw else ''
  if fw0 in COLL and fw0!=hwl and not re.search(r'\b(sb|sth)\b',core.split('+')[0]) and ('+' not in core or len(cw)>=3 and re.search(r'\b('+PREP+r')\s*\+',core)):S.add('cụm cố định')
  if not S:
    fw=(cw[0] if cw else '')
    if fw in LINK or (fw in VERB and fw not in DELEX and fw!=hwl) or (hwl in VERB and fw==hwl and len(cw)>=2 and cw[1] in ('sb','sth','oneself')) or re.search(r'\b(sb|sth)\b',core):
      S.add('thường')
  if not S:
    if '+' in l or re.search(r'\bbe\s+\w+',l):S.add('thường')
    elif len(cw)>=2:
      i=cw.index(hwl) if hwl in cw else -1
      if i>0 and cw[i-1] in NPOS and len(cw)==2:S.add('cụm cố định')
      elif len(cw)>=3 and i!=-1 and any(x in ('of','in','for','to','the','but','no') for x in cw):S.add('cụm cố định')
      else:S.add('thường')
    else:S.add('khác')
  return S
out=[];C=collections.Counter();LC=collections.Counter()
for w in W:
  ph=phim(w['pos']);mo=[]
  for m in (CD.get(w['w'],{}).get('m') or []):
    S=lop(m[0],w['w'],w['pos']);mo.append([sorted(S),m[0]])
    for t,k in TAG.items():
      if m[0].lower().startswith(t) or t in m[0].lower() and t.startswith('('):
        if k not in ph:ph.append(k)
    for s in S:LC[s.split(' ')[0] if s.startswith('cổng') else s]+=1
  ho=[[h[0],(phim(h[1]) or ['?'])[0]] for h in (w.get('ht') or []) if not (h[0].endswith('s') and h[0][:-1].startswith(w['w'][:-1]) and len(h[0])-len(w['w'])<=2)]
  out.append({'w':w['w'],'pos':w['pos'],'phim':ph,'moc':mo,'ho':ho})
  real=[s for s,_ in mo if s!=['nhãn rỗng']]
  C['du dia chi']+=bool(ph) and bool(real) and all('khác' not in s for s in real)
n=len(W);json.dump(out,open('dia-chi.json','w'),ensure_ascii=False)
print('đủ địa chỉ',C['du dia chi'],'/',n,f"{C['du dia chi']/n:.1%}");print(LC.most_common())
random.seed(int(sys.argv[3]) if len(sys.argv)>3 else 11);S=random.sample(out,len(out)//10)
with open(sys.argv[2],'w') as f:
  f.write('tu\tloai\tphim\tmoc (lớp | nhãn) — các mẫu ngăn bằng " ¦ "\tho tu\n')
  for w in S:f.write(f"{w['w']}\t{w['pos']}\t{' '.join(w['phim'])}\t{' ¦ '.join('+'.join(k)+' | '+l for k,l in w['moc'])}\t{' ; '.join(a+' '+b for a,b in w['ho'])}\n")
print('mẫu',len(S))
