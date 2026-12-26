"""Makes page/data/ from tables/, slimmed down for the web page. One record per line, so a change shows as one changed line."""
import json,os,shutil
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
O=H+'/tables/'; D=H+'/page/data/'; os.makedirs(D,exist_ok=True)
shutil.copy(O+'lessons.json',D)
L=lambda n:json.load(open(O+n+'.json'))
SHORT={'Borderlands 1 to 4':'Borderlands','Doom 2016, Doom Eternal, Doom: The Dark Ages':'Doom','Real guns and ammunition to the middle of the 1980s':'Real guns',
'SYNTHETIK: Legion Rising':'SYNTHETIK','Metro 2033, Metro: Last Light, Metro Exodus':'Metro','The Binding of Isaac: Rebirth':'Binding of Isaac'}
def sh(g):
    if g in SHORT: return SHORT[g]
    for a in ('Call of Duty Zombies','Command & Conquer: Red Alert 3','Dead Space','Loadout','Resident Evil 4','Skillshot City','Unreal Tournament','Wolfenstein','Overwatch 2'):
        if g.startswith(a): return a.replace('Command & Conquer: ','')
    return g
KIND={'amp':'natural synergy','rule':'natural synergy'}
def dump(n,rows):
    with open(D+n+'.json','w') as f: f.write('[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in rows)+'\n]\n')
    print(n,len(rows),os.path.getsize(D+n+'.json')//1024,'KB')
S={}
for s in L('sightings'): S.setdefault(s['idea'],[]).append({k:v for k,v in dict(g=sh(s['game']),n=s['name_there'],x=s['numbers'],w=s['worked_out'],u=s['url'],d=s['version']).items() if v})
R={'yes':0,'maybe':1,'no':2}
M=L('mechanisms')
for m in M: m['r']=m['fit'].split(':')[0].split(' ')[0].split(',')[0]
M.sort(key=lambda m:(R[m['r']],-len({s['g'] for s in S[m['id']]}),m['name']))
dump('ideas',[{k:v for k,v in dict(id=m['id'],name=m['name'],topic=m['topic'],layer=m['layer'],part=m['part'],play=m['in_play'],gain=m['gain'],price=m['price'],fam=m['families'],above=m['from_above'],
  victim=m['victim'],works=m['works_with'],clash=m['clashes_with'],build=m['build'],see=m['see'],fair=m['fair'],changes=m['changes'],crowd=m['crowd'],fit=m['fit'],r=m['r'],breaks=m['breaks'],seen=S[m['id']]).items() if v not in (None,[],'')} for m in M])
N=['damage','pellets','rate','mag','reload','range','spread']
dump('guns',[{k:v for k,v in dict(g=sh(g['game']),n=g['gun'],f=g['family'],l=g['layer'],lv=g['level'],m=g['fire_mode'],of=g['variant_of'],st=g['starter'],p=g['plays'],raw=[g[k] for k in N],
  x=[g['x_'+k] for k in ('shot','rate','mag','reload','range')] if any(g['x_'+k] is not None for k in ('shot','rate','mag','reload','range')) else None,
  v=[g['v_'+k] for k in ('shot','rate','mag','reload','range')] if any(g['v_'+k] is not None for k in ('shot','rate','mag','reload','range')) else None,
  note=g['note'],u=g['url'],d=g['version']).items() if v is not None} for g in L('guns')])
dump('combinations',[dict(g=sh(c['game']),a=c['first'],b=c['second'],r=c['result'],k=KIND.get(c['kind'],c['kind']),h=c['found_how'],w=c['why_fun'],p=c['price'],u=c['url'],d=c['version']) for c in L('combinations')])
dump('pacing',[{k:v for k,v in dict(g=sh(p['game']),levels=p['levels'],choices=p['choices'],luck=p['fixed_or_random'],tools=p['luck_tools'],time=p['time_between'],run=p['run_length'],lost=p['lost_on_death'],catch=p['catch_up'],note=p['note'],u=p['url'],d=p['version']).items() if v} for p in L('pacing') if p['levels'] and (p['choices'] or p['lost_on_death'] or p['catch_up'] or p['time_between'])])
