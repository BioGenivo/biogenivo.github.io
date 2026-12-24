function moduleThree(){
 const cell=moduleTwoCell;
 const sections=[
 ['Names, numbers and units',`<p>A class in Bong County compares rice leaf lengths in two school garden plots. One entry is missing. Should the class enter zero, leave it out or stop the analysis?</p>
 <p>By the end of this lesson you will write a short Python function, report how many measurements it used and explain what the result tells you. All measurements are fictional.</p>
 <p>Start with one leaf. A variable gives a value a name. The equals sign assigns a value. Quotes tell Python to treat a value as text, called a <strong>string</strong>. A number with a decimal point is a <strong>float</strong>.</p>
 <p>We measured in centimetres. Predict what the last line will display in millimetres, then run it.</p>`+cell(`leaf_id = "A01"
length_cm = 12.5
length_mm = length_cm * 10
print(leaf_id, length_mm, "mm")`,'A01 125.0 mm')+`<p>Change 12.5 to 9.8 and run again. The label should stay A01 while the result changes to 98.0 mm. Keep units in the variable name to make the calculation easier to check.</p>`],
 ['Lists and missing values',`<p>A list holds values in order. Plot A has four records. The third leaf was never measured, so we use <code>None</code>. An observed zero would carry a different meaning.</p><pre>Leaf     A01   A02   A03   A04
Index      0     1     2     3
cm      12.5  14.0     ?  15.5</pre><p>Python counts positions from zero. Use square brackets to select one item and <code>len</code> to count all entries.</p>`+cell(`plot_a = [12.5, 14.0, None, 15.5]
print("Records", len(plot_a))
print("First", plot_a[0])
print("Third", plot_a[2])`,'Records 4\nFirst 12.5\nThird None')+`<p>Try <code>plot_a[3]</code> in the last line. If you try index 4, Python raises an IndexError because the fourth entry is at index 3.</p>`],
 ['Loops and decisions',`<p>A <code>for</code> loop visits each item. The indented lines belong to the loop. The <code>if</code> condition sends each value down one of two paths. <code>append</code> adds an item to a list.</p>`+cell(`plot_a = [12.5, 14.0, None, 15.5]
observed = []
missing = 0
for value in plot_a:
    if value is None:
        missing = missing + 1
    else:
        observed.append(value)
print("Measured", observed)
print("Missing", missing)`,'Measured [12.5, 14.0, 15.5]\nMissing 1')+`<p>Replace <code>None</code> in the list with <code>0</code>. Watch the measured count change. A zero leaf length would deserve a check against the original record. This code only identifies missing entries.</p>`],
 ['Calculate a mean',`<p>For three measured leaves, the total length is 42 cm. Divide by the number of measurements. Compare that with dividing by the number of records.</p>`+cell(`observed = [12.5, 14.0, 15.5]
total = sum(observed)
print("Observed mean", total / len(observed))
print("If missing became zero", total / 4)`,'Observed mean 14.0\nIf missing became zero 10.5')+`<p>Recording the missing value as zero lowers the mean by 3.5 cm. The observed mean describes only the measured leaves. If the missing leaf was unusually small or large, the full set could have a different mean.</p>`],
 ['Write a reusable function',`<p>Use <code>def</code> to name a calculation and <code>return</code> to send the result back. The input is a list of numeric measurements or missing entries. When all entries are missing, there is no mean to report.</p>`+cell(`def mean_cm(values):
    kept = []
    for value in values:
        if value is not None:
            kept.append(value)
    if len(kept) == 0:
        return None
    return sum(kept) / len(kept)

print(mean_cm([12.5, 14.0, None, 15.5]))
print(mean_cm([None, None]))`,'14.0\nNone')+`<p>Test <code>mean_cm([8.0])</code> and <code>mean_cm([])</code>. A single value should give that value back. An empty list should return None. These small tests catch mistakes before you use a function on a larger table.</p>`],
 ['Independent exercise',`<p>Plot B has five records. Complete the calculation by replacing the two lines marked TODO. Use <code>len</code> and <code>sum</code>. Run the check and explain how the two plots compare.</p>`+cell(`plot_b = [11.0, 13.0, 12.0, None, 16.0]
kept = []
for value in plot_b:
    if value is not None:
        kept.append(value)

count_b = None  # TODO count measured leaves
mean_b = None   # TODO calculate their mean
if count_b != 4:
    print("Count the measured leaves.")
elif mean_b != 13:
    print("Divide their total by their count.")
else:
    print("Correct. Plot B mean:", mean_b, "cm")`,'Count the measured leaves.')+`<details><summary>Review the solution</summary><pre>count_b = len(kept)
mean_b = sum(kept) / count_b</pre><p>The four measured leaves total 52 cm. Their mean is 13 cm. Plot A averaged 14 cm across three measured leaves. Each plot had one missing record.</p></details><label for="reflection"><strong>Report the difference in two sentences</strong></label><p>Include the units, measured counts and one reason to be cautious about generalising to all rice plants in Bong County.</p><textarea rows="5" id="reflection" placeholder="The measured leaves in plot A…"></textarea><details><summary>Compare with a model report</summary><p>The measured leaves in plot A averaged 14 cm (three leaves), 1 cm longer than those in plot B (four leaves). This small sample from one school garden cannot represent every farm in the county.</p></details>`],
 ['Knowledge check',threeQuiz()+`<h4>Further reading</h4><p>Python’s official tutorial covers <a href="https://docs.python.org/3/tutorial/introduction.html">numbers and lists</a> and <a href="https://docs.python.org/3/tutorial/controlflow.html">loops and functions</a>.</p>`]
 ];
 return '<div class="notebook-layout"><aside class="sidebar notebook-index"><small>Module contents</small>'+sections.map(([title],i)=>'<a href="#notebook/3" onclick="jumpNotebook(\'three'+i+'\');return false">'+(i+1)+'. '+title+'</a>').join('')+'</aside><article class="notebook-paper"><div class="notebook-header"><span class="course-label">Module 03 · Online notebook</span><h2>Python for Life Sciences</h2><p>Beginner · 45–60 minutes</p><p>Work with measurements from a fictional rice study in Liberia. You can use the example outputs to follow along on a slow connection.</p><div class="notice">Each cell runs independently. Python loads when you select Run cell. Reloading clears edits and quiz results.</div></div>'+sections.map(([title,body],i)=>'<section class="notebook-cell" id="three'+i+'"><h3>'+(i+1)+'. '+title+'</h3>'+body+'</section>').join('')+'</article></div>';
}
const questionsThree=[
 ['Which value is a number you can divide by 2 in Python?',['"12.5"','12.5','"12.5 cm"'],1,'Quotes create strings. The unquoted decimal is a float.'],
 ['Which index selects the second item in a list?',['1','2','0'],0,'The first item is at index 0 and the second at index 1.'],
 ['For [8, None, 10], what is the mean of measured values?',['6','18','9'],2,'Two values were measured. Divide 18 by 2.'],
 ['What does return do inside a function?',['Prints a chart','Ends the function and sends a result to the caller','Repeats the loop'],1,'A returned value can be stored and reused in another calculation.'],
 ['A list has only missing entries. What should the example function return?',['None','0','The number of entries'],0,'There are no measured values to average.']
];
function threeQuiz(){
 return '<p>Choose one answer per question. This is a practice score only.</p><form onsubmit="gradeThree(event)">'+questionsThree.map(([q,opts],i)=>'<fieldset style="min-width:0;margin:1rem 0;border:1px solid var(--line)"><legend><strong>'+(i+1)+'. '+esc(q)+'</strong></legend>'+opts.map((o,j)=>'<label style="display:flex;align-items:center;gap:10px;min-height:44px"><input style="min-width:18px;width:18px;height:18px;flex:none" required type="radio" name="q'+i+'" value="'+j+'">'+esc(o)+'</label>').join('')+'<p id="why3-'+i+'"></p></fieldset>').join('')+'<button class="btn">Check answers</button><p role="status" id="score3"></p></form>';
}
function gradeThree(e){
 e.preventDefault();
 const data=new FormData(e.currentTarget);
 let total=0;
 questionsThree.forEach(([,opts,key,why],i)=>{
 const right=data.get('q'+i)===String(key);
 if(right)total++;
 document.getElementById('why3-'+i).textContent=(right?'Correct. ':'Review. ')+why;
 });
 document.getElementById('score3').textContent=total+' of 5 correct. '+(total===5?'Practice complete.':'Review the explanations and try again.');
}
