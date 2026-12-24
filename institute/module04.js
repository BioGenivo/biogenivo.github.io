function moduleFour(){
 const cell=moduleTwoCell;
 const sections=[
 ['Choose the right record',`<p>A student in Monrovia sends a classmate a message saying “I used human HBB.” The classmate finds a gene page, a messenger RNA record and a protein entry. Which one should they open to reproduce the assignment?</p>
 <p>First ask what the assignment measures. A gene record describes a region of the genome and its products. A transcript record describes a particular RNA. A protein entry describes an amino acid chain and what researchers know about it.</p>
 <p>The three links below lead to related records for human haemoglobin subunit beta. Use the summary here if your connection is slow. These are public reference records. They provide no information about any individual student or patient.</p>
 <div class="nb-table-wrap"><table><thead><tr><th>Question</th><th>Resource and identifier</th></tr></thead><tbody>
 <tr><td>Which chromosome carries HBB?</td><td><a target="_blank" rel="noopener" href="https://www.ncbi.nlm.nih.gov/gene/3043">NCBI Gene · 3043</a><br>Chromosome 11</td></tr>
 <tr><td>Which reference mRNA did the class use?</td><td><a target="_blank" rel="noopener" href="https://www.ncbi.nlm.nih.gov/nuccore/NM_000518.5">NCBI RefSeq · NM_000518.5</a><br>HBB messenger RNA</td></tr>
 <tr><td>Where can I read about the protein?</td><td><a target="_blank" rel="noopener" href="https://www.uniprot.org/uniprotkb/P68871/entry">UniProtKB · P68871</a><br>Haemoglobin subunit beta</td></tr>
 </tbody></table></div>
 <p><strong>Try it.</strong> The classmate needs the RNA used for the assignment. Pick a row before opening the explanation.</p><details><summary>Check your choice</summary><p>Use NM_000518.5. The Gene ID can help you find the transcript, but the transcript accession specifies which RNA record the class used.</p></details>`],
 ['Retrieve and verify a record',`<p>If you have internet access, follow the NCBI Gene link above. Alternatively, search <a href="https://www.ncbi.nlm.nih.gov/gene/" target="_blank" rel="noopener">NCBI Gene</a> for <code>HBB[Gene Name] AND Homo sapiens[Organism]</code>.</p>
 <ol><li>Check the symbol HBB and the species <em>Homo sapiens</em> in the record heading. Confirm Gene ID 3043.</li><li>Find the genomic context and look for chromosome 11.</li><li>Use Find in page to locate <code>NM_000518</code>. Compare the version with the one in our table. If it differs, record both versions.</li><li>Open the transcript entry. Check that the heading describes mRNA. Look for the FASTA view to read the sequence in the browser.</li></ol>
 <p>A search can return similar names from different organisms. A classmate working on human HBB needs both the species and the record type. Practise by changing the requested type from <code>mRNA</code> to <code>protein</code> in this small local index.</p>`+cell(`records = [
    ("human", "gene", "3043"),
    ("human", "mRNA", "NM_000518.5"),
    ("human", "protein", "P68871")
]
wanted = "mRNA"
for species, kind, identifier in records:
    if species == "human" and kind == wanted:
        print(identifier)`,'NM_000518.5')+`<p>Each row holds three fields. The loop gives each field a name. Both comparisons must be true to print the identifier. This example searches the list on the page. It makes no network requests.</p>`],
 ['Keep the sequence version',`<p>An accession is a stable identifier assigned by a database. For this RefSeq transcript, the part after the dot is the sequence version. When NCBI revises the sequence under the same accession, the version increases. A change to descriptive text alone may leave it unchanged.</p>
 <p>Python’s <code>rsplit</code> starts at the right. The second argument limits it to one split. Predict which part will contain the underscore.</p>`+cell(`record = "NM_000518.5"
accession, version = record.rsplit(".", 1)
print("Accession", accession)
print("Sequence version", version)`,'Accession NM_000518\nSequence version 5')+`<p>Keep the full identifier in your notes. The number 5 refers to the sequence version. It says nothing about the number of transcripts or the quality of this record. NCBI Gene IDs and UniProt accessions follow different conventions.</p>`],
 ['Read a FASTA entry',`<p>FASTA is a plain-text format. The first line begins with <code>&gt;</code> and names the record. Sequence letters can wrap across several lines. Counting the header or line breaks would inflate the length.</p>
 <p>Here is a fictional example created for the exercise. It contains no HBB sequence. Count the letters by hand first.</p><pre>&gt;CLASS_07 teaching example
ACGT
TTGA</pre>`+cell(`lines = [">CLASS_07 teaching example",
         "ACGT", "TTGA"]
header = lines[0]
identifier = header[1:].split()[0]
sequence = "".join(lines[1:])
print(identifier)
print("Bases", len(sequence))`,'CLASS_07\nBases 8')+`<p><code>header[1:]</code> skips the first character. <code>split()[0]</code> keeps the first word. Joining the remaining lines removes the layout breaks. Add another line containing <code>CC</code>. Expect ten bases.</p><p>This small example assumes a single record. A second header marks a new record and requires separate handling.</p>`],
 ['Build a record log',`<p>Imagine two students send you their notes. One copied a search phrase. The other recorded a database, a species and a versioned transcript ID. Which would you use to reconstruct the analysis a year later?</p>
 <p>Use a Python dictionary to pair each field with its value. Replace the empty identifier with the correct transcript from section 1. The check uses the classroom table, so it works even if the live record changes.</p>`+cell(`log = {
    "database": "NCBI RefSeq",
    "species": "Homo sapiens",
    "type": "mRNA",
    "id": ""
}
if log["id"] == "NM_000518.5":
    print("Matches the classroom transcript.")
elif log["id"] == "NM_000518":
    print("Include the sequence version.")
else:
    print("Check the mRNA row in section 1.")`,'Check the mRNA row in section 1.')+`<label for="reflection"><strong>Write a source note for your classmate</strong></label><p>Include the database, record title, species, identifier and link. If you opened the original, include the date you checked it. If you used the table, say that you consulted the course summary.</p><textarea id="reflection" rows="6" placeholder="I used the following reference record…"></textarea>
 <details><summary>Compare with an example</summary><p>NCBI RefSeq. <em>Homo sapiens</em> hemoglobin subunit beta (HBB), mRNA. <a href="https://www.ncbi.nlm.nih.gov/nuccore/NM_000518.5" target="_blank" rel="noopener">NM_000518.5</a>. Record details taken from the BioGenivo Module 4 summary.</p></details>
 <p><strong>One more question.</strong> Can this record tell you how common a variant is in Liberia? A reference transcript does not contain a representative sample of the population. That question would require a suitable population study.</p>`],
 ['Knowledge check',fourQuiz()+`<h4>Further reading</h4><p>NCBI explains <a href="https://www.ncbi.nlm.nih.gov/genbank/samplerecord/">the fields of a nucleotide record</a> and <a href="https://www.ncbi.nlm.nih.gov/genbank/fastaformat/">FASTA formatting</a>.</p>`]
 ];
 return '<div class="notebook-layout"><aside class="sidebar notebook-index"><small>Module contents</small>'+sections.map(([title],i)=>'<a href="#notebook/4" onclick="jumpNotebook(\'four'+i+'\');return false">'+(i+1)+'. '+title+'</a>').join('')+'</aside><article class="notebook-paper"><div class="notebook-header"><span class="course-label">Module 04 · Online notebook</span><h2>Biological Databases and Data Retrieval</h2><p>Beginner · 45–60 minutes</p><p>Find a gene, distinguish a transcript from a protein and document the exact record you used. The reference table and all four exercises work without opening external databases.</p><div class="notice">Each cell runs independently. Python loads when you select Run cell. Reloading clears edits and quiz results.</div></div>'+sections.map(([title,body],i)=>'<section class="notebook-cell" id="four'+i+'"><h3>'+(i+1)+'. '+title+'</h3>'+body+'</section>').join('')+'</article></div>';
}
const questionsFour=[
 ['Which resource in the table describes the HBB protein?',['NCBI Gene 3043','UniProtKB P68871','RefSeq NM_000518.5'],1,'P68871 identifies the human beta-globin protein entry.'],
 ['What does the final 5 in NM_000518.5 specify?',['Sequence version','Chromosome','Number of samples'],0,'The number after the dot is the sequence version.'],
 ['A search returns the right gene symbol for another species. What should you do?',['Use the first hit','Change the label to human','Filter by organism and verify the record'],2,'Check the organism as well as the gene symbol.'],
 ['A FASTA record has one header and two lines of six bases each. How many bases are present?',['13','12','6'],1,'Only the sequence lines contribute bases.'],
 ['Which evidence would support a claim about variant frequency in Liberia?',['A suitable population study','One reference transcript','The accession version'],0,'Population frequency requires data from a suitable sample.']
];
function fourQuiz(){
 return '<p>Choose one answer per question. This is a practice score only.</p><form onsubmit="gradeFour(event)">'+questionsFour.map(([q,opts],i)=>'<fieldset style="min-width:0;margin:1rem 0;border:1px solid var(--line)"><legend><strong>'+(i+1)+'. '+esc(q)+'</strong></legend>'+opts.map((o,j)=>'<label style="display:flex;align-items:center;gap:10px;min-height:44px"><input style="min-width:18px;width:18px;height:18px;flex:none" required type="radio" name="q'+i+'" value="'+j+'">'+esc(o)+'</label>').join('')+'<p id="why4-'+i+'"></p></fieldset>').join('')+'<button class="btn">Check answers</button><p role="status" id="score4"></p></form>';
}
function gradeFour(e){
 e.preventDefault();
 const data=new FormData(e.currentTarget);
 let total=0;
 questionsFour.forEach(([,opts,key,why],i)=>{
 const right=data.get('q'+i)===String(key);
 if(right)total++;
 document.getElementById('why4-'+i).textContent=(right?'Correct. ':'Review. ')+why;
 });
 document.getElementById('score4').textContent=total+' of 5 correct. '+(total===5?'Practice complete.':'Review the explanations and try again.');
}
