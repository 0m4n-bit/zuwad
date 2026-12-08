/* لوحة التحكم — الباقات، المدربين والاشتراكات، الدورات المباشرة، الخدمات التسويقية */
(function(){
"use strict";
Object.assign(IC, {
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  cal:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',
  megaphone:'<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M17 8a5 5 0 0 1 0 8"/>',
  money:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>'
});
document.head.insertAdjacentHTML("beforeend", `<style>
.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
.pcard{display:grid;gap:8px;align-content:start}
.pcard .amt{font-family:var(--display);font-size:1.4rem;font-weight:700}
.pcard ul{margin:0;padding-inline-start:18px;color:var(--muted);font-size:.88rem}
.perks{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:6px}
.perks label{display:flex;gap:8px;align-items:center;background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:8px 10px;font-weight:500;font-size:.9rem}
.perks input{accent-color:var(--brand);width:18px;height:18px}
.subrow{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:start}
.earn{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:6px;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:8px}
.earn div{display:grid;gap:0}
.earn span{font-size:.75rem;color:var(--muted);font-weight:600}
.earn b{font-family:var(--display);font-size:1.05rem}
.earn .due{background:var(--gold-soft);border-radius:8px;padding:2px 8px}
.evrow{display:grid;grid-template-columns:1fr auto;gap:12px}
.evrow .sch{font-size:.85rem;color:var(--muted)}
</style>`);

const PERKS = [["page","صفحة خاصة ورابط مشاركة"],["files","رفع الملفات المرفقة"],["meeting","روابط الاجتماعات"],["stats","إحصائيات المشاهدات"],["customize","تخصيص شكل الصفحة"],["tags","تصنيف المتدربين"],
  ["reminders","رسائل تذكير تلقائية"],["certificates","الشهادات الإلكترونية"],["excel","تحميل القوائم Excel"],["coupons","أكواد الخصم"],["reports","تقارير التسجيل والمبيعات"],
  ["priority","أولوية الظهور"],["brand","صفحة بهوية المدرب"],["programs","إدارة عدة برامج"],["team","فريق مساعد"],["support","دعم بأولوية"],["consult","جلسة استشارية شهرية"]];
const lim = n => n === -1 ? "∞" : n;
const subL = { pending:"قيد المراجعة", approved:"مفعّل", rejected:"مرفوض" };
const evL = { pending:"تنتظر المراجعة", approved:"منشورة", rejected:"مرفوضة", hidden:"مخفية" };
const svcL = { new:"جديد", inprogress:"قيد التنفيذ", done:"تم التسليم", cancelled:"ملغي" };
const day = s => s ? String(s).slice(0,10) : "";

EXT.need = { plans:["plans"], trainers:["trainers","plans"], events:["events"], services:["services"] };
EXT.calls = {
  plans: () => api("admin.plans"),
  trainers: async () => { const j = await api("admin.trainers"); S.data.subs = j.subs; return j; },
  events: () => api("admin.events"),
  services: async () => { const j = await api("admin.services"); return { services: j.requests }; }
};

/* ═════ الباقات ═════ */
EXT.pages.plans = () => {
  if(S.editPlan) return planForm(S.editPlan);
  const list = S.data.plans;
  return head("الباقات", "أسماء الباقات وأسعارها ومزاياها وحدودها، وتتحدّث في المنصة مباشرة", `<button class="btn primary sm" data-newplan>${sv("plus",16)}باقة جديدة</button>`) +
    (!list ? loadingHTML : `<div class="pgrid">${list.map(p=>`<div class="card pcard"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center">
      <b style="font-size:1.1rem">${esc(p.name)} <small class="muted">${esc(p.nameEn||"")}</small></b><span class="st ${p.active?"on":"off"}">${p.active?"ظاهرة":"مخفية"}</span></div>
      <div class="amt num">${omr(p.monthly)} <small class="muted" style="font-size:.8rem">ر.ع. شهري · ${omr(p.yearly)} سنوي</small></div>
      <div class="kv"><span>ورش مجانية: ${lim(p.freeLive)}</span><span>دورات مدفوعة: ${lim(p.paidLive)}</span>${p.marketingDiscount?`<span>خصم الخدمات ${p.marketingDiscount}٪</span>`:""}${p.highlight?`<span class="st pending">مميّزة</span>`:""}</div>
      <ul>${p.features.slice(0,5).map(f=>`<li>${esc(f)}</li>`).join("")}${p.features.length>5?`<li>+ ${p.features.length-5} ميزة</li>`:""}</ul>
      <button class="btn ghost sm" data-editplan="${esc(p.id)}">${sv("edit",16)}تعديل</button></div>`).join("")}</div>`);
};
function planForm(p){
  const isNew = !p._existing;
  return head(isNew?"باقة جديدة":"تعديل باقة «"+esc(p.name)+"»") + `<form class="card grid" id="planF" novalidate>
    <div class="field"><label for="plName">اسم الباقة</label><input id="plName" value="${esc(p.name)}"></div>
    <div class="field"><label for="plEn">الاسم بالإنجليزي</label><input id="plEn" dir="ltr" value="${esc(p.nameEn)}"></div>
    ${isNew?`<div class="field"><label for="plId">المعرّف</label><input id="plId" dir="ltr" placeholder="starter" value="${esc(p.id)}"><span class="hint">حروف إنجليزية صغيرة، ما يتغيّر بعدين</span></div>`:""}
    <div class="field full"><label for="plTag">الوصف المختصر</label><input id="plTag" value="${esc(p.tagline)}" placeholder="للمدرب اللي…"></div>
    <div class="field"><label for="plM">السعر الشهري (ر.ع.)</label><input id="plM" type="number" step="0.1" min="0" dir="ltr" value="${p.monthly}"></div>
    <div class="field"><label for="plY">السعر السنوي (ر.ع.)</label><input id="plY" type="number" step="0.1" min="0" dir="ltr" value="${p.yearly}"><span class="hint">مثلاً ١٠ أضعاف الشهري = شهرين مجاناً. <button type="button" class="btn ghost sm" data-yfill style="min-height:28px;padding:0 8px">احسبها</button></span></div>
    <div class="field"><label for="plF">عدد الورش المجانية النشطة</label><input id="plF" type="number" min="-1" dir="ltr" value="${p.freeLive}"><span class="hint">-1 = بدون حد</span></div>
    <div class="field"><label for="plP">عدد الدورات المدفوعة النشطة</label><input id="plP" type="number" min="-1" dir="ltr" value="${p.paidLive}"><span class="hint">0 = ما يقدر يعلن عن مدفوعة، -1 = بدون حد</span></div>
    <div class="field"><label for="plD">خصم الخدمات التسويقية ٪</label><input id="plD" type="number" min="0" max="100" dir="ltr" value="${p.marketingDiscount}"></div>
    <div class="field"><label for="plS">الترتيب</label><input id="plS" type="number" dir="ltr" value="${p.sort}"></div>
    <div class="field full"><label for="plFe">المزايا اللي تظهر في صفحة الباقات (كل سطر ميزة)</label><textarea id="plFe" style="min-height:220px">${esc((p.features||[]).join("\n"))}</textarea></div>
    <div class="field full"><label>الأدوات اللي تنفتح للمدرب في هذي الباقة</label><div class="perks">${PERKS.map(([k,l])=>`<label><input type="checkbox" data-perk="${k}" ${(p.perks||[]).includes(k)?"checked":""}>${l}</label>`).join("")}</div>
      <span class="hint">هذي تتحكم فعلياً في اللي يقدر يسويه المدرب داخل المنصة.</span></div>
    <label class="switch"><input type="checkbox" id="plH" ${p.highlight?"checked":""}>مميّزة («الأكثر طلباً»)</label>
    <label class="switch"><input type="checkbox" id="plA" ${p.active!==false?"checked":""}>ظاهرة في المنصة</label>
    <span class="err full" id="plErr" hidden></span>
    <div class="formbar"><div style="display:flex;gap:8px"><button class="btn primary" type="submit">${sv("check",18)}حفظ</button><button class="btn ghost" type="button" data-cancelplan>إلغاء</button></div>
      ${!isNew && p.id!=="free"?`<button class="btn danger" type="button" data-delplan="${esc(p.id)}">${sv("trash",16)}حذف</button>`:""}</div></form>`;
}

/* ═════ المدربين والاشتراكات ═════ */
EXT.pages.trainers = () => {
  const tr = S.data.trainers, subs = S.data.subs || [], plans = S.data.plans || [];
  const pend = subs.filter(x => x.status === "pending");
  const pname = id => (plans.find(p=>p.id===id)||{}).name || id;
  const due = (tr||[]).reduce((s,t)=>s+(t.balance>0?t.balance:0),0), comm = (tr||[]).reduce((s,t)=>s+t.commissionAmount,0);
  return head("المدربين", tr ? `${tr.length} مدرب` : "") +
    (tr?`<div class="tiles"><div class="tile hl"><span>مستحقات المدربين (باقي نحوّلها)</span><b class="num">${omr(due)}</b><small style="color:rgb(247 240 230/.75)">ر.ع.</small></div>
      <div class="tile"><span>عمولة زوّاد من الورش المسجّلة</span><b class="num">${omr(comm)}</b><small class="muted">ر.ع.</small></div>
      <div class="tile"><span>مشتركين في باقات مدفوعة</span><b class="num">${tr.filter(t=>t.plan!=="free").length}</b></div></div>`:"") +
    (pend.length?`<h2 style="font-size:1.1rem;margin-bottom:10px">طلبات اشتراك تنتظر التفعيل</h2><div class="list" style="margin-bottom:20px">${pend.map(x=>{
      const rid=(String(x.receiptUrl||"").match(/[-\w]{25,}/)||[])[0];
      return `<div class="card order"><div class="meta"><div class="l1"><b class="num" dir="ltr">${esc(x.id)}</b><span class="st pending">قيد المراجعة</span><small class="muted">${fmt(x.created)}</small></div>
        <span><b>${esc(x.name)}</b> · <span dir="ltr">${esc(x.email)}</span></span><div class="kv"><span>باقة ${esc(pname(x.planId))}</span><span>${x.cycle==="yearly"?"سنوي":"شهري"}</span><span class="num">${omr(x.amount)} ر.ع.</span></div></div>
        ${x.receiptUrl?`<a class="rc" href="${esc(x.receiptUrl)}" target="_blank" rel="noopener">${rid?`<img src="https://lh3.googleusercontent.com/d/${rid}=w200" alt="الإيصال" onerror="this.replaceWith(document.createTextNode('افتح الإيصال'))">`:"افتح الإيصال"}</a>`:`<span class="rc">بدون إيصال</span>`}
        <div class="acts"><button class="btn ok sm" data-subd="approve" data-id="${esc(x.id)}">${sv("check",16)}تفعيل الباقة</button>
          <input placeholder="سبب الرفض (اختياري)" data-subnote="${esc(x.id)}" style="background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:6px 10px;min-height:36px;flex:1;min-width:160px">
          <button class="btn danger sm" data-subd="reject" data-id="${esc(x.id)}">${sv("x",16)}رفض</button></div></div>`;}).join("")}</div>`:"") +
    (!tr ? loadingHTML : tr.length ? `<div class="list">${tr.map(t=>{ const open = S.openTr===t.userId;
      return `<div class="card user"><div class="h"><div class="av">${esc((t.name||"؟").charAt(0))}</div><div><b>${esc(t.name)}</b><small>${esc(t.email)}</small></div>
        <button class="btn ghost sm" data-opentr="${esc(t.userId)}">${open?"إغلاق":"إدارة"}</button></div>
        <div class="tags"><span class="st ${t.plan==="free"?"t":"on"}">${esc(t.planName)}</span>${t.expires&&t.plan!=="free"?`<small class="muted">حتى ${day(t.expires)}</small>`:""}${t.planRaw&&t.planRaw!=="free"&&t.plan==="free"?`<span class="st off">انتهى اشتراك ${esc(pname(t.planRaw))}</span>`:""}
          <span class="st t">مجانية ${t.usage.free} · مدفوعة ${t.usage.paid}</span>${t.hasProfile?"":`<span class="st off">ما جهّز صفحته</span>`}
          ${t.slug?`<a class="muted" href="../#/t/${esc(t.slug)}" target="_blank" dir="ltr" style="font-size:.84rem">/t/${esc(t.slug)}</a>`:""}</div>
        <div class="earn"><div><span>مبيعات الورش المسجّلة</span><b class="num">${omr(t.gross)}</b><small class="muted">${t.sales} عملية بيع</small></div>
          <div><span>عمولة زوّاد (${t.commission}٪)</span><b class="num">${omr(t.commissionAmount)}</b></div>
          <div><span>أرباح المدرب</span><b class="num">${omr(t.net)}</b></div>
          <div><span>انحوّل له</span><b class="num">${omr(t.paid)}</b></div>
          <div class="${t.balance>0?"due":""}"><span>باقي نحوّل له</span><b class="num">${omr(t.balance)}</b><small class="muted">${t.payout==="weekly"?"أسبوعياً":"شهرياً"}</small></div></div>
        ${open?`<div class="more">
          ${t.hasProfile?`<div class="row"><b style="font-size:.9rem">تغيير الباقة يدوياً:</b><select id="tp-${esc(t.userId)}">${plans.map(p=>`<option value="${esc(p.id)}" ${p.id===t.plan?"selected":""}>${esc(p.name)}</option>`).join("")}</select>
            <input type="date" id="te-${esc(t.userId)}" value="${day(t.expires)}" dir="ltr" style="background:var(--bg);border:1px solid var(--line);border-radius:10px;min-height:38px;padding:4px 8px">
            <button class="btn ghost sm" data-setplan="${esc(t.userId)}">حفظ</button></div>`:""}
          <div class="row"><b style="font-size:.9rem">تحويل أرباح:</b><small class="muted">يحب يستلم ${t.payout==="weekly"?"أسبوعياً":"شهرياً"} على <b dir="ltr">${esc(t.payoutInfo||"—")}</b></small></div>
          <div class="row"><input type="number" step="0.001" min="0" id="pa-${esc(t.userId)}" dir="ltr" value="${t.balance>0?t.balance:""}" placeholder="المبلغ" style="width:120px;background:var(--bg);border:1px solid var(--line);border-radius:10px;min-height:38px;padding:4px 8px">
            <input id="pn-${esc(t.userId)}" placeholder="ملاحظة (رقم العملية مثلاً)" style="flex:1;min-width:150px;background:var(--bg);border:1px solid var(--line);border-radius:10px;min-height:38px;padding:4px 8px">
            <button class="btn ok sm" data-payout="${esc(t.userId)}">${sv("money",16)}سجّل التحويل</button></div></div>`:""}
      </div>`;}).join("")}</div>` : `<div class="empty">ما فيه مدربين للحين.</div>`) +
    (subs.filter(x=>x.status!=="pending").length?`<h2 style="font-size:1.1rem;margin:22px 0 10px">سجل الاشتراكات</h2><div class="list">${subs.filter(x=>x.status!=="pending").slice(0,40).map(x=>`<div class="card" style="padding:10px 14px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
      <span><b>${esc(x.name)}</b> · ${esc(pname(x.planId))} · ${x.cycle==="yearly"?"سنوي":"شهري"} · <span class="num">${omr(x.amount)}</span></span><span class="st ${esc(x.status)}">${subL[x.status]}</span></div>`).join("")}</div>`:"");
};

/* ═════ الدورات المباشرة ═════ */
EXT.pages.events = () => {
  const list = S.data.events, f = S.evf || "pending";
  const shown = list ? list.filter(e => f==="all" || e.status===f) : null;
  const n = k => list ? list.filter(e=>k==="all"||e.status===k).length : "";
  return head("الدورات المباشرة", "راجع دورات المدربين قبل ما تظهر في المنصة") +
    `<div class="chips">${[["pending","تنتظر المراجعة"],["approved","منشورة"],["rejected","مرفوضة"],["hidden","مخفية"],["all","الكل"]].map(([k,l])=>`<button class="chip" data-evf="${k}" aria-pressed="${f===k}">${l} <span class="num">${n(k)}</span></button>`).join("")}</div>` +
    (!shown ? loadingHTML : shown.length ? `<div class="list">${shown.map(e=>`<div class="card evrow"><div style="display:grid;gap:4px;min-width:0">
        <div class="l1" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>${esc(e.title)}</b><span class="st ${e.status==="approved"?"on":e.status==="pending"?"pending":"off"}">${evL[e.status]}</span></div>
        <span class="muted">${esc(e.trainerName)} · <span dir="ltr">${esc(e.trainerEmail)}</span></span>
        <div class="kv"><span>${e.mode==="inperson"?"حضوري"+(e.location?" · "+esc(e.location):""):"أونلاين"}</span><span class="num">${e.price?omr(e.price)+" ر.ع.":"مجانية"}</span>${e.seats?`<span>${e.seats} مقعد</span>`:""}<span>${e.regs} مسجّل</span><span>👁 ${e.views}</span></div>
        <div class="sch">${(e.sessions||[]).map(s=>`${esc(s.date)} ${esc(s.start||"")}${s.end?"–"+esc(s.end):""}${s.title?" · "+esc(s.title):""}`).join("<br>")}</div>
        ${e.short?`<p>${esc(e.short)}</p>`:""}${e.details?`<details><summary class="muted" style="cursor:pointer">التفاصيل</summary><p style="white-space:pre-line">${esc(e.details)}</p></details>`:""}
        ${e.image?`<a href="${esc(e.image)}" target="_blank" rel="noopener" class="muted" style="font-size:.85rem">الصورة</a>`:""}${e.note?`<small class="muted">ملاحظة: ${esc(e.note)}</small>`:""}
        <div class="acts" style="display:flex;gap:8px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:10px;margin-top:4px">
          ${e.status!=="approved"?`<button class="btn ok sm" data-evd="approve" data-id="${esc(e.id)}">${sv("check",16)}نشر</button>`:""}
          <input placeholder="ملاحظة للمدرب" data-evnote="${esc(e.id)}" style="background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:6px 10px;min-height:36px;flex:1;min-width:150px">
          ${e.status==="pending"?`<button class="btn danger sm" data-evd="reject" data-id="${esc(e.id)}">رفض</button>`:""}
          ${e.status==="approved"?`<button class="btn danger sm" data-evd="hide" data-id="${esc(e.id)}">إخفاء</button><a class="btn ghost sm" href="../#/event/${esc(e.id)}" target="_blank">عرض</a>`:""}</div></div></div>`).join("")}</div>`
      : `<div class="empty">ما فيه دورات هنا.</div>`);
};

/* ═════ الخدمات التسويقية ═════ */
EXT.pages.services = () => {
  const list = S.data.services;
  return head("طلبات الخدمات التسويقية", "ريلز وبوستات المدربين لدوراتهم المباشرة. الأسعار تتعدّل من الإعدادات") +
    (!list ? loadingHTML : list.length ? `<div class="list">${list.map(x=>{ const digits=String(x.phone||"").replace(/\D/g,""); const wa=digits?(digits.length===8?"968"+digits:digits):"";
      return `<div class="card" style="display:grid;gap:6px"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>${esc(x.title)}</b><span class="st ${x.status==="done"?"approved":x.status==="cancelled"?"rejected":"pending"}">${svcL[x.status]}</span><small class="muted">${fmt(x.created)}</small></div>
      <span><b>${esc(x.name)}</b> · <span dir="ltr">${esc(x.email)}</span>${wa?` · <a href="https://wa.me/${wa}" target="_blank" rel="noopener" dir="ltr">${esc(x.phone)}</a>`:""}</span>
      <div class="kv"><span class="num">${omr(x.price)} ر.ع.</span>${x.discount?`<span>بعد خصم ${x.discount}٪ من ${omr(x.basePrice)}</span>`:""}</div>
      ${x.details?`<p style="white-space:pre-line">${esc(x.details)}</p>`:""}
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><select data-svcst="${esc(x.id)}" style="background:var(--bg);border:1px solid var(--line);border-radius:10px;min-height:38px;padding:4px 10px">${Object.entries(svcL).map(([k,l])=>`<option value="${k}" ${x.status===k?"selected":""}>${l}</option>`).join("")}</select>
        <input data-svcnote="${esc(x.id)}" value="${esc(x.adminNote)}" placeholder="ملاحظة تظهر للمدرب" style="flex:1;min-width:160px;background:var(--bg);border:1px solid var(--line);border-radius:10px;min-height:38px;padding:4px 10px">
        <button class="btn ghost sm" data-svcsave="${esc(x.id)}">حفظ</button></div></div>`;}).join("")}</div>`
      : `<div class="empty">ما فيه طلبات.</div>`);
};

/* ═════ الأحداث ═════ */
EXT.click.push(async (t) => {
  const d = t.dataset;
  const act = async (fn, okMsg, reload) => { busy(t,true); try{ await fn(); if(reload) await load(reload, true); toast(okMsg); render(); }catch(err){ busy(t,false); toast(err.msg, true); } };
  if(d.newplan!==undefined){ S.editPlan = { id:"", name:"", nameEn:"", tagline:"", monthly:0, yearly:0, freeLive:1, paidLive:0, marketingDiscount:0, perks:[], features:[], highlight:false, active:true, sort:(S.data.plans||[]).length+1 }; render(); return true; }
  if(d.editplan){ S.editPlan = Object.assign({ _existing:true }, JSON.parse(JSON.stringify(S.data.plans.find(p=>p.id===d.editplan)))); render(); window.scrollTo(0,0); return true; }
  if(d.cancelplan!==undefined){ S.editPlan = null; render(); return true; }
  if(d.yfill!==undefined){ const m = +$("#plM").value||0; $("#plY").value = Math.round(m*10*100)/100; return true; }
  if(d.delplan){ if(!confirm("حذف الباقة؟")) return true; await act(async()=>{ await api("admin.plan.delete",{ id:d.delplan }); S.editPlan=null; }, "انحذفت الباقة", "plans"); return true; }
  if(d.opentr){ S.openTr = S.openTr===d.opentr ? null : d.opentr; render(); return true; }
  if(d.subd){ const note = (document.querySelector(`[data-subnote="${CSS.escape(d.id)}"]`)||{}).value||"";
    if(d.subd==="reject" && !confirm("رفض طلب الاشتراك؟")) return true;
    await act(()=>api("admin.sub.decide",{ id:d.id, decision:d.subd, note }), d.subd==="approve"?"تفعّلت الباقة ووصل المدرب إيميل ✔":"انرفض الطلب", "trainers"); return true; }
  if(d.setplan){ const id = d.setplan; await act(()=>api("admin.trainer.setPlan",{ userId:id, planId:$("#tp-"+CSS.escape(id)).value, expires:$("#te-"+CSS.escape(id)).value, cycle:"monthly" }), "تغيّرت الباقة", "trainers"); return true; }
  if(d.payout){ const id = d.payout, amt = +$("#pa-"+CSS.escape(id)).value; if(!(amt>0)){ toast("اكتب المبلغ", true); return true; }
    if(!confirm(`تسجيل تحويل ${omr(amt)} ر.ع.؟ بيوصل المدرب إيميل.`)) return true;
    await act(()=>api("admin.payout.add",{ userId:id, amount:amt, note:$("#pn-"+CSS.escape(id)).value }), "انسجّل التحويل ✔", "trainers"); return true; }
  if(d.evf){ S.evf = d.evf; render(); return true; }
  if(d.evd){ const note = (document.querySelector(`[data-evnote="${CSS.escape(d.id)}"]`)||{}).value||"";
    if(d.evd!=="approve" && !confirm(d.evd==="hide"?"إخفاء الدورة من المنصة؟":"رفض الدورة؟")) return true;
    await act(()=>api("admin.event.decide",{ id:d.id, decision:d.evd, note }), d.evd==="approve"?"انشرت الدورة ✔":"تم", "events"); return true; }
  if(d.svcsave){ const id = d.svcsave;
    await act(()=>api("admin.service.update",{ id, status:document.querySelector(`[data-svcst="${CSS.escape(id)}"]`).value, adminNote:document.querySelector(`[data-svcnote="${CSS.escape(id)}"]`).value }), "انحفظ", "services"); return true; }
  return false;
});

EXT.submit.push(async (f, btn) => {
  if(f.id !== "planF") return false;
  const p = S.editPlan;
  const plan = { id: p._existing ? p.id : ($("#plId").value||"").trim().toLowerCase(), name:$("#plName").value.trim(), nameEn:$("#plEn").value.trim(), tagline:$("#plTag").value.trim(),
    monthly:$("#plM").value, yearly:$("#plY").value, freeLive:$("#plF").value, paidLive:$("#plP").value, marketingDiscount:$("#plD").value, sort:$("#plS").value,
    features:$("#plFe").value.split("\n").map(x=>x.trim()).filter(Boolean), perks:[...document.querySelectorAll("[data-perk]:checked")].map(i=>i.dataset.perk),
    highlight:$("#plH").checked, active:$("#plA").checked };
  busy(btn,true);
  try{ await api("admin.plan.save",{ plan }); S.editPlan = null; await load("plans", true); toast("انحفظت الباقة ✔"); render(); }
  catch(er){ busy(btn,false); const el=$("#plErr"); el.textContent=er.msg; el.hidden=false; }
  return true;
});
})();
