/* Sujit Vishwakarma — iPad-style UX sketches + the live "brief" section bar.
   A sketch is a rough wireframe drawn with jittered pencil strokes on paper,
   with numbered notes that explain why each area of the layout exists. */
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- the sketches: phone units are 100 wide x 190 tall, desktop 160 x 100 ----------
     els:  ['nav'] header · ['strip',y,label] full-width band · ['img',x,y,w,h] photo
           ['h',x,y,w,lines] headline · ['t',x,y,w,lines] text · ['btn',x,y,w,label,'f'|'o']
           ['card',x,y,w,h] · ['chip',x,y,w,label] · ['circ',x,y,r] · ['hand',x,y,text] · ['chart',x,y,w,h]
     notes: [x, y, label, why] — label is handwritten on the sketch, why is the short reason */
  const S = {
    thyne: { kind: 'phone', els: [['strip', 0, 'free gift wrap'], ['nav', 5], ['strip', 13, 'AI stylist · 3D'], ['img', 0, 18, 100, 108], ['t', 6, 132, 30, 1], ['h', 6, 138, 62, 2], ['t', 6, 156, 82, 2], ['btn', 6, 168, 40, 'Shop gifts', 'f']],
      notes: [[92, 2, 'gift wrap, up top', 'Most THYNE buyers are gifting, so the free gift wrap promise is the very first line they read.'], [92, 15, 'AI stylist', 'A stylist and 3D view help the unsure buyer choose without leaving the page.'], [78, 64, 'jewellery on a face', 'Jewellery sells on the body, not on white backgrounds, so the photo fills the screen.'], [62, 146, 'gift-first line + 1 CTA', 'One promise and one button keep the first screen calm and clear.']] },
    ridly: { kind: 'phone', els: [['strip', 0, 'not mass made'], ['nav', 5], ['img', 0, 13, 100, 86], ['h', 6, 106, 70, 2], ['t', 6, 122, 84, 2], ['btn', 6, 134, 34, 'Shop lamps', 'f'], ['card', 6, 150, 27, 34], ['card', 37, 150, 27, 34], ['card', 68, 150, 27, 34]],
      notes: [[92, 2, 'small-batch line', 'Says “not mass made” first, so the price feels fair before anyone sees it.'], [70, 50, 'lamp glowing', 'A lit lamp sells the mood of the room, which is what people really buy.'], [40, 138, 'one orange button', 'Matte orange is kept only for buying, so the next step is never in doubt.'], [96, 166, 'small tiles, 6 in view', 'Smaller product tiles let shoppers see at least six items while they scroll.']] },
    maru: { kind: 'phone', els: [['nav', 0], ['img', 0, 10, 100, 50], ['h', 12, 64, 76, 2], ['t', 18, 78, 64, 1], ['circ', 12, 92, 5], ['circ', 28, 92, 5], ['circ', 44, 92, 5], ['circ', 60, 92, 5], ['circ', 76, 92, 5], ['circ', 92, 92, 5], ['strip', 102, 'natural · lab tested'], ['card', 6, 110, 42, 40], ['card', 52, 110, 42, 40], ['btn', 22, 158, 56, 'Bulk & white label', 'o']],
      notes: [[80, 34, 'calm herbal hero', 'Soft, natural colours tell people this is skincare from plants before they read anything.'], [96, 92, 'shop by ingredient', 'Many buyers search by ingredient (neem, rose), so ingredients are the first menu.'], [96, 104, 'trust strip', '“Natural · lab tested” answers the safety question right where doubt starts.'], [78, 162, 'business door', 'Bulk and white-label buyers get their own door, so retail stays simple.']] },
    aanarch: { kind: 'phone', els: [['nav', 0], ['chip', 6, 15, 52, '₹2.5Cr+ earned'], ['h', 6, 27, 86, 4], ['t', 6, 58, 86, 3], ['btn', 6, 76, 50, 'Book ₹99 call', 'f'], ['btn', 6, 88, 44, 'See portfolio', 'o'], ['card', 6, 102, 42, 26], ['card', 52, 102, 42, 26], ['card', 6, 132, 42, 26], ['card', 52, 132, 42, 26]],
      notes: [[60, 18, 'proof first', 'Money earned for clients is shown before the pitch, so trust comes before the ask.'], [58, 80, 'one ₹99 call', 'A tiny, clear price removes the fear of a big agency contract.'], [96, 116, 'results as numbers', 'Four big numbers are faster to believe than four paragraphs.']] },
    artarrow: { kind: 'phone', els: [['strip', 0, 'preview'], ['nav', 5, 'center'], ['img', 9, 18, 82, 70], ['chip', 33, 93, 34, 'new: 24 designs'], ['h', 10, 102, 80, 1], ['t', 12, 110, 76, 2], ['btn', 6, 122, 42, 'Shop all', 'f'], ['btn', 52, 122, 42, 'Watch video', 'o'], ['strip', 136, 'free delivery ₹799+'], ['card', 6, 146, 27, 30], ['card', 37, 146, 27, 30], ['card', 68, 146, 27, 30]],
      notes: [[64, 9, 'logo in the centre', 'A playful kids’ brand needs to be remembered, so the logo sits centre stage.'], [90, 52, 'real photo, sticker frame', 'Parents want to see exactly what arrives, so the photo is never cropped.'], [50, 127, 'two clear doors', 'Shop now, or watch the video first: both kinds of parent have a path.'], [96, 160, '3 categories', 'Animals, Cartoon, Festival: the way parents already think about gifts.']] },
    natures: { kind: 'phone', els: [['nav', 0], ['circ', 22, 30, 9], ['circ', 82, 46, 8], ['circ', 20, 62, 8], ['oval', 52, 46, 18, 28], ['h', 8, 86, 84, 3], ['hand', 50, 110, 'slow-grown'], ['t', 8, 116, 84, 3], ['btn', 25, 134, 50, 'Order on WhatsApp', 'f'], ['card', 6, 150, 88, 30]],
      notes: [[70, 40, 'egg, floating', 'A sliced desi egg with a golden yolk says “fresh” faster than any sentence.'], [94, 94, 'cheeky headline', 'A funny line is easy to remember and makes the slow-grown promise stick.'], [76, 138, 'one action: WhatsApp', 'Customers already order by WhatsApp, so the site keeps that habit.'], [96, 166, '7 promises, 1 picture', 'A wheel of promises is read in a glance, no long farm story needed.']] },
    slainte: { kind: 'phone', els: [['strip', 0, 'offer code · timer'], ['nav', 8], ['img', 0, 16, 100, 100], ['t', 6, 120, 40, 1], ['h', 6, 126, 80, 1], ['t', 6, 134, 40, 1], ['btn', 6, 140, 42, 'Shop this look', 'f'], ['btn', 52, 140, 42, 'Shop all', 'o'], ['strip', 154, 'COD · free delivery']],
      notes: [[92, 4, 'offer with timer', 'A code that ends soon gives the first-time visitor a reason to act today.'], [80, 60, 'big model photo', 'Menswear sells on fit, so the model shot takes the full width.'], [62, 136, 'price next to the look', 'Price and discount sit right under the product, no hunting.'], [94, 156, 'COD trust', 'Cash on delivery calms the main fear of buying clothes online in India.']] },
    mmint: { kind: 'phone', els: [['img', 0, 0, 100, 120], ['nav', 0], ['h', 6, 40, 70, 3], ['hand', 30, 72, 'since 45+ years'], ['t', 6, 78, 84, 3], ['btn', 6, 96, 44, 'Get free quote', 'f'], ['btn', 6, 108, 60, 'Design my room with AI', 'o'], ['card', 6, 126, 88, 16], ['card', 6, 146, 88, 16], ['card', 6, 166, 88, 16]],
      notes: [[80, 30, 'real room, full screen', 'A finished room sells the feeling of home before any words.'], [70, 100, 'quote first, AI second', 'The free quote is the main path; the AI room tool is a gentle first step.'], [96, 150, '45+ yrs · 500+ · 80%', 'Real numbers from 45 years of work build trust right after the first screen.']] },
    interiors: { kind: 'phone', els: [['nav', 0], ['img', 16, 14, 68, 70], ['h', 10, 90, 80, 2], ['t', 10, 104, 80, 2], ['btn', 8, 116, 40, 'See our work', 'f'], ['btn', 52, 116, 40, 'Free site visit', 'o'], ['chip', 8, 130, 36, 'workshop'], ['chip', 48, 130, 40, 'fitted finishes']],
      notes: [[84, 40, 'arch window', 'The arch frames a real room like a doorway: “step into your new home”.'], [92, 94, 'plain promise', 'One clear line about Indian homes, written for families, not designers.'], [94, 120, 'work + free visit', 'Two easy next steps: look at real work, or book a free site visit.']] },
    yashraj: { kind: 'phone', els: [['nav', 0], ['img', 0, 10, 100, 60], ['t', 6, 74, 60, 1], ['h', 6, 88, 72, 2], ['t', 6, 104, 82, 2], ['btn', 6, 118, 40, 'Get a quote', 'f'], ['card', 6, 132, 42, 30], ['card', 52, 132, 42, 30]],
      notes: [[80, 40, 'real lab photos', 'Labs buy on proof of past work, so real installations come first.'], [80, 94, 'B2B promise', '“Built right, handed over” speaks to what a lab manager fears most: delays.'], [96, 146, 'lab types', 'Visitors find their own kind of lab in one tap.']] },
    benova: { kind: 'phone', els: [['strip', 0, '20% off first order'], ['nav', 5], ['chip', 6, 18, 30, 'new launch'], ['h', 6, 28, 80, 3], ['t', 6, 48, 80, 2], ['btn', 6, 60, 40, 'Shop the range', 'f'], ['btn', 6, 72, 50, '30-sec quiz', 'o'], ['t', 6, 84, 80, 1], ['img', 0, 92, 100, 62]],
      notes: [[92, 2, 'launch offer', 'A first-order discount lowers the risk of trying a new brand.'], [86, 36, 'benefit headline', '“Beauty and energy” is the outcome women want, not a list of ingredients.'], [76, 76, 'quiz for the unsure', 'A 30-second quiz helps people who don’t know which product fits them.'], [90, 124, 'products in daylight', 'Bright, natural product photos feel healthy and honest.']] },
    skyshark: { kind: 'phone', els: [['strip', 0, '1 website · 2 WhatsApp · 3 CRM'], ['nav', 8], ['img', 0, 17, 100, 112], ['chip', 6, 24, 70, 'flying today'], ['t', 6, 38, 60, 1], ['h', 6, 46, 70, 2], ['t', 6, 64, 86, 4], ['btn', 6, 102, 50, 'Fly today', 'f']],
      notes: [[94, 4, 'demo of 3 tools', 'Tabs show the school the whole system: website, WhatsApp bot and CRM.'], [84, 28, 'live flying status', 'Weather decides flying, so “flying today” answers the first question.'], [80, 52, 'place-led headline', 'Bir Billing is the reason people travel, so the place leads the story.'], [62, 106, 'book in one tap', 'One booking button, always visible over the mountain photo.']] },
    shivjan: { kind: 'phone', els: [['strip', 0, 'phone · email'], ['nav', 8], ['circ', 50, 46, 26], ['chip', 6, 78, 48, 'approved by govt'], ['chip', 6, 87, 28, '80G'], ['chip', 38, 87, 28, 'CSR'], ['h', 6, 98, 80, 1], ['t', 6, 106, 80, 1], ['t', 6, 114, 86, 3]],
      notes: [[84, 40, 'seal of trust', 'The foundation’s seal is the face of the page: donors trust a known emblem.'], [74, 88, '80G · CSR badges', 'Tax benefit and CSR status answer the donor’s first practical question.'], [92, 100, 'bilingual headline', 'Hindi first, English below: it feels local and still reads for everyone.']] },
    taskpilot: { kind: 'phone', els: [['nav', 0], ['chip', 6, 12, 52, 'AI auto-work'], ['h', 6, 22, 80, 2], ['t', 6, 38, 86, 3], ['btn', 6, 54, 42, 'Try it free', 'f'], ['btn', 52, 54, 42, 'See pricing', 'o'], ['card', 6, 68, 88, 60], ['t', 12, 76, 70, 3], ['t', 12, 100, 60, 3]],
      notes: [[88, 28, 'outcome headline', '“Repeat work, done in seconds” sells time saved, not features.'], [52, 58, 'free trial first', 'Small teams try before they pay, so the free trial leads.'], [96, 96, 'live demo card', 'A real WhatsApp request turning into a lead card shows the product working.']] },
    scet: { kind: 'phone', els: [['nav', 0], ['card', 6, 12, 88, 40], ['h', 12, 22, 72, 2], ['t', 12, 38, 70, 2], ['card', 6, 56, 42, 22], ['card', 52, 56, 42, 22], ['card', 6, 82, 42, 22], ['card', 52, 82, 42, 22], ['card', 6, 108, 88, 42], ['strip', 178, 'admission · courses · dashboard']],
      notes: [[88, 30, 'course in one card', 'The whole offer (what, who, when) is readable in the first card.'], [96, 68, 'facts as tiles', 'Start date, seats and fee are the four things students compare first.'], [94, 128, 'pick your branch', 'Students choose their engineering branch, so the course feels made for them.'], [86, 182, 'app-like tab bar', 'A bottom bar makes the admission desk feel like an app students know.']] },
    mrtrade: { kind: 'phone', els: [['nav', 0], ['t', 6, 13, 40, 1], ['chart', 6, 20, 88, 48], ['card', 6, 74, 20, 14], ['card', 29, 74, 20, 14], ['card', 52, 74, 20, 14], ['card', 75, 74, 20, 14], ['h', 6, 96, 86, 3], ['t', 6, 122, 86, 3], ['btn', 6, 140, 40, 'Enroll now', 'f']],
      notes: [[94, 40, 'live market chart', 'A moving chart shows this is about real markets from the first second.'], [96, 80, 'greeks, tap to explore', 'Delta, gamma, theta: curious visitors learn by tapping, not reading.'], [92, 104, 'bold promise', '“Build your trading system” is the outcome students want.'], [56, 144, 'one enroll button', 'One clear action, repeated in the header, so it is always in reach.']] },
    sim: { kind: 'phone', els: [['nav', 0], ['img', 0, 9, 100, 86], ['chip', 6, 14, 40, 'offline · Mumbai'], ['h', 6, 22, 72, 2], ['t', 6, 36, 86, 3], ['chip', 6, 52, 40, 'Sun 13 Dec'], ['chip', 50, 52, 40, '10:30 am'], ['btn', 6, 68, 62, 'Book my seat · save ₹300', 'f'], ['btn', 6, 80, 62, 'Watch the video', 'o'], ['card', 6, 98, 88, 62], ['t', 12, 106, 60, 1], ['card', 12, 114, 76, 8], ['card', 12, 126, 76, 8], ['btn', 12, 140, 76, 'Pay ₹999', 'f']],
      notes: [[84, 28, 'event in the headline', 'The masterclass name and city tell visitors in one line if it is for them.'], [96, 56, 'date · time · place', 'The three facts people need before booking sit together as chips.'], [76, 72, 'book + save ₹300', 'The saving is inside the button, so the reason to act is part of the action.'], [96, 130, 'form on the page', 'Register and pay without leaving the page: fewer steps, fewer drop-offs.']] },
    'vidhan-bhavan': { kind: 'desk', els: [['strip', 0, 'official strip'], ['dnav', 4], ['img', 0, 13, 160, 38], ['card', 40, 44, 80, 7], ['card', 8, 58, 46, 26], ['card', 57, 58, 46, 26], ['card', 106, 58, 46, 26], ['t', 8, 88, 90, 2]],
      notes: [[150, 8, '6 clear menu sections', '40+ old links were grouped into six sections, each with one job.'], [124, 47, 'big search', 'Citizens and journalists come to look something up, so search sits centre stage.'], [70, 26, 'building photo = official', 'The Vidhan Bhavan photo and tricolour strip tell people this is the real government site.'], [154, 72, 'houses at a glance', 'Vidhan Sabha, Parishad and members are one tap away, with party-wise charts.']] },
    'comfort-fincap': { kind: 'desk', els: [['dnav', 0], ['h', 8, 18, 68, 3], ['t', 8, 36, 64, 2], ['btn', 8, 46, 30, 'Apply now', 'f'], ['img', 92, 14, 60, 40], ['strip', 60, 'track record · process · Comfort Group'], ['card', 8, 72, 26, 22], ['card', 37, 72, 26, 22], ['card', 66, 72, 26, 22], ['card', 95, 72, 26, 22], ['card', 124, 72, 26, 22]],
      notes: [[44, 22, 'plain promise', 'One sentence in simple words: what Comfort Fincap does and for whom.'], [24, 50, 'apply in one tap', 'Borrowers get one clear next step from the first screen.'], [154, 62, 'trust before forms', 'Track record and the Comfort Group name appear before any form.'], [154, 86, 'one card per loan', 'Five loans, five cards: easy to tell Loan Against Securities from Property.']] }
  };
  window.SKETCHES = S;

  /* ---------- pencil strokes ---------- */
  const rng = seed => () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 100000, 7);
  function Pen(svg, seed) {
    const r = rng(seed), j = a => (r() - 0.5) * a;
    const path = (d, cls, w) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', cls || 'sk-l'); if (w) p.setAttribute('stroke-width', w); p.setAttribute('pathLength', '1'); svg.appendChild(p); return p; };
    const line = (x1, y1, x2, y2, cls, w, passes = 2) => {
      for (let k = 0; k < passes; k++) {
        const mx = (x1 + x2) / 2 + j(2.2), my = (y1 + y2) / 2 + j(2.2);
        path(`M${(x1 + j(1.6)).toFixed(1)} ${(y1 + j(1.6)).toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${(x2 + j(1.6)).toFixed(1)} ${(y2 + j(1.6)).toFixed(1)}`, cls, w);
      }
    };
    const rect = (x, y, w, h, cls, wd) => { line(x, y, x + w, y, cls, wd); line(x + w, y, x + w, y + h, cls, wd); line(x + w, y + h, x, y + h, cls, wd); line(x, y + h, x, y, cls, wd); };
    const hatch = (x, y, w, h, gap = 5) => { for (let t = -h; t < w; t += gap) { const x1 = Math.max(x, x + t), y1 = t < 0 ? y - t : y, x2 = Math.min(x + w, x + t + h), y2 = y + (x2 - x - t); line(x1, y1, x2, Math.min(y2, y + h), 'sk-h', 0.8, 1); } };
    const circ = (cx, cy, rr, cls) => { for (let k = 0; k < 2; k++) { let d = ''; const n = 14, o = r() * 6; for (let i = 0; i <= n; i++) { const a = o + i / n * Math.PI * 2.08, q = rr + j(rr * 0.12); d += (i ? 'L' : 'M') + (cx + Math.cos(a) * q).toFixed(1) + ' ' + (cy + Math.sin(a) * q).toFixed(1); } path(d, cls); } };
    const scrib = (x, y, w, cls, wd) => { let d = `M${x} ${y}`, cx = x; while (cx < x + w) { const s = 6 + r() * 7; cx = Math.min(x + w, cx + s); d += ` Q${(cx - s / 2).toFixed(1)} ${(y + j(2.2)).toFixed(1)} ${cx.toFixed(1)} ${(y + j(1)).toFixed(1)}`; } path(d, cls, wd); };
    const text = (x, y, s, size = 15, cls = 'sk-t', anchor = 'start') => { const t = document.createElementNS(NS, 'text'); t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('class', cls); t.setAttribute('font-size', size); t.setAttribute('text-anchor', anchor); t.textContent = s; svg.appendChild(t); return t; };
    return { line, rect, hatch, circ, scrib, text, path, j };
  }

  /* ---------- more sketches: new sites, and the process boards for the UI/UX case studies ----------
     board units are 160 x 90. New marks: ['stk',x,y,w,h,'line|line',c] sticky note · ['node',x,y,w,h,'label',fill]
     ['arr',x1,y1,x2,y2] arrow · ['ttl',x,y,'text'] handwritten title · ['side',x,y,w,h] sidebar */
  Object.assign(S, {
    iraya: { kind: 'phone', els: [['strip', 0, 'from ₹2,000 · filmed before it ships'], ['nav', 5], ['img', 0, 13, 100, 108], ['t', 6, 126, 30, 1], ['h', 6, 132, 70, 3], ['btn', 6, 158, 40, 'Shop sarees', 'o'], ['circ', 90, 172, 6]],
      notes: [[92, 2, 'price + video promise', 'Pieces from ₹2,000 and “we film yours before it ships” answer the two fears of buying a sari online: price, and what really arrives.'], [78, 60, 'one sari, full height', 'A sari is judged by its drape and border, so one piece fills the phone, like a boutique mannequin.'], [62, 142, 'soft serif line', 'A quiet serif headline feels like a boutique, not a sale page.'], [90, 172, 'WhatsApp, one tap', 'Buyers ask about fabric and blouse size before paying, so WhatsApp is always one tap away.']] },
    puja: { kind: 'phone', els: [['nav', 0], ['h', 6, 14, 84, 4], ['t', 6, 46, 80, 3], ['btn', 6, 60, 40, 'Book a puja', 'f'], ['btn', 50, 60, 44, 'How it works', 'o'], ['img', 20, 74, 60, 44], ['card', 6, 124, 42, 16], ['card', 52, 124, 42, 16], ['card', 6, 144, 42, 16], ['card', 52, 144, 42, 16], ['card', 6, 166, 88, 18]],
      notes: [[92, 24, '“In your name.”', 'The puja is done with your name and gotra, which is the promise people care about most, so it sits in the headline.'], [48, 64, 'book, or learn first', 'First-timers want to see how an online puja works before they pay, so they get their own button.'], [96, 140, '4 trust tiles', 'Verified pandits, video in your name, prasad delivery and safe payment answer the four doubts in one look.'], [96, 174, 'NRI corner', 'Families abroad join live, pay by card and send prasad home.']] },
    optf: { kind: 'phone', els: [['strip', 0, '1 free · 2 after · 3 program'], ['nav', 6], ['chip', 6, 18, 56, 'Free Floor Pass · 26 Dec'], ['h', 6, 30, 80, 4], ['t', 6, 60, 84, 3], ['card', 6, 74, 88, 26], ['card', 6, 106, 88, 66], ['btn', 12, 160, 76, 'Register free', 'f']],
      notes: [[94, 2, '3 pages in one preview', 'The free class page, the thank-you page and the ₹4,999 program are reviewed together, so the whole journey makes sense.'], [70, 21, 'date as a pass', 'A “Floor Pass” with the date turns a free class into an event worth showing up for.'], [96, 86, 'real reviews', 'Google reviews from real students sit before the form, so trust comes before the ask.'], [90, 164, 'short form', 'Name, WhatsApp, email and who you are. Nothing more.']] },
    greeks: { kind: 'phone', els: [['nav', 0], ['h', 6, 12, 70, 2], ['t', 6, 28, 84, 2], ['chip', 6, 38, 18, 'Free'], ['chip', 27, 38, 26, '45 min'], ['chip', 56, 38, 34, 'Google Meet'], ['card', 6, 50, 88, 88], ['chip', 12, 112, 36, 'Sat 26 Dec'], ['chip', 52, 112, 36, 'Sun 27 Dec'], ['btn', 12, 126, 76, 'Register free', 'f'], ['chart', 6, 146, 88, 34]],
      notes: [[80, 16, 'plain promise', '“Options trading, explained properly” speaks to people who were confused by tips and jargon.'], [96, 40, 'facts as chips', 'Free, 45 minutes, live on Google Meet: the three questions people ask, answered before they scroll.'], [96, 116, 'pick a day', 'Two demo slots let people choose instead of being told when to come.'], [96, 160, 'worst-case chart', 'A simple payoff chart shows the main idea: know your maximum loss before you enter.']] },
    aijobs: { kind: 'phone', els: [['nav', 0], ['chip', 6, 12, 48, 'Now hiring · remote'], ['h', 6, 22, 80, 3], ['t', 6, 44, 84, 2], ['btn', 6, 54, 40, 'View roles', 'f'], ['btn', 50, 54, 44, 'How it works', 'o'], ['card', 6, 68, 20, 14], ['card', 28, 68, 20, 14], ['card', 50, 68, 20, 14], ['card', 72, 68, 22, 14], ['card', 6, 90, 88, 8], ['chip', 6, 102, 18, 'All'], ['chip', 27, 102, 26, 'Finance'], ['chip', 56, 102, 30, 'Engineering'], ['card', 6, 114, 88, 20], ['card', 6, 138, 88, 20], ['card', 6, 162, 88, 20]],
      notes: [[92, 28, 'one clear promise', '“Train the world’s AI. Get paid in dollars.” says what the job is and why it matters, in two lines.'], [96, 74, '4 numbers', 'Open roles, pay per hour, remote, free to apply: the facts a job seeker checks first.'], [96, 94, 'search + filters', 'Hundreds of roles are only useful if people can find theirs in a few taps.'], [96, 148, 'role cards', 'Each card shows pay, field and openings, and opens the details on tap.']] },
    exim: { kind: 'desk', els: [['dnav', 0], ['t', 8, 14, 40, 1], ['h', 8, 20, 84, 3], ['t', 8, 44, 80, 3], ['card', 104, 18, 48, 8], ['card', 104, 28, 48, 8], ['card', 104, 38, 48, 8], ['card', 104, 48, 48, 8], ['chip', 8, 62, 22, 'Academy'], ['chip', 32, 62, 22, 'Store'], ['chip', 56, 62, 24, 'WhatsApp'], ['chip', 82, 62, 22, 'Content'], ['h', 8, 74, 90, 1], ['card', 8, 82, 90, 14]],
      notes: [[60, 28, 'one-business story', 'Classroom, store and shipping are shown as one connected system, which is the real idea we are selling.'], [128, 36, '5 parts, numbered', 'Academy, store, WhatsApp, content, shipping: one line each, so the owner sees the whole plan in seconds.'], [56, 64, 'tabs, not a long scroll', 'Each part opens in a tab with a sample screen, so the proposal stays short on a phone.']] },

    /* Vidhan Bhavan process */
    'vb-research': { kind: 'board', els: [['ttl', 6, 8, 'who uses the portal, and what blocks them?'],
      ['node', 62, 36, 36, 14, 'MLS portal', 1],
      ['stk', 4, 16, 34, 16, 'Citizens|“where is my MLA?”', 0], ['stk', 4, 40, 34, 16, 'Journalists|need old debates', 0], ['stk', 4, 64, 34, 16, 'Students|session dates', 0],
      ['stk', 122, 16, 34, 16, 'Staff|every edit = developer', 2], ['stk', 122, 40, 34, 16, 'Old site|40+ menu links', 2], ['stk', 122, 64, 34, 16, 'Marathi only|no search', 2],
      ['arr', 38, 24, 62, 40], ['arr', 38, 48, 62, 44], ['arr', 38, 72, 62, 48], ['arr', 122, 24, 98, 40], ['arr', 122, 48, 98, 44], ['arr', 122, 72, 98, 48],
      ['stk', 54, 66, 52, 18, 'Key insight:|staff are the bottleneck', 1]],
      notes: [[3, 15, 'people outside', 'Citizens, journalists and students only want to find something fast.'], [157, 15, 'people inside', 'Staff could not change a single line without calling a developer.'], [53, 65, 'the key insight', 'An easy admin for staff became the core of the project, not just a nicer homepage.']] },
    'vb-map': { kind: 'board', els: [['ttl', 6, 8, '40+ links → 6 clear sections'],
      ['node', 66, 14, 28, 10, 'Home', 1],
      ['node', 2, 40, 24, 10, 'Members'], ['node', 29, 40, 24, 10, 'Houses'], ['node', 56, 40, 24, 10, 'Debates'], ['node', 83, 40, 22, 10, 'Calendar'], ['node', 108, 40, 24, 10, 'Vidhan M.'], ['node', 135, 40, 23, 10, 'Library'],
      ['arr', 80, 24, 14, 40], ['arr', 80, 24, 41, 40], ['arr', 80, 24, 68, 40], ['arr', 80, 24, 94, 40], ['arr', 80, 24, 120, 40], ['arr', 80, 24, 146, 40],
      ['t', 3, 56, 22, 3], ['t', 30, 56, 22, 3], ['t', 57, 56, 22, 3], ['t', 84, 56, 20, 3], ['t', 109, 56, 22, 3], ['t', 136, 56, 21, 3],
      ['stk', 40, 72, 80, 14, 'search box on every page', 0]],
      notes: [[65, 13, 'one home', 'Everything starts from one calm homepage with a big search.'], [55, 39, 'one job per section', 'Each of the 6 sections answers one kind of question, so nobody has to guess.'], [39, 71, 'search everywhere', '6,000+ debate records are only useful if they can be searched from any page.']] },
    'vb-mobile': { kind: 'phone', els: [['nav', 0], ['h', 8, 16, 60, 2], ['card', 8, 34, 84, 10], ['card', 8, 50, 84, 10], ['btn', 8, 66, 84, 'Send OTP', 'f'], ['t', 8, 82, 70, 2], ['card', 8, 96, 40, 30], ['card', 52, 96, 40, 30], ['card', 8, 130, 84, 22], ['strip', 176, 'Home · Members · Debates · Me']],
      notes: [[80, 20, 'big, simple sign-in', 'One phone number and an OTP. No passwords to forget.'], [94, 70, 'thumb-sized buttons', 'Buttons are big enough for a thumb, because most people open it on a phone.'], [94, 178, 'bottom tabs', 'The main sections sit where the thumb rests, like the apps people already use.']] },
    'vb-admin': { kind: 'desk', els: [['side', 0, 0, 30, 100], ['t', 4, 8, 20, 1], ['t', 4, 16, 20, 1], ['t', 4, 24, 20, 1], ['t', 4, 32, 20, 1], ['t', 4, 40, 20, 1], ['t', 4, 48, 20, 1], ['t', 4, 56, 20, 1], ['h', 36, 6, 50, 1], ['btn', 128, 4, 26, '+ Add', 'f'], ['card', 36, 18, 118, 10], ['card', 36, 30, 118, 10], ['card', 36, 42, 118, 10], ['card', 36, 54, 118, 10], ['card', 36, 70, 56, 26], ['card', 98, 70, 56, 26]],
      notes: [[15, 30, '19 modules, 1 sidebar', 'Members, news, dates and more live in one sidebar, so staff always know where to go.'], [141, 9, 'same “Add” everywhere', 'Every module uses the same add and view pattern. Learn it once, use it everywhere.'], [126, 83, 'roles as tick-boxes', 'Who can edit what is shown as a simple grid of tick-boxes.']] },

    /* Comfort Fincap process */
    'cf-research': { kind: 'board', els: [['ttl', 6, 8, 'why visitors left without applying'],
      ['stk', 4, 18, 46, 20, 'Borrowers|“which loan is mine?”', 0], ['stk', 4, 44, 46, 20, 'Investors|“can I trust them?”', 0],
      ['node', 64, 30, 34, 14, 'friction', 1],
      ['arr', 50, 28, 64, 35], ['arr', 50, 54, 64, 40],
      ['stk', 112, 14, 44, 16, '~50%|hidden loan types', 2], ['stk', 112, 36, 44, 16, '~33%|mixed branding', 2], ['stk', 112, 58, 44, 16, 'rest|no clear order', 2],
      ['arr', 98, 34, 112, 22], ['arr', 98, 37, 112, 44], ['arr', 98, 40, 112, 66],
      ['stk', 28, 72, 70, 14, 'rival lenders: checked 5', 3]],
      notes: [[3, 17, 'two audiences', 'Borrowers want the right loan; investors want proof the company is solid.'], [157, 13, 'where friction came from', 'About half came from hidden loan types, a third from mixed branding, the rest from no clear order.'], [27, 71, 'what others do', 'Rival lenders showed which trust signals people expect to see.']] },
    'cf-map': { kind: 'board', els: [['ttl', 6, 8, '3 cramped pages → 10+ clear ones'],
      ['node', 64, 14, 32, 10, 'Home', 1],
      ['node', 4, 40, 28, 10, 'Business'], ['node', 35, 40, 28, 10, 'Property'], ['node', 66, 40, 28, 10, 'Shares'], ['node', 97, 40, 28, 10, 'Personal'], ['node', 128, 40, 28, 10, 'Gold'],
      ['arr', 80, 24, 18, 40], ['arr', 80, 24, 49, 40], ['arr', 80, 24, 80, 40], ['arr', 80, 24, 111, 40], ['arr', 80, 24, 142, 40],
      ['stk', 4, 62, 72, 22, 'same template:|what · who · how · apply', 0], ['stk', 84, 62, 72, 22, 'About · Investors|Contact · Apply', 2]],
      notes: [[63, 13, 'one clear home', 'The homepage only points people to the loan that fits them.'], [65, 39, 'one page per loan', 'Five loans, five pages, so no product hides inside another.'], [3, 61, 'one template', 'Every loan page follows the same order, so comparing is easy.']] },
    'cf-loan': { kind: 'desk', els: [['dnav', 0], ['t', 8, 14, 30, 1], ['h', 8, 20, 70, 2], ['t', 8, 34, 64, 2], ['btn', 8, 44, 32, 'Check eligibility', 'f'], ['card', 96, 14, 56, 36], ['card', 8, 58, 34, 22], ['card', 46, 58, 34, 22], ['card', 84, 58, 34, 22], ['card', 122, 58, 30, 22], ['strip', 86, 'rate · tenure · documents']],
      notes: [[44, 24, 'what it is, in one line', 'Each loan page opens with what the loan is and who it is for.'], [124, 30, 'quick calculator', 'People want to see a number before they share details.'], [80, 68, 'how it works, 4 steps', 'Four simple steps remove the fear of a long, unclear process.']] },
    'cf-form': { kind: 'phone', els: [['nav', 0], ['strip', 10, 'step 1 of 3'], ['h', 8, 22, 70, 2], ['card', 8, 40, 84, 10], ['card', 8, 54, 84, 10], ['card', 8, 68, 84, 10], ['chip', 8, 84, 26, 'Business'], ['chip', 37, 84, 26, 'Property'], ['chip', 66, 84, 26, 'Shares'], ['btn', 8, 100, 84, 'Continue', 'f'], ['t', 8, 116, 80, 2], ['strip', 170, 'RBI registered NBFC · Comfort Group']],
      notes: [[94, 12, 'short steps', 'A long form is split into 3 short steps, so it never feels like paperwork.'], [96, 86, 'tap, don’t type', 'Loan type is a tap, not a dropdown or a typed answer.'], [94, 172, 'trust at the bottom', 'The group name and registration sit right where people decide to submit.']] },

    /* SIM process */
    'sim-flow': { kind: 'board', els: [['ttl', 6, 8, 'from an Instagram ad to a booked seat'],
      ['node', 2, 30, 26, 14, 'Insta ad'], ['node', 34, 30, 28, 14, 'Landing', 1], ['node', 68, 30, 26, 14, 'Coupon'], ['node', 100, 30, 26, 14, 'Razorpay'], ['node', 132, 30, 26, 14, 'Seat ✓', 1],
      ['arr', 28, 37, 34, 37], ['arr', 62, 37, 68, 37], ['arr', 94, 37, 100, 37], ['arr', 126, 37, 132, 37],
      ['stk', 60, 56, 42, 18, 'lead saved|even if they leave', 0], ['arr', 81, 44, 81, 56],
      ['stk', 112, 56, 46, 18, 'server checks|the payment', 2], ['arr', 113, 44, 128, 56],
      ['stk', 4, 56, 48, 18, 'phone visitors|from ads', 3]],
      notes: [[2, 29, 'starts on a phone', 'Most people arrive from an Instagram ad, so the whole flow is designed for a phone.'], [59, 55, 'lead first', 'Name and number unlock a ₹300 coupon, so the lead is saved before payment.'], [157, 55, 'paid means paid', 'A seat is booked only after Razorpay confirms the money arrived.']] },
    'sim-pay': { kind: 'phone', els: [['nav', 0], ['h', 8, 14, 60, 2], ['card', 8, 32, 84, 30], ['t', 14, 38, 50, 2], ['chip', 14, 50, 34, 'Coupon ₹300'], ['card', 8, 68, 84, 10], ['card', 8, 82, 84, 10], ['btn', 8, 98, 84, 'Pay ₹999', 'f'], ['t', 8, 114, 70, 2], ['card', 8, 128, 84, 26], ['strip', 176, 'Book my seat · WhatsApp']],
      notes: [[94, 46, 'saving shown', 'The ₹300 saving is shown right next to the price, so the coupon feels real.'], [94, 102, 'one pay button', 'One clear button opens Razorpay. No extra choices at the last step.'], [94, 178, 'sticky bar', '“Book my seat” and WhatsApp stay at the bottom of every scroll.']] }
  });

  /* sketchbooks: several pages that show the whole process of a UI/UX case study */
  const BOOKS = {
    'vidhan-bhavan': [
      ['Research map', 'vb-research', 'Spoke to secretariat staff and listed who visits the site: citizens, journalists, students.', 'Sorted every complaint onto sticky notes, people outside on one side, staff on the other.', 'Showed that staff, not visitors, were the real bottleneck, so an easy admin became the core.'],
      ['Sitemap', 'vb-map', 'Printed all 40+ menu links of the old site and grouped them by the question each one answers.', 'Merged duplicates and named 6 sections in plain words, with search on every page.', 'A citizen now finds an MLA, a date or a debate in a few taps instead of guessing.'],
      ['Homepage wireframe', 'vidhan-bhavan', 'Started from the 6 sections and the big search box.', 'Placed an official strip, a hero with search, then cards for members, sessions and news.', 'The portal looks official and trustworthy, yet the first thing people see is how to find things.'],
      ['Mobile app', 'vb-mobile', 'Asked how people open it: mostly on phones, often in a hurry.', 'Drew OTP sign-in, thumb-sized buttons and bottom tabs before any colour.', 'No passwords to forget, and every main section is one thumb away.'],
      ['Admin panel', 'vb-admin', 'Listed every update staff ask a developer for today: 19 kinds.', 'Gave each one the same add-and-view page inside one sidebar, with roles as tick-boxes.', 'Staff update members, news and dates themselves, the same day.']
    ],
    'comfort-fincap': [
      ['Research map', 'cf-research', 'Interviewed borrowers and investors and checked 5 rival lenders.', 'Grouped the reasons people left without applying and sized each one.', 'Showed that hidden loan types caused about half the drop-off, so every loan needed its own page.'],
      ['Sitemap', 'cf-map', 'Took the 3 cramped pages and pulled every loan out of them.', 'Gave each loan its own page on one shared template, plus about, investors and contact.', 'A borrower reaches the right loan from the homepage in one tap.'],
      ['Homepage wireframe', 'comfort-fincap', 'Started with the two questions: which loan, and can I trust you?', 'Put the promise and “Apply now” first, then a trust strip, then the five loans as cards.', 'Trust comes before the form, so more first-time visitors become leads.'],
      ['Loan page template', 'cf-loan', 'Wrote one order for every loan: what, who, how, apply.', 'Added a quick calculator and four simple steps, the same on all five pages.', 'Loans are easy to compare, and the developers build one template instead of five pages.'],
      ['Lead form on phone', 'cf-form', 'Looked at where people gave up: the long form.', 'Split it into 3 short steps with tap-to-choose answers and trust at the bottom.', 'Filling the form feels quick on a phone, which helped leads grow about 5×.']
    ],
    sim: [
      ['User flow', 'sim-flow', 'Followed a real visitor: an Instagram ad, on a phone, with a few minutes to spare.', 'Mapped each step from the ad to a booked seat and where people could drop off.', 'Every lead is saved and every paid seat is confirmed, so nobody is lost or double-booked.'],
      ['Landing page', 'sim', 'Started from the Figma reference and the seminar facts: date, time, venue, fee.', 'Put the form inside the hero and turned date, time and venue into chips.', 'A visitor understands the seminar and can book from the first screen.'],
      ['Payment step', 'sim-pay', 'Asked what makes people pay right now instead of later.', 'Showed the ₹300 coupon next to the price and kept one clear Pay button.', 'Fewer people drop off at the last step, and the team sees every booking in the dashboard.']
    ]
  };

  /* ---------- draw one sketch onto an iPad canvas ---------- */
  function draw(host, key) {
    const d = S[key]; if (!d || host._drawn) return; host._drawn = true;
    const board = d.kind === 'board', desk = d.kind === 'desk' || board;
    const W = desk ? 640 : 600, H = board ? 380 : desk ? 360 : 420;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('class', 'sk-svg'); svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Hand-drawn layout sketch with notes');
    host.appendChild(svg);
    const P = Pen(svg, hash(key));
    // device outline
    const k = board ? 3.85 : desk ? 2.05 : 1.9, ox = board ? 12 : desk ? 22 : 36, oy = board ? 12 : desk ? 64 : 22;
    const X = v => ox + v * k, Y = v => oy + v * k;
    const dw = (desk ? 160 : 100) * k, dh = (desk ? 100 : 190) * k;
    if (board) { /* plain paper, no device */ }
    else if (desk) { P.rect(ox - 6, oy - 22, dw + 12, dh + 28, 'sk-d', 1.6); P.circ(ox + 6, oy - 11, 3, 'sk-d'); P.circ(ox + 16, oy - 11, 3, 'sk-d'); P.circ(ox + 26, oy - 11, 3, 'sk-d'); P.rect(ox + 44, oy - 16, dw - 60, 10, 'sk-f', 1); }
    else { P.rect(ox - 8, oy - 10, dw + 16, dh + 22, 'sk-d', 1.8); P.line(ox + dw / 2 - 18, oy - 4, ox + dw / 2 + 18, oy - 4, 'sk-d', 2.4, 1); }
    // elements
    for (const e of d.els) {
      const [t] = e;
      if (t === 'nav') { const y = Y(e[1]), h = 8 * k; P.line(X(0), y + h, X(100), y + h, 'sk-f', 1); if (e[2] === 'center') { P.rect(X(42), y + 2.2 * k, 16 * k, 4 * k, 'sk-l'); P.scrib(X(5), y + 4 * k, 7 * k, 'sk-l', 2); P.circ(X(93), y + 4 * k, 2.4 * k); } else { P.rect(X(6), y + 2 * k, 18 * k, 4.4 * k, 'sk-l'); P.circ(X(80), y + 4.2 * k, 2.2 * k); P.scrib(X(88), y + 3.4 * k, 7 * k, 'sk-l', 1.6); P.scrib(X(88), y + 5.2 * k, 7 * k, 'sk-l', 1.6); } }
      else if (t === 'dnav') { const y = Y(e[1]), h = 9 * k; P.line(X(0), y + h, X(160), y + h, 'sk-f', 1); P.rect(X(6), y + 2 * k, 22 * k, 5 * k); for (let i = 0; i < 6; i++) P.scrib(X(54 + i * 14), y + 4.6 * k, 9 * k, 'sk-l', 1.6); }
      else if (t === 'strip') { const y = Y(e[1]), h = 5 * k, w = desk ? 160 : 100; P.rect(X(0), y, w * k, h, 'sk-f', 1); P.text(X(w / 2), y + h - 2.4, e[2], 12, 'sk-t sk-sm', 'middle'); }
      else if (t === 'img') { const [, x, y, w, h] = e; P.rect(X(x), Y(y), w * k, h * k); P.line(X(x), Y(y), X(x + w), Y(y + h), 'sk-f', 1, 1); P.line(X(x + w), Y(y), X(x), Y(y + h), 'sk-f', 1, 1); }
      else if (t === 'h') { const [, x, y, w, n] = e; for (let i = 0; i < n; i++) P.scrib(X(x), Y(y + 4 + i * 7), (i === n - 1 ? w * 0.7 : w) * k, 'sk-l', 4.2); }
      else if (t === 't') { const [, x, y, w, n] = e; for (let i = 0; i < n; i++) P.scrib(X(x), Y(y + 2 + i * 3.6), (i === n - 1 && n > 1 ? w * 0.6 : w) * k, 'sk-f', 1.4); }
      else if (t === 'btn') { const [, x, y, w, label, s] = e, h = 8 * k; P.rect(X(x), Y(y), w * k, h, 'sk-l', 1.6); if (s === 'f') P.hatch(X(x) + 2, Y(y) + 2, w * k - 4, h - 4, 6); P.text(X(x + w / 2), Y(y) + h / 2 + 5, label, 13, 'sk-t sk-b', 'middle'); }
      else if (t === 'card') { const [, x, y, w, h] = e; P.rect(X(x), Y(y), w * k, h * k, 'sk-l', 1.3); }
      else if (t === 'chip') { const [, x, y, w, label] = e, h = 6 * k; P.rect(X(x), Y(y), w * k, h, 'sk-f', 1.2); P.text(X(x) + 6, Y(y) + h / 2 + 4.5, label, 12, 'sk-t sk-sm'); }
      else if (t === 'circ') P.circ(X(e[1]), Y(e[2]), e[3] * k);
      else if (t === 'oval') { const [, cx, cy, rx, ry] = e; let dd = ''; for (let i = 0; i <= 16; i++) { const a = i / 16 * 6.3; dd += (i ? 'L' : 'M') + (X(cx) + Math.cos(a) * rx * k).toFixed(1) + ' ' + (Y(cy) + Math.sin(a) * ry * k).toFixed(1); } P.path(dd); }
      else if (t === 'stk') { const [, x, y, w, h, label, c] = e; const R = document.createElementNS(NS, 'rect'); R.setAttribute('x', X(x)); R.setAttribute('y', Y(y)); R.setAttribute('width', w * k); R.setAttribute('height', h * k); R.setAttribute('rx', 3); R.setAttribute('class', 'sk-stk c' + (c || 0)); R.setAttribute('transform', `rotate(${P.j(3).toFixed(1)} ${X(x + w / 2)} ${Y(y + h / 2)})`); svg.insertBefore(R, svg.firstChild); P.rect(X(x), Y(y), w * k, h * k, 'sk-f', 1); const ls = label.split('|'); ls.forEach((l, i) => P.text(X(x + w / 2), Y(y + h / 2) + (i - (ls.length - 1) / 2) * 16 + 5, l, i ? 14 : 16, i ? 'sk-t' : 'sk-t sk-b', 'middle')); }
      else if (t === 'node') { const [, x, y, w, h, label, f] = e; P.rect(X(x), Y(y), w * k, h * k, f ? 'sk-a2' : 'sk-l', f ? 2 : 1.4); P.text(X(x + w / 2), Y(y + h / 2) + 5, label, 15, f ? 'sk-t sk-a' : 'sk-t sk-b', 'middle'); }
      else if (t === 'arr') { const [, x1, y1, x2, y2] = e; P.line(X(x1), Y(y1), X(x2), Y(y2), 'sk-a2', 1.2, 1); const a = Math.atan2(Y(y2) - Y(y1), X(x2) - X(x1)); for (const s2 of [-1, 1]) P.line(X(x2), Y(y2), X(x2) - Math.cos(a + s2 * .45) * 9, Y(y2) - Math.sin(a + s2 * .45) * 9, 'sk-a2', 1.2, 1); }
      else if (t === 'ttl') P.text(X(e[1]), Y(e[2]), e[3], 21, 'sk-t sk-a');
      else if (t === 'side') { const [, x, y, w, h] = e; P.rect(X(x), Y(y), w * k, h * k, 'sk-l', 1.4); P.hatch(X(x) + 2, Y(y) + 2, w * k - 4, 10, 6); }
      else if (t === 'hand') P.text(X(e[1]), Y(e[2]), e[3], 16, 'sk-t sk-a', 'middle');
      else if (t === 'chart') { const [, x, y, w, h] = e; P.rect(X(x), Y(y), w * k, h * k, 'sk-f', 1); let dd = `M${X(x + 3)} ${Y(y + h - 6)}`; for (let i = 1; i <= 10; i++) dd += ` L${X(x + 3 + i * (w - 6) / 10).toFixed(1)} ${Y(y + h - 6 - i * (h - 14) / 10 + (i % 2 ? 5 : -2)).toFixed(1)}`; P.path(dd, 'sk-a2', 2); }
    }
    // notes: numbered bubbles on the sketch, handwritten labels in the margin
    const nx = ox + dw + (desk ? 40 : 56), notes = d.notes.map((n, i) => ({ n: i + 1, bx: X(n[0]), by: Y(n[1]), label: n[2] }));
    let last = -99; const sorted = [...notes].sort((a, b) => a.by - b.by);
    for (const n of sorted) { n.ty = Math.max(n.by, last + 40); last = n.ty; }
    const over = sorted[sorted.length - 1].ty - (H - 30); if (over > 0) sorted.forEach(n => n.ty -= over);
    for (const n of notes) {
      if (board) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', n.bx); c.setAttribute('cy', n.by); c.setAttribute('r', 10); c.setAttribute('class', 'sk-stk sk-bub'); svg.appendChild(c); }
      P.circ(n.bx, n.by, 10, 'sk-a2');
      P.text(n.bx, n.by + 5, String(n.n), 15, 'sk-t sk-num', 'middle');
      if (board) continue;
      P.line(n.bx + 12, n.by, nx - 8, n.ty - 5, 'sk-a2', 1.2, 1);
      P.text(nx, n.ty, n.label, desk ? 17 : 18, 'sk-t sk-a');
    }
    // draw it in, stroke by stroke
    const parts = [...svg.querySelectorAll('path')], texts = [...svg.querySelectorAll('text')];
    if (reduce) { svg.classList.add('done'); return; }
    parts.forEach((p, i) => p.style.transitionDelay = (Math.min(i, 120) * 12) + 'ms');
    svg.querySelectorAll('.sk-stk').forEach((r2, i) => r2.style.transitionDelay = (i * 90) + 'ms');
    texts.forEach((t, i) => t.style.transitionDelay = (500 + i * 60) + 'ms');
    requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.add('go')));
  }

  /* ---------- HTML for the sketch + "why this layout" blocks ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function blocks(key, finalImg, o = {}) {
    const d = S[key]; if (!d) return '';
    const H = (n, t, sm) => o.c2 ? `<h2 class="rv in"><span>${n}</span>${t}${sm ? ` <small>${sm}</small>` : ''}</h2>` : `<h4 class="sk-h">${t}${sm ? ` <small>${sm}</small>` : ''}</h4>`;
    const why = d.notes.map((n, i) => `<li><span class="wy-n">${i + 1}</span><div><b>${esc(n[2].replace(/^./, c => c.toUpperCase()))}</b><p>${esc(n[3])}</p></div></li>`).join('');
    return `<section class="sk-sec" data-brief="Sketch" id="br-sketch-${key}">
        ${H(o.n1, 'From sketch to screen', 'the layout, planned first')}
        <div class="sk-pair${d.kind === 'desk' ? ' desk' : ''}">
          <figure class="ipad"><div class="ipad-bar"><i></i><i></i><i></i><span>Layout sketch</span></div><div class="ipad-paper" data-sketch="${esc(key)}"></div></figure>
          ${finalImg ? `<figure class="sk-final"><img src="${finalImg}" alt="The finished screen" loading="lazy"><figcaption>The finished screen</figcaption></figure>` : ''}
        </div>
      </section>
      <section class="why-sec" data-brief="Why this layout" id="br-why-${key}">
        ${H(o.n2, 'Why each area is there')}
        <ol class="why-list">${why}</ol>
      </section>`;
  }

  /* ---------- sketchbook: a tabbed iPad with every step of the process ---------- */
  function book(key, finalImg, o = {}) {
    const pages = BOOKS[key]; if (!pages) return blocks(key, finalImg, o);
    const main = S[key];
    const H = (n, t, sm) => o.c2 ? `<h2 class="rv in"><span>${n}</span>${t}${sm ? ` <small>${sm}</small>` : ''}</h2>` : `<h4 class="sk-h">${t}${sm ? ` <small>${sm}</small>` : ''}</h4>`;
    const why = main ? main.notes.map((n, i) => `<li><span class="wy-n">${i + 1}</span><div><b>${esc(n[2].replace(/^./, c => c.toUpperCase()))}</b><p>${esc(n[3])}</p></div></li>`).join('') : '';
    return `<section class="sk-sec bk-sec" data-brief="Process" id="br-proc-${key}">
        ${H(o.n1, 'The process, sketched', `${pages.length} pages · swipe or tap`)}
        <div class="bk" data-book="${esc(key)}">
          <div class="bk-tabs" role="tablist" aria-label="Sketchbook pages">${pages.map((p, i) => `<button role="tab" aria-selected="${!i}" data-pg="${i}"${i ? '' : ' class="on"'}><span>${i + 1}</span>${esc(p[0])}</button>`).join('')}</div>
          <div class="bk-main">
            <figure class="ipad bk-pad"><div class="ipad-bar"><i></i><i></i><i></i><span data-bk-n>Sketchbook · 1 of ${pages.length}</span></div>
              ${pages.map((p, i) => `<div class="ipad-paper bk-pg ${S[p[1]] ? S[p[1]].kind : ''}" data-sketch="${esc(p[1])}"${i ? ' hidden' : ''}></div>`).join('')}
            </figure>
            <div class="bk-caps">${pages.map((p, i) => `<div class="bk-cap"${i ? ' hidden' : ''}><p class="bk-k">Page ${i + 1} · ${esc(p[0])}</p>
              <dl><div><dt>How we started</dt><dd>${esc(p[2])}</dd></div><div><dt>How we worked</dt><dd>${esc(p[3])}</dd></div><div class="sv"><dt>The real problem it solves</dt><dd>${esc(p[4])}</dd></div></dl>
              <ol class="bk-notes">${(S[p[1]] ? S[p[1]].notes : []).map((n, j) => `<li><span class="wy-n">${j + 1}</span>${esc(n[2])}</li>`).join('')}</ol></div>`).join('')}
              <div class="bk-nav"><button data-bk="-1" aria-label="Previous page">←</button><span data-bk-c>1 / ${pages.length}</span><button data-bk="1" aria-label="Next page">→</button></div>
            </div>
          </div>
        </div>
      </section>
      ${finalImg ? `<section class="sk-sec" data-brief="Final screen" id="br-fin-${key}">${H(o.n2, 'From sketch to screen', 'the homepage, planned first')}
        <div class="sk-pair${main && main.kind === 'desk' ? ' desk' : ''}"><figure class="ipad"><div class="ipad-bar"><i></i><i></i><i></i><span>Homepage sketch</span></div><div class="ipad-paper" data-sketch="${esc(key)}"></div></figure>
        <figure class="sk-final"><img src="${finalImg}" alt="The finished screen" loading="lazy"><figcaption>The finished screen</figcaption></figure></div>
        <ol class="why-list">${why}</ol></section>` : ''}`;
  }
  function wireBooks(root) {
    root.querySelectorAll('[data-book]').forEach(b => {
      if (b._w) return; b._w = 1;
      const tabs = [...b.querySelectorAll('[data-pg]')], pgs = [...b.querySelectorAll('.bk-pg')], caps = [...b.querySelectorAll('.bk-cap')];
      let cur = 0;
      const go = i => {
        i = (i + pgs.length) % pgs.length; if (i === cur) return; cur = i;
        tabs.forEach((t, k) => { t.classList.toggle('on', k === i); t.setAttribute('aria-selected', String(k === i)); });
        pgs.forEach((p, k) => p.hidden = k !== i); caps.forEach((c, k) => c.hidden = k !== i);
        b.querySelector('[data-bk-n]').textContent = `Sketchbook · ${i + 1} of ${pgs.length}`;
        b.querySelector('[data-bk-c]').textContent = `${i + 1} / ${pgs.length}`;
        draw(pgs[i], pgs[i].dataset.sketch);
        const t = tabs[i], tr = t.parentElement; tr.scrollTo({ left: t.offsetLeft - tr.clientWidth / 2 + t.offsetWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
      };
      tabs.forEach((t, k) => t.addEventListener('click', () => go(k)));
      b.querySelectorAll('[data-bk]').forEach(btn => btn.addEventListener('click', () => go(cur + +btn.dataset.bk)));
      const pad = b.querySelector('.bk-pad'); let x0 = null, y0 = 0;
      pad.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
      pad.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) go(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
    });
  }

  /* ---------- live brief bar: shows where you are while you scroll ---------- */
  function brief(root, scroller, host) {
    const secs = [...root.querySelectorAll('[data-brief]')];
    let bar = host ? host.parentElement.querySelector(':scope > .brief') : root.querySelector('.brief');
    if (secs.length < 3) { if (bar) bar.hidden = true; return; }
    if (!bar) { bar = document.createElement('nav'); bar.className = 'brief' + (host ? ' fixed' : ''); bar.setAttribute('aria-label', 'Sections'); if (host) host.after(bar); else root.prepend(bar); }
    bar.hidden = false;
    const inside = !host;
    const edge = () => inside ? top() + bar.offsetHeight : Math.max(top(), bar.getBoundingClientRect().bottom);
    bar.innerHTML = `<div class="brief-in">${secs.map((s, i) => `${i ? '<i aria-hidden="true">•</i>' : ''}<a href="#${s.id}" data-i="${i}">${esc(s.dataset.brief)}</a>`).join('')}</div>`;
    const links = [...bar.querySelectorAll('a')], track = bar.firstElementChild;
    const top = () => scroller === window ? 0 : scroller.getBoundingClientRect().top;
    links.forEach(a => a.addEventListener('click', ev => {
      ev.preventDefault(); const t = secs[+a.dataset.i];
      const y = t.getBoundingClientRect().top - edge() - 14;
      if (scroller === window) scrollBy({ top: y, behavior: reduce ? 'auto' : 'smooth' }); else scroller.scrollBy({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    }));
    let cur = -1, tk = 0;
    const spy = () => {
      tk = 0; const line = edge() + 120; let i = 0;
      secs.forEach((s, k) => { if (s.getBoundingClientRect().top <= line) i = k; });
      const el = scroller === window ? document.scrollingElement : scroller; if (el.scrollTop + el.clientHeight >= el.scrollHeight - 4) i = secs.length - 1;
      if (i === cur) return; cur = i;
      links.forEach((a, k) => a.classList.toggle('on', k === i));
      const a = links[i]; track.scrollTo({ left: a.offsetLeft - track.clientWidth / 2 + a.offsetWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
    };
    const tgt = scroller === window ? window : scroller;
    if (tgt._brief) tgt.removeEventListener('scroll', tgt._brief);
    tgt._brief = () => { if (!tk) tk = requestAnimationFrame(spy); };
    tgt.addEventListener('scroll', tgt._brief, { passive: true });
    spy();
  }

  /* draw sketches when they come into view */
  function watch(root, scroller) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { draw(e.target, e.target.dataset.sketch); io.unobserve(e.target); } }), { root: scroller === window ? null : scroller, threshold: 0.25 });
    root.querySelectorAll('[data-sketch]').forEach(el => io.observe(el));
    wireBooks(root);
  }

  window.SK = { blocks, book, brief, watch, draw };

  /* case-study panels: their sketches and brief bars are built once */
  document.querySelectorAll('.panel').forEach(p => {
    const c = p.querySelector('.c2'); if (!c) return;
    c.querySelectorAll('[data-sk-slot]').forEach(sl => { sl.outerHTML = book(sl.dataset.skSlot, sl.dataset.final, { c2: true, n1: sl.dataset.n1, n2: sl.dataset.n2 }); });
    brief(c, p, p.querySelector('.panel-bar')); watch(c, p);
  });
})();
