'use strict';
const lessons=[()=>module01HTML,moduleTwo,moduleThree,moduleFour,moduleFive,moduleSix,moduleSeven,moduleEight,moduleNine,moduleTen];
function createPythonWorker(){
 return new Worker('../institute/python-worker.js');
}
function catalogueView(){
 view('Course catalogue',`<section class="enrol">
 <div class="pitch"><div><span class="eyebrow">Full tuition scholarship · 4 weeks · 10 modules</span><h2>${title}</h2>
 <p>Use Python to explore plant data, read DNA records and write a short research report. Practise in your browser, one notebook at a time.</p>
 </div><div class="cover cover1" role="img" aria-label="Laptop showing a biological dataset"></div></div>
 <p><strong>For Liberians at home and abroad.</strong> There is no application limit. Study at your own pace over four weeks or finish earlier.</p>
 <div class="actions">${btn('signup','Apply for the course')}${btn('preview','Try a lesson')}${btn('home','Sign in')}</div>
 <h3>How to enrol</h3>
 <p>A full scholarship covers tuition for everyone accepted into the first cohort. No university affiliation is required. Verify your email, set a password and tell us about your background. Staff review each application. We’ll email you when you’re accepted. You can also sign in to check your status.</p>
 <details><summary>Explore the 10 modules</summary><ol>${moduleTitles.map((n,i)=>'<li><strong>'+esc(n)+'</strong><br>'+esc(desc[i])+'</li>').join('')}</ol></details>
 <details><summary>Suggested four-week plan</summary><p>Move on as soon as you finish each module. You can submit your project early.</p><ol><li>Week 1 · Modules 1–3<br>Learn the basics of genomics and Python.</li><li>Week 2 · Modules 4–6<br>Explore biological databases and compare sequences.</li><li>Week 3 · Modules 7–9<br>Interpret sequencing data and connect plant records.</li><li>Week 4 · Module 10<br>Complete the assessment and submit your report.</li></ol></details>
 <details><summary>How to earn a certificate</summary><p>Complete nine written responses, answer at least three of four final questions correctly and submit your final report. Staff review your work before issuing a BioGenivo Institute certificate of completion. It carries no academic credit.</p></details>
 <details><summary>Internet access and privacy</summary><p>Running Python for the first time uses extra data. You can read the notebooks without loading Python. Written answers save automatically while online. Check the saved message before leaving. Practice edits are temporary.</p><p>Staff can review your application and coursework. Anyone with your certificate ID can check its status, date and initials. For help or deletion requests, email <a href="mailto:biogenivo@gmail.com">biogenivo@gmail.com</a>.</p></details>
 </section>`+
'<h2>Short courses</h2><p>Preview the course outlines. Enrolment is currently limited to the certificate programme.</p>'+courses.filter(c=>c.id!=='applied').map(c=>'<details><summary>'+esc(c.title)+'</summary><p>'+esc(c.level)+' · '+esc(c.duration)+'</p><p>'+esc(c.desc)+'</p><ol>'+c.lessons.map(l=>'<li>'+esc(l.title)+'</li>').join('')+'</ol></details>').join(''));
}
function drawLesson(m){
 const host=$('lesson');
 const template=document.createElement('template');
 // Map the notebook index to in-page links before parsing the trusted lesson HTML.
 template.innerHTML=lessons[m-1]()
   .replace(/onclick="jumpNotebook\('([\w-]+)'\);return false;?"/g,'data-jump="$1"')
   .replace(/ (?:onclick|onsubmit|style)="[^"]*"/g,'');
 host.replaceChildren(template.content);
 for(const a of host.querySelectorAll('a[href^="https:"]')){a.target='_blank';a.rel='noopener noreferrer'}
 const aside=host.querySelector('aside');
 if(aside){
   const menu=document.createElement('details');
   menu.innerHTML='<summary>Lesson contents</summary>';
   aside.replaceWith(menu);menu.append(aside);
 }
 // Keep reference links, but remove the old second quiz before mounting editors.
 if(m<10){
   const last=host.querySelector('article > section:last-of-type');
   if(!/Knowledge check/i.test(last.querySelector('h3').textContent))throw Error('Unexpected module layout');
   const references=document.createElement('details');
   references.innerHTML='<summary>Further reading</summary>';
   for(const link of last.querySelectorAll('a[href^="https:"]')){
     const line=document.createElement('p');line.append(link);references.append(line);
   }
   if(references.children.length>1)last.previousElementSibling.append(references);
   last.remove();
 }
 const seq=$('nb-seq');
 if(seq)host.querySelector('.nb-browser-exercise button').addEventListener('click',()=>{
   const bases=seq.value.replace(/\s/g,'').toUpperCase(),count=(bases.match(/[GC]/g)||[]).length;
   $('nb-output').textContent=/^[ACGT]+$/.test(bases)?'Sequence length: '+bases.length+' bp · G/C bases: '+count+' · GC content: '+(100*count/bases.length).toFixed(1)+'%':'Use only A, C, G and T.';
 });
 mountNotebook(m-1);
 lessonSteps(host,m);
 teach(host,m);
 notebookGuide(host,m);
 mountAtlas(host,m);
}
