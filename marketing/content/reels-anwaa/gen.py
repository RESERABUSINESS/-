# ريل «4 أنواع عملاء» — صيغة الترند (أنواع العملاء/كوميدي قصير) + صوت فهد من نبرة
import os,subprocess,json
D=os.path.dirname(os.path.abspath(__file__)); A=D+'/assets'
CSS='''@import url('https://fonts.googleapis.com/css2?family=Readex+Pro:wght@400;500;600;700&display=swap');
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;font-family:'Readex Pro',sans-serif;direction:rtl;background-size:cover;position:relative;overflow:hidden}
.c{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:0 80px}
.big{color:#F5F1E8;font-size:120px;font-weight:700;line-height:1.2}.sub{color:#E7C06C;font-size:70px;font-weight:600;margin-top:30px}
.num{position:absolute;top:300px;left:0;right:0;text-align:center}.num i{display:inline-flex;width:150px;height:150px;border-radius:50%;background:#E7C06C;color:#0F3D2E;font-size:92px;font-weight:700;font-style:normal;align-items:center;justify-content:center}
.t{position:absolute;top:500px;left:60px;right:60px;text-align:center;color:#0F3D2E;font-size:86px;font-weight:700;line-height:1.25}
.chat{position:absolute;top:900px;left:70px;right:70px;display:flex;flex-direction:column}
.b{max-width:860px;padding:34px 48px 24px;border-radius:30px;font-size:60px;font-weight:600;color:#0F3D2E;box-shadow:12px 14px 0 rgba(0,0,0,.08);line-height:1.35;align-self:flex-start;background:#FDFCF5}
.who{color:#12B97C;font-size:34px;font-weight:600;margin-bottom:10px}.tm{font-size:36px;color:#C9764F;font-weight:600;margin-top:12px}
'''
def page(bg,body): return f"<!doctype html><html><head><meta charset=utf-8><style>{CSS}body{{background-image:url('file://{A}/{bg}')}}</style></head><body>{body}</body></html>"
def typ(n,title,msg,tm,bg='bg_grid.png'):
  return page(bg,f"<div class=num><i>{n}</i></div><div class=t>{title}</div><div class=chat><div class=b><div class=who>العميل</div>{msg}<div class=tm>{tm}</div></div></div>")
F=[page('bg_dark.png',"<div class=c><div class=big>4 أنواع عملاء…</div><div class=sub>والرابع ما شفته بحياتي 😂</div></div>"),
 typ(1,'«بحوّل لك بكرة»','بكرة إن شاء الله 🙂','⏳ من 3 أسابيع'),
 typ(2,'«سوّ لي خصم، أول مرة»','أول مرة أتعامل معك، سوّ لي خصم 🙏','🔁 كل مرة… أول مرة'),
 typ(3,'«تعديل صغير بس»','تعديل أخير والله 🤏','✏️ التعديل رقم 14'),
 typ(4,'يحوّل أول ما توصله الفاتورة','وصلتني الفاتورة، حوّلت ✅','⚡ بعد دقيقتين','bg_mint.png')]
os.makedirs(D+'/frames',exist_ok=True)
for i,h in enumerate(F): open(f'{D}/frames/f{i}.html','w').write(h)
js="const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});for(let i=0;i<%d;i++){await p.goto('file://%s/frames/f'+i+'.html');await p.waitForTimeout(1500);await p.screenshot({path:'%s/frames/f'+i+'.png'});}await b.close();})();"%(len(F),D,D)
open(D+'/frames/shot.js','w').write(js); subprocess.run(['node',D+'/frames/shot.js'],check=True)
subprocess.run(['cp',A+'/end.png',D+'/frames/f5.png'])
dur=lambda f: float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
PAD=0.4; t=0; starts=[]; L=[]
for i in range(6):
  d=dur(f'{D}/voice/s{i}.wav')+PAD+(0.6 if i==5 else 0); starts.append(t+0.15); L.append(d); t+=d
with open(D+'/frames/list.txt','w') as f:
  for i,d in enumerate(L): f.write(f"file 'f{i}.png'\nduration {d:.3f}\n")
  f.write("file 'f5.png'\n")
subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i',D+'/frames/list.txt','-vf','fps=30,format=yuv420p','-c:v','libx264','-preset','medium','-crf','20',D+'/frames/v.mp4'],check=True)
ins=[];flt=[]
for i in range(6): ins+=['-i',f'{D}/voice/s{i}.wav']; ms=int(starts[i]*1000); flt.append(f'[{i+2}:a]adelay={ms}|{ms}[a{i}]')
music=D+'/../reels-la-tursil/arbon/reel.mp4'
fc=';'.join(flt)+';'+''.join(f'[a{i}]' for i in range(6))+'amix=inputs=6:normalize=0,volume=1.4[v];[1:a]aloop=loop=-1:size=2e9,volume=0.13[m];[m][v]amix=inputs=2:duration=longest:normalize=0[a]'
subprocess.run(['ffmpeg','-y','-v','error','-i',D+'/frames/v.mp4','-i',music]+ins+['-filter_complex',fc,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','160k','-shortest',D+'/reel.mp4'],check=True)
print('total',round(t,2),'starts',[round(s,2) for s in starts])
