'use strict';
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const staffPage=document.body?.classList.contains('staff')===true;
const ready=/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(projectURL)&&/^sb_publishable_[\w-]+$/.test(publishableKey);
const title='Applied Bioinformatics and Genomics';
const prompts=[
'What does GC content measure, and what can it tell you about a sample?',
'Explain why two cells with the same DNA can produce different RNA levels.',
'What happens to a mean when a missing observation is recorded as zero?',
'Give a versioned transcript identifier and explain why the version matters.',
'What does N mean in a DNA record and in a protein record?',
'Compare percent identity with query coverage using the classroom hits.',
'How can two regions have equal mean depth and different breadth?',
'Explain how the collection schedule limits the rice study conclusion.',
'Report the combined specimen link percentage for the two gardens in Module 9 and one limitation.',
'Submit the Module 10 research brief. Include the unit, duplicate handling, both garden percentages, sensitivity check and a limitation.'];
let jwt='',email='',profile=null,busy=false,refreshToken='';
const btn=(cmd,label,id='')=>'<button type="button" data-cmd="'+cmd+'" data-id="'+esc(id)+'">'+esc(label)+'</button>';
const form=(cmd,html,label)=>'<form data-cmd="'+cmd+'">'+html+'<button>'+label+'</button></form>';
function view(heading,body){
 $('nav').innerHTML=(jwt?btn('home','My learning')+(profile?.admin?btn('queue','Administration'):''):'')+btn('verify','Verify certificate')+(jwt?btn('logout','Sign out'):btn('home','Sign in'));
 if(staffPage)$('nav').innerHTML=jwt?btn('home','Dashboard')+btn('logout','Sign out'):'';
 $('main').innerHTML='<h1>'+esc(heading)+'</h1>'+body;
 $('notice').textContent='';
 window.scrollTo(0,0);
}
async function request(path,body,session=true,retry=true){
 if(!ready)throw Error('Portal setup is incomplete.');
 const headers={apikey:publishableKey,'Content-Type':'application/json'};
 if(session&&jwt)headers.Authorization='Bearer '+jwt;
 const r=await fetch(projectURL+path,{method:'POST',headers,body:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(25000)});
 const data=await r.json().catch(()=>null);
 if(!r.ok){
 if(session&&r.status===401&&refreshToken&&retry){
 let next;
 try{next=await request('/auth/v1/token?grant_type=refresh_token',{refresh_token:refreshToken},false)}
 catch{reset();throw Error('Session expired. Sign in again.')}
 jwt=next.access_token;refreshToken=next.refresh_token;
 return request(path,body,true,false);
 }
 if(session&&r.status===401){reset();throw Error('Session expired. Sign in again to continue.')}
 if(staffPage&&path==='/auth/v1/verify'&&[400,403,422].includes(r.status))throw Error('Invalid or expired code. Check the latest email or request another code.');
 throw Error(data?.code==='P0001'?data.message:r.status===429?'Too many attempts. Please wait before retrying.':'Request failed. Check your information and try again.');
 }
 return data;
}
const rpc=(op,payload={})=>request('/rest/v1/rpc/bg_portal',{op,payload});
function reset(){refreshToken='';jwt='';email='';profile=null;login()}
function login(){
 if(staffPage)return view('Administrator sign in','<div class="entry"><span class="eyebrow">Staff access</span><p>Use your registered email to receive a one-time code.</p>'+form('otp','<label>Email address<input name="email" type="email" required autocomplete="email" autocapitalize="none" spellcheck="false"></label>','Email my code')+'<small>Only designated administrators can open the dashboard. Reloading ends this session.</small></div>');
 view('Student sign in',ready?'<p>Use your email to register or return to the Institute. The code expires. This session ends when you reload the page.</p>'+form('otp','<label>Email address<input required type="email" name="email" autocomplete="email"></label>','Email a sign-in code'):'<section><h2>Portal setup in progress</h2><p>Registration is closed. No personal details are collected on this page.</p><a href="../institute/#notebook">Open the public notebook lessons</a></section>');
 if(!ready)$('nav').innerHTML='';
}
async function home(){
 if(!jwt)return login();
 if(staffPage){
   try{
     profile=await rpc('me');
     if(profile?.admin!==true)throw Error('This account does not have administrator access.');
     return await queue();
   }catch(err){
     if(jwt)await request('/auth/v1/logout?scope=local',{},true,false).catch(()=>{});
     reset();throw err;
   }
 }
 profile=await rpc('me');
 const s=profile.student;
 if(!s)return view('Apply for enrolment',(profile.admin?'<section>Staff access enabled. '+btn('queue','Open administration')+'</section>':'')+form('apply','<p>Staff review applications from Liberians, including those in the diaspora. Approved learners can submit coursework. Public notebook lessons remain open.</p><label>Name for certificate<input name="name" required minlength="2" maxlength="80" autocomplete="name"></label><label>County in Liberia or diaspora<select name="connection" required><option value="">Choose one</option>'+['Bomi','Bong','Gbarpolu','Grand Bassa','Grand Cape Mount','Grand Gedeh','Grand Kru','Lofa','Margibi','Maryland','Montserrado','Nimba','River Cess','River Gee','Sinoe','Liberian diaspora'].map(c=>'<option>'+c+'</option>').join('')+'</select></label><label><input type="checkbox" required name="liberian"> I confirm I am Liberian.</label><p>Staff can see your application, email, scores and submitted coursework. Someone with your certificate ID can check its status, date and initials. Contact biogenivo@gmail.com for corrections or deletion requests.</p>','Request enrolment'));
 if(s.status!=='approved')return view('Enrolment '+s.status,'<section><p>'+esc(s.full_name)+'</p><p>Contact biogenivo@gmail.com for help with your application. Never email identity documents.</p>'+btn('home','Refresh status')+'</section>');
 const m=s.completed+1;
 let body='<section><h2>'+title+'</h2><p>'+esc(s.full_name)+' · '+s.completed+' of 10 modules complete</p><progress max="10" value="'+s.completed+'"></progress><p>Best final score '+(s.best==null?'pending':s.best+'/12')+'</p></section>';
 if(profile.credential)body+='<section>'+ (profile.credential.revoked?'Certificate revoked.':btn('certificate','View certificate'))+'</section>';
 else if(s.submitted)body+='<section>Project submitted for staff review. '+btn('home','Check decision')+'</section>';
 else{
 body+='<section><h2>Module '+m+'</h2><p>Read the notebook in a separate tab, then return here to save your answer. Notebook practice scores stay separate from your assessed work.</p><a class="action" href="../institute/#notebook/'+m+'" target="_blank" rel="noopener">Open notebook '+m+' ↗</a>'+(s.feedback?'<p>Reviewer feedback</p><pre>'+esc(s.feedback)+'</pre>':'')+'<label for="work">'+prompts[m-1]+'</label><textarea id="work" rows="7" maxlength="4000">'+esc(s.responses[m])+'</textarea><small>Minimum '+(m===10?100:20)+' characters for submission. Save before leaving this page.</small><div class="actions">'+btn('draft','Save draft')+(m<10?btn('advance','Submit and continue'):s.best>=9?btn('submit','Submit project for review'):'')+'</div></section>';
 if(m===10)body+=form('exam','<h2>Final assessment</h2><p>Pass with 9 of 12. Grading also saves your draft. Your best result counts.</p>'+exam.map(([q,choices],i)=>'<fieldset><legend>'+(i+1)+'. '+esc(q)+'</legend>'+choices.map((a,j)=>'<label><input type="radio" required name="q'+i+'" value="'+j+'"> '+esc(a)+'</label>').join('')+'</fieldset>').join(''),'Save and grade');
 }
 body+=Object.entries(s.responses).filter(([i])=>Number(i)<=s.completed||s.submitted).map(([i,t])=>'<details><summary>Module '+Number(i)+' response</summary><pre>'+esc(t)+'</pre></details>').join('');
 view('My learning',body);
}
async function queue(){
 const rows=await rpc('queue');
 view('Enrolment and assessment','<p>Confirm eligibility through your approved process before granting access. County and self-declaration alone do not verify citizenship.</p>'+btn('queue','Refresh')+(rows.map(r=>'<article><h2>'+esc(r.name)+'</h2><p>'+esc(r.email)+' · '+esc(r.connection)+'</p><p>'+esc(r.status)+' · '+r.completed+'/10 complete · '+(r.best==null?'No exam':r.best+'/12')+'</p><div class="actions">'+(r.status==='approved'?btn('suspend','Suspend',r.id):btn('approve','Approve eligibility',r.id))+(r.status==='pending'?btn('decline','Decline',r.id):'')+(r.submitted&&!r.code?btn('review','Review submissions',r.id):'')+(r.code?(r.revoked?'Revoked':btn('revoke','Revoke certificate',r.id)):'')+'</div></article>').join('')||'<p>No applications yet.</p>'));
}
async function action(cmd,id,fd){
 if(cmd==='home')return home();
 if(cmd==='restart')return reset();
 if(cmd==='otp'||cmd==='resend'){
 if(cmd==='otp')email=fd.get('email').trim();
 await request('/auth/v1/otp',{email,create_user:!staffPage},false);
 if(staffPage)return view('Check your email','<div class="entry"><p>If registered, <strong>'+esc(email)+'</strong> will receive a code. Enter the newest code below.</p>'+form('code','<label>One-time code<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" required maxlength="10"></label>','Open dashboard')+btn('resend','Send another code')+btn('restart','Change email')+'</div>');
 return view('Check your email',form('code','<label>Sign-in code for '+esc(email)+'<input required name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}"></label>','Sign in'));
 }
 if(cmd==='code'){
 const session=await request('/auth/v1/verify',{email,token:fd.get('code'),type:'email'},false);
 if(!session?.access_token)throw Error('Sign-in incomplete.');
 jwt=session.access_token;refreshToken=session.refresh_token;return home();
 }
 if(cmd==='logout'){try{await request('/auth/v1/logout?scope=local',{})}finally{reset()}return}
 if(cmd==='apply'){await rpc('apply',{name:fd.get('name'),connection:fd.get('connection'),liberian:fd.has('liberian')});return home()}
 if(['draft','advance','submit','exam'].includes(cmd)){
 const module=profile.student.completed+1,text=$('work').value.trim();
 if(cmd==='submit'&&!confirm('Send this report and your responses to staff for review?'))return;
 await rpc(cmd==='exam'?'draft':cmd,{module,text});
 if(cmd==='draft'){$('notice').textContent='Draft saved to your account.';return}
 if(cmd==='exam'){
 const result=await rpc('exam',{module,answers:exam.map((_,i)=>fd.get('q'+i))});
 await home();$('notice').textContent='Attempt score '+result.points+'/12. '+(result.points>=9?'Passed. Submit your report when ready.':'Review the notebooks and retry.');return;
 }
 return home();
 }
 if(cmd==='queue')return queue();
 if(cmd==='review'){
 const s=await rpc('review',{id});
 return view('Review coursework','<p>'+esc(s.full_name)+' · '+s.best+'/12</p>'+Object.entries(s.responses).sort(([a],[b])=>a-b).map(([n,t])=>'<article><h2>Module '+Number(n)+'</h2><p>'+prompts[n-1]+'</p><pre>'+esc(t)+'</pre></article>').join('')+'<section><p>Confirm that all nine responses address the prompts and the final brief explains duplicate handling, both proportions, the sensitivity check and a limitation.</p><input type="hidden" id="revision" value="'+esc(s.revision)+'">'+btn('issue','Approve work and issue certificate',id)+'<label>Revision request<textarea maxlength="1000" id="feedback"></textarea></label>'+btn('return','Return for revision',id)+'</section>');
 }
 if(['approve','suspend','decline','return','issue','revoke'].includes(cmd)){
 if(!confirm('Confirm this decision for the selected learner?'))return;
 await rpc(cmd,{id,text:$('feedback')?.value,revision:$('revision')?.value});return queue();
 }
 if(cmd==='certificate'){
 const c=profile.credential;
 if(!c||c.revoked)return home();
 return view('Certificate','<section class="paper"><h2>BioGenivo Institute</h2><p>Certificate of completion</p><strong>'+esc(profile.student.full_name)+'</strong><p>completed</p><h2>'+title+'</h2><p>Issued '+esc(c.issued)+'</p><p>'+esc(c.code)+'</p><p>'+esc(location.origin+location.pathname)+'#verify/'+esc(c.code)+'</p><small>Institute course completion only. No academic credit or professional licence.</small></section>'+btn('print','Print or save PDF'));
 }
 if(cmd==='print')return window.print();
 if(cmd==='verify')return view('Verify a certificate',form('lookup','<label>Certificate ID<input required name="code" maxlength="36"></label>','Check registry')+'<p id="result" role="status"></p>');
 if(cmd==='lookup'){
 const token=(id||fd.get('code')).trim();
 $('result').textContent='';
 if(!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(token))throw Error('Enter a full certificate ID. Demo IDs are separate.');
 const r=await request('/rest/v1/rpc/bg_verify',{token},false);
 $('result').textContent=r.status==='valid'?'Valid · '+title+' · '+r.holder+' · '+r.issued:r.status==='revoked'?'Revoked':'No matching certificate.';
 }
}
async function handle(cmd,id,fd){
 if(busy)return;
 busy=true;$('notice').textContent='Please wait…';
 try{await action(cmd,id,fd);if($('notice').textContent==='Please wait…')$('notice').textContent=''}
 catch(e){$('notice').textContent=e.message||'Connection failed. Please retry.'}
 finally{busy=false}
}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-cmd]');if(b)handle(b.dataset.cmd,b.dataset.id)});
document.addEventListener('submit',e=>{e.preventDefault();handle(e.target.dataset.cmd,null,new FormData(e.target))});
if(staffPage)window.addEventListener('pagehide',reset);
login();
if(!staffPage&&ready&&location.hash.startsWith('#verify/')){action('verify');handle('lookup',location.hash.slice(8))}
