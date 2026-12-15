// Two interchangeable back ends: Supabase (real) and browser storage (demo).
(function () {
  const cfg = window.M81_CONFIG || {};
  const fail = code => { throw new Error(code); };
  const ok = ({ data, error }) => { if (error) throw new Error(error.message); return data; };

  function supa() {
    if (!window.supabase) fail("offline");
    const sb = supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey);
    async function me() {
      const { data } = await sb.auth.getSession();
      if (!data.session) return null;
      const m = ok(await sb.from("members").select("*, stores(*)").eq("user_id", data.session.user.id).maybeSingle());
      const role = ok(await sb.rpc("my_role"));
      if (!m || !role) { await sb.auth.signOut(); fail("noaccess"); }
      return m;
    }
    return {
      demo: false, me,
      async login(email, password) { ok(await sb.auth.signInWithPassword({ email, password })); return me(); },
      async logout() { await sb.auth.signOut(); },
      async password(p) { ok(await sb.auth.updateUser({ password: p })); },
      // reads in pages of 1000 so long yearly reports are complete
      async list(table) {
        const all = [], key = table === "settings" ? "store_id" : "id";
        for (let from = 0; ; from += 1000) {
          const rows = ok(await sb.from(table).select("*").order(key).range(from, from + 999));
          all.push(...rows);
          if (rows.length < 1000) return all;
        }
      },
      async insert(table, row) { return ok(await sb.from(table).insert(row).select().single()); },
      async update(table, id, row) { ok(await sb.from(table).update(row).eq("id", id).select().single()); },
      async remove(table, id) { ok(await sb.from(table).delete().eq("id", id).select().single()); },
      async saveSettings(row) { ok(await sb.from("settings").upsert(row)); },
      async punch(action) { ok(await sb.rpc("punch", { action })); },
      async taskDone(task, value) { ok(await sb.rpc("task_done", { task, value })); },
      async addMember(m, password) {
        const row = ok(await sb.from("members").insert(m).select().single());
        // separate client so the manager stays signed in
        const other = supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey,
          { auth: { persistSession: false, autoRefreshToken: false, storageKey: "m81-signup" } });
        const { error } = await other.auth.signUp({ email: m.email, password });
        if (error) {
          // remove the unused row so the same email can be tried again
          await sb.from("members").delete().eq("id", row.id);
          fail(error.message);
        }
      }
    };
  }

  function demo() {
    const KEY = "m81-demo2";
    let mem = null, session = null;
    const uid = () => Math.random().toString(36).slice(2, 10);
    const iso = d => d.toLocaleDateString("en-CA");
    function seed() {
      const d = {
        stores: [{ id: "s1", name: "فروشگاه نمونه", active: true, expires_on: null }],
        members: [
          { id: "a", email: "admin@m81.demo", password: "123456", full_name: "M81 Admin", role: "super", store_id: null, active: true, base_salary: 0 },
          { id: "m", email: "manager@m81.demo", password: "123456", full_name: "مدیر نمونه", role: "manager", store_id: "s1", active: true, base_salary: 0, job_title: "مدیر" },
          { id: "e", email: "staff@m81.demo", password: "123456", full_name: "کارمند نمونه", role: "employee", store_id: "s1", active: true, base_salary: 150000000, job_title: "فروشنده", hired_on: null, shift_start: "09:00", shift_end: "17:00" }
        ],
        settings: [], attendance: [], leaves: [], adjustments: [], payslips: [], purchases: [], tasks: [], audit: [],
        customers: [{ id: "c1", store_id: "s1", name: "مشتری نمونه", phone: "09120000000", tags: "VIP", follow_up: iso(new Date()) }],
        announcements: [{ id: "n1", store_id: "s1", title: "به M81 خوش آمدید", body: "این یک اعلان نمونه است.", created_at: new Date().toISOString() }]
      };
      for (let i = 1; i <= 10; i++) {
        const day = new Date(); day.setDate(day.getDate() - i);
        if (day.getDay() === 5) continue;
        const at = (h, m) => new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m).toISOString();
        d.attendance.push({ id: uid(), store_id: "s1", member_id: "e", work_date: iso(day), clock_in: at(9, i % 3 ? 0 : 20), clock_out: at(17, 30), breaks: [] });
      }
      return d;
    }
    const db = () => { if (!mem) { try { mem = JSON.parse(localStorage.getItem(KEY)); session = localStorage.getItem(KEY + "-u"); } catch (e) {} mem = mem || seed(); } return mem; };
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); session ? localStorage.setItem(KEY + "-u", session) : localStorage.removeItem(KEY + "-u"); } catch (e) {} };
    const expired = s => !s || !s.active || (s.expires_on && s.expires_on < iso(new Date()));
    function current() {
      const d = db(), m = d.members.find(x => x.id === session);
      if (!m) return null;
      const s = d.stores.find(x => x.id === m.store_id);
      if (!m.active || (m.role !== "super" && expired(s))) { session = null; save(); fail("noaccess"); }
      return { ...m, stores: s };
    }
    function locked(table, r) {
      return db().payslips.some(p => p.member_id === r.member_id && (
        table === "attendance" ? r.work_date >= p.from_date && r.work_date <= p.to_date :
        table === "leaves" ? r.status === "approved" && r.from_date <= p.to_date && r.to_date >= p.from_date :
        table === "adjustments" && p.period === r.period));
    }
    function check(table, row) {
      if (locked(table, row)) fail("locked");
      if (table === "leaves" && ["pending", "approved"].includes(row.status) && db().leaves.some(l => l.id !== row.id && l.member_id === row.member_id && ["pending", "approved"].includes(l.status) && l.from_date <= row.to_date && l.to_date >= row.from_date)) fail("leave_overlap");
      if (table === "attendance" && !row.clock_out && db().attendance.some(a => a.id !== row.id && a.member_id === row.member_id && !a.clock_out)) fail("already_in");
    }
    const log = (action, old, row) => { const u = current(); if (u.role === "manager") db().audit.push({ id: uid(), store_id: u.store_id, actor: u.id, action, old, new: row, at: new Date().toISOString() }); };
    return {
      demo: true,
      async me() { db(); return current(); },
      async login(email, password) {
        const m = db().members.find(x => x.email === email && x.password === password);
        if (!m) fail("Invalid login credentials");
        session = m.id; save(); return current();
      },
      async logout() { session = null; save(); },
      async password(p) { db().members.find(x => x.id === session).password = p; save(); },
      async list(table) {
        const u = current(); let rows = db()[table];
        if (u.role !== "super") rows = rows.filter(r => table === "stores" ? r.id === u.store_id : r.store_id === u.store_id);
        if (u.role === "employee") rows = rows.filter(r => table === "members" ? r.id === u.id : ["attendance", "leaves", "payslips", "tasks"].includes(table) ? r.member_id === u.id : ["stores", "settings", "announcements"].includes(table));
        return JSON.parse(JSON.stringify(rows));
      },
      async insert(table, row) {
        const r = { id: uid(), ...(table === "stores" || table === "members" ? { active: true } : {}), ...(table === "announcements" ? { created_at: new Date().toISOString() } : {}), ...row };
        check(table, r); db()[table].push(r); if (table === "attendance") log("insert", null, r); save(); return r;
      },
      async update(table, id, row) {
        const r = db()[table].find(x => x.id === id), next = { ...r, ...row };
        if (locked(table, r)) fail("locked");
        check(table, next); if (table === "attendance") log("update", { ...r }, next); Object.assign(r, next); save();
      },
      async remove(table, id) {
        const r = db()[table].find(x => x.id === id);
        if (locked(table, r)) fail("locked");
        if (table === "attendance") log("delete", r, null);
        db()[table] = db()[table].filter(x => x.id !== id);
        if (table === "customers") db().purchases = db().purchases.filter(p => p.customer_id !== id);
        save();
      },
      async saveSettings(row) { const d = db(); d.settings = d.settings.filter(s => s.store_id !== row.store_id).concat(row); save(); },
      async punch(action) {
        const u = current(), now = new Date(), t = now.toISOString();
        let r = db().attendance.find(a => a.member_id === u.id && !a.clock_out);
        if (action === "in") {
          if (r) fail("already_in");
          r = { id: uid(), store_id: u.store_id, member_id: u.id, work_date: iso(now), clock_in: t, clock_out: null, breaks: [] };
          check("attendance", r); db().attendance.push(r); save(); return;
        }
        if (!r) fail("not_in");
        const b = r.breaks[r.breaks.length - 1], on = b && !b[1];
        if (action === "break_start" && !on) r.breaks.push([t, null]);
        else if (action === "break_end" && on) b[1] = t;
        else if (action === "out") { if (on) b[1] = t; r.clock_out = t; }
        save();
      },
      async taskDone(id, value) { db().tasks.find(x => x.id === id).done = value; save(); },
      async addMember(m, password) {
        if (db().members.some(x => x.email === m.email)) fail("duplicate key");
        db().members.push({ id: uid(), active: true, password, ...m }); save();
      }
    };
  }

  window.M81 = { make: () => (cfg.supabaseUrl && cfg.supabaseKey ? supa() : demo()) };
})();
