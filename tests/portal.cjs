const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const read=file=>fs.readFileSync(file,'utf8');
const el={};for(const key of ['nav','main','notice','work','result'])el[key]={};
const calls=[];
let response;
const ctx=vm.createContext({document:{getElementById:key=>el[key],addEventListener(){}},window:{scrollTo(){}},location:{hash:'',origin:'https://example.org',pathname:'/portal/'},AbortSignal,confirm:()=>true,fetch:async(path,args)=>{
 calls.push([path,JSON.parse(args.body),args.headers]);return {ok:true,json:async()=>response};
}});
const run=src=>vm.runInContext(src,ctx);
const code=read('portal/portal.js');
const disabled=vm.createContext({document:ctx.document,location:ctx.location,window:ctx.window});
vm.runInContext("const projectURL='',publishableKey='';"+code,disabled);
assert.match(el.main.innerHTML,/Registration is closed/);
run("const projectURL='https://example.supabase.co',publishableKey='sb_publishable_test';"+read('portal/exam.js')+code);
const student={full_name:'<Student>',status:'approved',completed:0,best:null,responses:{}};
(async()=>{
 assert.match(el.main.innerHTML,/Set or reset password/);
 await ctx.action('signup');
 await ctx.action('otp',null,new Map([['email','example@example.com']]));
 assert.equal(calls.at(-1)[1].create_user,true);
 run("jwt='user-session'");
 for(let i=0;i<10;i++){
 response={student:{...student,completed:i}};
 await ctx.home();
 assert.match(el.main.innerHTML,new RegExp('data-module="'+(i+1)+'"'));
 assert(!el.main.innerHTML.includes('<Student>'));
 assert.equal(el.main.innerHTML.includes('Grade assessment')||el.main.innerHTML.includes('Save and grade'),i===9);
 }
 el.work.value='A saved project draft';
 await ctx.action('draft');
 assert.equal(calls.at(-1)[1].payload.module,10);
 assert.equal(calls.at(-1)[2].Authorization,'Bearer user-session');
 response={student:{...student,status:'pending'}};
 await ctx.home();assert(!el.main.innerHTML.includes('id="work"'));
 response=[{id:'1',name:'<img>',status:'pending',email:'example@example.com',completed:0}];
 await ctx.queue();assert.match(el.main.innerHTML,/Review →/);await ctx.action('manage','1');assert.match(el.main.innerHTML,/Approve eligibility/);assert(!el.main.innerHTML.includes('<img>'));
 response=Array.from({length:14},(_,i)=>({id:String(i),name:'Student '+i,email:'s'+i+'@example.invalid',status:'approved',completed:i%10,connection:i===5?'Bong':'Sinoe',submitted:i===5}));
 response.push({id:'99',status:'suspended',name:'Suspended example',completed:0});
 await ctx.queue();
 await ctx.action('group','approved');
 assert.match(el.main.innerHTML,/1–12 of 14/);
 await ctx.action('rosterPage','1');assert.match(el.main.innerHTML,/13–14 of 14/);
 el.rosterRows={};
 ctx.rosterInput({target:{id:'findStudent',value:'Bong'}});
 assert.match(el.rosterRows.innerHTML,/1–1 of 1/);
 assert.match(el.rosterRows.innerHTML,/Student 5/);
 await ctx.action('manage','5');assert.match(el.main.innerHTML,/Suspend access/);assert.match(el.main.innerHTML,/Review submissions/);
 await ctx.action('backRoster');assert.match(el.main.innerHTML,/1–1 of 1/);
 await ctx.action('group','suspended');await ctx.action('manage','99');assert.match(el.main.innerHTML,/Restore access/);
 ctx.confirm=()=>false;
 const before=calls.length;await ctx.action('approve','99');assert.equal(calls.length,before);
 for(const status of ['valid','revoked','unknown']){
 response={status,issued:'2026-01-01',holder:'A… B.'};
 await ctx.action('lookup','11111111-2222-3333-4444-555555555555');
 assert.match(el.result.textContent,({valid:/Valid/,revoked:/Revoked/,unknown:/No matching/})[status]);
 assert(!calls.at(-1)[2].Authorization);
 }
 const old=vm.runInNewContext(read('institute/module10.js')+';finalItems');
 assert.equal(JSON.stringify(old.map(q=>q.slice(0,2))),run('JSON.stringify(exam)'));
 const key=read('supabase/migrations/20261224134924_institute_portal.sql').match(/array\[('[0-2]'(?:,'[0-2]')+)\]/)[1].replace(/'/g,'');
 assert.equal(old.map(q=>q[2]).join(','),key);
 console.log('Portal interface checks passed with simulated responses. Exam key matches 12 questions.');
})().catch(e=>{console.error(e);process.exitCode=1});
