// Renders deck.html to a 16:9 PDF and one PNG per slide for checking.
const {chromium} = require('playwright');
(async () => {
  const dir = process.argv[2];
  const b = await chromium.launch();
  const pg = await b.newPage({viewport: {width: 1920, height: 1080}});
  const errs = [];
  pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  pg.on('requestfailed', r => errs.push('FAILED ' + r.url()));
  await pg.goto('file://' + dir + '/deck.html', {waitUntil: 'networkidle'});
  await pg.evaluate(() => document.fonts.ready);
  const fonts = await pg.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight));
  console.log('fonts loaded:', [...new Set(fonts)].join(', '));
  const over = await pg.evaluate(() => {
    const out = [];
    document.querySelectorAll('.slide').forEach((s, i) => {
      const r = s.getBoundingClientRect();
      s.querySelectorAll('*').forEach(e => {
        const q = e.getBoundingClientRect();
        if (q.width && (q.right > r.right + 1 || q.bottom > r.bottom + 1))
          out.push((i + 1) + ': ' + e.tagName + '.' + e.className + ' ' + Math.round(q.right - r.right) + ',' + Math.round(q.bottom - r.bottom));
      });
    });
    return out.slice(0, 20);
  });
  console.log('overflow:', over.length ? over.join(' | ') : 'none');
  const slides = await pg.$$('.slide');
  for (let i = 0; i < slides.length; i++)
    await slides[i].screenshot({path: dir + '/pv/s' + String(i + 1).padStart(2, '0') + '.png'});
  await pg.pdf({path: dir + '/RoyalIndiaLudo-Presentation.pdf', width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true});
  console.log('slides', slides.length, 'errors', errs);
  await b.close();
})();
