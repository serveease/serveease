-- First create the intended user under Authentication > Users in Supabase.
-- Replace the example email below with that user's actual email, then run.
-- This grants access only to the celebrations project, not the ERP.
insert into public.se_celebration_admins(user_id)
select id from auth.users where lower(email)=lower('YOUR_ADMIN_EMAIL@example.com')
on conflict(user_id) do nothing;
select a.user_id,u.email from public.se_celebration_admins a join auth.users u on u.id=a.user_id;
