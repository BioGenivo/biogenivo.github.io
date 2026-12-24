function moduleFive(){
 const cell=moduleTwoCell;
 const sections=[
 ['One string, two interpretations',`<p>In a fictional class in Monrovia, two students receive the text <code>ACGTN</code>. One calls the last letter an unknown base. The other calls it asparagine. What information would settle their disagreement?</p>
 <p>Start with the record type you learned to check in Module 4. In DNA, each letter represents a nucleotide position. In a protein, each letter represents an amino acid residue, a unit in the chain.</p>
 <div class="nb-table-wrap"><table><thead><tr><th>Letter</th><th>DNA</th><th>Protein</th></tr></thead><tbody>
 <tr><td>A</td><td>Adenine</td><td>Alanine</td></tr><tr><td>C</td><td>Cytosine</td><td>Cysteine</td></tr><tr><td>G</td><td>Guanine</td><td>Glycine</td></tr><tr><td>T</td><td>Thymine</td><td>Threonine</td></tr><tr><td>N</td><td>Any of the four bases</td><td>Asparagine</td></tr></tbody></table></div>
 <p>Read the five letters once under each heading. Then use Python to check whether the same text fits both sets of symbols.</p>`+cell(`text = "ACGTN"
letters = set(text)
dna = set("ACGTN")
protein = set("ACDEFGHIKLMNPQRSTVWY")
print("Fits this DNA set", letters <= dna)
print("Fits this protein set", letters <= protein)`,'Fits this DNA set True\nFits this protein set True')+`<p>The expression <code>letters &lt;= dna</code> asks whether every distinct letter occurs in our teaching set. Both checks pass. To decide which meaning applies, look for the molecule type in the original record. These simplified sets omit some valid ambiguity codes.</p>`],
 ['Count positions and report uncertainty',`<p>Record D1 is a synthetic DNA fragment. Before you run the code, find the positions whose bases are unresolved. Count from 1.</p><pre>Position  1234567890
D1        ACGTNNGCAA</pre>
 <p>Use <code>enumerate</code> to keep the position and the symbol together. This avoids losing the original numbering by removing the Ns.</p>`+cell(`dna = "ACGTNNGCAA"
unknown = []
for position, base in enumerate(dna, 1):
    if base == "N":
        unknown.append(position)
print("Length", len(dna))
print("Unresolved", unknown)
print("Resolved", len(dna) - len(unknown))`,'Length 10\nUnresolved [5, 6]\nResolved 8')+`<p>There are ten positions and eight known bases. In this example only N marks uncertainty. A missing base identity still occupies a position. Try changing the first N to A and predict how each output will change.</p>`],
 ['Choose a denominator for GC content',`<p>Two classmates report 40% and 50% for D1. Each counted four G or C letters. Before deciding which result to report, ask what each student divided by.</p>`+cell(`dna = "ACGTNNGCAA"
gc = dna.count("G") + dna.count("C")
known = len(dna) - dna.count("N")
if known:
    print("GC among known bases", 100 * gc / known, "%")
else:
    print("No known bases")
if dna:
    low = 100 * gc / len(dna)
    high = 100 * (gc + dna.count("N")) / len(dna)
    print("Possible range", low, "to", high, "%")`,'GC among known bases 50.0 %\nPossible range 40.0 to 60.0 %')+`<p>Four of eight resolved positions are G or C. For the entire fragment, the lowest possible fraction is 4/10 if neither N is G or C. The highest is 6/10 if both are. The endpoints describe possibilities, with no probability attached.</p>
 <details><summary>What happens if all ten positions are N?</summary><p>There are zero resolved positions. The first calculation would divide by zero, so the code skips it. Any whole-fragment GC percentage from 0 to 100 in steps of ten is possible.</p></details>`],
 ['Describe a protein fragment',`<p>Record P1 is a synthetic protein fragment. Now N means asparagine. A student proposes removing every N before measuring length. How many genuine residues would disappear?</p>`+cell(`peptide = "MANAGNTN"
counts = {}
for residue in peptide:
    counts[residue] = counts.get(residue, 0) + 1
print("Residues", len(peptide))
print("Asparagine", counts.get("N", 0))
print("Alanine", counts.get("A", 0))`,'Residues 8\nAsparagine 3\nAlanine 2')+`<p>The dictionary stores a running count for each letter. The first time a letter appears, <code>get</code> supplies zero. Removing all three Ns would shorten this eight-residue fragment to five and change the sequence being studied.</p>
 <p><strong>Try it.</strong> Change P1 to <code>MAAAGTTT</code>. The count for asparagine should be zero. Why does the program still run if the dictionary has no N key?</p><details><summary>Check your explanation</summary><p>The second argument in <code>counts.get("N", 0)</code> supplies the result when the key is absent.</p></details>`],
 ['Compare composition and order',`<p>Another student submits P2. Look closely at positions 3 and 4. Would a table of residue counts reveal the difference?</p><pre>Position  12345678
P1        MANAGNTN
P2        MAANGNTN</pre>
 <p>Sorting groups identical letters together. Two sorted strings will match when they have the same counts of every letter. Comparing the original strings also checks order.</p>`+cell(`p1 = "MANAGNTN"
p2 = "MAANGNTN"
print("Same counts", sorted(p1) == sorted(p2))
print("Same order", p1 == p2)
if len(p1) == len(p2):
    for i, (a, b) in enumerate(zip(p1, p2), 1):
        if a != b:
            print(i, a, b)
else:
    print("Check alignment before comparing positions")`,'Same counts True\nSame order False\n3 N A\n4 A N')+`<p>These invented fragments already line up position by position. The comparison shows where letters differ. It cannot explain how the differences arose or establish protein function. Module 6 will examine how to compare sequences when their positions may no longer correspond.</p>`],
 ['Independent exercise',`<p>A classmate sends two records with the same eight letters. The first is labelled DNA and the second protein. Fill in the three calculations below. Use the number of resolved DNA bases as the denominator for GC content. Report the percentage on a 0–100 scale.</p>`+cell(`d2 = "GNCATNGA"
p3 = "GNCATNGA"
resolved = None  # replace with a calculation
gc_percent = None  # use the resolved count
asparagine = None  # count N in the protein

if resolved != 6:
    print("Check the unresolved DNA positions.")
elif gc_percent != 50:
    print("Divide the G and C count by resolved bases.")
elif asparagine != 2:
    print("Count the protein's N residues.")
else:
    print("All three results are correct.")`,'Check the unresolved DNA positions.')+`<details><summary>Review a worked solution</summary><pre>resolved = len(d2) - d2.count("N")
gc = d2.count("G") + d2.count("C")
gc_percent = 100 * gc / resolved
asparagine = p3.count("N")</pre><p>Replace the three starter assignments with these four lines. Three of six resolved DNA positions are G or C. Two of eight protein residues are asparagine.</p></details>
 <label for="reflection"><strong>Write a brief report for your classmate</strong></label><p>Explain what the two Ns mean in each record, give the GC denominator and state one conclusion that the matching letters cannot support.</p><textarea id="reflection" rows="5" placeholder="In D2, two positions…"></textarea>
 <details><summary>Compare with a model report</summary><p>In D2, two bases are unresolved and GC content is 50% among the six known bases. P3 contains two asparagine residues. The identical lettering does not establish that D2 encodes P3.</p></details>`],
 ['Knowledge check',fiveQuiz()+`<h4>Reference tables</h4><p>NCBI provides guidance on <a href="https://www.ncbi.nlm.nih.gov/genbank/fastaformat/">nucleotide symbols in FASTA</a> and a <a href="https://www.ncbi.nlm.nih.gov/books/NBK20381/">table of amino acid codes</a>.</p>`]
 ];
 return '<div class="notebook-layout"><aside class="sidebar notebook-index"><small>Module contents</small>'+sections.map(([title],i)=>'<a href="#notebook/5" onclick="jumpNotebook(\'five'+i+'\');return false">'+(i+1)+'. '+title+'</a>').join('')+'</aside><article class="notebook-paper"><div class="notebook-header"><span class="course-label">Module 05 · Online notebook</span><h2>DNA and Protein Sequence Analysis</h2><p>Beginner · 45–60 minutes</p><p>Interpret sequence symbols, calculate composition and compare residue order using short fictional records. Open the example outputs to follow all six exercises on a slow connection.</p><div class="notice">Each cell runs independently. Python loads when you select Run cell. Reloading clears edits and quiz results.</div></div>'+sections.map(([title,body],i)=>'<section class="notebook-cell" id="five'+i+'"><h3>'+(i+1)+'. '+title+'</h3>'+body+'</section>').join('')+'</article></div>';
}
const questionsFive=[
 ['A record contains ACGTN. What would help you interpret N?',['The font','The molecule type in the record','The number of letters'],1,'Both DNA and protein records can contain these symbols.'],
 ['How many positions does the DNA string ANNT contain?',['Four','Two','Three'],0,'Each N still occupies one position.'],
 ['What is GC content among the resolved bases of GCNAT?',['40%','60%','50%'],2,'Two of the four known bases are G or C.'],
 ['What does N represent in the protein fragment MAN?',['An unknown DNA base','Asparagine','Alanine'],1,'N is the one-letter code for asparagine.'],
 ['Two protein fragments have identical residue counts. What else must match for the strings to be identical?',['Residue order','Record name','Date of retrieval'],0,'Rearranging residues preserves counts while changing the string.']
];
function fiveQuiz(){
 return '<p>Choose one answer per question. This is a practice score only.</p><form onsubmit="gradeFive(event)">'+questionsFive.map(([q,opts],i)=>'<fieldset style="min-width:0;margin:1rem 0;border:1px solid var(--line)"><legend><strong>'+(i+1)+'. '+esc(q)+'</strong></legend>'+opts.map((o,j)=>'<label style="display:flex;align-items:center;gap:10px;min-height:44px"><input style="min-width:18px;width:18px;height:18px;flex:none" required type="radio" name="q'+i+'" value="'+j+'">'+esc(o)+'</label>').join('')+'<p id="why5-'+i+'"></p></fieldset>').join('')+'<button class="btn">Check answers</button><p role="status" id="score5"></p></form>';
}
function gradeFive(e){
 e.preventDefault();
 const data=new FormData(e.currentTarget);
 let total=0;
 questionsFive.forEach(([,opts,key,why],i)=>{
 const right=data.get('q'+i)===String(key);
 if(right)total++;
 document.getElementById('why5-'+i).textContent=(right?'Correct. ':'Review. ')+why;
 });
 document.getElementById('score5').textContent=total+' of 5 correct. '+(total===5?'Practice complete.':'Review the explanations and try again.');
}
