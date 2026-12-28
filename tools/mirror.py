import urllib.request, urllib.parse, re, json, time, hashlib
from html.parser import HTMLParser
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from collections import deque
ROOT=Path(__file__).resolve().parents[1]
PUB=ROOT/'public'/'legacy'
PUB.mkdir(parents=True,exist_ok=True)
BASE='https://samkhyatec.com/'
HOSTS={'samkhyatec.com','www.samkhyatec.com'}
class Links(HTMLParser):
 def __init__(self):super().__init__();self.links=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  for key in ('href','src','data-src','poster'):
   if a.get(key):self.links.append((tag,key,a[key]))
def get(url):
 import subprocess
 try:
  r=subprocess.run(['curl','--http1.1','-L','--fail','--silent','--show-error','--max-time','20','-w','\n__TYPE__%{content_type}',url],capture_output=True,timeout=24)
  if r.returncode: return None,'',r.stderr.decode('utf8','replace')[:250]
  # curl appends the content type after the response body.
  marker=r.stdout.rfind(b'ZERO') if False else -1
  data,typ=r.stdout.rsplit(b'\n__TYPE__',1)
  return data,typ.decode().split(';')[0],url
 except Exception as e:return None,'',str(e)
def local(url):
 u=urllib.parse.urlsplit(url)
 return u.hostname in HOSTS and u.scheme in ('http','https')
def clean(url):
 u=urllib.parse.urlsplit(url)
 return urllib.parse.urlunsplit(('https','samkhyatec.com',u.path or '/',u.query,''))
def route(url):
 u=urllib.parse.urlsplit(url);return (u.path or '/')+('?' + u.query if u.query else '')
def assetpath(url):
 u=urllib.parse.urlsplit(url);p=u.path.lstrip('/')
 if not p or p.endswith('/'):p+='index'
 if u.query:
  stem,suffix=__import__('os').path.splitext(p);p=stem+'-'+hashlib.sha256(u.query.encode()).hexdigest()[:10]+suffix
 return '/legacy/'+p
pages={};assets=set();seen=set();queue=deque([BASE]);errors=[]
while queue and len(seen)<350:
 batch=[]
 while queue and len(batch)<12:
  url=clean(queue.popleft())
  if url not in seen:seen.add(url);batch.append(url)
 if not batch:continue
 with ThreadPoolExecutor(max_workers=12) as pool:results=list(pool.map(get,batch))
 for url,(data,typ,final) in zip(batch,results):
  if data is None:errors.append([url,final]);continue
  if typ not in ('text/html','application/xhtml+xml'):continue
  html=data.decode('utf-8','replace');p=Links();p.feed(html)
  pages[route(url)]=html
  for tag,key,val in p.links:
   if val.startswith(('#','data:','mailto:','tel:','javascript:')):continue
   full=urllib.parse.urljoin(url,val)
   if not local(full):continue
   target=clean(full); ext=Path(urllib.parse.urlsplit(target).path).suffix.lower()
   if tag=='a' and key=='href' and ext in ('','.html','.htm') and not urllib.parse.urlsplit(target).query:
    if target not in seen:queue.append(target)
   elif tag!='a' or ext not in ('','.html','.htm'):assets.add(target)
 print('pages',len(pages),'pending',len(queue),flush=True)
# Fetch assets and recursively discover CSS url() and imports.
done=set()
while assets-done and len(done)<1200:
 batch=list(assets-done)[:24];done.update(batch)
 with ThreadPoolExecutor(max_workers=12) as pool:results=list(pool.map(get,batch))
 for url,(data,typ,final) in zip(batch,results):
  if data is None:errors.append([url,final]);continue
  out=ROOT/'public'/assetpath(url).lstrip('/');out.parent.mkdir(parents=True,exist_ok=True)
  if typ=='text/css' or out.suffix.lower()=='.css':
   css=data.decode('utf-8','replace')
   def sub(m):
    val=m.group(2).strip()
    full=urllib.parse.urljoin(url,val)
    if not local(full):return m.group(0)
    full=clean(full);assets.add(full)
    return 'url("'+assetpath(full)+'")'
   css=re.sub(r'url\(\s*([\'"]?)(.*?)\1\s*\)',sub,css)
   data=css.encode()
  out.write_bytes(data)
# Rewrite local asset URLs and page links while preserving HTML markup.
records={}
for path,html in pages.items():
 pageurl=urllib.parse.urljoin(BASE,path)
 def attr(m):
  name,quote,val=m.group(1),m.group(2),m.group(3)
  if val.startswith(('#','data:','mailto:','tel:','javascript:')):return m.group(0)
  full=urllib.parse.urljoin(pageurl,val.replace('&amp;','&'))
  if not local(full):return m.group(0)
  target=clean(full);r=route(target);frag=urllib.parse.urlsplit(full).fragment
  dest=r if r in pages else assetpath(target)
  if frag:dest+='#'+frag
  return name+'='+quote+dest+quote
 html=re.sub(r'\b(href|src|data-src|poster|action)\s*=\s*(["\'])(.*?)\2',attr,html,flags=re.I|re.S)
 head=re.search(r'<head[^>]*>(.*?)</head>',html,re.I|re.S)
 body=re.search(r'<body([^>]*)>(.*?)</body>',html,re.I|re.S)
 if not body:continue
 h=head.group(1) if head else ''
 scripts=[]
 def script(m):scripts.append(m.group(0));return ''
 h=re.sub(r'<script\b[^>]*>.*?</script>',script,h,flags=re.I|re.S)
 b=re.sub(r'<script\b[^>]*>.*?</script>',script,body.group(2),flags=re.I|re.S)
 records[path]={'head':h,'body':b,'scripts':scripts,'bodyAttributes':body.group(1)}
(ROOT/'src'/'pages.json').write_text(json.dumps(records,ensure_ascii=False))
(ROOT/'tools'/'mirror-report.json').write_text(json.dumps({'pages':len(records),'assets':len(done),'errors':errors,'remaining':len(queue)},indent=2))
print('COMPLETE',len(records),len(done),'errors',len(errors),flush=True)
