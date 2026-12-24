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
const moduleTitles=['Introduction to Bioinformatics','Molecular Biology and Genomics','Python for Life Sciences','Biological Databases','DNA and Protein Analysis','Alignment and BLAST','Next-Generation Sequencing','Transcriptomics','Applications in Liberia','Final Project and Assessment'];

function studentEntry(heading,content){
 const strands=Array.from({length:32},(_,i)=>{
   const x=6+i*10,y=41*Math.sin(i*.29),z=2*Math.cos(i*.29);
   return '<line x1="'+x+'" x2="'+x+'" y1="'+(50+y)+'" y2="'+(50-y)+'" stroke="#67948d"/><circle cx="'+x+'" cy="'+(50+y)+'" r="'+(3+z)+'" fill="#daeee9"/><circle cx="'+x+'" cy="'+(50-y)+'" r="'+(3-z)+'" fill="#86bdb2"/>';
 }).join('');
 view(heading,'');
 $('main').innerHTML='<div class="intro"><div><span class="kicker">Liberia · Student portal</span><h2>'+title+'</h2><p>10 notebook modules · Self-paced</p></div><svg viewBox="0 0 322 100" aria-hidden="true">'+strands+'</svg></div><div class="access"><h1>'+heading+'</h1>'+content+'</div>';
}
let jwt='',email='',profile=null,busy=false,refreshToken='';
const btn=(cmd,label,id='')=>'<button type="button" data-cmd="'+cmd+'" data-id="'+esc(id)+'">'+esc(label)+'</button>';
const form=(cmd,html,label)=>'<form data-cmd="'+cmd+'">'+html+'<button>'+label+'</button></form>';
function view(heading,body){
 $('nav').innerHTML=(jwt?btn('home','My learning')+(profile?.admin?btn('queue','Administration'):''):'')+btn('verify','Verify certificate')+(jwt?btn('logout','Sign out'):btn('home','Sign in'));
 if(!jwt&&!staffPage&&heading!=='Verify a certificate')$('nav').innerHTML=btn('verify','Verify certificate');
 if(!staffPage&&!jwt&&ready)$('nav').innerHTML=btn('catalogue','Courses')+$('nav').innerHTML;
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
 if(path==='/auth/v1/verify'&&[400,403,422].includes(r.status))throw Error('Invalid or expired code. Check the latest email or request another code.');
 throw Error(data?.code==='P0001'?data.message:r.status===429?'Too many attempts. Please wait before retrying.':'Request failed. Check your information and try again.');
 }
 return data;
}
const rpc=(op,payload={})=>request('/rest/v1/rpc/bg_portal',{op,payload});
function reset(){if(typeof moduleDrafts!=='undefined')moduleDrafts.forEach(d=>d.clear());refreshToken='';jwt='';email='';profile=null;login()}
function login(){
 if(staffPage)return view('Administrator sign in','<div class="entry"><span class="eyebrow">Staff access</span><p>Use your registered email to receive a one-time code.</p>'+form('otp','<label>Email address<input name="email" type="email" required autocomplete="email" autocapitalize="none" spellcheck="false"></label>','Email my code')+'<small>Only designated administrators can open the dashboard. Reloading ends this session.</small></div>');
 if(ready)return studentEntry('Student sign in','<p>New here? Use your email to apply. Returning students can sign in with the same address.</p>'+form('otp','<label>Email address<input required type="email" name="email" placeholder="you@example.com" autocomplete="email" autocapitalize="none" spellcheck="false"></label>','Email a sign-in code')+'<small>Enrolment is open to Liberians at home and abroad, subject to staff approval. Your sign-in ends when you reload.</small>');
 view('Student sign in','<p>Registration is closed.</p>');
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
 if(profile.admin&&!s)return view('Staff account','<section><p>Use a separate student email for enrolment. Staff cannot approve their own application.</p>'+btn('queue','Open administration')+'</section>');
 if(!s)return view('Apply for enrolment',(profile.admin?'<section>Staff access enabled. '+btn('queue','Open administration')+'</section>':'')+form('apply','<p>Staff review applications from Liberians, including those in the diaspora. Approved learners can submit coursework. Once approved, you can study and submit responses in this portal.</p><label>Name for certificate<input name="name" required minlength="2" maxlength="80" autocomplete="name"></label><label>County in Liberia or diaspora<select name="connection" required><option value="">Choose one</option>'+['Bomi','Bong','Gbarpolu','Grand Bassa','Grand Cape Mount','Grand Gedeh','Grand Kru','Lofa','Margibi','Maryland','Montserrado','Nimba','River Cess','River Gee','Sinoe','Liberian diaspora'].map(c=>'<option>'+c+'</option>').join('')+'</select></label><label><input type="checkbox" required name="liberian"> I confirm I am Liberian.</label><p>Staff can see your application, email, scores and submitted coursework. Someone with your certificate ID can check its status, date and initials. Contact biogenivo@gmail.com for corrections or deletion requests.</p>','Request enrolment'));
 if(s.status!=='approved')return view('Enrolment '+s.status,'<section><h2>'+esc(s.full_name)+'</h2><p>'+({pending:'Your application is awaiting staff approval. Return here to check your status.',declined:'Your application was declined. Contact the Institute if you need to correct your details.',suspended:'Your access is paused. Contact the Institute for assistance.'}[s.status]||'Review in progress.')+'</p><p>Contact biogenivo@gmail.com for help with your application. Never email identity documents.</p>'+btn('home','Refresh status')+'</section>');
 const m=s.completed+1;
 let body='<section class="course"><h2>'+title+'</h2><p>'+esc(s.full_name)+' · '+s.completed+' of 10 modules complete</p><progress aria-label="Modules completed" max="10" value="'+s.completed+'"></progress><p>Best final score '+(s.best==null?'pending':s.best+'/12')+'</p></section>';
 body+='<details class="outline"><summary>Course outline · 10 modules</summary>'+moduleTitles.map((name,i)=>i<s.completed?btn('read','✓ '+(i+1)+'. '+name,i+1):'<p>'+(i+1)+'. '+name+(i===s.completed?' · '+(s.submitted?'In review':'Current'):'')+'</p>').join('')+'</details>';
 if(profile.credential)body+='<section>'+ (profile.credential.revoked?'Certificate revoked.':btn('certificate','View certificate'))+'</section>';
 else if(s.submitted)body+='<section>Project submitted for staff review. '+btn('home','Check decision')+'</section>';
 else{
 body+='<div class="lessonbar"><span class="kicker">Module '+m+' of 10</span>'+btn('jump','Go to assessed response','assessment')+'</div><div id="lesson" data-module="'+m+'"></div><section class="assessed" id="assessment"><span class="kicker">Module '+m+' · Required</span><h2>Assessed response</h2>'+(s.feedback?'<p>Reviewer feedback</p><pre>'+esc(s.feedback)+'</pre>':'')+'<label for="work">'+prompts[m-1]+'</label><textarea id="work" rows="7" maxlength="4000">'+esc(s.responses[m])+'</textarea><small>Minimum '+(m===10?100:20)+' characters for submission. Save before leaving this page.</small><div class="actions">'+btn('draft','Save draft')+(m<10?btn('advance','Submit and continue'):s.best>=9?btn('submit','Submit project for review'):'')+'</div></section>';
 if(m===10)body+=form('exam','<h2>Final assessment</h2><p>Pass with 9 of 12. Grading also saves your draft. Your best result counts.</p>'+exam.map(([q,choices],i)=>'<fieldset><legend>'+(i+1)+'. '+esc(q)+'</legend>'+choices.map((a,j)=>'<label><input type="radio" required name="q'+i+'" value="'+j+'"> '+esc(a)+'</label>').join('')+'</fieldset>').join(''),'Save and grade');
 }
 body+=Object.entries(s.responses).filter(([i])=>Number(i)<=s.completed||s.submitted).map(([i,t])=>'<details><summary>Module '+Number(i)+' response</summary><pre>'+esc(t)+'</pre></details>').join('');
 view('My learning',body);
 if(!profile.credential&&!s.submitted&&typeof drawLesson==='function')drawLesson(m);
}
async function queue(){
 const rows=await rpc('queue');
 view('Enrolment and assessment','<p>Confirm eligibility through your approved process before granting access. County and self-declaration alone do not verify citizenship.</p>'+btn('queue','Refresh')+(rows.map(r=>'<article><h2>'+esc(r.name)+'</h2><p>'+esc(r.email)+' · '+esc(r.connection)+'</p><p>'+esc(r.status)+' · '+r.completed+'/10 complete · '+(r.best==null?'No exam':r.best+'/12')+'</p><div class="actions">'+(r.status==='approved'?btn('suspend','Suspend',r.id):btn('approve','Approve eligibility',r.id))+(r.status==='pending'?btn('decline','Decline',r.id):'')+(r.submitted&&!r.code?btn('review','Review submissions',r.id):'')+(r.code?(r.revoked?'Revoked':btn('revoke','Revoke certificate',r.id)):'')+'</div></article>').join('')||'<p>No applications yet.</p>'));
}
async function action(cmd,id,fd){
 if(['home','logout','verify','queue','read'].includes(cmd)&&!staffPage&&profile?.student&&$('work')?.value!==undefined&&$('work').value.trim()!==(profile.student.responses[profile.student.completed+1]||'').trim()&&!confirm('Leave without saving your response?'))return;
 if(cmd==='jump'){$(id)?.scrollIntoView();return}
 if(cmd==='catalogue'&&!jwt)return catalogueView();
 if(cmd==='read'&&Number(id)>0&&Number(id)<=profile.student.completed){
   view(moduleTitles[id-1],btn('home','Back to my learning')+'<div id="lesson"></div><section><h2>Submitted response</h2><pre>'+esc(profile.student.responses[id])+'</pre></section>'+btn('home','Back to my learning'));
   return drawLesson(Number(id));
 }
 if(cmd==='home')return home();
 if(cmd==='restart')return reset();
 if(cmd==='otp'||cmd==='resend'){
 if(cmd==='otp')email=fd.get('email').trim();
 await request('/auth/v1/otp',{email,create_user:!staffPage},false);
 if(staffPage)return view('Check your email','<div class="entry"><p>If registered, <strong>'+esc(email)+'</strong> will receive a code. Enter the newest code below.</p>'+form('code','<label>One-time code<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" required maxlength="10"></label>','Open dashboard')+btn('resend','Send another code')+btn('restart','Change email')+'</div>');
 return studentEntry('Check your email','<p>Enter the latest code sent to <strong>'+esc(email)+'</strong>. Check spam if it hasn’t arrived.</p>'+form('code','<label>One-time code<input required name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" maxlength="10"></label>','Continue')+btn('resend','Send another code')+btn('restart','Change email'));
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
 if(cmd==='advance'&&text.length<20)throw Error('Write at least 20 characters in the assessed response box.');
 if(cmd==='advance'&&text.length>=20&&!confirm('Submit this response? You can read it later, but cannot edit it after submission.'))return;
 if(cmd==='submit'&&!confirm('Send this report and your responses to staff for review?'))return;
 await rpc(cmd==='exam'?'draft':cmd,{module,text});
 if(cmd==='draft'){profile.student.responses[module]=text;$('notice').textContent='Draft saved to your account.';return}
 if(cmd==='exam'){
 const result=await rpc('exam',{module,answers:exam.map((_,i)=>fd.get('q'+i))});
 await home();$('notice').textContent='Attempt score '+result.points+'/12. '+(result.points>=9?'Passed. Submit your report when ready.':'Review the notebooks and retry.');return;
 }
 await home();
 if(cmd==='advance')$('notice').textContent='Module '+module+' saved. You can now start Module '+(module+1)+'.';
 return;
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
 return view('Certificate','<section class="paper"><h2>BioGenivo Institute</h2><p>Certificate of completion</p><strong>'+esc(profile.student.full_name)+'</strong><p>completed</p><h2>'+title+'</h2><p>Issued '+esc(c.issued)+'</p><p>'+esc(c.code)+'</p><p>'+'Use Verify certificate in the student portal with the ID above.'+'</p><small>Institute course completion only. No academic credit or professional licence.</small></section>'+btn('print','Print or save PDF'));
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
let clearNotice;
async function handle(cmd,id,fd){
 if(busy)return;
 clearTimeout(clearNotice);busy=true;$('notice').textContent='Please wait…';
 const activeControls=document.querySelectorAll?.("button:enabled, input:enabled, select:enabled, textarea:enabled")||[];
 for(const el of activeControls)el.disabled=true;
 try{await action(cmd,id,fd);if($('notice').textContent==='Please wait…')$('notice').textContent=''}
 catch(e){$('notice').textContent=e.message||'Connection failed. Please retry.'}
 finally{if($('notice').textContent&&typeof setTimeout==='function')clearNotice=setTimeout(()=>{$('notice').textContent=''},6500);for(const el of activeControls)el.disabled=false;busy=false}
}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-cmd]');if(b)handle(b.dataset.cmd,b.dataset.id)});
document.addEventListener('submit',e=>{e.preventDefault();if(!e.target.dataset.cmd)return;handle(e.target.dataset.cmd,null,new FormData(e.target))});
if(window.addEventListener)window.addEventListener('pagehide',reset);
login();
if(!staffPage&&ready){
 if(location.hash==='#verify'||location.hash.startsWith('#verify/')){action('verify');if(location.hash.length>8)handle('lookup',location.hash.slice(8))}
 if(location.hash==='#catalogue')catalogueView();
}
