# Giọng ANH cho từ của Sổ luyện (13/12/2026, người sáng lập "Làm hết đi": TOEIC có giọng Mỹ, Anh, Canada, Úc).
# Kokoro bf_emma (Anh, nữ), lang en-gb. Khoá = clipKey("uk:" + từ) → trang gọi vaPlay("uk:"+từ).
# Gói riêng vb0.json… + vb.json (khoá → số gói), KHÔNG đụng va*.json. Tệp âm thanh KHÔNG commit.
# Chạy: KM=<thư mục kokoro> python3 lam-giong-anh.py <thư mục v2> [số tiến trình]
import json, os, sys, subprocess, tempfile, base64, importlib.util
from concurrent.futures import ProcessPoolExecutor
H = os.path.dirname(os.path.abspath(__file__))
sp = importlib.util.spec_from_file_location('lg', os.path.join(H, 'lam-giong.py')); lg = importlib.util.module_from_spec(sp)
sys_argv = sys.argv; sys.argv = [sys_argv[0], sys_argv[1]]; sp.loader.exec_module(lg); sys.argv = sys_argv
V = sys.argv[1]; NP = int(sys.argv[2]) if len(sys.argv) > 2 else 4
KM = os.environ.get('KM', 'km'); OUT = os.path.join(V, '..', 'giong-mp3-anh'); os.makedirs(OUT, exist_ok=True)
VOICE = 'bf_emma'; GOI = 1_900_000

def texts():
    tv = json.load(open(os.path.join(V, 'tuvung.json'), encoding='utf-8'))
    seen, out = set(), []
    for t in [x['w'] for x in tv['W']] + list(tv.get('pre', [])):
        k = lg.key('uk:' + t)
        if t and k not in seen: seen.add(k); out.append((k, t))
    return out

def work(batch):
    from kokoro_onnx import Kokoro
    import soundfile as sf
    K = Kokoro(os.path.join(KM, 'kokoro-v1.0.onnx'), os.path.join(KM, 'voices-v1.0.bin')); n = 0
    for k, t in batch:
        f = os.path.join(OUT, k + '.mp3')
        if os.path.exists(f): continue
        try: s, sr = K.create(t, voice=VOICE, speed=1.0, lang='en-gb')
        except ValueError: print('bỏ qua:', t); continue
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
    for k, t in T:
        f = os.path.join(OUT, k + '.mp3')
        if not os.path.exists(f): continue
        b = open(f, 'rb').read(); cur[k] = base64.b64encode(b).decode(); idx[k] = g; sz += len(b)
        if sz >= GOI: json.dump(cur, open(os.path.join(V, 'vb%d.json' % g), 'w')); g += 1; cur = {}; sz = 0
    if cur: json.dump(cur, open(os.path.join(V, 'vb%d.json' % g), 'w')); g += 1
    json.dump(idx, open(os.path.join(V, 'vb.json'), 'w'), separators=(',', ':'))
    print('gói', g, 'tệp vb*.json · khoá', len(idx))
