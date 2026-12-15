-- اول در Supabase > Authentication > Users یک کاربر بساز، بعد ایمیلش را اینجا بگذار و اجرا کن
insert into public.members (email, user_id, full_name, role)
select lower(email), id, 'M81 Admin', 'super'
from auth.users where lower(email) = lower('YOUR-EMAIL@example.com');
