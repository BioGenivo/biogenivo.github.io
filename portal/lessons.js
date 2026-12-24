'use strict';
const lessons=[()=>module01HTML,moduleTwo,moduleThree,moduleFour,moduleFive,moduleSix,moduleSeven,moduleEight,moduleNine,moduleTen];
const practice=[null,gradeTwo,gradeThree,gradeFour,gradeFive,gradeSix,gradeSeven,gradeEight,gradeNine];
function createPythonWorker(){
 return new Worker('../institute/python-worker.js');
}
function catalogueView(){
 view('Course catalogue','<section class="course"><span>Certificate programme · Liberia</span><h2>'+title+'</h2><p>Learn with ten guided notebooks, written responses and a final assessment. Staff review your work before issuing a certificate.</p><ol>'+moduleTitles.map(n=>'<li>'+n+'</li>').join('')+'</ol>'+btn('home','Sign in or apply')+'</section><h2>Short courses</h2><p>Preview the course outlines. Enrolment is currently limited to the certificate programme.</p>'+courses.filter(c=>c.id!=='applied').map(c=>'<details><summary>'+esc(c.title)+'</summary><p>'+esc(c.level)+' · '+esc(c.duration)+'</p><p>'+esc(c.desc)+'</p><ol>'+c.lessons.map(l=>'<li>'+esc(l.title)+'</li>').join('')+'</ol></details>').join(''));
}
function drawLesson(m){
 const host=$('lesson');
 const template=document.createElement('template');
 // Map the notebook index to in-page links before parsing the trusted lesson HTML.
 template.innerHTML=lessons[m-1]()
   .replace(/onclick="jumpNotebook\('([\w-]+)'\);return false;?"/g,'data-jump="$1"')
   .replace(/ (?:onclick|onsubmit|style)="[^"]*"/g,'');
 for(const e of template.content.querySelectorAll('[data-jump]')){
   const target=e.dataset.jump;
   e.href='#'+target;
   e.addEventListener('click',ev=>{ev.preventDefault();$(target)?.scrollIntoView()});
 }
 host.replaceChildren(template.content);
 for(const a of host.querySelectorAll('a[href^="https:"]')){a.target='_blank';a.rel='noopener noreferrer'}
 const aside=host.querySelector('aside');
 if(aside){
   const menu=document.createElement('details');
   menu.innerHTML='<summary>Lesson contents</summary>';
   aside.replaceWith(menu);menu.append(aside);
 }
 const quiz=host.querySelector('form');
 if(quiz&&practice[m-1])quiz.addEventListener('submit',practice[m-1]);
 const seq=$('nb-seq');
 if(seq)host.querySelector('.nb-browser-exercise button').addEventListener('click',()=>{
   const bases=seq.value.replace(/\s/g,'').toUpperCase(),count=(bases.match(/[GC]/g)||[]).length;
   $('nb-output').textContent=/^[ACGT]+$/.test(bases)?'Sequence length: '+bases.length+' bp · G/C bases: '+count+' · GC content: '+(100*count/bases.length).toFixed(1)+'%':'Use only A, C, G and T.';
 });
 mountNotebook(m-1);
}
