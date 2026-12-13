

import { eraOf, englishEraOf, ERA_NOTES, ERA_NOTES_EN } from "./era";
import { zhIncludes } from "./i18n/t2s";

export function mountYearbook(root, signal) {
let E,P,T,L,S,H,R
const ref='main'
const $=s=>root.getElementById(s),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
let en=false,y=756,tab=0,mo=-1,mode=0,loc='',who='',q='',pins=[],pMode=0
const tr=(a,b)=>en?b:a, name=i=>P[i]?P[i][+en]:i,place=l=>en?L[l]?.[0]||l:l
const month=n=>!n?tr('月未詳','Unplaced'):tr('正 二 三 四 五 六 七 八 九 十 十一 十二'.split(' ')[n-1]+'月','M'+n)
const btn=(label,act,cl='',a='')=>'<button class="'+cl+'" data-do="'+esc(act)+'" '+a+'>'+label+'</button>'
const pick=(label,act,on,cl='')=>btn(label,act,cl+(on?' on':''),'aria-pressed="'+!!on+'"')
const site='https://jadexuan155229-dot.github.io/eight-thousand-miles-away-wiki/'
function scene(){
 let seed=88,r=()=>((seed=seed*16807%2147483647)/2147483647)
 let out='<svg aria-hidden="true" viewBox="0 0 1160 230" preserveAspectRatio="xMaxYMid slice"><defs><linearGradient id="air" x2="0" y2="1"><stop stop-color="var(--sky)"/><stop offset="1" stop-color="var(--mist)"/></linearGradient><linearGradient id="hill" x2="0" y2="1"><stop stop-color="var(--mount)"/><stop offset="1" stop-color="var(--sky)"/></linearGradient><filter id="grain"><feTurbulence baseFrequency=".56" numOctaves="3" stitchTiles="stitch"/></filter></defs><rect width="1160" height="230" fill="url(#air)"/><circle fill="var(--spot)" cx="947" cy="73" r="39"/>'
 for(let j=0;j<5;j++){
 let points=[],base=[110,127,156,175,206][j],val=0
 for(let x=0;x<=1160;x+=2){val=val*.91+(r()-.5)*5;let v=base+val+16*Math.sin(x/70+j*3)+10*Math.cos(x/27+j)+4*Math.sin(x/11+j)-Math.max(0,1-Math.abs(x-[690,1080,550,1140,480][j])/135)*58
 points.push([x,Math.round(v)])}
 out+='<g opacity="'+(.32+j*.16)+'"><path d="M'+points.join(' ')+' L1160 230 H0Z" fill="'+(j>2?'var(--bg)':'url(#hill)')+'" stroke="var(--light)" stroke-width=".7"/>'
 let h=''
 for(let [x,v] of points){if(r()<.45)h+='M'+x+' '+v+'l-'+Math.round(4+r()*20)+' '+Math.round(5+r()*26);if(j>=3&&r()<.34){let n=2+r()*9;out+='<path fill="var(--bg)" d="M'+x+' '+(v-n)+'l-2 '+(n+2)+'h4Z"/>'}}
 out+='<path d="'+h+'" stroke="var(--light)" opacity=".18" stroke-width=".6"/></g>'
 }
 for(let j=0;j<8;j++)out+='<path d="M0 0q6 -1 10 4q3 -5 9 -6" transform="translate('+(726+r()*100)+' '+(35+r()*40)+') scale('+(r()*.6+.35)+')" fill="none" stroke="var(--sky)" stroke-width="1.8"/>'
 return out+'<rect width="100%" height="100%" filter="url(#grain)" opacity=".09"/></svg>'
}
let art=scene()
const yearly=()=>E.filter(e=>e.y===y),unc=e=>!e.m||e.f
const years=Array.from({length:86},(_,i)=>715+i)
function era(){
 const note=tr(ERA_NOTES[y],ERA_NOTES_EN[y])
 const title=y===756?tr('天寶十五載 ／ 至德元載','Tianbao 15 / Zhide 1'):tr(eraOf(y),englishEraOf(y))
 return title+(note?' · '+note:'')
}
const yearPicker=()=>'<select id="yearPick" aria-label="'+tr('選年','Choose year')+'">'+years.map(n=>'<option '+(y===n?'selected':'')+'>'+n+'</option>').join('')+'</select>'+(y!==756?btn('‹ 756','yr756'):'')
let waveData=[]
function waveIds(){return tab===4?(focusEcho?[focusEcho]:showAll?[]:pins):scope?pins:[]}
function ribbon(){
 const ids=waveIds()
 waveData=years.map(n=>[n,0,0])
 for(let e of E)if(inScope(e))waveData[e.y-715][1]++
 for(let r of R)if(echoGroup(r)===0&&(!ids.length||ids.some(i=>touches(r,i))))waveData[r[2]-715][2]++
 let peak=Math.max(1,...waveData.flatMap(a=>a.slice(1)))
 let labels=waveData.map(([n,a,b])=>n+' · '+tr('紀事 ','Events ')+a+' / '+tr('餘波 ','Echoes ')+b)
 let ticks=[715,725,735,745,755,765,775,785,795,800].map(n=>'<span style="left:'+((n-714.5)/86*100)+'%">'+n+'</span>').join('')
 let cols=waveData.map(([n,a,b],j)=>'<button type="button" class="pole'+(y===n?' chosen':'')+'" data-wave="'+n+'" data-do="wave'+n+'" aria-label="'+labels[j]+'" tabindex="'+(n===y?0:-1)+'" aria-current="'+(n===y)+'"><i style="height:'+(a*50/peak)+'%"></i><b style="height:'+(b*50/peak)+'%"></b></button>').join('')
 let all=tr('天下','All'),names=ids.map(name).join(' · ')||all
 return '<section class="duet"><div class="between"><div class="duetTitle">'+tr('事與餘響','Events & Echoes')+'</div><div class="filters">'+(!pins.length?btn(tr('試看闵方城 ›','Try Min Fangcheng ›'),'minwave','edge'):btn(tr('清除留觀','Clear list'),'clearPins','edge'))+'</div></div><div class="waveKey"><span class="gold">\u2191 '+tr('紀事','Events')+' · '+(scope===2?tr('共見','Together'):scope?pins.map(name).join(' · '):all)+'</span><span class="jade">\u2193 '+tr('餘波','Echoes')+' · '+names+'</span></div><div class="wavePlot"><div class="waveScale"><span>'+peak+'</span><span>0</span><span>'+peak+'</span></div><div class="waveField"><div class="waveGrid" id="waveGrid">'+cols+'</div><div class="waveTicks">'+ticks+'</div></div></div><div class="between"><div id="waveRead">'+waveRead(y)+'</div><small>'+tr('點柱翻年 · 點數字讀條目','Pick a year · Select a count to read')+'</small></div><details><summary>'+tr('如何讀圖','Reading the chart')+'</summary><p class="hint">'+tr('上下同尺度，峰值隨篩選調整。向上計年表條目，向下計與震源同年或其後的作者按。多條人物線可述及同一件事，前緣與未定年另見餘波。共見只限上圖，下圖按任一留觀人物關聯。','Both halves share a scale fitted to the selection. Above, chronology entries. Below, author notes in or after the source year. Several threads may describe one event. Earlier and undated notes remain in Aftershocks. Together applies only above. Below, any selected person matches.')+'</p></details></section>'
}
function waveRead(n){
 let [,a,b]=waveData[n-715]
 return '<strong class="red">'+n+'</strong> '+btn(tr('紀事 ','Events ')+a+' ›','readA'+n,'gold')+btn(tr('餘波 ','Echoes ')+b+' ›','readB'+n,'jade')
}
function wireWave(){
 let g=$('waveGrid')
 g.onpointerover=e=>{let n=e.target.dataset.wave;if(n)$('waveRead').innerHTML=waveRead(+n)}
 g.onpointerleave=()=>{$('waveRead').innerHTML=waveRead(y)}
 g.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();let n=y+(e.key==='ArrowLeft'?-1:1);if(n>=715&&n<=800){action('wave'+n);$('waveGrid').querySelector('.chosen').focus({preventScroll:true})}}}
}
let echoType=0,focusEcho='',showAll=false
const subjects={lvdingyi755:['lvdingyi'],minsi765:['minfangcheng'],yisheng765:['minfangcheng'],xizhong760:['minfangcheng'],leitai757:['lifei','qiuhong'],daguangming739:['luyuming']}
const touches=(r,i)=>r[1]===i||subjects[r[0]]?.includes(i)
const echoGroup=r=>!r[2]?2:r[2]<H[r[0]][0]?1:0
const echoes=(k=echoType,n=y,ids=focusEcho?[focusEcho]:showAll?[]:pins)=>R.filter(r=>echoGroup(r)===k&&(k===2||r[2]===n)&&(!ids.length||ids.some(i=>touches(r,i))))
function echoButton(i){
 let a=echoes(0,y,[i]).length
 return a?'<br>'+btn(tr('餘波 ','Echoes ')+a+' ›','echo:'+i,'link'):''
}
function echoAside(){
 let a=echoes(0,y,pins),b=echoes(1,y,pins)
 if(!a.length&&!b.length)return ''
 return '<section><h3>'+tr('餘波 · 作者按','Aftershocks · Author’s notes')+'</h3><p class="hint">'+tr(pins.length?'與留觀人物相關，另計。':'另讀此年的人與事。',pins.length?'Linked to your list, counted separately.':'Read the year through author annotations.')+'</p>'+btn(tr('同年及其後','Same year or later')+' · '+a.length+' ›','echo:','link')+(b.length?'　'+btn(tr('前緣','Earlier ties')+' · '+b.length+' ›','prior','link'):'')+'</section>'
}
function echoView(){
 let ids=focusEcho?[focusEcho]:showAll?[]:pins, rows=echoes(),k=echoType
 let html='<h2>'+tr('餘波','Aftershocks')+'　<small>'+tr('作者按 · 小說設定','Author’s notes · Fiction')+'</small></h2><p class="hint">'+tr('按人物線索與所繫事件對讀，另列於紀事之外。同年不判先後。前緣涉及後文，未定年合列全卷。','Read each thread against its source event. Notes are separate from events. Same-year order is open. Earlier ties reveal later events. Undated notes span the archive.')+'</p>'
 if(pins.length)html+='<div class="filters">'+pick(tr('全卷人物','Everyone'),'ef:all',!ids.length,'filled')+pick(tr('留觀所繫','Following'),'ef:',!showAll&&!focusEcho,'filled')+pins.map(i=>pick(name(i),'ef:'+i,focusEcho===i,'filled')).join('')+'</div><p class="hint">'+tr('留觀按人物線或事件主角擇一匹配。「共見」僅篩紀事。','Matches a person’s thread or a source subject. Shared mentions apply only to events.')+'</p>'
 html+='<div class="filters">'+[tr('同年及其後','Same year or later'),tr('前緣','Earlier ties'),tr('未定年 · 全卷','Undated · all years')].map((s,i)=>pick(s+' · '+echoes(i).length,'ek'+i,k===i,'filled')).join('')+'</div>'
 if(!rows.length)return html+'<div class="empty">'+tr('此欄暫無記錄。','No notes for this selection.')+(k===2?'':adjacent(n=>echoes(k,n).length))+'</div>'
 for(let key of uniq(rows.map(r=>r[0])).sort((a,b)=>H[a][0]-H[b][0])){
 let [sy,sm,zh,eng]=H[key], group=rows.filter(r=>r[0]===key).sort((a,b)=>(a[3]||13)-(b[3]||13))
 html+='<div class="source"><small>'+tr('震源','Source')+'　'+sy+' · '+month(sm)+'　'+(k===2?'':sy===y?tr('同年','Same year'):k?tr('此前 '+(sy-y)+' 年',(sy-y)+' years earlier'):tr('此後 '+(y-sy)+' 年',(y-sy)+' years later'))+'</small><div class="between"><strong>'+esc(tr(zh,eng))+'</strong>'+btn(tr('讀 '+sy+' 年紀事 ›','Read '+sy+' ›'),'source'+sy,'link')+'</div></div>'
 html+=group.map(r=>'<article class="'+(pins.includes(r[1])?'marked':'')+'"><div class="side">'+(k===2?'—':month(r[3]))+'<small>'+(r[4]||'')+'</small></div><div><strong class="jade">'+name(r[1])+'</strong>　<small>'+esc(r[9+Number(en)]||'')+'</small><p>'+esc(r[5+Number(en)])+'</p><small>'+[r[7]?tr('年表外','Outside chronology'):'',r[8]?tr('草稿','Draft'):''].filter(Boolean).join(' · ')+'</small></div></article>').join('')
 }
 return html
}
function adjacent(test){
 let left=years.filter(n=>n<y&&test(n)).pop(),right=years.find(n=>n>y&&test(n))
 return '<div class="filters">'+(left?btn('‹ '+left,'yr'+left,'link'):'')+(left||right?'<small>'+tr('鄰近有記之年','Nearest years with records')+'</small>':'')+(right?btn(right+' ›','yr'+right,'link'):'')+'</div>'
}

function dateNote(e){
 return !e.m?tr('月未詳','Month unknown'):[ '',e.y===756?tr('六七月間','Months 6–7'):tr('九至十月間','Months 9–10'),tr('月份推定','Inferred month'),tr('暫繫於此','Tentative dating'),tr('月份待核','Month to verify'),tr('月份不詳，暫繫於此','Month unknown · provisional placement')][e.f]
}
const total=(arr,test)=>arr.filter(test).length
function render(){
 let a=pool(),h=total(a,e=>e.h)


 $('top').innerHTML='<div class="hero">'+art+'<div class="heroText"><div class="kicker">'+tr('年 度 檔 案　／　715 – 800','ANNUAL ARCHIVE　 /　 715 – 800')+'</div><h1>'+tr('是歲','Yearbook')+' <i>'+y+'</i></h1><div class="era">'+era()+'</div><nav>'+btn('‹ '+tr('前歲','Prev'),'yr'+(y-1),'',y===715?'disabled':'')+yearPicker()+btn(tr('後歲','Next')+' ›','yr'+(y+1),'',y===800?'disabled':'')+'</nav></div></div>'+ribbon()+'<div class="strip"><div class="between"><div>'+(scope?tr('留觀紀事','Selected entries'):tr('是歲紀事','Annual record'))+'　'+a.length+' <small>'+tr('條','entries')+'</small></div><div class="sub"><i class="dot"></i>'+tr('史實','History')+' '+h+'<i class="dot" style="background:var(--jade)"></i>'+tr('小說','Fiction')+' '+(a.length-h)+'　'+btn(tr('全年','All months'),'mo-1',mo<0?'gold':'')+'</div></div><div class="bars">'+[1,2,3,4,5,6,7,8,9,10,11,12,0].map(m=>{
 let b=a.filter(e=>(e.m||0)===m),v=total(b,e=>e.h),max=Math.max(1,...Array.from({length:13},(_,i)=>total(a,e=>(e.m||0)===i))),title=month(m)+' · '+tr('史實','History')+' '+v+' / '+tr('小說','Fiction')+' '+(b.length-v)
 return btn('<span>'+b.length+'</span><i><b style="height:'+((b.length-v)/max*100)+'%"></b><b style="height:'+(v/max*100)+'%"></b></i>'+(m?tr(month(m).slice(0,-1),m):tr('未詳','?')),'mo'+m,'bar'+(mo===m?' on':''),'title="'+title+'" aria-label="'+title+'" aria-pressed="'+(mo===m)+'"')
 }).join('')+'</div></div>'
 wireWave();$('yearPick').onchange=e=>action('yr'+e.target.value);$('watch').innerHTML=roster()+scopePanel();$('index').innerHTML='<div class="tabs">'+[tr('紀事','Events'),tr('人間','People'),tr('山河','Places'),tr('編制','Posts'),tr('餘波','Aftershocks')].map((s,i)=>pick(s,'tab'+i,i===tab)).join('')+'<small style="margin-left:auto">'+tr('點月份查紀事 · 左右鍵翻年','Select a month for events · \u2190 → to turn the year')+'</small></div>'

 $('foot').innerHTML=btn(tr('凡例與資料來源','Notes & sources'),'note','gold')
 draw()
}
function posts(){return T.filter(t=>(!P[t[0]][2]||P[t[0]][2]<=y)&&(!t[1]||t[1]<=y)&&(!t[3]||t[3]>=y)&&(!P[t[0]][3]||P[t[0]][3]>=y))}
const byYear=(a,b)=>(P[a][2]||9999)-(P[b][2]||9999)
function people(){
 let s=new Set([...yearly().flatMap(e=>e.c),...posts().map(t=>t[0]),...Object.keys(P).filter(i=>P[i].slice(2).includes(y))])
 return [...s].sort(byYear)
}
function age(i){let [, ,b,d]=P[i];return b>y?tr('未生','Not yet born'):d&&d<y?tr('歿後 '+(y-d)+' 年',(y-d)+' yr after death'):b===y?tr('是歲生','Born'): (d===y?tr('是歲歿 · ','Died · '):'')+(b?tr('年差 ','Diff. ')+(y-b):tr('生年未詳','Birth unknown'))}
const person=(i,sub='')=>btn('<span>'+name(i)+(sub?'<br><small>'+sub+'</small>':'')+'</span><small>'+age(i)+'</small> ›','who'+i,'person'+focusStyle(i))
const uniq=a=>[...new Set(a)]
const kind=k=>tr(k,({'正授':'Substantive','无名目':'Unofficial','代领':'Deputising','充任':'Appointed','差遣':'Assignment','署理':'Acting','停职':'Suspended','兼领':'Concurrent','暂任':'Temporary'})[k]||k)
// Draft status is independent of unknown or inferred dates.
function review(t, compact = false) {
 const {draft, zh, en: english} = t[10]
 if (compact && !draft) return ''
 const note = tr(zh, english)
 const flag = draft ? '<strong class="red" data-draft>'+tr('待核','Pending review')+'</strong>' : ''
 return flag || note ? '<div class="sub">'+[flag, note && esc(note)].filter(Boolean).join(' · ')+'</div>' : ''
}
function role(t){let [,a,b,c,d,k,cn,eng,ap]=t
 let span=(n,m)=>n?n+(m?'.'+m:tr('（月未詳）',' (month ?)')):'?'
 return '<div class="entry"><div class="sub">'+span(a,b)+' — '+span(c,d)+(ap?' · '+tr('含推定','Approximate'):'')+'</div>'+tr(cn,eng)+'　<small>'+kind(k)+'</small>'+review(t)+'</div>'}
let scope=0
const linked=(e,i)=>e.c.includes(i)
const matches=e=>pins.filter(i=>linked(e,i))
function inScope(e,s=scope){return !pins.length||!s||(s===1?pins.some(i=>linked(e,i)):pins.every(i=>linked(e,i)))}
const pool=()=>yearly().filter(e=>inScope(e))
const focusStyle=i=>pins.includes(i)?' marked':''
function trail(i){
 const d=P[i][3],dead=d&&d<y
 let facts=yearly().filter(e=>e.t?.[i]).map(e=>[e.m,e.t[i],false])
 let supp=S.filter(t=>t[0]===i&&t[1]===y).map(t=>[t[2],t[3],true])
 const pts=[...facts,...supp].sort((a,b)=>(a[0]||13)-(b[0]||13))
 return pts.length?uniq(pts.map(([m,l,s])=>month(m)+' · '+place(l)+(s?' *':'')+(dead?tr('（身後）',' (posthumous)'):''))).join('　'):dead?tr('已歿','Deceased'):tr('未見個人定點','No personal location')
}
function roster(){
 let all=yearly(),num=pins.length
 let options=Object.keys(P).filter(i=>!pins.includes(i)).map(i=>'<option value="'+i+'">'+name(i)+' · '+P[i][+!en]+'</option>').join('')
 let controls='<div class="between"><h3>'+tr('留觀','Follow')+' <small>'+num+' / 6</small></h3><div class="tools">'+(!num?btn(tr('試看：闵方城、荔非承烈、吕定仪','Try Min, Lifei & Lü'),'sample','gold'):btn(tr('移除全部','Remove all'),'clearPins'))+'<select id="follow" aria-label="'+tr('加入留觀','Follow a person')+'" '+(num>=6?'disabled':'')+'><option value="">＋ '+tr('從全冊選人','Choose a person')+'</option>'+options+'</select></div></div>'
 if(!num)return controls+'<p class="hint">'+tr('選人即可並看任期、行跡與紀事，翻年保留名單。','Choose people to compare terms, locations and events across years.')+'</p>'
 let row=pins.map(i=>{
 let terms=posts().filter(t=>t[0]===i),ev=all.filter(e=>linked(e,i)),dead=P[i][3]&&P[i][3]<y
 return '<div class="wrow'+(dead?' past':'')+'"><div><strong>'+name(i)+'</strong><small>'+age(i)+'</small></div><div>'+ (terms.map(t=>tr(t[6],t[7])+' <small>'+kind(t[5])+(t[8]?' ≈':'')+(t[1]===null||t[3]===null?' ?':'')+'</small>'+review(t,true)).join('<br>')||(dead?'—':tr('本年無任期記錄','No recorded term')))+'</div><div>'+trail(i)+'</div><div><span>'+btn(ev.length+tr(' 事 ›',' entries ›'),'solo'+i,'link')+echoButton(i)+'</span>'+btn('×','pin'+i,'pin','aria-label="'+tr('移除','Remove ')+name(i)+'"')+'</div></div>'
 }).join('')
 let caps=[tr('人物 · 年差','Name · Diff. years'),tr('是歲相關任期','Terms this year'),tr('個人地點記錄','Personal locations'),tr('紀事與餘波','Entries & echoes')]
 return controls+'<div class="wrow wheader">'+caps.map(x=>'<small>'+x+'</small>').join('')+'</div>'+row+'<p class="hint">'+tr('*輿圖補點，不計入紀事。≈ 含推定，? 任期一端未詳。事數按全年提及計，點數字單看此人。','* Supplementary map point, not an event. ≈ Approximate. ? Open term. Select a count to read that person’s year.')+'</p>'
}
function scopePanel(){
 if(!pins.length)return ''
 let labels=[tr('天下','All'),tr('所繫','Any'),tr('共見','Together')]
 return '<div class="switches"><div class="filters">'+labels.map((n,j)=>pick(n+' · '+total(yearly(),e=>inScope(e,j)),'view'+j,j===scope,'filled')).join('')+'</div><small aria-live="polite">'+[(who?tr('正在單看 '+name(who)+'，點「天下」返回全年。','Viewing '+name(who)+'. Choose All to return.'):tr('全年紀事，朱線標出留觀人物所繫。','All entries. Red marks those linked to your list.')),tr('至少提及一位留觀人物。','Mentions at least one person on your list.'),pins.length===1?tr('再選一人，即可查看兩人共見。','Add a second person to compare.'):tr('同條記錄提及所有留觀人物，不推定同場。','All selected people in one record, not necessarily together.')][scope]+'</small></div>'
}
function setPins(next){
 let was=pins.length;pins=next;focusEcho='';showAll=false
 if(!pins.length)scope=0
 else if(!was||scope===2&&pins.length===1)scope=1
 reset();render()
}
function markLocation(l){return pins.length&&pool().some(e=>e.l.includes(l)&&matches(e).length)}
function noCommon(){if(!yearly().length)return '<div class="empty">'+tr('年表未繫此年。','No events dated to this year.')+' '+btn(tr('人間','People')+' · '+people().length,'tab1','link')+'　'+btn(tr('編制','Posts')+' · '+posts().length,'tab3','link')+adjacent(n=>E.some(e=>e.y===n&&inScope(e)))+'</div>';return '<div class="empty">'+(scope===2?tr('這一年沒有同時提及所有留觀人物的紀事。','No entry mentions everyone on your list this year.'):tr('此年未見相關紀事。','No linked entries this year.'))+' '+(scope===2?btn(tr('看所繫','Show any'),'view1','link')+' · ':'')+btn(tr('看天下','Show all'),'view0','link')+'</div>'}
function births(){
 return '<section><h3>'+tr('生與歿','Births & deaths')+'</h3>'+[2,3].map(n=>'<div class="hint gold">'+(n===2?tr('是歲生','Born'):tr('是歲歿','Died'))+'</div>'+(Object.keys(P).filter(i=>P[i][n]===y).map(i=>btn(name(i),'who'+i,'tag'+focusStyle(i))).join(' ')||'<small>'+tr('無記錄','No record')+'</small>')).join('')+'</section>'
}
function profile(i){
 let [, ,b,d]=P[i],list=posts().filter(t=>t[0]===i)
 return '<div class="sheet"><div class="between"><h2>'+name(i)+' <small>'+P[i][+!en]+'</small></h2>'+btn(pins.includes(i)?tr('取消留觀','Unfollow'):tr('＋ 留觀','＋ Follow'),'pin'+i,'edge',pins.length>=6&&!pins.includes(i)?'disabled':'')+'</div><p class="hint">'+(b||'?')+' — '+(d||'?')+'　·　'+age(i)+'　·　'+tr('年差按年份相減，非實足歲數。','Year difference, not exact age.')+'</p>'+(d&&d<y?'<div class="badge">'+tr('此人已歿。年表仍可記載與其有關的後事。','Posthumous references may still appear.')+'</div>':'')+(list.length?'<details open><summary>'+tr('是歲相關任期','Relevant terms')+'</summary>'+list.map(role).join('')+'</details>':'')+'</div>'
}


function records(){
 const hit=zhIncludes(q.trim().toLowerCase())
 let a=pool().filter(e=>(mo<0||(e.m||0)===mo)&&(!mode||(mode===1?e.h:mode===2?!e.h:unc(e)))&&(!who||e.c.includes(who))&&(!loc||e.l.includes(loc))&&hit([e.z,e.e,...e.c.flatMap(i=>P[i].slice(0,2)),...e.l.flatMap(l=>[l,L[l][0]])].join(' ').toLowerCase())).sort((a,b)=>(a.m||13)-(b.m||13)||(a.q||'').localeCompare(b.q||''))
 $('result').innerHTML='<div class="between sub"><span>'+tr('共 ','')+a.length+tr(' 條 · 按年表歸月',' entries · by assigned month')+'</span>'+btn(tr('清除條件','Reset'),'reset','gold')+'</div>'+(a.length?a.map(e=>{
 let status=dateNote(e)
 return '<article class="'+(matches(e).length?'marked':'')+'"><div class="side">'+(e.m?month(e.m):tr('未詳','?'))+'<small>'+y+'.'+(e.m||'—')+(e.q||'')+'</small><em class="'+(e.h?'gold':'jade')+'">'+(e.h?tr('史實','History'):tr('小說','Fiction'))+'</em></div><div>'+(status?'<div class="meta red">· '+status+'</div>':'')+'<p>'+esc(en?e.e:e.z)+'</p><div class="tags">'+e.l.map(l=>btn('· '+place(l),'loc'+l,'tag gold')).join('')+e.c.map(i=>btn(name(i),'who'+i,'tag'+focusStyle(i))).join('')+'</div>'+(en?'<details><summary>Chinese archive entry</summary><p lang="zh">'+esc(e.z)+'</p></details>':'')+'</div></article>'
 }).join(''):!pool().length?noCommon():'<div class="empty">'+tr('此條件下無紀事。可清除條件或另選月份。','No matching entries. Reset or choose another month.')+'</div>')
}
function geography(){
 let a=pool(),arr=uniq(a.flatMap(e=>e.l)).map(l=>[l,total(a,e=>e.l.includes(l))]).sort((a,b)=>b[1]-a[1])
 if(!a.length)return noCommon();let spots=[];let map=arr.map(([l,n],i)=>{let [,x,z]=L[l],ox=(x-10)*.75,oy=(z-90)*.66,xx=ox,yy=oy,j=0
 while(spots.some(([a,b])=>Math.hypot(xx-a,yy-b)<21)&&j<90){j++;xx=ox+Math.cos(j*2.4)*Math.sqrt(j)*5;yy=oy+Math.sin(j*2.4)*Math.sqrt(j)*5}
 spots.push([xx,yy])
 return '<g tabindex="0" role="button" data-do="loc'+l+'" aria-label="'+place(l)+' '+n+'" transform="translate('+xx+','+yy+')"><title>'+place(l)+' · '+n+'</title><circle r="'+(9+Math.sqrt(n)*2)+'" fill="var(--gold)" opacity=".16"/><circle r="8.4" fill="'+(markLocation(l)?'var(--seal)':'var(--panel)')+'" stroke="var(--gold)"/><text font-size="10" text-anchor="middle" y="3.3" fill="var(--ink)">'+(i+1)+'</text></g>'}).join('')
 return '<h2>'+tr('山河 · 紀事所涉','Places in the record')+(pins.length?'<p class="hint red">'+tr('朱點為留觀人物所繫事件涉及的地點。個人定點另見上表。','Red marks places linked to selected entries. See the table for individual locations.')+'</p>':'')+'</h2><p class="hint">'+tr('依站內輿圖座標示意，密集處稍移標記。編號對照下表，點選可查相關紀事。一事可涉多地，不據此推定人物所在。','Schematic with crowded markers offset. Select a numbered site. An entry can refer to multiple places without locating every person there.')+'</p><svg class="map" viewBox="0 0 740 420" aria-label="'+tr('事件地點索引','Event locations')+'"><defs><pattern width="46" height="46" patternUnits="userSpaceOnUse" id="grid"><path d="M46 0H0V46" fill="none" stroke="var(--line)"/></pattern></defs><rect width="740" height="420" fill="url(#grid)"/><g fill="var(--dim)" font-size="13"><text x="693" y="36">\u2191 N</text><text x="24" y="394">'+tr('輿圖索引　·　非等比','INDEX  /  NOT TO SCALE')+'</text></g>'+map+'</svg><div class="placeList">'+arr.map(([l,n],i)=>btn('<small>'+(i+1)+'</small><span>'+place(l)+'</span>'+n+' ›','loc'+l,'person'+(markLocation(l)?' marked':''))).join('')+'</div><p class="hint">'+tr('無地點記錄','Without a place')+' · '+total(a,e=>!e.l.length)+'</p>'
}
function draw(){
 let a=pool(),body='',extra='',list=people().sort((a,b)=>Number(pins.includes(b))-Number(pins.includes(a))),ts=posts()
 if(!tab){
 body='<div class="filters">'+[tr('全部','All'),tr('史實','History'),tr('小說','Fiction'),tr('日期存疑','Uncertain dates')].map((t,i)=>pick(t,'mode'+i,i===mode,'filled')).join('')+'<input type="search" id="query" aria-label="'+tr('檢索','Search')+'" placeholder="'+tr('檢索人名、地點、紀事','Name, place, entry')+'" value="'+esc(q)+'"></div><div class="tags">'+(mo>=0?btn(month(mo)+' ×','mo-1','tag selected'):'')+(loc?btn(place(loc)+' ×','loc','tag selected'):'')+(who?btn(name(who)+' ×','who','tag selected'):'')+'</div>'+(who?profile(who):'')+'<div id="result"></div>'
 extra='<section><h3>'+tr('繫年小記','Dating notes')+'</h3><div class="hint">'+tr('月份沿用原表。字母是同月序記，不代表日。','Month numbers follow the source. Letters indicate sequence, not days.')+'</div>'+btn(tr('月未詳','Month unknown')+'　'+total(a,e=>!e.m)+' ›','mo0','link')+'<br>'+btn(tr('查看全部日期存疑條目','All uncertain entries')+'　'+total(a,unc)+' ›','unc','link')+'</section>'
 }else if(tab===1){
 let log=uniq(a.flatMap(e=>e.c)),r=pMode===1?list.filter(i=>log.includes(i)):pMode===2?list.filter(i=>P[i].slice(2).includes(y)):list
 body='<h2>'+tr('人間 · 是歲有記','People on record')+'</h2><p class="hint">'+tr('收年表提及、任期相交及生歿有記者，依生年排列。年差不計生日。生卒未錄不推定存歿。','Includes event mentions, overlapping terms and recorded births or deaths. Diff. is the difference in years. Unknown dates remain open.')+'</p><div class="filters">'+[tr('有記','All records'),tr('年表提及','Mentioned'),tr('生與歿','Births & deaths')].map((s,i)=>pick(s,'pm'+i,pMode===i,'filled')).join('')+'<small>'+r.length+'</small></div>'+r.map(i=>person(i,(P[i][2]||'?')+' — '+(P[i][3]||'?')+'　·　'+total(a,e=>e.c.includes(i))+tr(' 事',' entries')+'　·　'+total(ts,t=>t[0]===i)+tr(' 任',' terms'))).join('')
 }else if(tab===2)body=geography()
 else if(tab===4)body=echoView()
 else{
 let ids=uniq(ts.map(t=>t[0])).sort((i,j)=>Number(ts.some(t=>t[0]===j&&(t[1]===y||t[3]===y)))-Number(ts.some(t=>t[0]===i&&(t[1]===y||t[3]===y))))
 ids.sort((a,b)=>Number(pins.includes(b))-Number(pins.includes(a)))
 body=(pins.length?'<p class="badge">'+tr('按留觀名單置頂標示任期。共見只判斷紀事，並不要求同時在職。','Selected terms come first. Shared mentions do not imply concurrent service.')+'</p>':'')+'<h2>'+tr('編制 · 任期對讀','Terms of office')+'</h2><p class="hint">'+tr('先列本年有任免者。起止年有一端未詳者僅供參照，兩端皆未詳則不列。兼任與差遣分列，不視作全年在職。','Changes this year come first. Open dates are shown for reference. Terms with neither endpoint are omitted. Overlap does not imply a full year in office.')+'</p>'+ids.map(i=>'<div class="sheet'+focusStyle(i)+'">'+btn(name(i)+' ›','who'+i,'gold')+ts.filter(t=>t[0]===i).map(role).join('')+'</div>').join('')
 }
 $('workspace').innerHTML='<div class="layout"><div style="min-width:0">'+body+'</div><aside>'+(tab===4?'':echoAside())+extra+births()+'<section><h3>'+tr('閱覽提示','Reading the record')+'</h3><p class="hint">'+tr('史實依原站標籤，條內可能兼述小說背景。人物關聯不等於本人在場。','History follows the archive tag and may include fictional context. A mention does not establish presence.')+'</p>'+btn(tr('詳見凡例 →','Notes →'),'note','link')+'</section></aside></div>'
 if(!tab){records();$('query').oninput=e=>{q=e.target.value;records()}}
 $('follow').onchange=e=>{if(e.target.value){setPins([...pins,e.target.value])}}
}
function notes(){
 $('note').innerHTML='<div class="between"><h2>'+tr('凡例 · 是歲','Reading the yearbook')+'</h2>'+btn('×','close','edge')+'</div>'+[
 tr('本卷收錄 715 至 800 年，以 756 年天寶十五載、至德元載並列示改元。月份沿用年表，不折算公曆日期。','This volume covers 715–800. Both era names are given for 756. Month numbers follow the archive, without conversion to Gregorian dates.'),
 tr('月柱隨天下、所繫、共見切換，不隨下方檢索減少。每條按原表所繫月計一次。無月欄者另列。跨月、暫繫及待核等提示據條文另加，保留原錄歸月。月內字母可重複，未編序號者的先後不作考定。','The monthly strip follows All, Any or Together. Each entry counts once under its assigned month. A question mark means no month field. Editorial flags preserve ranges or tentative assignments. Letters may repeat. Unsequenced entries have no asserted order.'),
 tr('史實以原表「史实」標籤為準，其餘歸小說。分類針對整條，並非逐句史料認證。英譯按原站覆蓋層匹配，保留中文對讀。','History follows the source tag. Other entries are grouped as fiction. Individual clauses may mix both. The English working translation is paired with its Chinese entry.'),
 tr('餘波按作者所繫年份分列。同年不判先後，前緣早於震源年份，無定年者不併入任何一年。留觀兼取人物線與具名震源主角，「那就是一生」歸闵方城。各線可重述同一事，不計入年表事數。','Aftershocks follow author-assigned years. Earlier ties predate the source year. Undated notes stay separate. Following includes personal threads and named source subjects, with A Whole Life assigned to Min Fangcheng. Notes may overlap and never increase event totals.'),
 tr('年差按所選年減生年。問號表示資料未詳。任期保留原表推定標記，年內交接可並存。地點依事件欄，並非個人行跡。','Diff. is the selected year minus the birth year. Unknown endpoints use ?. Approximate terms retain their flags. Place links describe entries, not personal itineraries.'),
 tr('離開是歲即清空留觀名單。個人定點僅列年表明指地點及輿圖補點。山河顯示事件涉及地點，並非人物位置。','Leaving Yearbook clears your list. Personal locations use explicit assignments and map supplements only. ')
 ].map(x=>'<p>'+x+'</p>').join('')+'<a href="'+site+(en?'en/':'')+'" target="_blank" rel="noopener">'+tr('人山人海 · 檔案','Lives and Times')+'</a>　<a href="https://github.com/jadexuan155229-dot/eight-thousand-miles-away-wiki/tree/'+ref+'/src" target="_blank" rel="noopener">main</a><div class="hint">wiki-data.js · posts-data.js · echoes-data.js · i18n/</div>'
 $('note').showModal()
}
function reset(){mo=-1;loc=who=q='';mode=0;pMode=0}

function action(a){

 let jump=false
 if(a==='note')return notes()
 if(a==='close')return $('note').close()
 if(a==='minwave'){y=765;tab=4;scope=1;echoType=0;return setPins(['minfangcheng'])}
 if(a.startsWith('wave')){let n=+a.slice(4);if(n<715||n>800)return;reset();y=n;echoType=0;render();return}
 if(a.startsWith('readA')||a.startsWith('readB')){let ids=waveIds();y=+a.slice(5);reset();tab=a[4]==='A'?0:4;echoType=0;showAll=!ids.length;focusEcho=ids.length===1?ids[0]:'';render();$('index').scrollIntoView();return}
 if(a==='sample'){tab=0;return setPins(['minfangcheng','lifei','lvdingyi'])}
 if(a==='clearPins')return setPins([])
 if(a.startsWith('view')){scope=+a.slice(4);reset();if(tab!==2)tab=0;render();return}
 if(a.startsWith('solo')){reset();who=a.slice(4);scope=0;tab=0;render();$('index').scrollIntoView();return}
 if(a.startsWith('echo:')||a==='prior'){reset();tab=4;echoType=+(a==='prior');focusEcho=a.slice(5);showAll=false;jump=true}
 else if(a.startsWith('ek'))echoType=+a.slice(2)
 else if(a.startsWith('ef:')){showAll=a==='ef:all';focusEcho=showAll?'':a.slice(3)}
 else if(a.startsWith('source')){reset();scope=0;y=+a.slice(6);tab=0;window.scrollTo(0,0)}


 else if(a.startsWith('yr')){let n=+a.slice(2);if(n<715||n>800)return;y=n;if(echoType===2)echoType=0;let i=who;reset();who=i;window.scrollTo(0,0)}
 else if(a.startsWith('tab')){tab=+a.slice(3);reset();echoType=0;focusEcho='';showAll=false}
 else if(a.startsWith('mo')&&!a.startsWith('mode')){let m=+a.slice(2);mo=m===mo?-1:m;tab=0;jump=window.scrollY>500}
 else if(a.startsWith('mode'))mode=+a.slice(4)
 else if(a.startsWith('pm'))pMode=+a.slice(2)
 else if(a==='unc'){reset();tab=0;mode=3;jump=true}
 else if(a==='reset')reset()
 else if(a.startsWith('pin')){let i=a.slice(3);setPins(pins.includes(i)?pins.filter(k=>k!==i):[...pins,i]);if(pins.includes(i))$('watch').scrollIntoView();return}
 else if(a.startsWith('who')){let i=a.slice(3);if(i){reset();if(!pins.includes(i))scope=0}who=i;tab=0;jump=true}
 else if(a.startsWith('loc')){let l=a.slice(3);if(l)reset();loc=l;tab=0;jump=true}
 render()
 if(jump)$('index').scrollIntoView()
}
root.addEventListener('click',e=>{let n=e.target.closest('[data-do]');if(n)action(n.dataset.do)},{signal})
root.addEventListener('keydown',e=>{if($('note').open||e.altKey||e.metaKey||e.ctrlKey||/INPUT|SELECT/.test(e.target.tagName))return
 if(e.target.matches('g[data-do]')&&['Enter',' '].includes(e.key)){e.preventDefault();action(e.target.dataset.do)}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')action('yr'+(y+(e.key==='ArrowLeft'?-1:1)))},{signal})
return {
 update(data, locale, skin){
  ;({E,P,T,L,S,H,R}=data)
  en=locale==='en'
  $('book').className=skin
  $('book').lang=locale
  render()
  if($('note').open)notes()
 }
}
}
