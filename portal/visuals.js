'use strict';
const icons=[
'M3 5h6l3 2 3-2h6v14h-6l-3 2-3-2H3z M12 7v14',
'M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16',
'M8 15l-1 7 5-3 5 3-1-7 M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M9 9l2 2 4-4'];
const paths=[icons[0],icons[1],'M3 20h18M5 17V9h3v8zm6 0V4h3v13zm6 0v-5h3v5z','M4 3c0 10 16 8 16 18M20 3c0 10-16 8-16 18M6 6h12M6 18h12M9 10h6M9 14h6','M6 3h12v18H6zM9 8h6M9 12h6M9 16h3',icons[2],'M4 21v-2a8 6 0 0 1 16 0v2M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0','M3 5h18v14H3zM3 6l9 7 9-7'];
const glyph=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="glyph"><path d="'+paths[i]+'"/></svg>';
const learningStages=['Foundations','Python','Data tools','Genomics','Project','Certificate'];
const milestones=[0,2,3,5,9,10];
function track(count,mini=false){
 return '<div class="milestones">'+learningStages.map((name,i)=>{
 const style=count>=milestones[i+1]?'done':count>=milestones[i]?'now':'later';
 const inner='<b>'+glyph(i)+'</b><span>'+name+'</span>';
 return mini?'<div class="stage '+style+'">'+inner+'</div>':'<button class="stage '+style+'" type="button" data-cmd="jump" data-id="'+(i===5?'award':'unit'+(milestones[i]+1))+'">'+inner+'</button>';
 }).join('')+'</div>';
}
function landing(heading='',content=''){
 // Keep the logo, laptop and footer mounted while the left panel changes.
 if(!$('gatePanel')){
 view('BioGenivo Institute','');
 $('nav').innerHTML='';
 $('main').innerHTML=`<div class="gate">
 <div class="gateleft"><div class="gatebox">
 <h1><img src="../assets/institute.svg" alt="BioGenivo Institute"></h1>
 <p class="programme">${title}</p>
 <div id="gatePanel"></div></div>
 <div class="gatefoot"><span id="gateHome"></span><span id="gateLinks">${btn('catalogue','Courses')} · ${btn('verify','Verify certificate')} · ${btn('guide','Student guide')}</span><br>Student access for Liberians at home and abroad<div class="bg-social" role="group" aria-label="Follow BioGenivo"><a href="https://www.instagram.com/biogenivo?lqvp=ZDI4M2Fxb3BuM2oy" target="_blank" rel="noopener noreferrer"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.7" r="1.25"/></svg>Instagram</a><a href="https://www.linkedin.com/company/biogenivo/" target="_blank" rel="noopener noreferrer"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="5" r="2.1"/><path d="M3 9h4v12H3zm6.5 0h3.7v1.6a4.2 4.2 0 0 1 3.8-2c3.3 0 4.3 2.1 4.3 5.5V21h-4v-6.3c0-1.5-.2-2.8-1.9-2.8-1.8 0-2 1.4-2 2.8V21H9.5z"/></svg>LinkedIn</a><a href="https://www.facebook.com/share/1DggmrZXG4/" target="_blank" rel="noopener noreferrer"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.6 9.87v-7H8v-2.9h2.4V9.8c0-2.6 1.5-4 3.9-4 .9 0 1.8.1 2.3.2v2.6h-1.4c-1.2 0-1.6.7-1.6 1.6V12h2.8l-.5 2.9h-2.3v7A10 10 0 0 0 22 12Z"/></svg>Facebook</a></div></div></div>
 <div class="gateart" aria-hidden="true">
 <svg class="trail" viewBox="0 0 500 780" preserveAspectRatio="xMidYMid slice"><path d="M-35 72C130 8 203 257 90 175S339 -26 395 148S323 379 449 358S452 226 387 352S553 706 344 696S72 585 76 695S329 779 348 582"/></svg>
 ${[1,3,0,5,2].map(i=>glyph(i)).join('')}
 <div class="device"><div class="display"><div class="mockbar">BioGenivo <span>My learning</span></div>
 <strong>Applied Bioinformatics and Genomics</strong>${track(2,true)}
 <div class="miniunits">${moduleTitles.slice(0,4).map((name,i)=>'<div><small>0'+(i+1)+'</small><strong>'+name+'</strong><div class="cover cover'+(i+1)+'"></div><b>'+(i<2?'Review':'Start module')+'</b></div>').join('')}</div></div><div class="base"></div></div>
 </div></div>`;
 }
 const panel=$('gatePanel');
 panel.className=heading?'signPanel':'welcome';
 panel.innerHTML=heading?'<h2 tabindex="-1">'+esc(heading)+'</h2>'+content:`<p>Learn bioinformatics with hands-on Python notebooks and real-world questions from Liberia.</p><strong>Full tuition scholarship · 4 weeks · Self‑paced</strong>
 ${btn('home','Sign in with email and password')}${btn('preview','Try a lesson')}
 <div>New to BioGenivo? ${btn('signup','Create an account')}</div>`;
 $('gateHome').innerHTML=heading&&!jwt?btn('landing','Home')+' · ':'';
 $('gateLinks').hidden=!!jwt;
 $('notice').textContent='';
 window.scrollTo(0,0);
 if(heading)panel.querySelector('h2').focus({preventScroll:true});
}
const desc=[
'Read a DNA sequence and calculate its GC content.',
'Follow the path from DNA to RNA and protein.',
'Use Python to study rice leaf measurements.',
'Find a reference sequence and record its version.',
'Interpret ambiguous letters in biological records.',
'Compare alignment identity and query coverage.',
'Assess the depth and breadth of sequencing reads.',
'Compare RNA measurements across rice plants.',
'Connect specimen records from two school gardens.',
'Audit the garden archive and submit a research brief.'];
function dashboard(s){
 const n=s.completed,cert=profile.credential,valid=cert&&!cert.revoked;
 const menu=(action,icon,name,id='')=>'<button data-cmd="'+action+'" data-id="'+id+'">'+glyph(icon)+name+'</button>';
 const side=menu('home',0,'My learning')+menu('guide',0,'Orientation & help')+menu('profile',6,'My profile')+menu('jump',4,'Submissions','history')+menu('jump',5,'Certificate','award')+menu('verify',3,'Verify certificate')+'<a href="mailto:biogenivo@gmail.com">'+glyph(7)+'Contact</a>';
 const cards=moduleTitles.map((name,i)=>{
  const done=i<n,current=i===n&&!s.submitted,draft=!!s.responses[i+1]||(current&&s.section_done>0),review=i===n&&s.submitted;
  const status=done?'Completed':review?'In review':current?(draft?'In progress':'Up next'):'Locked';
  return `<article id="unit${i+1}" class="unit ${current?'current':''}"><div class="unitnum"><span>${String(i+1).padStart(2,'0')}</span><small>${status}</small></div><h3>${name}</h3><p>${desc[i]}</p><div class="cover cover${i+1}"></div>
  ${done?btn('read','Review module',i+1):current?btn('study',draft?'Continue module':'Start module'):(review?btn('home','Check decision'):'<small>Complete module '+i+' to unlock</small>')}</article>`;
 }).join('');
 const award=valid?`<div><span class="kicker">Congratulations</span><h2>You earned your certificate!</h2><p>Your project has been approved. Open your certificate to print or save a PDF.</p>${btn('certificate','View certificate')}</div><div class="miniCert">${glyph(5)}<h3>BioGenivo Institute</h3>Certificate of completion<strong>${esc(s.full_name)}</strong>${title}<small>Issued ${esc(cert.issued)}</small></div>`:
 '<div><h2>Certificate</h2><p>'+(cert?'Certificate revoked. Contact the Institute for help.':s.submitted?'Project submitted for staff review.':'Complete all ten modules, score at least 9/12 and receive staff approval for your final project.')+'</p></div>'+glyph(5);
 view('My learning','');
 $('nav').innerHTML='<span class="who">'+glyph(6)+esc(s.full_name)+'</span>'+btn('logout','Sign out');
 $('main').innerHTML=`<div class="workspace"><aside class="rail">${side}</aside><div class="journey">
 <div class="dashhead"><div><span class="kicker">My learning</span><h1>${title}</h1></div>${valid?btn('jump','See achievement','award'):n===10?'':s.submitted?btn('jump','Review status','award'):btn('study',n||s.section_done||s.responses[1]?'Resume course →':'Begin course →')}</div>
 <div class="stats"><span>${n} of 10 modules complete</span><span>${s.best==null?'4 weeks · Self-paced':'Best score '+s.best+'/12'}</span></div>
 ${track(n)}
 ${s.submitted||cert?'<section id="award" class="award">'+award+'</section>':''}
 <div class="modules">${cards}</div>
 ${s.submitted||cert?courseSurvey(s):''}
 <section id="history"><h2>Submissions</h2>${Object.entries(s.responses).filter(([i])=>Number(i)<=n||s.submitted).map(([i,t])=>'<details><summary>Module '+Number(i)+' · '+moduleTitles[i-1]+'</summary><pre>'+esc(t)+'</pre></details>').join('')||'Your submitted responses will appear here.'}</section>
 ${!s.submitted&&!cert?'<section id="award" class="award">'+award+'</section>':''}
 </div></div>`;
}
function lessonFigure(m){
 const ink='#183d3b',teal='#287365',mint='#a6d7c8',light='#deece8';
 const label=(x,y,t,size=13,c=ink)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="middle" font-weight="600">${t}</text>`;
 const box=(x,y,w,h,color,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
 const tile=(x,y,w,t,dark=false)=>box(x,y,w,34,dark?teal:light)+label(x+w/2,y+22,t,14,dark?'white':ink);
 const blocks=(chars,y,highlight)=>[...chars].map((a,i)=>tile(12+i*336/chars.length,y,336/chars.length-4,a,highlight.includes(a))).join('');
 const bar=(y,t,percent,text)=>label(35,y+17,t)+box(68,y,214,25,light)+box(68,y,2.14*percent,25,teal)+label(315,y+17,text);
 const rows=(y,depth)=>depth.map((n,i)=>box(92+i*31,y,26,38,light)+box(92+i*31,y+38-n*9,26,n*9,teal,2)+label(105+i*31,y+54,n,12)).join('');
 let q,art,tip,answer;
 switch(m){
 case 1:
 q='How much of this DNA is G or C?';
 art=label(180,22,'A short DNA sequence')+blocks('GACTGCGT',40,'GC')+box(16,102,328,14,light)+box(16,102,205,14,teal)+label(180,142,'Count the dark tiles, then divide by eight.');
 tip='Calculate the GC percentage';answer='Five of eight bases are G or C. That gives 5 ÷ 8 × 100 = 62.5%.';break;
 case 2:
 q='What changes when DNA is transcribed?';
 art=label(180,18,'Coding DNA · 5′ to 3′')+blocks('ATGGCT',26,'T')+label(180,95,'Messenger RNA · 5′ to 3′')+blocks('AUGGCU',105,'U');
 tip='Compare the highlighted bases';answer='The RNA matches this coding strand except that U takes the place of T. The other DNA strand serves as the template.';break;
 case 3:
 q='Should a missing measurement count as zero?';
 art=[12.5,14,null,15.5].map((n,i)=>label(54+i*84,144,'A0'+(i+1))+(n?box(30+i*84,120-n*5,48,n*5,teal):"")+label(54+i*84,108-(n||1)*5,n?n+' cm':'Missing',12)).join('');
 tip='Find the average length';answer='Three leaves were measured. Divide 42 cm by 3 to get 14 cm. Dividing by 4 would incorrectly treat A03 as zero.';break;
 case 4:
 q='Which part identifies the exact sequence version?';
 art=tile(45,44,209,'NM_000518')+tile(258,44,55,'.5',true)+label(149,107,'Accession')+label(285,107,'Version');
 tip='Read this identifier';answer='The suffix .5 identifies sequence version 5. Keep the entire identifier when recording your source.';break;
 case 5:
 q='Does N always mean the same thing?';
 art=label(83,28,'DNA')+label(273,28,'Protein')+['A','C','N'].map((x,i)=>tile(12+i*48,50,44,x,i===2)+tile(204+i*48,50,44,x,i===2)).join('')+label(83,117,'Unknown base')+label(273,117,'Asparagine');
 tip='Why context matters';answer='An identical string can describe different molecules. Check the record type before interpreting its letters.';break;
 case 6:
 q='Which hit covers more of the query?';
 art=label(180,18,'Share of the full query aligned')+bar(35,'Hit A',20,'20%')+bar(77,'Hit B',90,'90%')+label(180,134,'Identity within the alignment: A 100% · B 90%',12);
 tip='Compare coverage and identity';answer='B covers 90 of 100 positions. A matches perfectly across just 20 positions. Percent identity alone leaves out the alignment length.';break;
 case 7:
 q='Can the same mean hide gaps?';
 art=label(44,34,'Team A')+rows(8,[2,2,2,2,2,2,2,2])+label(44,112,'Team B')+rows(86,[4,4,4,4,0,0,0,0]);
 tip='Count positions with at least one observation';answer='Both average 2 observations per position. Team A covers all eight positions. Team B covers four, giving 50% breadth.';break;
 case 8:
 q='What else changed besides sunlight?';
 art=label(88,28,'Morning')+label(272,28,'Afternoon')+tile(10,48,156,'Shaded leaves')+tile(194,48,156,'Sunlit leaves',true)+label(88,116,'No sunlit group',12)+label(272,116,'No shaded group',12);
 tip='Spot the missing comparison';answer='Light and collection time changed together. We cannot separate their effects. Compare both groups at the same time of day.';break;
 case 9:
 q='How do we combine unequal groups?';
 art=label(180,18,'Specimens linked to a record')+bar(32,'A',80,'16 / 20')+bar(75,'B',90,'9 / 10')+label(180,137,'Add the counts before dividing.');
 tip='Calculate the combined percentage';answer='25 of 30 specimens have a link, about 83.3%. Each specimen has equal weight, even though the groups differ in size.';break;
 case 10:
 q='Are two rows always two specimens?';
 art=tile(15,20,130,'A02 · R2')+tile(15,91,130,'A02 · R2')+'<path d="M145 37L192 73L145 108M192 73H222" fill="none" stroke="#287365" stroke-width="2"/>'+tile(222,56,122,'A02 · R2',true)+label(280,119,'One specimen',12);
 tip='Check the unit of analysis';answer='Both rows show the same specimen and link. Count the specimen once and document your decision in the research brief.';break;
 }
 return `<figure class="concept"><div class="kicker">Visual guide · ${String(m).padStart(2,'0')}</div><h3>${q}</h3><svg role="img" aria-label="${q}" viewBox="0 0 360 154">${art}</svg><details><summary>${tip}</summary><p>${answer}</p></details></figure>`;
}

// Keep every cell mounted so moving between sections preserves edits.
function lessonSteps(host,m){
 const paper=host.querySelector('article'),aside=host.querySelector('aside');
 const sections=[...paper.querySelectorAll(':scope > section')];
 const header=paper.querySelector('.notebook-header');
 const menu=aside.parentElement;
 const intro=host.querySelector('#nb-intro');
 if(intro){
   const more=document.createElement('details');
   more.innerHTML='<summary>Objectives and study tips</summary>';
   more.append(...intro.childNodes);
   header.append(more);intro.remove();sections.shift();
   header.querySelector('.notice').textContent='Python loads only when you run a cell. Use the example outputs to save data.';
 }
 const names=sections.map((el,i)=>el.querySelector('h3')?.textContent.replace(/^\d+\.\s*/,'')||'Section '+(i+1));
 const lessonsNav=['Module overview',...names];
 const steps=[header,...sections];
 for(const el of sections){
   const reading=[...el.querySelectorAll(':scope > h4')].find(h=>/Further reading|Reference tables/i.test(h.textContent));
   if(reading){
     const extra=document.createElement('details');
     extra.innerHTML='<summary>'+esc(reading.textContent)+'</summary>';
     while(reading.nextSibling)extra.append(reading.nextSibling);
     reading.replaceWith(extra);
   }
 }
 header.insertAdjacentHTML('beforeend',lessonFigure(m));
 const guide=header.querySelector('.concept');
 header.querySelector('h2').after(guide);
 const controls=document.createElement('div');
 controls.className='turn';
 paper.append(controls);
 aside.innerHTML=lessonsNav.map((name,i)=>'<button type="button" data-step="'+i+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+esc(name)+'</button>').join('');
 const full=window.matchMedia('(min-width:900px)');
 const sync=()=>menu.open=full.matches;
 sync();
 const active=!!host.dataset.module;
 const total=sections.length;
 const done=()=>active?profile.student.section_done||0:0;
 const resume=()=>Math.min(done()+1,total);
 function select(i,move=true){
   if(i===steps.length){
     const target=$('assessment')||$('lessonEnd');
     if(target){target.focus({preventScroll:true});target.scrollIntoView()}
     return;
   }
   if(!steps[i])return;
   if(active){
     $('stepCount').textContent=done()+' of '+total+' sections finished';
     for(const [n,b] of [...aside.children].entries()){
       if(n)b.querySelector('span').textContent=n<=done()?'✓':String(n+1).padStart(2,'0');
     }
   }
   if(i!==0)header.querySelector("video")?.pause();
   steps.forEach((s,n)=>s.hidden=n!==i);
   [...aside.children].forEach((b,n)=>b.setAttribute('aria-current',n===i?'step':'false'));
   menu.querySelector('summary').textContent='Lesson contents · '+(i+1)+' / '+steps.length;
   if(!full.matches)menu.open=false;
   const last=i===steps.length-1;
   const next=last?($('assessment')?'Open assessment':$('lessonEnd')?'Finish preview':''):i===0?'Start lesson':'Next section';
   let forward=next?'<button type="button" data-step="'+(i+1)+'">'+next+' →</button>':'';
   if(active&&i>0&&!profile.assessment){
     if(i===done()+1)forward=btn('finishSection',last?'Finish module reading':'Finish section →',i);
     else if(i>done()+1)forward='<button type="button" data-step="'+resume()+'">Finish section '+resume()+' first</button>';
   }
   controls.innerHTML=(i?'<button type="button" class="alt" data-step="'+(i-1)+'">← Back</button>':'')+forward;
   if(move){paper.tabIndex=-1;paper.focus({preventScroll:true});host.scrollIntoView({block:'start'})}
 }
 host.addEventListener('click',e=>{
   const b=e.target.closest('[data-step]');
   if(b)select(Number(b.dataset.step));
 });
 host.showProgress=()=>{
   if(profile.assessment){select(total,false);select(total+1)}
   else select(resume());
 };
 select(active&&done()&&!profile.assessment?resume():0,false);
 if(active&&profile.assessment)$('stepCount').innerHTML=btn('jump','Open assessment','assessment');
}
