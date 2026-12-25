'use strict';
function guidePage(start=false){
 const s=profile?.student, approved=s?.status==='approved';
 const weeks=[[0,2,'Foundations and Python'],[3,5,'Biological records and comparisons'],[6,8,'Sequencing and interpretation'],[9,9,'Final project']];
 const outline=weeks.map(([a,b,label],i)=>'<details><summary>Week '+(i+1)+' · '+label+'</summary><ol start="'+(a+1)+'">'+moduleTitles.slice(a,b+1).map((n,k)=>'<li><b>'+esc(n)+'</b><br>'+esc(desc[a+k])+'</li>').join('')+'</ol></details>').join('');
 view(start?'Welcome to BioGenivo Institute':'Student guide',`<div class="guide">
 <section><span class="kicker">Applied Bioinformatics and Genomics</span>
 <h2>${start?'Your place is confirmed, '+esc(s.full_name.split(' ')[0])+'.':'Getting started'}</h2>
 <p>Study online for four weeks or finish earlier. No previous Python experience is required.</p>
 <ol class="how"><li><b>Start reading.</b> Open the current module in My learning. Explore the lab and optional short video.</li>
 <li><b>Try Python.</b> Predict the result, then tap Run. For a slow connection, use the example output. Practice edits are temporary.</li>
 <li><b>Finish each section.</b> Tap Finish section while online. A tick means your progress was saved. Complete every section in order to unlock the question.</li>
 <li><b>Submit your answer.</b> Wait for the saved message. Check your work before submitting. Submitted responses are locked.</li></ol>
 ${approved?form('orient','<label class="reveal"><input type="checkbox" name="reminders" '+(s.reminders?'checked':'')+'> Email me a reminder after seven days without coursework activity.</label>',s.oriented?'Save and return to My learning':'Go to My learning'):''}
 </section>
 <section><h2>Course syllabus</h2><p>Learn to interpret biological data and explain what the evidence supports using examples from Liberia.</p>${outline}</section>
 <section><h2>FAQ and student support</h2>
 <details><summary>Who can apply and what does it cost?</summary><p>Liberians in Liberia and abroad can apply. Create an account, verify your email and complete the application. Staff review eligibility. The first cohort has no application cap. A full tuition scholarship covers the course for each accepted student. It has no cash payout. You provide your own device and internet access.</p></details>
 <details><summary>Where is my email code or decision?</summary><p>Check your email address and spam folder. Use the latest code. For a forgotten password choose Set or reset password. Sign in to check your application status while you wait for staff review.</p></details>
 <details><summary>Can I study on my phone?</summary><p>Yes. A larger screen helps with Python. You can refresh this tab and resume while your session is valid. If your connection drops, keep the tab open and retry saving once online. Sign out on shared devices.</p></details>
 <details><summary>How do I earn my certificate?</summary><p>Complete nine short responses. In Module 10, answer at least three of four questions correctly and submit your project brief for staff review. You may retry the questions. Check My learning for revision requests. After approval, download your verifiable certificate of completion. It carries no academic credit.</p></details>
 <p><b>Need help?</b> Email <a href="mailto:biogenivo@gmail.com?subject=Institute%20student%20support">biogenivo@gmail.com</a> with your module, device and the problem. Never share a password, sign-in code or ID document.</p></section>
 <section><h2>Student policies</h2>
 <details><summary>Privacy and student records</summary><p>BioGenivo Institute uses your contact, education and eligibility information for enrolment. Authorised staff can review your progress, answers, results and optional feedback to support learning and issue certificates. We use Supabase for accounts and records, GitHub Pages for hosting and Gmail for email.</p><p>This browser tab stores your session and pending written draft. Sign out to clear them. Certificate checks show initials, issue date and status to anyone with the certificate ID. Records support continuing access and verification. Email biogenivo@gmail.com for access, corrections or deletion requests. Use only classroom data. Never enter patient information.</p></details>
 <details><summary>Academic integrity</summary><p>Use the notebook and your notes. Explain your reasoning in your own words, credit sources and disclose help from people or AI tools. Do not submit copied answers, invent results, share accounts or publish assessment questions. Staff may ask you to explain or revise work before issuing a certificate.</p></details>
 <details><summary>Scholarship and eligibility</summary><p>Declare your Liberian eligibility truthfully. You may apply without a university affiliation. Admission depends on staff approval. Scholarship recipients pay no tuition or certificate fee. Contact support if you believe an enrolment decision is incorrect.</p></details>
 </section>${btn(jwt?'home':'landing',jwt?'Back to my account':'Back to Institute')}</div>`);
}
function courseSurvey(s){
 return '<section><h2>Course feedback</h2><p>Optional. Staff can see your name. Your rating does not affect certification.</p>'+form('rate','<label>How useful was this course?<select name="rating" required><option value="">Choose a rating</option>'+['Not useful','Slightly useful','Somewhat useful','Useful','Very useful'].map((v,i)=>'<option value="'+(i+1)+'" '+(s.rating===i+1?'selected':'')+'>'+v+'</option>').join('')+'</select></label><label>What should we keep or improve?<textarea maxlength="600" name="comment">'+esc(s.course_comment)+'</textarea></label>','Save feedback')+'</section>';
}
