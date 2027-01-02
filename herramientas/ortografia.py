# Revisión ortotipográfica según la RAE: python3 herramientas/ortografia.py (avisa) o con --corrige (aplica).
# Los textos literales de los exámenes (lectura, apartados) no se tocan, ni los títulos oficiales del temario.
import re, sys, glob, os
from pathlib import Path
R = Path(__file__).resolve().parent.parent
corrige = '--corrige' in sys.argv

# Títulos de obras: en cursiva. En data/ se marcan _así_ y banco.js los pinta con <em>.
OBRAS = [t for t in '''Calavera con un cigarrillo encendido|Pirámide de calaveras|In ictu oculi|Historia de las Indias|Demócrates segundo o De las justas causas de la guerra contra los indios|Judit decapitando a Holofernes|Judit I|Judit y Holofernes|Alma condenada|Estudio según el retrato del papa Inocencio X de Velázquez|El grito|Historia de la guerra del Peloponeso|El tránsito de la Virgen|Una moderna Olympia|Olympia|Venus de Urbino|Dios mío, ayúdame a sobrevivir a este amor mortal|Masacre en Corea|El 3 de mayo en Madrid o Los fusilamientos|La ejecución del emperador Maximiliano|Informe de la Sociedad Económica de Madrid en el expediente de Ley Agraria|Costanza Bonarelli|Bodegón con flores, copa de plata dorada, almendras, frutos secos, dulces, panecillos, vino y jarra de peltre|Madrid desde Torres Blancas|Lluvia, vapor y velocidad. El gran ferrocarril del Oeste|Perros en traílla|White Center (Yellow, Pink and Lavender on Rose)|Gran Memorial|Metrópolis|Los burgueses de Calais|Capricornio|The Times|El País|Diario de Sesiones|Los desposorios místicos de santa Catalina|Isabel II, 2|El fin de Parzival, según una idea de Salvador Dalí|El fin de Parzival|La Virgen niña dormida|Escena de prisión|Los desastres de la guerra|Ciencia y caridad|Liber Peregrinationis|Liber Sancti Iacobi|Homenaje al Gernika de Picasso|Guernica|Clausula de unctione Pippini|La Pudicia|La Modestia|El beso|Emigrante, |Cloto, |No solo Wolframio. Galicia, campo de juego de las redes de inteligencia durante la segunda Guerra Mundial|El profeta|El rapto de Proserpina|Cándido, |El 18 Brumario de Luis Bonaparte|El lavatorio|Venus de Milo con cajones|La incredulidad de santo Tomás|La duda de santo Tomás|De bello rustico valentino|Magdalena penitente|El pleito insular|Juguetes del viento|Historia de la conquista de las siete islas de Gran Canaria|Informes consulares británicos sobre Canarias (1856-1914)|Historia del Arte en Canarias|Vista del jardín de la Villa Medici en Roma|Vista del jardín de la Villa Medici de Roma con la estatua de Ariadna|La tarde|El mediodía|Contra las hordas ladronas y asesinas de los campesinos|La llave de los campos|La condición humana|El desembarco de Alhucemas|Bodegón con cacharros|Autorretrato ante el caballete|La guerra de Jugurta|La montaña Sainte-Victoire|Ecce Homo de|Ecce Homo, 1684|Pozo de Moisés|Memoria sobre educación pública|La túnica rosa|Centro y periferia. Sistema-mundo|Ensayos, libro|Time del|Stolperstein|Ostpolitik|baby boom|oppida|tetrapylon|badlands|horst|graben'''.split('|')]
OBRAS.sort(key=len, reverse=True)
def cursiva(t):
    for o in OBRAS:
        nucleo = re.sub(r'(, 2|, 1684|, libro| del?|, )$', '', o); cola = o[len(nucleo):]
        t = re.sub(rf'(?<![_\w])(«?){re.escape(nucleo)}(»?)(?![_\w])(?={re.escape(cola)})', lambda m: f'_{nucleo}_', t)
    # Una obra citada dentro de otra ya marcada no se marca dos veces.
    return re.sub(r'_([^_]*)_([^_ ][^_]*)_([^_]*)_(?=[\s.,;:)»]|$)', r'_\1\2\3_', t) if '__' in t else t

def cifras(t):
    # 1.000 -> 1000 y 25.000 -> 25 000: junto hasta cuatro cifras; desde cinco, con espacio que no se parte. No toca escalas ni horas.
    def f(m):
        return m[0].replace('.', '\u00a0')
    t = re.sub(r'(?<![\d.,/])\d{1,3}(?:\.\d{3})+(?![\d/]|\.\d)', f, t)
    def g(m):
        x = re.sub('[ \u00a0]', '', m[0]); return x if len(x) == 4 else re.sub('[ \u00a0]', '\u00a0', m[0])
    t = re.sub(r'(?<![\d.,\u00a0/])(?<!\d )\d{1,3}(?:[ \u00a0]\d{3})+(?!\d)', g, t)
    return re.sub(r'(?<=\d) (?=%)', '\u00a0', t)

def voces(t):
    for a, b in ((r'\bGuerra Civil\b(?! y las relac)', 'guerra civil'), (r'(?<=[a-z,] )Cordillera (?=Cant|Cost)', 'cordillera '), (r'(?<=la )Guerra (?=de Secesión|de la Independencia)', 'guerra '),
                 (r'Constitución Española de 1978', 'Constitución española de 1978'), (r'\bReserva de la Biosfera\b', 'reserva de la biosfera'), (r'(?<=[a-z,;:»] )Modernismo\b', 'modernismo'), (r'(?<=[a-z,;:»] )Manierismo\b', 'manierismo'), (r'(?<=[a-z,;:»] )Neoclasicismo\b', 'neoclasicismo'), (r'islas británicas', 'islas Británicas'), (r'rechazó el Tratado\b', 'rechazó el tratado'), (r'rey de Romanos', 'rey de romanos'), (r'(\d) ?º ?C\b', '\\1\u00a0°C'), (r'(?<=[a-z.»] )El Rey (?=sancionó|es|propone|nombra)', 'El rey '), (r'(?<=: )el Rey ', 'el rey ')):
        t = re.sub(a, b, t)
    return t

cambios = []
def nota(f, a, b):
    if a != b: cambios.append((os.path.relpath(f, R), a.strip()[:150], b.strip()[:150]))
    return b

def pagina(f):
    s = f.read_text(encoding='utf8'); partes = re.split(r'(?s)(<(?:script|style)\b.*?</(?:script|style)>|<h[1-3]\b.*?</h[1-3]>|<title>.*?</title>|<em>.*?</em>|<nav\b.*?</nav>|<[^>]+>)', s); fuentes = False; fuera = f.name in ('index.html', 'frecuencias.html')
    for i, p in enumerate(partes):
        if i % 2:
            if 'id="fuentes"' in p: fuentes = True
            continue
        if not p.strip(): continue
        n = cifras(p) if not fuentes else p
        if not fuentes and not fuera: n = voces(n)
        partes[i] = nota(f, p, n)
    n = ''.join(partes)
    if corrige and n != s: f.write_text(n, encoding='utf8')

for f in [*R.glob('*.html'), *R.glob('guias/*.html'), *R.glob('apuntes/*.html')]: pagina(f)
f = R / 'data/practicas.js'; s = f.read_text(encoding='utf8'); fin = []
literal = False
for linea in s.split('\n'):
    m = re.match(r'(\s+)(solucion|alt|texto|credito): (".*)$', linea)
    if m and m[2] != 'credito':
        v = voces(cifras(m[3])); v = cursiva(v) if m[2] == 'solucion' else v; linea = nota(f, linea, f'{m[1]}{m[2]}: {v}')
    fin.append(linea)
if corrige: f.write_text('\n'.join(fin), encoding='utf8')
for f in sorted(Path('/home/claude/pautas').glob('[1-9].txt')):   # guías: se regeneran con haz.py
    s = f.read_text(encoding='utf8'); n = '\n'.join(l if l.startswith('@') else nota(f, l, voces(cifras(cursiva(l)))) for l in s.split('\n'))
    if corrige: f.write_text(n, encoding='utf8')
if __name__ == '__main__':
    print(len(cambios), 'cambios' if corrige else 'avisos')
    for c in cambios: print(*c, sep='\n   ')
