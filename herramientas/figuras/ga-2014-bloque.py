import numpy as np,potrace,re
m=np.load('b2m.npy').copy();K=5
N=[('1',229,62),('2',132,131),('3',302,125),('5',218.5,143),('4',228.5,158),('4',397,150.5),('5',439.5,109),('6',638,68),('8',688.5,53),('7',812.5,55),('9',919,45),('3',885.5,128.5),('F',676.5,244.5),('A',101,335),('B',316,336),('C',568,336),('D',789,338),('E',965,340)]
for t,x,y in N:
    w,h=(5,7) if t in'45F' else (6,8);m[int((y-h)*K):int((y+h)*K),int((x-w)*K):int((x+w)*K)]=0
m[1720:]=0
b=potrace.Bitmap(m==0);pl=b.trace(turdsize=30,alphamax=1.15,opttolerance=.8)
f=lambda p:f'{p.x/K:.1f},{p.y/K:.1f}';d=''
for c in pl:
    d+='M'+f(c.start_point)
    for s in c.segments: d+=('L'+f(s.c)+' '+f(s.end_point)) if s.is_corner else ('C'+f(s.c1)+' '+f(s.c2)+' '+f(s.end_point))
    d+='z'
s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 440" width="1100" height="440" font-family="Inter,Arial,sans-serif" font-weight="600" fill="#111"><rect width="1100" height="440" fill="#fff"/><path fill-rule="evenodd" d="'+d+'"/><g font-size="15" text-anchor="middle" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">'
s+=''.join(f'<text x="{x}" y="{y+5.3:.1f}">{t}</text>' for t,x,y in N)+'</g><g fill="none" stroke="#111" stroke-width="1.6"><path d="M27 354h40v22h-40zM35 354v22M43 354v22M51 354v22M59 354v22M27 396h40v20h-40z"/><path stroke-dasharray="6 4" d="M29 402h36M32 409h34"/></g><g font-size="15"><text x="82" y="370">Calizas</text><text x="82" y="411">Margas</text></g></svg>'
open('b2.svg','w').write(s);print(len(s))
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch();g=b.new_page(viewport=dict(width=1100,height=440),device_scale_factor=2);g.goto('file:///home/claude/ga14/b2.svg');g.screenshot(path='b2.png')
