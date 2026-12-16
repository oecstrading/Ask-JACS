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
   route.fulfill(content_type="application/javascript",body=';'.join('export function '+n.strip().split()[0]+'(){return {catch(){}}}' for n in names.split(',') if n.strip()))
  elif '127.0.0.1' in route.request.url:route.continue_()
  else:route.abort()
 p.route('**/*',stub)
 p.add_init_script('''window.SpeechRecognition=class{start(){window.r=this;this.onstart()}abort(){window.r=null}};
 window.hear=s=>{let r=window.r;window.r=null;r.onresult({results:[[{transcript:s}]]});r.onend()};
 speechSynthesis.speak=u=>setTimeout(()=>u.onend(),5);''')
 p.goto(url+'/?view=voice')
 p.wait_for_function("!!window.voiceFarmBridge")
 print(p.evaluate("voiceFarmBridge.tools"))
 def click(s):p.locator(s).click()
 def cmd(s):
  p.wait_for_function("!!window.r")
  p.evaluate("s=>hear(s)",s)
  print(s,p.locator('#vfText').inner_text()[:100])
 for w in [320,390,430]:
  p.set_viewport_size({'width':w,'height':720})
  for scale in ['1','2']:
   p.select_option('#vfScale',scale)
   print(w,scale,p.evaluate('vf.scrollWidth-vf.clientWidth'))
   assert p.evaluate('vf.scrollWidth<=vf.clientWidth')
 p.select_option('#vfScale','1')
 click('#vfStart')
 for c in ['tasks','summary','how do I grow tomatoes','cancel','how do I grow tomatoes','confirm','next','stop']:cmd(c)
 assert not p.evaluate('!!window.r')
 click('#vfStart');cmd('add task check peppers');cmd('confirm');cmd('tasks');assert 'check peppers' in p.inner_text('#vfText');cmd('log expense 20 for seeds');cmd('cancel');cmd('summary');assert '6420.00' in p.inner_text('#vfText');cmd('log expense 20 for seeds');cmd('confirm');cmd('summary');assert '6440.00' in p.inner_text('#vfText');cmd('stop')
 click('#vfStart');cmd('open ledger')
 assert not p.locator('#vf').is_visible()
 click('#vfLaunch')
 p.evaluate('window.originalAsk=voiceFarmBridge.ask;voiceFarmBridge.online=()=>true;window.sent=0;voiceFarmBridge.ask=async(q,photo)=>{if(photo?.base64)sent++;return "answer received"}')
 click('[data-say=camera]')
 p.wait_for_function("document.querySelector('#vf video').videoWidth>0")
 p.evaluate("window.track=document.querySelector('#vf video').srcObject.getVideoTracks()[0]")
 click('[data-say=capture]')
 assert p.evaluate("track.readyState==='ended' && sent===0")
 click('[data-say=confirm]')
 assert p.evaluate('sent===1')
 click('[data-say=camera]');p.wait_for_function("document.querySelector('#vf video').srcObject!=null")
 click('#vfStop');assert p.evaluate("!document.querySelector('#vf video').srcObject")
 click('#vfStart');p.evaluate("r.onerror({error:'not-allowed'});r.onend()")
 assert 'blocked' in p.inner_text('#vfState')
 p.evaluate("()=>{navigator.mediaDevices.getUserMedia=async()=>{throw new Error('denied')}}")
 click('[data-say=camera]')
 assert 'Camera unavailable' in p.inner_text('#vfText')
 p.evaluate('()=>{voiceFarmBridge.ask=originalAsk;voiceFarmBridge.online=()=>false}')
 click('#vfStart');cmd('how do I grow yacon');cmd('confirm')
 assert p.locator('#vfWeb').is_visible()
 click('#vfStop')
 click('#vfReader');click('#vfDefault');p.reload();p.wait_for_selector('#vf[open]')
 assert p.get_attribute('#vfReader','aria-pressed')=='true'
 click('#vfClose')
 p.goto(url+'/?view=consult')
 click('.vf-entry')
 assert p.locator('#vf').is_visible()
 p.keyboard.press('Escape')
 assert p.locator('.tele-consult-modal').is_visible()
 p.evaluate("delete window.SpeechRecognition;delete window.webkitSpeechRecognition")
 p.add_init_script("Object.defineProperty(window,'SpeechRecognition',{value:undefined,writable:false});delete window.webkitSpeechRecognition")
 p.goto(url+'/?view=voice')
 p.wait_for_selector('#vf[open]')
 click('#vfStart')
 assert 'dictation' in p.inner_text('#vfState')
 assert not errors,errors
 print('Voice guide tests passed')
 from urllib.parse import urlparse,parse_qs
 requests=[]
 def search(route):
  requests.append(parse_qs(urlparse(route.request.url).query))
  route.fulfill(content_type='text/html',body='<h1>Search test</h1>')
 p.route('https://www.google.com/search**',search)
 p.evaluate("localStorage.clear()")
 p.goto(url+'/#askPublic')
 p.wait_for_function("!!window.voiceFarmBridge")
 def ask(q):
  p.fill('#question',q)
  click('.composer-send')
 ask("How do I grow tomatoes?")
 p.locator('#thread').get_by_text('Tomatoes',exact=False).first.wait_for(state='visible')
 assert 'Tomatoes' in p.inner_text('#thread')
 assert not requests
 q="How do I grow yacon & oca in Saint Lucia?"
 ask(q)
 assert 'No direct answer' in p.inner_text('#searchAnswer')
 assert not requests
 click('#searchAnswer button')
 p.wait_for_url("https://www.google.com/search**")
 assert requests==[{'q':[q]}]
 p.goto(url+'/#askPublic')
 p.locator('.public-opt input').check()
 ask("What is my address in Castries?")
 assert len(requests)==1
 p.context.set_offline(True)
 p.wait_for_function("!navigator.onLine")
 ask(q)
 assert p.locator('#searchAnswer button').is_disabled()
 p.context.set_offline(False)
 p.wait_for_function("navigator.onLine")
 ask("What are today's tomato prices?")
 p.wait_for_url("https://www.google.com/search**")
 assert requests[-1]=={'q':["What are today's tomato prices?"]}
 assert not errors
 print('Guest search tests passed')
