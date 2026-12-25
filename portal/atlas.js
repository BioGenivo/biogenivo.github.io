'use strict';
// Original teaching illustrations. Marker coordinates are percentages within each plate.
const plates=[
 ['From a fern to a dataset','A magnifying glass enlarges the veins of a fern.',
 [21,41,'Frond','One frond has many leaflets. Decide whether each row represents a frond or a leaflet.'],
 [64,54,'Veins','Magnification reveals a branching pattern. To compare leaves, count branches using the same rule.'],
 'Which sample has the most vein branches in this example?',['F01','F02','F03'],1,'F02 has seven branches. These are invented counts, separate from the illustration.'],
 ['Inside an animal cell','Cutaway of an animal cell with a blue nucleus and orange mitochondria.',
 [55,48,'Nucleus','The nucleus holds most of this cell’s DNA. Nuclear genes can be transcribed into RNA.'],
 [19,43,'Mitochondrion','Mitochondria contain their own DNA. The nucleus is only part of the story.'],
 'Which molecule carries the message to a ribosome?',['DNA','Protein','mRNA'],2,'In this simplified example, a ribosome reads messenger RNA to build a protein.'],
 ['Measure a leaf','A green leaf placed beside a wooden ruler.',
 [14,38,'Leaf base','Choose a consistent starting point. Here we measure the blade and leave out the stalk.'],
 [89,36,'Tip','Measure to the tip in the same unit each time. Use the scale diagram for the numerical example.'],
 'How long is the blade if it starts at 2 cm and ends at 10 cm?',['8 cm','10 cm','12 cm'],0,'Subtract the start reading from the end reading. The illustration above is not to scale.'],
 ['From a blood cell to a gene record','Red blood cells with a central depression and a raised rim.',
 [55,51,'Central depression','The biconcave shape makes the centre thinner. A mature human red blood cell lacks a nucleus.'],
 [33,29,'Cell rim','Haemoglobin fills the cell interior. The HBB gene encodes its beta chain.'],
 'Which record is a versioned transcript?',['HBB','NM_000518.5','3043'],1,'The RefSeq accession and suffix identify the transcript sequence version. HBB is a symbol and 3043 is a Gene ID.'],
 ['Reading a protein ribbon','An illustrative folded protein with green coils and gold arrows.',
 [20,40,'Helix','A coiled ribbon represents an alpha helix, a local fold of the protein backbone.'],
 [56,44,'Beta strand','Arrows represent beta strands. Nearby strands can form a sheet. This sketch is not a solved structure.'],
 'What does N mean in the protein row?',['Unknown base','Asparagine','A gap'],1,'N is an amino acid symbol here. In the DNA row, N means an unspecified base.'],
 ['Compare repeating patterns','Two woven bands with repeated geometric motifs.',
 [36,29,'Reference pattern','Choose one strip as the reference. Line up corresponding shapes before comparing them.'],
 [68,71,'Second pattern','A matching motif may cover only part of a strip. The same distinction matters when reading an alignment.'],
 'How many alignment columns contain a gap?',['Two','None','One'],2,'Column 3 has a gap. Column 6 contains two different letters, a mismatch.'],
 ['See how fragments overlap','Short strips of paper overlapping at different positions.',
 [63,19,'One fragment','Imagine each strip as a read placed along a reference. Its length is the number of positions it spans.'],
 [44,60,'Overlap','Several strips can cover the same point. The diagram counts how many reads cross each position.'],
 'How many reads cover position 4?',['Two','Three','Four'],0,'Reads A and B cross position 4. Read C starts at position 5.'],
 ['Light, time and rice leaves','Rice leaves and seed heads in sunshine and shade.',
 [27,42,'Sunlit leaves','Suppose the sunlit plants were sampled only in the afternoon. Light and time both matter.'],
 [80,48,'Shaded leaves','If all shaded plants were sampled in the morning, time and light cannot be separated in this comparison.'],
 'Which comparison keeps time fixed?',['Morning shade vs afternoon sun','Morning shade vs morning sun'],1,'The second comparison holds time constant. Independent plants and control of other differences still matter.'],
 ['From field notes to observations','A field researcher inspects a plant with a hand lens and carries a notebook.',
 [70,48,'Observation','Two sightings can describe the same species. Keep a separate identifier for each observation.'],
 [25,76,'Field notebook','Record the observation ID, date and location. Check repeated IDs when combining exports.'],
 'How many distinct observations appear in the export?',['Two','Four','Three'],2,'E1 appears twice. E2 is another observation of the same fern. E3 is a grass.'],
 ['Audit a specimen archive','A pressed plant mounted on paper with a tied specimen tag.',
 [37,50,'Specimen','A single mounted specimen may appear in multiple exports. Count unique specimens for this project.'],
 [79,74,'Archive tag','An identifier connects the physical specimen to its catalogue entry. A missing link leaves its sequence status unknown.'],
 'Which garden has the higher original link rate?',['Garden B','Garden A','They are equal'],0,'Both have three links. Garden B has four specimens and Garden A has five.']
];
function atlasDiagram(m){
 const green='#176656',ink='#173d3a',mint='#d8ebe4',ochre='#96501e';
 const t=(x,y,s,z=14,c=ink)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="600" fill="${c}" text-anchor="middle">${s}</text>`;
 const line=(x,y,a,b,color=green,w=2)=>`<path d="M${x} ${y}L${a} ${b}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
 const box=(x,y,w,h,color=mint)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${color}"/>`;
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const group=(name,art)=>`<svg role="img" aria-label="${esc(name)}" viewBox="0 0 360 206" width="360" height="206"><title>${esc(name)}</title>${art}</svg>`;
 switch(m){
 case 1:return group('Example branch counts. F01 has 4, F02 has 7, F03 has 5.',t(180,21,'Vein branches per leaflet · example')+line(34,160,330,160)+[4,7,5].map((v,i)=>{
  const x=84+i*96;
  return box(x-24,160-v*16,48,v*16,i===1?green:'#9ac9ba')+t(x,151-v*16,v,16)+t(x,183,'F0'+(i+1));
 }).join(''));
 case 2:return group('DNA in the nucleus is transcribed. Messenger RNA moves to the cytoplasm for translation into protein.',box(8,9,344,188,'#eef6f3')+box(20,20,143,166,'#d3e8e6')+t(92,42,'Nucleus')+t(257,42,'Cytoplasm')+
 seq(21,i=>line(37+5.4*i,78+12*Math.sin(i*.45),37+5.4*i,78-12*Math.sin(i*.45),'#719f96',1.4)+dot(37+5.4*i,78+12*Math.sin(i*.45),2.6,green)+dot(37+5.4*i,78-12*Math.sin(i*.45),2.6,ochre))+
 t(91,112,'DNA')+t(91,135,'↓',20)+t(91,163,'mRNA')+line(125,158,209,158)+t(208,163,'›',23)+box(218,139,100,36,green)+t(268,162,'Ribosome',14,'white')+t(268,123,'↑',21)+seq(8,i=>dot(225+i*12,87+7*Math.cos(i),6,i%2?green:ochre))+t(268,68,'Protein'));
 case 3:return group('Blade extends from the 2 centimetre tick to the 10 centimetre tick.',t(180,24,'Blade length · centimetres')+'<path d="M80 87 Q145 3 280 87 Q155 165 80 87" fill="#88b99b"/>'+line(52,87,280,87)+seq(4,i=>line(97+i*33,87,119+i*33,60+i*2)+line(97+i*33,87,119+i*33,111-i*2))+line(80,87,80,149,ochre)+line(280,87,280,149,ochre)+line(30,149,330,149)+seq(13,i=>line(30+25*i,149,30+25*i,158)+t(30+25*i,177,i,13)));
 case 4:return group('Human HBB, Gene ID 3043. Reference messenger RNA NM_000518.5 encodes the beta chain of haemoglobin.',t(180,18,'Human haemoglobin')+['Gene','mRNA','Protein'].map((x,i)=>t(52,57+60*i,x)+box(100,31+60*i,246,39,i===1?green:mint)+t(223,56+60*i,['HBB · Gene ID 3043','NM_000518.5','Haemoglobin beta chain'][i],15,i===1?'white':ink)+(i<2?t(222,86+60*i,'↓',18):'')).join(''));
 case 5:return group('The letters A C N shown as DNA and as protein with the N highlighted.',t(180,21,'Same letters, different molecules')+['DNA','Protein'].map((label,j)=>t(47,61+j*87,label)+seq(3,i=>box(90+80*i,35+j*87,72,38,i===2?green:mint)+t(126+80*i,61+j*87,'ACN'[i],19,i===2?'white':ink))+t(210,94+j*87,j?'Ala · Cys · Asn':'Adenine · Cytosine · Unknown',13)).join(''));
 case 6:return group('Query AC-GTTAC aligned to subject ACCGTGAC. Column 3 is a gap, and 6 a mismatch.',t(180,20,'Read each column vertically')+seq(8,i=>t(87+34*i,45,i+1,12))+['AC-GTTAC','ACCGTGAC'].map((s,j)=>t(33,79+j*54,j?'Subject':'Query',13)+seq(8,i=>box(72+34*i,55+j*54,30,36,i===2?ink:i===5?ochre:mint)+t(87+34*i,79+j*54,s[i],16,[2,5].includes(i)?'white':ink))).join('')+t(180,178,'6 matches · 1 gap · 1 mismatch',15));
 case 7:return group('A covers positions 1 to 4. B covers 3 to 6. C covers 5 to 8.',t(180,21,'Reads along a reference')+box(185,29,33,150,'#ffecd7')+seq(8,i=>t(84+39*i,46,i+1,13))+seq(3,i=>t(33,74+i*32,'ABC'[i])+box(67+i*78,57+i*32,147,23,i===1?'#39897a':green))+t(32,174,'Depth',12)+seq(8,i=>t(84+39*i,174,[1,1,2,2,2,2,1,1][i],15)));
 case 8:return group('Only morning shade and afternoon sun were sampled. Morning sun and afternoon shade are missing.',t(180,24,'Collection schedule')+t(157,57,'Morning')+t(283,57,'Afternoon')+seq(2,i=>t(43,97+i*58,i?'Sun':'Shade')+seq(2,j=>box(99+126*j,70+i*58,116,46,i===j?green:mint)+t(157+j*126,98+i*58,i===j?'Sampled':'Missing',14,i===j?'white':ink))));
 case 9:return group('Four export rows with observation IDs E1, E2, E1 and E3. E1 and E2 are Fern A, E3 is Grass B.',t(75,21,'Export rows')+t(275,21,'Observation IDs')+seq(4,i=>box(13,32+43*i,127,35)+t(76,55+43*i,i===3?'Grass B':'Fern A')+line(140,50+43*i,218,[54,112,54,170][i],i===2?ochre:green))+seq(3,i=>box(218,36+i*58,112,36,green)+t(274,60+i*58,'E'+(i+1),15,'white')));
 case 10:return group('Garden A has 3 linked specimens out of 5. Garden B has 3 out of 4.',t(180,24,'One circle per specimen')+[5,4].map((n,j)=>t(52,73+59*j,'Garden '+(j?'B':'A'))+seq(n,i=>dot(118+i*51,68+59*j,19,i<3?green:mint)+t(118+i*51,73+59*j,(j?'B':'A')+'0'+(i+1),12,i<3?'white':ink))).join('')+t(180,183,'Dark = linked · Pale = no link recorded',13));
 }
}

function mountAtlas(host,m){
 const [title,alt,a,b,question,options,key,why]=plates[m-1];
 const lab=host.querySelector('.lab');
 const atlas=document.createElement('div');
 atlas.className='atlas';
 atlas.innerHTML=`<div class="atlasnav" role="group" aria-label="Choose a learning view">
 <button type="button">Illustration</button><button type="button">Diagram</button><button type="button">Lab &amp; video</button></div>
 <figure class="plate"><div class="plateimg"><img src="../assets/plate${m}.webp" alt="${esc(alt)}" width="554" height="274">
 ${[a,b].map((p,i)=>`<button type="button" class="pin pin${m}-${i}" aria-label="Explore ${esc(p[2])}">${i+1}</button>`).join('')}</div>
 <figcaption><span class="kicker">Figure ${m} · Select a number</span><h3>${esc(title)}</h3>
 <div class="observation" aria-live="polite"></div>
 <button type="button" class="compare">Explore the diagram →</button></figcaption></figure>
 <div class="plot"><div class="plotart">${atlasDiagram(m)}</div>
 <fieldset><legend>${esc(question)}</legend><div class="choices">${options.map(x=>'<button type="button" class="alt">'+esc(x)+'</button>').join('')}</div></fieldset>
 <div role="status" class="answer"></div><button type="button" class="compare">Open the interactive lab →</button></div>`;
 lab.before(atlas);
 const q=s=>atlas.querySelector(s);
 const views=[q('.plate'),q('.plot'),lab],buttons=atlas.querySelectorAll('.atlasnav button');
 function show(i,focus=false){
   views.forEach((v,k)=>{v.hidden=k!==i;buttons[k].setAttribute('aria-pressed',String(i===k))});
   if(i!==2)lab.querySelector('video').pause();
   if(focus){buttons[i].focus({preventScroll:true});atlas.scrollIntoView({block:'start'})}
 }
 buttons.forEach((button,i)=>button.onclick=()=>show(i));
 atlas.querySelectorAll('.compare').forEach((button,i)=>button.onclick=()=>show(i+1,true));
 const pins=atlas.querySelectorAll('.pin');
 function point(i){
   const p=[a,b][i];
   q('.observation').innerHTML='<strong>'+esc(p[2])+'</strong> · '+esc(p[3]);
   pins.forEach((button,k)=>button.setAttribute('aria-pressed',String(i===k)));
 }
 pins.forEach((button,i)=>button.onclick=()=>point(i));
 const choices=atlas.querySelectorAll('.choices button');
 choices.forEach((button,i)=>button.onclick=()=>{
   choices.forEach((el,k)=>el.setAttribute('aria-pressed',String(i===k)));
   q('.answer').textContent=i===key?'Correct. '+why:'Try again. '+['Compare the heights of the three bars.','Follow the arrow leaving the nucleus.','Measure the interval between the two marks.','Find the mRNA row and look for the version suffix.','Read the protein row from left to right.','Count only columns with a dash.','Trace the highlighted column from top to bottom.','Stay in a single time column.','Count each ID only once.','Compare the number linked with each garden’s total.'][m-1];
 });
 point(0);show(0);
 const hint=host.querySelector('.notebook-header > p');
 if(hint)hint.textContent='Practice only · Video and Python are optional. Illustrations are schematic.';
}
