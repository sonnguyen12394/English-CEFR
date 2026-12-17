"""Tỷ lệ lỗi thật mỗi lượt soát từ điển (không tính lỗi mồi, bỏ trùng từ).
python3 ty-le-loi.py <tổng số từ> <tên lượt>=<thư mục lô>[:<moi.json>] ...
Nhóm: SAI = dịch sai, sai loại, sai nghĩa, câu lỗi; THIẾU = thiếu nghĩa / loại từ."""
import json, glob, sys
N = int(sys.argv[1])
SAI = {'dich-sai', 'sai-loai', 'sai-nghia', 'cau-loi'}
print('Lượt | Từ có lỗi | Tỷ lệ | SAI (chắc) | THIẾU (chắc) | Chưa chắc')
for a in sys.argv[2:]:
    ten, p = a.split('=', 1); d, _, m = p.partition(':')
    moi = {x['w'] for x in json.load(open(m))} if m else set()
    tu = {}
    for f in sorted(glob.glob(d + '/ket-*.json')):
        for e in json.load(open(f)).get('loi', []):
            w = e.get('w')
            if w in moi and not f.endswith('-moi.json'): continue
            nhom = 'SAI' if e.get('kieu') in SAI else 'THIEU'
            chac = e.get('chac', 'co') != 'khong'
            cu = tu.get(w)
            # một từ nhiều lỗi: lấy lỗi nặng nhất (SAI > THIẾU, chắc > không chắc)
            k = (nhom == 'SAI', chac)
            if not cu or k > cu: tu[w] = k
    n = len(tu); sai = sum(1 for k in tu.values() if k == (True, True))
    thieu = sum(1 for k in tu.values() if k == (False, True)); kc = n - sai - thieu
    print(f'{ten} | {n} | {n / N * 100:.1f}% | {sai} ({sai / N * 100:.1f}%) | {thieu} ({thieu / N * 100:.1f}%) | {kc}')
