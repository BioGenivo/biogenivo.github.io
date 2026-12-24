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
   if '/otp' in req.url:assert data['create_user']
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
     state['student']=dict(full_name=a['name'],status='pending',completed=0,responses={},best=None)
    elif op in ['advance','draft','submit']:
     s['responses'][str(a['module'])]=a['text']
     if op=='advance':s['completed']+=1
     if op=='submit':s['submitted']=True
    elif op=='exam':
     assert len(a['answers'])==12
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
  check('Student sign in')
  p.screenshot(path='/tmp/login'+str(width)+'.png')
  p.fill('[name=email]','student@example.invalid')
  click('Email a sign-in code')
  p.fill('[name=code]','000000')
  click('Continue')
  check('Invalid or expired')
  click('Send another code')
  p.fill('[name=code]','12345678')
  click('Continue')
  check('Apply for enrolment')
  p.fill('[name=name]','Alice Brown')
  p.select_option('select','Bong')
  click('Request enrolment')
  assert state['student']==None
  p.check('[name=liberian]')
  click('Request enrolment')
  check('Enrolment pending')
  s=state['student']
  s['status']='approved'
  click('Refresh status')
  for m in range(1,11):
   check('Open notebook '+str(m))
   assert p.locator('a.action').get_attribute('href').endswith('#notebook/'+str(m))
   p.fill('#work','Sample classroom response. '*5)
   if m==1:
    click('Save draft')
    check('Draft saved')
    click('My learning')
    assert p.input_value('#work').startswith('Sample')
   if m<10:click('Submit and continue')
  for i in range(12):p.locator('[name=q'+str(i)+']').first.check()
  click('Save and grade')
  check('Attempt score')
  click('Submit project for review')
  check('Project submitted')
  s['completed']=10
  state['credential']=dict(code=code,issued='2026-12-24',revoked=False)
  click('Check decision')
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
