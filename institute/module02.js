const moduleTwoQuestions=[
 ['Which strand pairs with 5′–ACG–3′ when shown directly underneath it?',['3′–TGC–5′','3′–UGC–5′','3′–ACG–5′'],0,'DNA pairs A with T and C with G. The strands run in opposite directions.'],
 ['What does a chromosome contain?',['Only one gene','DNA packaged with proteins in a human cell','Only the genes being expressed'],1,'A human chromosome includes genes and other DNA regions packaged with proteins.'],
 ['A coding DNA segment reads 5′–GAA–3′. What is the corresponding RNA segment?',['CUU','CTT','GAA'],2,'The RNA matches the coding strand with U in place of T. This segment has no T.'],
 ['A reading frame contains AUG, GCU and UAA. How many amino acids are specified before termination?',['Three','Two','One'],1,'AUG and GCU specify amino acids. UAA signals a stop in the standard code.'],
 ['Two leaf samples show different RNA levels for a gene. What can we conclude from this alone?',['The DNA changed','The higher value proves better growth','The measured RNA levels differ'],2,'A measurement difference alone cannot explain its cause or predict growth.']
];
function moduleTwoCell(source,expected){
 return '<div class="nb-code"><div class="cell-type">Python 3</div><pre><code>'+esc(source)+'</code></pre><details><summary>See example output</summary><pre>'+esc(expected)+'</pre></details></div>';
}
function moduleTwo(){
 const sections=[
 ['DNA and direction',`<p>Imagine a biology class in Liberia comparing two rice leaves. The leaves grow on the same plant, yet one receives more sunlight. Could their cells use the same genes differently? To answer that, first distinguish the information stored in DNA from the RNA a cell produces.</p>
 <p>Each DNA strand is a chain of nucleotides. Each nucleotide contains a sugar, a phosphate and a base. The sugar and phosphate form the backbone. The bases pair across the two strands of the double helix.</p>
 <pre>5′  A C G T T A  3′
    | | | | | |
3′  T G C A A T  5′</pre>
 <p>The labels 5′ and 3′ refer to positions on the sugar. The two strands run in opposite directions. Read the lower strand from its 5′ end on the right and you get TAACGT.</p>
 <p><strong>Predict first.</strong> Where will the two strands fail to pair if the last T in the lower row becomes C? Change the last letter of <code>lower</code> and run the cell.</p>`+moduleTwoCell(`upper = "ACGTTA"
lower = "TGCAAT"  # displayed 3′ to 5′
pairs = {"AT", "TA", "GC", "CG"}
assert len(upper) == len(lower)
errors = []
for i, (a, b) in enumerate(zip(upper, lower), 1):
    if a + b not in pairs:
        errors.append(i)
print("Unpaired positions:", errors)`,'Unpaired positions: []')+`<p>An empty list means all displayed pairs match. With the edit, expect position 6. The exercise uses synthetic letters throughout.</p>`],
 ['Genes, chromosomes and genomes',`<p>In a plant cell nucleus, DNA wraps around proteins and folds into chromosomes. A gene is a region of DNA whose expression yields a functional RNA or contributes to making a protein. A chromosome contains many regions, including genes and DNA involved in regulating their use.</p>
 <pre>One chromosome segment
──[gene A]─────[gene B]──
     ↑            ↑
  one region   another region</pre>
 <p>The complete collection of genetic material is the genome. A rice plant also carries DNA in chloroplasts and mitochondria. Looking at a single nuclear gene gives only a small part of the picture.</p>
 <details><summary>Can a root cell and a leaf cell share the same genes?</summary><p>Yes. Most cells in a plant share essentially the same nuclear genome. Different cell types can use different sets of genes, which contributes to their different functions.</p></details>`],
 ['Transcription from DNA to RNA',`<p>During transcription, RNA polymerase reads the template strand and builds an RNA molecule. The coding strand provides a convenient way to write down the corresponding RNA sequence. Read both in the 5′ to 3′ direction and replace T with U.</p>
 <pre>Coding    5′ ATG GCT TAA 3′
Template  3′ TAC CGA ATT 5′
RNA       5′ AUG GCU UAA 3′</pre>
 <p>This short invented coding region leaves out processing steps. In plants and humans, cells often remove intervening regions called introns and join the retained exons to produce mature messenger RNA.</p>
 <p>Predict the RNA if you replace GCT with GCC. Python’s <code>replace</code> returns a new string. It leaves the original DNA text intact.</p>`+moduleTwoCell(`coding = "ATGGCTTAA"
rna = coding.replace("T", "U")
print("DNA", coding)
print("RNA", rna)`,'DNA ATGGCTTAA\nRNA AUGGCUUAA')],
 ['Translation and reading frames',`<p>A ribosome reads messenger RNA in groups of three bases called codons. Transfer RNAs bring amino acids to the ribosome. A stop codon signals the end of the chain. The starting position determines how the letters are grouped.</p>
 <pre>Start at 1   AUG GCU UAA
Start at 2    UGG CUU AA</pre>
 <p>The second grouping leaves two bases. For this example we know the intended reading frame starts at the first letter. The following lookup table covers just four codons of the standard genetic code. Met means methionine and Ala means alanine.</p>`+moduleTwoCell(`rna = "AUGGCUUAA"
key = {"AUG": "Met", "GCU": "Ala",
       "GCC": "Ala", "UAA": "Stop"}
for i in range(0, len(rna), 3):
    triplet = rna[i:i+3]
    label = key.get(triplet, "Outside this table")
    print(triplet, label)
    if label == "Stop":
        break`,'AUG Met\nGCU Ala\nUAA Stop')+`<p><strong>Try it.</strong> Change GCU to GCC. What changed in the RNA? What stayed the same in the amino acid sequence?</p><details><summary>Check your reasoning</summary><p>The third base of the middle codon changed. Both codons specify alanine, so the two amino acids remain Met and Ala. This is a synonymous change. The example alone tells us little about other possible biological effects.</p></details>`],
 ['Rice leaves in Liberia',`<p>Return to the two leaves. A class in Bong County has two fictional measurements for gene A, expressed in comparable, normalised units. The shaded leaf has 12 units of RNA and the sunlit leaf has 24. These are invented classroom values.</p>
 <p>Divide the sunlit value by the shaded value. Predict the result when both values are equal, then test it.</p>`+moduleTwoCell(`shaded = 12
sunlit = 24
if shaded > 0:
    print("Sunlit / shaded:", sunlit / shaded)
else:
    print("Cannot divide by zero")`,'Sunlit / shaded: 2.0')+`<p>The sunlit sample has twice the measured RNA abundance. One pair of leaves cannot establish whether light caused the difference. Leaf age or measurement variation could also matter. Additional independent plants and comparable sampling conditions would make a stronger comparison.</p>
 <label for="reflection"><strong>Write a two-sentence report</strong></label><p>Describe the result and identify one limitation. Would these measurements establish a difference in DNA sequence?</p><textarea id="reflection" rows="5" placeholder="The class observed…"></textarea>
 <details><summary>Compare with a model answer</summary><p>Gene A had twice as much measured RNA in the sunlit leaf as in the shaded leaf. With only one pair we cannot attribute the difference to sunlight, and the measurements tell us nothing directly about DNA sequence changes.</p></details>`],
 ['Knowledge check',`<p>Answer all five questions. You can retry any question after reading the feedback. This quiz is for practice. Submit the assessed response at the end to advance.</p>
 <form id="m2test" onsubmit="gradeTwo(event)">`+moduleTwoQuestions.map(([q,options],i)=>'<fieldset style="min-width:0;margin:1.4rem 0;border:1px solid var(--line)"><legend><strong>'+(i+1)+'. '+esc(q)+'</strong></legend>'+options.map((o,j)=>'<label style="display:flex;align-items:center;gap:10px;min-height:44px"><input type="radio" style="min-width:18px;width:18px;height:18px;flex:none" required name="q'+i+'" value="'+j+'">'+esc(o)+'</label>').join('')+'<p id="feedback'+i+'"></p></fieldset>').join('')+`<button class="btn">Check answers</button><p role="status" id="score2"></p></form>
 <h3>Further reading</h3><p>MedlinePlus Genetics explains <a href="https://medlineplus.gov/genetics/understanding/basics/dna/">DNA</a>, <a href="https://medlineplus.gov/genetics/understanding/basics/chromosome/">chromosomes</a> and <a href="https://medlineplus.gov/genetics/understanding/howgeneswork/makingprotein/">how genes direct protein production</a>.</p>`]
 ];
 return '<div class="notebook-layout"><aside class="sidebar notebook-index"><small>Module contents</small>'+sections.map(([name],i)=>'<a href="#notebook/2" onclick="jumpNotebook(\'two'+i+'\');return false">'+(i+1)+'. '+name+'</a>').join('')+'</aside><article class="notebook-paper"><div class="notebook-header"><span class="course-label">Module 02 · Online notebook</span><h2>Molecular Biology and Genomics Fundamentals</h2><p>Beginner · 45–60 minutes</p><p>Trace a short DNA sequence through transcription and translation, then interpret RNA measurements from two leaves.</p><div class="notice">Each example runs independently. Select Run cell to load Python, or open the example output to save data. Reloading clears your edits.</div></div>'+sections.map(([name,body],i)=>'<section class="notebook-cell" id="two'+i+'"><h3>'+(i+1)+'. '+name+'</h3>'+body+'</section>').join('')+'</article></div>';
}
function gradeTwo(event){
 event.preventDefault();
 const data=new FormData(event.currentTarget);
 let score=0;
 moduleTwoQuestions.forEach(([,options,key,reason],i)=>{
 const correct=data.get('q'+i)===String(key);
 if(correct)score++;
 document.getElementById('feedback'+i).textContent=(correct?'Correct. ':'Review your answer. ')+reason;
 });
 document.getElementById('score2').textContent=score+' of 5 correct. '+(score===5?'Practice complete.':'Review the explanations and try again.');
}
