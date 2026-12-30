# Medias mensuales 1991-2020 a partir de los datos diarios de GHCN-Daily (NOAA)
import pandas as pd,numpy as np,json,sys
D='/home/claude/figs/datos/'
def normal(s,a=1991,b=2020):
    d=pd.read_csv(D+f'ghcn/{s}.csv',usecols=['DATE','ELEMENT','DATA_VALUE','Q_FLAG'],dtype={'DATE':str},low_memory=False); d=d[d.Q_FLAG.isna()&d.ELEMENT.isin(['TMAX','TMIN','PRCP','TAVG'])]
    d['y']=d.DATE.str[:4].astype(int); d['m']=d.DATE.str[4:6].astype(int); d=d[(d.y>=a)&(d.y<=b)]
    p=d.pivot_table(index=['y','m','DATE'],columns='ELEMENT',values='DATA_VALUE'); g=p.groupby(['y','m']); o={}
    t=pd.concat([g[c].mean().where(g[c].count()>=20) for c in('TMAX','TMIN')],axis=1).mean(axis=1,skipna=False)
    if t.count()<120 and 'TAVG' in p: t=g['TAVG'].mean().where(g['TAVG'].count()>=20)
    r=(g['PRCP'].mean().where(g['PRCP'].count()>=20))
    dm=np.array([31,28.25,31,30,31,30,31,31,30,31,30,31])
    T=t.groupby('m').mean()/10; R=r.groupby('m').mean()/10*dm; return [round(x,1) for x in T],[round(x) for x in R],int(t.groupby('m').count().min()),int(r.groupby('m').count().min())
if __name__=='__main__':
    import glob,os; N={}
    for f in sorted(glob.glob(D+'ghcn/*.csv')):
        s=os.path.basename(f)[:-4]
        try: N[s]=normal(s); print(s,round(np.mean(N[s][0]),1),sum(N[s][1]),N[s])
        except Exception as e: print(s,'ERR',e)
    json.dump(N,open(D+'normales.json','w'))
