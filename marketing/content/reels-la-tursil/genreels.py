import json,os
W='/tmp/claude-0/-home-user--/d7df7797-a952-5643-8fe3-33b8e5c76426/scratchpad/win'
OUT='/home/user/-/marketing/content/reels-la-tursil'
R=[
dict(slug='iban',h='لا ترسل الآيبان بدون فاتورة.',s='حتى لو العميل مستعجل.',who='العميل',
 bad=[('me','هذا الآيبان، حوّل لي 👍','11:40'),('them','طيب كم المبلغ بالضبط؟ 🤔','13:05')],
 d1='الآيبان مو فاتورة.',d2='المحاسب يبغى ورقة.',lt='الفاتورة فيها 3 أشياء',
 L=[('رقم وتاريخ','«فاتورة رقم 14 · 6 ديسمبر»'),('اسمك ووثيقتك','«رقم وثيقة العمل الحر»'),('البنود والإجمالي','«وزر ادفع الآن + الآيبان»')],
 good=[('me','فاتورة رقم 14 · الإجمالي 2,500 ريال 📄','9:30'),('them','وصلت، حوّلتها الحين ✅','9:41')],t1='فاتورة وحدة.',t2='وما فيه أسئلة.'),
dict(slug='bride',h='لا تقولين للعروس: حوّلي العربون وبس.',s='حتى لو تعرفينها.',who='العروس',
 bad=[('me','حوّلي العربون وأثبّت لك الموعد 🤍','10:15'),('them','تمام… وكم باقي علي؟ نسيت 😅','بعد شهر')],
 d1='الكلام ينتسى.',d2='المكتوب يبقى.',lt='فاتورة الحجز فيها 3 أشياء',
 L=[('الباقة وتاريخ الحفل','«تصوير زواج · 14 فبراير»'),('العربون والمتبقي','«دفعتي 500 · باقي 1,500»'),('شروط الإلغاء','«مكتوبة من أول يوم»')],
 good=[('me','فاتورة حجزك: باقي 1,500 قبل الحفل بأسبوع 📄','8:20'),('them','واضحة! أحوّل الباقي قبل الموعد 🤍','8:26')],t1='حجز مرتب.',t2='وعروس مطمّنة.'),
dict(slug='bukra',h='لا تقبل «بحوّل لك بكرة».',s='بدون تاريخ مكتوب.',who='العميل',
 bad=[('me','متى تقدر تحوّل؟','الأحد'),('them','بكرة إن شاء الله 🙂','الأحد'),('me','ما وصل شي… 👀','الأحد الجاي'),('them','بكرة إن شاء الله 🙂','الأحد الجاي')],
 d1='«بكرة» مو موعد.',d2='التاريخ المكتوب هو الموعد.',lt='3 أشياء تخلّي «بكرة» يجي',
 L=[('تاريخ استحقاق','«مكتوب في الفاتورة»'),('دفع بضغطة','«زر ادفع الآن أو آيبان ينسخ»'),('تذكير لطيف','«يوم الاستحقاق نفسه»')],
 good=[('me','تذكير لطيف: فاتورة رقم 9 تستحق اليوم 📅','9:00'),('them','أبشر، حوّلتها ✅','9:12')],t1='تاريخ واضح.',t2='وفلوسك بوقتها.'),
dict(slug='discount',h='لا تنزّل سعرك إذا قال «غالي».',s='حتى لو خفت يروح.',who='العميل',
 bad=[('me','تمام، أخليها لك بـ 1,000 بدل 2,000','4:10'),('them','طيب والمرة الجاية بـ 500؟ 😏','4:12')],
 d1='الخصم يعلّمه يفاصل.',d2='الوضوح يحفظ سعرك.',lt='بدل الخصم، جرّب:',
 L=[('قلّل النطاق','«شعار بدون دليل الهوية»'),('قسّم الدفع','«نص الحين، والباقي عند التسليم»'),('أضف قيمة','«جولة تعديل إضافية»')],
 good=[('me','فاتورة: 1,000 الحين، والباقي عند التسليم 📄','6:05'),('them','اتفقنا، حوّلت الدفعة الأولى ✅','6:20')],t1='سعرك ثابت.',t2='والعميل راضي.'),
dict(slug='arbon',h='لا تاخذين العربون بدون فاتورة.',s='حتى لو العميلة تعرفك.',who='العميلة',
 bad=[('me','وصلني العربون 300، موعدك ثابت 🤍','الأحد'),('them','بكنسل… العربون يرجع صح؟ 🙂','قبل الموعد بيوم')],
 d1='عربون بدون شروط = نقاش.',d2='الفاتورة تحسمها.',lt='فاتورة العربون فيها 3 أشياء',
 L=[('العربون والمتبقي','«عربون 300 · باقي 900»'),('تاريخ الموعد','«الخميس 18 ديسمبر · 4 العصر»'),('سياسة الإلغاء','«مكتوبة قبل ما تدفع»')],
 good=[('me','فاتورة الحجز: عربون 300 + شروط الإلغاء 📄','الأحد'),('them','واضحة، ملتزمة بالموعد إن شاء الله 🤍','الأحد')],t1='عربون مكتوب.',t2='وحقك محفوظ.'),
]
CSS='''@import url('https://fonts.googleapis.com/css2?family=Readex+Pro:wght@400;500;600;700&display=swap');
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;font-family:'Readex Pro',sans-serif;direction:rtl;background-size:cover;position:relative;overflow:hidden}
.h{position:absolute;top:330px;left:60px;right:60px;text-align:center;color:#0F3D2E;font-weight:700;font-size:78px;line-height:1.25}
.s{color:#C9764F;font-size:62px;margin-top:22px;font-weight:600}
.chat{position:absolute;top:760px;left:70px;right:70px;display:flex;flex-direction:column;gap:46px}
.b{max-width:780px;padding:30px 44px 22px;border-radius:30px;font-size:52px;font-weight:600;color:#0F3D2E;box-shadow:12px 14px 0 rgba(0,0,0,.08);line-height:1.35}
.me{align-self:flex-end;background:#DAF3E3}.them{align-self:flex-start;background:#FDFCF5}
.who{color:#12B97C;font-size:32px;font-weight:600;margin-bottom:10px}.tm{font-size:28px;color:#6b7a73;font-weight:500;margin-top:8px;direction:ltr;text-align:left}
.tm i{color:#3b8fe0;font-style:normal;margin-left:10px}
.c{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:0 80px}
.d1{color:#F5F1E8;font-size:84px;font-weight:700;line-height:1.3}.d2{color:#E7C06C;font-size:70px;font-weight:600;margin-top:18px}
.lt{position:absolute;top:400px;left:60px;right:60px;text-align:center;color:#0F3D2E;font-size:76px;font-weight:700}
.list{position:absolute;top:650px;left:90px;right:90px;display:flex;flex-direction:column;gap:70px}
.it{display:flex;align-items:center;gap:40px;background:#FBFAF4;border-radius:30px;padding:44px 50px;box-shadow:12px 14px 0 rgba(0,0,0,.07);border:5px solid transparent}
.it.on{border-color:#1DB385}.it.dim{opacity:.55}.it.hide{opacity:0}
.n{flex:none;width:104px;height:104px;border-radius:50%;background:#E7C06C;color:#0F3D2E;font-size:62px;font-weight:700;display:flex;align-items:center;justify-content:center}
.it b{display:block;color:#0F3D2E;font-size:58px;font-weight:700}.it span{display:block;color:#55645d;font-size:38px;margin-top:10px;font-weight:500}
.tag{position:absolute;top:1330px;left:0;right:0;text-align:center}.t1{color:#0F3D2E;font-size:80px;font-weight:700}.t2{color:#12A472;font-size:80px;font-weight:700}
'''
def page(bg,body): return f"<!doctype html><html><head><meta charset=utf-8><style>{CSS}body{{background-image:url('file://{W}/{bg}')}}</style></head><body>{body}</body></html>"
def chat(msgs,who,n,top=800):
  out=''
  for k,(side,txt,tm) in enumerate(msgs[:n]):
    w=f"<div class=who>{who}</div>" if side=='them' else ''
    t=f"<div class=tm>{tm}{'<i>✓✓</i>' if side=='me' else ''}</div>" if tm else ''
    out+=f"<div class='b {side}'>{w}{txt}{t}</div>"
  return f"<div class=chat style='top:{top}px'>{out}</div>"
plan={}
ONLY=os.environ.get('ONLY')
for r in R:
  if ONLY and r['slug']!=ONLY: continue
  d=f"{OUT}/{r['slug']}";os.makedirs(d,exist_ok=True);fr=[]
  hd=f"<div class=h>{r['h']}<div class=s>{r['s']}</div></div>"
  for n in range(1,len(r['bad'])+1):
    fr.append((f'a{n}',page('bg_grid.png',hd+chat(r['bad'],r['who'],n,top=760))))
  fr.append(('b',page('bg_dark.png',f"<div class=c><div class=d1>{r['d1']}</div><div class=d2>{r['d2']}</div></div>")))
  for k in range(3):
    items=''.join(f"<div class='it {'on' if i==k else ('dim' if i<k else 'hide')}'><div class=n>{i+1}</div><div><b>{a}</b><span>{b}</span></div></div>" for i,(a,b) in enumerate(r['L']))
    fr.append((f'c{k}',page('bg_grid.png',f"<div class=lt>{r['lt']}</div><div class=list>{items}</div>")))
  fr.append(('d',page('bg_mint.png',chat(r['good'],r['who'],2,top=560)+f"<div class=tag><div class=t1>{r['t1']}</div><div class=t2>{r['t2']}</div></div>")))
  for name,h in fr: open(f"{d}/{name}.html",'w').write(h)
  plan[r['slug']]=[f for f,_ in fr]
json.dump(plan,open(f'{W}/plan.json','w')) if not ONLY else None
print(plan)
