// Ojakh: table booking. A demo: nothing leaves the browser, the booking is kept on this device.
(()=>{
const T=window.T||(s=>s),I=window.I18N||{loc:'en-GB',lang:'en'};
const TZ='Asia/Yerevan',KEY='ojakh-booking';
// id, x%, y%, seats, shape (r round, h wide, v tall, l long), zone
const TABLES=[[1,9,14,2,'r','fire'],[2,24,12,2,'r','fire'],[3,43,13,4,'h','fire'],[4,55,36,4,'v','fire'],[5,9,44,4,'v','fire'],[6,54,62,4,'v','fire'],[7,11,74,4,'h','fire'],[8,57,86,2,'r','fire'],[9,33,86,14,'l','fire'],
 [10,75,14,4,'h','yard'],[11,92,16,2,'r','yard'],[12,72,40,2,'r','yard'],[13,94,46,4,'v','yard'],[14,75,76,4,'h','yard'],[15,92,80,4,'v','yard']];
const ZONE={fire:T('by the fire'),yard:T('in the courtyard')};
const SLOTS=['12:00','12:30','13:00','13:30','14:00','14:30','15:00','18:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30'];
const OCC=['No occasion','Birthday','Anniversary','Date','Business'];
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0)%100};
const now=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  return {iso:`${p.year}-${p.month}-${p.day}`,min:(+p.hour%24)*60+ +p.minute}};
const dayOf=(iso,n=0)=>{const d=new Date(iso+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d};
const isoOf=d=>d.toISOString().slice(0,10);
const fmt=(iso,o)=>I.fmt?I.fmt(iso,o):new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',...o}).format(dayOf(iso));
const mins=t=>+t.slice(0,2)*60+ +t.slice(3);
const busy=t=>{const m=mins(t);return m<17*60?28:m>=19*60&&m<=20*60+30?72:42};
const taken=(iso,t,id)=>hash(iso+t+id)<busy(t);
const fits=(tb,n)=>n>=9?tb[3]===14:tb[3]>=n&&tb[3]<=Math.max(4,n+2)&&tb[3]!==14;
const free=(iso,t,n,zone)=>TABLES.filter(tb=>fits(tb,n)&&!taken(iso,t,tb[0])&&(!zone||zone==='any'||tb[5]===zone)).sort((a,b)=>a[3]-b[3]);
// used by the "tables free tonight" tile on the home page
window.ojakhTables={total:TABLES.length,free:()=>{const n=now();return TABLES.filter(tb=>!taken(n.iso,'20:00',tb[0])).map(tb=>tb[0])}};

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let saved=null;try{saved=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(saved&&saved.date<now().iso)saved=null;
const S={step:1,date:now().iso,party:2,time:null,table:'any',zone:'any',name:'',phone:'',email:'',occ:OCC[0],note:''};

const dlg=document.createElement('dialog');dlg.id='book';dlg.setAttribute('aria-label',T('Book a table'));document.body.append(dlg);
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(!b)return;e.preventDefault();
  if(b.dataset.note)S.note=b.dataset.note;open()});
function open(){S.step=saved?3:1;render(!saved);if(!dlg.open)dlg.showModal()}

const guests=n=>I.guests?I.guests(n):(n>=9?'9 to 14 guests':n+(n===1?' guest':' guests'));
const pickTable=()=>{if(!S.time)return null;const f=free(S.date,S.time,S.party,S.table==='any'?S.zone:'any');
  if(S.table!=='any'){const t=f.find(x=>x[0]===S.table);if(t)return t;S.table='any'}return f[0]||null};
const where=tb=>tb?(tb[3]===14?T('the long table'):T('table {0}, {1}',tb[0],ZONE[tb[5]])):'';
const steps=n=>`<div class="bk-steps" aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>`;
const X=`<button class="bk-x" data-a="close" aria-label="${T('Close')}">✕</button>`;

function render(animate){
  if(S.step===1)dlg.innerHTML=`<div class="bk-box">${X}
   <div class="glass bk-plan"><span class="lab">${T('Pick your table')}</span><h3 id="bk-when"></h3>
    <div class="room" role="group" aria-label="${T('Floor plan')}"><div class="yard"></div><span class="zl" style="left:3%;bottom:3%">${T('By the fire')}</span><span class="zl" style="right:3%;bottom:3%">${T('Courtyard')}</span>
     <div class="tonir" aria-hidden="true">${T('TONIR')}</div><div class="tree" aria-hidden="true"></div>
     ${TABLES.map(tb=>{const[id,x,y,n,sh]=tb;const w={r:9,h:13,v:8,l:36}[sh]+(sh==='r'&&n>2?2:0),h={r:w,h:8,v:13,l:7}[sh];
       const chairs=sh==='r'?Array.from({length:n},(_,i)=>{const a=i/n*6.283+.6;return`<s style="left:${50+Math.cos(a)*68}%;top:${50+Math.sin(a)*68}%"></s>`}).join(''):
        sh==='v'?[25,75].map(p=>`<s style="left:-14%;top:${p}%"></s><s style="left:114%;top:${p}%"></s>`).join(''):
        Array.from({length:n/2},(_,i)=>{const p=(i+.5)/(n/2)*100;return`<s style="left:${p}%;top:-22%"></s><s style="left:${p}%;top:122%"></s>`}).join('');
       return`<button class="tb ${sh==='r'?'r':''}" data-t="${id}" style="left:${x}%;top:${y}%;width:${w}cqw;height:${h}cqw">${chairs}<b>${n===14?T('Long table, 14'):n}</b></button>`}).join('')}
    </div>
    <div class="bk-key"><span><i></i>${T('Free')}</span><span><i class="k2"></i>${T('Yours')}</span><span><i class="k3"></i>${T('Taken or too small')}</span><button class="bk-o bk-any" data-a="any" aria-pressed="true">${T('Any table is fine')}</button></div></div>
   <div class="glass bk-panel">${steps(1)}<span class="lab">${T('Step 1 of 3')}</span><h2>${T('Book a table.')}</h2>
    <div class="bk-q">${T('Which day?')}</div><div class="bk-days" id="bk-days"></div>
    <div class="bk-q">${T('How many of you?')}</div><div class="bk-pps" id="bk-pps">${[1,2,3,4,5,6,7,8].map(n=>`<button class="bk-o" data-p="${n}">${n}</button>`).join('')}<button class="bk-o w" data-p="10">${T('9 to 14')}</button></div>
    <div class="bk-q">${T('What time?')}<small id="bk-meal"></small></div><div class="bk-slots" id="bk-slots"></div>
    <div class="bk-q bk-zq">${T('Where would you like to sit?')}</div><div class="bk-zone" id="bk-zone">${[['any','Anywhere'],['fire','By the fire'],['yard','Courtyard']].map(z=>`<button class="bk-o" data-z="${z[0]}">${T(z[1])}</button>`).join('')}</div>
    <div class="bk-foot"><span class="bk-sum" id="bk-sum" aria-live="polite"></span><button class="btn" data-a="next" id="bk-next">${T('Your details')}</button></div></div></div>`;
  if(S.step===2){const tb=pickTable();dlg.innerHTML=`<div class="bk-box one">${X}<form class="glass bk-panel" novalidate>${steps(2)}<span class="lab">${T('Step 2 of 3')}</span><h2>${T('Who is coming?')}</h2>
    <p class="bk-sum" style="margin-top:10px"><b>${fmt(S.date,{weekday:'long',day:'numeric',month:'long'})}</b> ${T('at')} <b>${S.time}</b>, ${guests(S.party)}, ${where(tb)}.</p>
    <div class="bk-form">
     <div class="bk-f"><label for="bk-name">${T('Name')}</label><input id="bk-name" autocomplete="name" value="${esc(S.name)}" placeholder="${T('Ani Sargsyan')}"><span class="bk-err"></span></div>
     <div class="bk-f"><label for="bk-phone">${T('Phone, for the text message')}</label><input id="bk-phone" type="tel" inputmode="tel" autocomplete="tel" value="${esc(S.phone)}" placeholder="+374 91 123 456"><span class="bk-err"></span></div>
     <div class="bk-f all"><label for="bk-email">${T('Email, for the confirmation')}</label><input id="bk-email" type="email" autocomplete="email" value="${esc(S.email)}" placeholder="ani@example.am"><span class="bk-err"></span></div>
     <fieldset class="bk-f all"><legend>${T('Is it an occasion?')}</legend><div class="bk-occ" style="margin-top:6px">${OCC.map(o=>`<button type="button" class="bk-o" data-o="${o}" aria-pressed="${o===S.occ}">${T(o)}</button>`).join('')}</div></fieldset>
     <div class="bk-f all"><label for="bk-note">${T('A note for the kitchen (optional)')}</label><textarea id="bk-note" rows="2" maxlength="200" placeholder="${T('Allergies, a high chair, a cake to keep cold')}">${esc(S.note)}</textarea></div>
    </div>
    <div class="bk-foot"><button type="button" class="bk-back" data-a="back">${T('Back')}</button><button class="btn">${T('Book the table')}</button></div></form></div>`}
  if(S.step===3){const b=saved,n=now(),hh=String(Math.floor(n.min/60)).padStart(2,'0')+':'+String(n.min%60).padStart(2,'0');
    const first=esc(b.name.trim().split(/\s+/)[0]),tbl=TABLES.find(x=>x[0]===b.table),wh=esc(tbl?where(tbl):b.where),short=fmt(b.date,{weekday:'short',day:'numeric',month:'short'});
    const ph=b.phone.replace(/\d(?=(?:\D*\d){3})/g,'•'),em=b.email.replace(/^(.{1,3})[^@]*(@.*)$/,'$1•••$2');
    dlg.innerHTML=`<div class="bk-box bk-done${animate?'':' still'}">${X}
     <div class="glass bk-panel">${steps(3)}<div class="bk-tick"><svg viewBox="0 0 30 30"><path d="M5 16l7 7L25 8"/></svg></div><span class="lab">${T('Booked')}</span><h2>${I.seeYou?I.seeYou(b.date):'See you '+fmt(b.date,{weekday:'long'})+'.'}</h2>
      <p class="bk-sum" style="margin:12px 0 16px">${short}, ${b.time}, ${guests(b.party)}, ${wh}.${b.occ!==OCC[0]?` ${T(b.occ)} ${T('noted.')}`:''}</p>
      <span class="small">${T('Booking code')}</span><div class="bk-code">${b.code}</div>
      <div class="bk-sent"><span><i>✓</i>${T('Text sent to')} ${esc(ph)}</span><span><i>✓</i>${T('Email sent to')} ${esc(em)}</span></div>
      <div class="bk-acts"><button class="btn" data-a="ics">${T('Add to calendar')}</button><button class="btn clear" data-a="change">${T('Change')}</button><button class="bk-back" data-a="cancel">${T('Cancel booking')}</button></div></div>
     <div><div class="fone" aria-label="${T('A preview of the messages')}"><div class="fone-s"><div class="fone-bar"><span>${hh}</span><span><em><i style="height:4px"></i><i style="height:6px"></i><i style="height:8px"></i><i style="height:11px"></i></em><u></u></span></div>
      <div class="fone-clock"><small>${fmt(n.iso,{weekday:'long',day:'numeric',month:'long'})}</small>${hh}</div>
      <div class="fone-n"><div class="nt n1"><b><span><span class="ic" style="background:#2fb84f">✉</span>Ojakh</span><em>${T('now')}</em></b>${T('Your table for {0} is booked for {1} at {2}. Code {3}. 14 Abovyan St. Reply C to cancel.',b.party>=9?'9–14':b.party,short,b.time,b.code)}</div>
       <div class="nt n2"><b><span><span class="ic" style="background:#2f7bd8">@</span>${T('Mail · Ojakh')}</span><em>${T('now')}</em></b>${I.onDay?I.onDay(b.date):'Your table'}
        <div class="nt-mail"><div><h4>${T('Your table is waiting, {0}.',first)}</h4>${fmt(b.date,{weekday:'long',day:'numeric',month:'long'})}, ${b.time}<br>${guests(b.party)}, ${wh}<br>${T('14 Abovyan Street, Yerevan')}<br><u>${T('Add to calendar')}</u></div></div></div></div></div></div>
      <p class="bk-note">${T('A preview of the messages. Nothing is sent in this demo.')}</p></div></div>`;
    if(!animate)dlg.querySelectorAll('.bk-done *').forEach(el=>el.style.animation='none');
    if(matchMedia('(max-width:900px)').matches&&animate)setTimeout(()=>{const f=dlg.querySelector('.fone');if(f){f.style.transition='opacity .6s,transform .6s';f.style.opacity=0;f.style.transform='translateY(-30px)';setTimeout(()=>f.remove(),700)}},11000);}
  if(S.step===1)sync();
}

function sync(){
  const n=now(),q=id=>dlg.querySelector('#'+id);
  q('bk-days').innerHTML=Array.from({length:7},(_,i)=>{const iso=isoOf(dayOf(n.iso,i));return`<button class="bk-o" data-d="${iso}" aria-pressed="${iso===S.date}">${i===0?T('Today'):fmt(iso,{weekday:'short'})}<small>${fmt(iso,{day:'numeric',month:'short'})}</small></button>`}).join('');
  dlg.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.p===S.party));
  dlg.querySelectorAll('[data-z]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.z===S.zone));
  const past=t=>S.date===n.iso&&mins(t)<n.min+30;
  const zone=matchMedia('(max-width:900px)').matches?S.zone:'any';
  q('bk-slots').innerHTML=SLOTS.map(t=>{const f=past(t)?[]:free(S.date,t,S.party,zone);if(S.time===t&&!f.length)S.time=null;
    return`<button class="bk-o${f.length&&f.length<3?' few':''}" data-s="${t}" ${f.length?'':'disabled'} aria-pressed="${S.time===t}">${t}${f.length&&f.length<3?`<small>${f.length} ${T('left')}</small>`:''}</button>`}).join('');
  q('bk-meal').textContent=S.time?(mins(S.time)<17*60?T('Lunch'):T('Dinner')):T('Lunch 12:00 to 16:00, dinner 18:00 to 23:00');
  const tb=pickTable();
  dlg.querySelectorAll('.tb').forEach(b=>{const t=TABLES.find(x=>x[0]===+b.dataset.t);const isTaken=!S.time||taken(S.date,S.time,t[0]),small=!fits(t,S.party);
    b.disabled=isTaken||small;b.className=`tb ${t[4]==='r'?'r':''}${S.time&&isTaken?' taken':''}${small?' small':''}${tb&&tb[0]===t[0]?(S.table==='any'?' auto':' pick'):''}`;
    b.setAttribute('aria-label',T('Table {0}, {1} seats, {2}',t[0],t[3],ZONE[t[5]])+(b.disabled?T(', not available'):''));b.setAttribute('aria-pressed',!!(tb&&tb[0]===t[0]))});
  q('bk-when').textContent=S.time?`${fmt(S.date,{weekday:'long',day:'numeric',month:'short'})}, ${S.time}`:T('Choose a time to see the free tables');
  dlg.querySelector('[data-a=any]').setAttribute('aria-pressed',S.table==='any');
  q('bk-sum').innerHTML=S.time&&tb?`<b>${fmt(S.date,{weekday:'short',day:'numeric',month:'short'})}</b>, ${S.time}, <b>${guests(S.party)}</b><br>${where(tb).replace(/^./,c=>c.toUpperCase())}`:S.time?T('No table that size at that time.'):T('Pick a day, a size and a time.');
  q('bk-next').disabled=!(S.time&&tb);
}

dlg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.d){S.date=d.d;sync()}else if(d.p){S.party=+d.p;sync()}else if(d.s){S.time=d.s;sync()}else if(d.z){S.zone=d.z;S.table='any';sync()}
  else if(d.t){S.table=+d.t;sync()}
  else if(d.o){S.occ=d.o;dlg.querySelectorAll('[data-o]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
  else if(d.a==='any'){S.table='any';sync()}
  else if(d.a==='close')dlg.close();
  else if(d.a==='next'){S.step=2;render();dlg.querySelector('#bk-name').focus()}
  else if(d.a==='back'){keep();S.step=1;render()}
  else if(d.a==='change'){Object.assign(S,{date:saved.date,party:saved.party,time:saved.time,table:'any',name:saved.name,phone:saved.phone,email:saved.email,occ:saved.occ,note:saved.note});drop();S.step=1;render()}
  else if(d.a==='cancel'){drop();S.time=null;S.step=1;render();dlg.querySelector('#bk-sum').textContent=T('Your booking is cancelled.')}
  else if(d.a==='ics')ics(b);
});
const keep=()=>{const v=id=>(dlg.querySelector('#'+id)||{}).value||'';S.name=v('bk-name');S.phone=v('bk-phone');S.email=v('bk-email');S.note=v('bk-note')};
const drop=()=>{saved=null;try{localStorage.removeItem(KEY)}catch(e){}};
dlg.addEventListener('submit',e=>{e.preventDefault();keep();
  const bad={'bk-name':S.name.trim().length<2&&T('Tell us who the table is for.'),'bk-phone':S.phone.replace(/\D/g,'').length<8&&T('A phone number with at least 8 digits.'),'bk-email':!/^\S+@\S+\.\S+$/.test(S.email.trim())&&T('An email address like name@example.am.')};
  let firstBad=null;for(const id in bad){const i=dlg.querySelector('#'+id),f=i.parentElement;f.classList.toggle('bad',!!bad[id]);f.querySelector('.bk-err').textContent=bad[id]||'';i.setAttribute('aria-invalid',!!bad[id]);if(bad[id]&&!firstBad)firstBad=i}
  if(firstBad){firstBad.focus();return}
  const tb=pickTable();if(!tb){S.step=1;render();return}
  saved={date:S.date,time:S.time,party:S.party,table:tb[0],where:where(tb),name:S.name.trim(),phone:S.phone.trim(),email:S.email.trim(),occ:S.occ,note:S.note.trim(),
    code:'OJ-'+Array.from({length:4},()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*31)]).join('')};
  try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}
  S.step=3;render(true);dlg.querySelector('h2').setAttribute('tabindex','-1');dlg.querySelector('h2').focus();
});
function ics(btn){const b=saved,z=s=>s.replace(/[-:]/g,''),end=mins(b.time)+120,et=String(Math.floor(end/60)).padStart(2,'0')+String(end%60).padStart(2,'0');
  const txt=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ojakh//Booking//EN','BEGIN:VEVENT','UID:'+b.code+'@ojakh','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),
   `DTSTART;TZID=${TZ}:${z(b.date)}T${z(b.time)}00`,`DTEND;TZID=${TZ}:${z(b.date)}T${et}00`,'SUMMARY:'+T('Dinner at Ojakh'),'LOCATION:14 Abovyan Street\\, Yerevan',
   `DESCRIPTION:${guests(b.party)}\\, ${b.where}. Booking code ${b.code}.`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/calendar'}));a.download='ojakh-'+b.code+'.ics';a.click();btn.textContent=T('Added');setTimeout(()=>btn.textContent=T('Add to calendar'),2000)}
})();
