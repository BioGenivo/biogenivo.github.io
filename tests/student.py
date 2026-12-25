"""Intercept every remote request. Simulate enrolment through certificate review."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,shutil
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 for width in [360,1280]:
  p=b.new_page(viewport=dict(width=width,height=820))
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('dialog',lambda d:d.accept())
  state={'admin':False,'student':None}
  code='12345678-1111-2222-3333-444444444444'
  def mock(route):
   req=route.request
   data=req.post_data_json
   result={}
   if '/otp' in req.url:assert data['create_user']==(state['student'] is None)
   elif '/user' in req.url:
    assert req.method=='PUT' and data=={'password':'a sample passphrase'} and req.headers['authorization']=='Bearer mock'
   elif 'grant_type=password' in req.url:
    assert data['password']=='a sample passphrase'
    result={'access_token':'mock','refresh_token':'mock'}
   elif '/verify' in req.url:
    if data['token']=='000000':return route.fulfill(status=403,json={})
    result={'access_token':'mock','refresh_token':'mock'}
   elif 'bg_verify' in req.url:
    assert data['token']==code
    result={'status':'valid','issued':'2026-12-24','holder':'A… B.'}
   elif 'bg_portal' in req.url:
    assert req.headers['authorization']=='Bearer mock'
    op,a=data['op'],data['payload']
    s=state['student']
    if op=='me':result=state
    elif op=='apply':
     assert a['liberian'] and a['connection']=='Bong'
     assert a['background']=='Biology' and a['stage']=='Undergraduate'
     state['student']=dict(full_name=a['name'],status='pending',completed=0,responses={},best=None)
    elif op=='orientation':s.update(oriented=True,reminders=a['reminders'])
    elif op=='profile':
     assert a['university']=='Sample University'
     s.update(a)
    elif op=='finish_section':
     assert a['step']==s.get('section_done',0)+1
     s['section_done']=a['step']
     if a['step']==[7,5,6,5,6,6,6,7,7,5][s['completed']]:
      state['assessment']={'prompt':'Test prompt','items':[['Check',['A','B','C']]]*4}
     result={'done':a['step'],'assessment':state.get('assessment')}
    elif op in ['advance','draft','submit']:
     s['responses'][str(a['module'])]=a['text']
     if op=='advance':
      s['completed']+=1
      s['section_done']=0
      state.pop('assessment')
     if op=='submit':s['submitted']=True
    elif op=='exam':
     assert len(a['answers'])==4
     s['best']=9
     result={'points':9}
    else:raise ValueError(op)
   else:assert '/logout' in req.url
   route.fulfill(json=result)
  p.route('https://*.supabase.co/**',mock)
  p.set_default_timeout(7000)
  p.goto(Path(sys.argv[1] if len(sys.argv)>1 else 'portal/index.html').resolve().as_uri())
  def check(t):
   p.get_by_text(t,exact=False).first.wait_for()
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),t
  def click(t):p.get_by_role('button',name=t,exact=True).click()
  check('Learn bioinformatics')
  p.screenshot(path='/tmp/start'+str(width)+'.png')
  assert p.locator('.gatebox img').evaluate('img=>img.naturalWidth')>0
  click('Try a lesson')
  click('Start lesson →')
  p.locator('#nb-section-1').wait_for()
  click('Back to Institute')
  click('Sign in with email and password')
  check('Student sign in')
  click('Courses')
  check('Course catalogue')
  check('Full tuition scholarship')
  check('no application limit')
  check('finish earlier')
  p.locator('.enrol summary').first.click()
  check('Audit the garden archive')
  p.locator('.enrol').get_by_role('button',name='Sign in',exact=True).click()
  p.screenshot(path='/tmp/login'+str(width)+'.png')
  click('Courses')
  click('Apply for the course')
  p.fill('[name=email]','student@example.invalid')
  click('Send verification code')
  p.fill('[name=code]','000000')
  click('Continue')
  check('Invalid or expired')
  click('Send another code')
  p.fill('[name=code]','12345678')
  click('Continue')
  def setpass():
   check('Choose a password')
   p.fill('[name=password]','a sample passphrase')
   p.fill('[name=repeat]','a mismatched passphrase')
   click('Save password')
   check('The passwords do not match')
   p.fill('[name=repeat]','a sample passphrase')
   click('Save password')
  setpass()
  check('Apply for enrolment')
  p.fill('[name=name]','Alice Brown')
  p.select_option('[name=connection]','Bong')
  p.select_option('[name=stage]','Undergraduate')
  p.fill('[name=background]','Biology')
  p.select_option('[name=experience]','New to bioinformatics')
  p.screenshot(path='/tmp/form'+str(width)+'.png',full_page=True)
  click('Request enrolment')
  assert state['student']==None
  p.check('[name=liberian]')
  click('Request enrolment')
  check('Enrolment pending')
  click('Sign out')
  click('Set or reset password')
  p.fill('[name=email]','student@example.invalid')
  click('Send verification code')
  p.fill('[name=code]','12345678')
  click('Continue')
  setpass()
  check('Enrolment pending')
  click('Sign out')
  p.fill('[name=email]','student@example.invalid')
  p.fill('[name=password]','a sample passphrase')
  click('Sign in')
  check('Enrolment pending')
  click('My profile')
  p.fill('[name=university]','Sample University')
  p.fill('[name=background]','Biology')
  p.select_option('[name=stage]','Undergraduate')
  p.select_option('[name=experience]','Some coursework')
  click('Save profile')
  check('Profile saved')
  s=state['student']
  s['status']='approved'
  s['oriented']=False
  click('Refresh status')
  click('Go to My learning')
  check('0 of 10 modules complete')
  assert p.locator('.unit').count()==10
  p.screenshot(path='/tmp/dash'+str(width)+'.png')
  click('Begin course →')
  for m in range(1,11):
   check('Module '+str(m)+' of 10')
   assert p.locator('#lesson .notebook-paper').count()==1 and p.locator('.py-editor').count()>0
   assert 'demo certificate' not in p.inner_text('body').lower()
   assert p.locator('.readlead').is_visible()
   assert p.locator('.shortread').count()==[7,5,6,5,6,6,6,7,7,5][m-1]
   assert p.locator('.labgraph svg').is_visible()
   p.locator('.lab summary').click()
   assert p.locator('.microclip video').is_visible()
   total=p.locator('aside [data-step]').count()
   for step in range(1,total):
    assert p.locator('#work,#assessment,form[data-cmd=exam]').count()==0
    p.locator('.turn button:not(.alt)').click()
    assert p.locator('.notebook-cell:visible').count()==1
    if step<=p.locator('.shortread').count():
     assert p.locator('.shortread').nth(step-1).is_visible()
    if p.locator('.plate:visible').count():
     assert p.locator('.plate img').evaluate('el=>el.decode().then(()=>el.naturalWidth>0)')
     p.locator('.pin').last.click()
    if p.locator('.plot:visible').count():
     p.locator('.choices button').first.click()
     assert p.locator('.answer').inner_text()
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,m,step)
   assert p.locator('#work').count()==0
   click('Finish module reading')
   p.wait_for_selector('#work')
   if m==1:
    if width<900:p.locator('#lesson summary').first.click()
    p.locator('aside [data-step="4"]').click()
    p.locator('.nb-browser-exercise button').click()
    check('66.7%')
    if width<900:p.locator('#lesson summary').first.click()
    p.locator('aside [data-step="0"]').click()
    p.screenshot(path='/tmp/notebook'+str(width)+'.png')
   p.fill('#work','Sample classroom response. '*5)
   if m==1:
    p.reload()
    p.wait_for_selector('#work')
    assert p.input_value('#work').startswith('Sample')
    click('Save draft')
    check('Draft saved')
    click('My learning')
    click('Continue module')
    assert p.input_value('#work').startswith('Sample')
   if m<10:click('Submit and continue')
  for i in range(4):p.locator('[name=q'+str(i)+']').first.check()
  click('Save and grade')
  check('Attempt score')
  click('Submit project for review')
  check('Project submitted')
  s['completed']=10
  state['credential']=dict(code=code,issued='2026-12-24',revoked=False)
  click('Check decision')
  check('You earned your certificate!')
  p.screenshot(path='/tmp/award'+str(width)+'.png')
  p.locator('.unit button').first.click()
  check('Submitted response')
  p.locator('button[data-cmd=home]').last.click()
  click('View certificate')
  check('Certificate of completion')
  click('Sign out')
  click('Verify certificate')
  p.fill('[name=code]',code)
  click('Check registry')
  check('Valid ·')
  assert not errors,errors
  p.close()
  print(width,'passed')
