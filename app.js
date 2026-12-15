// [fa, en]
const W = {
  email:["ایمیل","Email"], password:["رمز عبور","Password"], login:["ورود","Sign in"], logout:["خروج","Sign out"],
  demo:["حالت نمایشی: داده‌ها فقط در همین مرورگر می‌ماند. رمز همه: 123456","Demo mode: data stays in this browser only. Every password: 123456"],
  super:["مدیر کل","Super admin"], manager:["مدیر","Manager"], employee:["کارمند","Employee"],
  dash:["داشبورد","Dashboard"], staff:["کارکنان","Staff"], attendance:["حضور و غیاب","Attendance"], leaves:["مرخصی","Leave"], payroll:["حقوق","Payroll"], crm:["مشتریان","CRM"], tasks:["وظایف","Tasks"], reports:["گزارش‌ها","Reports"], settings:["تنظیمات","Settings"], stores:["فروشگاه‌ها","Stores"], profile:["پروفایل","Profile"], home:["امروز","Today"], hours:["کارکرد من","My hours"], slips:["فیش حقوقی","Payslips"],
  present:["حاضر","Present"], absent:["غایب","Absent"], late:["تأخیر","Late"], onLeave:["در مرخصی","On leave"], cost:["هزینه حقوق ناخالص این ماه","Gross labor cost this month"], followups:["پیگیری‌های امروز و عقب‌افتاده","Follow-ups due"], pendingLeaves:["مرخصی در انتظار","Pending leave"], onBreak:["در استراحت","On break"],
  add:["افزودن","Add"], save:["ذخیره","Save"], cancel:["انصراف","Cancel"], edit:["ویرایش","Edit"], del:["حذف","Delete"], sure:["مطمئنی؟","Are you sure?"], saved:["انجام شد","Done"], search:["جستجو…","Search…"], empty:["موردی نیست","Nothing here"],
  name:["نام و نام خانوادگی","Full name"], phone:["موبایل","Phone"], job:["سمت","Job title"], salary:["حقوق پایه ماهانه","Monthly base salary"], hired:["تاریخ استخدام","Hire date"], contract:["نوع قرارداد","Contract"], shiftStart:["شروع شیفت","Shift start"], shiftEnd:["پایان شیفت","Shift end"], temp:["رمز اولیه (حداقل ۶ نویسه)","Initial password (min 6)"],
  addStaff:["ثبت فرد جدید","Add a new person"], addStore:["ثبت فروشگاه و مدیر آن","Add a store and its manager"], storeName:["نام فروشگاه","Store name"], expires:["پایان اشتراک","Subscription ends"],
  on:["فعال","Active"], off:["غیرفعال","Disabled"], disable:["غیرفعال کن","Disable"], enable:["فعال کن","Enable"],
  clockIn:["ثبت ورود","Clock in"], clockOut:["ثبت خروج","Clock out"], breakStart:["شروع استراحت","Start break"], breakEnd:["پایان استراحت","End break"], notIn:["هنوز ورود ثبت نکرده‌ای","You are not clocked in"], inSince:["ورود از","Clocked in since"], today:["امروز","Today"],
  person:["کارمند","Employee"], date:["تاریخ","Date"], in:["ورود","In"], out:["خروج","Out"], duration:["کارکرد","Worked"], overtime:["اضافه‌کاری","Overtime"], note:["توضیح","Note"], manual:["ثبت / اصلاح دستی","Manual entry / correction"], history:["تاریخچه تغییرات","Change log"], insert:["ثبت","Added"], update:["ویرایش","Edited"], delete:["حذف","Deleted"], open:["باز","Open"],
  from:["از تاریخ","From"], to:["تا تاریخ","To"], kind:["نوع","Type"], annual:["استحقاقی","Annual"], sick:["استعلاجی","Sick"], unpaid:["بدون حقوق","Unpaid"], reason:["دلیل","Reason"], request:["درخواست مرخصی","Request leave"], pending:["در انتظار","Pending"], approved:["تأیید شده","Approved"], rejected:["رد شده","Rejected"], cancelled:["لغو شده","Cancelled"], approve:["تأیید","Approve"], reject:["رد","Reject"], balance:["مانده مرخصی استحقاقی امسال (روز)","Annual leave left this year (days)"],
  period:["دوره","Period"], amount:["مبلغ","Amount"], bonus:["پاداش","Bonus"], deduction:["کسورات","Deduction"], advance:["مساعده","Advance"], adjust:["پاداش / کسر / مساعده","Bonus / deduction / advance"], base:["حقوق پایه","Base pay"], absence:["کسر غیبت و مرخصی بدون حقوق","Absence and unpaid leave"], lateCut:["کسر تأخیر","Lateness"], gross:["ناخالص","Gross"], insurance:["بیمه سهم کارگر","Insurance"], tax:["مالیات","Tax"], net:["خالص پرداختی","Net pay"], finalize:["نهایی و قفل کن","Finalize and lock"], final:["نهایی شده","Finalized"], draft:["پیش‌نویس","Draft"], unlock:["باز کردن قفل","Unlock"], print:["چاپ / PDF","Print / PDF"], openWarn:["رکورد بدون خروج دارد","has records without clock-out"],
  customer:["مشتری","Customer"], tags:["برچسب‌ها","Tags"], followUp:["تاریخ پیگیری","Follow-up date"], purchases:["سابقه خرید","Purchases"], addCustomer:["ثبت مشتری","Add customer"], addPurchase:["ثبت خرید","Add purchase"], total:["جمع","Total"], open_:["باز کردن","Open"], back:["بازگشت","Back"],
  title:["عنوان","Title"], due:["مهلت","Due"], done:["انجام شد","Done"], undone:["انجام نشده","Not done"], task:["وظیفه جدید","New task"], announce:["اعلان جدید","New announcement"], body:["متن","Message"], announcements:["اعلان‌ها","Announcements"],
  daily:["روزانه","Daily"], monthly:["ماهانه","Monthly"], yearly:["سالانه","Yearly"], range:["بازه","Range"], refDate:["تاریخ مرجع","Reference date"], days:["روز کاری","Days"], lateMin:["تأخیر","Late"], excel:["خروجی Excel (CSV)","Export Excel (CSV)"],
  currency:["واحد پول","Currency"], toman:["تومان","Toman"], rial:["ریال","Rial"], calendar:["تقویم حقوق و گزارش","Payroll calendar"], jalali:["شمسی","Jalali"], gregorian:["میلادی","Gregorian"], tz:["منطقه زمانی","Time zone"], day_hours:["ساعت کار روزانه","Work hours per day"], month_days:["مبنای روز ماه","Days per month"], overtime_rate:["ضریب اضافه‌کاری","Overtime multiplier"], late_grace:["تأخیر مجاز (دقیقه)","Late grace (minutes)"], deduct_late:["کسر تأخیر","Deduct lateness"], deduct_absent:["کسر غیبت","Deduct absence"], insurance_pct:["درصد بیمه","Insurance %"], tax_exempt:["سقف معافیت مالیاتی ماهانه","Monthly tax-free amount"], tax_pct:["درصد مالیات مازاد","Tax % above it"], leave_days:["مرخصی سالانه (روز)","Annual leave days"], weekly_off:["تعطیل هفتگی","Weekly day off"], holidays:["تعطیلات رسمی (تاریخ میلادی، با فاصله)","Holidays (YYYY-MM-DD, space separated)"], yes:["بله","Yes"], no:["خیر","No"],
  newpass:["رمز جدید","New password"], change:["تغییر رمز","Change password"], minute:["دقیقه","min"],
  e_login:["ایمیل یا رمز اشتباه است","Wrong email or password"], e_dup:["این مورد قبلاً ثبت شده است","This already exists"], e_noaccess:["دسترسی غیرفعال است یا اشتراک تمام شده","Access disabled or subscription expired"], e_offline:["برنامه نتوانست وصل شود","Could not connect"], e_locked:["این دوره نهایی و قفل شده است","This period is finalized and locked"], e_overlap:["با مرخصی دیگری تداخل دارد","Overlaps another leave"], e_already:["یک شیفت باز وجود دارد","A shift is already open"], e_order:["زمان یا تاریخ پایان باید بعد از شروع باشد","End must be after start"], e_other:["خطا: ","Error: "]
};
const C = Core;
const pref = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
const keep = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
let lang = pref("m81-lang", "fa"), theme = pref("m81-theme", "light"), api, user = null, set = C.DEFAULTS;
let ui = {}; // tab, editing, query, filters
const reset = tab => ui = { tab, edit: null, q: "", customer: null, period: null, range: "monthly", ref: C.iso(new Date()) };
reset("");

const t = k => (W[k] ? W[k][lang === "fa" ? 0 : 1] : k);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const loc = () => (lang === "fa" ? "fa-IR" : "en-GB");
const num = v => Number(v || 0).toLocaleString(lang === "fa" ? "fa-IR" : "en-US");
const money = v => `${num(Math.round(v))} ${t(set.currency)}`;
const day = v => (v ? C.date(v).toLocaleDateString(loc()) : "—");
const time = v => (v ? new Date(v).toLocaleTimeString(loc(), { hour: "2-digit", minute: "2-digit" }) : "—");
const hm = m => `${num(Math.floor(m / 60))}:${lang === "fa" ? (m % 60).toLocaleString("fa-IR", { minimumIntegerDigits: 2 }) : String(m % 60).padStart(2, "0")}`;
const monthName = m => C.date(m.from).toLocaleDateString((lang === "fa" ? "fa-IR" : "en-GB") + (set.calendar === "jalali" ? "-u-ca-persian" : "-u-ca-gregory"), { month: "long", year: "numeric" });
const $ = s => document.querySelector(s);

function toast(msg) { const el = $("#toast"); el.textContent = msg; el.style.display = "block"; clearTimeout(toast.h); toast.h = setTimeout(() => (el.style.display = "none"), 3500); }
function oops(e) {
  const m = e.message || String(e);
  const k = /invalid login/i.test(m) ? "e_login" : /leave_overlap/.test(m) ? "e_overlap" : /already_in|one_open_shift/.test(m) ? "e_already" : /duplicate|already registered/i.test(m) ? "e_dup" : /locked/.test(m) ? "e_locked" : /noaccess/.test(m) ? "e_noaccess" : /offline|failed to fetch/i.test(m) ? "e_offline" : /order|check constraint/.test(m) ? "e_order" : null;
  toast(k ? t(k) : t("e_other") + m);
}

// ---------- small HTML builders ----------
const input = (name, label, type = "text", value = "", extra = "") => `<label>${t(label)}<input name="${name}" type="${type}" value="${esc(value)}" ${extra}></label>`;
const select = (name, label, options, value) => `<label>${t(label)}<select name="${name}">${options.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(value) ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></label>`;
const form = (kind, title, inner, button = "add", id = "") => `<div class="card">${title ? `<h3>${title}</h3>` : ""}<form data-form="${kind}" data-id="${esc(id)}" class="grid">${inner}<button class="pri">${t(button)}</button>${ui.edit ? `<button type="button" data-act="cancel">${t("cancel")}</button>` : ""}</form></div>`;
const act = (action, label, id = "", extra = "") => `<button type="button" data-act="${action}" data-id="${esc(id)}" ${extra}>${t(label)}</button>`;
const rows = list => list.join("") || `<p class="mut">${t("empty")}</p>`;
const row = (main, sub, actions = "") => `<div class="row" data-text="${esc((main + " " + sub).replace(/<[^>]+>/g, "").toLowerCase())}"><div><b>${main}</b><br><span class="mut">${sub}</span></div><div class="acts">${actions}</div></div>`;
const card = (title, inner) => `<div class="card">${title ? `<h3>${title}</h3>` : ""}${inner}</div>`;
const stats = list => `<div class="grid">${list.map(([a, b]) => `<div class="card stat"><span>${a}</span><b>${b}</b></div>`).join("")}</div>`;
const table = (head, body) => `<div class="scroll"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${head.length}">${t("empty")}</td></tr>`}</tbody></table></div>`;
const searchBox = () => `<input id="search" placeholder="${t("search")}" value="${esc(ui.q)}">`;
const badge = (ok, label) => `<span class="tag ${ok ? "" : "off"}">${t(label)}</span>`;

const personFields = (m = {}) =>
  input("full_name", "name", "text", m.full_name, "required") + input("phone", "phone", "tel", m.phone) + input("job_title", "job", "text", m.job_title) +
  input("contract", "contract", "text", m.contract) + input("base_salary", "salary", "number", m.base_salary ?? 0, 'min="0" step="1"') +
  input("hired_on", "hired", "date", m.hired_on ?? C.iso(new Date())) + input("shift_start", "shiftStart", "time", (m.shift_start || "09:00").slice(0, 5), "required") + input("shift_end", "shiftEnd", "time", (m.shift_end || "17:00").slice(0, 5), "required");
const loginFields = () => input("email", "email", "email", "", "required") + input("password", "temp", "text", "", 'required minlength="6" autocomplete="off"');

const TABS = { super: ["stores", "staff", "profile"], manager: ["dash", "staff", "attendance", "leaves", "payroll", "crm", "tasks", "reports", "settings", "profile"], employee: ["home", "hours", "leaves", "slips", "tasks", "profile"] };

function shell(body) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  document.documentElement.dataset.theme = theme;
  $("#app").innerHTML = `<header><span class="logo">M81</span>
    ${user ? `<span class="mut">${esc(user.full_name)} · ${t(user.role)}</span>` : ""}
    <button data-act="lang">${lang === "fa" ? "English" : "فارسی"}</button><button data-act="theme" aria-label="theme">${theme === "light" ? "🌙" : "☀️"}</button>
    ${user ? act("logout", "logout") : ""}</header>
    ${user ? `<main><nav>${TABS[user.role].map(x => `<button data-tab="${x}" class="${x === ui.tab ? "on" : ""}">${t(x)}</button>`).join("")}</nav>${body}</main>` : body}`;
}

// ---------- screens ----------
const load = async (...names) => Object.fromEntries(await Promise.all(names.map(async n => [n, await api.list(n)])));
const staffOf = d => d.members.filter(m => m.role === "employee");
const nameOf = (list, id) => esc(list.find(x => x.id === id)?.full_name || "—");
const people = d => staffOf(d).filter(m => m.active).map(m => [m.id, m.full_name]);
const periodNow = () => { const all = C.months(set.calendar, 24); return { all, cur: all.find(m => m.key === ui.period) || all[0] }; };
const periodPicker = p => `<label>${t("period")}<select data-ui="period">${p.all.map(m => `<option value="${m.key}" ${m.key === p.cur.key ? "selected" : ""}>${monthName(m)}</option>`).join("")}</select></label>`;

const attTable = (list, members, actions) => table(
  [...(members ? [t("person")] : []), t("date"), t("in"), t("out"), t("duration"), ...(actions ? [""] : [])],
  list.map(a => [...(members ? [nameOf(members, a.member_id)] : []), day(a.work_date), time(a.clock_in), a.clock_out ? time(a.clock_out) : badge(false, "open"), hm(C.minutes(a)), ...(actions ? [act("edit", "edit", a.id) + act("del", "del", a.id, 'data-table="attendance"')] : [])]));

const leaveRow = (l, members) => {
  const actions = user.role === "manager"
    ? (l.status === "pending" ? act("leave", "approve", l.id, 'data-status="approved"') + act("leave", "reject", l.id, 'data-status="rejected"') : l.status === "approved" ? act("leave", "cancel", l.id, 'data-status="cancelled"') : "")
    : l.status === "pending" ? act("leave", "cancel", l.id, 'data-status="cancelled"') : "";
  return row(`${members ? nameOf(members, l.member_id) + " · " : ""}${t(l.kind)} ${badge(l.status === "approved", l.status)}`, `${day(l.from_date)} ← ${day(l.to_date)}${l.reason ? " · " + esc(l.reason) : ""}`.replace("←", lang === "fa" ? "تا" : "→"), actions);
};
const leaveFields = d => (d ? select("member_id", "person", people(d), "") : "") + select("kind", "kind", ["annual", "sick", "unpaid"].map(k => [k, t(k)]), "annual") + input("from_date", "from", "date", ui.ref, "required") + input("to_date", "to", "date", ui.ref, "required") + input("reason", "reason");

function leaveBalance(m, leaves) {
  const y = C.year(C.iso(new Date()), set.calendar);
  let used = 0;
  leaves.filter(l => l.member_id === m.id && l.status === "approved" && l.kind === "annual").forEach(l => {
    for (let s = l.from_date; s <= l.to_date; s = C.add(s, 1)) if (s >= y.from && s <= y.to && !C.isOff(s, set)) used++;
  });
  return Number(set.leave_days) - used;
}

const slipLines = p => [["base", p.base], ["overtime", p.overtime], ["bonus", p.bonus], ["lateCut", -p.late], ["absence", -p.absence], ["gross", p.gross], ["insurance", -p.insurance], ["tax", -p.tax], ["deduction", -p.deduction], ["advance", -p.advance], ["net", p.net]];
const slipCard = (title, p, extra = "") => `<div class="card slip"><h3>${title}</h3>${table(["", t("amount")], slipLines(p).map(([k, v]) => [t(k), `<bdi>${money(v)}</bdi>`]))}
  <p class="mut">${t("days")}: ${num(p.stats.days)} · ${t("duration")}: ${hm(p.stats.minutes)} · ${t("overtime")}: ${hm(p.stats.overtime)} · ${t("late")}: ${num(p.stats.late)} ${t("minute")} · ${t("absent")}: ${num(p.stats.absent)}</p>${extra}</div>`;

const screens = {
  async stores() {
    const d = await load("stores");
    return form("store", t("addStore"), input("store_name", "storeName", "text", "", "required") + input("expires_on", "expires", "date") + input("full_name", "name", "text", "", "required") + loginFields()) +
      card("", d.stores.map(s => `<form class="row" data-form="expiry" data-id="${esc(s.id)}"><b>${esc(s.name)}</b>${badge(s.active, s.active ? "on" : "off")}${input("expires_on", "expires", "date", s.expires_on)}<button>${t("save")}</button>${act("store", s.active ? "disable" : "enable", s.id, `data-on="${s.active}"`)}</form>`).join("") || t("empty"));
  },

  async dash() {
    const d = await load("members", "attendance", "leaves", "adjustments", "customers");
    const today = C.iso(new Date()), staff = staffOf(d).filter(m => m.active), off = C.isOff(today, set), now = C.month(today, set.calendar);
    const todays = d.attendance.filter(a => a.work_date === today), here = staff.filter(m => todays.some(a => a.member_id === m.id));
    const away = staff.filter(m => C.leaveOn(d.leaves, m.id, today));
    const absent = off ? [] : staff.filter(m => !here.includes(m) && !away.includes(m));
    const late = off ? [] : here.filter(m => C.lateMinutes(m, todays.filter(a => a.member_id === m.id).sort((a, b) => a.clock_in.localeCompare(b.clock_in))[0], set));
    const cost = staff.reduce((a, m) => a + C.payroll(m, now, d, set).gross, 0);
    const due = d.customers.filter(c => c.follow_up && c.follow_up <= today);
    const names = list => list.map(m => esc(m.full_name)).join("، ") || "—";
    return stats([[t("present"), num(here.length)], [t("absent"), num(absent.length)], [t("late"), num(late.length)], [t("onLeave"), num(away.length)], [t("pendingLeaves"), num(d.leaves.filter(l => l.status === "pending").length)], [t("cost"), money(cost)]]) +
      card(t("today"), `<p>${t("present")}: ${names(here)}</p><p>${t("absent")}: ${names(absent)}</p><p>${t("late")}: ${names(late)}</p>`) +
      card(t("followups"), rows(due.map(c => row(esc(c.name), `${esc(c.phone || "")} · ${day(c.follow_up)}`))));
  },

  async staff() {
    const d = await load("members", "stores");
    const list = d.members.filter(m => m.role !== "super");
    const edit = list.find(m => m.id === ui.edit);
    const top = edit ? form("member-edit", `${t("edit")}: ${esc(edit.full_name)}`, personFields(edit), "save", edit.id)
      : user.role === "manager" ? form("member", t("addStaff"), personFields() + loginFields()) : "";
    return top + card("", searchBox() + rows(list.map(m => row(`${esc(m.full_name)} ${badge(m.active, m.active ? "on" : "off")}`,
      `${esc(m.email)} · ${esc(m.phone || "")} · ${esc(m.job_title || t(m.role))}${user.role === "super" ? " · " + esc(d.stores.find(s => s.id === m.store_id)?.name) : ""} · ${money(m.base_salary)} · ${day(m.hired_on)}`,
      m.id !== user.id && (user.role === "super" || m.role === "employee") ? act("edit", "edit", m.id) + act("toggle", m.active ? "disable" : "enable", m.id, `data-on="${m.active}"`) : ""))));
  },

  async attendance() {
    const d = await load("members", "attendance", "audit");
    const p = periodNow(), edit = d.attendance.find(a => a.id === ui.edit);
    const local = v => { if (!v) return ""; const x = new Date(v); return C.iso(x) + "T" + String(x.getHours()).padStart(2, "0") + ":" + String(x.getMinutes()).padStart(2, "0"); };
    const list = d.attendance.filter(a => a.work_date >= p.cur.from && a.work_date <= p.cur.to).sort((a, b) => b.clock_in.localeCompare(a.clock_in));
    return form("att", t("manual"), select("member_id", "person", people(d), edit?.member_id) + input("clock_in", "in", "datetime-local", local(edit?.clock_in), "required") + input("clock_out", "out", "datetime-local", local(edit?.clock_out)) + input("note", "note", "text", edit?.note), "save", edit?.id) +
      card("", periodPicker(p) + attTable(list, d.members, true)) +
      card(t("history"), rows(d.audit.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 30).map(x => {
        const r = x.new || x.old, show = v => (v ? `${time(v.clock_in)}–${time(v.clock_out)}` : "—");
        return row(`${t(x.action)} · ${nameOf(d.members, r.member_id)} · ${day(r.work_date)}`, `${nameOf(d.members, x.actor)} · ${new Date(x.at).toLocaleString(loc())} · ${show(x.old)} ⇒ ${show(x.new)}`);
      })));
  },

  async leaves() {
    const mine = user.role === "employee";
    const d = await load("members", "leaves");
    const list = d.leaves.sort((a, b) => b.from_date.localeCompare(a.from_date));
    return (mine ? stats([[t("balance"), num(leaveBalance(user, d.leaves))]]) : card(t("balance"), rows(staffOf(d).filter(m => m.active).map(m => row(esc(m.full_name), num(leaveBalance(m, d.leaves))))))) +
      form("leave", t("request"), leaveFields(mine ? null : d)) + card("", rows(list.map(l => leaveRow(l, mine ? null : d.members))));
  },

  async payroll() {
    const d = await load("members", "attendance", "leaves", "adjustments", "payslips");
    const p = periodNow();
    const cards = staffOf(d).map(m => {
      const done = d.payslips.find(s => s.member_id === m.id && s.period === p.cur.key);
      if (!done && !m.active) return "";
      const calc = done ? done.data : C.payroll(m, p.cur, d, set);
      const adj = d.adjustments.filter(a => a.member_id === m.id && a.period === p.cur.key);
      return slipCard(`${esc(m.full_name)} ${badge(!!done, done ? "final" : "draft")}`, calc,
        (calc.stats.open ? `<p class="warn">⚠ ${t("openWarn")}</p>` : "") +
        adj.map(a => `<p>${t(a.kind)}: ${money(a.amount)} ${esc(a.note || "")} ${done ? "" : act("del", "del", a.id, 'data-table="adjustments"')}</p>`).join("") +
        (done ? act("unlock", "unlock", done.id) : act("finalize", "finalize", m.id)));
    });
    return card("", periodPicker(p) + " " + act("print", "print")) +
      form("adjust", t("adjust"), select("member_id", "person", people(d), "") + select("kind", "kind", ["bonus", "deduction", "advance"].map(k => [k, t(k)]), "bonus") + input("amount", "amount", "number", "", 'required min="1"') + input("note", "note")) +
      rows(cards.filter(Boolean));
  },

  async crm() {
    const d = await load("customers", "purchases");
    const c = d.customers.find(x => x.id === ui.customer);
    if (c) {
      const list = d.purchases.filter(x => x.customer_id === c.id).sort((a, b) => b.date.localeCompare(a.date));
      return act("back", "back") + form("customer-edit", esc(c.name), customerFields(c), "save", c.id) +
        form("purchase", t("addPurchase"), input("date", "date", "date", C.iso(new Date()), "required") + input("amount", "amount", "number", "", 'required min="0"') + input("note", "note"), "add", c.id) +
        card(`${t("purchases")} · ${t("total")}: ${money(list.reduce((a, x) => a + Number(x.amount), 0))}`, rows(list.map(x => row(money(x.amount), `${day(x.date)} · ${esc(x.note || "")}`, act("del", "del", x.id, 'data-table="purchases"'))))) +
        act("del", "del", c.id, 'data-table="customers"');
    }
    return form("customer", t("addCustomer"), customerFields({})) + card("", searchBox() + rows(d.customers.map(x => row(esc(x.name), `${esc(x.phone || "")} · ${esc(x.tags || "")} · ${day(x.follow_up)}`, act("customer", "open_", x.id)))));
  },

  async tasks() {
    const mine = user.role === "employee";
    const d = await load("members", "tasks", "announcements");
    const tasks = rows(d.tasks.sort((a, b) => a.done - b.done).map(x => row(`${esc(x.title)} ${badge(x.done, x.done ? "done" : "undone")}`, `${mine ? "" : nameOf(d.members, x.member_id) + " · "}${day(x.due)}`,
      mine ? act("task", x.done ? "undone" : "done", x.id, `data-on="${x.done}"`) : act("del", "del", x.id, 'data-table="tasks"'))));
    const news = rows(d.announcements.sort((a, b) => b.created_at.localeCompare(a.created_at)).map(a => row(esc(a.title), esc(a.body || ""), mine ? "" : act("del", "del", a.id, 'data-table="announcements"'))));
    if (mine) return card(t("tasks"), tasks) + card(t("announcements"), news);
    return form("task", t("task"), select("member_id", "person", people(d), "") + input("title", "title", "text", "", "required") + input("due", "due", "date")) + card(t("tasks"), tasks) +
      form("announce", t("announce"), input("title", "title", "text", "", "required") + input("body", "body")) + card(t("announcements"), news);
  },

  async reports() {
    const d = await load("members", "attendance", "leaves");
    const r = ui.range === "daily" ? { from: ui.ref, to: ui.ref } : ui.range === "yearly" ? C.year(ui.ref, set.calendar) : C.month(ui.ref, set.calendar);
    const head = [t("person"), t("days"), t("duration"), t("overtime"), t("lateMin"), t("absent"), t("annual"), t("sick"), t("unpaid")];
    const body = staffOf(d).map(m => { const s = C.summary(m, r.from, r.to, d.attendance, d.leaves, set); return [esc(m.full_name), num(s.days), hm(s.minutes), hm(s.overtime), num(s.late), num(s.absent), num(s.annual), num(s.sick), num(s.unpaid)]; });
    ui.csv = [head, ...staffOf(d).map(m => { const s = C.summary(m, r.from, r.to, d.attendance, d.leaves, set); return [m.full_name, s.days, (s.minutes / 60).toFixed(2), (s.overtime / 60).toFixed(2), s.late, s.absent, s.annual, s.sick, s.unpaid]; })];
    return card("", `<div class="grid"><label>${t("range")}<select data-ui="range">${["daily", "monthly", "yearly"].map(k => `<option value="${k}" ${k === ui.range ? "selected" : ""}>${t(k)}</option>`).join("")}</select></label><label>${t("refDate")}<input type="date" data-ui="ref" value="${ui.ref}"></label>${act("csv", "excel")}${act("print", "print")}</div>`) +
      card(`${day(r.from)} — ${day(r.to)}`, table(head, body));
  },

  async settings() {
    const yn = [["true", t("yes")], ["false", t("no")]];
    const days = [0, 1, 2, 3, 4, 5, 6].map(i => [i, new Date(2023, 0, 1 + i).toLocaleDateString(loc(), { weekday: "long" })]);
    const n = k => input(k, k, "number", set[k], 'required min="0" step="any"');
    return form("settings", t("settings"),
      select("currency", "currency", [["toman", t("toman")], ["rial", t("rial")]], set.currency) + select("calendar", "calendar", [["jalali", t("jalali")], ["gregorian", t("gregorian")]], set.calendar) +
      input("tz", "tz", "text", set.tz, "required") + ["day_hours", "month_days", "overtime_rate", "late_grace", "insurance_pct", "tax_exempt", "tax_pct", "leave_days"].map(n).join("") +
      select("deduct_late", "deduct_late", yn, set.deduct_late) + select("deduct_absent", "deduct_absent", yn, set.deduct_absent) + select("weekly_off", "weekly_off", days, set.weekly_off) + input("holidays", "holidays", "text", set.holidays), "save");
  },

  async home() {
    const d = await load("attendance", "announcements");
    const open = d.attendance.find(a => !a.clock_out), b = open?.breaks?.[open.breaks.length - 1], onBreak = b && !b[1];
    const today = d.attendance.filter(a => a.work_date === C.iso(new Date()));
    const buttons = !open ? act("punch", "clockIn", "in", 'class="pri big"') : (onBreak ? act("punch", "breakEnd", "break_end", 'class="pri big"') : act("punch", "breakStart", "break_start", 'class="big"')) + act("punch", "clockOut", "out", 'class="pri big"');
    return card(open ? `${t("inSince")} ${time(open.clock_in)} ${onBreak ? badge(false, "onBreak") : ""}` : t("notIn"), buttons) +
      card(t("today"), attTable(today, null, false)) +
      card(t("announcements"), rows(d.announcements.sort((a, c) => c.created_at.localeCompare(a.created_at)).map(a => row(esc(a.title), esc(a.body || "")))));
  },

  async hours() {
    const d = await load("attendance", "leaves");
    const p = periodNow(), y = C.year(p.cur.from, set.calendar), today = C.iso(new Date());
    const sum = r => hm(C.summary(user, r.from, r.to, d.attendance, d.leaves, set).minutes);
    return stats([[t("daily"), sum({ from: today, to: today })], [t("monthly"), sum(p.cur)], [t("yearly"), sum(y)]]) +
      card("", periodPicker(p) + attTable(d.attendance.filter(a => a.work_date >= p.cur.from && a.work_date <= p.cur.to).sort((a, b) => b.clock_in.localeCompare(a.clock_in)), null, false));
  },

  async slips() {
    const d = await load("payslips");
    return card("", act("print", "print")) + rows(d.payslips.sort((a, b) => b.period.localeCompare(a.period)).map(s => slipCard(monthName({ from: s.from_date }), s.data)));
  },

  async profile() {
    return card(esc(user.full_name), `<p class="mut">${esc(user.email)} · ${esc(user.job_title || "—")} · ${esc(user.stores?.name || "M81")}</p>${user.role === "employee" ? `<p>${t("salary")}: <b>${money(user.base_salary)}</b><br>${t("hired")}: ${day(user.hired_on)}<br>${t("shiftStart")}: <bdi>${esc((user.shift_start || "").slice(0, 5))}</bdi> — ${t("shiftEnd")}: <bdi>${esc((user.shift_end || "").slice(0, 5))}</bdi></p>` : ""}`) +
      form("password", "", input("password", "newpass", "password", "", 'required minlength="6"'), "change");
  }
};
const customerFields = c => input("name", "customer", "text", c.name, "required") + input("phone", "phone", "tel", c.phone) + input("tags", "tags", "text", c.tags) + input("follow_up", "followUp", "date", c.follow_up) + input("note", "note", "text", c.note);

let drawing = 0;
async function render() {
  const run = ++drawing;
  if (!user) return shell(`<div class="login"><div class="card"><form data-form="login">${input("email", "email", "email", "", "required")}${input("password", "password", "password", "", "required")}<button class="pri">${t("login")}</button></form></div>${api?.demo ? `<p class="mut">${t("demo")}<br><bdi>admin@m81.demo · manager@m81.demo · staff@m81.demo</bdi></p>` : ""}</div>`);
  if (!TABS[user.role].includes(ui.tab)) ui.tab = TABS[user.role][0];
  set = user.role === "super" ? C.DEFAULTS : { ...C.DEFAULTS, ...(await api.list("settings"))[0] };
  const html = await screens[ui.tab]();
  if (run !== drawing) return; // a newer screen was requested meanwhile
  shell(html);
  filter();
}
function filter() { document.querySelectorAll(".row[data-text]").forEach(r => (r.style.display = r.dataset.text.includes(ui.q.trim().toLowerCase()) ? "" : "none")); }

async function guard(fn) {
  try { await fn(); await render(); }
  catch (e) { oops(e); if (/noaccess/.test(e.message)) { user = null; await render(); } }
}

// ---------- form submits ----------
const nul = v => (v === undefined || String(v).trim() === "" ? null : String(v).trim());
const tidy = d => Object.fromEntries(Object.entries(d).map(([k, v]) => [k, nul(v)]));
const person = d => ({ ...tidy(d), base_salary: Number(d.base_salary || 0) });
const save = (table, id, data) => (id ? api.update(table, id, data) : api.insert(table, { ...data, store_id: user.store_id }));

const submit = {
  async password(d) { await api.password(d.password); },
  async member(d) { const { password, ...m } = d; await api.addMember({ ...person(m), email: d.email, role: "employee", store_id: user.store_id }, password); },
  async "member-edit"(d, id) { await api.update("members", id, person(d)); },
  async expiry(d, id) { await api.update("stores", id, { expires_on: nul(d.expires_on) }); },
  async store(d) {
    if ((await api.list("members")).some(m => m.email === d.email)) throw new Error("duplicate key");
    const s = await api.insert("stores", { name: d.store_name.trim(), expires_on: nul(d.expires_on) });
    try { await api.addMember({ full_name: d.full_name.trim(), email: d.email, role: "manager", store_id: s.id }, d.password); }
    catch (err) { await api.remove("stores", s.id); throw err; }
  },
  async att(d, id) {
    const old = id && (await api.list("attendance")).find(a => a.id === id);
    // the inputs drop seconds: keep the original instant when the minute was not changed
    const at = (value, before) => (before && Math.floor(new Date(before) / 60000) === Math.floor(new Date(value) / 60000) ? new Date(before) : new Date(value));
    const start = at(d.clock_in, old?.clock_in), end = d.clock_out ? at(d.clock_out, old?.clock_out) : null;
    if (!d.member_id || (end && end <= start)) throw new Error("order");
    // breaks are kept only while they still fit inside the corrected times
    const breaks = (old?.breaks || []).filter(([s, e]) => new Date(s) >= start && (!end || (e && new Date(e) <= end)));
    await save("attendance", id, { member_id: d.member_id, work_date: C.iso(start), clock_in: start.toISOString(), clock_out: end && end.toISOString(), note: nul(d.note), breaks });
  },
  async leave(d) {
    if (d.to_date < d.from_date) throw new Error("order");
    await save("leaves", null, { ...tidy(d), member_id: d.member_id || user.id, status: user.role === "manager" ? "approved" : "pending" });
  },
  async adjust(d) { await save("adjustments", null, { ...tidy(d), amount: Number(d.amount), period: periodNow().cur.key }); },
  async customer(d) { await save("customers", null, tidy(d)); },
  async "customer-edit"(d, id) { await api.update("customers", id, tidy(d)); },
  async purchase(d, id) { await save("purchases", null, { ...tidy(d), amount: Number(d.amount), customer_id: id }); },
  async task(d) { await save("tasks", null, { ...tidy(d), done: false }); },
  async announce(d) { await save("announcements", null, tidy(d)); },
  async settings(d) {
    new Intl.DateTimeFormat("en", { timeZone: d.tz });
    const row = { ...d, store_id: user.store_id, deduct_late: d.deduct_late === "true", deduct_absent: d.deduct_absent === "true", holidays: d.holidays.trim() };
    ["day_hours", "month_days", "overtime_rate", "late_grace", "insurance_pct", "tax_exempt", "tax_pct", "leave_days", "weekly_off"].forEach(k => (row[k] = Number(row[k])));
    await api.saveSettings(row);
    ui.period = null;
  }
};

document.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f)), btn = f.querySelector("button"), kind = f.dataset.form, id = f.dataset.id;
  if (btn.disabled) return;
  btn.disabled = true;
  if (d.email) d.email = d.email.trim().toLowerCase();
  guard(async () => {
    if (kind === "login") { user = await api.login(d.email, d.password); reset(""); return; }
    user = await api.me();
    await submit[kind](d, id);
    ui.edit = null;
    toast(t("saved"));
  }).finally(() => (btn.disabled = false));
});

// ---------- buttons ----------
const actions = {
  lang() { keep("m81-lang", (lang = lang === "fa" ? "en" : "fa")); },
  theme() { keep("m81-theme", (theme = theme === "light" ? "dark" : "light")); },
  async logout() { await api.logout(); user = null; reset(""); },
  edit(id) { ui.edit = id; scrollTo(0, 0); },
  cancel() { ui.edit = null; },
  customer(id) { ui.customer = id; ui.q = ""; },
  back() { ui.customer = null; },
  print() { window.print(); },
  async toggle(id, x) { await api.update("members", id, { active: x.on !== "true" }); },
  async store(id, x) { await api.update("stores", id, { active: x.on !== "true" }); },
  async leave(id, x) { await api.update("leaves", id, { status: x.status }); },
  async task(id, x) { await api.taskDone(id, x.on !== "true"); },
  async punch(action) { await api.punch(action); toast(t("saved")); },
  async del(id, x) { if (!confirm(t("sure"))) return; await api.remove(x.table, id); if (x.table === "customers") ui.customer = null; if (ui.edit === id) ui.edit = null; },
  async unlock(id) { if (confirm(t("sure"))) await api.remove("payslips", id); },
  async finalize(id) {
    if (!confirm(t("sure"))) return;
    const d = await load("members", "attendance", "leaves", "adjustments"), p = periodNow().cur, m = d.members.find(x => x.id === id);
    await save("payslips", null, { member_id: id, period: p.key, from_date: p.from, to_date: p.to, data: C.payroll(m, p, d, set) });
  },
  csv() {
    // quote every cell and neutralise spreadsheet formulas
    const cell = v => { let s = String(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    const url = URL.createObjectURL(new Blob(["﻿" + ui.csv.map(r => r.map(cell).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `M81-report-${ui.ref}.csv` });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
};
document.addEventListener("click", e => {
  const b = e.target.closest("button[data-act],button[data-tab]");
  if (!b || b.disabled) return;
  b.disabled = true;
  guard(async () => {
    if (b.dataset.tab) { ui.tab = b.dataset.tab; ui.edit = ui.customer = null; ui.q = ""; return; }
    await actions[b.dataset.act](b.dataset.id, b.dataset);
  }).finally(() => (b.disabled = false));
});
document.addEventListener("input", e => { if (e.target.id === "search") { ui.q = e.target.value; filter(); } });
document.addEventListener("change", e => { const k = e.target.dataset.ui; if (k && e.target.value) { ui[k] = e.target.value; guard(async () => {}); } });

guard(async () => { api = M81.make(); user = await api.me(); });
