"""Browser smoke test with intercepted Supabase responses. Never sends email."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,shutil
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("chromium"),args=['--no-sandbox'])
 for width,admin in [(360,True),(1280,False)]:
  p=b.new_page(viewport=dict(width=width,height=800))
  errors=[]
  p.on("pageerror",lambda e:errors.append(str(e)))
  def mock(route):
   req=route.request
   data=req.post_data_json
   if '/otp' in req.url:
    assert data['create_user'] is False
    result={}
   elif '/verify' in req.url:
    if data['token']=='000000':
     return route.fulfill(status=403,json={})
    result={'access_token':'test','refresh_token':'test'}
   elif 'grant_type=password' in req.url:result={'access_token':'test','refresh_token':'test'}
   elif '/user' in req.url:
    assert req.method=='PUT'
    result={}
   elif '/logout' in req.url:result={}
   elif data['op']=='me':result={'admin':admin}
   else:
    assert admin and data['op']=='queue'
    result=[]
   route.fulfill(json=result)
  p.route('https://*.supabase.co/**',mock)
  p.set_default_timeout(3000)
  p.goto(Path(sys.argv[1] if len(sys.argv)>1 else 'portal/admin.html').resolve().as_uri())
  p.get_by_role('button',name='Set or reset password').click()
  p.fill('[name=email]','staff@example.invalid')
  p.click('form button')
  p.fill('[name=code]','000000')
  p.click('form button')
  p.get_by_text('Invalid or expired',exact=False).wait_for()
  p.fill('[name=code]','123456')
  p.click('form button')
  if admin:
   p.get_by_text('Choose a password').wait_for()
   p.fill('[name=password]','staff testing password')
   p.fill('[name=repeat]','staff testing password')
   p.get_by_role('button',name='Save password').click()
   p.get_by_text('No applications yet.').wait_for()
   p.get_by_text('Sign out',exact=True).click()
   p.fill('[name=email]','staff@example.invalid')
   p.fill('[name=password]','staff testing password')
   p.get_by_role('button',name='Sign in',exact=True).click()
   p.get_by_text('No applications yet.').wait_for()
   p.get_by_text('Sign out',exact=True).click()
  else:p.get_by_text('This account does not have administrator access.').wait_for()
  p.get_by_text('Administrator sign in').wait_for()
  assert not errors and p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  p.close()
 print('Passed mobile, desktop, invalid code, staff, sign out and non-staff checks.')
