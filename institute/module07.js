function moduleSeven(){
 const cell=moduleTwoCell;
 const sections=[
 ['What does a sequencing read represent?',`<p>Imagine a class in Bong County studying a small region of rice DNA. Two teams each report an average depth of 2×. One team says it saw every position. The other says it missed half of them. Can both reports be right?</p>
 <p>Next-generation sequencing (NGS) refers to technologies that read many nucleic acid fragments in parallel. An instrument records signals. Software interprets those signals as letters, a process called <strong>base calling</strong>. A <strong>read</strong> is a sequence of these calls.</p>
 <p>A read represents part of the material under study. Many reads can come from one sample. If you have 1,000 reads from one plant, you still have observations from one plant.</p>
 <pre>One plant
  └─ One leaf sample
       ├─ Read 1
       ├─ Read 2
       └─ Read 3 …</pre>
 <p>This lesson uses tiny invented records and summary counts for hand calculations. None of the numbers describe real rice samples or a laboratory run.</p>
 <p>Start with three reads. Their lengths are given in bases. Predict the total number of base calls and the average length per read.</p>`+cell(`lengths = [8, 6, 10]
total = sum(lengths)
print("Reads", len(lengths))
print("Base calls", total)
print("Mean length", total / len(lengths))`,'Reads 3\nBase calls 24\nMean length 8.0')+`<p>Twenty-four calls can include repeated observations of the same position. The total alone cannot tell us how many distinct positions were covered.</p>`],
 ['Read a FASTQ record',`<p>Module 4 introduced FASTA, which stores sequence text with an identifier. FASTQ adds a quality value for each base call. Here is a common four-line representation.</p><pre>@CLASS_07
ACGTTA
+
II?I?I</pre>
 <ol><li>The first line begins with @ and identifies the read.</li><li>The second line holds the called bases.</li><li>The plus sign separates sequence and quality information.</li><li>The last line holds one encoded quality character per base.</li></ol>
 <p>Read the sequence and quality lines vertically. The third base, G, has a question mark beneath it. That punctuation represents a numerical score in this encoding. It does not mean the letter is missing.</p>`+cell(`bases = "ACGTTA"
quality = "II?I?I"
print("Base calls", len(bases))
print("Quality symbols", len(quality))
print("Lengths agree", len(bases) == len(quality))`,'Base calls 6\nQuality symbols 6\nLengths agree True')+`<p>Remove the last quality symbol and run again. A length mismatch flags an incomplete pairing. Equal lengths alone cannot establish whether the calls are accurate.</p>`],
 ['Read a quality score',`<p>A Phred score describes the estimated chance that an individual base call is wrong. Every ten-point rise corresponds to a tenfold decrease in estimated error probability.</p>
 <div class="nb-table-wrap"><table><thead><tr><th>Score</th><th>Estimated error probability per call</th></tr></thead><tbody><tr><td>Q10</td><td>1 in 10</td></tr><tr><td>Q20</td><td>1 in 100</td></tr><tr><td>Q30</td><td>1 in 1,000</td></tr><tr><td>Q40</td><td>1 in 10,000</td></tr></tbody></table></div>
 <p>In the Phred+33 encoding used here, ? means Q30 and I means Q40. The third and fifth calls have the lower of the two scores. A lower score alone cannot tell you that either call is wrong.</p>
 <p>Python uses <code>**</code> for powers. Predict how many times the estimated error probability falls from Q20 to Q40.</p>`+cell(`for score in [20, 30, 40]:
    probability = 10 ** (-score / 10)
    print("Q", score, "error %", round(100 * probability, 3))`,'Q 20 error % 1.0\nQ 30 error % 0.1\nQ 40 error % 0.01')+`<details><summary>Check the comparison</summary><p>It falls by a factor of 100. The values describe individual calls. A Q30 label on one letter gives no guarantee about every other letter in the read.</p></details>`],
 ['Count observations at each position',`<p>Return to the class in Bong County. A reference is the sequence used as a coordinate system. Once reads have been placed against it, <strong>depth</strong> counts how many times each position is covered. In this diagram a block means one observation and a dot means none.</p>
 <pre>Position    1 2 3 4 5 6 7 8
Read A      ■ ■ ■ ■ · · · ·
Read B      · · ■ ■ ■ ■ · ·
Read C      · · · · ■ ■ ■ ■
Depth       1 1 2 2 2 2 1 1</pre>
 <p>Read down column 3. Both A and B cover it. All eight columns have at least one observation. The next calculation uses the bottom row only.</p>`+cell(`depth = [1, 1, 2, 2, 2, 2, 1, 1]
observations = sum(depth)
print("Observations", observations)
print("Reference positions", len(depth))
print("Mean depth", observations / len(depth))`,'Observations 12\nReference positions 8\nMean depth 1.5')+`<p>Mean depth can be fractional even though each individual column has a whole number of observations. Module 6 measured how much of a query was aligned. Here the denominator is the number of positions in the chosen reference region.</p>`],
 ['Same mean, different coverage',`<p><strong>Breadth of coverage</strong> is the fraction of reference positions reaching a stated depth. Use at least one observation for this exercise. A zero still counts towards the length of the reference.</p>
 <pre>Position   1 2 3 4 5 6 7 8
Team A     2 2 2 2 2 2 2 2
Team B     4 4 4 4 0 0 0 0</pre>
 <p>Count how many positions meet the threshold in each row. The loop below adds one to the count each time a position qualifies.</p>`+cell(`teams = {
    "A": [2, 2, 2, 2, 2, 2, 2, 2],
    "B": [4, 4, 4, 4, 0, 0, 0, 0]
}
threshold = 1
for name, depths in teams.items():
    covered = 0
    for value in depths:
        if value >= threshold:
            covered += 1
    mean = sum(depths) / len(depths)
    breadth = 100 * covered / len(depths)
    print(name, "mean", mean, "breadth %", breadth)`,'A mean 2.0 breadth % 100.0\nB mean 2.0 breadth % 50.0')+`<p>Both reports are correct. The same 16 observations cover different parts of the region. Team B has no observations for positions 5–8. This alone cannot show that those positions are absent from the plant.</p>
 <details><summary>Change the threshold to 3. What happens?</summary><p>Team A has 0% breadth at 3× and Team B has 50%. Both means stay at 2×. This demonstrates why a report should state the threshold. Three is an exercise value, not a recommended cutoff.</p></details>`],
 ['Independent exercise',`<p>A third team sends six depth values. Calculate mean depth and breadth at 2× or greater. Replace the three <code>None</code> values with calculations. A comparison such as <code>value &gt;= 2</code> contributes one for true and zero for false when summed in Python.</p>`+cell(`depths = [0, 1, 2, 2, 3, 4]
threshold = 2
mean = None  # total divided by all positions
covered = None  # count qualifying positions
breadth = None  # percentage of all positions
if mean != 2:
    print("Include all six positions in the mean.")
elif covered != 4:
    print("Include values equal to the threshold.")
elif breadth is None or abs(breadth - 200/3) > 0.05:
    print("Check the denominator and percentage.")
else:
    print("Correct. Explain the uncovered position.")`,'Include all six positions in the mean.')+`<details><summary>Review the solution</summary><pre>mean = sum(depths) / len(depths)
covered = sum(v >= threshold for v in depths)
breadth = 100 * covered / len(depths)</pre><p>The twelve observations give a mean depth of 2×. Four of six positions reach 2×. Position 1 has zero observations and position 2 has one.</p></details>
 <label for="reflection"><strong>Write a two-sentence finding for the class</strong></label><p>Report the mean, breadth and threshold. Explain why saying “every position was read twice” would be misleading.</p><textarea id="reflection" rows="5" placeholder="Across the six positions…"></textarea>
 <details><summary>Compare with a model answer</summary><p>Across the six positions, mean depth was 2× and 66.7% of positions had at least two observations. Depth ranged from zero to four, so the average hides a gap at the first position.</p></details>`],
 ['Knowledge check',sevenQuiz()+`<h4>Further reading</h4><p>Read the FASTQ section of the <a href="https://www.ncbi.nlm.nih.gov/sra/docs/submitformats/">NCBI file format guide</a> and Illumina’s <a href="https://www.illumina.com/science/technology/next-generation-sequencing/plan-experiments/quality-scores.html">explanation of quality scores</a>.</p>`]
 ];
 return '<div class="notebook-layout"><aside class="sidebar notebook-index"><small>Module contents</small>'+sections.map(([title],i)=>'<a href="#notebook/7" onclick="jumpNotebook(\'seven'+i+'\');return false">'+(i+1)+'. '+title+'</a>').join('')+'</aside><article class="notebook-paper"><div class="notebook-header"><span class="course-label">Module 07 · Online notebook</span><h2>Introduction to Next-Generation Sequencing</h2><p>Beginner · 45–60 minutes</p><p>Read a FASTQ entry, interpret base-call quality and compare depth with breadth of coverage. Open the example outputs to follow all six exercises on a slow connection.</p><div class="notice">Each cell runs independently. Python loads when you select Run cell. Reloading clears edits and quiz results.</div></div>'+sections.map(([title,body],i)=>'<section class="notebook-cell" id="seven'+i+'"><h3>'+(i+1)+'. '+title+'</h3>'+body+'</section>').join('')+'</article></div>';
}
const questionsSeven=[
 ['What can 500 reads from a single leaf tell you about sample count?',['There were 500 plants','There were 500 leaves','All reads could come from one sample'],2,'Read count and the number of biological samples measure different things.'],
 ['How many quality symbols accompany eight bases in a FASTQ record?',['Eight','Four','Sixteen'],0,'Each base call has one associated quality value.'],
 ['What does Q30 mean for one base call?',['30% estimated error','1 in 1,000 estimated error','Every call in the read is correct'],1,'Q30 corresponds to an estimated error probability of 0.001 for the call.'],
 ['Depths are 0, 0, 4 and 4. What is the mean depth?',['4×','1×','2×'],2,'Divide eight observations by all four positions.'],
 ['Depths are 0, 1, 2 and 3. What breadth reaches at least 2×?',['50%','75%','100%'],0,'Two of four positions have at least two observations.']
];
function sevenQuiz(){
 return '<p>Choose one answer per question. This is a practice score only.</p><form onsubmit="gradeSeven(event)">'+questionsSeven.map(([q,opts],i)=>'<fieldset style="min-width:0;margin:1rem 0;border:1px solid var(--line)"><legend><strong>'+(i+1)+'. '+esc(q)+'</strong></legend>'+opts.map((o,j)=>'<label style="display:flex;align-items:center;gap:10px;min-height:44px"><input style="min-width:18px;width:18px;height:18px;flex:none" required type="radio" name="q'+i+'" value="'+j+'">'+esc(o)+'</label>').join('')+'<p id="why7-'+i+'"></p></fieldset>').join('')+'<button class="btn">Check answers</button><p role="status" id="score7"></p></form>';
}
function gradeSeven(e){
 e.preventDefault();
 const data=new FormData(e.currentTarget);
 let total=0;
 questionsSeven.forEach(([,opts,key,why],i)=>{
 const right=data.get('q'+i)===String(key);
 if(right)total++;
 document.getElementById('why7-'+i).textContent=(right?'Correct. ':'Review. ')+why;
 });
 document.getElementById('score7').textContent=total+' of 5 correct. '+(total===5?'Practice complete.':'Review the explanations and try again.');
}
