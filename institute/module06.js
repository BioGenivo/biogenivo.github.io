function moduleSix(){
 const cell=moduleTwoCell;
 const sections=[
 ['A perfect match over how much?',`<p>Two classmates in Monrovia are reading the same fictional BLAST report. Mariama notices a hit with 100% identity. Joseph points to another with 90% identity. Their assignment asks which result tells them more about the <strong>whole query</strong>.</p>
 <pre>Query    ████████████████████
Hit A    ████                  100% identity
Hit B    ██████████████████     90% identity</pre>
 <p>Each block represents five query positions covered. The bars show span. They leave out which individual letters match. Keep your first choice in mind as you work through the evidence.</p>
 <p><strong>BLAST</strong> stands for Basic Local Alignment Search Tool. It searches a database for regions of sequence similarity. The starting sequence is the <strong>query</strong>. A database sequence is a <strong>subject</strong>. A subject reported by the search is a <strong>hit</strong>.</p>
 <p>A local alignment can cover a small region within a much longer sequence. A global alignment compares sequences end to end. The choice matters when you describe what a match covers. BLASTn compares nucleotide sequences and BLASTp compares protein sequences.</p>
 <p>All reports and letters in this lesson are invented. You will interpret prepared alignments and calculate summary values. No live BLAST search is needed.</p>`],
 ['Read an alignment by column',`<p>Module 5 compared strings already lined up. Now a dash holds a place in one row. Read each column from top to bottom. A vertical bar marks a match, a dot marks a mismatch and a blank marks a gap.</p>
 <pre>Column    12345678
Query     AC-GTTAC
          || ||.||
Subject   ACCGTGAC</pre>
 <p>Column 3 has a gap in the query. At column 6 the query has T and the subject has G. This display alone cannot tell us which sequence gained or lost a letter during evolution.</p>
 <p>Predict the three totals. The loop processes each pair of symbols once. Checking for a dash first keeps gap columns separate from mismatches.</p>`+cell(`query = "AC-GTTAC"
subject = "ACCGTGAC"
assert len(query) == len(subject)
matches = mismatches = gaps = 0
for a, b in zip(query, subject):
    if "-" in (a, b):
        gaps += 1
    elif a == b:
        matches += 1
    else:
        mismatches += 1
print("Matches", matches)
print("Mismatches", mismatches)
print("Gap columns", gaps)`,'Matches 6\nMismatches 1\nGap columns 1')+`<p>Check that the three counts add up to eight. Change the subject’s sixth letter to T. Which two counts change?</p><details><summary>Check your prediction</summary><p>Matches rise to seven and mismatches fall to zero. The gap remains in column 3.</p></details>`],
 ['Calculate percent identity',`<p>Percent identity measures exact matches across the aligned columns. For this BLAST-style example, the denominator includes the gap column. There are seven letters in the query row and eight alignment columns.</p>`+cell(`matches = 6
mismatches = 1
gap_columns = 1
columns = matches + mismatches + gap_columns
identity = 100 * matches / columns
print("Alignment columns", columns)
print("Identity", identity, "%")`,'Alignment columns 8\nIdentity 75.0 %')+`<p>Dividing six by seven would give about 85.7%. That calculation silently drops a column and changes the question. Always record the denominator alongside the percentage.</p>`],
 ['Calculate query coverage',`<p>Coverage asks how much of the full query appears in the alignment. Consider a separate 100-position query. One hit spans query positions 11 through 30, inclusive. Count both endpoints.</p>`+cell(`query_length = 100
start = 11
end = 30
span = end - start + 1
print("Positions covered", span)
print("Coverage", 100 * span / query_length, "%")`,'Positions covered 20\nCoverage 20.0 %')+`<p>Try setting both endpoints to 11. A single position is covered. This explains the extra one in the calculation.</p><p><strong>Two regions from one hit.</strong> Suppose positions 1–20 and 16–30 both align. Adding the lengths would count positions 16–20 twice. A Python set keeps each position once. The end of <code>range</code> is excluded, so we use 21 to include position 20.</p>`+cell(`first = set(range(1, 21))
second = set(range(16, 31))
covered = first | second
print("Overlap", len(first & second))
print("Unique positions", len(covered))
print("Coverage", 100 * len(covered) / 100, "%")`,'Overlap 5\nUnique positions 30\nCoverage 30.0 %')+`<p>For a subject with several aligned regions, check whether the report summarises one region or the entire subject. Here the combined coverage is 30%.</p>`],
 ['Interpret a BLAST report',`<p>The <strong>E-value</strong> estimates how many alignments with a score at least this high would be expected by chance in a search of this size under the statistical model. Smaller values indicate stronger evidence against a chance match under comparable conditions. Database size and scoring settings matter.</p>
 <p>For example, <code>2e-4</code> means 0.0002 expected matches. It does not measure the probability that two sequences have the same function.</p>
 <p>Return to the opening question. These illustrative values describe two single, ungapped regions from the same fictional 100-residue protein query.</p>
 <div class="nb-table-wrap"><table><thead><tr><th>Hit</th><th>Identical / aligned</th><th>Query span</th><th>E-value</th></tr></thead><tbody><tr><td>A</td><td>20 / 20</td><td>1–20</td><td>2e-4</td></tr><tr><td>B</td><td>81 / 90</td><td>1–90</td><td>3e-35</td></tr></tbody></table></div>
 <p>Predict which row has more exact matches. Run the cell to compare the two percentages side by side. The E-values are supplied with the fictional report.</p>`+cell(`hits = [("A", 20, 20), ("B", 81, 90)]
query_length = 100
for name, identical, aligned in hits:
    identity = 100 * identical / aligned
    coverage = 100 * aligned / query_length
    print(name, "identity", identity, "%")
    print(name, "coverage", coverage, "%")`,'A identity 100.0 %\nA coverage 20.0 %\nB identity 90.0 %\nB coverage 90.0 %')+`<details><summary>Which hit supports a broader comparison?</summary><p>B covers 90 positions and has 81 exact matches. A matches all 20 positions it covers, leaving 80 outside the alignment. B provides broader evidence for this question. A could still be relevant if the question focused on the first 20 positions. Neither row alone establishes a biological function.</p></details>`],
 ['Independent exercise',`<p>A new fictional report describes a 120-residue query. One ungapped region spans query positions 21–100 and contains 60 identical residues. Replace the three <code>None</code> values with calculations. The starter output gives a hint until you complete the task.</p>`+cell(`length = 120
start, end = 21, 100
matches = 60
span = None  # include both endpoints
identity = None  # use the alignment span
coverage = None  # use the whole query length
if span != 80:
    print("Check both endpoints.")
elif identity != 75:
    print("Check the identity denominator.")
elif coverage is None or abs(coverage - 200/3) > 0.05:
    print("Check the query length.")
else:
    print("Correct. Explain the two percentages.")`,'Check both endpoints.')+`<details><summary>Review the calculations</summary><pre>span = end - start + 1
identity = 100 * matches / span
coverage = 100 * span / length</pre><p>There are 80 aligned positions. Of these, 60 match exactly. The alignment covers 80 of the 120 query positions.</p></details>
 <label for="reflection"><strong>Write a two-sentence result</strong></label><p>Include both percentages and explain what the alignment leaves unknown.</p><textarea id="reflection" rows="5" placeholder="The aligned region spans…"></textarea>
 <details><summary>Compare with a model answer</summary><p>The region has 75% identity across 80 aligned positions and covers about 66.7% of the query. The remaining 40 query positions lie outside this alignment, so their similarity cannot be inferred from this result.</p></details>`],
 ['Knowledge check',sixQuiz()+`<h4>Further reading</h4><p>NCBI’s <a href="https://www.ncbi.nlm.nih.gov/books/NBK62051/">BLAST glossary</a> explains alignment terminology. The <a href="https://blast.ncbi.nlm.nih.gov/doc/blast-help/FAQ.html">BLAST FAQ</a> discusses E-values and search size.</p>`]
 ];
 return '<div class="notebook-layout"><aside class="sidebar notebook-index"><small>Module contents</small>'+sections.map(([title],i)=>'<a href="#notebook/6" onclick="jumpNotebook(\'six'+i+'\');return false">'+(i+1)+'. '+title+'</a>').join('')+'</aside><article class="notebook-paper"><div class="notebook-header"><span class="course-label">Module 06 · Online notebook</span><h2>Sequence Alignment and BLAST</h2><p>Beginner · 45–60 minutes</p><p>Read aligned columns, compare identity with coverage and explain an E-value. Open the example outputs to follow all six exercises on a slow connection.</p><div class="notice">Each cell runs independently. Python loads when you select Run cell. Reloading clears edits and quiz results.</div></div>'+sections.map(([title,body],i)=>'<section class="notebook-cell" id="six'+i+'"><h3>'+(i+1)+'. '+title+'</h3>'+body+'</section>').join('')+'</article></div>';
}
const questionsSix=[
 ['What can a local alignment show?',['Only full-length matches','Similarity within a region','The exact evolutionary history'],1,'A local alignment can cover part of a longer sequence.'],
 ['An alignment has 12 matches, two mismatches and two gap columns. What is the percent identity?',['75%','86%','100%'],0,'The denominator is 16 alignment columns.'],
 ['Which query span covers 20 positions when counting both endpoints?',['1–19','10–30','11–30'],2,'Subtract the start from the end and add one.'],
 ['Two regions cover 30 and 25 query positions with 10 in common. How many distinct positions are covered?',['55','45','35'],1,'Count the shared positions only once.'],
 ['What does a very small E-value indicate?',['Few such matches are expected by chance under the model','The proteins have identical functions','The hit covers the entire query'],0,'The E-value concerns chance alignments with a score at least as high in this search.']
];
function sixQuiz(){
 return '<p>Choose one answer per question. This is a practice score only.</p><form onsubmit="gradeSix(event)">'+questionsSix.map(([q,opts],i)=>'<fieldset style="min-width:0;margin:1rem 0;border:1px solid var(--line)"><legend><strong>'+(i+1)+'. '+esc(q)+'</strong></legend>'+opts.map((o,j)=>'<label style="display:flex;align-items:center;gap:10px;min-height:44px"><input style="min-width:18px;width:18px;height:18px;flex:none" required type="radio" name="q'+i+'" value="'+j+'">'+esc(o)+'</label>').join('')+'<p id="why6-'+i+'"></p></fieldset>').join('')+'<button class="btn">Check answers</button><p role="status" id="score6"></p></form>';
}
function gradeSix(e){
 e.preventDefault();
 const data=new FormData(e.currentTarget);
 let total=0;
 questionsSix.forEach(([,opts,key,why],i)=>{
 const right=data.get('q'+i)===String(key);
 if(right)total++;
 document.getElementById('why6-'+i).textContent=(right?'Correct. ':'Review. ')+why;
 });
 document.getElementById('score6').textContent=total+' of 5 correct. '+(total===5?'Practice complete.':'Review the explanations and try again.');
}
