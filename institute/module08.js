function moduleEight(){
 const cell=moduleTwoCell;
 const sections=[
 ['What does a leaf express?',`<p>In Module 2, a class in Bong County compared two rice leaves. Now the class has measurements from six different plants. The question is whether the measured RNA abundance of a fictional gene called Leaf A differs between shaded and sunlit leaves.</p>
 <p>A <strong>genome</strong> is the genetic material of an organism. A <strong>transcriptome</strong> is the collection of RNA molecules present in a cell or tissue at a particular time. It includes messenger RNAs and other RNAs. Cells can share the same DNA and still produce different amounts of RNA.</p>
 <p>In an RNA sequencing study, researchers use reads to estimate how much RNA is present. A count table summarises how many reads or fragments were assigned to each feature, such as a gene. The observed counts also depend on how much sequencing was done.</p>
 <p><strong>Opening puzzle.</strong> One sample has 40 reads assigned to Leaf A and another has 80. Does that establish that the second sample has twice the relative abundance? Make a prediction before continuing.</p>
 <p>All names and values below are invented for this lesson. We will work with summary tables. No external files are needed.</p>`],
 ['Compare equal shares',`<p>Module 7 showed why the number of reads matters. Imagine the first sample has 10,000 assigned reads overall and the second has 20,000. Divide each gene count by its own total to put the two samples on the same scale.</p>
 <pre>Sample   Leaf A   Total
S1           40   10000
L1           80   20000</pre>`+cell(`samples = [("S1", 40, 10000),
           ("L1", 80, 20000)]
for name, count, total in samples:
    share = 100 * count / total
    print(name, share, "%")`,'S1 0.4 %\nL1 0.4 %')+`<p>The counts doubled and so did the total. Leaf A occupies the same share in both samples. Change 80 to 120 and predict the second percentage.</p>
 <details><summary>Check the calculation</summary><p>120 divided by 20,000 is 0.006, or 0.6%. The share is now 1.5 times that of S1.</p></details>
 <p>This small example illustrates one reason for normalisation. Total-count percentages can also shift when other genes change. A full RNA-seq study needs a suitable normalisation method and a statistical model. For the remaining examples the class has received a separate table in comparable, normalised units.</p>`],
 ['Read a gene expression table',`<p>Each row is a gene. Each column represents one leaf from a different plant. S1 to S3 are shaded. L1 to L3 are sunlit. The units below are arbitrary and separate from the raw counts in the opening puzzle.</p>
 <pre>Gene      S1 S2 S3   L1 L2 L3
Leaf A     8 10 12   18 20 22
Leaf B    18 20 22    9 10 11
Leaf C     9 10 11    8 10 12</pre>
 <p>Predict which row has the same group mean on both sides. Each Python list holds one row. The slice <code>row[:3]</code> selects the first three numbers and <code>row[3:]</code> selects the rest.</p>`+cell(`table = {
    "A": [8, 10, 12, 18, 20, 22],
    "B": [18, 20, 22, 9, 10, 11],
    "C": [9, 10, 11, 8, 10, 12]
}
for gene, row in table.items():
    shade = row[:3]
    light = row[3:]
    print(gene, sum(shade) / len(shade),
          sum(light) / len(light))`,'A 10.0 20.0\nB 20.0 10.0\nC 10.0 10.0')+`<p>Leaf C has a mean of 10 in both groups. Its individual values still differ. In a real table, check the sample labels before grouping columns. Sorting columns alphabetically could silently reverse this comparison.</p>`],
 ['State the direction of change',`<p>Use shaded leaves as the reference group. Divide the sunlit mean by the shaded mean. The result is the <strong>fold change</strong>. A ratio of 2 means twice as much, 1 means equal means and 0.5 means half as much.</p>
 <p>A base-2 logarithm expresses these ratios on a scale centred at zero. Ask what power of 2 gives the ratio. For example, 2 raised to −1 equals one half.</p>`+cell(`from math import log2
means = [("A", 10, 20), ("B", 20, 10),
         ("C", 10, 10)]
for gene, shaded, sunlit in means:
    if shaded > 0 and sunlit > 0:
        ratio = sunlit / shaded
        print(gene, ratio, log2(ratio))
    else:
        print(gene, "Review zero values")`,'A 2.0 1.0\nB 0.5 -1.0\nC 1.0 0.0')+`<p>The columns show gene, ratio and log₂ fold change. Reverse the comparison by dividing shaded by sunlit. The sign of each nonzero log₂ result reverses. Always name the reference group.</p>
 <details><summary>Why check for zero?</summary><p>A zero denominator makes the ratio undefined. If the numerator alone is zero, the ratio is zero and its logarithm has no finite value. The example flags these cases for review. A zero count can occur even when some RNA is present.</p></details>`],
 ['Look beyond the mean',`<p>Different plants give the class biological replicates. Repeated measurements of the same material are technical replicates. Repeating one measurement can help assess technical variability, but it cannot reveal how much plants differ from one another.</p>
 <p>Two fictional groups have the same mean. Which group has one measurement far from the others? Use the range, the difference between the highest and lowest values, as a quick description of spread.</p>`+cell(`groups = {"X": [18, 20, 22],
          "Y": [4, 6, 50]}
for group, values in groups.items():
    mean = sum(values) / len(values)
    spread = max(values) - min(values)
    print(group, "mean", mean, "range", spread)`,'X mean 20.0 range 4\nY mean 20.0 range 46')+`<p>Group Y has a much wider range. The class should check the sample notes and consider plausible sources of variation before deciding how to interpret 50. Removing it solely because it is large would change the evidence.</p>
 <p><strong>Can we call Leaf A statistically significant?</strong> We have calculated a difference in group means. To assess how strong the evidence is, researchers also model variation between samples. When testing many genes they account for multiple comparisons to limit false discoveries. This exercise performs no significance test.</p>`],
 ['Read the study notes',`<p>The class finds an overlooked detail. All shaded leaves were collected in the morning and all sunlit leaves in the afternoon. The following code groups the notes by light condition. A set keeps each different time label once.</p>`+cell(`notes = [
    ("shade", "AM"), ("shade", "AM"),
    ("shade", "AM"), ("sun", "PM"),
    ("sun", "PM"), ("sun", "PM")
]
for group in ["shade", "sun"]:
    times = {t for g, t in notes if g == group}
    print(group, sorted(times))`,"shade ['AM']\nsun ['PM']")+`<p>Collection time and light condition vary together. This is <strong>confounding</strong>. The table alone cannot separate their effects. Even a large fold change cannot settle the cause.</p>
 <details><summary>How could the class improve the comparison?</summary><p>They could compare shaded and sunlit leaves at the same time of day, or include both conditions at each collection time. Comparable leaf ages and independent plants would also help interpretation.</p></details>`],
 ['Independent exercise',`<p>Leaf D was measured in the same six samples. Calculate both means and the log₂ fold change for sunlit relative to shaded leaves. Replace each <code>None</code> with a calculation and run the cell.</p>`+cell(`from math import log2
shade = [12, 16, 20]
sun = [6, 8, 10]
shade_mean = None
sun_mean = None
log_change = None

if shade_mean != 16 or sun_mean != 8:
    print("Check both group means.")
elif log_change != -1:
    print("Check the reference group and log base.")
else:
    print("Correct. Explain the direction.")`,'Check both group means.')+`<details><summary>Review a solution</summary><pre>shade_mean = sum(shade) / len(shade)
sun_mean = sum(sun) / len(sun)
log_change = log2(sun_mean / shade_mean)</pre><p>The ratio is 8/16, or 0.5. The log₂ fold change is −1. A negative value describes the direction of the comparison. Both RNA abundance estimates are positive.</p></details>
 <label for="reflection"><strong>Write a two-sentence report</strong></label><p>Give the direction and size of the difference, then explain one reason the class cannot attribute it to sunlight alone.</p><textarea id="reflection" rows="5" placeholder="Across the three plants per group…"></textarea>
 <details><summary>Compare with a model report</summary><p>Leaf D had half the mean normalised RNA abundance in sunlit leaves compared with shaded leaves (8 versus 16 units, log₂ fold change −1). The groups were sampled at different times of day, so the difference could also reflect collection time.</p></details>`],
 ['Knowledge check',eightQuiz()+`<h4>Further reading</h4><p>Read the <a href="https://www.genome.gov/about-genomics/fact-sheets/Transcriptome-Fact-Sheet">NHGRI transcriptome fact sheet</a> and the <a href="https://www.ebi.ac.uk/training/online/courses/functional-genomics-ii-common-technologies-and-data-analysis-methods/rna-sequencing/performing-a-rna-seq-experiment/design-considerations/number-of-replicates/">EMBL-EBI guide to biological and technical replicates</a>.</p>`]
 ];
 return '<div class="notebook-layout"><aside class="sidebar notebook-index"><small>Module contents</small>'+sections.map(([title],i)=>'<a href="#notebook/8" onclick="jumpNotebook(\'eight'+i+'\');return false">'+(i+1)+'. '+title+'</a>').join('')+'</aside><article class="notebook-paper"><div class="notebook-header"><span class="course-label">Module 08 · Online notebook</span><h2>Transcriptomics and Gene Expression</h2><p>Beginner · 45–60 minutes</p><p>Compare RNA measurements, interpret fold changes and identify a limitation in a fictional rice study. Open the example outputs to follow all six exercises on a slow connection.</p><div class="notice">Each cell runs independently. Python loads when you select Run cell. Reloading clears edits and quiz results.</div></div>'+sections.map(([title,body],i)=>'<section class="notebook-cell" id="eight'+i+'"><h3>'+(i+1)+'. '+title+'</h3>'+body+'</section>').join('')+'</article></div>';
}
const questionsEight=[
 ['What does a transcriptome describe?',['The RNA present in a sample at a particular time','All the DNA of an organism','Only the proteins made by a cell'],0,'A transcriptome includes messenger RNA and other RNA molecules.'],
 ['A gene count doubles and the total assigned reads also double. What happens to the share?',['It doubles','It halves','It stays the same'],2,'Doubling both numerator and denominator leaves their ratio unchanged.'],
 ['The sunlit mean is 12 and the shaded mean is 24. What is the log₂ fold change for sunlit relative to shaded?',['1','−1','0.5'],1,'The ratio is 0.5 and its base-2 logarithm is −1.'],
 ['Which comparison includes biological replication?',['Three independent plants per group','Three measurements of one RNA sample','Three copies of one data file'],0,'Independent plants capture variation between plants.'],
 ['Why does the collection schedule limit the conclusion?',['Every group has three plants','The data contain positive numbers','Time of day and light condition vary together'],2,'The class cannot isolate the effects of light and time in this comparison.']
];
function eightQuiz(){
 return '<p>Choose one answer per question. This is a practice score only.</p><form onsubmit="gradeEight(event)">'+questionsEight.map(([q,opts],i)=>'<fieldset style="min-width:0;margin:1rem 0;border:1px solid var(--line)"><legend><strong>'+(i+1)+'. '+esc(q)+'</strong></legend>'+opts.map((o,j)=>'<label style="display:flex;align-items:center;gap:10px;min-height:44px"><input style="min-width:18px;width:18px;height:18px;flex:none" required type="radio" name="q'+i+'" value="'+j+'">'+esc(o)+'</label>').join('')+'<p id="why8-'+i+'"></p></fieldset>').join('')+'<button class="btn">Check answers</button><p role="status" id="score8"></p></form>';
}
function gradeEight(e){
 e.preventDefault();
 const data=new FormData(e.currentTarget);
 let total=0;
 questionsEight.forEach(([,opts,key,why],i)=>{
 const right=data.get('q'+i)===String(key);
 if(right)total++;
 document.getElementById('why8-'+i).textContent=(right?'Correct. ':'Review. ')+why;
 });
 document.getElementById('score8').textContent=total+' of 5 correct. '+(total===5?'Practice complete.':'Review the explanations and try again.');
}
