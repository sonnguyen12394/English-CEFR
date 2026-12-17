# Chấm lỗi mồi: mỗi lô bắt được bao nhiêu mồi (đạt khi ≥ 3/4).  python3 cham-moi.py <thư mục lô>
import json, sys, os
L = sys.argv[1]; M = json.load(open(sys.argv[2] if len(sys.argv) > 2 else L + '/moi.json'))
for lo in sorted({m['lo'] for m in M}):
    f = L + '/ket-%02d.json' % lo
    if not os.path.exists(f): continue
    ws = {e['w'] for e in json.load(open(f))['loi']}
    mm = [m for m in M if m['lo'] == lo and not m.get('khong_tinh')]; bat = [m for m in mm if m['w'] in ws]
    print('lô %02d: mồi %d/%d %s · sót: %s' % (lo, len(bat), len(mm), 'ĐẠT' if len(bat) >= len(mm) - 1 else 'KHÔNG ĐẠT → soát lại', ', '.join(m['w'] + '(' + m['kieu'] + ')' for m in mm if m not in bat) or '-'))
