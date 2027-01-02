# Audiolibro de un tema: VOZ=ruta/kokoro-multi-lang-v1_0 python3 herramientas/audiolibro.py 1
# Crea assets/audio/tema-1.mp3 y tema-1.json. Necesita ffmpeg, sherpa-onnx 1.12.40, numpy, scipy y soundfile.
# Modelo: https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models
import re,html,json,sys,os,subprocess,numpy as np,soundfile as sf
from html.parser import HTMLParser
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','')
NOMBRES={ # grafía aproximada para que la voz española pronuncie los nombres extranjeros
'Harvey':'Járvi','Yi-Fu Tuan':'Yi Fu Tuán','Tuan':'Tuán','Alexander von Humboldt':'Alexánder fon Júmbolt','Humboldt':'Júmbolt','Ritter':'Ríter','Friedrich Ratzel':'Frídrich Rátsel','Ratzel':'Rátsel','Paul Vidal de la Blache':'Pol Vidal de la Blash','Blache':'Blash','Lucien Febvre':'Lusién Fébr','Élisée Reclus':'Elisé Reclú','Kropotkin':'Cropótkin','Richard Hartshorne':'Ríchard Jártsjorn','Hartshorne':'Jártsjorn','Fred K. Schaefer':'Fred Shéfer','Schaefer':'Shéfer','Walter Christaller':'Válter Crístaler','Christaller':'Crístaler','Kevin Lynch':'Kévin Linch','Doreen Massey':'Dorín Mási','Massey':'Mási','Yves Lacoste':'Iv Lacóst','Neil Smith':'Nil Smiz','Goodchild':'Gúdchaild','J. B. Harley':'Jota Be Járli','al-Idrisi':'al Idrísi','Ibn Battuta':'Ibn Batúta','big data':'big déita','Maria Dolors García-Ramon':'María Dolors García Ramón','García-Ramon':'García Ramón','Milton':'Mílton','touroperadores':'turoperadores','SIG':'sig','ESO':'eso'}
ORDINAL='primero segundo tercero cuarto quinto sexto séptimo octavo noveno décimo'.split()
REYES='Alejandro|Alfonso|Amadeo|Benedicto|Carlos|Clemente|Enrique|Felipe|Fernando|Francisco|Guillermo|Gregorio|Inocencio|Jacobo|Jaime|Jorge|José|Juan|Julio|León|Leopoldo|Luis|Napoleón|Nicolás|Pablo|Pedro|Pío|Ramiro|Sancho|Urbano|Víctor Manuel|Abderramán'
REINAS='Isabel|Catalina|Cristina|Juana|María'
def romano(m):
    v=dict(I=1,V=5,X=10,L=50,C=100); n=0; s=m.group(1)
    for a,b in zip(s,s[1:]+' '): n+=-v[a] if b!=' ' and v[b]>v[a] else v[a]
    return str(n)
def rey(m):
    n=int(romano(re.match('(.+)',m[2])))
    if n>10: return f'{m[1]} {n}'
    o=ORDINAL[n-1]; return f"{m[1]} {o[:-1]+'a' if re.fullmatch(REINAS,m[1]) else o}"
def letras(n,f=False):   # 1393 -> mil trescientos noventa y tres
    U='cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split()
    if n<30: return U[n]
    if n<100: return 'treinta cuarenta cincuenta sesenta setenta ochenta noventa'.split()[n//10-3]+(f' y {U[n%10]}' if n%10 else '')
    if n<1000:
        c='ciento doscientos trescientos cuatrocientos quinientos seiscientos setecientos ochocientos novecientos'.split()[n//100-1]
        return 'cien' if n==100 else (c.replace('entos','entas') if f else c)+(' '+letras(n%100) if n%100 else '')
    d,b=(1000,'mil') if n<10**6 else (10**6,'millones'); a,r=divmod(n,d)
    x=('mil' if d==1000 else 'un millón') if a==1 else re.sub('uno$','ún' if a%100==21 else 'un',letras(a,f))+' '+b
    return x+(' '+letras(r,f) if r else '')
# Reglas añadidas el 27/12/2026. AMPLIO=False conserva el guion de los temas 1 y 72, grabados antes.
AMPLIO=True
LETRA=dict(zip('ABCDEFGHIJKLMNÑOPQRSTUVWXYZ','a be ce de e efe ge hache i jota ka ele eme ene eñe o pe cu erre ese te u uve uve_doble equis i_griega zeta'.replace(' ','|').replace('_',' ').split('|')))
DELETREA='BBC BCE PCE CNT PNV UGT UCD ADN ARN GPS IPC FMI RDA RFA PP OCDE ODS OMS IDH IPCC VIH CEE UTM NDVI ABC AEG MSI SA INF UCDP CPTPP RCEP PC SS JSU CGT'.split()
SIGLAS={'EE. UU.':'Estados Unidos','CC. OO.':'Comisiones Obreras','CCOO':'Comisiones Obreras','CC BY 4.0':'licencia Creative Commons','títulos II a X':'títulos dos a diez','CSIC':'Cesic','OTAN':'Ótan','PSOE':'Pesoe','URSS':'Urs','TLCAN':'te ele can','GATT':'Gat','CRISPR':'Crisper','I+D':'i más de','COVID-19':'covid 19','covid-19':'covid 19','COP31':'Cop 31','M23':'eme 23','ETRS89':'e te erre ese 89','REGCAN95':'Regcan 95','STC':'sentencia del Tribunal Constitucional','15-M':'quince eme','2007/2/CE':'2007 barra 2','NextGenerationEU':'Next Generation e u','V-Dem':'Uve Dem','UÇK':'u che ka','Grecia, I:':'Grecia, uno:','Roma, I:':'Roma, uno:','Thomas I':'Tomás uno','Homo aff.':'Homo áfinis','Past & Present':'Past and Present'}
MESES='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split()
def antes(t):
    t=t.replace('\u202f','\u00a0').replace('’',"'")
    t=re.sub(r'(?<![\d.,\u00a0])(?<!\d )\d{1,3}(?: \d{3})+(?!\d)',lambda m:m[0].replace(' ','\u00a0'),t)   # un espacio corriente partía la cifra en dos: «2200» se leía «dos doscientos»
    t=t.translate(str.maketrans('ōūșğø','ousgo')); t=re.sub(r'\barts\.','artículos',t); t=re.sub(r'\bart\.','artículo',t)
    for a,b in SIGLAS.items(): t=re.sub(rf'(?<!\w){re.escape(a)}(?!\w)'.replace(' ',r'\s').replace('\\\\s',r'\s'),b,t)
    t=re.sub(r'\b(a|d)\.\s?C\.(?=\s+[A-ZÁÉÍÓÚ¿¡«]|\s*$)',lambda m:('antes' if m[1]=='a' else 'después')+' de Cristo.',t)
    t=re.sub(r'\b(a|d)\.\s?C\.',lambda m:('antes' if m[1]=='a' else 'después')+' de Cristo',t)
    t=re.sub(r'\bc\.\s(?=\d)','hacia ',t)
    t=re.sub(r'\b(\d{1,2})-([IVX]+|\d{1,2})-(\d{4})\b',lambda m:f"{m[1]} de {MESES[int(romano(re.match('(.+)',m[2])) if m[2].isalpha() else m[2])-1]} de {m[3]}",t)
    t=re.sub(r'\b1:(?=\d)','uno a ',t); t=re.sub(r'\b(\d\d):(\d\d)\b',r'\1 y \2',t)
    t=re.sub(r'\bUTC\s?([+−-])\s?(\d)',lambda m:'u te ce '+('más ' if m[1]=='+' else 'menos ')+m[2],t).replace('UTC','u te ce')
    t=re.sub(r'(?<![\w])[−](?=\d)','menos ',t); t=re.sub(r'\s*→\s*',', ',t)
    t=re.sub(r'(\d)\s?°\s?(?:(\d+)\s?[′\'])?\s?([NSEO]\b)?(?!C)',lambda m:f"{m[1]} grados"+(f' {m[2]} minutos' if m[2] else '')+(' '+dict(N='norte',S='sur',E='este',O='oeste')[m[3]] if m[3] else ''),t)
    for a,b in {'2/3':'dos tercios','3/5':'tres quintos','1/10':'una décima parte','1/3':'un tercio'}.items(): t=re.sub(rf'(?<![\d/]){a}(?![\d/])',b,t)
    t=re.sub(r'\b([1-4])\.º',lambda m:ORDINAL[int(m[1])-1],t); t=re.sub(r'\b((?:1|20)\d\d?\d?)[a-e]\b',r'\1',t)
    t=re.sub(r'(?<=grados)(?=[a-z])',' ',t).replace('al menos 1;','a menos 1;')
    t=t.replace('George V. Taylor','George Taylor'); t=re.sub(r'\b(Alejo|Yúsuf) I\b',r'\1 primero',t); t=re.sub(r'\bs\. I\b','siglo primero',t); t=re.sub(r'\bo I(?=\s(?:d\.|después))','o uno',t); t=re.sub(r'\b(Grecia|Roma) \(I\)',r'\1, uno',t)
    t=re.sub(r'\b(Amaru|Berenguer|Bonifacio|Eduardo|Federico|Filipo|George|Hisham|Manuel|Martín|Muhammad|Sixto|Abás|Yusuf|Vaticano|al-Hakam|al-Rahm[aá]n|al-Walid) ([IVX]+)\b',lambda m:rey(re.match(r'(.+) (.+)',m[0])),t)
    t=re.sub(r'\b(la|una) (I{1,3}|IV|V)(?= (?:República|Internacional))',lambda m:m[1]+' '+ORDINAL[int(romano(re.match('(.+)',m[2])))-1][:-1]+'a',t)
    t=re.sub(r'\b(siglo) I\b',r'\1 primero',t); t=re.sub(r'(?<=[Tt]ítulo )([IVX]+)\b',romano,t)
    # Siglos y milenios
    t=t.replace('del V y, sobre todo, del IV milenio','del quinto y, sobre todo, del cuarto milenio')
    t=re.sub(r'\bsiglos? [IVXL]+(?:(?:,| y| o| al?|[-–]) ?(?:el |los )?[IVXL]+\b)*',lambda m:re.sub(r'\b([IVXL]+)\b',romano,re.sub(r'(?<=[IVXL])[-–](?=[IVXL])',' a ',m[0])),t)
    t=re.sub(r'\b([IVX]+)(?: y (el )?([IVX]+))? (?=milenio)',lambda m:' y '.join(ORDINAL[int(romano(re.match('(.+)',x)))-1] for x in (m[1],m[3]) if x)+' ',t)
    t=re.sub(r'(?<=milenios )([IVX]+) y ([IVX]+)\b',lambda m:' y '.join(romano(re.match('(.+)',x)) for x in m.groups()),t)
    t=re.sub(r'(?<=\b[de]el )([VX])\b|(?<=\bal )([VX])\b|(?<=\bel )([VX])\b',lambda m:romano(re.match('(.+)',m[0])),t)
    # Iniciales: no se leen (lo pidió Fran). En el texto de los temas va el nombre completo o sin ellas
    t=re.sub(r'(?<![\w.])(?:[A-ZÁÉ]\.[\s-]?){2,}(?=(?:de |von |van |Du |Mc)?[A-ZÁÉÍÓÚ][\w])','',t)   # «E. P. Thompson»: las iniciales no se leen; en los temas se escribe el nombre
    def inicial(m):   # no es inicial: «1,5 °C. Gana», «de la A a la E. La H», «Carlos V. En», «título I. La»
        a=t[:m.start()]; rey_=re.search(rf'({REYES}|{REINAS}) $',a) and m[1] in 'IVX'
        return m[0] if a.endswith('°') or re.search(r'(?<!\w)[a-záéíóúñ]+ $',a) or rey_ else ''
    t=re.sub(r'\b([A-ZÁÉÍÓÚ])\.\s(?=(?:de |von |van )?[A-ZÁÉÍÓÚ]\w)',inicial,t)
    t=re.sub(rf"\b({'|'.join(DELETREA)})\b",lambda m:' '.join(LETRA[x] for x in m[1]),t)
    t=re.sub(r'\b(?![IVXLCDM]+\b)[A-ZÑ]{3,}\b',lambda m:m[0].capitalize(),t)
    return re.sub(r'(?<=[a-záéíóú])/(?=[A-ZÁÉÍÓÚ])',' y ',t)
def despues(t):
    t=re.sub(r',?\s%(?!\w)',', en porcentaje',t)
    t=re.sub(r'\b(\d+)\.(\d+)\b',r'\1 punto \2',t)
    t=re.sub(r'\b(?:en|hacia) (\d+)[-–](\d+)\b',r'entre \1 y \2',t); t=re.sub(r'\bal (\d+)[-–](\d+)\b',r'al \1 o \2',t)
    t=re.sub(r'(?<=\bde )(\d+)[-–](\d+)\b',r'\1 a \2',t)
    t=re.sub(r'(?<![\w-])(\d+)[-–](\d+)\b',r'de \1 a \2',t)
    return re.sub(r'(?<=, )De (?=\d{3,4} a \d)','de ',t)
def hablar(t):
    if not AMPLIO: return dice(t)
    t=despues(dice(antes(t))); return t[0].upper()+t[1:]
def dice(t):
    t=re.sub(r'\d{1,3}(?:\u00a0\d{3}(?!\d))+(?= (\w+))',lambda m:letras(int(m[0].replace('\u00a0','')),bool(re.search('[aá]s$|^mujeres$',m[1]))),t)
    t=re.sub(r'(?<=\d)\u00a0(?=\d{3}(?!\d))','',t).replace('\u00a0%',' por ciento').replace('°C','grados')
    t=re.sub(r'\s+',' ',t).strip()
    t=re.sub(r' \((\d{4})(?: \[(\d{4})\])?\)',lambda m:f', {m[2] or m[1]},',t)       # Harvey (1969) -> Harvey, 1969,
    t=re.sub(r' \([^()]*\b\d{4}\b[^()]*\)','',t)                                      # (Capel, 1981; Santos, 2000) no se lee
    t=re.sub(r'\b(\d+)/(\d{4})\b',r'\1 de \2',t)
    # Reyes y papas: ordinal hasta el diez (Nicolás II, segundo) y cardinal después (Alfonso XIII, trece).
    t=re.sub(rf'\b({REYES}|{REINAS}) ([IVX]+)\b',rey,t)
    t=re.sub(r'\bXX Congreso\b','vigésimo Congreso',t); t=re.sub(r'(?<=\bsiglo )([IVX])\b',romano,t)
    t=re.sub(r'\b([IVXLC]{2,})\b',romano,t)
    t=re.sub(r'^(\d)\.(\d)\. ',r'\1 punto \2. ',t)
    for a,b in sorted(NOMBRES.items(),key=lambda x:-len(x[0])): t=re.sub(rf'(?<!\w){re.escape(a)}(?!\w)',b,t)
    t=t.replace('Júmbolt/Ríter','Júmbolt y Ríter').replace('«','').replace('»','')
    t=re.sub(r' ?[—–] ?',', ',t); t=re.sub(r' ?[()]',', ',t)
    for a,b in {'#MeToo':'Mi Tu','8M':'ocho eme','Tratado INF':'Tratado i ene efe','1.º de':'primero de','2.º de':'segundo de','3.º de':'tercero de','4.º de':'cuarto de'}.items(): t=t.replace(a,b)
    t=re.sub(r'(?<=\bde )(1\d{3})[-–](1\d{3})\b',r'\1 a \2',t); t=re.sub(r'\b(\d{1,2})[-–](\d{1,2}) de (?=[a-z]+bre|enero|febrero|marzo|abril|mayo|ju[nl]io|agosto)',r'del \1 al \2 de ',t); t=t.replace('?.','?').replace('!.','!')
    t=re.sub(r'\b(\d+),(\d+)\b',r'\1 coma \2',t); t=re.sub(r'\b(1\d{3})[-–](1\d{3})\b',r'De \1 a \2',t)
    t=re.sub(r',\s*([,.;:?!])',r'\1',t); t=re.sub(r'([;:.])\s*,',r'\1',t); t=re.sub(r'\s+',' ',t).strip(' ,'); t=re.sub(r', (\d{4}), \1\b',r', \1',t)
    return t if t[-1] in '.?!:;' else t+'.'
FILTRO='asetrate=19381,aresample=48000:resampler=soxr,atempo=1.2383,highpass=f=50,equalizer=f=115:t=q:w=0.9:g=4,equalizer=f=430:t=q:w=1.1:g=-3,equalizer=f=980:t=q:w=1.3:g=-3.5,equalizer=f=2900:t=q:w=0.9:g=4,equalizer=f=6200:t=q:w=0.9:g=4,treble=f=9000:g=2,deesser=i=0.25,acompressor=threshold=-20dB:ratio=2.2:attack=12:release=160,loudnorm=I=-16.5:TP=-1.5'
class Lee(HTMLParser):
    def __init__(s): super().__init__(); s.b=[]; s.p=None; s.fin=False; s.art=False; s.cap=None; s.sec=None; s.caps=[]; s.ampliar=False
    def handle_starttag(s,t,a):
        a=dict(a)
        if t=='details' and 'topic-extra' in (a.get('class') or ''): s.ampliar=True
        if s.ampliar: return   # «Para ampliar» no se lee
        if t=='article': s.art=True
        if t=='section':
            s.sec=a.get('id'); s.fin=s.fin or s.sec=='fuentes'
        if not s.art or s.fin or s.sec=='datos': return   # el cuadro de datos no se lee
        if t in('h2','h3','p','li') and s.p is None and 'topic-notice' not in (a.get('class') or ''): s.p=(t,[])
        if t=='table': s.p=('table',[]); s.celda=None
        if s.p and s.p[0]=='table' and t in('caption','th','td','tr'): s.p[1].append([t,''])
    def handle_endtag(s,t):
        if t=='details': s.ampliar=False
        if s.p and t==s.p[0]: s.b.append((t,s.p[1] if t=='table' else ''.join(s.p[1]),s.sec)); s.p=None
    def handle_data(s,d):
        if not s.p: return
        if s.p[0]=='table':
            if s.p[1] and s.p[1][-1][0]!='tr': s.p[1][-1][1]+=d.strip('\n')
        else: s.p[1].append(d)
def tabla(c):
    cab=[x for t,x in c if t=='th']; tit=next((x for t,x in c if t=='caption'),''); f=[]; celdas=[x for t,x in c if t=='td']; n=len(cab)
    for i in range(0,len(celdas),n): f.append(f'{cab[0]}: {celdas[i]}. '+' '.join(f'{cab[j]}: {celdas[i+j]}'+('' if celdas[i+j][-1] in '?!' else '.') for j in range(1,n)))
    return [f'Tabla. {tit}.' if tit else 'Tabla.']+f
def frases(t,mx=230):
    s=[]
    for x in re.split(r'(?<=[.?!;:]) (?=[A-ZÁÉÍÓÚÑ¿¡a-zé])',t):
        if s and len(s[-1])+len(x)<90: s[-1]+=' '+x
        else: s.append(x)
    return s
def tts():
    import sherpa_onnx as s; d=os.environ.get('VOZ','kokoro-multi-lang-v1_0')  # Kokoro 82M (Apache 2.0), voz española em_alex
    return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(kokoro=s.OfflineTtsKokoroModelConfig(model=d+'/model.onnx',voices=d+'/voices.bin',tokens=d+'/tokens.txt',data_dir=d+'/espeak-ng-data',lang='es'),num_threads=2)))
def recorta(x,sr):
    e=np.abs(x)>.008; i=np.flatnonzero(e)
    return x if not len(i) else x[max(0,i[0]-int(.02*sr)):i[-1]+int(.06*sr)]
def ronca(x,sr,rng=np.random.default_rng(3)):
    # Ronquera leve: pequeñas irregularidades de intensidad y algo de aire, solo donde hay voz.
    from scipy.signal import butter,sosfilt
    n=len(x); mod=sosfilt(butter(2,[28,62],'band',fs=sr,output='sos'),rng.normal(size=n)); mod/=mod.std()
    env=np.sqrt(np.maximum(sosfilt(butter(2,18,fs=sr,output='sos'),x**2),0))
    aire=sosfilt(butter(2,[1200,4200],'band',fs=sr,output='sos'),rng.normal(size=n)); aire/=aire.std()
    y=x*(1+.065*np.clip(mod,-2.2,2.2))+aire*env*.018
    return np.tanh(y*1.7)/1.7
def principal(n):
    pag=open(R+f'apuntes/tema-{n}.html',encoding='utf8').read(); l=Lee(); l.feed(pag); v=tts(); sr=24000
    tit=html.unescape(re.sub('<[^>]+>','',re.search(r'<h1>(.*?)</h1>',pag,re.S)[1]))
    sil=lambda s:np.zeros(int(s*sr)); out=[sil(.6)]; pos=len(out[0]); marcas=[]; textos=[]
    def di(t,vel=.91):
        nonlocal pos
        for f in frases(t):
            a=np.array(v.generate(f,sid=29,speed=vel).samples); a=recorta(a,sr); p=sil(.52 if f[-1] in '.?!' else .30); out.extend((a,p)); pos+=len(a)+len(p)
    def calla(s):
        nonlocal pos
        x=sil(s); out.append(x); pos+=len(x)
    di(f'Opógina. Tema {n}. {hablar(tit)}',.87); di('Audiolibro con voz sintética.'); calla(.9)
    for i,(t,x,s) in enumerate(l.b):
        if t in('h2','h3'): calla(1.0 if t=='h2' else .6)
        marcas.append(pos); trozos=[re.sub(r'\s+([.:])',r'\1',hablar(y)) for y in tabla(x)] if t=='table' else [hablar(x)]
        textos.append(' '.join(trozos))
        for y in trozos: di(y,.87 if t[0]=='h' else .91)
        calla(.55 if t[0]=='h' else .35)
    di('Fin del tema. La bibliografía está en la versión escrita.')
    x=ronca(np.concatenate(out),sr); os.makedirs(R+'assets/audio',exist_ok=True); sf.write('t.wav',x,sr)
    F=FILTRO; mp=R+f'assets/audio/tema-{n}.mp3'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','t.wav','-af',F+',afade=t=in:d=0.1','-ar','32000','-ac','1','-c:a','libmp3lame','-b:a','56k','-metadata',f'title=Tema {n}. {tit}','-metadata','artist=OPÓgina GEH (voz sintética)','-metadata','album=Audiolibros de Geografía e Historia',mp],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',mp])); k=d/len(x)
    caps=[[round(m*k,2),re.sub(r'\s+',' ',b[1]).strip()] for m,b in zip(marcas,l.b) if b[0]=='h2']
    json.dump(dict(duracion=round(d,1),capitulos=caps,bloques=[round(m*k,2) for m in marcas]),open(R+f'assets/audio/tema-{n}.json','w'),ensure_ascii=False)
    json.dump(textos,open('textos.json','w'),ensure_ascii=False); print('minutos',round(d/60,1),'MB',round(os.path.getsize(mp)/1e6,1),'bloques',len(marcas))
if __name__=='__main__': principal(int(sys.argv[1]))
