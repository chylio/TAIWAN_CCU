# 把拆開的原始檔合併成單一的 index.html（不需要安裝任何套件）
# 用法：在這個資料夾裡執行  python build.py
import json,base64,os
here=os.path.dirname(os.path.abspath(__file__));R=lambda p:open(os.path.join(here,p),encoding='utf-8').read()
m=json.loads(R('manifest.json'))
html=R('index.template.html').replace('/*@CSS*/','\n'.join(R(p) for p in m['css'])).replace('/*@JS*/','\n'.join(R(p) for p in m['js']))
def uri(p):
    mime='image/png' if p.endswith('.png') else 'image/jpeg'
    return 'data:%s;base64,%s'%(mime,base64.b64encode(open(os.path.join(here,p),'rb').read()).decode())
ph=json.loads(R('assets/photos.json'));photos={}
for k,files in ph['files'].items():
    u=[uri(f) for f in files];photos[k]=u if ph['list'][k] else u[0]
html=html.replace('/*PHOTOS*/{}',json.dumps(photos,separators=(', ',': '))).replace('/*MAP*/',uri('assets/campus-map.jpg')).replace('/*EMBLEM*/',uri('assets/emblem.png'))
out=os.path.join(here,'index.html');open(out,'w',encoding='utf-8',newline='\n').write(html)
print('已產生',out,'(%.1f MB)'%(len(html.encode('utf-8'))/1e6))
