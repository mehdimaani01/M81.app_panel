-- M81 · full schema. Run once, on a NEW project, in Supabase > SQL Editor.
create table public.stores (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  active boolean not null default true,
  expires_on date,
  created_at timestamptz not null default now()
);

create table public.members (
  id uuid primary key default gen_random_uuid(),
  store_id uuid references public.stores(id) on delete cascade,
  user_id uuid unique references auth.users(id) on delete set null,
  email text not null unique check (email = lower(email)),
  full_name text not null check (length(trim(full_name)) > 0),
  phone text,
  job_title text,
  base_salary numeric(14,0) not null default 0 check (base_salary >= 0),
  hired_on date,
  contract text,
  shift_start time not null default '09:00',
  shift_end time not null default '17:00',
  unique (id, store_id),
  role text not null default 'employee' check (role in ('super','manager','employee')),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  check (role = 'super' or store_id is not null)
);

-- current user's role / store (null when disabled or subscription expired)
create function public.my_role() returns text
language sql stable security definer set search_path = '' as $$
  select m.role from public.members m
  left join public.stores s on s.id = m.store_id
  where m.user_id = auth.uid() and m.active
    and (m.role = 'super' or (s.active and (s.expires_on is null or s.expires_on >= current_date)))
$$;

create function public.my_store() returns uuid
language sql stable security definer set search_path = '' as $$
  select m.store_id from public.members m
  where m.user_id = auth.uid() and public.my_role() is not null
$$;

alter table public.stores enable row level security;
alter table public.members enable row level security;

create policy stores_read on public.stores for select to authenticated
  using (public.my_role() = 'super' or id = public.my_store());
create policy stores_super on public.stores for all to authenticated
  using (public.my_role() = 'super') with check (public.my_role() = 'super');

create policy members_read on public.members for select to authenticated
  using (user_id = auth.uid() or public.my_role() = 'super'
         or (public.my_role() = 'manager' and store_id = public.my_store()));
create policy members_super on public.members for all to authenticated
  using (public.my_role() = 'super') with check (public.my_role() = 'super');
create policy members_mgr_insert on public.members for insert to authenticated
  with check (public.my_role() = 'manager' and store_id = public.my_store()
              and role = 'employee' and user_id is null);
create policy members_mgr_update on public.members for update to authenticated
  using (public.my_role() = 'manager' and store_id = public.my_store() and role = 'employee')
  with check (public.my_role() = 'manager' and store_id = public.my_store() and role = 'employee');

create policy members_mgr_delete on public.members for delete to authenticated
  using (public.my_role() = 'manager' and store_id = public.my_store() and role = 'employee' and user_id is null);

-- managers cannot change who an account is linked to
create function public.guard_member() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is not null and coalesce(public.my_role(),'') <> 'super'
     and (new.user_id is distinct from old.user_id or new.email <> old.email) then
    raise exception 'not allowed';
  end if;
  return new;
end $$;
create trigger guard_member before update on public.members
  for each row execute function public.guard_member();

-- link a new login to the member row created for that email
create function public.link_member() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  update public.members set user_id = new.id
  where email = lower(new.email) and user_id is null;
  return new;
end $$;
create trigger link_member after insert on auth.users
  for each row execute function public.link_member();

grant select, insert, update, delete on public.stores, public.members to authenticated;

-- ---------- business tables ----------
create table public.settings (
  store_id uuid primary key references public.stores(id) on delete cascade,
  currency text not null default 'toman' check (currency in ('toman','rial')),
  calendar text not null default 'jalali' check (calendar in ('jalali','gregorian')),
  tz text not null default 'Asia/Tehran',
  day_hours numeric not null default 7.33 check (day_hours > 0 and day_hours <= 24),
  month_days numeric not null default 30 check (month_days > 0),
  overtime_rate numeric not null default 1.4 check (overtime_rate >= 0),
  late_grace int not null default 10 check (late_grace >= 0),
  deduct_late boolean not null default true,
  deduct_absent boolean not null default true,
  insurance_pct numeric not null default 7 check (insurance_pct between 0 and 100),
  tax_exempt numeric not null default 0 check (tax_exempt >= 0),
  tax_pct numeric not null default 0 check (tax_pct between 0 and 100),
  leave_days numeric not null default 26 check (leave_days >= 0),
  weekly_off int not null default 5 check (weekly_off between 0 and 6),
  holidays text not null default ''
);
create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null, member_id uuid not null,
  work_date date not null,
  clock_in timestamptz not null,
  clock_out timestamptz check (clock_out is null or clock_out > clock_in),
  breaks jsonb not null default '[]',
  note text,
  foreign key (member_id, store_id) references public.members(id, store_id) on delete cascade
);
create unique index one_open_shift on public.attendance(member_id) where clock_out is null;
create table public.leaves (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null, member_id uuid not null,
  kind text not null check (kind in ('annual','sick','unpaid')),
  from_date date not null, to_date date not null check (to_date >= from_date and to_date - from_date < 366),
  reason text,
  status text not null default 'pending' check (status in ('pending','approved','rejected','cancelled')),
  foreign key (member_id, store_id) references public.members(id, store_id) on delete cascade
);
create table public.adjustments (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null, member_id uuid not null,
  period text not null,
  kind text not null check (kind in ('bonus','deduction','advance')),
  amount numeric(14,0) not null check (amount > 0),
  note text,
  foreign key (member_id, store_id) references public.members(id, store_id) on delete cascade
);
create table public.payslips (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null, member_id uuid not null,
  period text not null, from_date date not null, to_date date not null,
  data jsonb not null,
  unique (member_id, period),
  foreign key (member_id, store_id) references public.members(id, store_id) on delete cascade
);
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  name text not null check (length(trim(name)) > 0),
  phone text, tags text, note text, follow_up date,
  unique (id, store_id)
);
create table public.purchases (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null, customer_id uuid not null,
  date date not null, amount numeric(14,0) not null check (amount >= 0), note text,
  foreign key (customer_id, store_id) references public.customers(id, store_id) on delete cascade
);
create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null, member_id uuid not null,
  title text not null, due date, done boolean not null default false,
  foreign key (member_id, store_id) references public.members(id, store_id) on delete cascade
);
create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  title text not null, body text, created_at timestamptz not null default now()
);
create table public.audit (
  id bigint generated always as identity primary key,
  store_id uuid not null references public.stores(id) on delete cascade,
  actor uuid, action text not null, old jsonb, new jsonb,
  at timestamptz not null default now()
);

create function public.my_member() returns uuid
language sql stable security definer set search_path = '' as $$
  select m.id from public.members m where m.user_id = auth.uid() and public.my_role() is not null
$$;

-- managers: full access inside their own store; audit is read-only
do $$
declare t text;
begin
  foreach t in array array['settings','attendance','leaves','adjustments','payslips','customers','purchases','tasks','announcements','audit'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('create policy %I on public.%I for %s to authenticated using (public.my_role() = ''manager'' and store_id = public.my_store())',
      t || '_mgr', t, case when t = 'audit' then 'select' else 'all' end);
  end loop;
  foreach t in array array['attendance','leaves','payslips','tasks'] loop
    execute format('create policy %I on public.%I for select to authenticated using (member_id = public.my_member())', t || '_own', t);
  end loop;
  foreach t in array array['settings','announcements'] loop
    execute format('create policy %I on public.%I for select to authenticated using (store_id = public.my_store())', t || '_store', t);
  end loop;
end $$;
create policy leaves_request on public.leaves for insert to authenticated
  with check (member_id = public.my_member() and store_id = public.my_store() and status = 'pending');
create policy leaves_cancel on public.leaves for update to authenticated
  using (member_id = public.my_member() and status = 'pending')
  with check (member_id = public.my_member() and status = 'cancelled');

-- no overlapping leave
create function public.check_leave() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext(new.member_id::text));
  if new.status in ('pending','approved') and exists (select 1 from public.leaves l
      where l.member_id = new.member_id and l.id <> new.id and l.status in ('pending','approved')
        and l.from_date <= new.to_date and l.to_date >= new.from_date) then
    raise exception 'leave_overlap';
  end if;
  return new;
end $$;
create trigger check_leave before insert or update on public.leaves for each row execute function public.check_leave();

-- finalized payroll locks the period
create function public.check_lock() returns trigger
language plpgsql security definer set search_path = '' as $$
declare r jsonb; hit boolean := false;
begin
  foreach r in array array[case when tg_op <> 'INSERT' then to_jsonb(old) end, case when tg_op <> 'DELETE' then to_jsonb(new) end] loop
    continue when r is null;
    select hit or exists (select 1 from public.payslips p where p.member_id = (r->>'member_id')::uuid and case tg_table_name
      when 'attendance' then (r->>'work_date')::date between p.from_date and p.to_date
      when 'leaves' then r->>'status' = 'approved' and (r->>'from_date')::date <= p.to_date and (r->>'to_date')::date >= p.from_date
      else p.period = r->>'period' end) into hit;
  end loop;
  -- allow cascades when a member or store is being removed
  if hit and pg_trigger_depth() = 1 then raise exception 'locked'; end if;
  return case when tg_op = 'DELETE' then old else new end;
end $$;
create trigger lock_att before insert or update or delete on public.attendance for each row execute function public.check_lock();
create trigger lock_leave before insert or update or delete on public.leaves for each row execute function public.check_lock();
create trigger lock_adj before insert or update or delete on public.adjustments for each row execute function public.check_lock();

-- audit log of manual attendance changes
create function public.log_attendance() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if public.my_role() = 'manager' then
    insert into public.audit(store_id, actor, action, old, new) values (
      coalesce(new.store_id, old.store_id), public.my_member(), lower(tg_op),
      case when tg_op <> 'INSERT' then to_jsonb(old) end, case when tg_op <> 'DELETE' then to_jsonb(new) end);
  end if;
  return null;
end $$;
create trigger log_att after insert or update or delete on public.attendance for each row execute function public.log_attendance();

-- employee clock in / out / break, always with server time
create function public.punch(action text) returns void
language plpgsql security definer set search_path = '' as $$
declare me uuid := public.my_member(); st uuid := public.my_store(); r public.attendance; n int; onbreak boolean;
begin
  if me is null or public.my_role() <> 'employee' then raise exception 'not allowed'; end if;
  perform pg_advisory_xact_lock(hashtext(me::text));
  select * into r from public.attendance where member_id = me and clock_out is null;
  if action = 'in' then
    if r.id is not null then raise exception 'already_in'; end if;
    insert into public.attendance(store_id, member_id, work_date, clock_in)
    values (st, me, (now() at time zone coalesce((select tz from public.settings where store_id = st), 'Asia/Tehran'))::date, now());
    return;
  end if;
  if r.id is null then raise exception 'not_in'; end if;
  n := jsonb_array_length(r.breaks);
  onbreak := n > 0 and (r.breaks->(n-1)->>1) is null;
  if action = 'break_start' and not onbreak then
    r.breaks := r.breaks || jsonb_build_array(jsonb_build_array(now(), null));
  elsif action = 'break_end' and onbreak then
    r.breaks := jsonb_set(r.breaks, array[(n-1)::text, '1'], to_jsonb(now()));
  elsif action = 'out' then
    if onbreak then r.breaks := jsonb_set(r.breaks, array[(n-1)::text, '1'], to_jsonb(now())); end if;
    r.clock_out := now();
  else raise exception 'bad_action';
  end if;
  update public.attendance set breaks = r.breaks, clock_out = r.clock_out where id = r.id;
end $$;

create function public.task_done(task uuid, value boolean) returns void
language sql security definer set search_path = '' as $$
  update public.tasks set done = value where id = task and member_id = public.my_member()
$$;
