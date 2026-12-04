import shutil
D='/tmp/claude-0/-home-user-English-CEFR/73530c6e-eab3-54c8-8d82-a9d83ae6aa9a/scratchpad/'
s=open(D+'kt/khung-tao-de.html',encoding='utf-8').read()
s=s.replace('<div><h1>Khung tạo đề TOEIC Đọc</h1>','<div><p style="margin:0 0 8px"><a href="index.html" style="display:inline-flex;align-items:center;min-height:44px;color:var(--g);font-weight:600;text-decoration:none">‹ Sổ luyện TOEIC</a></p><h1>Khung tạo đề TOEIC Đọc</h1>',1)
s='<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'+s.replace('<style>','<style>img{max-width:100%}[hidden]{display:none!important}',1).replace('</style>','</style></head><body>',1)+'</body></html>'
open(D+'so-luyen/v2/khung-tao-de.html','w',encoding='utf-8').write(s)
for f in ['tu-loi.json','so-loi.json']:shutil.copy(D+'kt/'+f,D+'so-luyen/v2/'+f)
