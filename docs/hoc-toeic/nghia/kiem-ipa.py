# python kiem-ipa.py ipa-sua.json : so phiên âm Anh (Oxford) với CMUdict (Mỹ): số âm tiết + âm tiết mang trọng âm chính.
# Chạy bằng python có gói cmudict (pip install cmudict). In các từ lệch để người soát xem; lệch không chắc là sai (Anh / Mỹ khác nhau).
import json, sys, re, cmudict
D = cmudict.dict(); S = json.load(open(sys.argv[1], encoding='utf-8'))
V = re.compile(r'(aɪə|aʊə|eɪ|aɪ|ɔɪ|əʊ|aʊ|ɪə|eə|ʊə|iː|uː|ɑː|ɔː|ɜː|[iɪeæʌɒʊuəɑɔɜ]|l̩|n̩)')
def ipa_info(p):
    p = p.split('(')[0].strip().strip('/').split('/')[0]
    p = re.sub(r'\(r\)|\(ə\)', '', p); out = []; st = None; n = 0; i = 0
    syl = re.split(r'(?=[ˈˌ])', p)
    for part in syl:
        k = len(V.findall(part.replace('ˈ','').replace('ˌ','')))
        if part.startswith('ˈ') and st is None: st = n
        n += k
    if n and st is None: st = 0
    return n, st
def cmu_info(w):
    tot = 0; st = None
    for t in re.findall(r"[a-z']+", w.lower()):
        pr = D.get(t)
        if not pr: return None
        ph = pr[0]; vs = [x for x in ph if x[-1].isdigit()]
        for j, x in enumerate(vs):
            if x.endswith('1') and st is None: st = tot + j
        tot += len(vs)
    return tot, st
lech = 0; thieu = 0; trong = 0
for x in S:
    if not x.get('ipa'): trong += 1; print('TRỐNG', x['w']); continue
    c = cmu_info(x['w'])
    if not c: thieu += 1; continue
    n, s = ipa_info(x['ipa'])
    if (n, s) != c and not (abs(n - c[0]) == 1 and s == c[1]):
        lech += 1; print('LỆCH', x['w'], x['ipa'], 'IPA', (n, s), 'CMU', c)
print('tổng', len(S), '· lệch', lech, '· CMU không có', thieu, '· trống', trong)
