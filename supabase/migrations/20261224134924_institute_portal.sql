begin;
create schema bg_rpc;
revoke all on schema bg_rpc from public;
grant usage on schema bg_rpc to anon,authenticated;
create schema bg_school;
revoke all on schema bg_school from public, anon, authenticated;
create table bg_school.staff(id uuid primary key references auth.users(id) on delete cascade);
create table bg_school.students(
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text not null check(length(trim(full_name)) between 2 and 80),
 connection text not null check(length(trim(connection)) between 2 and 60),
 status text not null default 'pending' check(status in ('pending','approved','declined','suspended')),
 completed int not null default 0 check(completed between 0 and 10),
 responses jsonb not null default '{}',
 best int check(best between 0 and 12),
 submitted boolean not null default false,
 feedback text not null default '',
 changed timestamptz not null default now());
create table bg_school.credentials(
 student uuid primary key references bg_school.students(id) on delete cascade,
 code uuid unique not null default gen_random_uuid(),
 issued date not null default current_date, revoked boolean not null default false);
create table bg_school.audit(
 actor uuid, subject uuid, operation text not null, happened timestamptz default now());
alter table bg_school.students enable row level security;
alter table bg_school.staff enable row level security;
alter table bg_school.credentials enable row level security;
alter table bg_school.audit enable row level security;
revoke all on all tables in schema bg_school from public,anon,authenticated;

create function bg_rpc.bg_portal(op text, payload jsonb default '{}') returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 uid uuid := auth.uid();
 admin boolean;
 target uuid;
 s bg_school.students%rowtype;
 m int;
 points int;
 note text := trim(coalesce(payload->>'text',''));
 result jsonb;
begin
 if uid is null or not exists(select 1 from auth.users u where u.id=uid and u.email_confirmed_at is not null and not coalesce(u.is_anonymous,false)) then
   raise exception 'Verified email required';
 end if;
 admin := exists(select from bg_school.staff where id=uid);
 if op='queue' then
   if not admin then raise exception 'Staff only'; end if;
   select coalesce(jsonb_agg(jsonb_build_object('id',a.id,'name',a.full_name,'email',u.email,'connection',a.connection,'status',a.status,'completed',a.completed,'best',a.best,'submitted',a.submitted,'code',c.code,'revoked',c.revoked) order by a.changed desc),'[]') into result
   from bg_school.students a join auth.users u on u.id=a.id left join bg_school.credentials c on c.student=a.id;
   return result;
 end if;
 if op='apply' then
   if payload->>'connection' not in ('Bomi','Bong','Gbarpolu','Grand Bassa','Grand Cape Mount','Grand Gedeh','Grand Kru','Lofa','Margibi','Maryland','Montserrado','Nimba','River Cess','River Gee','Sinoe','Liberian diaspora') then raise exception 'Select a county or diaspora'; end if;
   if (payload->>'liberian') is distinct from 'true' then raise exception 'Eligibility declaration required'; end if;
   insert into bg_school.students(id,full_name,connection) values(uid,trim(payload->>'name'),trim(payload->>'connection'));
 end if;
 target:=uid;
 if op in ('approve','decline','suspend','review','return','issue','revoke') then
   if not admin then raise exception 'Staff only'; end if;
   target:=(payload->>'id')::uuid;
   if target is null or target=uid then raise exception 'Independent reviewer required'; end if;
 end if;
 select * into s from bg_school.students where id=target for update;
 if op in ('me','apply') then
   return jsonb_build_object('admin',admin,'student',case when s.id is null then null else to_jsonb(s) end,
   'credential',(select jsonb_build_object('code',code,'issued',issued,'revoked',revoked) from bg_school.credentials where student=uid));
 end if;
 if s.id is null then raise exception 'Application required'; end if;
 if target<>uid then
   if op='review' then return to_jsonb(s)||jsonb_build_object('revision',s.changed::text); end if;
   if op='approve' and s.status in ('pending','declined','suspended') then
     update bg_school.students set status='approved',changed=now() where id=target;
   elsif op='decline' and s.status='pending' then
     update bg_school.students set status='declined',changed=now() where id=target;
   elsif op='suspend' and s.status='approved' then
     update bg_school.students set status='suspended',changed=now() where id=target;
   elsif op='return' and s.status='approved' and s.submitted and s.completed=9 and length(note) between 1 and 1000 then
     update bg_school.students set submitted=false,feedback=note,changed=now() where id=target;
   elsif op='issue' and s.status='approved' and s.submitted and s.completed=9 and s.best>=9 and payload->>'revision'=s.changed::text then
     insert into bg_school.credentials(student) values(target);
     update bg_school.students set completed=10,feedback='',changed=now() where id=target;
   elsif op='revoke' then
     update bg_school.credentials set revoked=true where student=target and not revoked;
     if not found then raise exception 'No active certificate'; end if;
   else raise exception 'Refresh the dashboard and check eligibility'; end if;
   insert into bg_school.audit values(uid,target,op,now());
   return jsonb_build_object('ok',true);
 end if;
 if s.status<>'approved' or s.submitted or s.completed>=10 then raise exception 'Enrolment or review pending'; end if;
 m:=(payload->>'module')::int;
 if m is distinct from s.completed+1 then raise exception 'Refresh to open the next module'; end if;
 if op in ('draft','advance','submit') then
   if length(note)>4000 then raise exception 'Maximum 4000 characters'; end if;
   if op='advance' and (m>=10 or length(note)<20) then raise exception 'Write a module response first'; end if;
   if op='submit' and (m<>10 or length(note)<100 or coalesce(s.best,0)<9) then raise exception 'Complete the report and pass the exam first'; end if;
   update bg_school.students set responses=jsonb_set(responses,array[m::text],to_jsonb(note)),completed=completed+case when op='advance' then 1 else 0 end,submitted=(op='submit'),changed=now() where id=uid;
 elsif op='exam' and m=10 then
   if jsonb_typeof(payload->'answers') is distinct from 'array' or jsonb_array_length(payload->'answers')<>12 then raise exception 'Answer all questions'; end if;
   select count(*) into points from jsonb_array_elements_text(payload->'answers') with ordinality as a(answer,n)
   where answer=(array['1','0','2','1','0','2','1','0','2','1','0','2'])[n::int];
   update bg_school.students set best=greatest(best,points),changed=now() where id=uid;
   return jsonb_build_object('points',points);
 else raise exception 'Unknown operation'; end if;
 return jsonb_build_object('ok',true);
end $$;
revoke all on function bg_rpc.bg_portal(text,jsonb) from public,anon;
grant execute on function bg_rpc.bg_portal(text,jsonb) to authenticated;
create function bg_rpc.bg_verify(token uuid) returns jsonb language sql stable security definer set search_path='' as $$
 select coalesce((select jsonb_build_object('status',case when c.revoked then 'revoked' else 'valid' end,'issued',c.issued,
 'holder',case when c.revoked then null else left(s.full_name,1)||'… '||left(split_part(s.full_name,' ',-1),1)||'.' end)
 from bg_school.credentials c join bg_school.students s on s.id=c.student where c.code=token),'{"status":"unknown"}'::jsonb)
$$;
revoke all on function bg_rpc.bg_verify(uuid) from public;
grant execute on function bg_rpc.bg_verify(uuid) to anon,authenticated;
create function public.bg_portal(op text,payload jsonb default '{}') returns jsonb
language sql security invoker set search_path='' as $fn$
 select bg_rpc.bg_portal(op,payload)
$fn$;
create function public.bg_verify(token uuid) returns jsonb
language sql stable security invoker set search_path='' as $fn$
 select bg_rpc.bg_verify(token)
$fn$;
revoke all on function public.bg_portal(text,jsonb) from public,anon;
grant execute on function public.bg_portal(text,jsonb) to authenticated;
revoke all on function public.bg_verify(uuid) from public;
grant execute on function public.bg_verify(uuid) to anon,authenticated;
commit;
