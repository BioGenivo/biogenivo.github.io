const finalItems=[
 ['Which detail helps a classmate retrieve the exact reference transcript?',['A screenshot of the first search result','The database and versioned accession','The gene symbol alone'],1,'A versioned accession identifies the sequence revision.'],
 ['What does N mean in a standard protein sequence?',['Asparagine','An unresolved DNA base','A stop signal'],0,'The protein alphabet uses N for asparagine.'],
 ['What is the observed mean of 6, 10 and one missing measurement?',['5.33','16','8'],2,'The two observed values sum to 16.'],
 ['A specimen appears twice after merging two exports. What should you check first?',['Which file is larger','Whether both rows refer to the same specimen and agree','Which row was last'],1,'Check the unit of observation and resolve conflicts before counting.'],
 ['GC among resolved bases of AGCNT is what percentage?',['50%','40%','60%'],0,'Two of the four resolved bases are G or C.'],
 ['A perfect alignment covers 20 of 100 query positions. What does it establish?',['All 100 positions match','Both molecules have the same function','The 20 aligned positions match'],2,'The remaining 80 positions are outside this alignment.'],
 ['Depths are 0, 1, 3 and 4. What fraction reaches at least 2×?',['75%','50%','100%'],1,'Two of four positions reach the threshold.'],
 ['A sunlit mean of 16 is compared with a shaded reference mean of 8. What is the log₂ fold change?',['1','2','−1'],0,'The ratio is two and its base-2 logarithm is one.'],
 ['All shaded leaves were measured in the morning and all sunlit leaves at noon. What limits a causal claim?',['Equal sample sizes','The units are the same','Collection time varies with light condition'],2,'The effects of time and light cannot be separated here.'],
 ['Which value represents an absent report?',['A confirmed zero','A missing value','The mean of other reports'],1,'No report was received to establish a count.'],
 ['One garden has 1 of 2 records linked and another has 8 of 10. What share of all records is linked?',['75%','65%','90%'],0,'Nine of twelve records have links.'],
 ['Which conclusion fits a fictional classroom archive?',['It estimates national biodiversity','It proves which garden is healthier','It describes the records in this exercise'],2,'The archive has no population sampling basis.']
];
function projectStatus(){
 const p=state.project10||{};
 return state.certs.capstone?'Demo certificate recorded':p.reviewed?'Report self-reviewed':p.report?'Draft in progress':'Ready to start';
}
function finalForm(){
 return '<form id="projectQuiz" onsubmit="gradeProject(event)">'+finalItems.map(([q,options],i)=>'<fieldset class="question" style="min-width:0;border:0;border-bottom:1px solid var(--line);padding:16px 0"><legend><strong>'+(i+1)+'. '+esc(q)+'</strong></legend>'+options.map((o,j)=>'<label class="choice" style="min-height:44px"><input style="min-width:18px;width:18px;height:18px;flex:none" required type="radio" name="q'+i+'" value="'+j+'"><span>'+esc(o)+'</span></label>').join('')+'<p id="explain10-'+i+'"></p></fieldset>').join('')+'<button class="btn">Grade assessment</button><p role="status" id="grade10"></p></form>';
}
function moduleTen(){
 const cell=moduleTwoCell;
 const sections=[
 ['Set your research question',`<p>Two fictional school gardens in Liberia have combined their plant specimen catalogues. A coordinator wants to know which garden has a higher proportion of specimens linked to a sequence record. A colleague counts four linked rows in Garden A and three in Garden B. Does that settle the question?</p>
 <p><strong>Your task</strong> is to audit the catalogue, calculate the proportions and write a short recommendation. Then complete a 12-question assessment covering the notebook series.</p>
 <p>Use only the invented archive below. One row is an export entry. Each specimen has a unique code across both gardens. A dash means the archive contains no recorded link. The labels R1 to R6 are fictional references.</p>
 <pre>Garden  Specimen  Link
A       A01       R1
A       A02       R2
A       A02       R2
A       A03       —
A       A04       R3
A       A05       —
B       B01       R4
B       B02       —
B       B03       R5
B       B04       R6</pre>
 <p>Before opening the outputs, write down your unit of analysis. Decide how you will treat repeated rows and missing links. Use a pen and paper if you prefer to save mobile data.</p>`],
 ['Audit the export',`<p>The Python version uses <code>None</code> for an absent link. A set of tuples keeps one copy of each identical pair. Compare the number of distinct pairs with the number of distinct specimen codes. If those totals differ, a specimen has conflicting entries and needs review.</p>`+cell(`rows = [("A01","R1"), ("A02","R2"),
        ("A02","R2"), ("A03",None),
        ("A04","R3"), ("A05",None),
        ("B01","R4"), ("B02",None),
        ("B03","R5"), ("B04","R6")]
pairs = set(rows)
codes = {code for code, link in rows}
print("Export entries", len(rows))
print("Distinct pairs", len(pairs))
print("Specimens", len(codes))
print("Conflict", len(pairs) != len(codes))`,'Export entries 10\nDistinct pairs 9\nSpecimens 9\nConflict False')+`<p>Try changing only the second occurrence of R2 to R9. The conflict flag should become true. For your report use the original table. The next exercise starts with the original records after removing the exact duplicate.</p>`],
 ['Compare the gardens',`<p>Each list contains one entry per specimen. Replace the two <code>None</code> assignments inside the loop. Count entries that have a link, then divide by the total for that garden. Keep unlinked specimens in the denominator.</p>`+cell(`gardens = {
    "A": ["R1", "R2", None, "R3", None],
    "B": ["R4", None, "R5", "R6"]
}
for name, links in gardens.items():
    linked = None  # count recorded links
    percent = None  # calculate percentage
    print(name, linked, "of", len(links), percent)`,'A None of 5 None\nB None of 4 None')+`<details><summary>Check your method and results</summary><pre>    linked = sum(x is not None for x in links)
    percent = 100 * linked / len(links)</pre><p>A has 3 of 5 linked (60%). B has 3 of 4 linked (75%). The difference is 15 percentage points. Counting A02 twice had made A look larger by raw linked count.</p></details>
 <p>Now compute the overall percentage across unique specimens. Compare it with the average of the two garden percentages.</p>`+cell(`linked = [3, 3]
totals = [5, 4]
pooled = 100 * sum(linked) / sum(totals)
print("Specimen percentage", round(pooled, 1))
print("Garden average", (60 + 75) / 2)`,'Specimen percentage 66.7\nGarden average 67.5')+`<p>Which percentage answers a question about all specimens? The first calculation weights each specimen equally. The second gives the two gardens equal weight.</p>`],
 ['Test the conclusion',`<p>Suppose the archive manager later finds a valid link for A03. Predict whether B would still have the higher proportion. Enter the revised number of linked specimens for A. This is a hypothetical scenario. Keep it separate from the original result.</p>`+cell(`revised_a = 3  # change this value
a = 100 * revised_a / 5
b = 100 * 3 / 4
print("A minus B in percentage points", a - b)`,'A minus B in percentage points -15.0')+`<details><summary>Interpret the change</summary><p>With four links, A reaches 80% and leads by five percentage points. One corrected record reverses the comparison. A useful recommendation is to check the missing links against source records before prioritising one garden.</p></details>`],
 ['Write and review your report',`<p>Write four to six sentences for the coordinator. Include the question, your method, the original results and a recommendation. Explain one limitation. All work stays in this browser. Use fictional details only.</p>
 <label for="reflection"><strong>Research brief</strong></label><textarea id="reflection" rows="10" maxlength="4000" placeholder="I compared…"></textarea>
 <button class="btn secondary" onclick="saveProject(false)">Save draft</button>
 <h4>Self-review checklist</h4>`+['I identified the fictional source and counted unique specimens.','I explained how I handled duplicates and unlinked specimens.','I gave both fractions, percentages and the direction of the difference.','I separated the hypothetical change from the original results and stated a limitation.'].map((t,i)=>'<label class="choice"><input style="min-width:18px;width:18px;height:18px;flex:none" type="checkbox" id="review10-'+i+'"><span>'+t+'</span></label>').join('')+`<button class="btn" onclick="saveProject(true)">Confirm self-review</button><p role="status" id="saved10"></p><p>The checklist records your own review. The site cannot assess the scientific quality of your writing. Save your draft before refreshing this page.</p>`],
 ['Final course assessment',`<p>Answer all 12 questions. A passing score is 9 out of 12 (75%). You can review the explanations and retry. The best score and your saved report stay in this browser.</p>`+finalForm()],
 ['Demo certificate',`<p>Confirm the report self-review, pass the assessment and create a local demo profile to unlock the project certificate. It records this project and assessment only. It does not verify prior notebook participation or confer an accredited qualification.</p><div id="finish10" class="notice" aria-live="polite"></div>`]
 ];
 return '<div class="notebook-layout"><aside class="sidebar notebook-index"><small>Project contents</small>'+sections.map(([t],i)=>'<a href="#notebook/10" onclick="jumpNotebook(\'project'+i+'\');return false">'+(i+1)+'. '+t+'</a>').join('')+'</aside><article class="notebook-paper"><div class="notebook-header"><span class="course-label">Module 10 · Online notebook</span><h2>Final Practical Research Project</h2><p>60–90 minutes · Applied Bioinformatics and Genomics</p><p>Audit a fictional plant archive, write a research brief and complete your final assessment. Each Python cell runs independently. Example outputs are available without loading Python.</p></div>'+sections.map(([t,b],i)=>'<section class="notebook-cell" id="project'+i+'"><h3>'+(i+1)+'. '+t+'</h3>'+b+'</section>').join('')+'</article></div>';
}
function startProject(){
 const p=state.project10??={};
 const field=$('#reflection');
 if(!notebookDraftsForProject().has('reflection'))field.value=p.report||'';
 for(let i=0;i<4;i++)$('#review10-'+i).checked=!!p.reviewed && field.value===p.report;
 $('#saved10').textContent=projectStatus();
 finishProject();
}
function notebookDraftsForProject(){return moduleDrafts[9]}
function saveProject(review){
 const p=state.project10??={};
 const value=$('#reflection').value;
 if(!value.trim()){ $('#saved10').textContent='Write a research brief first.';return }
 const checked=[0,1,2,3].every(i=>$('#review10-'+i).checked);
 p.report=value;
 p.reviewed=review&&checked;
 save();
 $('#saved10').textContent=p.reviewed?'Self-review recorded.':review?'Draft updated. Complete all four checks to confirm your review.':'Draft updated. Confirm your self-review when ready.';
 finishProject();
}
function gradeProject(event){
 event.preventDefault();
 const data=new FormData(event.currentTarget);
 let total=0;
 finalItems.forEach(([,opts,key,reason],i)=>{
 const correct=data.get('q'+i)===String(key);
 if(correct)total++;
 $('#explain10-'+i).textContent=(correct?'Correct. ':'Review. ')+reason;
 });
 const p=state.project10??={};
 p.best=Math.max(total,p.best||0);
 save();
 $('#grade10').textContent=total+'/12 · '+(total>=9?'Passed.':'Review the feedback and try again.');
 finishProject();
}
function finishProject(){
 const p=state.project10||{};
 if(p.reviewed && p.report?.trim() && p.best>=9 && state.profile && !state.certs.capstone){
 state.certs.capstone={code:'BG-DEMO-'+crypto.randomUUID().slice(0,8).toUpperCase(),name:state.profile.name,course:'Applied Bioinformatics and Genomics - Final Project',date:new Date().toISOString().slice(0,10),score:Math.round(p.best/12*1000)/10};
 save();
 }
 const cert=state.certs.capstone;
 $('#finish10').innerHTML='<p>Report '+(p.reviewed?'self-reviewed':'awaiting self-review')+' · Best score '+(p.best==null?'pending':p.best+'/12')+'</p>'+(cert?(state.revoked.includes(cert.code)?'Demo certificate revoked.':button('View demo certificate','certificates')):state.profile?'Complete the outstanding steps above.':button('Create demo profile','register/capstone','secondary'));
}
