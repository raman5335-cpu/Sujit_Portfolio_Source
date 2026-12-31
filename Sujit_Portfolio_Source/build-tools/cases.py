# Short, simple case studies for the two panels. Replaces the long case-body content.
def steps(items):
    return ''.join(f'<li class="rv"><details><summary>{a}</summary><p>{b}</p></details></li>' for a,b in items)
def case(k):
    c=CASES[k]
    nums=''.join(f'<div><b>{n}</b><span>{l}</span></div>' for n,l in c['nums'])
    facts=''.join(f'<div><i>{a}</i><span>{b}</span></div>' for a,b in c['facts'])
    who=''.join(f'<div><b>{a}</b><p>{b}</p></div>' for a,b in c['who'])
    shots=''.join(f'<figure><img src="assets/{s}.webp" alt="{alt}" loading="lazy" decoding="async"><figcaption>{alt}</figcaption></figure>' for s,alt in c['shots'])
    link=f'<a class="c2-link" href="{c["link"][0]}" target="_blank" rel="noopener">{c["link"][1]} ↗</a>' if c.get('link') else ''
    return f'''<main class="c2">
<header class="c2-hero" data-brief="Overview" id="br-ov-{k}"><div class="c2-w">
  <p class="c2-kick rv">Case study · {c["kick"]}</p>
  <h1 class="rv">{c["title"]}</h1>
  <p class="c2-lead rv">{c["lead"]}</p>
  <div class="c2-facts rv">{facts}</div>
  <div class="c2-nums rv">{nums}</div>
</div></header>
<section class="c2-sec" data-brief="Problem" id="br-pr-{k}"><div class="c2-w">
  <h2 class="rv"><span>01</span>The problem</h2>
  <p class="c2-p rv">{c["problem"]}</p>
  <figure class="c2-fig rv"><img src="assets/{c["pimg"][0]}.webp" alt="{c["pimg"][1]}" loading="lazy" decoding="async"><figcaption>{c["pimg"][1]}</figcaption></figure>
</div></section>
<section class="c2-sec alt" data-brief="Audience" id="br-aud-{k}"><div class="c2-w">
  <h2 class="rv"><span>02</span>Who it's for</h2>
  <div class="c2-who rv">{who}</div>
</div></section>
<section class="c2-sec c2-sk"><div class="c2-w"><div data-sk-slot="{k}" data-final="assets/{c["skimg"]}.webp" data-n1="03" data-n2="04"></div></div></section>
<section class="c2-sec" data-brief="What I did" id="br-do-{k}"><div class="c2-w">
  <h2 class="rv"><span>05</span>What I did <small>tap a step for why</small></h2>
  <ol class="c2-steps">{steps(c["steps"])}</ol>
</div></section>
<section class="c2-sec alt" data-brief="Screens" id="br-sc-{k}"><div class="c2-w">
  <h2 class="rv"><span>06</span>Key screens</h2>
  <div class="c2-shots rv">{shots}</div>
  <p class="c2-swipe">Swipe to see more →</p>
</div></section>
<section class="c2-sec" data-brief="Result" id="br-re-{k}"><div class="c2-w">
  <h2 class="rv"><span>07</span>Result</h2>
  <p class="c2-res rv">{c["result"]}</p>
  <p class="c2-next rv"><b>Next time:</b> {c["nexttime"]}</p>
  <div class="c2-cta rv">{link}<button class="btn" data-case="{c["other"][0]}">{c["other"][1]}</button></div>
</div></section>
</main>'''

CASES={
'vidhan-bhavan':dict(
 kick='Government · 2023', skimg='mls-landing', title='Vidhan Bhavan portal',
 lead='Maharashtra Legislature’s website, redesigned so citizens find things fast and staff can update it themselves.',
 facts=[('Role','Lead UI/UX Designer'),('Team','2 designers + HOD'),('Status','MVP, launching soon'),('Tools','Figma, Illustrator')],
 nums=[('40+ → 6','menu links grouped into 6 sections'),('19','admin modules, no developer needed'),('6,000+','debate records made searchable')],
 problem='The old site was built in the early 2000s. Marathi only, no search, and 40+ links in the menu. Every small update needed a developer.',
 pimg=('mls-before-after','Old site vs redesign'),
 who=[('Citizens & journalists','Find an MLA, a session date or a debate in a few taps.'),('Government staff','Add members, news and dates without calling a developer.')],
 steps=[('Listed every page and spoke to staff.','Interviews showed staff were the real bottleneck: every edit went to a developer. So an easy admin became the core of the project.'),
        ('Grouped 40+ links into 6 clear sections.','Members, Houses, Debates, Session Calendar, Vidhan Mandal and Library — each section has one job.'),
        ('Made it feel official and easy.','Tricolour palette, government logo, big search and simple member cards with party and seat charts.'),
        ('Built an admin panel with 19 modules.','One sidebar, the same add/view pattern everywhere, and roles shown as a simple tick-box grid.'),
        ('Designed a separate mobile app.','Bottom navigation, thumb-sized buttons and OTP sign-in, made for phones from the start.')],
 shots=[('mls-landing','Homepage'),('mls-houses','Members & houses'),('mls-admin-add','Admin: add member'),('mls-mobile','Mobile sign-in')],
 result='A bilingual portal with a clear 6-section menu, searchable debates and a self-serve admin — now in MVP testing with the secretariat.',
 nexttime='test with real Marathi-speaking citizens and run a full accessibility audit.',
 other=('comfort-fincap','Next: Comfort Fincap →')),
'comfort-fincap':dict(
 kick='Fintech · 2023–24', skimg='cf-overview', title='Comfort Fincap',
 lead='An NBFC website rebuilt to earn trust and explain each loan clearly.',
 facts=[('Role','UI/UX Designer'),('Team','1 designer + HOD'),('Status','Live'),('Tools','Figma, Miro, Illustrator')],
 nums=[('3 → 10+','pages, one per loan product'),('5','loan products made easy to compare'),('5×','more leads after launch')],
 problem='Everything was squeezed into 3 cramped pages. Loan types looked the same, and nothing told a first-time visitor that this lender could be trusted.',
 pimg=('cf-oldnew','Old UI vs new UI'),
 who=[('Borrowers','MSMEs and individuals: “Which loan fits me, and how do I apply?”'),('Investors','“Is this company solid and transparent?”')],
 steps=[('Researched borrowers, investors and rival lenders.','About half the friction came from hidden loan types, a third from inconsistent branding, the rest from no clear hierarchy.'),
        ('Gave every loan its own page.','Same simple template each time: what it is, who it’s for, how it works, how to apply.'),
        ('Put trust up front.','Track record, a clear process and the Comfort Group name appear early, before any form.'),
        ('One green-black design system.','The same type, colours and parts across home, product pages and lead forms — easy for developers too.')],
 shots=[('cf-overview','Homepage'),('cf-screens','UI design screens'),('cf-research','Research to solution')],
 result='Live at comfortfincap.com: 10+ clear pages, one look across every flow, and about 5× more leads.',
 nexttime='A/B test the loan comparison and test with first-time borrowers.',
 link=('https://www.comfortfincap.com/','View live site'),
 other=('vidhan-bhavan','← Vidhan Bhavan')),
}
