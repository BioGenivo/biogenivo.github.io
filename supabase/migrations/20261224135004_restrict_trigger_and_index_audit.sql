revoke execute on function public.rls_auto_enable() from public,anon,authenticated;
alter table bg_school.audit add column id bigint generated always as identity primary key;
