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
 view(heading,'');
 $('main').innerHTML='<div class="intro"><div><span class="kicker">Liberia · Student portal</span><h2>'+title+'</h2><p>Full tuition scholarship · 4 weeks · Self-paced</p></div>'+(typeof laptop==='string'?laptop:'')+'</div><div class="access"><h1>'+heading+'</h1>'+content+'</div>';
}
let jwt='',email='',profile=null,busy=false,refreshToken='';
const btn=(cmd,label,id='')=>'<button type="button" data-cmd="'+cmd+'" data-id="'+esc(id)+'">'+esc(label)+'</button>';
const form=(cmd,html,label)=>'<form data-cmd="'+cmd+'">'+html+'<button>'+label+'</button></form>';
function view(heading,body){
 $('nav').innerHTML=(jwt?btn('home','My learning')+(profile?.admin?btn('queue','Administration'):''):'')+btn('verify','Verify certificate')+(jwt?btn('logout','Sign out'):btn('home','Sign in'));
 if(!jwt&&!staffPage&&heading!=='Verify a certificate')$('nav').innerHTML=btn('verify','Verify certificate');
 if(!staffPage&&jwt&&profile?.student)$('nav').innerHTML=btn('profile','My profile')+$('nav').innerHTML;
 if(!staffPage&&!jwt&&ready)$('nav').innerHTML=btn('landing','Home')+btn('catalogue','Courses')+$('nav').innerHTML;
 if(staffPage)$('nav').innerHTML=jwt?btn('home','Dashboard')+btn('logout','Sign out'):'';
 $('main').innerHTML='<h1>'+esc(heading)+'</h1>'+body;
 $('notice').textContent='';
 window.scrollTo(0,0);
}
async function request(path,body,session=true,retry=true){
 if(!ready)throw Error('Portal setup is incomplete.');
 const headers={apikey:publishableKey,'Content-Type':'application/json'};
 if(session&&jwt)headers.Authorization='Bearer '+jwt;
 const r=await fetch(projectURL+path,{method:path==='/auth/v1/user'?'PUT':'POST',headers,body:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(25000)});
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
 if(path.endsWith('grant_type=password')&&[400,401,422].includes(r.status))throw Error('Check your email and password. If you previously used email codes, select Set or reset password.');
 if(path==='/auth/v1/user'&&[400,422].includes(r.status))throw Error('Choose a different password or restart email verification.');
 if(path==='/auth/v1/verify'&&[400,403,422].includes(r.status))throw Error('Invalid or expired code. Check the latest email or request another code.');
 throw Error(data?.code==='P0001'?data.message:r.status===429?'Too many attempts. Please wait before retrying.':'Request failed. Check your information and try again.');
 }
 return data;
}
const rpc=(op,payload={})=>request('/rest/v1/rpc/bg_portal',{op,payload});
function reset(){if(typeof moduleDrafts!=='undefined')moduleDrafts.forEach(d=>d.clear());refreshToken='';jwt='';email='';profile=null;login()}
let flow='signin';
const emailField=()=>'<label>Email address<input required type="email" name="email" autocomplete="email" autocapitalize="none" spellcheck="false" value="'+esc(email)+'" placeholder="you@example.com"></label>';
const passField=(label,name,existing=false)=>'<label>'+label+'<input required type="password" name="'+name+'" autocomplete="'+(existing?'current-password':'new-password')+'" '+(existing?'':'minlength="12" maxlength="128"')+'></label>';
const showPass='<label class="reveal"><input type="checkbox" id="reveal"> Show password</label>';
function studentLogin(){
 flow='signin';
 studentEntry('Student sign in','<div class="switcher">New to BioGenivo? '+btn('signup','Sign up')+'</div>'+form('passwordLogin',emailField()+passField('Password','password',true)+showPass,'Sign in')+btn('recover','Set or reset password'));
}
function startEmail(mode){
 flow=mode;
 const signup=mode==='signup';
 studentEntry(signup?'Create an account':'Set or reset password','<p>'+(signup?'Open to Liberians at home and abroad. Verify your email, create a password and complete a short application.':'Use the email you registered with. We’ll send a code to confirm it’s yours. Your coursework stays on the same account.')+'</p>'+form('otp',emailField(),'Send verification code')+btn('restart','Back to sign in'));
}
function setPasswordPage(){
 studentEntry('Choose a password','<p>'+esc(email)+'</p><small>Use 12–128 characters. A unique passphrase works well.</small>'+form('passwordSave',passField('New password','password')+passField('Confirm password','repeat')+showPass,'Save password')+btn('logout','Cancel and sign out'));
 $('nav').innerHTML='';
}
function choices(key,label,list,current){
 return '<label>'+label+'<select name="'+key+'" required><option value="">Choose one</option>'+list.map(x=>'<option '+(x===current?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select></label>';
}
function education(s={}){
 return '<fieldset><legend>Education and experience</legend>'+choices('stage','Current role',['Secondary school','Undergraduate','Postgraduate','Graduate','Working professional','Independent learner','Other'],s.stage)+
 '<label>University or institution <small>(optional)</small><input name="university" maxlength="120" autocomplete="organization" value="'+esc(s.university)+'" placeholder="e.g. University of Liberia"></label>'+
 '<label>Field of study or professional background<input name="background" required minlength="2" maxlength="100" value="'+esc(s.background)+'" placeholder="e.g. Biology, nursing or computing"></label>'+
 choices('experience','Bioinformatics experience',['New to bioinformatics','Some coursework','Practical experience','Advanced'],s.experience)+'</fieldset><small>Institute staff can see these details for enrolment and course planning. Leave out sensitive information.</small>';
}
function application(){
 const counties=['Bomi','Bong','Gbarpolu','Grand Bassa','Grand Cape Mount','Grand Gedeh','Grand Kru','Lofa','Margibi','Maryland','Montserrado','Nimba','River Cess','River Gee','Sinoe','Liberian diaspora'];
 view('Apply for enrolment','<p>Signed in as '+esc(email)+'. All accepted students in the first cohort receive a full tuition scholarship. There is no application limit. Staff review your application before you can begin. You can finish the four-week course early.</p>'+form('apply','<fieldset><legend>About you</legend><label>Full name for your certificate<input name="name" autocomplete="name" required minlength="2" maxlength="80"></label>'+choices('connection','County in Liberia or diaspora',counties)+'</fieldset>'+education()+'<label class="reveal"><input type="checkbox" required name="liberian"> I confirm I am Liberian.</label><p>Staff can review your email, scores and submissions. Anyone with your certificate ID can check its status, date and initials. For corrections or deletion, contact biogenivo@gmail.com.</p>','Request enrolment'));
}

function login(){
 if(staffPage)return view('Administrator sign in','<div class="entry"><span class="eyebrow">Staff access</span><p>Use your registered email to receive a one-time code.</p>'+form('otp','<label>Email address<input name="email" type="email" required autocomplete="email" autocapitalize="none" spellcheck="false"></label>','Email my code')+'<small>Only designated administrators can open the dashboard. Reloading ends this session.</small></div>');
 if(ready)return studentLogin();
 view('Student sign in','<p>Registration is closed.</p>');
 if(!ready)$('nav').innerHTML='';
}
async function home(study=false){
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
 if(!s)return application();
 if(s.status!=='approved')return view('Enrolment '+s.status,'<section><h2>'+esc(s.full_name)+'</h2><p>'+({pending:'Your application is awaiting staff approval. Return here to check your status.',declined:'Your application was declined. Contact the Institute if you need to correct your details.',suspended:'Your access is paused. Contact the Institute for assistance.'}[s.status]||'Review in progress.')+'</p><p>Contact biogenivo@gmail.com for help with your application. Never email identity documents.</p>'+btn('home','Refresh status')+'</section>');
 if(typeof dashboard==='function'&&(!study||s.submitted||profile.credential||s.completed>=10))return dashboard(s);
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
 view('Enrolment and assessment','<p>Confirm eligibility through your approved process before granting access. County and self-declaration alone do not verify citizenship.</p>'+btn('queue','Refresh')+(rows.map(r=>'<article><h2>'+esc(r.name)+'</h2><p>'+esc(r.email)+' · '+esc(r.connection)+'</p><p>'+[r.stage,r.university,r.background,r.experience].filter(Boolean).map(esc).join(' · ')+'</p><p>'+esc(r.status)+' · '+r.completed+'/10 complete · '+(r.best==null?'No exam':r.best+'/12')+'</p><div class="actions">'+(r.status==='approved'?btn('suspend','Suspend',r.id):btn('approve','Approve eligibility',r.id))+(r.status==='pending'?btn('decline','Decline',r.id):'')+(r.submitted&&!r.code?btn('review','Review submissions',r.id):'')+(r.code?(r.revoked?'Revoked':btn('revoke','Revoke certificate',r.id)):'')+'</div></article>').join('')||'<p>No applications yet.</p>'));
}
async function action(cmd,id,fd){
 if(['home','logout','verify','queue','read','profile'].includes(cmd)&&!staffPage&&profile?.student&&$('work')?.value!==undefined&&$('work').value.trim()!==(profile.student.responses[profile.student.completed+1]||'').trim()&&!confirm('Leave without saving your response?'))return;
 if(cmd==='study'&&jwt)return home(true);
 if(cmd==='landing'&&!jwt)return landing();
 if(cmd==='preview'&&!jwt){
   view('Try a lesson','<p>Module 1 preview · Sign in to save assessed work.</p><div id="lesson"></div><section id="lessonEnd"><h2>Ready to save your progress?</h2>'+btn('signup','Sign up')+btn('home','Student sign in')+'</section>');
   $('nav').innerHTML=btn('landing','Back to Institute')+btn('home','Sign in');
   return drawLesson(1);
 }
 if(cmd==='signup'||cmd==='recover')return startEmail(cmd);
 if(cmd==='passwordLogin'){
   email=fd.get('email').trim();
   const session=await request('/auth/v1/token?grant_type=password',{email,password:fd.get('password')},false);
   if(!session?.access_token)throw Error('Sign-in incomplete.');
   jwt=session.access_token;refreshToken=session.refresh_token;
   try{return await home()}catch(e){reset();throw e}
 }
 if(cmd==='passwordSave'){
   if(fd.get('password')!==fd.get('repeat'))throw Error('The passwords do not match.');
   await request('/auth/v1/user',{password:fd.get('password')});
   const changed=flow;
   flow='signin';
   view('Password saved',btn('home','Continue')+btn('logout','Sign out'));
   await home();
   $('notice').textContent=changed==='signup'?'Password saved. Your email is verified.':'Password saved. Use it the next time you sign in.';
   return;
 }
 if(cmd==='profile'&&profile?.student){
   const s=profile.student;
   return view('My profile','<p>'+esc(s.full_name)+' · '+esc(email)+'</p>'+form('profileSave',education(s),'Save profile')+btn('home','Cancel'));
 }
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
 await request('/auth/v1/otp',{email,create_user:!staffPage&&flow==='signup'},false);
 if(staffPage)return view('Check your email','<div class="entry"><p>If registered, <strong>'+esc(email)+'</strong> will receive a code. Enter the newest code below.</p>'+form('code','<label>One-time code<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" required maxlength="10"></label>','Open dashboard')+btn('resend','Send another code')+btn('restart','Change email')+'</div>');
 return studentEntry('Check your email','<p>Enter the latest code sent to <strong>'+esc(email)+'</strong>. Check spam if it hasn’t arrived.</p>'+form('code','<label>One-time code<input required name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" maxlength="10"></label>','Continue')+btn('resend','Send another code')+btn('restart','Change email'));
 }
 if(cmd==='code'){
 const session=await request('/auth/v1/verify',{email,token:fd.get('code'),type:'email'},false);
 if(!session?.access_token)throw Error('Sign-in incomplete.');
 jwt=session.access_token;refreshToken=session.refresh_token;
 if(!staffPage){
   try{profile=await rpc('me')}catch(e){reset();throw e}
   if(profile.admin)return home();
   if(flow==='signup'&&profile.student){await home();$('notice').textContent='Your account already exists. Use Set or reset password after signing out.';return}
   return setPasswordPage();
 }
 return home();
 }
 if(cmd==='logout'){try{await request('/auth/v1/logout?scope=local',{})}finally{reset()}return}
 if(cmd==='apply'||cmd==='profileSave'){
   const details=Object.fromEntries(['stage','university','background','experience'].map(k=>[k,fd.get(k).trim()]));
   if(cmd==='apply')await rpc('apply',{...details,name:fd.get('name'),connection:fd.get('connection'),liberian:fd.has('liberian')});
   else await rpc('profile',details);
   await home();
   if(cmd==='profileSave')$('notice').textContent='Profile saved.';
   return;
 }
 if(['draft','advance','submit','exam'].includes(cmd)){
 const module=profile.student.completed+1,text=$('work').value.trim();
 if(cmd==='advance'&&text.length<20)throw Error('Write at least 20 characters in the assessed response box.');
 if(cmd==='advance'&&text.length>=20&&!confirm('Submit this response? You can read it later, but cannot edit it after submission.'))return;
 if(cmd==='submit'&&!confirm('Send this report and your responses to staff for review?'))return;
 await rpc(cmd==='exam'?'draft':cmd,{module,text});
 if(cmd==='draft'){profile.student.responses[module]=text;$('notice').textContent='Draft saved to your account.';return}
 if(cmd==='exam'){
 const result=await rpc('exam',{module,answers:exam.map((_,i)=>fd.get('q'+i))});
 await home(true);$('notice').textContent='Attempt score '+result.points+'/12. '+(result.points>=9?'Passed. Submit your report when ready.':'Review the notebooks and retry.');return;
 }
 await home(cmd==='advance');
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
document.addEventListener('change',e=>{
 if(e.target.id==='reveal')for(const input of e.target.form.querySelectorAll('input[autocomplete$="password"]'))input.type=e.target.checked?'text':'password';
});
document.addEventListener('click',e=>{const b=e.target.closest('button[data-cmd]');if(b)handle(b.dataset.cmd,b.dataset.id)});
document.addEventListener('submit',e=>{e.preventDefault();if(!e.target.dataset.cmd)return;handle(e.target.dataset.cmd,null,new FormData(e.target))});
if(window.addEventListener)window.addEventListener('pagehide',reset);
login();
if(!staffPage&&ready){
 if(location.hash==='#verify'||location.hash.startsWith('#verify/')){action('verify');if(location.hash.length>8)handle('lookup',location.hash.slice(8))}
 else if(location.hash==='#catalogue'||location.hash==='#apply')catalogueView();
 else if(location.hash==='#notebook')action('preview');
 else if(typeof landing==='function')landing();
}
