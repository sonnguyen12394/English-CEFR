# python ipa-my.py <tuvung.json> <ra ipa-my.json> : phiên âm Mỹ lấy máy móc từ CMUdict (ARPAbet → IPA), cho mọi từ / cụm có đủ trong CMUdict.
# Vì sao: phiên âm kho theo kiểu Anh (Oxford) mà giọng đọc là giọng Mỹ (Kokoro af_heart); TOEIC dùng cả hai giọng (người sáng lập 12/12/2026).
import json, sys, re, cmudict
D = cmudict.dict()
V = {'AA':'ɑ','AE':'æ','AH':'ʌ','AO':'ɔ','AW':'aʊ','AY':'aɪ','EH':'ɛ','ER':'ɝ','EY':'eɪ','IH':'ɪ','IY':'i','OW':'oʊ','OY':'ɔɪ','UH':'ʊ','UW':'u'}
C = {'B':'b','CH':'tʃ','D':'d','DH':'ð','F':'f','G':'ɡ','HH':'h','JH':'dʒ','K':'k','L':'l','M':'m','N':'n','NG':'ŋ','P':'p','R':'r','S':'s','SH':'ʃ','T':'t','TH':'θ','V':'v','W':'w','Y':'j','Z':'z','ZH':'ʒ'}
ONS = {'pl','pr','tr','kr','kl','bl','br','dr','fl','fr','ɡl','ɡr','sp','st','sk','sl','sm','sn','sw','tw','kw','θr','ʃr','spr','str','skr','spl','skw','pj','bj','fj','kj','mj','hj','vj','dw','ɡw'}
def word(ph):
    out = []   # list of (text, is_vowel, stress)
    for p in ph:
        b = re.sub(r'\d', '', p); s = p[-1] if p[-1].isdigit() else None
        if b in V:
            v = V[b]
            if b == 'AH' and s == '0': v = 'ə'
            if b == 'ER' and s == '0': v = 'ɚ'
            out.append([v, True, s])
        else: out.append([C[b], False, None])
    # dấu nhấn: chèn trước phụ âm đầu âm tiết (onset hợp lệ dài nhất, tối đa 3)
    res = [t for t, _, _ in out]; marks = {}
    vi = [i for i, (_, isv, _) in enumerate(out) if isv]
    for k, i in enumerate(vi):
        s = out[i][2]
        if s not in ('1', '2') : continue
        if len(vi) == 1 and s == '1':
            continue
        j = i; prev = vi[k-1] if k else -1
        cons = [out[x][0] for x in range(prev+1, i)]
        n = 0
        for L in (3, 2, 1):
            if len(cons) >= L and (L == 1 or ''.join(cons[-L:]) in ONS): n = L; break
        if k == 0: n = len(cons)
        marks[i - n] = 'ˈ' if s == '1' else 'ˌ'
    return ''.join((marks.get(i, '') + t) for i, t in enumerate(res))
def ipa(w):
    toks = re.findall(r"[a-z']+", w.lower())
    if not toks: return None
    parts = []
    for t in toks:
        pr = D.get(t)
        if not pr: return None
        parts.append(word(pr[0]))
    return '/' + ' '.join(parts) + '/'
T = json.load(open(sys.argv[1], encoding='utf-8')); M = {}
for x in T['W']:
    r = ipa(x['w'])
    if r: M[x['w']] = r
json.dump(M, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False)
print('có', len(M), '/', len(T['W']))
for w in ['schedule','renovation','water','manager','available','increase','either','tomato','record','office']:
    print(w, M.get(w))
