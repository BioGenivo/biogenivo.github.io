-- Run in a disposable Supabase staging project after migration. Rolls back all fixtures.
begin;
insert into auth.users(id,email,email_confirmed_at) values
 ('11111111-1111-4111-8111-111111111111','student@example.invalid',now()),
 ('22222222-2222-4222-8222-222222222222','reviewer@example.invalid',now());
insert into bg_school.staff values('22222222-2222-4222-8222-222222222222');
set local role authenticated;
do $test$
declare
 learner uuid:='11111111-1111-4111-8111-111111111111';
 reviewer uuid:='22222222-2222-4222-8222-222222222222';
 target jsonb:=jsonb_build_object('id',learner);
 code uuid;
 r jsonb;
begin
 perform set_config('request.jwt.claim.sub',learner::text,true);
 assert not has_schema_privilege(current_user,'bg_school','USAGE');
 assert not has_function_privilege('anon','public.bg_portal(text,jsonb)','EXECUTE');
 perform public.bg_portal('apply','{"name":"Test Student","connection":"Bong","liberian":true,"background":"Biology","stage":"Undergraduate","experience":"Some coursework"}');
 perform public.bg_portal('profile','{"background":"Biology","university":"Test College","stage":"Undergraduate","experience":"Some coursework","status":"approved","completed":10}');
 r:=public.bg_portal('me');
 assert r#>>'{student,university}'='Test College' and r#>>'{student,status}'='pending' and r#>>'{student,completed}'='0';
 begin perform public.bg_portal('approve',target);assert false; exception when raise_exception then null; end;
 begin perform public.bg_portal('queue');assert false; exception when raise_exception then null; end;
 begin perform public.bg_portal('advance','{"module":1,"text":"This is a test submission."}');assert false; exception when raise_exception then null; end;
 perform set_config('request.jwt.claim.sub',reviewer::text,true);
 perform public.bg_portal('approve',target);
 perform set_config('request.jwt.claim.sub',learner::text,true);
 begin perform public.bg_portal('advance','{"module":2,"text":"This is a test submission."}');assert false; exception when raise_exception then null; end;
 for i in 1..9 loop
 perform public.bg_portal('advance',jsonb_build_object('module',i,'text','A simulated module response for testing.'));
 end loop;
 r:=public.bg_portal('exam','{"module":10,"answers":[1,0,2,1,0,2,1,0,0,0,1,0]}');
 assert (r->>'points')::int=8;
 begin perform public.bg_portal('submit',jsonb_build_object('module',10,'text',repeat('a',120)));assert false; exception when raise_exception then null; end;
 r:=public.bg_portal('exam','{"module":10,"answers":[1,0,2,1,0,2,1,0,2,0,1,0]}');
 assert (r->>'points')::int=9;
 perform public.bg_portal('submit',jsonb_build_object('module',10,'text',repeat('a',120)));
 begin perform public.bg_portal('issue',target);assert false; exception when raise_exception then null; end;
 perform set_config('request.jwt.claim.sub',reviewer::text,true);
 r:=public.bg_portal('review',target);
 perform public.bg_portal('issue',target||jsonb_build_object('revision',r->>'revision'));
 perform set_config('request.jwt.claim.sub',learner::text,true);
 code:=(public.bg_portal('me')#>>'{credential,code}')::uuid;
 assert public.bg_verify(code)->>'status'='valid';
 perform set_config('request.jwt.claim.sub',reviewer::text,true);
 perform public.bg_portal('revoke',target);
 assert public.bg_verify(code)->>'status'='revoked';
end $test$;
rollback;
