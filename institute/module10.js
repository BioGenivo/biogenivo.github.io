function moduleTen(){
 const cell=moduleTwoCell;
 const sections=[
 ['Set your research question',`<p>Two fictional school gardens in Liberia have combined their plant specimen catalogues. A coordinator wants to know which garden has a higher proportion of specimens linked to a sequence record. A colleague counts four linked rows in Garden A and three in Garden B. Does that settle the question?</p>
 <p><strong>Your task</strong> is to audit the catalogue, calculate the proportions and write a short recommendation.</p>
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
 ['Plan your research brief',`<p>A clear brief separates the observed result from a hypothetical correction. State the counts behind each percentage. A missing link means only that the record lacks a documented connection.</p>`]
 ];
 return '<div class="notebook-layout"><aside class="sidebar notebook-index"><small>Project contents</small>'+sections.map(([t],i)=>'<a href="#notebook/10" onclick="jumpNotebook(\'project'+i+'\');return false">'+(i+1)+'. '+t+'</a>').join('')+'</aside><article class="notebook-paper"><div class="notebook-header"><span class="course-label">Module 10 · Online notebook</span><h2>Final Practical Research Project</h2><p>60–90 minutes · Applied Bioinformatics and Genomics</p><p>Audit a fictional plant archive, write a research brief and complete your final assessment. Each Python cell runs independently. Example outputs are available without loading Python.</p></div>'+sections.map(([t,b],i)=>'<section class="notebook-cell" id="project'+i+'"><h3>'+(i+1)+'. '+t+'</h3>'+b+'</section>').join('')+'</article></div>';
}
