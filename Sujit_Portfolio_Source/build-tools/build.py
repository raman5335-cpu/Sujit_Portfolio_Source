# Builds index.html (home, selected work) and work.html (all work) from base.html.
import re, html
P='/home/claude/p11/site/'
base=open(P+'base.html').read()
L=base.split('\n')
head=base[:base.index('</head>')+7]
tail_i=base.index('<section class="panel" id="case-vidhan-bhavan"')
tail=base[base.rindex('</main>',0,tail_i)+len('</main>'):]
main=base[base.index('<main id="top">'):base.rindex('</main>',0,tail_i)]
import sys; sys.path.insert(0,'/home/claude/p11/tools'); from cases import case
for _k in ('vidhan-bhavan','comfort-fincap'):
    _a=tail.index(f'<section class="panel" id="case-{_k}"'); _b=tail.index('<div class="case-body">',_a)+len('<div class="case-body">')
    _end=min([x for x in (tail.find('<section class="panel"',_b),tail.find('<section class="gallery"',_b),tail.find('<div class="viewer"',_b)) if x>0])
    _c=tail.rindex('</div>\n</section>',_b,_end)
    tail=tail[:_b]+case(_k)+'\n'+tail[_c:]
def block(pat):
    m=re.search(pat,main,re.S); return m.group(0)
vb=block(r'<article class="card up" data-case="vidhan-bhavan".*?</article>')
cf=block(r'<article class="card up" data-case="comfort-fincap".*?</article>')
siv=block(r'<article class="card up" data-gallery="sivoura".*?</article>')
uji=block(r'<article class="card up" data-gallery="ujiyara".*?</article>')
exp=block(r'<section class="sec" id="experience">.*?</section>')
pri=block(r'<section class="sec" id="principles">.*?</section>')
abt=block(r'<section class="sec" id="about">.*?</section>')
con=block(r'<section class="contact" id="contact">.*?</section>')
intro=block(r'<section class="intro">.*?</section>')
e=html.escape
def web(slug,brand,role,sub,tag='Before → After',url='',phone=True,cat='',extra=''):
    ph=f'<div class="ph"><img src="assets/web/{slug}-m.webp" alt="{e(brand)} on a phone" loading="lazy" width="390" height="800"></div>' if phone else ''
    cls='stage s-web' + ('' if phone else ' nophone')
    return f'''<article class="card up" data-site="{slug}" data-title="{e(brand)}" data-sub="{e(role)} · {e(sub)}" data-url="{e(url or slug+'.demo')}"{' data-nomobile' if not phone else ''} data-cat="{cat}" role="button" tabindex="0" aria-label="Open the {e(brand)} story"{extra}>
      <div class="card-top"><p class="brand"><i class="dot"></i>{e(brand)}</p><p class="role"><b>{e(role)}</b><span>{e(sub)}</span></p></div>
      <div class="{cls}"><div class="win"><div class="win-bar"><i></i><i></i><i></i></div><img src="assets/web/{slug}-d.webp" alt="{e(brand)} website on desktop" loading="lazy" width="1120" height="700"></div>{ph}</div>
      <span class="tag">{tag}</span>
    </article>'''
def withcat(card,cat): return card.replace('<article class="card up"',f'<article class="card up" data-cat="{cat}"',1)
ci=f'''<a class="card up" data-cat="live" href="https://www.comfortintech.com/" target="_blank" rel="noopener" aria-label="Visit comfortintech.com, opens in a new tab">
      <div class="card-top"><p class="brand"><i class="dot"></i>Comfort Intech</p><p class="role"><b>Web Designer</b><span>Comfort Group — Live</span></p></div>
      <div class="stage s-web nophone"><div class="win"><div class="win-bar"><i></i><i></i><i></i></div><img src="assets/web/ci-d.webp" alt="comfortintech.com homepage" loading="lazy" width="1120" height="700"></div></div>
      <span class="tag">UI/UX · Live site ↗</span>
    </a>'''
C={
 'vb':withcat(vb,'case'), 'cf':withcat(cf,'case'),
 'thyne':web('thyne','House of THYNE','Website redesign','Jewellery — 2026','AI UX',url='houseofthyne.com',cat='case store'),
 'maru':web('maru','Maru Botanics','Shopify store','Wellness — Live','AI UX',url='marubotanics.com',phone=False,cat='live store'),
 'sim':web('sim','SIM Institute','Landing page + payments','Education — Live','UI/UX · Live',url='siminstitute.in',cat='uiux'),
 'artarrow':web('artarrow','Art & Arrow','D2C store','Kids craft — 2026','AI UX',url='artandarrow.demo',cat='ai'),
 'scet':web('scet','SCET Admission Desk','Admission desk','Education — 2026','AI UX',url='scet.demo',cat='ai'),
 'mrtrade':web('mrtrade','Mr Trade & Stocks','Course website','Education — 2026','AI UX',url='mrtradeandstocks.com',cat='ai'),
 'natures':web('natures','Nature’s Best','Farm brand website','Food — 2026','AI UX',url='naturesbestof.com',cat='ai'),
 'aanarch':web('aanarch','Aanarch Media','Brand + website','Agency — 2026','AI UX',url='aanarchmedia.com',cat='brand'),
 'ci':ci,
 'ridly':web('ridly','Ridly','Shopify store · live','Lamps & gifts — 2026','AI UX',url='ridly.in',cat='store live'),
 'slainte':web('slainte','Slàinte Vie','Fashion store','Menswear','AI UX',cat='store concept'),
 'mmint':web('mmint','M M Vishwakarma','Website, 3rd version','Interiors — 2026','AI UX',url='vishwakarma.demo',cat='concept'),
 'interiors':web('interiors','Vishwakarma Interiors','Website','Interiors','AI UX',cat='concept'),
 'yashraj':web('yashraj','Yashraj Enterprises','B2B website','Lab interiors','AI UX',cat='concept'),
 'benova':web('benova','Benova Life Sciences','D2C store','Nutrition','AI UX',cat='store concept'),
 'skyshark':web('skyshark','Sky Shark Aero','Website + bookings','Adventure','AI UX',cat='concept'),
 'shivjan':web('shivjan','Shivjan Seva','NGO website','Non-profit','AI UX',cat='concept'),
 'taskpilot':web('taskpilot','TaskPilot AI','SaaS product','AI tool','AI UX',cat='concept'),
 'iraya':web('iraya','Iraya Althea','Luxury ethnic-wear store','Sarees & lehengas — 2026','AI UX · New',url='irayaalthea.demo',cat='store ai'),
 'puja':web('puja','Puja.com','Online puja booking','Spiritual services — 2026','AI UX',url='puja.com',cat='ai'),
 'optf':web('optf','Options Factory','Free class funnel · 3 pages','Mr Trade & Stocks — 2026','AI UX',url='mrtradeandstocks.com',cat='ai'),
 'greeks':web('greeks','Greeks & Geeks Live','Live class sign-up','Mr Trade & Stocks — 2026','AI UX',url='greeks.demo',cat='ai'),
 'aijobs':web('aijobs','Aanarch AI Jobs','Careers portal','Remote AI work — 2026','AI UX',url='aanarchmedia.com/careers',cat='ai'),
 'exim':web('exim','EXIM Academy','Growth proposal site','Import–export — 2026','AI UX',url='exim.demo',cat='ai'),
 'siv':withcat(siv,'brand'),'uji':withcat(uji,'brand'),
}
nav_home='''<header class="nav">
  <div class="nav-in">
    <a class="name" href="index.html"><em>Sujit Vishwakarma</em><span>— Product Designer</span></a>
    <nav class="links" aria-label="Main">{links}</nav>
    <button class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="sheet"><span></span><span></span></button>
  </div>
</header>
<div class="sheet" id="sheet">
  <nav aria-label="Menu">{links}</nav>
  <p class="small">vsujit052@gmail.com · Mumbai, India</p>
</div>
'''
head=head.replace('family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&display=swap','family=Caveat:wght@500;600&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&display=swap')
if 'js/sketch.js' not in tail: tail=tail.replace('<script src="js/extra.js"></script>','<script src="js/sketch.js"></script>\n<script src="js/extra.js"></script>')
home_links='<a href="#uiux" data-go>UI/UX</a><a href="#aiux" data-go>AI UX</a><a href="work.html">All work</a><a href="#about" data-go>About</a><a href="#contact" data-go>Contact</a>'
work_links='<a href="index.html">Home</a><a href="#uiux" data-go>UI/UX</a><a href="#aiux" data-go>AI UX</a><a href="#brand" data-go>Brand</a><a href="#contact" data-go>Contact</a>'
UI=['vb','cf','ci','sim']
AI=['iraya','ridly','mmint','thyne','aijobs','puja','maru','aanarch','artarrow','natures','scet','mrtrade','optf','greeks','exim','slainte','interiors','yashraj','benova','skyshark','shivjan','taskpilot']
BR=['siv','uji']
AI_HOME=AI[1:7]
n_all=len(UI)+len(AI)+len(BR)
intro_new=f"""<section class="intro">
  <div class="mono up" aria-hidden="true">SV</div>
  <p class="status up"><i></i>UI/UX Product Designer · AI UX Designer</p>
  <h1 class="headline" aria-label="I design products people trust, by hand and with AI.">
    <span class="w">I</span> <span class="w d">design</span> <span class="w">products</span> <span class="w d">people</span><br class="br">
    <span class="w d">trust,</span> <span class="w">by</span> <span class="w d">hand</span> <span class="w">and</span> <span class="w d">with</span> <span class="w">AI.</span>
  </h1>
  <p class="lede up">Five years of research-led UI/UX for government, fintech and education.<br class="br"> Now I also lead the UX on websites built with AI: faster, without losing the craft.</p>
</section>"""
def track(num,id_,title,lede,skills,keys,cls='',more=''):
    sk=''.join(f'<li>{x}</li>' for x in skills)
    return f"""<section class="track grid-wrap{cls}" id="{id_}">
  <header class="t-head up">
    <p class="t-num">{num}</p>
    <h2>{title}</h2>
    <p class="t-lede">{lede}</p>
    <ul class="t-skills">{sk}</ul>
  </header>
  <div class="cards{' two' if len(keys)%2==0 and len(keys)<=4 else ''}">
    {chr(10).join('    '+C[k] for k in keys)}
  </div>{more}
</section>"""
disc=f"""<section class="disc grid-wrap" id="work" aria-label="Two ways I design">
  <a class="d-card up" href="#uiux" data-go>
    <span class="d-num">01</span>
    <h3>UI/UX Product Design</h3>
    <p>Research, structure and systems for products people rely on.</p>
    <ul><li>User research &amp; IA</li><li>Design systems</li><li>Figma prototypes &amp; handoff</li></ul>
    <span class="d-meta">{len(UI)} projects · Government, fintech, education</span>
  </a>
  <a class="d-card ai up" href="#aiux" data-go>
    <span class="d-num">02</span>
    <h3>AI UX Design</h3>
    <p>AI builds fast. I own the UX: who it’s for, the flow and the final polish.</p>
    <ul><li>UX strategy &amp; flows</li><li>AI build tools</li><li>Hand-refined, phone-first UI</li></ul>
    <span class="d-meta">{len(AI)} websites · Stores, brands, services</span>
  </a>
</section>"""
feat=f"""<section class="feat-wrap grid-wrap" id="featured" aria-label="Featured work">
  <header class="f-head up"><p class="t-num">Featured</p><h2>Two projects that show how I work.</h2><p class="t-lede">One designed by hand from research. One built with AI, where I led every UX decision.</p></header>
  <div class="feats">
    <article class="feat up" data-case="vidhan-bhavan" role="button" tabindex="0" aria-label="Open the Vidhan Bhavan case study">
      <div class="f-top"><p class="f-kind">UI/UX Product Design</p><h3>Vidhan Bhavan portal</h3><p class="f-sub">Maharashtra Legislature · 40+ links into 6 sections, a 19-module admin and a mobile app.</p></div>
      <div class="f-img"><img src="assets/mls-landing.webp" alt="Vidhan Bhavan portal homepage" width="1200" height="750" decoding="async"></div>
      <span class="f-go">Read the case study <b aria-hidden="true">→</b></span>
    </article>
    <article class="feat dk up" data-site="iraya" data-title="Iraya Althea" data-sub="Luxury ethnic-wear store · AI UX" data-url="irayaalthea.demo" data-cat="store ai" role="button" tabindex="0" aria-label="Open the Iraya Althea story">
      <div class="f-top"><p class="f-kind">AI UX Design · New</p><h3>Iraya Althea</h3><p class="f-sub">A sari boutique on a phone · every piece filmed before it ships.</p></div>
      <div class="f-img f-duo"><img src="assets/web/iraya-d.webp" alt="Iraya Althea store on desktop" width="1120" height="700" decoding="async"><img class="f-ph" src="assets/web/iraya-m.webp" alt="Iraya Althea store on a phone" width="390" height="800" decoding="async"></div>
      <span class="f-go">See how it was built <b aria-hidden="true">→</b></span>
    </article>
  </div>
</section>"""
home_main=f"""<canvas class="dots" id="dots" aria-hidden="true"></canvas>
{nav_home.format(links=home_links)}
<main id="top">
{intro_new}
<div class="band white">{feat}</div>
<div class="band dark" data-dark>{disc}</div>
<div class="band light">{track('01','uiux','UI/UX Product Design','Hands-on product design: interviews, information architecture, design systems and developer handoff.',['Research','IA','Design systems','Figma'],UI)}
</div>
<div class="band dark" data-dark>{track('02','aiux','AI UX Design','I set the audience, the flow and the look; AI tools build it; I refine every screen by hand. Tap any site for the before, the after and why.',['UX strategy','Prompt-led build','Phone-first polish'],AI_HOME,' ai',f'<div class="center up more"><a class="pill dark" href="work.html#aiux">See all {len(AI)} AI UX websites <span aria-hidden="true">→</span></a><a class="pill ghost" href="Sujit_Vish_ProductDesigner.pdf" target="_blank" rel="noopener">Résumé ↗</a></div>')}</div>

<div class="band white">{exp}</div>

<div class="band dark" data-dark>{pri}</div>

<div class="band light">{abt}</div>

{con}
</main>"""
work_main=f"""<canvas class="dots" id="dots" aria-hidden="true"></canvas>
{nav_home.format(links=work_links)}
<main id="top">
<section class="intro intro-sm">
  <p class="status up"><i></i>{n_all} projects · 2021 – 2026</p>
  <h1 class="headline" aria-label="All work."><span class="w">All</span> <span class="w d">work.</span></h1>
  <p class="lede up">Two disciplines, one designer: hands-on UI/UX product design,<br class="br"> and AI-built websites where I lead the UX.</p>
  <nav class="jumps up" aria-label="Jump to"><a href="#uiux" data-go>UI/UX <b>{len(UI)}</b></a><a href="#aiux" data-go>AI UX <b>{len(AI)}</b></a><a href="#brand" data-go>Brand <b>{len(BR)}</b></a></nav>
</section>
<div class="band light">{track('01','uiux','UI/UX Product Design','Hands-on product design: interviews, information architecture, design systems and developer handoff.',['Research','IA','Design systems','Figma'],UI)}</div>
<div class="band dark" data-dark>{track('02','aiux','AI UX Design','I set the audience, the flow and the look; AI tools build it; I refine every screen by hand.',['UX strategy','Prompt-led build','Phone-first polish'],AI,' ai')}</div>
<div class="band white">{track('03','brand','Brand identity','Logos, colour and type systems, packed into brand books.',['Identity','Brand books'],BR)}</div>
{con}
</main>"""
home_main=home_main.replace(' loading="lazy"',' decoding="async"'); work_main=work_main.replace(' loading="lazy"',' decoding="async"')
for name,m in [('index.html',home_main),('work.html',work_main)]:
    h=head
    if name=='work.html':
        h=h.replace('<title>Sujit Vishwakarma Design</title>','<title>All Work · Sujit Vishwakarma</title>')
    open(P+name,'w').write(h+'\n<body>\n\n'+m+'\n'+tail)
print('ok', n_all)
