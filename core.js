// Pure helpers: calendar, hours and payroll. No DOM here.
(function () {
  const DEFAULTS = { currency: "toman", calendar: "jalali", tz: "Asia/Tehran", day_hours: 7.33, month_days: 30, overtime_rate: 1.4, late_grace: 10, deduct_late: true, deduct_absent: true, insurance_pct: 7, tax_exempt: 0, tax_pct: 0, leave_days: 26, weekly_off: 5, holidays: "" };
  const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const date = s => new Date(s + "T12:00:00");
  const add = (s, n) => { const d = date(s); d.setDate(d.getDate() + n); return iso(d); };
  const jf = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", { year: "numeric", month: "numeric", day: "numeric" });
  function parts(s, cal) {
    if (cal !== "jalali") { const [y, m, d] = s.split("-").map(Number); return { y, m, d }; }
    const p = Object.fromEntries(jf.formatToParts(date(s)).map(x => [x.type, parseInt(x.value, 10)]));
    return { y: p.year, m: p.month, d: p.day };
  }
  const key = (s, cal) => { const p = parts(s, cal); return p.y + "-" + String(p.m).padStart(2, "0"); };
  // first and last day of the month that contains s
  function month(s, cal) {
    const k = key(s, cal);
    let from = s, to = s;
    while (key(add(from, -1), cal) === k) from = add(from, -1);
    while (key(add(to, 1), cal) === k) to = add(to, 1);
    return { key: k, from, to };
  }
  function months(cal, count) {
    const out = []; let s = iso(new Date());
    for (let i = 0; i < count; i++) { const m = month(s, cal); out.push(m); s = add(m.from, -1); }
    return out;
  }
  function year(s, cal) {
    let m = month(s, cal); const y = parts(s, cal).y; let from = m.from, to = m.to;
    while (parts(add(from, -1), cal).y === y) from = month(add(from, -1), cal).from;
    while (parts(add(to, 1), cal).y === y) to = month(add(to, 1), cal).to;
    return { key: String(y), from, to };
  }
  function minutes(r) {
    if (!r.clock_out) return 0;
    const brk = (r.breaks || []).reduce((a, [s, e]) => a + (e ? new Date(e) - new Date(s) : 0), 0);
    return Math.max(0, Math.round((new Date(r.clock_out) - new Date(r.clock_in) - brk) / 60000));
  }
  const isOff = (s, set) => date(s).getDay() === Number(set.weekly_off) || String(set.holidays || "").split(/[\s,،]+/).includes(s);
  const leaveOn = (leaves, id, s) => leaves.find(l => l.member_id === id && l.status === "approved" && l.from_date <= s && l.to_date >= s);
  function lateMinutes(member, rec, set) {
    const [h, m] = String(member.shift_start || "09:00").split(":").map(Number);
    const start = date(rec.work_date); start.setHours(h, m, 0, 0);
    const late = Math.floor((new Date(rec.clock_in) - start) / 60000);
    return late > Number(set.late_grace) ? late : 0;
  }
  // attendance totals of one employee between two dates
  function summary(member, from, to, attendance, leaves, set) {
    const today = iso(new Date()), r = { days: 0, minutes: 0, overtime: 0, late: 0, absent: 0, annual: 0, sick: 0, unpaid: 0, open: 0 };
    const mine = attendance.filter(a => a.member_id === member.id && a.work_date >= from && a.work_date <= to);
    const byDay = {};
    mine.forEach(a => (byDay[a.work_date] = byDay[a.work_date] || []).push(a));
    for (let s = from; s <= to; s = add(s, 1)) {
      const recs = byDay[s], off = isOff(s, set), leave = !off && leaveOn(leaves, member.id, s);
      if (leave) r[leave.kind]++;
      if (recs) {
        const total = recs.reduce((a, x) => a + minutes(x), 0);
        r.open += recs.filter(x => !x.clock_out).length;
        r.days++; r.minutes += total;
        r.overtime += off ? total : Math.max(0, total - Math.round(set.day_hours * 60));
        if (!off && !leave) r.late += lateMinutes(member, recs.reduce((a, b) => (a.clock_in < b.clock_in ? a : b)), set);
      } else if (!off && !leave && s < today && member.hired_on && s >= member.hired_on) r.absent++;
    }
    return r;
  }
  function payroll(member, period, data, set) {
    const s = summary(member, period.from, period.to, data.attendance, data.leaves, set);
    const sum = kind => data.adjustments.filter(a => a.member_id === member.id && a.period === period.key && a.kind === kind).reduce((a, x) => a + Number(x.amount), 0);
    const base = Number(member.base_salary || 0), daily = base / set.month_days, hourly = daily / set.day_hours;
    // days before hiring are not paid
    let before = 0;
    if (member.hired_on && member.hired_on > period.from) for (let d = period.from; d < member.hired_on && d <= period.to; d = add(d, 1)) before++;
    let length = 0; for (let d = period.from; d <= period.to; d = add(d, 1)) length++;
    const earned = before ? base * (length - before) / length : base;
    const overtime = hourly * set.overtime_rate * s.overtime / 60;
    const bonus = sum("bonus");
    const late = set.deduct_late ? hourly * s.late / 60 : 0;
    const absence = daily * (s.unpaid + (set.deduct_absent ? s.absent : 0));
    const gross = Math.max(0, earned + overtime + bonus - late - absence);
    const insurance = gross * set.insurance_pct / 100;
    const tax = Math.max(0, gross - set.tax_exempt) * set.tax_pct / 100;
    const deduction = sum("deduction"), advance = sum("advance");
    const net = gross - insurance - tax - deduction - advance;
    const money = Object.fromEntries(Object.entries({ base: earned, overtime, bonus, late, absence, gross, insurance, tax, deduction, advance, net }).map(([k, v]) => [k, Math.round(v)]));
    return { ...money, stats: s };
  }
  window.Core = { DEFAULTS, iso, date, add, parts, key, month, months, year, minutes, isOff, leaveOn, lateMinutes, summary, payroll };
})();
