# Coloca las figuras en los temas. FIG[tema] = [(apartado, archivo, alt, título, explicación, crédito, orden del párrafo)]
import re,sys
A='/home/claude/opogina-geh/apuntes/'; S='/home/claude/opogina-geh/assets/figuras/'
NE='Mapa de OPÓgina. Contornos: Natural Earth, dominio público. '; BK='Datos: Beck y otros (2018), clima de 1980-2016, <a href="https://doi.org/10.1038/sdata.2018.214" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.'; GH='Gráfico de OPÓgina. Datos diarios de GHCN-Daily, NOAA'; BM='Datos: Banco Mundial, CC BY 4.0'; INE='Datos: INE, Estadística Continua de Población'
FIG={
3:[('2.3','3-gradiente','Siete columnas del ecuador al polo con la altura de la vegetación, la lluvia anual y el tipo de suelo de cada medio','Del ecuador al polo, todo cambia a la vez.','La vegetación crece donde hay agua y calor. El suelo es el resultado de los dos. Compara la taiga y la sabana: llueve distinto, pero también se evapora distinto.','Esquema de OPÓgina con valores orientativos.',1),
('3','3-medios','Mapamundi con diez grandes medios naturales, de la selva ecuatorial al hielo polar','Los grandes medios del planeta.','Las bandas se repiten a los dos lados del ecuador. Se rompen en las costas orientales, en las montañas y donde soplan los monzones.','Mapa de OPÓgina, agrupando climas. '+BK,1),
('4','3-pisos','Montaña andina dividida en cinco pisos por altitud, con su temperatura y sus cultivos','Subir es como viajar hacia el polo.','Unos 0,6 °C menos cada 100 metros. En pocos kilómetros se pasa del cacao al glaciar, y las comunidades andinas han aprovechado siempre varios pisos a la vez.','Esquema de OPÓgina. Los límites de cada piso cambian según la latitud y la orientación.',1)],
4:[('1.1','4-circulacion','Globo terrestre con las fajas de presión, los vientos en superficie y las células de Hadley, Ferrel y polar','El motor de la atmósfera.','Donde el aire sube, llueve; donde baja, hay desierto. Los vientos se desvían por el giro de la Tierra.','Esquema simplificado de OPÓgina. Las fajas se mueven con las estaciones.',2),
('2.1','4-koppen','Mapamundi de los climas de Köppen-Geiger en quince colores','Los climas según Köppen-Geiger.','La primera letra dice el grupo: A tropical, B seco, C templado, D continental y E polar. La segunda y la tercera precisan la lluvia y la temperatura.','Mapa de OPÓgina. '+BK,1),
('2.3','4-climogramas','Seis climogramas: Singapur, Niamey, Tamanrasset, Roma, Valentia y Moscú','Seis climas en seis climogramas.','Cuando las barras quedan por debajo de la línea roja, el mes es seco. Atención a las escalas: no son iguales en todos.',GH+'; medias de 1961-1990 (Singapur, 1991-2020).',1),
('4.2','4-calentamiento','Barras de la temperatura media mundial de 1880 a 2025, cada vez más altas y más rojas','El planeta se calienta.','Los últimos años son los más cálidos de la serie. El límite de París se mide con medias de unos veinte años, así que un año por encima no significa que se haya superado.','Gráfico de OPÓgina. Datos: GISTEMP v4, NASA.',1)],
6:[('1.2','6-densidad','Mapamundi con la densidad de población de cada país','Un mundo muy mal repartido.','La media de un país engaña: en Egipto casi todos viven junto al Nilo, y en China, al este.',NE+BM+'.',1),
('2.2','6-transicion','Curvas de natalidad y mortalidad en las cinco fases de la transición demográfica','El modelo de la transición demográfica.','La población crece mucho porque la mortalidad baja antes que la natalidad. Es un modelo hecho con la historia de Europa, no una ley.','Esquema de OPÓgina con valores orientativos.',1),
('3.1','6-fecundidad','Mapamundi con el número de hijos por mujer de cada país','Más de la mitad de los países ya no llega al relevo.','Hacen falta unos 2,1 hijos por mujer para que una generación sustituya a otra. Las tasas más altas están en el Sahel y África central.',NE+BM+'.',1),
('3.2','6-piramides','Pirámides de población de Níger, de base muy ancha, y de Italia, más ancha en el centro','Dos países en dos momentos distintos.','En Níger, casi la mitad de la población tiene menos de 15 años. En Italia, uno de cada cuatro habitantes tiene 65 o más.','Gráfico de OPÓgina. '+BM+', con datos de la ONU.',1),
('4.2','6-crecimiento','Líneas de población del mundo, Asia, África y Europa de 1950 a 2100','El siglo XXI será africano.','La ONU calcula un máximo de unos 10 300 millones hacia 2084. Es una proyección: depende de lo que pase con la fecundidad.','Gráfico de OPÓgina. Datos: ONU, <em>World Population Prospects</em> 2024, vía Our World in Data, CC BY 4.0.',1)],
17:[('2.2','17-relieve','Mapa de relieve de la Península, Baleares y Canarias con el nombre de las principales unidades','Una meseta rodeada de montañas.','Fíjate en la forma de anfiteatro: las cordilleras cierran el paso al mar y por eso el interior es alto y seco.','Mapa de OPÓgina. Alturas: Terrain Tiles (SRTM y EU-DEM, entre otras), datos abiertos.',1),
('2.3','17-perfil','Corte del relieve de norte a sur, desde el Cantábrico hasta el Mediterráneo por Sierra Nevada','De mar a mar, por el centro.','La submeseta norte es unos 200 metros más alta que la sur. El corte pasa por el centro de la Península y no toca las cumbres más altas de la cordillera Cantábrica.','Perfil de OPÓgina. Alturas: Terrain Tiles, datos abiertos.',1),
('3.2','17-climas','Mapa de los climas de España según Köppen-Geiger, con Canarias en un recuadro','Los climas de España, según Köppen-Geiger.','Esta clasificación separa por números. No coincide del todo con la división escolar en oceánico, mediterráneo, de montaña y canario: buena parte del interior sale aquí como estepario.','Mapa de OPÓgina. '+BK,1),
('3.2','17-climogramas','Climogramas de A Coruña, Burgos, Sevilla, Palma, Almería y Gran Canaria','Seis lugares, seis ritmos.','Todos tienen el mínimo de lluvia en verano. Lo que cambia es cuánto llueve y cuánto frío hace en invierno.',GH+'; medias de 1991-2020.',3)],
19:[('1.2','19-evolucion','Área de la población española de 1971 a 2026, con la población extranjera destacada desde 2002','Crece gracias a quienes llegan.','La población de nacionalidad española apenas cambia desde 2010. Casi todo el aumento reciente es de nacionalidad extranjera.','Gráfico de OPÓgina. '+INE+', a 1 de enero.',1),
('2.1','19-densidad','Mapa de España por provincias con los habitantes por kilómetro cuadrado','Madrid y las costas, frente al interior.','Soria y Teruel no llegan a 10 habitantes por km²; Madrid ronda los 900.',NE+INE+'.',1),
('2.2','19-variacion','Mapa de España por provincias con el cambio de población entre 1975 y 2026','Quién gana y quién pierde desde 1975.','Quince provincias tienen hoy menos habitantes que entonces. Las que más pierden son Zamora, Ourense y Lugo; Guadalajara crece por la cercanía de Madrid.',NE+INE+'.',1),
('3.1','19-tasas','Líneas de natalidad y mortalidad en España de 1960 a 2024, que se cruzan hacia 2015','Más muertes que nacimientos.','Desde 2015, casi todos los años mueren más personas de las que nacen. El pico de 2020 es la pandemia.','Gráfico de OPÓgina. '+BM+'.',1),
('3.3','19-piramides','Pirámides de población de España en 1975 y en 2026','De pirámide a peonza.','El escalón más ancho de 1975, el de los niños, es hoy el de quienes rondan los 50 años.','Gráfico de OPÓgina. '+INE+'.',1)],
}
def pon(n):
    f=A+f'tema-{n}.html'; s=open(f,encoding='utf8').read(); s=re.sub(r'<!-- fig-geo --><figure.*?</figure><!-- /fig-geo -->\n?','',s,flags=re.S)
    for ap,a,alt,t,e,c,k in FIG[n]:
        w,h=re.search(r'viewBox="0 0 (\d+) (\d+)"',open(S+a+'.svg',encoding='utf8').read()).groups()
        g=f'<!-- fig-geo --><figure class="topic-figure art-figure">\n<img src="../assets/figuras/{a}.svg" width="{w}" height="{h}" loading="lazy" alt="{alt}">\n<figcaption><strong>{t}</strong> <span>{e}</span> <small>{c}</small></figcaption>\n</figure><!-- /fig-geo -->\n'
        art=s.index('<article'); m=re.compile(rf'<h[23][^>]*>\s*{re.escape(ap)}\. ').search(s,art); assert m,(n,ap); i=m.end(); p=i
        nx=re.compile(r'<h[23]').search(s,i); lim=nx.start() if nx else len(s)
        for _ in range(k):
            q=re.compile(r'</(?:p|ul|ol)>\s*').search(s,p)
            if not q or q.start()>lim: break
            p=q.end()
        s=s[:p]+g+s[p:]
    open(f,'w',encoding='utf8').write(s); print(n,len(FIG[n]))
if __name__=='__main__':
    for n in map(int,sys.argv[1:] or FIG): pon(n)
