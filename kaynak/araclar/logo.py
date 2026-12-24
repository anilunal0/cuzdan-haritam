# Logo tek yerden üretilir: ikon.svg, PNG ikonlar, açılış ve öğretici simgesi (index.html içindeki iki kopya)
import math,re,sys
from playwright.sync_api import sync_playwright
import os; K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','')
R,G,A=142,74,math.radians(38.4); P=17
def uc(a,r=R): return f'{r*math.cos(a):.1f} {r*math.sin(a):.1f}'
YAY=f'M{uc(-A)}A{R} {R} 0 1 0 {uc(A)}'
def dalga(C):
    # tek bir kapalı dalga; diğer çizgiler aynı dalganın döndürülmüş kopyalarıdır
    g=G/2-4; f=lambda t:(R+g*math.sin(P*t)); dr=lambda t:g*P*math.cos(P*t)
    n=P*4; h=2*math.pi/n; xy=lambda t:(f(t)*math.cos(t),f(t)*math.sin(t)); d=lambda t:(dr(t)*math.cos(t)-f(t)*math.sin(t),dr(t)*math.sin(t)+f(t)*math.cos(t))
    s='M%.1f %.1f'%xy(0)
    for i in range(n):
        a,b=i*h,(i+1)*h; p,q,u,v=xy(a),xy(b),d(a),d(b)
        s+='C%.1f %.1f %.1f %.1f %.1f %.1f'%(p[0]+u[0]*h/3,p[1]+u[1]*h/3,q[0]-v[0]*h/3,q[1]-v[1]*h/3,*q)
    return s+'Z'
RENK=[('#a8efb6',0),('#5fe0c0',.12),('#6fb4f5',.36),('#b48cf0',.58),('#f07ba0',.8),('#ff9a7a',.93),('#ffc56b',1)]
def tanim(C,w,o):
    st=''.join(f'<stop offset="{p}" stop-color="{c}"/>' for c,p in RENK)
    return (f'<defs><linearGradient id="lgr" gradientUnits="userSpaceOnUse" x1="-40" y1="-179" x2="40" y2="179">{st}</linearGradient><linearGradient id="lgs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".5" stop-color="#f7c04f"/><stop offset="1" stop-color="#e39a2c"/></linearGradient>'
     f'<mask id="lgm" maskUnits="userSpaceOnUse" x="-190" y="-190" width="380" height="380"><path d="{YAY}" fill="none" stroke="#fff" stroke-width="{G-9}" stroke-linecap="round"/></mask><path id="lgd" d="{dalga(C)}"/></defs>')
def orgu(C,w,o): return f'<g class="lo" mask="url(#lgm)" fill="none" stroke="#0a3540" stroke-width="{w}" opacity="{o}">'+''.join(f'<use href="#lgd" transform="rotate({360/P*k/C:.2f})"/>' for k in range(C))+'</g>'
BANT=f'<path class="lc" pathLength="1" d="{YAY}" fill="none" stroke="url(#lgr)" stroke-width="{G}" stroke-linecap="round"/>'
SIKKE=f'<g class="ln"><circle cx="{R+6}" r="40" fill="url(#lgs)"/><circle cx="{R+6}" r="29" fill="none" stroke="#784208" stroke-opacity=".45" stroke-width="4"/></g>'
def ikon(kose,olcek,C,w,o): return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="lgz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f4a56"/><stop offset="1" stop-color="#082a33"/></linearGradient></defs>{tanim(C,w,o)}'
   f'<rect width="512" height="512" rx="{kose}" fill="url(#lgz)"/><g transform="translate(251 256) scale({olcek})">{BANT}{orgu(C,w,o) if C else ""}{SIKKE}</g></svg>')
open(K+'ikon.svg','w').write(ikon(116,1,0,0,0))   # sekme simgesi küçük gösterilir, örgü yok
with sync_playwright() as p:
    b=p.chromium.launch()
    for ad,boy,a in (('ikon-512.png',512,(116,1,9,2.5,.6)),('ikon-192.png',192,(116,1,6,3,.45)),('ikon-180.png',180,(0,1.06,6,3,.45)),('ikon-maske.png',512,(0,.8,9,2.5,.6))):
        g=b.new_page(viewport=dict(width=boy,height=boy));g.set_content(f'<style>body{{margin:0}}svg{{display:block;width:{boy}px}}</style>'+ikon(*a));g.screenshot(path=K+ad,omit_background=True);g.close()
IC=f'<svg viewBox="-190 -186 380 372" aria-hidden="true">%s{BANT}{orgu(9,2.5,.6)}{SIKKE}</svg>'
f=K+'kaynak/index.html';s=open(f).read()
s=re.sub(r'(<template id="logo">).*?(</template>)',lambda m:m[1]+IC%''+m[2],s,flags=re.S)   # tanımlar açılıştan kopyalanamaz: açılış silinir
s=re.sub(r'(<template id="logo">)<svg([^>]*)>',lambda m:m[1]+'<svg'+m[2]+'>'+tanim(9,2.5,.6),s)
s=re.sub(r'(<div id="acilis">)<svg.*?</svg>',lambda m:m[1]+IC%tanim(9,2.5,.6),s,flags=re.S)
open(f,'w').write(s); print(len(IC%tanim(9,2.5,.6)))
