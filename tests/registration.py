"""Run from repo root with Python Playwright and Chromium. No cloud writes."""
import os, threading, http.server, functools
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(http.server.SimpleHTTPRequestHandler,directory="public"))
threading.Thread(target=server.serve_forever,daemon=True).start()
url="http://127.0.0.1:"+str(server.server_port)
from playwright.sync_api import sync_playwright
import re
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get("CHROMIUM"),args=['--no-sandbox','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])
 p=b.new_page(viewport={'width':360,'height':760},is_mobile=True,has_touch=True,service_workers='block')
 p.set_default_timeout(3500)
 errors=[]
 p.on('pageerror',lambda e: (print(e),errors.append(str(e))))
 source=open('public/js/firebase-service.js').read()
 def stub(route):
  if 'gstatic.com/firebasejs' in route.request.url:
   names=re.search(r'import\s*\{([^}]+)\}\s*from "'+re.escape(route.request.url)+'"',source)[1]
   mocks={
    'createUserWithEmailAndPassword':'return {user:{uid:"test",email:"test@example.invalid"}}',
    'getDoc':'return {exists:()=>false}',
    'setDoc':'window.testProfile=args[1]',
    'addDoc':'window.testRecords.push(args[1]);return {id:"test"}',
    'updateDoc':'window.testUpdate=args[1]',
   }
   route.fulfill(content_type="application/javascript",body=';'.join('export function '+k+'(...args){'+mocks.get(k,'return {catch(){}}')+'}' for k in [n.strip().split()[0] for n in names.split(',') if n.strip()]))
  elif '127.0.0.1' in route.request.url:route.continue_()
  else:route.abort()
 p.route('**/*',stub)
 p.goto(url+'/?view=register')
 p.wait_for_function("!!window.__AF?.openAuth")

 country=p.locator('#modalRoot select[name=country]')
 parish=p.locator('#modalRoot select[name=parish]')
 names=country.locator("option").all_text_contents()
 assert len(names)==19
 count=0
 for name in names:
  country.select_option(name)
  assert parish.input_value()==""
  values=parish.locator('option').all_text_contents()
  assert len(values)>5,(name,values)
  assert len(values)==len(set(values))
  count+=len(values)-2
  parish.select_option(index=1)
 print(count,"places across",len(names),"territories")
 country.select_option('Saint Lucia')
 parish.select_option('Dennery')
 p.fill('#modalRoot input[name=name]','Example User')
 p.fill('#modalRoot input[name=email]','test@example.invalid')
 p.fill('#modalRoot input[name=password]','demo-only')
 p.get_by_text("Supermarket / Hotel",exact=True).click()
 assert parish.input_value()=='Dennery'
 assert p.input_value('#modalRoot input[name=name]')=='Example User'
 assert p.input_value('#modalRoot input[name=password]')=='demo-only'
 assert not p.locator("#modalRoot option[value=ministry_admin]").count()
 assert p.input_value('#modalRoot select[name=buyerType]')=='supermarket_retail'
 country.select_option('Grenada')
 assert not parish.input_value()
 parish.select_option('Gouyave')
 assert p.evaluate("()=>new FormData(document.querySelector('form[data-location]')).get('parish')")=="Gouyave"
 p.evaluate('()=>{window.testRecords=[]}')
 p.locator('form[data-location] button[type=submit]').click()
 p.wait_for_function("!!window.testProfile")
 assert p.evaluate("testProfile.country==='Grenada' && testProfile.parish==='Gouyave' && testProfile.buyerType==='supermarket_retail' && !testRecords.length")
 p.evaluate("()=>__AF.openAuth('register')")
 p.locator(".role-tile").filter(has_text="Smallholder Farmer").click()
 p.fill('#modalRoot input[name=name]','Test Farmer')
 p.fill('#modalRoot input[name=email]','test@example.invalid')
 p.fill('#modalRoot input[name=password]','demo-only')
 country.select_option('Saint Lucia')
 parish.select_option('Dennery')
 p.locator('form[data-location] button[type=submit]').click()
 p.wait_for_function("testRecords.length===2")
 assert p.evaluate("testProfile.parish==='Dennery' && testRecords[0].ownerId==='test' && testRecords[1].cropName==='First season'")
 assert not errors
 print("Registration dropdowns passed")
