function moduleNine(){
 const cell=moduleTwoCell;
 const sections=[
 ['Choose a question the data can answer',`<p>A fictional student group in Monrovia is preparing a one-page research brief. A chart shows more records from one county than another. Can the group conclude that the condition being studied is more common there?</p>
 <p>Before comparing counts, ask what one row represents, who or what was included, and which observations are missing. In Module 7, many reads could come from one sample. Here, many records can come from one place, one survey or even one observation.</p>
 <div class="notice">Every classroom number, label and record below is fictional. The linked sources provide background on Liberia. The exercises do not estimate actual disease rates, laboratory performance or species distributions.</div>
 <p>Bioinformatics connects molecular measurements with information about their origin. That information is called <strong>metadata</strong>. A record might contain a code for a specimen, the study that produced it and a link to a sequence record. A national summary uses a different unit of observation. Check what each source represents before combining information.</p>
 <details><summary>What would you need to compare counties fairly?</summary><p>Start with the same definition and reporting period. Ask how many people or sites were eligible, how observations were selected and what fraction was recorded. A bigger collection can produce more records even when the underlying proportion is lower.</p></details>`],
 ['Malaria reporting and denominators',`<p>The <a href="https://www.who.int/publications/m/item/malaria-2025-liberia-country-profile" target="_blank" rel="noopener">WHO malaria profile for Liberia</a> provides national context. Our separate classroom example asks a narrower question. What fraction of recorded tests were positive at two fictional sites during one month?</p>
 <pre>Site     Positive   Tests
A            24       120
B            15        50</pre>
 <p>First choose the site with more positive tests. Now divide each positive count by the number of tests recorded at that site.</p>`+cell(`sites = [("A", 24, 120), ("B", 15, 50)]
for site, positive, tests in sites:
    if tests > 0:
        print(site, 100 * positive / tests, "%")
    else:
        print(site, "No tests to compare")`,'A 20.0 %\nB 30.0 %')+`<p>A has more positive tests. B has a higher percentage among recorded tests. People who were never tested are outside this table, and one person might have more than one test. These percentages cannot establish community prevalence.</p>
 <p><strong>Try it.</strong> Change B to 15 positive tests out of 100. Which comparison changes?</p><details><summary>Check your prediction</summary><p>B now has 15% positive tests. A still has more positive results and now also has the higher percentage.</p></details>`],
 ['Combine reports with different sample sizes',`<p>A classmate averages 20% and 30% and gets 25%. That gives the two sites equal weight. The question for the brief concerns all recorded tests together, so each test should have equal weight.</p>`+cell(`positive = [24, 15]
tests = [120, 50]
pooled = 100 * sum(positive) / sum(tests)
print("Positive tests", sum(positive))
print("All tests", sum(tests))
print("Pooled percentage", round(pooled, 1))`,'Positive tests 39\nAll tests 170\nPooled percentage 22.9')+`<p>Site A contributes 120 of the 170 tests. The pooled result is closer to its 20% because it contributes more observations. Neither calculation makes the two sites representative of Liberia.</p>
 <details><summary>When would 25% answer the question?</summary><p>It describes the mean of these two site percentages when both sites get equal weight. State whether the unit you are averaging is a site or a test.</p></details>`],
 ['Antimicrobial resistance and reporting gaps',`<p>Liberia’s <a href="https://cdn.who.int/media/docs/default-source/antimicrobial-resistance/amr-spc-npm/nap-library/national-action-plan-on-amr_republic-of-liberia.pdf" target="_blank" rel="noopener">national action plan on antimicrobial resistance</a> gives historical context for surveillance. In a fictional archive, the students check how many monthly summaries arrived. They expect one per site per month.</p>
 <p>A zero in the table means a report was submitted and listed zero records. <code>None</code> means that the report is missing. Which months can the students describe?</p>`+cell(`reports = {"Jan": 8, "Feb": 0,
           "Mar": None, "Apr": 4}
received = 0
for month, count in reports.items():
    if count is None:
        print(month, "missing")
    else:
        received += 1
print("Completeness", 100 * received / len(reports), "%")`,'Mar missing\nCompleteness 75.0 %')+`<p>February counts towards completeness. March remains unknown. The 75% figure describes reports received. It says nothing about the percentage of samples classified as resistant. Describing a resistance pattern would require information about which samples were tested and what was measured.</p>`],
 ['Biodiversity and duplicate records',`<p>The <a href="https://analytics-files.gbif.org/country/LR/GBIF_CountryReport_LR.pdf" target="_blank" rel="noopener">GBIF Liberia country report</a> describes biodiversity data sharing. Consider a fictional coastal survey near Buchanan. Some plant observations appear twice after two exports are combined.</p>
 <p>Each observation in this exercise has a unique code within one project. A second sighting of the same species gets its own code. Count the distinct observations and species separately.</p>`+cell(`rows = [("E1", "Fern A"), ("E2", "Fern A"),
        ("E1", "Fern A"), ("E3", "Grass B")]
events = {code for code, name in rows}
species = {name for code, name in rows}
print("Rows", len(rows))
print("Observations", len(events))
print("Species labels", len(species))`,'Rows 4\nObservations 3\nSpecies labels 2')+`<p>E1 occurs twice. E2 is a different observation of the same plant type. Removing every repeated species label would erase a genuine observation. In a real archive, first verify the identifier rules and investigate conflicting duplicates.</p>
 <p><strong>Connect to Module 4.</strong> A specimen may also have a DNA barcode record, a short sequence used to help identify an organism. The sequence accession and observation code have different jobs. A shared species name alone cannot establish which specimen supplied a sequence.</p>`],
 ['Link a specimen to a reference record',`<p>Suppose the coastal project gives each specimen a code. A second table associates some specimens with sequence record labels. The labels below are invented and cannot be looked up in a database. Predict which specimen will need follow-up.</p>`+cell(`specimens = ["S01", "S02", "S03"]
links = {"S01": "CLASS_A", "S03": "CLASS_C"}
for code in specimens:
    print(code, links.get(code, "No link recorded"))`,'S01 CLASS_A\nS02 No link recorded\nS03 CLASS_C')+`<p>For S02 the table has no link. A sequence might exist elsewhere, or the specimen may never have been sequenced. The available metadata cannot distinguish these explanations.</p>
 <p><strong>Responsible reporting.</strong> Use the classroom codes here. Keep personal identifiers, private sample records and precise locations of sensitive species out of a public notebook. A code alone does not guarantee anonymity.</p>`],
 ['Independent exercise',`<p>Two fictional school gardens send a combined archive summary. Garden A lists 16 linked specimens out of 20. Garden B lists 9 out of 10. Each specimen occurs once. Your editor wants the proportion of all specimens with a sequence link and the number still lacking one.</p>
 <p>Replace each <code>None</code> with a calculation. Round the final percentage to one decimal place using <code>round(value, 1)</code>.</p>`+cell(`linked = [16, 9]
total = [20, 10]
linked_count = None
missing_count = None
percentage = None
if linked_count != 25:
    print("Add the linked counts.")
elif missing_count != 5:
    print("Subtract linked from all specimens.")
elif percentage != 83.3:
    print("Use the combined denominator and round.")
else:
    print("Correct. Summarise the archive.")`,'Add the linked counts.')+`<details><summary>Review the calculations</summary><pre>linked_count = sum(linked)
missing_count = sum(total) - linked_count
percentage = round(100 * linked_count / sum(total), 1)</pre><p>The unweighted mean of the garden percentages would be 85%. The specimen-level question gives the larger garden more weight.</p></details>
 <label for="reflection"><strong>Write a two-sentence briefing</strong></label><p>Give the numerator, denominator and percentage. Explain what a missing link means and limit your conclusion to these gardens.</p><textarea id="reflection" rows="5" placeholder="In the two fictional school gardens…"></textarea>
 <details><summary>Compare with a model answer</summary><p>Across the two fictional gardens, 25 of 30 specimens (83.3%) had a recorded sequence link. The five missing links leave the sequencing status of those specimens uncertain.</p></details>`],
 ['Knowledge check',nineQuiz()+`<h4>Prepare for the final project</h4><p>Choose one classroom example. Write down the question, unit of observation, calculation and one limitation. These four points will give you a starting outline for Module 10.</p>`]
 ];
 return '<div class="notebook-layout"><aside class="sidebar notebook-index"><small>Module contents</small>'+sections.map(([title],i)=>'<a href="#notebook/9" onclick="jumpNotebook(\'nine'+i+'\');return false">'+(i+1)+'. '+title+'</a>').join('')+'</aside><article class="notebook-paper"><div class="notebook-header"><span class="course-label">Module 09 · Online notebook</span><h2>Bioinformatics Applications in Liberia</h2><p>Beginner · 45–60 minutes</p><p>Interpret health reports, check biodiversity records and connect specimens to sequence identifiers. Open the example outputs to follow all six exercises on a slow connection.</p><div class="notice">Each cell runs independently. Python loads when you select Run cell. Reloading clears edits and quiz results.</div></div>'+sections.map(([title,body],i)=>'<section class="notebook-cell" id="nine'+i+'"><h3>'+(i+1)+'. '+title+'</h3>'+body+'</section>').join('')+'</article></div>';
}
const questionsNine=[
 ['What does 15 positive tests out of 50 recorded tests describe?',['The share of all residents infected','The percentage positive among recorded tests','The number of unique patients'],1,'The denominator counts tests. A person can contribute more than one test.'],
 ['How do you calculate a combined percentage across all tests?',['Divide total positives by total tests and multiply by 100','Average the percentages without weights','Use the larger percentage'],0,'The combined denominator includes each test once.'],
 ['A monthly report is missing. How should its count be represented?',['Zero','The previous count','Unknown'],2,'No report was available to establish a count.'],
 ['Two different observation codes have the same species name. What should you check first?',['Which name is shorter','Whether the codes represent distinct observations','Which row was exported last'],1,'A species can be observed more than once.'],
 ['A specimen has no sequence link in a table. What can you conclude?',['It was never sequenced','The specimen was lost','The link is absent from this table'],2,'The table alone cannot explain why the link is missing.']
];
function nineQuiz(){
 return '<p>Choose one answer per question. This is a practice score only.</p><form onsubmit="gradeNine(event)">'+questionsNine.map(([q,opts],i)=>'<fieldset style="min-width:0;margin:1rem 0;border:1px solid var(--line)"><legend><strong>'+(i+1)+'. '+esc(q)+'</strong></legend>'+opts.map((o,j)=>'<label style="display:flex;align-items:center;gap:10px;min-hnine:44px"><input style="min-width:18px;width:18px;hnine:18px;flex:none" required type="radio" name="q'+i+'" value="'+j+'">'+esc(o)+'</label>').join('')+'<p id="why9-'+i+'"></p></fieldset>').join('')+'<button class="btn">Check answers</button><p role="status" id="score9"></p></form>';
}
function gradeNine(e){
 e.preventDefault();
 const data=new FormData(e.currentTarget);
 let total=0;
 questionsNine.forEach(([,opts,key,why],i)=>{
 const right=data.get('q'+i)===String(key);
 if(right)total++;
 document.getElementById('why9-'+i).textContent=(right?'Correct. ':'Review. ')+why;
 });
 document.getElementById('score9').textContent=total+' of 5 correct. '+(total===5?'Practice complete.':'Review the explanations and try again.');
}
