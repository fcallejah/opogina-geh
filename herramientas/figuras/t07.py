from comun import *
def empleo(): mundo('7-empleo',ultimo('eagr'),[3,10,25,40,60],['#f3f0d7','#d6e2a8','#a3c978','#5f9f5a','#2f7450','#123d34'],['Menos de 3','3 a 10','10 a 25','25 a 40','40 a 60','Más de 60'],'Empleo en la agricultura','% de los ocupados que trabaja en el campo')
def hambre(): mundo('7-hambre',ultimo('hambre'),[5,10,20,30],['#8fc0a0','#f3e3a8','#eda85a','#d0512f','#6e1419'],['Menos de 5','5 a 10','10 a 20','20 a 30','Más de 30'],'Hambre en el mundo','% de la población que no come lo suficiente')
def thunen():
    A_=[(250,'#efe0a6','Ganadería extensiva','Los animales llegan andando.'),(205,'#d9c46a','Cereal en tres hojas','Un tercio en barbecho.'),(160,'#b5c96b','Cereal con pastos','Rotación más larga.'),(120,'#8dbb6a','Cereal sin barbecho','Cultivo intensivo.'),(82,'#3f7d4c','Bosque','Leña y madera: pesan mucho.'),(46,'#7fcf9a','Huerta y leche','Se estropean pronto.')]
    cx,cy=290,280; b=''.join(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{c}" stroke="#fff" stroke-width="2"/>' for r,c,_,_ in A_)+f'<circle cx="{cx}" cy="{cy}" r="17" fill="#c62828" stroke="#fff" stroke-width="2"/>'
    for i,(r,c,n,t) in enumerate([(17,'#c62828','Ciudad','El único mercado.')]+A_[::-1]): y=46+i*74; b+=rect(600,y-18,36,36,c,' stroke="#888"')+tx(650,y-1,n,23,V,w=700)+tx(650,y+23,t,19)
    guarda('7-thunen',1000,560,b,'Modelo de Von Thünen')
if __name__=='__main__': empleo(); hambre(); thunen()
