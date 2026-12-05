#!/usr/bin/env python3
"""figma-screen.py <tool-result.json> <slug>
Save code, download assets to public/img/<slug>/, write compact version."""
import json,re,sys,subprocess,os,pathlib
src,slug=sys.argv[1],sys.argv[2]
SP='/tmp/claude-0/s/112224620452/scratchpad/screens'
data=json.load(open(src))
code=next(d['text'] for d in data if d.get('type')=='text' and 'export default' in d.get('text',''))
open(f'{SP}/{slug}.raw.tsx','w').write(code)
out=pathlib.Path(f'/home/user/live_in/public/img/{slug}'); out.mkdir(parents=True,exist_ok=True)
assets=re.findall(r'const (img\w+) = "(https://www\.figma\.com/api/mcp/asset/[^"]+)"',code)
for name,url in assets:
    ext=url.rsplit('.',1)[1]; n=name[3:]; n=n[0].lower()+n[1:]
    p=out/f'{n}.{ext}'
    if not p.exists() or p.stat().st_size==0:
        subprocess.run(['curl','-sSL',url,'-o',str(p)],check=True)
    code=code.replace(url,f'/img/{slug}/{n}.{ext}')
# compact
c=re.sub(r' data-node-id="[^"]*"','',code)
c=re.sub(r'\[word-break:break-word\] ','',c)
c=re.sub(r' ?not-italic','',c); c=re.sub(r' ?content-stretch','',c); c=re.sub(r' ?overflow-clip','',c)
c=re.sub(r' ?relative shrink-0','',c); c=re.sub(r' ?shrink-0','',c)
c=re.sub(r"font-\['Inter:(\w+)'\] font-(\w+)",r"inter-\2",c)
c=re.sub(r"font-\['Inter:Regular'\]",'inter',c)
c=re.sub(r"font-\['Momo_Trust_Display:Regular'\]",'momo',c)
c=re.sub(r' ?leading-\[normal\]','',c)
c=re.sub(r'<img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src=\{(\w+)\} />',r'<IMG {\1}/>',c)
c=re.sub(r'\n\s*\n','\n',c)
open(f'{SP}/{slug}.tsx','w').write(c)
print(f'{slug}: {len(assets)} assets, compact {len(c)} chars (raw {len(code)})')
for d in data:
    if d.get('type')=='text' and 'export default' not in d['text'] and len(d['text'])<600: pass
