'use strict';
// Each scene has an interactive state, a goal, and three captioned demonstration frames.
const labs=[
 ['DNA composition','G or C bases',0,8,5,4,'Make exactly half the bases G or C.','Divide eight positions into two equal groups.','Four out of eight gives 50% GC.',[
 [2,'Count the dark G and C tiles. Two of eight gives 25% GC.'],[5,'Now five of eight are G or C. The length stays fixed.'],[6,'Six of eight gives 75%. Can you make half?']]],
 ['Copy a DNA segment','Bases transcribed',0,9,2,6,'Copy two complete groups of three bases.','One group of three is a triplet. Count from the left.','Six bases give AUG and GCU. The RNA matches the coding strand with U in place of T.',[
 [0,'The template runs from 3′ to 5′, opposite the coding strand.'],[3,'Read the template TAC. The growing RNA begins AUG.'],[9,'RNA grows from 5′ to 3′. Compare U in RNA with T in coding DNA.']]],
 ['Missing measurements','Fourth value (cm)',0,20,0,14,'Find the value that keeps the mean at 14 cm.','Adding a value equal to the old mean leaves it unchanged.','The new value equals the old mean. A missing value alone provides no evidence that it was 14 cm.',[
 [0,'Three measured leaves average 14 cm. Adding a zero pulls the mean down.'],[10,'Try a hypothetical fourth value of 10 cm. The mean is now 13 cm.'],[18,'A value above 14 raises the mean. Missing data should stay marked missing.']]],
 ['Navigate a reference record','Record level',1,4,1,4,'Locate the exact sequence version for the human HBB transcript.','Look for the accession followed by a dot and a number.','NM_000518.5 specifies sequence version 5. Include the database in your notes.',[
 [1,'Begin with the organism. Here we are looking at a human record.'],[2,'Gene ID 3043 identifies HBB. A gene record can link to multiple transcripts.'],[3,'The RefSeq accession identifies the transcript. Find its version next.']]],
 ['Uncertain bases','Unknowns assigned G or C',0,2,0,1,'Find a possible assignment that gives 50% GC overall.','There are four confirmed G or C bases and ten total positions.','One extra G or C gives five out of ten. The actual identities remain unknown.',[
 [0,'The two N symbols stand for unknown DNA bases. Four GC bases are certain.'],[1,'If one unknown is G or C, the full sequence has 50% GC.'],[2,'If both are G or C, the maximum is 60%. These are possible values.']]],
 ['Alignment span','Aligned positions',10,100,20,90,'Cover nine tenths of the 100-position query.','Each tenth of the query contains ten positions.','Coverage is 90%. Here 81 matches out of 90 aligned positions also give 90% identity.',[
 [20,'In this ungapped example, 18 of 20 aligned positions match.'],[50,'Extend the alignment to 50 positions. Identity stays at 90%.'],[100,'All positions are covered. Ten differences still remain.']]],
 ['Read depth','Minimum depth (×)',1,4,1,3,'Find the threshold where exactly two positions qualify.','A position counts when its depth reaches or exceeds the threshold.','Only depths 3 and 4 qualify at 3×. Breadth is 2 of 6, about 33.3%.',[
 [1,'Each column represents one position. Five positions have at least one read.'],[2,'At 2×, four of six qualify. The position with zero depth still counts in the total.'],[4,'At 4×, only one qualifies. Changing the threshold leaves the depths unchanged.']]],
 ['Compare RNA levels','Sunlit mean',5,25,10,20,'Make the sunlit mean twice the shaded mean.','The shaded mean stays at 10 units. A twofold increase has a log₂ ratio of +1.','20 divided by 10 gives 2. The difference alone cannot establish a light effect.',[
 [5,'The shaded mean is 10 units. The sunlit mean is half as large.'],[10,'Equal means give a ratio of one and a log₂ ratio of zero.'],[20,'The sunlit mean doubles. Collection time could also explain the difference.']]],
 ['Pool two gardens','Links in Garden B',0,10,9,8,'Make the pooled percentage exactly 80%.','80% of 30 is 24. Garden A already has 16 linked specimens.','24 of 30 are linked. Each specimen contributes equally.',[
 [9,'Each dot is one specimen. Garden A has 16 links and Garden B has nine.'],[4,'Remove five hypothetical links. The combined total falls to 20 of 30.'],[10,'Even if every B specimen has a link, four in Garden A are still unlinked.']]],
 ['Test the conclusion','Verified links in A',0,5,3,4,'Find the fewest links A needs to overtake B.','B has 3 of 4 linked. Each extra A link adds 20 percentage points.','With 4 of 5 linked, A reaches 80%. One verified correction can reverse the comparison.',[
 [3,'After removing the duplicate, both gardens have three linked specimens.'],[4,'Imagine a verified link for A03. Garden A rises from 60% to 80%.'],[3,'Return to the original data. Report the hypothetical change separately.']]]
];
function labScene(m,n){
 const ink='#183d3b',sea='#187568',light='#dfede8',soft='#a6cec4',gold='#ae581f';
 const row=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
 const txt=(x,y,t,size=14,col=ink,w=600,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${w}" fill="${col}">${t}</text>`;
 const box=(x,y,w,h,c=light,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
 const dot=(x,y,r,c=sea)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const line=(x,y,X,Y,c=soft,w=2)=>`<path d="M${x} ${y} L${X} ${Y}" stroke="${c}" stroke-width="${w}"/>`;
 const tiles=(y,s,lit)=>row(s.length,i=>{let d=lit(i),w=320/s.length;return box(22+i*w,y,w-4,30,d?sea:light)+txt(20+(i+.5)*w,y+21,s[i],16,d?'white':ink)});
 const pct=(a,b)=>+(100*a/b).toFixed(1)+'%';
 let art='',result='';
 if(m===1){
  const s='GACTGCGT'.split('').map((a,i)=>[0,2,4,5,6,1,3,7].indexOf(i)<n?('GC'.includes(a)?a:'G'):('AT'.includes(a)?a:'A')).join('');
  art=tiles(10,s,i=>'GC'.includes(s[i]))+dot(83,115,52,light)+`<circle cx="83" cy="115" r="44" fill="none" stroke="${sea}" stroke-width="16" stroke-dasharray="${n*11*Math.PI} 300" transform="rotate(-90 83 115)"/>`+dot(83,115,36,'white')+txt(83,121,pct(n,8),17)+box(163,82,15,15,sea)+txt(196,95,'G or C',15,ink,600,'start')+txt(315,95,n,19)+box(163,124,15,15,light)+txt(196,137,'A or T',15,ink,600,'start')+txt(315,137,8-n,19);
  result=n+' of 8 bases · '+pct(n,8)+' GC';
 }else if(m===2){
  art=txt(180,14,'Coding DNA   5′ → 3′')+tiles(21,'ATGGCTTAA',()=>false)+txt(180,70,'Template DNA   3′ → 5′')+tiles(77,'TACCGAATT',i=>i<n)+txt(180,132,'RNA   5′ → 3′')+tiles(139,'AUGGCUUAA'.slice(0,n).padEnd(9,'·'),i=>i<n);
  result=n?'RNA so far · '+ 'AUGGCUUAA'.slice(0,n):'Ready to transcribe';
 }else if(m===3){
  const mean=(42+n)/4;
  art=txt(180,20,'Leaf lengths in centimetres')+line(30,127,330,127)+row(5,i=>txt(30+i*75,148,i*5,13))+line(30+15*mean,43,30+15*mean,130,gold,3)+txt(30+15*mean,36,'Mean '+mean,14,gold)+[12.5,14,15.5].map(v=>dot(30+v*15,72,8)).join('')+dot(30+15*n,106,9,gold)+txt(180,174,'Green = observed    •    Amber = hypothetical',13);
  result='Mean with fourth value · '+mean+' cm';
 }else if(m===4){
  const ids=['Homo sapiens','HBB · 3043','NM_000518','NM_000518.5'];
  art=line(35,25,35,154)+row(4,i=>dot(35,24+43*i,14,n===i+1?sea:light)+txt(35,29+43*i,i+1,14,n===i+1?'white':ink)+txt(60,29+43*i,['Organism','Gene','Transcript','Version'][i],14,ink,500,'start')+box(154,7+43*i,190,34,n===i+1?sea:light)+txt(249,29+43*i,ids[i],15,n===i+1?'white':ink));
  result=['Human organism','NCBI Gene record','RefSeq accession','Versioned RefSeq accession'][n-1];
 }else if(m===5){
  art=txt(180,18,'Original DNA · two unknown positions')+tiles(27,'ACGTNNGCAA',i=>i===4||i===5)+txt(180,82,'One possible sequence')+tiles(90,'ACGT'+['AA','GA','GC'][n]+'GCAA',i=>[1,2,6,7].includes(i)||(i>=4&&i<4+n))+line(48,144,312,144)+row(3,i=>dot(48+i*132,144,i===n?8:5,i===n?gold:soft)+txt(48+i*132,171,40+i*10+'%'));
  result='Possible GC content · '+pct(n+4,10);
 }else if(m===6){
  art=txt(180,20,'Query · 100 positions')+row(10,i=>box(21+i*32,34,30,24,i<n/10?sea:light,3))+txt(180,83,'Aligned region · each tile spans 10 positions')+row(10,i=>box(21+i*32,97,30,24,i<n/10?sea:light,3)+(i<n/10?box(48+i*32,97,3,24,gold,0):''))+txt(180,146,n*9/10+' matches   •   '+n/10+' differences',16)+txt(180,170,'Amber marks one difference per aligned tile.',13);
  result='Query coverage '+n+'% · Identity 90%';
 }else if(m===7){
  const a=[0,1,2,2,3,4],count=a.filter(x=>x>=n).length;
  art=txt(180,15,'Depth at six reference positions')+row(5,i=>txt(21,143-27*i,i+'×',12)+line(40,139-27*i,337,139-27*i,light,1))+row(6,i=>box(52+i*49,139-a[i]*27,27,a[i]*27,a[i]>=n?sea:soft,2)+txt(65+i*49,161,i+1))+line(39,139-n*27,337,139-n*27,gold,2)+txt(180,179,'Position',12);
  result=count+' of 6 reach '+n+'× · '+pct(count,6)+' breadth';
 }else if(m===8){
  art=txt(180,18,'Normalised RNA units · group means')+row(6,i=>txt(35,154-5*i*5,5*i,12)+line(49,150-i*25,329,150-i*25,light,1))+line(113,100,256,150-n*5,sea,3)+dot(113,100,7)+dot(256,150-n*5,8,gold)+txt(113,89,10)+txt(256,150-n*5+(n>=23?24:-12),n)+txt(113,172,'Shade')+txt(256,172,'Sun');
  result='Sun ÷ shade = '+n/10+' · log₂ ratio '+(+Math.log2(n/10).toFixed(2));
 }else if(m===9){
  art=txt(180,18,'Garden A · 16 of 20 linked')+row(20,i=>dot(45+(i%10)*30,41+Math.floor(i/10)*26,10,i<16?sea:light))+txt(180,104,'Garden B · '+n+' of 10 linked')+row(10,i=>dot(45+i*30,127,10,i<n?sea:light))+txt(180,164,'Dark = linked    •    Pale = no recorded link',13);
  result=(16+n)+' of 30 linked · '+pct(16+n,30);
 }else{
  art=txt(180,22,'Unique specimens with a recorded link')+[n/5,.75].map((p,i)=>txt(46,60+i*63,'Garden '+(i?'B':'A'),14)+box(91,42+i*63,196,25)+box(91,42+i*63,p*196,25,i?ink:sea)+txt(320,61+i*63,pct(p,1),15)).join('')+line(238,32,238,140,gold,2)+txt(180,166,'Amber line = Garden B at 75%',13);
  result='A minus B · '+(n*20-75)+' percentage points';
 }
 return {art,result};
}

function mountLab(header,m){
 const [name,label,min,max,start,goal,task,hint,success,frames]=labs[m-1];
 const example=header.querySelector('.concept');
 const extra=document.createElement('details');
 extra.innerHTML='<summary>Worked example · '+esc(example.querySelector('h3').textContent)+'</summary>';
 example.before(extra); extra.append(example);
 const fig=document.createElement('figure');
 fig.className='concept lab';
 const step=m===6?10:1;
 fig.innerHTML=`<div class="labtop"><span class="kicker">Lab &amp; video · ${String(m).padStart(2,'0')}</span><button type="button" class="resetlab">Reset</button></div>
 <h3>${esc(name)}</h3><div class="labgraph"></div>
 <div class="labcontrols"><label for="labslider">${esc(label)} <output for="labslider"></output></label>
 <div class="rail"><button type="button" aria-label="Decrease">−</button>
 <input type="range" min="${min}" max="${max}" step="${step}" value="${start}" id="labslider">
 <button type="button" aria-label="Increase">+</button></div></div>
 <div class="mission"><b>Try it</b> ${esc(task)}<p role="status"></p><button type="button">Check answer</button> <button type="button" class="alt">Hint</button></div>
 <details class="microclip"><summary>Watch the diagram · 21 sec</summary>
 <video preload="none" controls playsinline muted aria-label="${esc(name)} · silent demonstration"></video>
 <p>Silent video · Choose a scene to try it in the chart.</p><div class="scenes">${frames.map(([v,caption],i)=>'<button type="button" class="alt"><b>0:'+String(i*7).padStart(2,'0')+'</b> '+esc(caption)+'</button>').join('')}</div></details>`;
 extra.before(fig);
 const q=s=>fig.querySelector(s);
 const input=q('input'),minus=q('.rail button'),plus=q('.rail button:last-child'),feedback=q('[role=status]');
 const video=q('video'),clip=q('details');
 function draw(){
   const n=+input.value,{art,result}=labScene(m,n);
   q('output').textContent=n;
   q('.labgraph').innerHTML='<svg viewBox="0 0 360 180" role="img" aria-label="'+esc(name+' · '+result)+'">'+art+'</svg><div aria-live="polite">'+esc(result)+'</div>';
   minus.disabled=n===min;plus.disabled=n===max;
   feedback.textContent='';fig.classList.remove('solved');
 }
 input.oninput=draw;
 minus.onclick=()=>{input.stepDown();draw()};
 plus.onclick=()=>{input.stepUp();draw()};
 q('.resetlab').onclick=()=>{input.value=start;draw()};
 q('.mission .alt').onclick=()=>{feedback.textContent=hint};
 q('.mission button').onclick=()=>{
   const ok=+input.value===goal;
   fig.classList.toggle('solved',ok);
   feedback.textContent=ok?'Correct. '+success:(+input.value<goal?'Try a higher value. ':'Try a lower value. ')+hint;
 };
 clip.ontoggle=()=>{
   if(!clip.open)video.pause();
   else if(!video.hasAttribute('src'))video.src='../portal/clips/lab-'+m+'.mp4';
 };
 fig.querySelectorAll('.scenes button').forEach((button,i)=>button.onclick=()=>{
   video.pause();
   input.value=frames[i][0];draw();
   clip.open=false;
   input.focus({preventScroll:true});
   fig.scrollIntoView({block:'start'});
 });
 draw();
}

const notebookPrompts=[
 ['Add one A inside the sequence quotes. What length will Python print?','The string grows from 12 to 13 characters.'],
 ['Change the last letter of lower to C. Which position fails to pair?','Position 6 now pairs A with C.'],
 ['Replace 12.5 with 8. How many millimetres will you get?','8 cm × 10 = 80 mm.'],
 ['Change wanted to "gene". Which identifier will print?','3043 is the human HBB gene ID in this list.'],
 ['Change text to "ACGTE". Which alphabet still fits?','Only the protein set contains E in this exercise.'],
 ['Change the subject to "ACCGTTAC". How many columns match?','Seven match and one contains a gap.'],
 ['Replace the length 10 with 16. Predict the new mean.','30 bases divided by three reads gives a mean of 10.'],
 ['Change L1 from 80 to 40 reads. Keep its total at 20,000.','L1 falls to 0.2%. S1 remains at 0.4%.'],
 ['Change site B to 10 positive tests out of 50. Which site has higher positivity?','Both sites now have 20% positivity.'],
 ['In the second A02 row only, change R2 to R9. What should the conflict flag show?','True. One specimen now has two different link values. Use the original data for your brief.']
];
function notebookGuide(host,m){
 const cells=[...host.querySelectorAll('.nb-code')];
 const first=cells[0].closest('section');
 const sections=[...host.querySelectorAll('article > section')];
 const firstStep=sections.indexOf(first)+1;
 const lab=host.querySelector('.lab');
 const guide=document.createElement('div');
 guide.className='lessonmap';
 guide.innerHTML='<b>In this notebook</b> · '+sections.length+' sections · Python 3<div><button type="button" data-step="1">Start reading</button><button type="button" data-step="'+firstStep+'" data-practice>Try Python</button><button type="button" data-step="'+sections.length+'">'+(m===10?'Research brief':'Knowledge check')+'</button></div>';
 lab.before(guide);
 guide.querySelector('[data-practice]').onclick=()=>{
   cells[0].parentElement.open=true;
   requestAnimationFrame(()=>cells[0].scrollIntoView({block:'start'}));
 };
 const [prompt,answer]=notebookPrompts[m-1];
 cells.forEach((cell,i)=>{
   const editor=cell.querySelector('.py-editor'),run=cell.querySelector('.btn');
   const label=cell.querySelector('.cell-type');
   if(label)label.textContent='In [ '+(i+1)+' ]  ·  Python 3';
   editor.addEventListener('keydown',e=>{
     if(e.key==='Enter'&&e.shiftKey&&!e.isComposing){e.preventDefault();run.click()}
   });
   if(!i){
     cell.insertAdjacentHTML('afterbegin','<div class="prediction"><b>Predict, then run</b><p>'+esc(prompt)+'</p></div>');
     cell.insertAdjacentHTML('beforeend','<details class="solution"><summary>Check your prediction</summary>'+esc(answer)+'</details>');
   }
   run.insertAdjacentHTML('afterend','<small class="keyhint">Shift + Enter</small>');
 });
}
