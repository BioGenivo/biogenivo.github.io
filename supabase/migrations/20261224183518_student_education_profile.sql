alter table bg_school.students add column university varchar(120), add column background varchar(100), add column stage varchar(50), add column experience varchar(50);
create or replace function bg_rpc.bg_portal(op text, payload jsonb default '{}') returns jsonb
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
   select coalesce(jsonb_agg(jsonb_build_object('id',a.id,'name',a.full_name,'email',u.email,'connection',a.connection,'university',a.university,'background',a.background,'stage',a.stage,'experience',a.experience,'status',a.status,'completed',a.completed,'best',a.best,'submitted',a.submitted,'code',c.code,'revoked',c.revoked) order by a.changed desc),'[]') into result
   from bg_school.students a join auth.users u on u.id=a.id left join bg_school.credentials c on c.student=a.id;
   return result;
 end if;
 if op in ('apply','profile') then
   if admin then raise exception 'Use a separate student account'; end if;
   if length(trim(coalesce(payload->>'university','')))>120 or length(trim(coalesce(payload->>'background',''))) not between 2 and 100
     or coalesce(payload->>'stage','') not in ('Secondary school','Undergraduate','Postgraduate','Graduate','Working professional','Independent learner','Other')
     or coalesce(payload->>'experience','') not in ('New to bioinformatics','Some coursework','Practical experience','Advanced') then
     raise exception 'Check your education and experience details';
   end if;
   if op='profile' then
     update bg_school.students set university=nullif(trim(payload->>'university'),''),background=trim(payload->>'background'),stage=payload->>'stage',experience=payload->>'experience' where id=uid;
     if not found then raise exception 'Apply for enrolment first'; end if;
     return jsonb_build_object('ok',true);
   end if;
   if length(trim(coalesce(payload->>'name',''))) not between 2 and 80 then raise exception 'Enter your full name'; end if;
   if payload->>'connection' not in ('Bomi','Bong','Gbarpolu','Grand Bassa','Grand Cape Mount','Grand Gedeh','Grand Kru','Lofa','Margibi','Maryland','Montserrado','Nimba','River Cess','River Gee','Sinoe','Liberian diaspora') then raise exception 'Select a county or diaspora'; end if;
   if (payload->>'liberian') is distinct from 'true' then raise exception 'Eligibility declaration required'; end if;
   insert into bg_school.students(id,full_name,connection,university,background,stage,experience) values(uid,trim(payload->>'name'),trim(payload->>'connection'),nullif(trim(payload->>'university'),''),trim(payload->>'background'),payload->>'stage',payload->>'experience');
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
