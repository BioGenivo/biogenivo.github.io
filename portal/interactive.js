'use strict';
// One row per teaching section. Question, two labelled views and the interpretation.
const visualSections=`
How can a computer describe DNA?|Read bases|DNA:ACGTACGT|Count letters|#Count;A=2,C=2,G=2,T=2|Bioinformatics uses computation to study biological data. Counts summarise composition but lose the order of bases.
Which record tells you what was measured?|Sequence|DNA:AGCT|Metadata|Sample → Leaf 1 → DNA|A sequence gives the order of letters. Metadata give context such as the sample, molecule and collection method.
Can these data answer the question?|Ask|Leaf length → Measure → Compare|Check|Leaf length → DNA only → Unknown|Match the evidence to the question. A DNA string alone cannot tell you the measured length of a leaf.
Which letters contribute to GC content?|Sequence|DNA:ACGTACGTTGCA|Highlight GC|DNA:A*C*GTA*C*GTT*G*CA|Six of twelve bases are G or C. In Python, len counts characters. Try the calculator below with a different sequence.
Where do the two samples differ?|Compare|Ref:ACGTACGTTGCA/Sample:ACGTTCGTTGGA|Mark changes|Ref:ACGT*ACGTTG*CA/Sample:ACGT*TCGTTG*GA|Positions 5 and 11 differ, counting from 1. Compare corresponding positions only after checking orientation and alignment.
Can a small sample represent Liberia?|Sample|School → 12 leaves → Local data|Wider claim|Liberia → Many sites → More data|A classroom sample describes the sampled leaves. A national estimate needs a sampling plan that represents the target population.
Which base changed at position three?|Compare|Ref:AACCGGTTAACC/Sample:AATCGGTTAAGC|Inspect position 3|Ref:AA*CCGGTTAACC/Sample:AA*TCGGTTAAGC|C in the reference corresponds to T in the sample. Find the other difference, then complete the Python challenge.

How do DNA strands pair?|One strand|5′ → 3′:ACGT|Add partner|5′ → 3′:ACGT/3′ → 5′:TGCA|The strands run in opposite directions. A pairs with T and C with G.
Where does one gene fit?|Zoom in|Genome → Chromosome → Gene|Zoom out|Gene → Chromosome → Genome|A human chromosome contains DNA packaged with proteins. A gene is a region that produces a functional RNA, sometimes translated into protein.
Which strand matches the RNA apart from T and U?|DNA strands|Coding 5′:A*TGGC*T*TAA/Template 3′:TACCGAATT|RNA copy|Coding 5′:A*TGGC*T*TAA/RNA 5′:A*UGGC*U*UAA|RNA polymerase reads the template strand. Here each row starts at the marked end. The unprocessed RNA matches the coding strand with U in place of T.
Does a different codon always change the protein?|Original|AUG → GCU → UAA|Change GCU|AUG → GCC → UAA|In this reading frame, AUG specifies methionine, GCU and GCC both specify alanine, and UAA signals stop under the standard code.
Can the same gene give different RNA levels?|Two leaves|#Normalised RNA units;Shade=12,Sun=24|Equal levels|#Normalised RNA units;Shade=12,Sun=12|Cells can regulate transcription and RNA breakdown differently. The original ratio is 2. One leaf per condition cannot establish a light effect.

What happens to the value when units change?|Centimetres|A01 → 12.5 → cm|Millimetres|A01 → 125 → mm|Multiply centimetres by ten for millimetres. Keep the identifier as text and the measurement as a number.
Which value does plot_a[2] select?|Leaf IDs|Leaf:1234|Python indices|Index:01*23|Python indexes from zero. Index 2 is the third leaf, whose value is None, meaning missing.
What should a loop keep?|All leaves|#Length in cm;A01=12.5,A02=14,A03=?,A04=15.5|Measured only|#Length in cm;A01=12.5,A02=14,A04=15.5|Visit every value. Keep it if it is not None. A measured zero would stay in the list.
What if you enter zero for a missing leaf?|Measured only|#Mean in cm @16;42 ÷ 3=14|Insert zero|#Mean in cm @16;42 ÷ 4=10.5|Adding a zero changes the denominator. The observed mean describes the measured leaves and may differ from the whole plot mean.
What should mean_cm return for an empty list?|With data|8 and 10 → 18 ÷ 2 → 9 cm|No data|Empty list → No mean → None|A function can check for zero observations before division. Return None when the mean is undefined.
How many Plot B leaves were measured?|Plot B|#Length in cm;B1=11,B2=13,B3=12,B4=?,B5=16|Count|#Records;Measured=4,Missing=1|Complete the Python lines below. Sum the four measurements and divide by the number measured.

Which record describes the transcript?|Gene|NCBI Gene → HBB → 3043|Transcript|RefSeq → mRNA → NM_000518.5|A gene record summarises a locus. A versioned RefSeq accession identifies the particular transcript sequence used here.
How can you confirm a search result?|Search|HBB → Many records|Verify|Human → HBB → mRNA|Check organism, gene and molecule together. Follow the NCBI links in the notes to inspect the source.
What does the dot separate?|Identifier|NM_000518.5 → HBB mRNA|Split|NM_000518 → .5 → Version 5|A sequence change increments the version. Annotation changes alone can leave it unchanged.
How many bases are in this FASTA record?|Wrapped|Line 1:ACGT/Line 2:TTGA|Join lines|CLASS_07:ACGTTTGA|The header starts with > and identifies the entry. Join the sequence lines and exclude the header. This invented example has eight bases.
Could a classmate retrieve your exact sequence?|Vague|HBB → Which RNA?|Traceable|NCBI → RefSeq → NM_000518.5|Record the database, organism, molecule, full accession and retrieval date. Practise filling in the record log below.

What does N mean in each record?|DNA|DNA:AC*N|Protein|Protein:AC*N|DNA N indicates an unspecified base. Protein N specifies asparagine. Check the molecule type before counting.
Are uncertain positions part of the length?|Sequence|DNA:ACGTNNGCAA|Mark unknowns|DNA:ACGT*N*NGCAA|There are ten positions. The two N symbols at positions 5 and 6 leave eight resolved bases.
How does uncertainty affect GC percentage?|Resolved only|#GC percentage @100;4 of 8=50|All positions|#Possible GC percentage @100;Minimum=40,Maximum=60|Four known G or C bases give 50% among resolved positions. The two unknowns allow four to six GC bases out of ten overall.
How many asparagines are present?|Protein|Chain:MANAGNTN|Highlight N|Chain:MA*NAG*NT*N|Each N is one asparagine residue. This fragment has three in eight residues. Composition alone cannot establish function.
Can two proteins have identical counts but different order?|Compare|P1:MANAGNTN/P2:MAANGNTN|Differences|P1:MA*N*AGNTN/P2:MA*A*NGNTN|The residues at positions 3 and 4 trade places. Counts stay the same while the sequence changes.
Which denominator will you use?|DNA|DNA:G*NCAT*NGA|Protein|Protein:G*NCAT*NGA|Exclude unknowns when reporting GC among resolved bases. In the protein record, count each N as a residue.

Which BLAST hit spans more of the query?|Identity|#Identity in aligned region (%) @100;Hit A=100,Hit B=90|Coverage|#Query coverage (%) @100;Hit A=20,Hit B=90|BLAST finds local similarities. A matches perfectly over a short span. B covers more of this query. Neither comparison alone proves function.
How does a gap differ from a mismatch?|Gap|Query:AC*-GTTAC/Subject:AC*CGTGAC|Mismatch|Query:AC-GT*TAC/Subject:ACCGT*GAC|A dash holds a place in column 3. At column 6 two different bases align. The gap alone cannot tell us which sequence changed.
Which columns count toward identity?|All columns|Query:AC-GTTAC/Subject:ACCGTGAC|Matches|Query:*A*C-*G*TT*A*C/Subject:*A*CC*G*TG*A*C|Six matches divided by eight alignment columns gives 75% identity here. Include the gap column in the denominator.
What if two regions overlap?|Add lengths|#Positions @35;First=20,Second=15,Sum=35|Count once|#Positions @35;Overlap=5,Unique=30|Positions 1–20 and 16–30 share five positions. Their union covers 30 of 100 query positions.
Which question does each metric answer?|Identity|Matches → All columns → Identity|Coverage|Query span → Full query → Coverage|Divide identical columns by alignment length. For coverage, divide unique aligned query positions by query length. Check the E-value and record description too.
How long is the ungapped region?|Endpoints|Start 21 → End 100|Inclusive span|100 − 21 → Add 1 → 80|Use 60 matches, 80 aligned columns and 120 query positions. Compute both percentages in the notebook.

How many base calls are there?|Read lengths|#Bases per read @24;Read 1=8,Read 2=6,Read 3=10|Total|#Base calls @24;All reads=24|A read contains a series of base calls. Overlapping reads may observe the same position, so 24 calls need not cover 24 distinct positions.
What does the question mark represent?|Base calls|Bases:ACGTTA|Pair symbols|Bases:AC*GTTA/Quality:II*?I?I|A FASTQ record holds an identifier, sequence, separator and quality string. Each call has one quality symbol. In Phred+33, ? encodes Q30.
What happens when Phred rises by ten?|Q20|#Estimated errors per 10,000 calls @100;Q20=100|Compare|#Estimated errors per 10,000 calls @100;Q20=100,Q30=10,Q40=1|Estimated error probability is 10 raised to −Q/10. Q30 means 0.1% per call. These are expectations, not guaranteed counts.
Which positions have two observations?|Depth|#Depth per position @2;1=1,2=1,3=2,4=2,5=2,6=2,7=1,8=1|At least 2×|#Positions @8;Reach 2×=4,Below 2×=4|Depth counts observations at a position. Twelve calls over eight positions give mean depth 1.5×. Half reach 2×.
Can equal means hide gaps?|Team A|#Depth by position @4;1=2,2=2,3=2,4=2,5=2,6=2,7=2,8=2|Team B|#Depth by position @4;1=4,2=4,3=4,4=4,5=0,6=0,7=0,8=0|Mean depth is 2× for both. Breadth at 1× is the fraction reaching at least one observation. A reaches 100% and B reaches 50%.
How does the depth threshold affect breadth?|At least 1×|#Positions @6;Qualify=5,Below=1|At least 2×|#Positions @6;Qualify=4,Below=2|For depths 0, 1, 2, 2, 3 and 4, include all six positions in the denominator. Calculate the mean and 2× breadth below.

What does a transcript count describe?|DNA|Gene → DNA sequence|RNA|Gene → RNA → Measured reads|The transcriptome is the set of RNA transcripts in a sample. RNA levels reflect synthesis and breakdown. They do not directly measure protein abundance.
Do twice as many reads mean twice the share?|Raw reads|#Reads assigned to the gene;S1=40,L1=80|Share|#Share of library (%) @0.5;S1=0.4,L1=0.4|40 of 10,000 and 80 of 20,000 are equal shares. This simple illustration cannot replace RNA-seq normalisation and statistical testing.
Which gene goes down in sunlight?|Shade|#Mean normalised RNA units @20;A=10,B=20,C=10|Sun|#Mean normalised RNA units @20;A=20,B=10,C=10|Compare each gene across groups. A doubles, B halves and C stays level. These are classroom group means.
What changes when you swap the reference?|Sun vs shade|A doubles → Ratio 2 → log₂ = +1|Shade vs sun|A halves → Ratio 0.5 → log₂ = −1|Divide the comparison mean by the reference mean, then take log₂. Both means must be positive here. Reversing the ratio reverses the sign.
Are two groups with the same mean equally consistent?|Group X|#RNA units @50;Leaf 1=18,Leaf 2=20,Leaf 3=22|Group Y|#RNA units @50;Leaf 1=4,Leaf 2=6,Leaf 3=50|Both means are 20. The ranges are 4 and 46. Look at individual samples before interpreting an average.
Can we separate time from light?|Original|AM → Shade only/PM → Sun only|Better design|AM → Shade + sun/PM → Shade + sun|In the original study, collection time and light vary together. Sample independent plants under both conditions at each time.
Which mean belongs in the denominator?|Shade|#RNA units @20;1=12,2=16,3=20|Sun|#RNA units @20;1=6,2=8,3=10|For sun relative to shade, put shade in the denominator. Predict the sign of the log₂ ratio, then check your calculation.

What can a classroom report tell us?|Records|Reports → Tests → Test positivity|Population|People → Sampling → Prevalence|These fictional Liberian examples describe records. Estimating population prevalence would require representative data on people.
Which site has the higher positivity?|Positive tests|#Number of positive tests @25;A=24,B=15|Percent positive|#Positive tests (%) @100;A=20,B=30|Site A recorded 24 positives in 120 tests. Site B recorded 15 in 50. B has fewer positives and a higher percentage.
What share of all tests was positive?|Total counts|#Recorded tests @170;Positive=39,All=170|Compare rates|#Positivity (%) @35;Site A=20,Pooled=22.9,Site B=30|Divide 39 by 170. Pooling gives each test equal weight. Averaging the two site percentages gives each site equal weight.
Does a zero count as a report?|Record counts|#Reported counts;Jan=8,Feb=0,Mar=?,Apr=4|Completeness|#Reports @4;Received=3,Missing=1|February reported zero. March sent no report. Completeness is 75%. This tells us nothing about the resistance rate.
Which records repeat?|Export IDs|Rows:1213|Unique IDs|IDs:123|Observation E1 appears twice. E2 is a separate sighting of the same species. The four rows represent three observations and two species labels.
Does a missing link prove there is no sequence?|Linked|S01 → CLASS_A/S03 → CLASS_C|Unlinked|S02 → No link|A missing link means this table does not document a connection. Check the original catalogue before drawing conclusions.
How should we combine the gardens?|Linked|#Linked specimens @20;Garden A=16,Garden B=9|All specimens|#All specimens @20;Garden A=20,Garden B=10|Add the linked counts, then divide by the total number of specimens. Report the fraction, percentage and a limitation for this fictional archive.

Which garden has a higher share of linked specimens?|Export|#Export rows @6;Garden A=6,Garden B=4|Unique IDs|#Unique specimens @6;Garden A=5,Garden B=4|Use the fictional archive below. Each specimen should count once, including those without a link. Inspect A02 before comparing the gardens.
Is a repeated code always a duplicate?|Exact repeat|A02 → R2/A02 → R2|Possible conflict|A02 → R2/A02 → R9|Collapse identical entries in this archive. Investigate conflicting links first. The R9 scenario is hypothetical.
Why do equal link counts give different rates?|Linked|#Linked specimens @5;Garden A=3,Garden B=3|Total|#Unique specimens @5;Garden A=5,Garden B=4|Compute each percentage using its own garden total. Then pool the counts to give each specimen equal weight.
Would one corrected link change your conclusion?|Original|#Linked specimens @5;Garden A=3,Garden B=3|A03 linked|#Linked specimens @5;Garden A=4,Garden B=3|Garden totals stay at five and four. Recalculate both percentages. Keep this hypothetical result separate from your original finding.
What belongs in your research brief?|Evidence|Unit → Duplicate rule → Both rates|Interpretation|Sensitivity → Limitation → Next step|Write four to six sentences. Save the brief, score at least 9 out of 12 on the assessment and submit for staff review.
`.trim().split(/\n\n/).map(group=>group.split('\n').map(row=>row.split('|')));

function teachingGraphic(spec){
 if(spec.startsWith('#')){
   const [heading,values]=spec.slice(1).split(';');
   const [unit,limit]=heading.split(' @');
   const data=values.split(',').map(pair=>pair.split('='));
   const max=Number(limit)||Math.max(...data.map(([,v])=>Number(v)||0),1);
   const bar=([name,value],i)=>{
     const y=i*31+5;
     const width=190*Number(value)/max;
     return '<text x="0" y="'+(y+16)+'">'+esc(name)+'</text>'+
       (value==='?'?'':`<rect x="87" y="${y}" width="190" height="21" rx="4" fill="#d3e6df"/><rect x="87" y="${y}" width="${width}" height="21" rx="4" fill="#226b60"/>`)+
       `<text x="348" y="${y+16}" text-anchor="end">${value==='?'?'Missing':esc(value)}</text>`;
   };
   return '<strong>'+esc(unit)+'</strong><svg viewBox="0 0 350 '+(data.length*31+4)+'" role="img" aria-label="'+esc(unit+' · '+values.replaceAll('?', 'missing'))+'">'+data.map(bar).join('')+'</svg>';
 }
 return spec.split('/').map(row=>{
   if(row.includes(' → ' )&&!row.includes(':'))return '<div class="process">'+row.split(' → ').map(t=>'<b>'+esc(t)+'</b>').join('<span>→</span>')+'</div>';
   const [title,letters]=row.split(':');
   return '<div class="strand"><strong>'+esc(title)+'</strong><div>'+letters.match(/\*?./gu).map(part=>part.startsWith('*')?'<mark aria-label="'+esc(part.slice(1))+' highlighted">'+esc(part.slice(1))+'</mark>':'<b>'+esc(part)+'</b>').join('')+'</div></div>';
 }).join('');
}

// Each module starts with an introduction, followed by one paragraph per teaching step.
const readings=`
Bioinformatics uses computers to answer biological questions. Start with a short piece of DNA and learn what you can tell from its letters.
Bioinformatics uses computation to study biological data. For example, a computer can count the letters A, C, G and T in a DNA sequence. Two sequences can have the same counts even when their letters appear in a different order.
A sequence records the order of bases. Metadata describe the sample. For a leaf, record the plant ID and collection site so you can connect each sequence to the right plant.
A pipeline is a series of steps that turns a question into a result. To compare two DNA fragments, find the percentage of letters that are G or C in each one. This is called GC content.
GC content is the percentage of bases that are G or C. For DNA containing only A, C, G and T, divide the G and C count by the sequence length and multiply by 100.
Compare the two aligned fragments one column at a time. Start counting at 1 on the left. Mark each position where the letters differ, then check your count.
Imagine collecting twelve leaves from one school garden in Liberia. Your measurements describe those leaves. To make a claim about gardens across Liberia, you would need a sample that represents them.
Find both differences between the reference and the sample. Write down each position and the two letters you see there. Check your prediction in the notebook.

A gene is a stretch of DNA used to make a functional RNA. Follow the information in a protein-coding gene from DNA to RNA and then to a chain of amino acids.
The two strands of DNA run in opposite directions. A pairs with T, and C pairs with G. Check the 5′ and 3′ ends before reading across the pairs.
A chromosome packages DNA with proteins and can carry many genes. A genome includes all of an organism’s DNA. Explore two places where this animal cell stores DNA.
During transcription, RNA polymerase reads a DNA template to build RNA. The new RNA matches the coding strand over the transcribed region, with U in place of T.
A ribosome reads messenger RNA in groups of three bases called codons. Some codons specify the same amino acid. Compare the two messages and look for a change in the protein.
RNA abundance depends on how quickly cells make and break down RNA. Compare the two leaves, then explain why one leaf per condition is too little evidence to isolate the effect of light.

A class in Bong County has measured rice leaves. Use Python to find an average while keeping missing measurements separate from real zeros.
Keep a leaf ID as text and its length as a number. Measure from the same point on each leaf and use one unit throughout. A length of 3 cm equals 30 mm.
A Python list keeps observations in order. The first item has index 0, so plot_a[2] selects the third item. Here None marks a measurement that was never taken.
A for loop visits each item in turn. Use the condition “is not None” to keep every recorded length, including zero, and skip only the missing entries.
To find the observed mean, add the measured lengths and divide by the number measured. Replacing a missing value with zero increases the divisor and can pull the mean down.
A function lets you reuse the same calculation for another plot. Check how many measurements remain before dividing. If there are none, return None because the mean is undefined.
Plot B has five records. Identify the missing entry, then calculate the average of the four measured lengths. Include the unit when you report your answer.

One gene can have several database records. Use the human HBB gene to learn how to identify the exact record a classmate needs.
HBB encodes the beta chain of haemoglobin, a protein in red blood cells. A gene record describes the DNA region. Choose an mRNA record if the question asks about the transcript.
Check the species, gene symbol and molecule type together. For this example, look for human HBB messenger RNA. The full explanation includes links to the source records.
An accession identifies a database record. In NM_000518.5, the 5 after the dot identifies the sequence version. Save the suffix so others can find the same sequence.
A FASTA record starts with a description line marked by >. Read the lines underneath as one continuous sequence. Count only the sequence letters when finding its length.
Write a record log with the database, organism, gene, molecule type, full accession and retrieval date. Check whether someone else could find the exact sequence using only your log.

A sequence letter gets its meaning from the molecule it represents. Learn how to report a count when some DNA bases are unknown.
In DNA, N stands for an unspecified base. In a protein, N is the one-letter code for the amino acid asparagine. Read the molecule label first.
Each N occupies a position even when its identity is uncertain. Count every position for total length, then count only A, C, G and T for the number of resolved bases.
This fragment has four known G or C bases and two unknowns. Compare the percentage among resolved bases with the range of possible percentages for the whole fragment.
A protein sequence lists amino acids in order. A ribbon diagram shows how the chain folds in space. In the practice sequence, count each N as one asparagine.
Composition tells you how many of each amino acid are present. Compare the fragments position by position to see how changing the order can leave every count unchanged.
Label the molecule in each record. For DNA, state how many bases were resolved before calculating GC content. For protein, give the number of asparagines and the total length.

A short stretch of sequence may match perfectly. Learn to ask how much of the original sequence that match covers.
BLAST searches for similar regions between sequences. The query is the sequence you ask about. Compare how far each match extends along the query before interpreting its percentage identity.
An alignment places corresponding letters in columns. Two different letters in a column form a mismatch. A dash marks a gap in one sequence. Locate one of each below.
Percent identity measures the fraction of alignment columns with matching letters. In this example six of eight columns match, so identity is 75%. The gap column counts in the total.
Query coverage measures how much of the query appears in the alignment. When two matching regions overlap, count shared positions only once. Trace where the second region starts.
Read identity and coverage together. Then check the record description and E-value, which estimates how many matches this strong or stronger you would expect by chance in the search.
An ungapped alignment has 60 matches in 80 columns. The query is 120 bases long. Calculate identity and coverage, then explain why the two percentages differ.

A sequencing read gives a series of estimated bases. Explore how confidence in each letter differs from the number of times a position was observed.
A base call is the instrument’s estimate of a base at one position. Three reads of eight bases give 24 calls. Overlapping reads can cover the same positions more than once.
A FASTQ record has an identifier, a sequence, a separator and quality scores. Match each letter to the symbol directly below it in the paired view. Each symbol encodes a score.
A Phred score estimates the chance of an incorrect call. Each increase of ten points divides that probability by ten. At Q30 the estimated chance is one in a thousand.
Depth is the number of reads covering a position. Trace a single column and count the reads that cross it. Repeat for a neighbouring column to see how depth varies.
Breadth at 1× is the fraction of positions covered at least once. Compare the teams and find the uncovered positions that the average depth hides.
Use the six depths 0, 1, 2, 2, 3 and 4. Calculate the mean, then the fraction reaching at least 2×. Include all six positions in each denominator.

Do rice leaves in sun and shade have different RNA levels? Compare the measurements and check whether the study design can separate light from other factors.
The transcriptome is the collection of RNA transcripts in a sample. RNA levels reflect production and breakdown. Measuring a gene’s RNA alone cannot tell us how much protein is present.
A larger sequencing library can yield more reads for the same share of RNA. Compare 40 of 10,000 with 80 of 20,000. This example illustrates why expression studies need normalisation.
Each row in an expression table represents a gene. Compare the same gene across the two conditions. Use these group means to find which gene decreases in sunlight.
Fold change is the comparison mean divided by the reference mean. For positive means, a doubling gives a log₂ fold change of +1 and a halving gives −1.
Independent plants show how much measurements vary within a group. Both groups below average 20 units. Compare the individual values to see which group has a wider spread.
If shaded leaves are measured only in the morning and sunlit leaves only in the afternoon, time and light vary together. Look for the missing combinations in the study design.
Shade measurements are 12, 16 and 20 units. Sun measurements are 6, 8 and 10. Find each mean, then divide the sun mean by the shade mean and interpret the direction.

Practise reading fictional reports from Liberia. Before comparing percentages, identify what each row represents and which observations belong in the total.
A testing report describes tests performed. Estimating how common a condition is among people in a community requires data that represent those people. Start by identifying who was included.
Test positivity is the number of positive tests divided by all tests performed. Site A recorded 24 positives in 120 tests and B recorded 15 in 50. Compare counts with percentages.
For a combined rate, add the positive counts and divide by the total tests. Here that gives 39 out of 170. Averaging the two percentages would give both sites equal weight.
A report with zero observations still counts as a report. A missing report leaves the count unknown. Check how many months reported before interpreting any trend in resistance.
A field observation records a sighting. Two sightings can involve the same species. Check the observation IDs to distinguish repeated export rows from separate sightings.
A link connects a specimen ID to a reference record. A blank field means the link is undocumented in this table. Check the original catalogue before concluding that no sequence exists.
Garden A has 16 linked specimens out of 20. Garden B has 9 out of 10. Calculate the combined percentage, then describe one limitation of this fictional archive.

Two school gardens in Liberia have shared a fictional specimen archive. Audit the records, compare the gardens and write a short conclusion that another student can check.
A specimen tag identifies the plant sample. Ask which garden has a higher share of specimens linked to a reference record. Include specimens without a link in each garden’s total.
Check each occurrence of A02. Count an identical repeat once. If the same ID has different links, flag the conflict for review before deciding which record to keep.
For each garden, divide the linked specimen count by the total number of unique specimens. Then pool the counts across gardens. Explain why equal linked counts can yield different percentages.
Suppose one previously unlinked specimen gains a valid link. Keep the garden totals fixed and update only the linked count. Compare your new result with the original finding.
Write four to six sentences covering your question, the duplicate check, the garden percentages and a limitation. Save your brief, score at least 9 out of 12 and submit for staff review.
`.trim().split('\n\n').map(group=>group.split('\n'));
const comparisons=[[5,7],[1,4,5],[4],[4],[2,3,5],[1,4],[2,3,5],[2,3,5],[2,4],[4]];
function teach(host,m){
 const header=host.querySelector('.notebook-header');
 const sections=host.querySelectorAll('article > section');
 mountLab(header,m);
 header.querySelectorAll(':scope > p,:scope > .notice').forEach(node=>node.remove());
 const intro=document.createElement('p');
 intro.className='readlead';
 intro.textContent=readings[m-1][0];
 header.querySelector('h2').after(intro);
 const cards=visualSections[m-1];
 cards.forEach(([question,first,a,second,b,note],index)=>{
   const section=sections[index];
   const title=section.querySelector('h3');
   const notes=document.createElement('details');
   notes.innerHTML='<summary>Read the full explanation</summary>';
   const practice=document.createElement('details');
   practice.innerHTML='<summary>Practise in Python</summary>';
   const cells=[...section.querySelectorAll('.nb-code')];
   const lab=section.querySelector('.nb-browser-exercise');
   const archive=m===10&&index===0?section.querySelector('pre'):null;
   const challenge=title.textContent.includes('Independent exercise')||(m===1&&index===6)||(m===10&&index>=2);
   if(challenge)practice.querySelector('summary').textContent='Try the notebook challenge';
   // Preserve editor order for notebook dependencies and drafts.
   if(cells.length)practice.append(...cells);
   notes.append(...section.childNodes);
   const reading=document.createElement('p');
   reading.className='shortread';
   reading.textContent=readings[m-1][index+1];
   section.append(title,reading);
   if(m===1&&index===2){
     section.insertAdjacentHTML('beforeend','<ol class="gcflow" aria-label="GC comparison pipeline"><li>Check for unknown bases</li><li>Count G and C</li><li>Calculate GC %</li><li>Compare the fragments</li></ol>');
   }
   if(comparisons[m-1].includes(index+1)){
     const card=document.createElement('div');
     card.className='investigate';
     card.innerHTML='<div class="kicker">Explore · '+(index+1)+' / '+cards.length+'</div><h4>'+esc(question)+'</h4><div class="switches" role="group" aria-label="Compare views"><button type="button" aria-pressed="true">'+esc(first)+'</button><button type="button" aria-pressed="false">'+esc(second)+'</button></div><div class="diagram" aria-live="polite">'+teachingGraphic(a)+'</div><p>'+esc(note)+'</p>';
     const insight=card.querySelector('p');
     const reveal=document.createElement('details');
     reveal.innerHTML='<summary>Check your interpretation</summary>';
     insight.replaceWith(reveal); reveal.append(insight);
     const switches=card.querySelectorAll('button');
     switches.forEach((button,i)=>button.onclick=()=>{
       switches.forEach((el,n)=>el.setAttribute('aria-pressed',String(i===n)));
       card.querySelector('.diagram').innerHTML=teachingGraphic(i?b:a);
       if(i)reveal.open=true;
     });
     section.append(card);
   }
   if(archive)section.append(archive);
   if(lab)section.append(lab);
   if(cells.length)section.append(practice);
   section.append(notes);
 });
 if(m===1){
   const quiz=sections[7], extra=document.createElement('details');
   extra.innerHTML='<summary>Recap and sources</summary>';
   const recap=quiz.querySelectorAll('h3')[1];
   while(recap&&recap.nextSibling)extra.append(recap.nextSibling);
   if(recap)recap.replaceWith(extra);
 }
}
