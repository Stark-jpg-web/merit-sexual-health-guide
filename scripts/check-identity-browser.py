"""Run against a locally served production build.
Requires Python Playwright and a Chromium binary (CHROMIUM_PATH).
Set MERIT_TEST_URL to the site root, including a Pages subpath if used.
"""
import os
from playwright.sync_api import sync_playwright
url = os.environ.get('MERIT_TEST_URL', 'http://127.0.0.1:4180/').rstrip('/') + '/'
chromium = os.environ.get('CHROMIUM_PATH')
langs=['ar','en','fr','es','de','tr','sw','ur','zh','hi']
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=chromium,args=['--no-sandbox'])
 failures=[]
 count=0
 for lang in langs:
  for theme in ['light','dark']:
   for width in [360,768,1440]:
    context=browser.new_context(viewport={'width':width,'height':850},reduced_motion='reduce', service_workers='block')
    context.add_init_script(f"localStorage.setItem('merit-lang','{lang}');localStorage.setItem('merit-theme','{theme}');localStorage.setItem('merit-pronouns','she/her')")
    page=context.new_page()
    try:
     page.goto(url + '#/',wait_until='domcontentloaded')
     page.locator('.welcome-art').wait_for(timeout=12000)
     page.wait_for_function("(lang) => document.documentElement.lang === lang",arg=lang,timeout=12000)
     page.wait_for_function("document.querySelector('.welcome-art')?.complete && document.querySelector('.welcome-art')?.naturalWidth > 0")
     result=page.evaluate("""() => ({theme:document.documentElement.dataset.theme,dir:document.documentElement.dir,src:document.querySelector('.welcome-art').getAttribute('src'),width:document.documentElement.scrollWidth, viewport:innerWidth})""")
     assert result['theme']==theme,result
     assert result['dir']==('rtl' if lang in ['ar','ur'] else 'ltr'),result
     assert ('/nuit/' in result['src'])==(theme=='dark'),result
     assert result['width']<=width+1,result
     if width==360:
      page.goto(url + '#/about')
      page.locator('#identity-story').wait_for()
      assert '/merit/' in page.locator('#identity-story img').get_attribute('src')
     count+=1
    except Exception as e: failures.append((lang,theme,width,str(e)[:300]))
    finally: context.close()
 print('Passed',count,'of 60',flush=True)
 for fail in failures: print(fail,flush=True)
 browser.close()
 if failures: raise SystemExit(1)
