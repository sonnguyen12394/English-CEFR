# Bàn câu: sinh câu hỏi 5 núm từ từ điển có sẵn (không soạn câu mới).
# N9 chọn công thức · N1 chọn mảnh công thức · N2 dạng từ · N5 xếp câu (có bẫy) · N6 nghe rồi xếp
import json, re, random, sys, collections
V = sys.argv[1]; OUT = sys.argv[2]
random.seed(7)
W = json.load(open(V + '/tuvung.json')); W = W['W'] if isinstance(W, dict) else W
CD = json.load(open(V + '/cach-dung.json'))
NP = json.load(open(V + '/ngu-phap.json')); LT = json.load(open(V + '/lotrinh.json'))
FN = 'to for of in on at with from about as by into than that over under through without within during'.split()
CONF = {'to': ['for', 'with', 'at', 'of'], 'for': ['to', 'of', 'with', 'about'], 'of': ['for', 'about', 'to', 'from'],
        'in': ['on', 'at', 'with', 'into'], 'on': ['in', 'at', 'about', 'for'], 'at': ['in', 'on', 'to', 'for'],
        'with': ['to', 'for', 'by', 'about'], 'from': ['of', 'by', 'with', 'to'], 'about': ['of', 'on', 'for', 'with'],
        'as': ['like', 'for', 'to', 'by'], 'by': ['with', 'from', 'at', 'in'], 'into': ['in', 'to', 'onto', 'on'],
        'than': ['then', 'that', 'as', 'to'], 'that': ['what', 'which', 'who', 'if'], 'over': ['above', 'on', 'across', 'for'],
        'under': ['below', 'in', 'on', 'over'], 'through': ['across', 'by', 'via', 'over'], 'without': ['with', 'except', 'not', 'unless'],
        'within': ['in', 'inside', 'during', 'by'], 'during': ['while', 'for', 'within', 'in']}
tok = lambda s: re.findall(r"[A-Za-z][A-Za-z'\-]*", s)

def forms(w):
    w = w.lower(); f = {w, w + 's', w + 'es', w + 'ed', w + 'd', w + 'ing', w + 'er', w + 'est'}
    if w.endswith('e'): f |= {w[:-1] + 'ing', w[:-1] + 'ed'}
    if w.endswith('y'): f |= {w[:-1] + 'ies', w[:-1] + 'ied'}
    if len(w) > 2 and w[-1] not in 'aeiouwy': f |= {w + w[-1] + 'ed', w + w[-1] + 'ing'}
    return f

def find(w, toks):
    F = forms(w) if ' ' not in w else set()
    for i, t in enumerate(toks):
        if t.lower() in F: return i
    return -1

def chunks(s, n=9):
    # giữ ranh giới chẩn đoán: không gộp mạo từ + danh từ khi câu ngắn; gộp cặp ngắn nhất nếu > n mảnh
    end = re.search(r'[.!?]+$', s.strip()); e = end.group(0) if end else ''
    t = s.strip()[:len(s.strip()) - len(e)].split()
    while len(t) > n:
        b = min(range(len(t) - 1), key=lambda j: len(t[j]) + len(t[j + 1])); t[b:b + 2] = [t[b] + ' ' + t[b + 1]]
    return t, e

Q = []; KU = {}
def add(ku, kind, q):
    q.update(ku=ku, kind=kind); Q.append(q); KU.setdefault(ku, collections.Counter())[kind] += 1

stat = collections.Counter()
for x in W:
    w = x['w']; c = CD.get(w) or {}; M = c.get('m') or [] if isinstance(c, dict) else []
    # --- từ: nghĩa (có sẵn ở Nắm từ điển), N2 dạng từ trên câu ví dụ, N6 nghe câu ví dụ
    ku = 'tv:' + w
    add(ku, 'nghia', {'w': w})
    fam = [h for h in (x.get('ht') or []) if h and h[0] and h[0].lower() != w.lower() and ' ' not in h[0]]
    for s in [x.get('ex')] + [m[1] for m in M]:
        if not s: continue
        t = tok(s); i = find(w, t)
        if i < 0 or not fam: continue
        diff = [h for h in fam if h[1] != x.get('pos')] or fam
        op = [t[i]] + [h[0] for h in diff[:3]]
        if len(set(o.lower() for o in op)) < 3: continue
        same = [h[0] for h in fam if h[1] == x.get('pos')]
        add(ku, 'N2', {'s': s, 'gap': t[i], 'o': op, 'a': t[i], 'nghi': same[:1]}); break
    if x.get('ex'):
        tt, e = chunks(x['ex']); add(ku, 'N6', {'s': x['ex'], 'm': tt})
    # --- cách dùng: mỗi công thức là một mục
    labs = [m[0] for m in M]
    for k, m in enumerate(M):
        lab, s, vi = m; ku = f'cd:{w}:{k}'; t = tok(s); low = [y.lower() for y in t]
        if len(M) >= 2:
            add(ku, 'N9', {'s': s, 'o': labs[:4] if k < 4 else [lab] + labs[:3], 'a': lab})
        P = [y for y in re.findall(r"[a-z']+", lab.lower()) if y in FN]
        i0 = find(w, t); done = False
        for p in P:
            js = [j for j, y in enumerate(low) if y == p and j > i0] or [j for j, y in enumerate(low) if y == p]
            if not js: continue
            j = js[0]
            own = [y for l2 in labs if l2 != lab for y in re.findall(r"[a-z']+", l2.lower()) if y in FN and y != p]
            op = [p]; [op.append(y) for y in own + CONF.get(p, []) if y not in op and len(op) < 4]
            add(ku, 'N1', {'s': s, 'j': j, 'o': op, 'a': p, 'bay_cua_tu': [y for y in op[1:] if y in own]}); done = True; break
        stat['cd'] += 1; stat['cd_N1'] += done
        tt, e = chunks(s); bay = (Q[-1]['o'][1] if done else None)
        add(ku, 'N5', {'s': s, 'vi': vi, 'm': tt, 'bay': bay}); add(ku, 'N6', {'s': s, 'm': tt, 'bay': bay})

for src in (LT['L'], NP['L']):
    for l in src:
        ku = 'np:' + l['id']
        for it in l['items']:
            add(ku, 'N1g', {'s': it['s'], 'o': [o[0] for o in it['o']], 'a': it['a']})
            full = it['s'].replace('___', it['a']); tt, e = chunks(full)
            add(ku, 'N5g', {'s': full, 'vi': it.get('vi', ''), 'm': tt, 'bay': next((o[0] for o in it['o'] if o[0] != it['a']), None)})

json.dump({'Q': Q}, open(OUT, 'w'), ensure_ascii=False)
# --- thống kê phủ
by = collections.Counter(k.split(':')[0] for k in KU)
kinds = collections.Counter(q['kind'] for q in Q)
noprod = [k for k, c in KU.items() if not (c['N5'] or c['N6'] or c['N5g'])]
ladder = collections.Counter(tuple(sorted(c)) for k, c in KU.items() if k.startswith('cd:'))
print('mục:', dict(by)); print('câu hỏi theo núm:', dict(kinds))
print('cách dùng che được N1:', stat['cd_N1'], '/', stat['cd'])
print('mục không có núm dựng câu:', len(noprod), noprod[:5])
print('thang núm của cách dùng:', ladder.most_common(6))
tvN2 = sum(1 for k, c in KU.items() if k.startswith('tv:') and c['N2']); print('từ có N2:', tvN2)
