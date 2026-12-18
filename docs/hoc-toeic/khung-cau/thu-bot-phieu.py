import json,random
random.seed(7);d=json.load(open('kc.json'));O={o['id']:o for o in d['O']}
lines=["# Phiếu giải mù Khung câu (71 câu)","",
"Mỗi câu làm 3 bước như người học:",
"- Bước 0: CHỈ nhìn 4 phương án, chọn kiểu câu (A–E) TRƯỚC khi đọc câu.",
"- Bước 1: đọc câu, chọn chỗ trống thuộc ô nào (a–d).",
"- Bước 2: chọn đáp án (ghi nguyên từ).",
"Nếu thấy có lựa chọn thứ hai cũng hợp lý ở bước nào, ghi vào trường `cung` (vd. {\"b0\":\"B\"}). Không chắc thì ghi `ngo`.","",
"Kiểu câu (bước 0):"]+[f"- {c[0]} {c[1]}: {c[3]} (vd. {c[2]})" for c in d['KCC']]+[""]
key=[]
for i,l in enumerate(d['L'],1):
  it=random.choice(l['items']);me=O[l['o']]
  same=[o for o in d['O'] if o['id']!=me['id'] and o['b']==me['b']];oth=[o for o in d['O'] if o['b']!=me['b']]
  random.shuffle(same);random.shuffle(oth);op=([me]+same[:1]+oth)[:4];random.shuffle(op)
  fo=it['o'][:];random.shuffle(fo)
  lines+=[f"## Câu {i}",f"Bước 0 · 4 phương án: {' / '.join(fo)}",f"Bước 1 · Câu: {it['s']}","Ô: "+" · ".join(f"{'abcd'[k]}) {o['b'].split(' &')[0]} · {o['t']}" for k,o in enumerate(op)),""]
  key.append({"n":i,"id":l['id'],"b0":d['KCK'][l['id']],"b1":'abcd'[op.index(me)],"b2":it['a'],"s":it['s'],"o":fo,"oi":me['id']})
lines+=["## Cách ghi trả lời","Ghi tệp JSON: danh sách {\"n\":1,\"b0\":\"A\",\"b1\":\"c\",\"b2\":\"từ\",\"cung\":{},\"ngo\":\"\"} cho 71 câu."]
open('phieu.md','w').write("\n".join(lines));json.dump(key,open('dap-an.json','w'),ensure_ascii=False)
