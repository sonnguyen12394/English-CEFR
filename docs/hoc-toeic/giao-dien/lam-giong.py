# Tạo tệp đọc sẵn cho từ / cụm của Sổ luyện (v110, người sáng lập 12/12/2026: "làm như Duolingo" — giọng tạo sẵn, phát chung một bộ âm với ting).
# Vì sao: nhật ký 🩺 trên iPhone cho thấy giọng máy (speechSynthesis) bị kẹt / bỏ câu khi ting mở kênh âm thanh; tệp mp3 phát bằng Web Audio
# đi chung bộ với ting + nhạc nên không giành kênh.
# Giọng: Kokoro af_heart (Mỹ, nữ), 1 giọng cho mọi từ. mp3 24 kHz mono 32 kbps, cắt im lặng đầu (bấm là kêu).
# Khoá = clipKey (như tools/build-audio.py, app.js): FNV-1a trên chữ đã chuẩn hoá → trang tra được theo chữ.
# Chạy: KM=<thư mục kokoro> python3 lam-giong.py <thư mục v2 Sổ luyện> [số tiến trình]
#   đọc tuvung.json (W[].w, pre) + col.json (G[].C[].p) → mp3 vào <v2>/../giong-mp3/, gói thành <v2>/va0.json… + va.json (khoá → số tệp).
# Tệp âm thanh KHÔNG commit (nội dung Sổ luyện ở scratchpad / artifact).
import json, os, re, sys, subprocess, tempfile, base64
from concurrent.futures import ProcessPoolExecutor
V = sys.argv[1]; NP = int(sys.argv[2]) if len(sys.argv) > 2 else 4
KM = os.environ.get('KM', 'km'); OUT = os.path.join(V, '..', 'giong-mp3'); os.makedirs(OUT, exist_ok=True)
VOICE = 'af_heart'; GOI = 1_900_000   # ~1,9 MB mp3 mỗi gói (≈ 2,5 MB base64)

def norm(t):   # = clipNorm
    t = re.sub(r'[‘’]', "'", str(t)); t = re.sub(r'[“”]', '"', t); t = re.sub(r'\s+', ' ', t).strip(); t = re.sub(r'[.,;:]+$', '', t); return t.lower()
def key(t):    # = clipKey
    h = 0x811c9dc5
    for ch in norm(t):
        o = ord(ch)
        for u in ([o] if o < 0x10000 else [0xD800 + ((o - 0x10000) >> 10), 0xDC00 + ((o - 0x10000) & 0x3FF)]):
            h ^= u; h = (h * 0x01000193) & 0xffffffff
    return 'a' + format(h, '08x')

def texts():
    tv = json.load(open(os.path.join(V, 'tuvung.json'), encoding='utf-8'))
    col = json.load(open(os.path.join(V, 'col.json'), encoding='utf-8'))
    seq = [x['w'] for x in tv['W'] if x.get('b') != 8] + [p['p'] for g in col['G'] for p in g['C']] + list(tv.get('pre', [])) + ['hello', 'information']   # 2 từ thử của khung 🩺
    if os.environ.get('THEM'): seq += json.load(open(os.environ['THEM'], encoding='utf-8'))   # vd. mảnh chữ ✍️ Cách dùng (xc-manh.json)
    seq += [x['w'] for x in tv['W'] if x.get('b') == 8]   # từ chuẩn TOEIC thêm 13/12/2026 xếp cuối → gói cũ giữ nguyên, chỉ thêm gói mới
    if os.environ.get('THEM2'): seq += json.load(open(os.environ['THEM2'], encoding='utf-8'))   # mảnh chữ của câu từ mới
    seen, out = set(), []
    for t in seq:
        k = key(t)
        if t and k not in seen: seen.add(k); out.append((k, t))
    return out   # giữ thứ tự tần suất → từ cùng nhóm học nằm cùng gói

def work(batch):
    from kokoro_onnx import Kokoro
    import soundfile as sf
    K = Kokoro(os.path.join(KM, 'kokoro-v1.0.onnx'), os.path.join(KM, 'voices-v1.0.bin')); n = 0
    for k, t in batch:
        f = os.path.join(OUT, k + '.mp3')
        if os.path.exists(f): continue
        try: s, sr = K.create(t, voice=VOICE, speed=1.0, lang='en-us')
        except ValueError: print('bỏ qua (không đọc được):', t); continue
        w = tempfile.mktemp(suffix='.wav'); sf.write(w, s, sr)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', w, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,apad=pad_dur=0.05',
                        '-ac', '1', '-ar', '24000', '-b:a', '32k', f], check=True); os.unlink(w); n += 1
    return n

if __name__ == '__main__':
    T = texts(); todo = [x for x in T if not os.path.exists(os.path.join(OUT, x[0] + '.mp3'))]
    print('tổng', len(T), 'cần tạo', len(todo), flush=True)
    if todo:
        B = [todo[i::NP * 4] for i in range(NP * 4)]
        with ProcessPoolExecutor(NP) as ex:
            for i, n in enumerate(ex.map(work, B)): print('lô', i + 1, '/', len(B), '+', n, flush=True)
    idx, g, cur, sz = {}, 0, {}, 0
    def flush():
        global g, cur, sz
        if cur: json.dump(cur, open(os.path.join(V, 'va%d.json' % g), 'w')); g += 1; cur = {}; sz = 0
    for k, t in T:
        f = os.path.join(OUT, k + '.mp3')
        if not os.path.exists(f): continue
        b = open(f, 'rb').read(); cur[k] = base64.b64encode(b).decode(); idx[k] = g; sz += len(b)
        if sz >= GOI: flush()
    flush()
    json.dump(idx, open(os.path.join(V, 'va.json'), 'w'), separators=(',', ':'))
    print('gói', g, 'tệp va*.json · khoá', len(idx))
