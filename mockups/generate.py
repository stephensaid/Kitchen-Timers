# Writes the mockup screens to mockups/source. Pictures: node scripts/render-images.mjs
import json,os
R=os.path.dirname(os.path.abspath(__file__))+'/source/'
os.makedirs(R,exist_ok=True)
P={'menu':'M3 6h18M3 12h18M3 18h18','plus':'M12 5v14M5 12h14','minus':'M5 12h14','x':'M6 6l12 12M18 6L6 18','reset':'M4 4v6h6M4.6 10A8 8 0 1 1 4 14','back':'M20 12H4M11 5l-7 7 7 7','edit':'M4 20h4L19 9l-4-4L4 16zM13 7l4 4','del':'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5','grip':'M5 9h14M5 15h14','mute':'M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6','gear':'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5','moon':'M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z','list':'M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1','play':'M8 5l11 7-11 7z','watch':'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l3 2M9 2h6M12 2v3M18 5l2 2'}
def ic(n,s=24,w=2): return f'<svg aria-hidden="true" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" style="flex: none; display: block"><path d="{P[n]}"></path></svg>'
L=dict(bg='#F3F5F9',card='#FFFFFF',ink='#1B1F27',sub='#565E6C',line='#DDE2EA',pri='#1565C0',on='#FFFFFF',soft='#DCE9F8',softink='#0D4A92',bar='#1565C0')
D=dict(bg='#12151B',card='#1F242D',ink='#EEF1F6',sub='#AAB3C1',line='#343B47',pri='#8FC0F8',on='#0B2747',soft='#29405C',softink='#D5E7FC',bar='#1A3F6B')
T=[('Tea','4 min','2:41','#2E7D32'),('Pasta','11 min','7:05','#EF6C00'),('Eggs','6 min','0:38','#F9A825'),('Rice','18 min','12:20','#6A1B9A'),('Bread proving','1 h 30 min','1:12:09','#00838F'),('Roast chicken','1 h 20 min','54:10','#C62828')]
B='border: 0; background: transparent; padding: 0; cursor: pointer; display: grid; place-items: center; text-decoration: none; '
def ib(n,label,c,href=None,sz=44,extra='',i=24):
    st=f'{B}width: {sz}px; height: {sz}px; border-radius: 50%; color: {c}; flex: none; {extra}'
    return f'<a href="{href}" aria-label="{label}" style="{st}">{ic(n,i)}</a>' if href else f'<button aria-label="{label}" style="{st}">{ic(n,i)}</button>'
def bar(c,title,back=False):
    return f'<header style="height: 60px; flex: none; display: flex; align-items: center; gap: 8px; padding: 0 8px; background: {c["bar"]}; color: #FFFFFF">'+(ib('back','Back','#FFFFFF','Main.dc.html') if back else ib('menu','Open menu','#FFFFFF','Menu.dc.html'))+f'<h1 style="margin: 0; font-size: 21px; font-weight: 500">{title}</h1></header>'
def card(c,t):
    n,d,r,col=t
    return f'<div style="height: 60px; flex: none; display: flex; align-items: center; background: {c["card"]}; border-radius: 10px; overflow: hidden; box-shadow: 0 1px 2px rgba(0,0,0,.16)"><div style="width: 7px; align-self: stretch; background: {col}"></div><div style="flex: 1; min-width: 0; padding-left: 12px"><div style="font-size: 16px; font-weight: 500; line-height: 20px; white-space: nowrap">{n}</div><div style="font-size: 13px; line-height: 17px; color: {c["sub"]}">{d}</div></div><div style="font-size: 27px; font-variant-numeric: tabular-nums; padding-right: 4px">{r}</div>'+ib('reset','Reset '+n,c['sub'])+ib('x','Cancel '+n,c['sub'])+'</div>'
def main(c,fab=True):
    return bar(c,'Timers')+f'<main style="flex: 1; display: flex; flex-direction: column; gap: 8px; padding: 12px">'+''.join(card(c,t) for t in T)+'</main>'+(fabb(c) if fab else '')
def fabb(c): return f'<a href="Start.dc.html" aria-label="Start a timer" style="position: absolute; right: 20px; bottom: 24px; width: 60px; height: 60px; border-radius: 18px; background: {c["pri"]}; color: {c["on"]}; display: grid; place-items: center; box-shadow: 0 4px 10px rgba(0,0,0,.3)">{ic("plus",30)}</a>'
def sheet(c,inner,close=True):
    return main(c,False)+(f'<a href="Main.dc.html" aria-label="Close" style="position: absolute; inset: 0; background: rgba(0,0,0,.5)"></a>' if close else '<div style="position: absolute; inset: 0; background: rgba(0,0,0,.5)"></div>')+f'<section style="position: absolute; left: 0; right: 0; bottom: 0; background: {c["card"]}; border-radius: 24px 24px 0 0; padding: 20px; display: flex; flex-direction: column">{inner}</section>'
def ext(c,big):
    s,w,h,f=(56,104,76,32) if big else (44,60,52,21)
    r=f'background: {c["soft"]}; color: {c["softink"]}; '
    return f'<div style="display: flex; align-items: center; justify-content: center; gap: {20 if big else 4}px">'+ib('minus','One minute less',c['softink'],None,s,r if big else '')+f'<button aria-label="Add 5 minutes" style="border: 0; cursor: pointer; font-family: inherit; {r}width: {w}px; height: {h}px; border-radius: {20 if big else 14}px; padding: 0"><span style="display: block; font-size: {f}px; font-weight: 500; line-height: 1.05">+5</span><span style="display: block; font-size: {15 if big else 13}px; line-height: 1.2">min</span></button>'+ib('plus','One minute more',c['softink'],None,s,r if big else '')+'</div>'
def one(c):
    return sheet(c,f'<div style="display: flex; align-items: flex-start; justify-content: space-between"><div style="width: 44px"></div><div style="text-align: center"><h1 style="margin: 0; font-size: 26px; font-weight: 500">Eggs</h1><div style="font-size: 16px; color: {c["sub"]}; margin-top: 2px">Time’s up</div></div>{ib("mute","Mute alarm",c["ink"])}</div><a href="Main.dc.html" style="align-self: center; margin: 26px 0 30px; width: 168px; height: 168px; border-radius: 50%; background: {c["pri"]}; color: {c["on"]}; text-decoration: none; display: grid; place-items: center; font-size: 34px; font-weight: 500">Stop</a>{ext(c,True)}<div style="height: 16px"></div>',False)
def many(c):
    rows=''.join(f'<div style="display: flex; align-items: center; gap: 8px; padding: 10px 0; border-top: 1px solid {c["line"]}"><div style="width: 7px; height: 44px; border-radius: 4px; background: {col}; flex: none"></div><div style="flex: 1; min-width: 0"><div style="font-size: 16px; font-weight: 500">{n}</div><div style="font-size: 13px; color: {c["sub"]}">{ago}</div></div>{ext(c,False)}<button style="border: 0; font: 500 16px Roboto, sans-serif; background: {c["pri"]}; color: {c["on"]}; height: 48px; width: 68px; border-radius: 24px; cursor: pointer; padding: 0">Stop</button></div>' for n,ago,col in [('Eggs','Just now','#F9A825'),('Tea','12 s ago','#2E7D32'),('Pasta','40 s ago','#EF6C00')])
    return sheet(c,f'<div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px"><h1 style="margin: 0; font-size: 24px; font-weight: 500">3 timers are up</h1>{ib("mute","Mute alarm",c["ink"])}</div>{rows}<a href="Main.dc.html" style="margin-top: 14px; height: 60px; border-radius: 30px; background: {c["pri"]}; color: {c["on"]}; display: grid; place-items: center; font-size: 20px; font-weight: 500; text-decoration: none">Stop all</a>',False)
def start(c):
    pre=''.join(f'<a href="Main.dc.html" style="display: flex; align-items: center; gap: 12px; height: 52px; border-radius: 10px; background: {c["bg"]}; color: {c["ink"]}; text-decoration: none; overflow: hidden; padding-right: 14px"><span style="width: 7px; align-self: stretch; background: {t[3]}"></span><span style="flex: 1; font-size: 16px; font-weight: 500">{t[0]}</span><span style="font-size: 16px; color: {c["sub"]}">{t[1]}</span><span style="color: {c["pri"]}">{ic("play",22)}</span></a>' for t in T[:5])
    st=lambda t,l,h:f'<button aria-label="{l}" onClick="{{{{ {h} }}}}" style="border: 0; cursor: pointer; height: 60px; padding: 0; border-radius: 16px; background: {c["soft"]}; color: {c["softink"]}; font: 500 22px Roboto, sans-serif">{t}</button>'
    val=lambda h,u:f'<div style="text-align: center"><div style="font-size: 32px; line-height: 38px; font-weight: 500; font-variant-numeric: tabular-nums">{{{{ {h} }}}}</div><div style="font-size: 14px; line-height: 18px; color: {c["sub"]}">{u}</div></div>'
    f='<div></div>'+st('−','One hour less','h1')+val('hours','hours')+st('+','One hour more','h2')+'<div></div>'+st('−5','Five minutes less','m1')+st('−1','One minute less','m2')+val('mins','min')+st('+1','One minute more','m3')+st('+5','Five minutes more','m4')
    return sheet(c,f'<div style="display: flex; justify-content: space-between; align-items: center"><h1 style="margin: 0; font-size: 22px; font-weight: 500">Start a timer</h1>{ib("x","Close",c["ink"],"Main.dc.html")}</div><div style="display: flex; flex-direction: column; gap: 8px; margin-top: 10px">{pre}</div><h2 style="font-size: 16px; font-weight: 500; margin: 20px 0 10px">Custom time</h2><div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px 8px; align-items: center">{f}</div><a href="Main.dc.html" style="margin-top: 16px; height: 54px; border-radius: 27px; background: {c["pri"]}; color: {c["on"]}; display: grid; place-items: center; font-size: 18px; font-weight: 500; text-decoration: none">Start</a>')
def sw(c,on): return f'<span aria-hidden="true" style="width: 48px; height: 28px; border-radius: 14px; flex: none; box-sizing: border-box; padding: 4px; display: flex; justify-content: {"flex-end" if on else "flex-start"}; background: {c["pri"] if on else "#7A8392"}"><span style="width: 20px; height: 20px; border-radius: 50%; background: #FFFFFF"></span></span>'
def menu(c):
    i=lambda n,t,h:f'<a href="{h}" style="display: flex; align-items: center; gap: 20px; height: 56px; padding: 0 20px; color: {c["ink"]}; text-decoration: none; font-size: 16px; font-weight: 500">{ic(n)}{t}</a>'
    return main(c)+f'<a href="Main.dc.html" aria-label="Close menu" style="position: absolute; inset: 0; background: rgba(0,0,0,.5)"></a><nav style="position: absolute; left: 0; top: 0; bottom: 0; width: 296px; background: {c["card"]}"><h1 style="margin: 0; height: 120px; box-sizing: border-box; padding: 0 20px 18px; display: flex; align-items: flex-end; gap: 12px; background: {c["bar"]}; color: #FFFFFF; font-size: 24px; font-weight: 500">{ic("watch",30)}Timers</h1><div style="padding: 8px 0">{i("list","Maintain timers","Maintain.dc.html")}{i("gear","Settings","Settings.dc.html")}<div style="height: 1px; background: {c["line"]}; margin: 8px 0"></div><button aria-pressed="false" style="border: 0; background: transparent; width: 100%; font: 500 16px Roboto, sans-serif; display: flex; align-items: center; gap: 20px; height: 56px; padding: 0 20px; color: {c["ink"]}; text-align: left">{ic("moon")}<span style="flex: 1">Dark mode</span>{sw(c,False)}</button></div></nav>'
def maintain(c):
    r=''.join(f'<div style="height: 60px; display: flex; align-items: center; background: {c["card"]}; border-radius: 10px; overflow: hidden; box-shadow: 0 1px 2px rgba(0,0,0,.16)"><div style="width: 7px; align-self: stretch; background: {t[3]}"></div>{ib("grip","Move "+t[0],c["sub"])}<div style="flex: 1; min-width: 0"><div style="font-size: 16px; font-weight: 500; line-height: 20px">{t[0]}</div><div style="font-size: 13px; line-height: 17px; color: {c["sub"]}">{t[1]}</div></div>{ib("edit","Edit "+t[0],c["sub"])}{ib("del","Delete "+t[0],c["sub"])}</div>' for t in T)
    return bar(c,'Maintain timers',True)+f'<main style="flex: 1; display: flex; flex-direction: column; gap: 8px; padding: 12px">{r}</main><button aria-label="Add a saved timer" style="border: 0; position: absolute; right: 20px; bottom: 24px; width: 60px; height: 60px; padding: 0; border-radius: 18px; background: {c["pri"]}; color: {c["on"]}; display: grid; place-items: center; box-shadow: 0 4px 10px rgba(0,0,0,.3)">{ic("plus",30)}</button>'
def settings(c):
    def row(t,s,on): return f'<button aria-pressed="true" style="border: 0; background: transparent; width: 100%; font-family: inherit; color: {c["ink"]}; text-align: left; display: flex; align-items: center; gap: 16px; padding: 16px"><span style="flex: 1"><span style="display: block; font-size: 16px; font-weight: 500">{t}</span><span style="display: block; font-size: 14px; line-height: 20px; color: {c["sub"]}">{s}</span></span>{sw(c,on)}</button>'
    box=f'background: {c["card"]}; border-radius: 12px; box-shadow: 0 1px 2px rgba(0,0,0,.16)'
    dots=''.join(f'<button aria-label="{n}" style="width: 44px; height: 44px; border-radius: 50%; border: {"3px solid "+c["ink"] if k==0 else "0"}; background: {h}; padding: 0"></button>' for k,(n,h) in enumerate([('Blue','#1565C0'),('Teal','#00796B'),('Green','#2E7D32'),('Orange','#C75000'),('Red','#C62828'),('Purple','#6A1B9A')]))
    return bar(c,'Settings',True)+f'<main style="flex: 1; display: flex; flex-direction: column; gap: 12px; padding: 12px"><div style="{box}; padding: 16px"><h2 style="margin: 0 0 14px; font-size: 16px; font-weight: 500">Theme colour</h2><div style="display: flex; justify-content: space-between">{dots}</div></div><div style="{box}">{row("Screen always on","Keeps the screen awake while the app is open",True)}</div><div style="{box}">{row("Auto stop alarm","The alarm goes quiet by itself. The sheet stays open.",True)}<div style="border-top: 1px solid {c["line"]}; display: flex; align-items: center; padding: 10px 16px"><span style="flex: 1; font-size: 16px">Ring for</span>{ib("minus","One second less",c["softink"],None,44,"background: "+c["soft"])}<span style="width: 72px; text-align: center; font-size: 18px; font-weight: 500">3 s</span>{ib("plus","One second more",c["softink"],None,44,"background: "+c["soft"])}</div></div></main>'
def empty(c): return bar(c,'Timers')+f'<main style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; padding-bottom: 60px"><div style="color: {c["pri"]}">{ic("watch",112,1.3)}</div><div style="font-size: 22px; font-weight: 500">Start a timer</div></main>'+fabb(c)
S=[('Main','Active timers',main,L,0,0),('Start','Start a timer',start,L,1,0),('OneExpired','One timer is up',one,L,2,0),('SeveralExpired','Several timers are up',many,L,3,0),('Empty','No timers running',empty,L,0,1),('Menu','Menu',menu,L,1,1),('Maintain','Maintain timers',maintain,L,2,1),('Settings','Settings',settings,L,3,1),('Dark','Active timers, dark mode',main,D,4,0),('DarkExpired','One timer is up, dark mode',one,D,4,1)]
LOGIC='''state = { t: 10 };
renderVals() {
const add = (n) => () => this.setState((s) => ({ t: Math.min(1439, Math.max(0, s.t + n)) }));
return { hours: Math.floor(this.state.t / 60), mins: String(this.state.t % 60).padStart(2, '0'), h1: add(-60), h2: add(60), m1: add(-5), m2: add(-1), m3: add(1), m4: add(5) };
}'''
boards={}
for f,t,fn,c,x,y in S:
    boards[f+'.dc.html']=dict(x=x*470,y=y*964,w=390,h=844,title=t,is_interactive=True)
    open(R+f+'.dc.html','w').write(f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{t}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500&amp;display=swap">
<style>
body{{margin:0}}
</style>
</helmet>
<div style="position: relative; width: 390px; height: 844px; box-sizing: border-box; overflow: hidden; display: flex; flex-direction: column; background: {c['bg']}; color: {c['ink']}; font-family: Roboto, sans-serif">
{fn(c)}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":844}}}}'>
class Component extends DCLogic {{
{LOGIC if f=='Start' else 'renderVals() { return {}; }'}
}}
</script>
</body>
</html>
''')
now='2026-12-31T20:46:00Z'
json.dump({"v":3,"createdOnFiles":{"v":1,"at":now},"title":"Timers app mockups","launch":{"view":"canvas"},"pages":[],"boards":boards,"order":list(boards),"notes":{},"designSystems":[]},open(R+'canvas.json','w'),indent=1)
