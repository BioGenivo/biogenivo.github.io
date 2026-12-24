'use strict';
const laptop='<img class="labart" alt="Laptop showing a DNA sequence analysis" src="../assets/learning.webp">';
const icons=[
'M3 5h6l3 2 3-2h6v14h-6l-3 2-3-2H3z M12 7v14',
'M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16',
'M8 15l-1 7 5-3 5 3-1-7 M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M9 9l2 2 4-4'];
function landing(){
 view('BioGenivo Institute','');
 $('nav').innerHTML=btn('catalogue','Courses')+btn('verify','Verify')+btn('home','Sign in');
 $('main').innerHTML=`<div class="welcome"><div class="hero"><div class="heroText">
 <div class="kicker">BioGenivo Institute · Liberia</div>
 <h1>Learn bioinformatics<br><em>by doing.</em></h1>
 <p>Explore DNA, run Python and interpret biological data in guided notebooks. Built for Liberian learners, from your first line of code to your final research project.</p>
 <div class="actions">${btn('signup','Get started →')}${btn('preview','Try a lesson')}</div>
 </div>${laptop}</div>
 <div class="pathway"><div class="kicker">Featured course</div><h2>${title}</h2><p>Beginner · Self-paced · 10 modules</p>
 <div class="pathcards">${[['Explore the science','See how DNA and RNA carry information.'],['Practise with Python','Change an example and compare the results.'],['Earn a certificate','Pass the assessment and submit your project for review.']].map(([name,copy],i)=>`<div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[i]}"/></svg><h3>${name}</h3><p>${copy}</p></div>`).join('')}</div>
 ${btn('catalogue','Explore the course outline →')}</div></div>`;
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
 art=[12.5,14,null,15.5].map((n,i)=>label(54+i*84,144,'A0'+(i+1))+box(30+i*84,120-(n||1)*5,48,(n||1)*5,n?teal:mint)+label(54+i*84,108-(n||1)*5,n?n+' cm':'Missing',12)).join('');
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

// Keep every cell mounted so moving between sections preserves edits and quiz answers.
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
 const lessonsNav=['Visual overview',...names];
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
 function select(i,move=true){
   if(i===steps.length){
     const target=$('assessment')||$('lessonEnd');
     if(target)target.scrollIntoView();
     return;
   }
   steps.forEach((s,n)=>s.hidden=n!==i);
   [...aside.children].forEach((b,n)=>b.setAttribute('aria-current',n===i?'step':'false'));
   menu.querySelector('summary').textContent='Lesson contents · '+(i+1)+' / '+steps.length;
   if(!full.matches)menu.open=false;
   const last=i===steps.length-1;
   const next=last?($('assessment')?'Assessed response':$('lessonEnd')?'Finish preview':''):i===0?'Start lesson':'Next section';
   controls.innerHTML=(i?'<button type="button" class="alt" data-step="'+(i-1)+'">← Back</button>':'')+(next?'<button type="button" data-step="'+(i+1)+'">'+next+' →</button>':'');
   if(move){paper.tabIndex=-1;paper.focus({preventScroll:true});host.scrollIntoView({block:'start'})}
 }
 host.addEventListener('click',e=>{
   const b=e.target.closest('[data-step]');
   if(b)select(Number(b.dataset.step));
 });
 select(0,false);
}
