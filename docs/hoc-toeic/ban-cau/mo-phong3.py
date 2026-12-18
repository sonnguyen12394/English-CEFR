# Người học máy học hết từ điển bằng Bàn câu + lịch ôn của Nắm từ điển. Mô hình trí nhớ là GIẢ ĐỊNH (đồ chơi),
# dùng để soát LỊCH và TẢI (có học hết không, nghẽn ở đâu), không phải bằng chứng trí nhớ người thật.
import json, math, random, heapq, collections, sys
Q = json.load(open(sys.argv[1]))['Q']
W = json.load(open(sys.argv[2])); W = W['W'] if isinstance(W, dict) else W
G = [1, 7, 14, 30, 60, 120, 240]; NAM = 4
SEC = {'nghia': 6, 'N9': 9, 'N1': 8, 'N2': 9, 'N5': 25, 'N6': 30, 'N1g': 18, 'N5g': 30}
NHAN = {'nghia', 'N9', 'N1', 'N2', 'N1g'}
PK = {1: .9, 2: .8, 3: .65, 4: .5, 5: .35, 6: .25, 7: .15, 8: .1}
band = {x['w']: x.get('b', 5) for x in W}; order = [x['w'] for x in sorted(W, key=lambda x: (x.get('b', 9)))]
kinds = collections.defaultdict(set); bay = {}
for q in Q:
    kinds[q['ku']].add(q['kind'])
    if q['kind'] == 'N1': bay[q['ku']] = 1
def ladder(k):
    c = kinds[k]
    if k.startswith('tv:'): L = ['nghia'] + (['N2'] if 'N2' in c else []) + ['N6']
    elif k.startswith('cd:'): L = [x for x in ['N9', 'N1', 'N5', 'N6'] if x in c]
    else: L = ['N1g', 'N5g', 'N1g', 'N1g']
    return L
LAD = {k: ladder(k) for k in kinds}
import os
if os.environ.get('GOP'):
    # thiết kế 2: cách dùng gộp vào từ (mỗi lần ôn xoay công thức), núm khó làm chốt ở bậc 2-3, duy trì bằng núm nhanh
    kinds = {k: v for k, v in kinds.items() if not k.startswith('cd:')}
    bay = {('tv:' + k.split(':')[1]): 1 for k in bay}
    for k in kinds:
        LAD[k] = ['nghia', 'N1', 'N5', 'N6', 'N1'] if k.startswith('tv:') else ['N1g', 'N5g', 'N1g', 'N1g', 'N1g']

def run(M=40, new_tv=25, pha='A', ngay=900, seed=1, yeu=True, log=False, tri='khat', lich='co_dinh'):
    rnd = random.Random(seed)
    st = {}  # k -> [S, last, r, due, lapses, known]
    cds = collections.defaultdict(list)
    for k in kinds:
        if k.startswith('cd:'): cds[k.split(':')[1]].append(k)
    nps = sorted(k for k in kinds if k.startswith('np:'))
    newq = []
    for w in order:
        newq.append('tv:' + w)
        for k in cds[w]:
            if pha == 'A' or k in bay: newq.append(k)
    if pha == 'B':
        for w in order: newq += [k for k in cds[w] if k not in bay]
    ni = 0; npi = 0; due = []; out = collections.Counter(); hist = []; err = collections.Counter(); seen = collections.Counter()
    def p_ok(k, lever, d):
        S, last, r = st[k][:3]; R = math.exp(-(d - last) / S)
        if yeu and k in bay and lever in ('N1', 'N5', 'N6'): R *= .75
        if yeu and lever == 'N2': R *= .8
        if lever in NHAN: return R + (1 - R) * .25, R
        return R * (.92 if lever != 'N6' else .87), R
    def ask(k, d, lever):
        p, R = p_ok(k, lever, d); ok = rnd.random() < p; S = st[k][0]
        cat = 'gioi_tu' if (k in bay and lever in ('N1', 'N5', 'N6')) else ('dang_tu' if lever == 'N2' else 'khac')
        seen[cat] += 1
        if ok:
            g = (1 + 1.5 * (1 - R) + .3) if tri == 'khat' else (1 + 3.0 * (1 - R) + .8)
            if lever not in NHAN: g *= 1.2
            st[k][0] = S * g; st[k][2] += 1; st[k].append(None) if len(st[k])<7 else None; st[k][6]=(st[k][6] or 2.5)*2.5
        else:
            err[cat] += 1; st[k][0] = max(.7, S * .35) if tri=='khat' else max(1.5, S*.5); st[k][4] += 1
            if len(st[k])<7: st[k].append(None)
            st[k][6]=max(1,(st[k][6] or 2.5)*.4)
            st[k][2] = 0 if lich in ('co_dinh','thich_ung') else max(0, st[k][2]-2)
        st[k][1] = d; r = st[k][2]
        if lich=='thich_ung': st[k][3] = d + (max(1, round(st[k][6])) if r else 1)
        else: st[k][3] = d + (G[min(r, 6) - 1] if r else 1)
        return ok, SEC[lever] * (2 if not ok else 1)
    first_all = None; first_nam = None
    for d in range(ngay):
        t = M * 60; n_on = 0
        while due and due[0][0] <= d and t > 0:
            _, k = heapq.heappop(due)
            if st[k][3] > d: continue
            L = LAD[k]; lever = L[min(st[k][2], len(L) - 1)]
            ok, c = ask(k, d, lever); t -= c; n_on += 1; heapq.heappush(due, (st[k][3], k))
        back = sum(1 for x in due if x[0] <= d)
        # mới
        added = 0
        if d % 2 == 0 and npi < len(nps) and t > 200:
            k = nps[npi]; npi += 1; st[k] = [1.0 if tri=='khat' else 2.5, d, 0, d + 1, 0, False, None]; t -= 180
            ok, c = ask(k, d, 'N1g'); t -= c; heapq.heappush(due, (st[k][3], k))
        while ni < len(newq) and back <= 120 and t > 60 and added < new_tv:
            k = newq[ni]; ni += 1
            if k.startswith('tv:'): added += 1
            w = k.split(':')[1]; pk = PK.get(band.get(w, 5), .3) * (1 if k.startswith('tv:') else .5)
            kn = rnd.random() < pk
            st[k] = [40.0 if kn else (1.0 if tri=='khat' else 2.5), d, 0, d + 1, 0, kn, None]
            L = LAD[k]; ok, c = ask(k, d, L[0]); t -= c + (0 if kn else (10 if k.startswith('tv:') else 8))
            if ok and kn: st[k][2] = 2; st[k][3] = d + 14; st[k][6]=14
            if not ok: ok2, c2 = ask(k, d, L[0]); t -= c2
            heapq.heappush(due, (st[k][3], k))
        used = M * 60 - t
        nam = sum(1 for v in st.values() if v[2] >= NAM)
        if first_all is None and ni >= len(newq) and npi >= len(nps): first_all = d
        if first_nam is None and nam >= .98 * len(kinds): first_nam = d
        if d % 30 == 29:
            # kiểm tra ngẫu nhiên cả từ điển: 120 mục, núm khó nhất, không đoán mò
            smp = rnd.sample(list(kinds), 120); okc = 0; namc = 0; namok = 0
            for k in smp:
                L = LAD[k]; lv = L[-1]
                if k in st:
                    S, last = st[k][0], st[k][1]; R = math.exp(-(d - last) / S)
                    if yeu and k in bay: R *= .75
                    p = R * .9
                    if st[k][2] >= NAM: namc += 1; namok += rnd.random() < p
                else:
                    w = k.split(':')[1]; p = PK.get(band.get(w, 5), .3) * (1 if k.startswith('tv:') else .5) * .9
                okc += rnd.random() < p
            hist.append((d + 1, round(nam / len(kinds) * 100, 1), okc, namc, namok, round(used / 60), back, n_on))
        if first_nam is not None: break
    leech = sum(1 for v in st.values() if v[4] >= 5)
    return dict(M=M, new_tv=new_tv, pha=pha, ngay_gioi_thieu_het=first_all, ngay_nam_98=first_nam, leech=leech,
                loi=dict(err), gap=dict(seen), hist=hist)

if __name__ == '__main__':
    for tri in ['khat','vua']:
      for M,nt in [(40,25),(60,25),(30,15)]:
        r = run(M, nt, 'B', tri=tri, lich='lui2', ngay=1100)
        h=r['hist']; m=[x for x in h if x[0] in (90,180,270,360,450,540,720)]
        print(f"trí nhớ {tri:4} · {M} phút · {nt} từ: giới thiệu hết ngày {r['ngay_gioi_thieu_het']} · nắm 98% ngày {r['ngay_nam_98']} · khó dai {r['leech']} · % nắm ngày 90/180/270/360/450/540/720: "+' / '.join(str(x[1]) for x in m)+f" · đã nắm còn nhớ {sum(x[4] for x in h)}/{sum(x[3] for x in h)} · kiểm ngẫu nhiên cuối {h[-1][2]}/120 · phút TB {round(sum(x[5] for x in h)/len(h))}")
