// Ojakh: the groups enquiry. A demo: the form checks itself and shows what would be sent.
(()=>{
const f=document.getElementById('gform');if(!f)return;
const T=window.T||(s=>s),I=window.I18N||{},q=id=>document.getElementById(id);
const LIM={long:[8,14],yard:[8,20],house:[21,60]};
const S={sp:'long',set:12500};
const money=n=>(I.tr?I.tr(n.toLocaleString('en-US').replace(/,/g,' ')+' AMD'):n.toLocaleString('en-US').replace(/,/g,' ')+' AMD');
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Yerevan'}).format(new Date());
q('g-date').min=today;
const n=()=>parseInt(q('g-n').value,10)||0;
function sync(fix){const[lo,hi]=LIM[S.sp];if(fix)q('g-n').value=Math.min(hi,Math.max(lo,n()));
  q('g-range').textContent=T('{0} to {1} guests in this space.',lo,hi);q('g-range').style.color='var(--dim)';
  f.querySelectorAll('[data-sp]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sp===S.sp));
  f.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.set===S.set));
  q('g-est').innerHTML=S.set&&n()?`${T('Food for {0} guests, about',n())} <b>${money(n()*S.set)}</b>`:T('We will suggest a menu when we reply.')}
f.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.sp){S.sp=b.dataset.sp;sync(true)}else if(b.dataset.set!==undefined){S.set=+b.dataset.set;sync()}else if(b.dataset.st){q('g-n').value=n()+ +b.dataset.st;sync(true)}});
q('g-n').addEventListener('change',()=>sync(true));q('g-n').addEventListener('input',()=>sync());
f.addEventListener('submit',e=>{e.preventDefault();sync(true);
  const v=id=>q(id).value.trim(),bad={'g-date':(!v('g-date')||v('g-date')<today)&&T('Choose a date from today on.'),'g-name':v('g-name').length<2&&T('Tell us who to reply to.'),
   'g-phone':v('g-phone').replace(/\D/g,'').length<8&&T('A phone number with at least 8 digits.'),'g-email':!/^\S+@\S+\.\S+$/.test(v('g-email'))&&T('An email address like name@example.am.')};
  let first=null;for(const id in bad){const i=q(id),w=i.closest('.bk-f');w.classList.toggle('bad',!!bad[id]);w.querySelector('.bk-err').textContent=bad[id]||'';i.setAttribute('aria-invalid',!!bad[id]);if(bad[id]&&!first)first=i}
  if(first){first.focus();return}
  const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const sp=f.querySelector('[data-sp][aria-pressed=true]').textContent,set=f.querySelector('[data-set][aria-pressed=true]').textContent;
  const day=I.fmt?I.fmt(v('g-date'),{weekday:'long',day:'numeric',month:'long'}):v('g-date');
  f.innerHTML=`<div class="g-done"><div class="bk-tick"><svg viewBox="0 0 30 30"><path d="M5 16l7 7L25 8"/></svg></div><span class="lab">${T('Enquiry received')}</span><h2 tabindex="-1">${T('Thank you, {0}.',esc(v('g-name').split(/\s+/)[0]))}</h2>
   <p class="bk-sum">${T('We reply within one working day to confirm the space and plan the menu with you.')}</p>
   <dl class="dl"><dt>${T('When')}</dt><dd>${day}</dd><dt>${T('Space')}</dt><dd>${esc(sp)}</dd><dt>${T('Guests')}</dt><dd>${n()}</dd><dt>${T('Table menu')}</dt><dd>${esc(set)}${S.set?', '+money(n()*S.set):''}</dd></dl>
   <p class="small">${T('This is a demo. Nothing was sent.')}</p></div>`;
  f.querySelector('h2').focus();f.scrollIntoView({block:'center',behavior:'smooth'})});
sync();
})();
