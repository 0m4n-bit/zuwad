/* منصة زوّاد — الدورات المباشرة، صفحات المدربين، الباقات، ومساحة المدرّب */
(function(){
"use strict";

/* ═════ أيقونات وتنسيقات إضافية ═════ */
Object.assign(IC, {
  cal:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',
  pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  video:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3"/>',
  users:'<circle cx="9" cy="8" r="4"/><path d="M2 21c1.2-3.5 3.8-5.5 7-5.5s5.8 2 7 5.5"/><path d="M16 3.5a4 4 0 0 1 0 9M22 21c-.6-2.2-1.8-3.8-3.5-4.7"/>',
  chart:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>', money:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>', down:'<path d="M12 4v12M6 10l6 6 6-6"/><path d="M4 20h16"/>', up:'<path d="M12 16V4M6 10l6-6 6 6"/><path d="M4 20h16"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>', link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  megaphone:'<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M17 8a5 5 0 0 1 0 8"/>'
});

const css = `
.ev{background:var(--surface);border:1px solid var(--line);border-radius:18px;overflow:hidden;display:flex;flex-direction:column;text-decoration:none;color:inherit;transition:transform .2s,box-shadow .2s}
.ev:hover{transform:translateY(-2px);box-shadow:var(--shadow)}
.ev .top{display:flex;gap:12px;padding:14px 14px 0;align-items:flex-start}
.datebox{flex:none;width:58px;border-radius:14px;background:var(--brand);color:var(--cream);text-align:center;padding:6px 0;line-height:1.15}
.datebox b{display:block;font-family:var(--display);font-size:1.5rem}
.datebox small{font-size:.72rem;opacity:.85}
.ev h3{font-family:var(--body);font-size:1.04rem;margin:0}
.ev .who{display:flex;align-items:center;gap:6px;color:var(--muted);font-size:.85rem;margin-top:4px}
.ev .who img,.mini-av{width:22px;height:22px;border-radius:50%;object-fit:cover;background:var(--goldc);flex:none;display:inline-grid;place-items:center;font-size:.7rem;font-weight:700;color:var(--brand-dk)}
.ev .meta{display:flex;flex-wrap:wrap;gap:6px;padding:10px 14px 0}
.pill2{display:inline-flex;align-items:center;gap:5px;font-size:.78rem;font-weight:600;background:var(--sunk);border-radius:999px;padding:3px 10px;color:var(--fg)}
.pill2 svg{width:14px;height:14px}
.pill2.gold{background:var(--gold-soft);color:var(--gold)}
.pill2.ok{background:var(--ok-soft);color:var(--ok)}
.pill2.warn{background:var(--warn-soft);color:var(--warn)}
.ev .foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;padding:12px 14px 14px}
.tcard{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:16px;display:grid;gap:8px;justify-items:center;text-align:center;text-decoration:none;color:inherit;transition:transform .2s,box-shadow .2s}
.tcard:hover{transform:translateY(-2px);box-shadow:var(--shadow)}
.tav{width:72px;height:72px;border-radius:50%;object-fit:cover;background:var(--goldc);color:var(--brand-dk);display:grid;place-items:center;font-family:var(--display);font-size:1.8rem;font-weight:700;border:3px solid var(--surface);box-shadow:0 0 0 2px var(--line)}
.tcard b{font-size:1rem}.tcard small{color:var(--muted);font-size:.84rem}
.sched{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.sched li{display:flex;gap:12px;align-items:center;background:var(--sunk);border-radius:12px;padding:10px 12px}
.sched .d{font-family:var(--display);font-weight:700;min-width:84px}
.sched small{color:var(--muted)}
.trainer-chip{display:flex;align-items:center;gap:10px;background:var(--sunk);border-radius:14px;padding:10px;text-decoration:none}
.trainer-chip img,.trainer-chip .tav{width:44px;height:44px;font-size:1.1rem;border:0;box-shadow:none}
.trainer-chip small{display:block;color:var(--muted);font-size:.8rem}
.tp-cover{height:160px;background:var(--acc,var(--brand));position:relative;overflow:hidden}
.tp-cover img{width:100%;height:100%;object-fit:cover;opacity:.9}
.tp-head{display:grid;justify-items:center;text-align:center;gap:6px;margin-top:-56px;position:relative;z-index:1;padding-bottom:8px}
.tp-head .tav{width:112px;height:112px;font-size:2.6rem;border-width:5px}
.tp-head h1{font-size:1.5rem}
.tp-head p.t{color:var(--muted)}
.socials{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.socials a{font-size:.85rem;font-weight:600;background:var(--sunk);border-radius:999px;padding:4px 12px;text-decoration:none}
.bio{white-space:pre-line;max-width:60ch;margin-inline:auto;text-align:center;color:var(--fg)}
.badge-plan{display:inline-flex;align-items:center;gap:4px;font-size:.72rem;font-weight:700;background:var(--gold-soft);color:var(--gold);border-radius:999px;padding:2px 9px}
/* plans */
.cycle{display:flex;justify-content:center;margin:6px 0 18px}
.cycle .seg{width:min(340px,100%)}
.save{font-size:.72rem;background:var(--ok-soft);color:var(--ok);border-radius:999px;padding:1px 7px;margin-inline-start:4px}
.plans4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;align-items:stretch}
@media (max-width:1000px){.plans4{grid-template-columns:repeat(2,1fr)}}
@media (max-width:600px){.plans4{grid-template-columns:1fr}}
.pc{background:var(--surface);border:1.5px solid var(--line);border-radius:20px;padding:20px 18px;display:flex;flex-direction:column;gap:12px;position:relative}
.pc.hl{border-color:var(--brand);box-shadow:0 12px 32px rgb(101 31 42/.16)}
.pc .rib{position:absolute;top:-12px;inset-inline-start:18px;background:var(--goldc);color:var(--brand-dk);font-size:.75rem;font-weight:700;border-radius:999px;padding:3px 12px}
.pc h3{font-size:1.25rem;display:flex;align-items:baseline;gap:8px}
.pc h3 small{font-family:var(--body);font-size:.8rem;color:var(--muted);font-weight:600}
.pc .tg{color:var(--muted);font-size:.9rem;min-height:2.8em}
.pc .amt{font-family:var(--display);font-size:2rem;font-weight:700;line-height:1}
.pc .amt small{font-family:var(--body);font-size:.85rem;color:var(--muted);font-weight:500}
.pc ul{list-style:none;margin:0;padding:0;display:grid;gap:7px;font-size:.92rem}
.pc li{display:flex;gap:8px;align-items:flex-start}
.pc li svg{width:17px;height:17px;color:var(--ok);flex:none;margin-top:4px}
.pc li.first{font-weight:700;color:var(--muted)}
.pc .btn{margin-top:auto}
.rec-note{background:var(--gold-soft);border-radius:16px;padding:14px 16px;display:flex;gap:12px;align-items:flex-start;margin-top:18px}
.rec-note svg{width:26px;height:26px;color:var(--gold);flex:none}
/* studio */
.stabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}
.stabs::-webkit-scrollbar{display:none}
.stabs button{flex:none;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--surface);border-radius:999px;padding:6px 14px;min-height:40px;font-weight:600;font-size:.88rem;color:var(--muted)}
.stabs button svg{width:16px;height:16px}
.stabs button[aria-pressed="true"]{background:var(--fg);color:var(--bg);border-color:var(--fg)}
.kpis{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}
.kpi{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:14px;display:grid;gap:2px}
.kpi span{color:var(--muted);font-size:.8rem;font-weight:600}
.kpi b{font-family:var(--display);font-size:1.5rem}
.plancard{background:linear-gradient(135deg,var(--brand),var(--brand-dk));color:var(--cream);border-radius:18px;padding:18px;display:grid;gap:10px}
.plancard .h{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.plancard h3{font-size:1.25rem}
.plancard small{color:rgb(247 240 230/.75)}
.meter{display:grid;gap:4px;font-size:.85rem}
.meter .mbar{display:flex;justify-content:flex-start;height:8px;border-radius:999px;background:rgb(247 240 230/.18);overflow:hidden}
.meter .mbar i{display:block;height:100%;background:var(--goldc);border-radius:999px}
.sec{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:16px;display:grid;gap:12px}
.sec>h3{font-size:1.05rem;display:flex;align-items:center;justify-content:space-between;gap:8px}
.erow{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px}
.erow .datebox{width:52px}
.erow b{display:block}
.erow .acts{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
@media (max-width:560px){.erow{grid-template-columns:auto 1fr}.erow .acts{grid-column:1/-1;justify-content:flex-start}}
.btn.sm{min-height:38px;padding:5px 12px;font-size:.88rem}
.btn.danger{background:var(--warn-soft);color:var(--warn)}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media (max-width:560px){.grid2{grid-template-columns:1fr}}
.sessrow{display:grid;grid-template-columns:1.3fr .8fr .8fr 1.4fr auto;gap:8px;align-items:end;background:var(--sunk);border-radius:12px;padding:10px}
@media (max-width:640px){.sessrow{grid-template-columns:1fr 1fr}.sessrow .t{grid-column:1/-1}}
.sessrow input{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:8px 10px;min-height:42px;width:100%}
.sessrow label{font-size:.75rem;color:var(--muted);font-weight:600;display:grid;gap:2px}
.regrow{display:grid;gap:6px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px}
.regrow .h{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap}
.regrow .a{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.regrow select,.regrow input{background:var(--bg);border:1px solid var(--line);border-radius:10px;min-height:38px;padding:4px 10px}
.lock{display:flex;gap:10px;align-items:center;background:var(--sunk);border-radius:14px;padding:12px 14px;color:var(--muted);font-size:.9rem}
.lock svg{flex:none;width:20px;height:20px;color:var(--gold)}
.picker{display:flex;gap:10px;align-items:center}
.picker .pv{width:72px;height:72px;border-radius:14px;background:var(--sunk);overflow:hidden;flex:none;display:grid;place-items:center;color:var(--muted)}
.picker .pv.round{border-radius:50%}
.picker .pv.wide{width:128px;height:72px}
.picker .pv img{width:100%;height:100%;object-fit:cover}
.svc{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;background:var(--surface);border:1.5px solid var(--line);border-radius:14px;padding:12px;cursor:pointer;text-align:start}
.svc[aria-pressed="true"]{border-color:var(--brand);background:var(--primary-soft)}
.svc small{color:var(--muted);display:block}
.svc s{color:var(--muted);font-size:.85rem;margin-inline-end:4px}
.choose{display:grid;gap:8px}
.choose button{display:grid;grid-template-columns:1fr auto;gap:6px;align-items:center;text-align:start;border:1.5px solid var(--line);background:var(--surface);border-radius:14px;padding:12px}
.choose button[aria-pressed="true"]{border-color:var(--brand);background:var(--primary-soft)}
@media (max-width:820px){.evp>.panel{order:-1}}
.table{width:100%;border-collapse:collapse;font-size:.9rem}
.table th,.table td{padding:8px 6px;border-bottom:1px solid var(--line);text-align:start}
.table th{color:var(--muted);font-weight:600;font-size:.8rem}
`;
document.head.insertAdjacentHTML("beforeend", `<style>${css}</style>`);

/* ═════ أدوات ═════ */
const cfg = () => S.cfg || {};
const AR_DAYS = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const AR_MON = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
// التاريخ يجي يا "2026-12-20" يا تاريخ كامل من الجدول ("2026-12-19T20:00:00.000Z")
const pd = s => {
  if(!s) return null;
  const str = String(s);
  if(/^\d{4}-\d{2}-\d{2}$/.test(str)){ const [y,m,d] = str.split("-").map(Number); return new Date(y, m-1, d); }
  const d = new Date(str); return isNaN(d) ? null : d;
};
const dDay = s => { const d = pd(s); return d ? d.getDate() : ""; };
const dMon = s => { const d = pd(s); return d ? AR_MON[d.getMonth()] : ""; };
const dLong = s => { const d = pd(s); return d ? `${AR_DAYS[d.getDay()]} ${d.getDate()} ${AR_MON[d.getMonth()]}` : ""; };
const t12 = t => { if(!t) return ""; const [h,m] = t.split(":").map(Number); const pm = h >= 12; return `${((h+11)%12)+1}:${String(m).padStart(2,"0")} ${pm?"م":"ص"}`; };
const lim = n => n === -1 ? "بدون حد" : String(n);
const initial = n => esc(String(n||"؟").trim().charAt(0));
const avatar = (src, name, cls="tav") => src ? `<img class="${cls}" src="${esc(src)}" alt="">` : `<span class="${cls}">${initial(name)}</span>`;
const planById = id => (cfg().plans||[]).find(p => p.id === id);
const modeLbl = m => m === "inperson" ? "حضوري" : "أونلاين";
const regLbl = { pending:"بانتظار تأكيد المدرب", confirmed:"تسجيلك مؤكد", cancelled:"ملغي" };
const loading = `<div class="skel" style="min-height:160px"></div>`;
const isTrainer = () => S.user && S.user.role === "trainer";
const shareLink = path => {
  const base = location.origin + location.pathname;
  const m = path.match(/^\/(t|event)\/(.+)$/);
  return m ? base + "?" + (m[1] === "t" ? "t=" : "e=") + m[2] : base + "#" + path;
};

async function share(title, path){
  const url = shareLink(path);
  try{ if(navigator.share){ await navigator.share({ title, url }); return; } }catch(_){ return; }
  try{ await navigator.clipboard.writeText(url); toast("نسخنا الرابط"); }catch(_){ toast(url); }
}
function download(name, text){
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type:"text/csv;charset=utf-8" }));
  a.download = name; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* ═════ بطاقات ═════ */
function eventCard(e){
  const s0 = (e.sessions||[])[0] || {};
  const reg = S.my && (S.my.regs||[]).find(r => r.id === e.id && r.regStatus !== "cancelled");
  return `<a class="ev" href="#/event/${encodeURIComponent(e.id)}">
    <div class="top"><div class="datebox"><b class="num">${dDay(e.startDate)}</b><small>${dMon(e.startDate)}</small></div>
      <div style="min-width:0"><h3>${esc(e.title)}</h3><div class="who">${e.trainerAvatar?`<img src="${esc(e.trainerAvatar)}" alt="">`:`<span class="mini-av">${initial(e.trainerName)}</span>`}${esc(e.trainerName||"")}</div></div></div>
    <div class="meta"><span class="pill2">${sv(e.mode==="inperson"?"pin":"video",14)}${modeLbl(e.mode)}${e.mode==="inperson"&&e.location?" · "+esc(e.location):""}</span>
      ${s0.start?`<span class="pill2">${sv("clock",14)}${t12(s0.start)}</span>`:""}${(e.sessions||[]).length>1?`<span class="pill2">${sv("cal",14)}${e.sessions.length} جلسات</span>`:""}</div>
    <div class="foot">${e.price?`<span class="price num">${omr(e.price)} <small>ر.ع.</small></span>`:`<span class="price">مجانية</span>`}
      ${reg?`<span class="pill2 ${reg.regStatus==="confirmed"?"ok":"gold"}">${reg.regStatus==="confirmed"?"✔ مسجّل":"بانتظار التأكيد"}</span>`:`<span class="pill2 gold">سجّل الحين</span>`}</div></a>`;
}
function trainerCard(t){
  const tag = t.page ? `a class="tcard" href="#/t/${encodeURIComponent(t.slug)}"` : `div class="tcard"`;
  return `<${tag} style="${t.accent?`--acc:${esc(t.accent)}`:""}">${avatar(t.avatar, t.name)}
    <div><b>${esc(t.name)}</b>${t.priority?` <span class="badge-plan">${sv("star",12)}${esc(t.planName)}</span>`:""}</div><small>${esc(t.title||"")}</small>
    ${t.events?`<span class="pill2">${sv("cal",14)}${t.events} دورة قادمة</span>`:""}</${t.page?"a":"div"}>`;
}

/* ═════ المدرب تحت الورشة المسجّلة ═════ */
window.courseTrainerHTML = function(id){
  const t = (cfg().courseTrainers||{})[id]; if(!t) return "";
  const inner = `${avatar(t.avatar, t.name)}<div><small>تقديم</small><b>${esc(t.name)}</b>${t.title?`<small>${esc(t.title)}</small>`:""}</div>`;
  return t.slug ? `<a class="trainer-chip" href="#/t/${encodeURIComponent(t.slug)}">${inner}</a>` : `<div class="trainer-chip">${inner}</div>`;
};

/* ═════ الرئيسية: الدورات المباشرة والمدربين ═════ */
window.homeLiveHTML = function(){
  const ev = cfg().events || [], tr = cfg().trainers || [];
  return `${ev.length?`<section aria-labelledby="liveT"><div class="shead"><div><h2 id="liveT">الدورات المباشرة القادمة</h2><p>ورش ودورات حضورية وأونلاين من مدربين زوّاد</p></div></div>
      <div class="rail">${ev.slice(0,12).map(eventCard).join("")}</div></section>`:""}
    ${tr.length?`<section aria-labelledby="trT"><div class="shead"><div><h2 id="trT">مدربين زوّاد</h2></div><a class="link" href="#/trainers">كل المدربين</a></div>
      <div class="rail" style="grid-auto-columns:minmax(180px,46%)">${tr.slice(0,10).map(trainerCard).join("")}</div></section>`:""}`;
};

/* ═════ صفحة الدورة المباشرة ═════ */
S.evCache = S.evCache || {};
V.event = ([id]) => {
  const c = S.evCache[id];
  if(!c){ api("event",{ id }).then(j => { S.evCache[id] = j; rerender(); }).catch(err => { S.evCache[id] = { error: err.msg }; rerender(); }); return `<div class="wrap" style="padding-block:20px">${loading}</div>`; }
  if(c.error) return `<div class="wrap"><a class="back" href="#/">${sv("back",18)}الرئيسية</a><div class="empty" style="margin-top:16px">${esc(c.error)}</div></div>`;
  const e = c.event, t = c.trainer || {};
  const reg = S.my && (S.my.regs||[]).find(r => r.id === e.id && r.regStatus !== "cancelled");
  const full = e.seatsLeft === 0;
  let cta;
  if(reg) cta = `<div class="note" style="display:grid;gap:6px"><b style="color:var(--fg)">${reg.regStatus==="confirmed"?"✔ ":""}${regLbl[reg.regStatus]}</b>
      ${reg.regStatus==="confirmed" && reg.meetingLink ? `<a class="btn primary" href="${esc(reg.meetingLink)}" target="_blank" rel="noopener">${sv("video",18)}رابط الحضور</a>` : reg.regStatus==="pending" ? `<span>المدرب بيتواصل معك${e.price?" بخصوص الدفع":""} ويأكد تسجيلك.</span>`:""}</div>`;
  else if(S.user && t.userId === S.user.id) cta = `<a class="btn ghost block" href="#/profile" data-ptab-go="studio">هذي دورتك — افتح مساحة المدرّب</a>`;
  else if(full) cta = `<button class="btn ghost block" disabled>المقاعد اكتملت</button>`;
  else if(!S.user) cta = `<a class="btn primary block" href="#/profile?next=event/${encodeURIComponent(e.id)}">${sv("user")}سجّل دخولك عشان تسجّل</a>`;
  else cta = `<form class="stack" id="evRegF" data-id="${esc(e.id)}" data-needrc="${e.price&&e.payNumber?1:0}" novalidate>
      ${e.price ? (e.payNumber ? `<div class="pay"><b>حوّل ${omr(e.price)} ر.ع. للمدرب على:</b>
          <div class="r"><span class="no num" dir="ltr">+968 ${esc(String(e.payNumber).replace(/^\+?968/,"").replace(/(\d{4})(\d{4})/,"$1 $2"))}</span><button type="button" class="btn ghost sm" data-copy="${esc(e.payNumber)}">نسخ الرقم</button></div>
          ${e.payName?`<small>باسم: <b dir="ltr">${esc(e.payName)}</b></small>`:""}</div>
        <div class="field"><label>صورة إيصال التحويل</label><label class="up ${S.erRc?"has":""} ${S.erUp==="ok"?"ok":""}"><input type="file" accept="image/*" id="erRc">
          <div class="th">${S.erRcURL?`<img src="${S.erRcURL}" alt="">`:sv("img",24)}</div><span id="erRcTxt">${{up:"جارٍ رفع الإيصال…",ok:"✔ تم رفع الإيصال",fail:"ما انرفع، اختر الصورة مرة ثانية"}[S.erUp]||"اضغط واختر صورة الإيصال"}</span></label></div>`
        : `<div class="note">المدرب بيتواصل معك بعد التسجيل بخصوص طريقة الدفع.</div>`) : ""}
      <div class="field"><label for="erPh">رقم الهاتف (واتساب)</label><input id="erPh" type="tel" dir="ltr" value="${esc(S.user.phone||"")}" placeholder="9XXXXXXX"></div>
      <div class="field"><label for="erNote">ملاحظة للمدرب (اختياري)</label><input id="erNote"></div>
      <span class="err" id="erErr" hidden></span>
      <button class="btn primary block" type="submit">${sv("check")}${e.price?"سجّل في الدورة":"سجّل مجاناً"}</button>
      ${e.price?`<p class="hint">الدفع يروح للمدرب مباشرة، وهو اللي يأكد مقعدك بعد ما يتأكد من الإيصال.</p>`:""}</form>`;
  return `<div class="wrap"><a class="back" href="#/">${sv("back",18)}الرئيسية</a>
  <div class="cpage evp">
    <div style="display:grid;gap:14px">
      <div class="media">${e.image?`<img src="${esc(e.image)}" alt="">`:`<div class="cover"><span class="glyph">${initial(e.title)}</span><span class="tag">${modeLbl(e.mode)}</span><span class="ttl">${esc(e.title)}</span></div>`}</div>
      <div class="panel"><h3 style="font-size:1.05rem">${sv("cal",18)} الجدول</h3><ul class="sched">${(e.sessions||[]).map(s=>`<li><span class="d">${dLong(s.date)}</span><div>${s.title?`<b>${esc(s.title)}</b><br>`:""}<small class="num">${s.start?t12(s.start):""}${s.end?" – "+t12(s.end):""}</small></div></li>`).join("")}</ul></div>
      ${e.details?`<div class="panel"><h3 style="font-size:1.05rem">عن الدورة</h3><div class="details">${esc(e.details)}</div></div>`:""}
    </div>
    <div class="panel"><span class="cat">${modeLbl(e.mode)} ${e.category?" · "+esc(e.category):""}</span>
      <h1>${esc(e.title)}</h1>${e.short?`<p style="color:var(--muted)">${esc(e.short)}</p>`:""}
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <span class="pill2">${sv("cal",14)}${dLong(e.startDate)}</span>
        ${e.mode==="inperson"&&e.location?`<span class="pill2">${sv("pin",14)}${esc(e.location)}</span>`:`<span class="pill2">${sv("video",14)}أونلاين</span>`}
        ${e.seatsLeft!=null?`<span class="pill2 ${e.seatsLeft<=3?"warn":""}">${sv("users",14)}${e.seatsLeft?`باقي ${e.seatsLeft} مقعد`:"اكتملت المقاعد"}</span>`:""}
      </div>
      <div>${e.price?`<span class="price num">${omr(e.price)} <small>ر.ع.</small></span>`:`<span class="price">مجانية</span>`}</div>
      ${cta}
      ${t.page?`<a class="trainer-chip" href="#/t/${encodeURIComponent(t.slug||"")}">`:`<div class="trainer-chip">`}${avatar(t.avatar, t.name)}<div><b>${esc(t.name||"")}</b><small>${esc(t.title||"")}</small></div>${t.page?"</a>":"</div>"}
      <button class="btn ghost" data-share-ev="${esc(e.id)}" data-title="${esc(e.title)}">${sv("share",18)}شارك الدورة</button>
    </div></div></div>${footer()}`;
};

/* ═════ صفحة المدرب ═════ */
S.tCache = S.tCache || {};
V.t = ([slug]) => {
  slug = String(slug||"").toLowerCase();
  let c = S.tCache[slug];
  if(!c || c.quick){
    if(!S.tLoading || S.tLoading !== slug){
      S.tLoading = slug;
      api("trainer",{ slug }).then(j => { S.tCache[slug] = j; S.tLoading = null; rerender(); })
        .catch(err => { S.tLoading = null; if(!S.tCache[slug] || S.tCache[slug].quick){ S.tCache[slug] = { error: err.msg }; rerender(); } });
    }
    // نعرض الصفحة على طول من بيانات المنصة المحفوظة، ونحدّثها لما يرد الخادم
    const qt = (cfg().trainers||[]).find(t => t.slug === slug && t.page);
    if(qt){
      c = { quick:true, trainer:qt, events:(cfg().events||[]).filter(e => e.trainerId === qt.userId),
            courses:(cfg().courses||[]).filter(x => x.trainerId === qt.userId) };
    } else if(!c) return `<div class="wrap" style="padding-block:20px">${loading}</div>`;
  }
  if(c.error) return `<div class="wrap"><a class="back" href="#/trainers">${sv("back",18)}المدربين</a><div class="empty" style="margin-top:16px">${esc(c.error)}</div></div>`;
  const t = c.trainer, so = t.socials || {};
  const links = [["instagram","إنستقرام",v=>"https://instagram.com/"+v.replace(/^@/,"")],["x","X",v=>"https://x.com/"+v.replace(/^@/,"")],["tiktok","تيك توك",v=>"https://tiktok.com/@"+v.replace(/^@/,"")],
    ["youtube","يوتيوب",v=>v],["linkedin","لينكدإن",v=>v],["website","الموقع",v=>v],["whatsapp","واتساب",v=>"https://wa.me/"+v.replace(/\D/g,"").replace(/^(\d{8})$/,"968$1")]]
    .filter(([k]) => so[k]).map(([k,l,f]) => { let u = f(so[k]); if(!/^https?:/.test(u)) u = "https://" + u; return `<a href="${esc(u)}" target="_blank" rel="noopener">${l}</a>`; }).join("");
  return `<div style="${t.accent?`--acc:${esc(t.accent)};`:""}">
    <div class="tp-cover">${t.cover?`<img src="${esc(t.cover)}" alt="">`:""}</div>
    <div class="wrap"><div class="tp-head">${avatar(t.avatar, t.name)}
      <h1>${esc(t.name)}</h1>${t.title?`<p class="t">${esc(t.title)}${t.city?" · "+esc(t.city):""}</p>`:""}
      ${t.priority?`<span class="badge-plan">${sv("star",12)}مدرب ${esc(t.planName)}</span>`:""}
      ${links?`<div class="socials">${links}</div>`:""}
      <button class="btn ghost sm" data-share-t="${esc(t.slug)}" data-title="${esc(t.name)}">${sv("share",16)}شارك الصفحة</button></div>
      ${t.bio?`<p class="bio" style="margin-block:10px 4px">${esc(t.bio)}</p>`:""}
      <section><div class="shead"><h2>الدورات القادمة</h2></div>${c.events.length?`<div class="grid">${c.events.map(e=>eventCard(Object.assign({ trainerName:t.name, trainerAvatar:t.avatar }, e))).join("")}</div>`:`<div class="empty">ما فيه دورات قادمة حالياً.</div>`}</section>
      ${c.courses.length?`<section><div class="shead"><h2>الورش المسجّلة</h2></div><div class="grid">${c.courses.map(cardHTML).join("")}</div></section>`:""}
    </div></div>${footer()}`;
};

/* ═════ دليل المدربين ═════ */
V.trainers = () => {
  const tr = cfg().trainers || [];
  const q = (S.tq||"").trim();
  const shown = q ? tr.filter(t => (t.name+" "+(t.title||"")+" "+(t.city||"")).includes(q)) : tr;
  return `<div class="wrap" style="padding-block:20px;display:grid;gap:14px">
    <div class="shead"><div><h2>دليل المدربين</h2><p>${tr.length} مدرب</p></div><a class="btn soft sm" href="#/plans">${sv("mic",16)}انضم كمدرّب</a></div>
    <input class="field-search" id="tq" type="search" placeholder="ابحث بالاسم أو التخصص أو المدينة" value="${esc(S.tq||"")}" style="background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 14px;min-height:46px">
    ${shown.length?`<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(170px,1fr))">${shown.map(trainerCard).join("")}</div>`:`<div class="empty">ما فيه نتائج.</div>`}
  </div>${footer()}`;
};

/* ═════ صفحة الباقات ═════ */
V.plans = () => {
  const plans = cfg().plans || [];
  const y = S.cycle === "yearly";
  const cur = S.studio && S.studio.plan && S.studio.plan.id;
  const card = (p, i) => {
    const amt = y ? p.yearly : p.monthly;
    const yearSave = p.monthly ? Math.round(p.monthly*12 - p.yearly) : 0;
    const feats = p.features.map((f, k) => `<li class="${k===0 && /^كل مزايا/.test(f) ? "first" : ""}">${k===0 && /^كل مزايا/.test(f) ? "" : sv("check",17)}${esc(f)}</li>`).join("");
    let btn;
    if(cur === p.id) btn = `<button class="btn ghost block" disabled>باقتك الحالية</button>`;
    else if(!p.monthly) btn = isTrainer() ? `<a class="btn ghost block" href="#/profile" data-ptab-go="studio">ابدأ مجاناً</a>` : `<a class="btn ghost block" href="#/profile?role=trainer" data-amode-go="register">ابدأ مجاناً</a>`;
    else btn = `<button class="btn ${p.highlight?"primary":"soft"} block" data-pick-plan="${esc(p.id)}">اشترك في ${esc(p.name)}</button>`;
    return `<div class="pc ${p.highlight?"hl":""}">${p.highlight?`<span class="rib">الأكثر طلباً</span>`:""}
      <h3>${esc(p.name)} <small>${esc(p.nameEn||"")}</small></h3><p class="tg">${esc(p.tagline||"")}</p>
      <div class="amt num">${amt?omr(amt).replace(/\.?0+$/,""):"0"} <small>ر.ع. ${amt?(y?"/ سنوياً":"/ شهرياً"):""}</small></div>
      ${y && yearSave>0?`<span class="save" style="justify-self:start">توفّر ${yearSave} ر.ع.</span>`:""}
      <ul>${feats}</ul>${btn}</div>`;
  };
  return `<div class="wrap" style="padding-block:22px">
    <div style="text-align:center;display:grid;gap:6px;justify-items:center"><h1 style="font-size:clamp(1.5rem,4.5vw,2.2rem)">باقات المدربين</h1>
      <p style="color:var(--muted);max-width:52ch">أعلن عن دوراتك المباشرة، نظّم المسجّلين والمواعيد، وخلّ جمهورك يوصل لك من مكان واحد.</p></div>
    <div class="cycle"><div class="seg" role="group"><button data-cycle="monthly" aria-pressed="${!y}">شهري</button><button data-cycle="yearly" aria-pressed="${y}">سنوي <span class="save">شهرين مجاناً</span></button></div></div>
    ${plans.length?`<div class="plans4">${plans.map(card).join("")}</div>`:loading}
    <div class="rec-note">${sv("megaphone",26)}<div><b>الورش المسجّلة متاحة في كل الباقات</b><p style="color:var(--muted);font-size:.92rem">نصمم ملفات ورشتك (العرض التقديمي والملف المصاحب)، ونسوّقها بريل موشن وبوست ترويجي على حساب المنصة، مقابل عمولة ${cfg().commission||20}٪ من المبيعات. وأرباحك نحوّلها لك أسبوعياً أو شهرياً.</p></div></div>
  </div>${footer()}`;
};

/* ═════ تسجيلاتي (المتدرب) ═════ */
window.myRegsHTML = function(){
  const my = S.my; if(!my) return loading;
  const list = (my.regs||[]).filter(r => r.regStatus !== "cancelled");
  if(!list.length) return `<div class="empty">${sv("cal",40)}<p>ما سجّلت في دورات مباشرة للحين.</p><a class="btn primary" style="margin-top:12px" href="#/">تصفّح الدورات</a></div>`;
  return `<div class="list">${list.map(r => `<div class="erow"><div class="datebox"><b class="num">${dDay(r.startDate)}</b><small>${dMon(r.startDate)}</small></div>
    <div style="min-width:0"><b>${esc(r.title)}</b><small style="color:var(--muted)">${esc(r.trainerName||"")} · ${modeLbl(r.mode)}${r.mode==="inperson"&&r.location?" · "+esc(r.location):""}</small><br>
    <span class="pill2 ${r.regStatus==="confirmed"?"ok":"gold"}" style="margin-top:4px">${regLbl[r.regStatus]}</span></div>
    <div class="acts">${r.regStatus==="confirmed"&&r.meetingLink?`<a class="btn primary sm" href="${esc(r.meetingLink)}" target="_blank" rel="noopener">${sv("video",16)}رابط الحضور</a>`:""}
      <a class="btn ghost sm" href="#/event/${encodeURIComponent(r.id)}">التفاصيل</a>
      <button class="btn danger sm" data-cancel-reg="${esc(r.regId)}">إلغاء</button></div></div>`).join("")}</div>`;
};

/* ═════ مساحة المدرّب ═════ */
async function loadStudio(force){
  if(S.studio && !force) return S.studio;
  try{ S.studio = await api("trainer.me"); }catch(e){ S.studio = { error: e.msg }; }
  if(S.studio && S.user) S.studio._uid = S.user.id;
  return S.studio;
}
const STABS = [["home","نظرة","chart"],["events","دوراتي","cal"],["regs","المسجّلين","users"],["page","صفحتي","user"],["plan","باقتي","star"],["earn","أرباحي","money"],["svc","الخدمات التسويقية","megaphone"]];

window.studioHTML = function(){
  const st = S.studio;
  if(!st){ loadStudio().then(rerender); return loading; }
  if(st.error) return `<div class="note">${esc(st.error)}</div>`;
  if(!st.profile && S.stab !== "page") S.stab = "page";
  const tab = S.stab || "home";
  const body = { home:sHome, events:sEvents, regs:sRegs, page:sPage, plan:sPlan, earn:sEarn, svc:sSvc, rec:sRec }[tab]();
  return `<div style="display:grid;gap:14px">
    ${st.profile?`<div class="stabs" role="group" aria-label="أقسام مساحة المدرّب">${STABS.map(([k,l,i])=>`<button data-stab="${k}" aria-pressed="${tab===k}">${sv(i,16)}${l}</button>`).join("")}</div>`
      :`<div class="tbanner"><h3>أهلاً فيك <em>كمدرّب</em></h3><p>أول خطوة: جهّز صفحتك العامة. بعدها تقدر تعلن عن دوراتك المباشرة وتستقبل التسجيلات.</p></div>`}
    ${body}</div>`;
};

function planMeter(label, used, max){
  const pct = max === -1 ? (used ? 12 : 0) : max ? Math.min(100, Math.round(used/max*100)) : 0;
  return `<div class="meter"><div style="display:flex;justify-content:space-between"><span>${label}</span><span class="num">${used} / ${max===-1?"∞":max}</span></div><div class="mbar"><i style="width:${max===0?0:pct}%"></i></div></div>`;
}
function planCard(){
  const st = S.studio, p = st.plan, pr = st.profile || {};
  const exp = pr.expires && p.id !== "free" ? fmtDate(pr.expires) : "";
  return `<div class="plancard"><div class="h"><div><small>باقتك</small><h3>${esc(p.name)}</h3>${exp?`<small>تتجدد/تنتهي في ${exp}</small>`:""}</div>
    <button class="btn gold sm" data-stab="plan">${p.id==="free"?"رقّي باقتك":"إدارة الاشتراك"}</button></div>
    ${planMeter("الورش المجانية النشطة", st.usage.free, p.freeLive)}
    ${planMeter("الدورات المدفوعة النشطة", st.usage.paid, p.paidLive)}</div>`;
}
function sHome(){
  const st = S.studio, pr = st.profile, ev = st.events.filter(e => e.active);
  const pendingRegs = st.events.reduce((s, e) => s + (e.regs - e.confirmed), 0);
  return `${planCard()}
    <div class="kpis">
      <div class="kpi"><span>دورات نشطة</span><b class="num">${ev.length}</b></div>
      <div class="kpi"><span>تسجيلات تنتظر تأكيدك</span><b class="num">${pendingRegs}</b></div>
      ${st.stats?`<div class="kpi"><span>المشاهدات</span><b class="num">${st.stats.views}</b></div><div class="kpi"><span>كل التسجيلات</span><b class="num">${st.stats.regs}</b></div>`
        :`<div class="kpi" style="grid-column:span 2"><span>الإحصائيات</span><small style="color:var(--muted)">متاحة من الباقة الأساسية</small></div>`}
      <div class="kpi"><span>رصيد أرباحك</span><b class="num">${omr(st.earnings.balance)}</b></div>
    </div>
    ${(st.plan.perks||[]).includes("page")
      ? `<div class="sec"><h3>رابط صفحتك<button class="btn ghost sm" data-share-t="${esc(pr.slug)}" data-title="${esc(S.user.name)}">${sv("share",16)}شارك</button></h3>
          <a href="#/t/${esc(pr.slug)}" dir="ltr" style="font-weight:600;word-break:break-all">${esc(shareLink("/t/"+pr.slug))}</a></div>`
      : `<div class="sec"><h3>صفحتك الخاصة ورابط مشاركتها</h3><div class="lock">${sv("star")}<span>صفحة المدرب الخاصة ورابطها متاحة في الباقة الاحترافية والأعمال. دوراتك تظهر في المنصة وتقدر تشارك رابط كل دورة.</span></div>
          <button class="btn gold sm" data-stab="plan" style="justify-self:start">رقّي باقتك</button></div>`}
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" data-new-ev>${sv("plus")}أعلن عن دورة جديدة</button><button class="btn soft" data-stab="svc">${sv("megaphone")}اطلب ريل أو بوست</button><button class="btn soft" data-stab="rec">${sv("video")}اطلب بيع ورشة مسجّلة</button></div>`;
}

const evStatus = { pending:["بانتظار مراجعة زوّاد","gold"], approved:["منشورة","ok"], rejected:["مرفوضة","warn"], hidden:["مخفية","warn"] };
function sEvents(){
  if(S.evEdit) return eventForm(S.evEdit);
  const st = S.studio;
  return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3 style="font-size:1.1rem">دوراتي المباشرة</h3><button class="btn primary sm" data-new-ev>${sv("plus",16)}دورة جديدة</button></div>
    ${st.events.length?`<div class="list">${st.events.map(e => { const [l,c] = evStatus[e.status]||[e.status,""];
      return `<div class="erow"><div class="datebox"><b class="num">${dDay(e.startDate)}</b><small>${dMon(e.startDate)}</small></div>
      <div style="min-width:0"><b>${esc(e.title)}</b><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px"><span class="pill2 ${c}">${l}</span>${e.active?"":`<span class="pill2">انتهت</span>`}
        <span class="pill2">${e.price?omr(e.price)+" ر.ع.":"مجانية"}</span><span class="pill2">${sv("users",14)}${e.confirmed}/${e.regs}${e.seats?" من "+e.seats:""}</span>${S.studio.stats?`<span class="pill2">👁 ${e.views}</span>`:""}</div>
        ${e.note?`<small style="color:var(--warn)">ملاحظة زوّاد: ${esc(e.note)}</small>`:""}</div>
      <div class="acts"><button class="btn ghost sm" data-ev-regs="${esc(e.id)}">${sv("users",16)}المسجّلين</button><button class="btn ghost sm" data-edit-ev="${esc(e.id)}">${sv("edit",16)}تعديل</button>
        ${e.status==="approved"?`<button class="btn ghost sm" data-share-ev="${esc(e.id)}" data-title="${esc(e.title)}">${sv("share",16)}</button>`:""}</div></div>`; }).join("")}</div>`
      :`<div class="empty">${sv("cal",40)}<p>ما أعلنت عن دورات للحين.</p></div>`}
    <p class="hint">كل دورة جديدة أو تعديل كبير (العنوان، الوصف، السعر، الصورة) يمر على مراجعة فريق زوّاد قبل ما يظهر.</p>`;
}

function eventForm(e){
  const st = S.studio, p = st.plan, perks = p.perks || [];
  const ss = e.sessions && e.sessions.length ? e.sessions : [{ date:"", start:"", end:"", title:"" }];
  const canPaid = p.paidLive !== 0;
  return `<form class="sec" id="evF" novalidate><h3>${e.id?"تعديل الدورة":"دورة مباشرة جديدة"}<button type="button" class="btn ghost sm" data-ev-cancel>${sv("x",16)}إلغاء</button></h3>
    <div class="field"><label for="eTitle">اسم الدورة</label><input id="eTitle" value="${esc(e.title)}" required></div>
    <div class="grid2"><div class="field"><label>النوع</label><div class="seg" role="group"><button type="button" data-emode="online" aria-pressed="${e.mode!=="inperson"}">${sv("video",16)}أونلاين</button><button type="button" data-emode="inperson" aria-pressed="${e.mode==="inperson"}">${sv("pin",16)}حضوري</button></div></div>
      <div class="field"><label for="eCat">التصنيف</label><input id="eCat" value="${esc(e.category)}" placeholder="مثلاً: صناعة المحتوى"></div></div>
    <div class="field" id="eLocW" ${e.mode==="inperson"?"":"hidden"}><label for="eLoc">المكان</label><input id="eLoc" value="${esc(e.location)}" placeholder="مثلاً: مسقط، فندق …"></div>
    <div class="field" id="eMeetW" ${e.mode==="inperson"?"hidden":""}><label for="eMeet">رابط الاجتماع (Zoom / Meet)</label>
      ${perks.includes("meeting")?`<input id="eMeet" type="url" dir="ltr" value="${esc(e.meetingLink)}" placeholder="https://"><span class="hint">يظهر للمسجّلين المؤكدين بس.</span>`
        :`<div class="lock">${sv("star")}<span>إضافة رابط الاجتماع متاحة من الباقة الأساسية. تقدر ترسله للمسجّلين بنفسك.</span></div>`}</div>
    <div class="grid2"><div class="field"><label for="ePrice">السعر (ر.ع.) — صفر = مجانية</label><input id="ePrice" type="number" min="0" step="0.5" inputmode="decimal" dir="ltr" value="${e.price||0}" ${canPaid?"":"max=0"}>
        ${canPaid?`<span class="hint">المسجّل يحوّل لك مباشرة ويرفع الإيصال.${(st.profile||{}).payNumber?"":` <button type="button" class="link" data-stab="page">أضف رقم التحويل حقك</button>`}</span>`:`<span class="hint">الدورات المدفوعة متاحة من الباقة الأساسية. <button type="button" class="link" data-stab="plan">رقّي باقتك</button></span>`}</div>
      <div class="field"><label for="eSeats">عدد المقاعد (اختياري)</label><input id="eSeats" type="number" min="0" inputmode="numeric" dir="ltr" value="${e.seats||""}" placeholder="بدون حد"></div></div>
    <div class="field"><label>المواعيد</label><div class="list" id="sess">${ss.map((s,i)=>sessRow(s,i,ss.length)).join("")}</div>
      <button type="button" class="btn ghost sm" data-add-sess style="justify-self:start">${sv("plus",16)}إضافة جلسة</button></div>
    <div class="field"><label for="eShort">وصف قصير</label><input id="eShort" value="${esc(e.short)}" maxlength="300"></div>
    <div class="field"><label for="eDet">التفاصيل (المحاور، لمن الدورة، ايش بيطلع فيه المتدرب…)</label><textarea id="eDet" rows="6" style="background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px 12px">${esc(e.details)}</textarea></div>
    <div class="field"><label>صورة الدورة (اختياري)</label><div class="picker"><div class="pv wide" id="eImgPv">${e.image?`<img src="${esc(e.image)}" alt="">`:sv("img",22)}</div>
      <label class="btn ghost sm" style="cursor:pointer">${sv("up",16)}رفع صورة<input type="file" accept="image/*" data-img-for="eImg" hidden></label><input type="hidden" id="eImg" value="${esc(e.image)}"></div></div>
    <span class="err" id="eErr" hidden></span>
    <button class="btn primary" type="submit">${sv("check")}${e.id?"حفظ التعديلات":"إرسال للمراجعة"}</button>
    ${e.id?`<button type="button" class="btn danger" data-del-ev="${esc(e.id)}">${sv("trash",16)}حذف الدورة</button>`:""}
  </form>`;
}
function sessRow(s, i, n){
  return `<div class="sessrow" data-i="${i}"><label>التاريخ<input type="date" data-s="date" value="${esc(s.date)}" dir="ltr"></label>
    <label>من<input type="time" data-s="start" value="${esc(s.start)}" dir="ltr"></label><label>إلى<input type="time" data-s="end" value="${esc(s.end)}" dir="ltr"></label>
    <label class="t">عنوان الجلسة (اختياري)<input data-s="title" value="${esc(s.title)}"></label>
    ${n>1?`<button type="button" class="btn danger sm" data-rm-sess="${i}" aria-label="حذف الجلسة">${sv("trash",16)}</button>`:"<span></span>"}</div>`;
}
function readSessions(){ return [...document.querySelectorAll(".sessrow")].map(r => { const o = {}; r.querySelectorAll("[data-s]").forEach(i => o[i.dataset.s] = i.value); return o; }); }
function readEventForm(){
  const mode = (document.querySelector("[data-emode][aria-pressed=true]")||{}).dataset?.emode || "online";
  return Object.assign({}, S.evEdit, { title:$("#eTitle").value.trim(), mode, category:$("#eCat").value.trim(), location:($("#eLoc")||{}).value||"",
    meetingLink:($("#eMeet")||{}).value||"", price:+$("#ePrice").value||0, seats:+$("#eSeats").value||0, sessions:readSessions(),
    short:$("#eShort").value.trim(), details:$("#eDet").value, image:$("#eImg").value });
}

function sRegs(){
  const st = S.studio;
  const evs = st.events;
  if(!evs.length) return `<div class="empty"><p>ما عندك دورات للحين.</p></div>`;
  const id = S.regEv && evs.some(e=>e.id===S.regEv) ? S.regEv : evs[0].id; S.regEv = id;
  const ev = evs.find(e => e.id === id);
  const R = S.regsCache && S.regsCache[id];
  if(!R){ api("trainer.regs",{ eventId:id }).then(j => { S.regsCache = Object.assign(S.regsCache||{}, { [id]: j }); rerender(); }).catch(err => toast(err.msg)); }
  return `<div class="sec"><div class="field"><label for="regEv">الدورة</label><select id="regEv" style="background:var(--bg);border:1px solid var(--line);border-radius:12px;min-height:46px;padding:6px 10px">${evs.map(e=>`<option value="${esc(e.id)}" ${e.id===id?"selected":""}>${esc(e.title)} — ${dLong(e.startDate)}</option>`).join("")}</select></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="pill2">${sv("users",14)}${ev.regs} مسجّل</span><span class="pill2 ok">${ev.confirmed} مؤكد</span><span class="pill2">${ev.paidCount} دفع</span>
      ${R&&R.canExport?`<button class="btn ghost sm" data-export="${esc(id)}" style="margin-inline-start:auto">${sv("down",16)}تحميل Excel</button>`:`<span class="pill2 gold" style="margin-inline-start:auto">${sv("star",14)}Excel في الاحترافية</span>`}</div></div>
    ${!R?loading:R.regs.length?`<div class="list">${R.regs.map(r=>`<div class="regrow"><div class="h"><div><b>${esc(r.name)}</b> <small style="color:var(--muted)" dir="ltr">${esc(r.phone||"")}</small><br><small style="color:var(--muted)" dir="ltr">${esc(r.email)}</small></div>
        <span class="pill2 ${r.status==="confirmed"?"ok":r.status==="cancelled"?"warn":"gold"}">${{pending:"بانتظار التأكيد",confirmed:"مؤكد",cancelled:"ملغي"}[r.status]}</span></div>
        ${r.note?`<small style="color:var(--muted)">ملاحظة المسجّل: ${esc(r.note)}</small>`:""}
        ${r.receiptUrl?`<a class="btn soft sm" style="justify-self:start" href="${esc(r.receiptUrl)}" target="_blank" rel="noopener">${sv("img",16)}عرض إيصال التحويل</a>`:""}
        <div class="a">${r.status!=="confirmed"?`<button class="btn primary sm" data-reg="${esc(r.id)}" data-st="confirmed">${sv("check",16)}تأكيد</button>`:""}
          ${r.status!=="cancelled"?`<button class="btn ghost sm" data-reg="${esc(r.id)}" data-st="cancelled">إلغاء</button>`:`<button class="btn ghost sm" data-reg="${esc(r.id)}" data-st="pending">استرجاع</button>`}
          ${ev.price?`<button class="btn ${r.paid?"soft":"ghost"} sm" data-reg="${esc(r.id)}" data-paid="${r.paid?0:1}">${r.paid?"✔ مدفوع":"سجّل الدفع"}</button>`:""}
          ${R.canTag?`<input placeholder="تصنيف" value="${esc(r.tag)}" data-tag="${esc(r.id)}" style="width:110px">`:""}
          ${r.phone?`<a class="btn ghost sm" target="_blank" rel="noopener" href="https://wa.me/${esc(String(r.phone).replace(/\D/g,"").replace(/^(\d{8})$/,"968$1"))}">واتساب</a>`:""}</div></div>`).join("")}</div>`
      :`<div class="empty"><p>ما فيه مسجّلين للحين. شارك رابط الدورة!</p></div>`}`;
}

function sPage(){
  const pr = (S.studio && S.studio.profile) || {}, p = S.studio.plan, so = pr.socials || {};
  const canAcc = (p.perks||[]).includes("customize");
  const suggest = (S.user.email||"").split("@")[0].toLowerCase().replace(/[^a-z0-9-]/g,"").slice(0,30);
  return `<form class="sec" id="pageF" novalidate><h3>صفحتك العامة${pr.slug&&(p.perks||[]).includes("page")?`<a class="btn ghost sm" href="#/t/${esc(pr.slug)}">عرض الصفحة</a>`:""}</h3>
    <div class="grid2"><div class="field"><label>الصورة الشخصية</label><div class="picker"><div class="pv round" id="pAvPv">${pr.avatar?`<img src="${esc(pr.avatar)}" alt="">`:sv("user",24)}</div>
        <label class="btn ghost sm" style="cursor:pointer">${sv("up",16)}رفع<input type="file" accept="image/*" data-img-for="pAv" hidden></label><input type="hidden" id="pAv" value="${esc(pr.avatar)}"></div></div>
      <div class="field"><label>صورة الغلاف</label><div class="picker"><div class="pv wide" id="pCvPv">${pr.cover?`<img src="${esc(pr.cover)}" alt="">`:sv("img",22)}</div>
        <label class="btn ghost sm" style="cursor:pointer">${sv("up",16)}رفع<input type="file" accept="image/*" data-img-for="pCv" hidden></label><input type="hidden" id="pCv" value="${esc(pr.cover)}"></div></div></div>
    <div class="field"><label for="pSlug">رابط صفحتك</label><div style="display:flex;align-items:center;gap:6px;direction:ltr"><span class="hint" style="white-space:nowrap">…/#/t/</span><input id="pSlug" dir="ltr" value="${esc(pr.slug||suggest)}" placeholder="your-name" style="flex:1"></div><span class="hint">حروف إنجليزية صغيرة وأرقام وشرطة.</span></div>
    <div class="grid2"><div class="field"><label for="pTitle">التخصص / المسمّى</label><input id="pTitle" value="${esc(pr.title)}" placeholder="مثلاً: مدربة في صناعة المحتوى"></div>
      <div class="field"><label for="pCity">المدينة</label><input id="pCity" value="${esc(pr.city)}"></div></div>
    <div class="field"><label for="pBio">نبذة عنك</label><textarea id="pBio" rows="5" style="background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px 12px">${esc(pr.bio)}</textarea></div>
    <div class="field"><label>حساباتك</label><div class="grid2">${[["instagram","إنستقرام","@"],["x","X","@"],["tiktok","تيك توك","@"],["youtube","يوتيوب","رابط"],["linkedin","لينكدإن","رابط"],["website","موقعك","رابط"]].map(([k,l,ph])=>`<input data-soc="${k}" dir="ltr" placeholder="${l} (${ph})" value="${esc(so[k]||"")}">`).join("")}</div></div>
    <div class="field"><label for="pAcc">لون صفحتك</label>${canAcc?`<input id="pAcc" type="color" value="${esc(pr.accentRaw||"#651F2A")}" style="width:80px;padding:2px">`:`<div class="lock">${sv("star")}<span>تخصيص شكل الصفحة متاح في الاحترافية وفوق.</span></div>`}</div>
    <h3 style="margin-top:4px">استلام مبالغ دوراتك المباشرة</h3>
    <p class="hint">يظهر للمسجّلين في دوراتك المدفوعة عشان يحوّلون لك مباشرة ويرفعون الإيصال.</p>
    <div class="grid2"><div class="field"><label for="pPayNo">رقم التحويل</label><input id="pPayNo" dir="ltr" inputmode="tel" value="${esc(pr.payNumber)}" placeholder="9XXXXXXX"></div>
      <div class="field"><label for="pPayNm">اسم المستفيد</label><input id="pPayNm" dir="ltr" value="${esc(pr.payName)}"></div></div>
    <h3 style="margin-top:4px">استلام أرباح الورش المسجّلة</h3>
    <div class="field"><label>كل متى تبي نحوّل لك؟</label><div class="seg" role="group"><button type="button" data-payout="weekly" aria-pressed="${pr.payout==="weekly"}">أسبوعياً</button><button type="button" data-payout="monthly" aria-pressed="${pr.payout!=="weekly"}">شهرياً</button></div></div>
    <div class="field"><label for="pPayInfo">رقم التحويل أو الحساب البنكي</label><input id="pPayInfo" dir="ltr" value="${esc(pr.payoutInfo)}"></div>
    <span class="err" id="pErr" hidden></span>
    <button class="btn primary" type="submit">${sv("check")}${pr.slug?"حفظ":"إنشاء صفحتي"}</button></form>`;
}

function sPlan(){
  const st = S.studio, plans = cfg().plans || [], cur = st.plan;
  const pick = S.pickPlan && plans.find(p => p.id === S.pickPlan);
  const pending = (st.subs||[]).find(s => s.status === "pending");
  const lbl = { pending:"قيد المراجعة", approved:"مفعّل", rejected:"مرفوض" };
  const s = cfg().settings || {};
  const y = S.cycle === "yearly";
  let form = "";
  if(pending) form = `<div class="note">عندك طلب اشتراك في «${esc((planById(pending.planId)||{}).name||pending.planId)}» قيد المراجعة. بنفعّله أول ما نتأكد من الإيصال.</div>`;
  else form = `<div class="sec"><h3>اختر باقتك</h3>
    <div class="seg" role="group"><button type="button" data-cycle="monthly" aria-pressed="${!y}">شهري</button><button type="button" data-cycle="yearly" aria-pressed="${y}">سنوي <span class="save">شهرين مجاناً</span></button></div>
    <div class="choose">${plans.filter(p=>p.monthly>0).map(p=>`<button type="button" data-pick-plan="${esc(p.id)}" aria-pressed="${S.pickPlan===p.id}"><div><b>${esc(p.name)}</b><small style="display:block;color:var(--muted)">${esc(p.tagline||"")}</small></div>
      <span class="price num">${omr(y?p.yearly:p.monthly)} <small>ر.ع.</small></span></button>`).join("")}</div>
    <a class="link" href="#/plans">قارن مزايا الباقات</a>
    ${pick?`<form class="stack" id="subF" novalidate>
      <div class="pay"><b>حوّل ${omr(y?pick.yearly:pick.monthly)} ر.ع. على:</b>
        <div class="r"><span class="no num" dir="ltr">+968 ${esc(String(s.payNumber||"").replace(/(\d{4})(\d{4})/,"$1 $2"))}</span><button type="button" class="btn ghost sm" id="cpyNo">نسخ الرقم</button></div>
        ${s.payName?`<small>باسم: <b dir="ltr">${esc(s.payName)}</b></small>`:""}</div>
      <div class="field"><label>صورة الإيصال</label><label class="up ${S.subRc?"has":""} ${S.subUp==="ok"?"ok":""}"><input type="file" accept="image/*" id="subRc">
        <div class="th">${S.subRcURL?`<img src="${S.subRcURL}" alt="">`:sv("img",24)}</div><span id="subRcTxt">${{up:"جارٍ رفع الإيصال…",ok:"✔ تم رفع الإيصال",fail:"ما انرفع، اختر الصورة مرة ثانية"}[S.subUp]||"اضغط واختر صورة الإيصال"}</span></label></div>
      <span class="err" id="subErr" hidden></span>
      <button class="btn primary" type="submit">${sv("check")}إرسال طلب الاشتراك</button></form>`:""}</div>`;
  return `${planCard()}${form}
    ${(st.subs||[]).length?`<div class="sec"><h3>سجل الاشتراكات</h3><div class="list">${st.subs.map(x=>`<div class="ord"><div class="t"><b>${esc((planById(x.planId)||{}).name||x.planId)} · ${x.cycle==="yearly"?"سنوي":"شهري"}</b><span class="st ${esc(x.status)}">${lbl[x.status]||x.status}</span></div>
      <small class="num">${fmtDate(x.created)} · ${omr(x.amount)} ر.ع.${x.expires?" · حتى "+fmtDate(x.expires):""}</small>${x.note?`<div class="note">${esc(x.note)}</div>`:""}</div>`).join("")}</div></div>`:""}`;
}

function sEarn(){
  const e = S.studio.earnings;
  return `<div class="kpis"><div class="kpi"><span>إجمالي المبيعات</span><b class="num">${omr(e.gross)}</b></div><div class="kpi"><span>أرباحك (بعد ${e.commission}٪)</span><b class="num">${omr(e.net)}</b></div>
      <div class="kpi"><span>انحوّل لك</span><b class="num">${omr(e.paid)}</b></div><div class="kpi" style="background:var(--gold-soft)"><span>رصيدك الحالي</span><b class="num">${omr(e.balance)}</b></div></div>
    <p class="hint">نحوّل لك رصيدك ${S.studio.profile.payout==="weekly"?"كل أسبوع":"نهاية كل شهر"} على: <b dir="ltr">${esc(S.studio.profile.payoutInfo||"— أضفه من «صفحتي»")}</b></p>
    <div class="sec"><h3>مبيعات الورش المسجّلة</h3>${e.sales.length?`<table class="table"><thead><tr><th>التاريخ</th><th>الورشة</th><th>البيع</th><th>ربحك</th></tr></thead><tbody>${e.sales.map(x=>`<tr><td>${fmtDate(x.date)}</td><td>${esc(x.course)}</td><td class="num">${omr(x.gross)}</td><td class="num">${omr(x.net)}</td></tr>`).join("")}</tbody></table>`
      :`<div class="empty"><p>ما فيه مبيعات للحين.</p><p class="hint">تبي تحوّل خبرتك لورشة مسجّلة؟ نصممها ونسوّقها لك مقابل ${e.commission}٪ من المبيعات.</p><button class="btn primary" style="margin-top:10px" data-stab="rec">${sv("video")}اطلب بيع ورشة مسجّلة</button></div>`}</div>
    ${e.payouts.length?`<div class="sec"><h3>التحويلات</h3><div class="list">${e.payouts.map(p=>`<div class="ord"><div class="t"><b class="num">${omr(p.amount)} ر.ع.</b><small>${fmtDate(p.date)}</small></div>${p.note?`<small>${esc(p.note)}</small>`:""}</div>`).join("")}</div></div>`:""}`;
}

function sSvc(){
  const st = S.studio, list = cfg().services || [], d = st.plan.marketingDiscount || 0;
  const lbl = { new:"جديد", inprogress:"قيد التنفيذ", done:"تم التسليم", cancelled:"ملغي" };
  const pick = S.svcPick;
  return `<div class="sec"><h3>اطلب خدمة تسويقية لدورتك${d?`<span class="pill2 ok">خصم باقتك ${d}٪</span>`:""}</h3>
    ${!d?`<div class="lock">${sv("star")}<span>مشتركين الاحترافية ياخذون خصم ٢٠٪ والأعمال ٣٠٪ على الخدمات التسويقية.</span></div>`:""}
    <div class="list">${list.map(x=>{ const pr = Math.round(x.price*(100-d))/100; return `<button type="button" class="svc" data-svc="${esc(x.id)}" aria-pressed="${pick===x.id}"><div><b>${esc(x.name)}</b><small>${esc(x.desc||"")}</small></div>
      <span class="price num">${d?`<s>${omr(x.price)}</s>`:""}${omr(pr)} <small>ر.ع.</small></span></button>`; }).join("")}</div>
    ${pick?`<form class="stack" id="svcF" novalidate>
      <div class="field"><label for="svcEv">لأي دورة؟</label><select id="svcEv" style="background:var(--bg);border:1px solid var(--line);border-radius:12px;min-height:46px;padding:6px 10px"><option value="">—</option>${st.events.filter(e=>e.active).map(e=>`<option value="${esc(e.id)}">${esc(e.title)}</option>`).join("")}</select></div>
      <div class="field"><label for="svcDet">التفاصيل والأفكار اللي تبيها</label><textarea id="svcDet" rows="4" style="background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px 12px"></textarea></div>
      <button class="btn primary" type="submit">${sv("check")}إرسال الطلب</button><p class="hint">بنتواصل معك على واتساب لتفاصيل التصميم والدفع.</p></form>`:""}</div>
    ${(st.services||[]).length?`<div class="sec"><h3>طلباتي</h3><div class="list">${st.services.map(x=>`<div class="ord"><div class="t"><b>${esc(x.title)}</b><span class="st ${x.status==="done"?"approved":x.status==="cancelled"?"rejected":"pending"}">${lbl[x.status]||x.status}</span></div>
      <small class="num">${fmtDate(x.created)} · ${omr(x.price)} ر.ع.</small>${x.adminNote?`<div class="note">${esc(x.adminNote)}</div>`:""}</div>`).join("")}</div></div>`:""}`;
}

function sRec(){
  const w = (cfg().settings||{}).whatsapp || "96897842425", c = cfg().commission || 20;
  return `<div class="tbanner"><h3>بيع <em>ورشة مسجّلة</em> في زوّاد</h3>
      <p>نصمم ملفات ورشتك (العرض التقديمي والملف المصاحب)، ونسوّقها بريل موشن وبوست ترويجي على حساب المنصة، ونبيعها في زوّاد. وأنت تاخذ ${100-c}٪ من كل بيعة.</p></div>
    <form class="sec" id="recF" novalidate><h3>أرسل لنا طلبك</h3>
      <div class="field"><label for="rwT">اسم الورشة أو موضوعها</label><input id="rwT" placeholder="مثلاً: أساسيات كتابة المحتوى الطبي"></div>
      <div class="field"><label for="rwA">لمن الورشة؟</label><input id="rwA" placeholder="مثلاً: الصيادلة وطلاب التخصصات الصحية"></div>
      <div class="field"><label for="rwM">وش جاهز عندك؟</label><select id="rwM" style="background:var(--bg);border:1px solid var(--line);border-radius:12px;min-height:46px;padding:6px 10px">
        <option>عندي ورشة مسجّلة جاهزة</option><option>عندي شرائح ومحتوى بس ما سجّلت</option><option>عندي الفكرة والخبرة بس</option></select></div>
      <div class="field"><label for="rwD">المدة التقريبية</label><input id="rwD" placeholder="مثلاً: ساعتين"></div>
      <div class="field"><label for="rwX">تفاصيل إضافية (اختياري)</label><textarea id="rwX" rows="4" style="background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px 12px"></textarea></div>
      <span class="err" id="rwErr" hidden></span>
      <button class="btn primary" type="submit">${sv("check")}إرسال الطلب</button>
      <a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${esc(w)}?text=${encodeURIComponent("السلام عليكم، أنا "+(S.user?S.user.name:"")+" مدرّب في منصة زوّاد، وأبي أبيع ورشة مسجّلة في المنصة.")}">أو كلّمنا على واتساب</a></form>`;
}

/* ═════ الإشعارات ═════ */
let notifT = 0;
async function refreshBell(){
  const b = $("#bellBtn"); if(!b) return;
  b.hidden = !S.user;
  if(!S.user){ S.notifUnread = 0; paintBell(); return; }
  try{ const j = await api("notifs",{ countOnly:true }); S.notifUnread = j.unread; paintBell(); }catch(_){}
}
function paintBell(){ const c = $("#bellCount"); if(!c) return; c.textContent = S.notifUnread || 0; c.hidden = !S.notifUnread; }
window.addEventListener("load", () => { refreshBell(); notifT = setInterval(() => { if(document.visibilityState === "visible") refreshBell(); }, 90000); });
document.addEventListener("visibilitychange", () => { if(document.visibilityState === "visible") refreshBell(); });

V.notifs = () => {
  if(!S.user) return `<div class="wrap" style="padding-block:24px"><div class="empty"><p>سجّل دخولك عشان تشوف إشعاراتك.</p><a class="btn primary" style="margin-top:12px" href="#/profile">تسجيل الدخول</a></div></div>`;
  if(!S.notifs){
    api("notifs").then(j => { S.notifs = j.notifs; rerender(); if(j.unread) api("notifs.read").then(() => { S.notifUnread = 0; paintBell(); }); })
      .catch(err => { S.notifs = []; toast(err.msg); rerender(); });
    return `<div class="wrap" style="padding-block:20px">${loading}</div>`;
  }
  const list = S.notifs;
  return `<div class="wrap" style="padding-block:20px;display:grid;gap:12px;max-width:640px"><h2>الإشعارات</h2>
    ${list.length?`<div class="list">${list.map(n=>`<a class="ord" href="${esc(n.link && n.link.indexOf("admin/")===0 ? n.link : (n.link||"#/profile"))}" style="text-decoration:none;${n.read?"":"border-color:var(--goldc);background:var(--gold-soft)"}">
      <div class="t"><span>${esc(n.text)}</span>${n.read?"":`<span class="st pending">جديد</span>`}</div><small>${fmtDate(n.created)}</small></a>`).join("")}</div>`
      :`<div class="empty">${sv("spark",40)}<p>ما عندك إشعارات.</p></div>`}</div>`;
};

/* ═════ رفع الصور ═════ */
async function uploadImage(f, max){
  const p = await toPayload(f); // يصغّر الصورة
  const j = await api("upload", { file: p, kind: "image" }, { timeout: 45000 });
  return j.url;
}

/* ═════ الأحداث ═════ */
HOOKS.after.push((name, parts, q) => {
  if(!S.user || (S.studio && S.studio._uid !== S.user.id)){ S.studio = null; S.regsCache = {}; S.notifs = null; }
  const b = $("#bellBtn"); if(b && b.hidden === !!S.user) refreshBell();
  if(name !== "notifs") S.notifs = null;
  if(name === "profile" && q && q.get("studio")){ S.ptab = "studio"; S.stab = q.get("studio"); if(q.get("ev")){ S.regEv = q.get("ev"); S.regsCache = {}; }
    history.replaceState(null, "", location.pathname + "#/profile"); S.studio = null; }
  if(name === "profile" && S.user && S.user.role === "trainer" && !S.studio) loadStudio().then(rerender);
});

HOOKS.click.push(async (t, e) => {
  const d = t.dataset;
  if(d.ptabGo){ S.ptab = d.ptabGo; if(location.hash === "#/profile"){ rerender(); } return false; }
  if(d.amodeGo){ S.amode = d.amodeGo; S.arole = "trainer"; return false; }
  if(d.cycle){ S.cycle = d.cycle; rerender(); return true; }
  if(d.stab){ e.preventDefault(); S.stab = d.stab; S.evEdit = null; if(S.ptab !== "studio"){ S.ptab = "studio"; location.hash = "#/profile"; } rerender(); return true; }
  if(d.pickPlan){
    if(!S.user){ S.amode = "register"; S.arole = "trainer"; location.hash = "#/profile?next=plans"; return true; }
    if(!isTrainer()){ try{ const j = await api("profile.save",{ role:"trainer" }); setSession(S.token, j.user); }catch(err){ toast(err.msg); return true; } }
    S.pickPlan = d.pickPlan; S.ptab = "studio"; S.stab = S.studio && S.studio.profile ? "plan" : "page";
    if(location.hash !== "#/profile") location.hash = "#/profile"; else rerender();
    if(!S.studio) loadStudio().then(rerender);
    return true;
  }
  if(d.copy){ try{ await navigator.clipboard.writeText(d.copy); toast("نسخنا الرقم"); }catch(_){ toast(d.copy); } return true; }
  if(d.shareEv){ share(d.title, "/event/" + d.shareEv); return true; }
  if(d.shareT){ share(d.title, "/t/" + d.shareT); return true; }
  if(d.cancelReg){ if(!confirm("تبي تلغي تسجيلك؟")) return true; busy(t,true);
    try{ await api("reg.cancel",{ id:d.cancelReg }); await loadMy(true); S.evCache = {}; toast("انلغى التسجيل"); rerender(); }catch(err){ busy(t,false); toast(err.msg); } return true; }
  if(d.newEv !== undefined){ S.stab = "events"; S.evEdit = { title:"", mode:"online", price:0, sessions:[] }; rerender(); window.scrollTo(0,0); return true; }
  if(d.editEv){ S.stab = "events"; S.evEdit = JSON.parse(JSON.stringify(S.studio.events.find(x => x.id === d.editEv))); rerender(); window.scrollTo(0,0); return true; }
  if(d.evCancel !== undefined){ S.evEdit = null; rerender(); return true; }
  if(d.emode){ document.querySelectorAll("[data-emode]").forEach(b => b.setAttribute("aria-pressed", b === t)); $("#eLocW").hidden = d.emode !== "inperson"; $("#eMeetW").hidden = d.emode === "inperson"; return true; }
  if(d.addSess !== undefined){ S.evEdit = readEventForm(); const last = S.evEdit.sessions[S.evEdit.sessions.length-1] || {}; S.evEdit.sessions.push({ date:"", start:last.start||"", end:last.end||"", title:"" }); rerender(); return true; }
  if(d.rmSess !== undefined){ S.evEdit = readEventForm(); S.evEdit.sessions.splice(+d.rmSess, 1); rerender(); return true; }
  if(d.delEv){ if(!confirm("حذف الدورة؟")) return true; busy(t,true);
    try{ const j = await api("trainer.event.delete",{ id:d.delEv }); S.evEdit = null; await loadStudio(true); toast(j.hidden?"انخفت الدورة (فيها مسجّلين مؤكدين)":"انحذفت الدورة"); rerender(); }catch(err){ busy(t,false); toast(err.msg); } return true; }
  if(d.evRegs){ S.stab = "regs"; S.regEv = d.evRegs; rerender(); return true; }
  if(d.reg){ busy(t,true);
    const body = { id:d.reg }; if(d.st) body.status = d.st; if(d.paid !== undefined) body.paid = d.paid === "1";
    try{ await api("trainer.reg.update", body); S.regsCache[S.regEv] = null; await loadStudio(true); if(d.st==="confirmed") toast("تأكّد التسجيل ووصله إيميل"); rerender(); }catch(err){ busy(t,false); toast(err.msg); } return true; }
  if(d.export){ busy(t,true); try{ const j = await api("trainer.regs.export",{ eventId:d.export }); download(j.filename, j.csv); }catch(err){ toast(err.msg); } busy(t,false); return true; }
  if(d.payout){ document.querySelectorAll("[data-payout]").forEach(b => b.setAttribute("aria-pressed", b === t)); return true; }
  if(d.svc){ S.svcPick = d.svc; rerender(); return true; }
  return false;
});

HOOKS.change.push(e => {
  const el = e.target;
  if(el.id === "regEv"){ S.regEv = el.value; rerender(); return true; }
  if(el.dataset && el.dataset.tag !== undefined){ api("trainer.reg.update",{ id:el.dataset.tag, tag:el.value }).then(()=>toast("انحفظ التصنيف")).catch(err=>toast(err.msg)); return true; }
  if(el.dataset && el.dataset.imgFor){
    const f = el.files[0]; if(!f) return true;
    const key = el.dataset.imgFor, pv = $("#" + key + "Pv");
    pv.innerHTML = '<span class="spin"></span>';
    uploadImage(f).then(url => { $("#" + key).value = url; pv.innerHTML = `<img src="${esc(url)}" alt="">`; if(S.evEdit && key === "eImg") S.evEdit.image = url; toast("انرفعت الصورة"); })
      .catch(err => { pv.innerHTML = sv("img",22); toast(err.msg || "ما انرفعت الصورة"); });
    return true;
  }
  if(el.id === "erRc"){
    const f = el.files[0]; if(!f) return true;
    if(S.erRcURL) URL.revokeObjectURL(S.erRcURL);
    S.erRc = f; S.erRcURL = URL.createObjectURL(f); S.erUp = "up";
    const box = el.closest(".up"); box.classList.add("has"); box.querySelector(".th").innerHTML = `<img src="${S.erRcURL}" alt="">`; $("#erRcTxt").textContent = "جارٍ رفع الإيصال…";
    S.erJob = toPayload(f).then(p => api("upload",{ file:p },{ timeout:45000 })).then(j => { S.erUp = "ok"; const x = $("#erRcTxt"); if(x){ x.textContent = "✔ تم رفع الإيصال"; x.closest(".up").classList.add("ok"); } return j; })
      .catch(() => { S.erUp = "fail"; const x = $("#erRcTxt"); if(x) x.textContent = "ما انرفع، اختر الصورة مرة ثانية"; return null; });
    return true;
  }
  if(el.id === "subRc"){
    const f = el.files[0]; if(!f) return true;
    if(S.subRcURL) URL.revokeObjectURL(S.subRcURL);
    S.subRc = f; S.subRcURL = URL.createObjectURL(f); S.subUp = "up";
    const box = el.closest(".up"); box.classList.add("has"); box.querySelector(".th").innerHTML = `<img src="${S.subRcURL}" alt="">`; $("#subRcTxt").textContent = "جارٍ رفع الإيصال…";
    S.subJob = toPayload(f).then(p => api("upload",{ file:p },{ timeout:45000 })).then(j => { S.subUp = "ok"; const x = $("#subRcTxt"); if(x){ x.textContent = "✔ تم رفع الإيصال"; x.closest(".up").classList.add("ok"); } return j; })
      .catch(() => { S.subUp = "fail"; const x = $("#subRcTxt"); if(x) x.textContent = "ما انرفع، اختر الصورة مرة ثانية"; return null; });
    return true;
  }
  return false;
});

document.addEventListener("input", e => { if(e.target.id === "tq"){ S.tq = e.target.value; const pos = e.target.selectionStart; rerender(); const i = $("#tq"); if(i){ i.focus(); i.setSelectionRange(pos,pos); } } });

HOOKS.submit.push(async (f, btn) => {
  const err = (id, m) => { const el = $(id); if(el){ el.textContent = m; el.hidden = !m; } };
  if(f.id === "evRegF"){
    const ph = $("#erPh").value.replace(/\D/g,"").replace(/^968/,"");
    if(ph && !/^[79]\d{7}$/.test(ph)){ err("#erErr","اكتب رقم عُماني من ٨ أرقام"); return true; }
    if(f.dataset.needrc === "1" && !S.erRc){ err("#erErr","أرفق صورة إيصال التحويل"); return true; }
    busy(btn,true, S.erUp==="up" ? "نكمّل رفع الإيصال…" : "نسجّلك…");
    let rc = null;
    if(S.erRc){ rc = await S.erJob; if(!rc){ busy(btn,false); err("#erErr","ما انرفع الإيصال، اختر الصورة مرة ثانية"); return true; } }
    try{ await api("event.register",{ eventId:f.dataset.id, phone: ph ? "+968"+ph : "", note:$("#erNote").value, receiptUrl: rc ? rc.fileUrl : "" });
      S.erRc = null; S.erRcURL = ""; S.erUp = ""; S.erJob = null;
      await loadMy(true); delete S.evCache[f.dataset.id]; toast("تم التسجيل! المدرب بيتأكد ويأكد مقعدك"); rerender(); }
    catch(x){ busy(btn,false); err("#erErr", x.msg); }
    return true;
  }
  if(f.id === "evF"){
    const ev = readEventForm();
    if(!ev.title){ err("#eErr","اكتب اسم الدورة"); return true; }
    if(!ev.sessions.some(s => s.date)){ err("#eErr","أضف تاريخ جلسة واحدة على الأقل"); return true; }
    busy(btn,true,"نحفظ…");
    try{ const j = await api("trainer.event.save",{ event: ev }); S.evEdit = null; await loadStudio(true);
      toast(j.status==="pending" ? "انرسلت للمراجعة، بنبلغك أول ما تنقبل" : "انحفظت التعديلات"); rerender(); window.scrollTo(0,0); }
    catch(x){ busy(btn,false); err("#eErr", x.msg); }
    return true;
  }
  if(f.id === "pageF"){
    const socials = {}; document.querySelectorAll("[data-soc]").forEach(i => { if(i.value.trim()) socials[i.dataset.soc] = i.value.trim(); });
    const profile = { slug:$("#pSlug").value.trim().toLowerCase(), title:$("#pTitle").value, city:$("#pCity").value, bio:$("#pBio").value, avatar:$("#pAv").value, cover:$("#pCv").value,
      accent:($("#pAcc")||{}).value||"", socials, payout:(document.querySelector("[data-payout][aria-pressed=true]")||{}).dataset?.payout||"monthly", payoutInfo:$("#pPayInfo").value,
      payNumber:$("#pPayNo").value.trim(), payName:$("#pPayNm").value.trim() };
    busy(btn,true,"نحفظ…");
    try{ const first = !S.studio.profile; await api("trainer.profile.save",{ profile }); await loadStudio(true); S.tCache = {};
      toast(first ? "صفحتك جاهزة!" : "انحفظ"); if(first) S.stab = S.pickPlan ? "plan" : "home"; rerender(); window.scrollTo(0,0); }
    catch(x){ busy(btn,false); err("#pErr", x.msg); }
    return true;
  }
  if(f.id === "subF"){
    if(!S.subRc){ err("#subErr","أرفق صورة الإيصال"); return true; }
    busy(btn,true, S.subUp==="up" ? "نكمّل رفع الإيصال…" : "نرسل…");
    const up = await S.subJob;
    if(!up){ busy(btn,false); err("#subErr","ما انرفع الإيصال، اختر الصورة مرة ثانية"); return true; }
    try{ await api("trainer.subscribe",{ planId:S.pickPlan, cycle:S.cycle==="yearly"?"yearly":"monthly", receiptId:up.fileId, receiptUrl:up.fileUrl });
      S.pickPlan = null; S.subRc = null; S.subRcURL = ""; S.subUp = ""; S.subJob = null; await loadStudio(true); toast("وصلنا طلبك، بنفعّل باقتك بعد التأكد من الإيصال"); rerender(); }
    catch(x){ busy(btn,false); err("#subErr", x.msg); }
    return true;
  }
  if(f.id === "recF"){
    const title = $("#rwT").value.trim();
    if(!title){ err("#rwErr","اكتب اسم الورشة أو موضوعها"); return true; }
    busy(btn,true,"نرسل…");
    try{ await api("trainer.recorded.request",{ title, audience:$("#rwA").value, material:$("#rwM").value, duration:$("#rwD").value, details:$("#rwX").value });
      S.stab = "svc"; await loadStudio(true); toast("وصلنا طلبك، بنتواصل معك قريب"); rerender(); window.scrollTo(0,0); }
    catch(x){ busy(btn,false); err("#rwErr", x.msg); }
    return true;
  }
  if(f.id === "svcF"){
    busy(btn,true,"نرسل…");
    try{ const j = await api("trainer.service.request",{ serviceId:S.svcPick, eventId:$("#svcEv").value, details:$("#svcDet").value });
      S.svcPick = null; await loadStudio(true); toast(`وصلنا طلبك (${omr(j.request.price)} ر.ع.)، بنتواصل معك قريب`); rerender(); }
    catch(x){ busy(btn,false); toast(x.msg); }
    return true;
  }
  return false;
});

})();
