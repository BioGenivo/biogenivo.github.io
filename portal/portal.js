'use strict';
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const staffPage=document.body?.classList.contains('staff')===true;
const ready=/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(projectURL)&&/^sb_publishable_[\w-]+$/.test(publishableKey);
const title='Applied Bioinformatics and Genomics';
const moduleTitles=['Introduction to Bioinformatics','Molecular Biology and Genomics','Python for Life Sciences','Biological Databases','DNA and Protein Analysis','Alignment and BLAST','Next-Generation Sequencing','Transcriptomics','Applications in Liberia','Final Project and Assessment'];

function studentEntry(heading,content){
 if(staffPage)return view(heading,'<div class="entry">'+content+'</div>');
 if(typeof landing==='function')return landing(heading,content);
 return view(heading,content);
}
let jwt='',email='',profile=null,busy=false,refreshToken='';
const btn=(cmd,label,id='')=>'<button type="button" data-cmd="'+cmd+'" data-id="'+esc(id)+'">'+esc(label)+'</button>';
const form=(cmd,html,label)=>'<form data-cmd="'+cmd+'">'+html+'<button>'+label+'</button></form>';
function view(heading,body){
 $('nav').innerHTML=(jwt?btn('home','My learning')+(profile?.admin?btn('queue','Administration'):''):'')+btn('verify','Verify certificate')+(jwt?btn('logout','Sign out'):btn('home','Sign in'));
 if(!jwt&&!staffPage&&heading!=='Verify a certificate')$('nav').innerHTML=btn('verify','Verify certificate');
 if(!staffPage&&jwt&&profile?.student)$('nav').innerHTML=btn('profile','My profile')+$('nav').innerHTML;
 if(!staffPage&&!jwt&&ready)$('nav').innerHTML=btn('landing','Home')+btn('catalogue','Courses')+$('nav').innerHTML;
 if(staffPage)$('nav').innerHTML=jwt&&profile?.admin?btn('home','Dashboard')+btn('logout','Sign out'):'';
 if(!staffPage&&typeof guidePage==='function'&&flow==='signin')$('nav').innerHTML+=btn('guide','Student guide');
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
 jwt=next.access_token;refreshToken=next.refresh_token;remember();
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
function reset(){clearTimeout(saveTimer);if(!staffPage){tabData(sessionKey,null);tabData(draftKey,null)}roster=null;if(typeof moduleDrafts!=='undefined')moduleDrafts.forEach(d=>d.clear());refreshToken='';jwt='';email='';profile=null;login()}
let flow='signin';
const sessionKey='bgi.session.1',draftKey='bgi.draft.1';
function tabData(key,value){
 try{
   if(value===undefined)return JSON.parse(sessionStorage.getItem(key));
   if(value===null)sessionStorage.removeItem(key);
   else sessionStorage.setItem(key,JSON.stringify(value));
   return true;
 }catch{return false}
}
let saveTimer,writing=null;
function remember(){
 if(!staffPage&&profile&&jwt&&flow==='signin'&&location.hash&&typeof history!=='undefined')history.replaceState(null,'',location.pathname+location.search);
 if(!staffPage&&profile&&jwt&&refreshToken&&!profile.admin&&flow==='signin'&&typeof guidePage==='function')
   tabData(sessionKey,{jwt,email,refreshToken,study:!!$('lesson')?.dataset?.module});
}
function restoreDraft(){
 const d=tabData(draftKey),box=$('work'),s=profile?.student;
 if(!d||!box||!s||d.id!==s.id||d.module!==s.completed+1)return;
 if(d.base!==(s.responses[d.module]||'')){
   if(d.text.trim()===(s.responses[d.module]||'')){tabData(draftKey,null);return}
   $('draftStatus').textContent='Your account has a newer response. Check it before editing.';
   return;
 }
 box.value=d.text;
 scheduleDraft();
}
function scheduleDraft(){
 const s=profile?.student,box=$('work');
 if(!s||!box)return;
 const module=s.completed+1;
 clearTimeout(saveTimer);
 const cached=tabData(draftKey,{id:s.id,module,text:box.value,base:s.responses[module]||''});
 $('draftStatus').textContent=cached?'Saving your draft…':'Saving online. Keep this tab open.';
 saveTimer=setTimeout(()=>saveDraft().catch(()=>{}),900);
}
async function saveDraft(){
 clearTimeout(saveTimer);
 if(writing)await writing;
 const s=profile?.student,box=$('work');
 if(!s||!box||!profile.assessment)return;
 const module=s.completed+1,text=box.value.trim();
 const status=$('draftStatus');
 writing=(async()=>{
  try{
   if(text!==(s.responses[module]||''))await rpc('draft',{module,text});
   if(profile?.student!==s)return;
   s.responses[module]=text;
   if(box.value.trim()===text){
     tabData(draftKey,null);
     if(status)status.textContent='Draft saved to your account.';
   }else scheduleDraft();
  }catch(e){
   if(status)status.textContent='Not saved online. Reconnect and tap Save draft.';
   throw e;
  }
 })();
 try{await writing}finally{writing=null}
}
document.addEventListener('input',event=>{if(event.target.id==='work')scheduleDraft()});
if(window.addEventListener){
 window.addEventListener('online',()=>{if(tabData(draftKey)&&$('work'))saveDraft().catch(()=>{})});
 window.addEventListener('pageshow',e=>{if(e.persisted&&jwt)location.reload()});
}
async function resumeStudent(data){
 jwt=data.jwt;email=data.email;refreshToken=data.refreshToken;
 try{await home(data.study)}
 catch(e){
   if(!jwt)return;
   view('Reconnect to your course','<p>Check your connection and try again.</p>'+btn('home','Retry')+btn('logout','Sign out'));
 }
}
function exportRoster(){
 const csvCell=value=>{
   let v=String(value??'').replace(/[\r\n]+/g,' ');
   if(/^\s*[=+@-]|^\t/.test(v))v="'"+v;
   return '"'+v.replaceAll('"','""')+'"';
 };
 const lines=[['Student','Email','County or diaspora','Institution','Modules finished','Sections finished in current module','Last activity','Status','Rating out of 5'],...roster.filtered.map(r=>[r.name,r.email,r.connection,r.university,r.completed,r.section_done,r.last_activity,r.status,r.rating])];
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob(['\ufeff'+lines.map(row=>row.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
 a.download='BioGenivo-'+roster.group+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}

const emailField=()=>'<label>Email address<input required type="email" name="email" autocomplete="email" autocapitalize="none" spellcheck="false" value="'+esc(email)+'" placeholder="you@example.com"></label>';
const passField=(label,name,existing=false)=>'<label>'+label+'<input required type="password" name="'+name+'" autocomplete="'+(existing?'current-password':'new-password')+'" '+(existing?'':'minlength="12" maxlength="128"')+'></label>';
const showPass='<label class="reveal"><input type="checkbox" id="reveal"> Show password</label>';
function studentLogin(){
 flow='signin';
 const intro=staffPage?'<p>Use your designated staff email and password. If you previously used a code, select Set or reset password once.</p>':'<div class="switcher">New to BioGenivo? '+btn('signup','Sign up')+'</div>';
 studentEntry(staffPage?'Administrator sign in':'Student sign in',intro+form('passwordLogin',emailField()+passField('Password','password',true)+showPass,'Sign in')+btn('recover','Set or reset password'));
}
function startEmail(mode){
 flow=mode;
 const signup=!staffPage&&mode==='signup';
 studentEntry(signup?'Create an account':'Set or reset password','<p>'+(signup?'For Liberians at home and abroad. Verify your email once, create a password and complete a short application. Return with your email and password.':'Enter your registered email. We’ll send one code to verify your identity. After setup, sign in with your password.')+'</p>'+form('otp',emailField(),'Send verification code')+btn('restart','Back to sign in'));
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
 view('Apply for enrolment','<p>Signed in as '+esc(email)+'. All accepted students in the first cohort receive a full tuition scholarship. There is no application limit. Staff review your application before you can begin. You can finish the four-week course early.</p>'+form('apply','<fieldset><legend>About you</legend><label>Full name for your certificate<input name="name" autocomplete="name" required minlength="2" maxlength="80"></label>'+choices('connection','County in Liberia or diaspora',counties)+'</fieldset>'+education()+'<p>Read the <a href="#guide" target="_blank" rel="noopener">student guide and policies</a> before applying.</p><label class="reveal"><input type="checkbox" required name="liberian"> I confirm I am Liberian.</label><p>Staff can review your email, scores and submissions. Anyone with your certificate ID can check its status, date and initials. For corrections or deletion, contact biogenivo@gmail.com.</p>','Request enrolment'));
}

function login(){
 if(ready)return studentLogin();
 view('Student sign in','<p>Registration is closed.</p>');
 if(!ready)$('nav').innerHTML='';
}
function assessmentMarkup(s,m,task){
 const passed=s.best>=9;
 let html='<section class="assessed" id="assessment" tabindex="-1"><span class="kicker">Module '+m+' · Required</span><h2>'+(m===10?'Short project brief':'One quick question')+'</h2>'+(s.feedback?'<p>Reviewer feedback</p><pre>'+esc(s.feedback)+'</pre>':'')+'<label for="work">'+esc(task.prompt)+'</label><textarea id="work" rows="'+(m===10?5:3)+'" maxlength="4000">'+esc(s.responses[m])+'</textarea><small>'+(m===10?'At least 100 characters.':'One sentence is enough. Use at least 20 characters.')+' Written answers save automatically while online.</small><small role="status" id="draftStatus"></small><div class="actions">'+btn('draft','Save draft')+(m<10?btn('advance','Submit and continue'):passed?btn('submit','Submit project for review'):'')+'</div></section>';
 if(m===10&&!passed)html+=form('exam','<h2>Final check</h2><p>Answer 3 of 4 correctly to pass. Each question is worth 3 points. You can try again.</p>'+task.items.map(([q,choices],i)=>'<fieldset><legend>'+(i+1)+'. '+esc(q)+'</legend>'+choices.map((a,j)=>'<label><input type="radio" required name="q'+i+'" value="'+j+'"> '+esc(a)+'</label>').join('')+'</fieldset>').join(''),'Save and grade');
 return html;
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
 remember();
 if(profile.admin&&!s)return view('Staff account','<section><p>Use a separate student email for enrolment. Staff cannot approve their own application.</p>'+btn('queue','Open administration')+'</section>');
 if(!s)return application();
 if(s.status!=='approved')return view('Enrolment '+s.status,'<section><h2>'+esc(s.full_name)+'</h2><p>'+({pending:'Your application is awaiting staff approval. Return here to check your status.',declined:'Your application was declined. Contact the Institute if you need to correct your details.',suspended:'Your access is paused. Contact the Institute for assistance.'}[s.status]||'Review in progress.')+'</p><p>Contact biogenivo@gmail.com for help with your application. Never email identity documents.</p>'+btn('home','Refresh status')+'</section>');
 if(typeof guidePage==='function'&&s.oriented===false&&!s.completed&&!s.submitted)return guidePage(true);
 if(typeof dashboard==='function'&&(!study||s.submitted||profile.credential||s.completed>=10))return dashboard(s);
 const m=s.completed+1;
 let body='<section class="course"><h2>'+title+'</h2><p>'+esc(s.full_name)+' · '+s.completed+' of 10 modules complete</p><progress aria-label="Modules completed" max="10" value="'+s.completed+'"></progress><p>Best final score '+(s.best==null?'pending':s.best+'/12')+'</p></section>';
 body+='<details class="outline"><summary>Course outline · 10 modules</summary>'+moduleTitles.map((name,i)=>i<s.completed?btn('read','✓ '+(i+1)+'. '+name,i+1):'<p>'+(i+1)+'. '+name+(i===s.completed?' · '+(s.submitted?'In review':'Current'):'')+'</p>').join('')+'</details>';
 if(profile.credential)body+='<section>'+ (profile.credential.revoked?'Certificate revoked.':btn('certificate','View certificate'))+'</section>';
 else if(s.submitted)body+='<section>Project submitted for staff review. '+btn('home','Check decision')+'</section>';
 else{
 body+='<div class="lessonbar"><span class="kicker">Module '+m+' of 10</span><span id="stepCount"></span></div><div id="lesson" data-module="'+m+'"></div><div id="endWork"></div>';
 if(profile.assessment)body=body.replace('<div id="endWork"></div>','<div id="endWork">'+assessmentMarkup(s,m,profile.assessment)+'</div>');
 }
 body+=Object.entries(s.responses).filter(([i])=>Number(i)<=s.completed||s.submitted).map(([i,t])=>'<details><summary>Module '+Number(i)+' response</summary><pre>'+esc(t)+'</pre></details>').join('');
 view('My learning',body);
 if(!profile.credential&&!s.submitted&&typeof drawLesson==='function')drawLesson(m);
 remember();restoreDraft();
}
const groups={pending:'Pending',approved:'Approved',suspended:'Suspended',declined:'Declined'};
let roster=null;
function rosterState(rows){
 return {rows,group:rows.some(r=>r.status==='pending')?'pending':'approved',query:'',page:0,sort:'recent',filter:'all'};
}
function outcome(r){
 return r.code?(r.revoked?'Revoked':'Certified'):r.submitted?'Review due':r.completed||r.section_done||r.best!=null?'In progress':'Not started';
}
function pill(label){
 return '<span class="badge '+(label==='Certified'||label==='Approved'?'positive':label==='Review due'||label==='Pending'?'waiting':'')+'">'+esc(label)+'</span>';
}
function tableContent(){
 const {group,query,sort,filter,rows}=roster;
 const terms=query.trim().toLowerCase().split(/\s+/);
 const matches=rows.filter(r=>r.status===group&&(filter==='all'||outcome(r)===filter)&&terms.every(t=>
 [r.name,r.email,r.connection,r.university,r.background].some(v=>String(v||'').toLowerCase().includes(t))));
 if(sort==='name')matches.sort((a,b)=>a.name.localeCompare(b.name));
 if(sort==='progress')matches.sort((a,b)=>b.completed-a.completed);
 roster.filtered=matches;
 const size=12;
 roster.page=Math.min(Math.max(0,roster.page),Math.max(0,Math.ceil(matches.length/size)-1));
 const start=roster.page*size;
 const info=group==='pending'||group==='declined';
 const labels=info?['Student','County / diaspora','Institution','Background','Actions']:['Student','County / diaspora','Progress','Assessment','Actions'];
 const empty=!rows.length?'No applications yet.':query||filter!=='all'?'No matches. Try another search or filter.':'No '+groups[group].toLowerCase()+' students.';
 const result=matches.slice(start,start+size).map(r=>{
 const cells=['<strong>'+esc(r.name)+'</strong><small>'+esc(r.email)+'</small>',esc(r.connection),
 info?esc(r.university||'Not provided'):'<span>'+Number(r.completed)+' / 10 modules</span><progress aria-label="Modules complete" max="10" value="'+Number(r.completed)+'"></progress><small>'+Number(r.section_done||0)+' sections · '+esc(r.last_activity?.slice(0,10)||'')+'</small>',
 info?esc(r.background||'Not provided'):pill(outcome(r))+(r.best==null?'':'<small>Best score '+Number(r.best)+'/12</small>'),
 '<button type="button" data-cmd="manage" data-id="'+esc(r.id)+'" aria-label="'+(group==='pending'?'Review ':'Manage ')+esc(r.name)+'">'+(group==='pending'?'Review':'Manage')+' →</button>'];
 return '<tr>'+cells.map((v,i)=>'<td data-label="'+labels[i]+'">'+v+'</td>').join('')+'</tr>';
 }).join('');
 return (matches.length?'<table aria-label="'+groups[group]+' students"><thead><tr>'+labels.map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+result+'</tbody></table>':'<p class="empty">'+empty+'</p>')+
 '<div class="pager"><small role="status">'+(matches.length?(start+1)+'–'+Math.min(start+size,matches.length)+' of '+matches.length:'0 results')+'</small><div>'+(start?btn('rosterPage','Previous',roster.page-1):'')+(start+size<matches.length?btn('rosterPage','Next',roster.page+1):'')+'</div></div>';
}
function showRoster(){
 const {rows,group,filter,sort,query}=roster;
 const options=(list,choice)=>Object.entries(list).map(([k,v])=>'<option value="'+k+'"'+(k===choice?' selected':'')+'>'+v+'</option>').join('');
 const tabs=Object.entries(groups).map(([key,label])=>'<button type="button" data-cmd="group" data-id="'+key+'" aria-pressed="'+(key===group)+'">'+label+' <b>'+rows.filter(r=>r.status===key).length+'</b></button>').join('');
 const details=group==='approved'||group==='suspended';
 const filters=Object.fromEntries(['Not started','In progress','Review due','Certified','Revoked'].map(v=>[v,v]));
 view('Enrolment and assessment','<div class="roster"><div class="rosterTop"><span>'+title+'</span>'+btn('queue','Refresh')+btn('export','Export filtered CSV')+'</div>'+
 '<div class="groups" role="group" aria-label="Enrolment status">'+tabs+'</div>'+
 '<div class="directory"><div class="tools"><input type="search" aria-label="Search students" id="findStudent" placeholder="Search name, email, county or school" autocomplete="off" value="'+esc(query)+'">'+
 (details?'<select id="filterResults" aria-label="Assessment filter">'+options({all:'All assessments',...filters},filter)+'</select>':'')+
 '<select id="sortResults" aria-label="Sort students">'+options({recent:'Last updated',name:'Name A–Z',...(details?{progress:'Most progress'}:{})},sort)+'</select></div>'+
 '<div id="rosterRows">'+tableContent()+'</div></div></div>');
}
async function queue(){
 const rows=await rpc('queue');
 if(roster)roster.rows=rows;else roster=rosterState(rows);
 showRoster();
}
function manageStudent(r){
 const fields=[['Email',r.email],['Last activity',r.last_activity?.slice(0,10)],['Course rating',r.rating?r.rating+' / 5':'Pending'],['County or diaspora',r.connection],['Institution',r.university],['Education / work',r.stage],['Background',r.background],['Bioinformatics experience',r.experience]];
 const active=r.status==='approved',pending=r.status==='pending';
 let controls=active?btn('suspend','Suspend access',r.id):btn('approve',pending?'Approve eligibility':r.status==='suspended'?'Restore access':'Approve application',r.id);
 if(pending)controls+=btn('decline','Decline application',r.id);
 const grades=r.submitted&&!r.code&&active?btn('review','Review submissions',r.id):'';
 const award=r.code&&!r.revoked?btn('revoke','Revoke certificate',r.id):'';
 view('Student record','<div class="roster">'+btn('backRoster','← Back to '+groups[r.status])+
 '<div class="record"><section><h2>'+esc(r.name)+'</h2>'+pill(groups[r.status])+'<dl>'+fields.map(([k,v])=>'<dt>'+k+'</dt><dd>'+esc(v||'Not provided')+'</dd>').join('')+'</dl></section>'+
 '<div><section><h2>Enrolment access</h2><p>'+(pending?'Check eligibility before approving. A county selection alone does not establish citizenship.':active?'Suspending access preserves coursework and moves this student to Suspended.':r.status==='suspended'?'Restore access to let this student continue from their saved progress.':'This application was declined. You can reconsider it here.')+'</p>'+controls+'</section>'+
 '<section><h2>Coursework</h2><p>'+Number(r.completed)+' of 10 modules complete · '+(r.best==null?'Exam not taken':'Best score '+Number(r.best)+'/12')+'</p>'+pill(outcome(r))+grades+(award?'<p>Suspending access leaves the certificate valid.</p>'+award:'')+'</section></div></div></div>');
}
function rosterInput(e){
 if(!roster||!$('rosterRows'))return;
 const field={findStudent:'query',filterResults:'filter',sortResults:'sort'}[e.target.id];
 if(!field)return;
 roster[field]=e.target.value;roster.page=0;
 $('rosterRows').innerHTML=tableContent();
}
document.addEventListener('input',rosterInput);
async function action(cmd,id,fd){
 if(['guide','home','logout','verify','queue','read','profile','draft','submit','advance','exam'].includes(cmd)&&$('work')&&profile?.assessment){
   try{await saveDraft()}catch(e){if(cmd!=='logout')throw e}
 }
 if(cmd==='guide')return guidePage(!!profile?.student&&profile.student.status==='approved');
 if(cmd==='orient'){await rpc('orientation',{reminders:fd.has('reminders')});return home()}
 if(cmd==='rate'){await rpc('rate',{rating:fd.get('rating'),comment:fd.get('comment')});await home();$('notice').textContent='Thank you for your feedback.';return}
 if(cmd==='export'&&profile?.admin&&roster?.filtered)return exportRoster();
 if(['home','logout','verify','queue','read','profile','guide'].includes(cmd)&&!staffPage&&profile?.student&&$('work')?.value!==undefined&&$('work').value.trim()!==(profile.student.responses[profile.student.completed+1]||'').trim()&&!confirm('Leave without saving your response?'))return;
 if(cmd==='study'&&jwt)return home(true);
 if(cmd==='landing'&&!jwt)return landing();
 if(cmd==='preview'&&!jwt){
   view('Try a lesson','<p>Module 1 preview · Sign in to save assessed work.</p><div id="lesson"></div><section id="lessonEnd"><h2>Ready to save your progress?</h2>'+btn('signup','Sign up')+btn('home','Student sign in')+'</section>');
   $('nav').innerHTML=btn('landing','Back to Institute')+btn('home','Sign in');
   return drawLesson(1);
 }
 if((cmd==='signup'&&!staffPage)||cmd==='recover')return startEmail(cmd);
 if(cmd==='passwordLogin'){
   email=fd.get('email').trim();
   const session=await request('/auth/v1/token?grant_type=password',{email,password:fd.get('password')},false);
   if(!session?.access_token)throw Error('Sign-in incomplete.');
   jwt=session.access_token;refreshToken=session.refresh_token;
   try{return await home()}catch(e){reset();throw e}
 }
 if(cmd==='passwordSave'){
   if(!jwt||!['signup','recover'].includes(flow)||(staffPage&&!profile?.admin))throw Error('Verify your email before setting a password.');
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
 return studentEntry('Check your email','<p>Enter the latest code sent to <strong>'+esc(email)+'</strong>. Check spam if it hasn’t arrived.</p>'+form('code','<label>One-time code<input required name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" maxlength="10"></label>','Continue')+btn('resend','Send another code')+btn('restart','Change email'));
 }
 if(cmd==='code'){
 const session=await request('/auth/v1/verify',{email,token:fd.get('code'),type:'email'},false);
 if(!session?.access_token)throw Error('Sign-in incomplete.');
 jwt=session.access_token;refreshToken=session.refresh_token;
 if(flow==='recover'||!staffPage){
   try{profile=await rpc('me')}catch(e){reset();throw e}
   if(staffPage&&!profile.admin){
     await request('/auth/v1/logout?scope=local',{},true,false).catch(()=>{});
     reset();throw Error('This account does not have administrator access.');
   }
   if(profile.admin&&flow!=='recover')return home();
   if(flow==='signup'&&profile.student){await home();$('notice').textContent='Your account already exists. Use Set or reset password after signing out.';return}
   return setPasswordPage();
 }
 return home();
 }
 if(cmd==='logout'){if(!staffPage)tabData(sessionKey,null);try{await request('/auth/v1/logout?scope=local',{})}finally{reset()}return}
 if(cmd==='apply'||cmd==='profileSave'){
   const details=Object.fromEntries(['stage','university','background','experience'].map(k=>[k,fd.get(k).trim()]));
   if(cmd==='apply')await rpc('apply',{...details,name:fd.get('name'),connection:fd.get('connection'),liberian:fd.has('liberian')});
   else await rpc('profile',details);
   await home();
   if(cmd==='profileSave')$('notice').textContent='Profile saved.';
   return;
 }
 if(cmd==='finishSection'){
   const host=$('lesson'),s=profile.student,module=s.completed+1;
   const progress=await rpc('finish_section',{module,step:Number(id)});
   if(host!==$('lesson'))return;
   s.section_done=progress.done;
   if(progress.assessment){
     profile.assessment=progress.assessment;
     $('endWork').innerHTML=assessmentMarkup(s,module,progress.assessment);
   }
   host.showProgress();
   return;
 }
 if(['draft','advance','submit','exam'].includes(cmd)){
 if(!profile.assessment)throw Error('Finish the lesson first.');
 const module=profile.student.completed+1,text=$('work').value.trim();
 if(cmd==='advance'&&text.length<20)throw Error('Write at least 20 characters in the assessed response box.');
 if(cmd==='advance'&&text.length>=20&&!confirm('Submit this response? You can read it later, but cannot edit it after submission.'))return;
 if(cmd==='submit'&&text.length<100)throw Error('Write at least 100 characters in the brief.');
 if(cmd==='submit'&&!confirm('Send this report and your responses to staff for review?'))return;
 if(cmd==='advance'||cmd==='submit'){await rpc(cmd,{module,text});tabData(draftKey,null)}
 if(cmd==='draft'){profile.student.responses[module]=text;$('notice').textContent='Draft saved to your account.';return}
 if(cmd==='exam'){
 const result=await rpc('exam',{module,answers:profile.assessment.items.map((_,i)=>fd.get('q'+i))});
 await home(true);$('assessment')?.scrollIntoView();$('notice').textContent='Attempt score '+result.points+'/12. '+(result.points>=9?'Passed. Submit your report when ready.':'Review the notebooks and retry.');return;
 }
 await home(cmd==='advance');
 if(cmd==='advance')$('notice').textContent='Module '+module+' saved. You can now start Module '+(module+1)+'.';
 return;
 }
 if(cmd==='queue')return queue();
 if(cmd==='group'&&roster&&Object.hasOwn(groups,id)){
  roster={...rosterState(roster.rows),group:id};return showRoster();
 }
 if(cmd==='rosterPage'&&roster){roster.page=Number(id);return showRoster()}
 if(cmd==='backRoster'&&roster)return showRoster();
 if(cmd==='manage'&&roster){
  const row=roster.rows.find(r=>r.id===id);
  return row?manageStudent(row):queue();
 }
 if(cmd==='review'){
 const s=await rpc('review',{id});
 return view('Review coursework',btn('manage','← Student record',id)+'<p>'+esc(s.full_name)+' · '+s.best+'/12</p>'+Object.entries(s.responses).sort(([a],[b])=>a-b).map(([n,t])=>'<article><h2>Module '+Number(n)+'</h2><p>'+esc(s.prompts?.[n-1]||'Submitted response')+'</p><pre>'+esc(t)+'</pre></article>').join('')+(s.course_comment?'<section><h2>Course feedback</h2><p>'+esc(s.course_comment)+'</p></section>':'')+'<section><p>Review each response against the question assigned. Accept earlier equivalent coursework. Check duplicate handling, both garden percentages and one limitation in the brief.</p><input type="hidden" id="revision" value="'+esc(s.revision)+'">'+btn('issue','Approve work and issue certificate',id)+'<label>Revision request<textarea maxlength="1000" id="feedback"></textarea></label>'+btn('return','Return for revision',id)+'</section>');
 }
 if(['approve','suspend','decline','return','issue','revoke'].includes(cmd)){
 const row=roster?.rows.find(r=>r.id===id);
 if(!row)return queue();
 const label={approve:row.status==='suspended'?'Restore course access for':'Approve enrolment and send an acceptance email to',suspend:'Suspend course access for',decline:'Decline the application from',return:'Return the project for revision to',issue:'Issue a certificate to',revoke:'Revoke the certificate for'}[cmd];
 if(!confirm(label+' '+row.name+' ('+row.email+')?'))return;
 await rpc(cmd,{id,text:$('feedback')?.value,revision:$('revision')?.value});
 const next={approve:'approved',decline:'declined',suspend:'suspended'}[cmd];
 if(next){roster={...rosterState([]),group:next}}
 await queue();
 $('notice').textContent=row.name+' · '+(next?groups[next]:{issue:'Certificate issued',return:'Revision requested',revoke:'Certificate revoked'}[cmd]);
 return;
 }
 if(cmd==='certificate'){
 const c=profile.credential;
 if(!c||c.revoked)return home();
 if(typeof showAward==='function')return showAward(c,profile.student.full_name);
 return view('Certificate','<section class="paper"><h2>BioGenivo Institute</h2><p>Certificate of completion</p><strong>'+esc(profile.student.full_name)+'</strong><p>completed</p><h2>'+title+'</h2><p>Issued '+esc(c.issued)+'</p><p>'+esc(c.code)+'</p><p>'+'<a href="https://biogenivo.github.io/institute/#verify/'+esc(c.code)+'">Verify this certificate</a> · Use the ID above in the Institute registry.'+'</p><small>Institute course completion only. No academic credit or professional licence.</small></section>'+btn('print','Print or save PDF'));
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
if(window.addEventListener)window.addEventListener('pagehide',()=>{if(staffPage)reset()});
if(staffPage||!ready||typeof landing!=='function')login();
else{
 if(location.hash==='#guide')guidePage();
 else if(location.hash==='#verify'||location.hash.startsWith('#verify/')){action('verify');if(location.hash.length>8)handle('lookup',location.hash.slice(8))}
 else if(location.hash==='#catalogue'||location.hash==='#apply')catalogueView();
 else if(location.hash==='#notebook')action('preview');
 else if(tabData(sessionKey)?.jwt)resumeStudent(tabData(sessionKey));
 else if(typeof landing==='function')landing();
}
