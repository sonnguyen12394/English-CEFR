# Áp kết quả soát lượt (ket-NN.json của thợ soat-lai) vào tuvung.json, ghi tệp sửa dạng ap2 để lưu repo,
# và xuất danh sách tích dấu cho soat.cjs ghi.
#   python3 ap-ket.py <v2> <thư mục lô> <tệp sửa ra.json> [bo.json]
# bo.json = {"w|cho": "lý do bỏ"} các đề xuất phiên chính không nhận.
import json, sys, glob, os, re
V, L, RA = sys.argv[1:4]
BO = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else {}
T = json.load(open(V + '/tuvung.json')); M = {x['w']: x for x in T['W']}
sua = {}; bo = []; loi = []
MOI = {m['w'] for m in json.load(open(L + '/moi.json'))} if os.path.exists(L + '/moi.json') else set()
bat = set()
def loai(x): return [l['p'] for l in x['lt']] if x.get('lt') else [x['pos']]
for f in sorted(glob.glob(L + '/ket-*.json')):
    for e in json.load(open(f))['loi']:
        w, cho = e['w'], e.get('cho', '')
        key = w + '|' + cho
        if w in MOI and not f.endswith('-moi.json'): bat.add(w); continue
        if key in BO or w + '|*' in BO: bo.append(key); continue
        x = M.get(w)
        if not x: loi.append('không thấy ' + w); continue
        s = e.get('sua') or {}
        try:
            if e['kieu'] == 'thieu-loai':
                t = e['them']; p = t['p']
                if p in loai(x): loi.append(f'{w}: đã có loại {p}'); continue
                if not x.get('lt'):
                    x['lt'] = [{'p': x['pos'], 'vi': x['vi'], 'ex': x.get('ex', ''), 'exVi': x.get('exVi', '')}]
                x['lt'].append({'p': p, 'vi': t['vi'], 'ex': t['ex'], 'exVi': t['exVi']})
                x['pos'] = x['pos'] + ' / ' + p; x['vi'] = x['vi'] + '; ' + t['vi']
                if x.get('ng'):
                    x['ng'].append({'p': p, 'nh': re.split(r'[,;(]', t['vi'])[0].strip().upper() or p.upper(), 'vi': t['vi'], 'ex': t['ex'], 'exVi': t['exVi']})
            elif cho in ('pos', 'vi'):
                # áp mọi trường thợ ghi (lượt 2: index chỉ được áp vi, sót exVi)
                for k in ('pos', 'vi', 'ex', 'exVi'):
                    if k in s: x[k] = s[k]
                if x.get('tv') and len(loai(x)) == 1: x.pop('tv')
            elif cho == 'ex':
                for k in ('vi', 'ex', 'exVi'):
                    if k in s: x[k] = s[k]
            elif cho.startswith('lt:'):
                p = cho[3:]; it = next(l for l in x['lt'] if l['p'] == p)
                old = it['ex']
                for k in ('vi', 'ex', 'exVi'):
                    if k in s: it[k] = s[k]
            elif cho.startswith('ng:'):
                n = x['ng'][int(cho[3:])]
                for k in ('vi', 'ex', 'exVi'):
                    if k in s: n[k] = s[k]
            else: loi.append(f'{w}: cho lạ {cho}'); continue
        except Exception as ex: loi.append(f'{w} {cho}: {ex!r}'); continue
        sua[w] = {k: x.get(k) for k in ('w', 'pos', 'vi', 'ex', 'exVi', 'lt', 'ng')}
json.dump(T, open(V + '/tuvung.json', 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(list(sua.values()), open(RA, 'w'), ensure_ascii=False, indent=0)
# Danh sách tích: mọi từ trong các lô đã có kết quả (từ đã sửa: tích đủ 3 việc)
tich = []
for f in sorted(glob.glob(L + '/ket-*.json')):
    fl = f.replace('ket-', 'lo-')
    if not os.path.exists(fl): continue
    lo = json.load(open(fl))
    for o in lo:
        if o['w'] in MOI and not f.endswith('-moi.json'): continue
        c = o['can'] + ('von' if o['w'] in sua else '')
        tich.append({'w': o['w'], 'v': 'v' in c or None, 'o': 1 if 'o' in c else 0, 'n': 1 if 'n' in c else 0})
for t in tich:
    if t['v']: t['v'] = True
    else: t.pop('v')
json.dump(tich, open(L + '/tich.json', 'w'), ensure_ascii=False)
print('mồi bị bắt', len(bat), '/', len(MOI)); print('sửa', len(sua), 'từ · bỏ', len(bo), '· lỗi áp', len(loi), '· tích', len(tich)); [print(' ', l) for l in loi]
