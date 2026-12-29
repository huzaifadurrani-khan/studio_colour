// The home page. Its styles are in css/home.css and its movement in js/home.js.
module.exports = {
  url: '/index.html', home: true, title: 'Huzaifa Khan | Good websites start with a good question', desc: 'Huzaifa Khan is an independent studio that plans, designs, writes and builds websites, apps and brands.',
  body: `
<div class="wrap"><section class="bento">
  <div class="tile text blue t1"><h1>Good websites start with a good question</h1><div><p>Huzaifa Khan is an independent studio. We plan, design, write and build websites, apps and brands.</p><a class="btn" href="/about/contact.html">Ask us yours</a></div></div>
  <div class="tile t2"><img src="/images/photos/van.webp" alt="A red and white camper van parked on a street" width="960" height="640"></div>
  <div class="tile text lime t3"><h2>One small team. No handovers.</h2><p>You talk to the people who do the work.</p></div>
  <div class="tile text pink t4" aria-hidden="true"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="#17132b"/><circle cx="42" cy="52" r="8" fill="#ff9bd2"/><circle cx="78" cy="52" r="8" fill="#ff9bd2"/><path d="M36 74c12 18 36 18 48 0" fill="none" stroke="#ff9bd2" stroke-width="8" stroke-linecap="round"/></svg></div>
  <div class="tile text red t5"><h2>Your domain. Your code. Your name on it.</h2></div>
  <div class="tile t6"><img src="/images/photos/research.webp" alt="A hand writing on a green note next to a phone and sketches" width="960" height="640"></div>
</section></div>
<section class="run" aria-label="Websites, apps, brands, motion, words"><p id="run" aria-hidden="true">Websites<i></i>Apps<i></i>Brands<i></i>Motion<i></i>Words<i></i>Websites<i></i>Apps<i></i>Brands</p></section>
<section class="wrap stack" id="services">
  <article class="sheet lime" style="--i:0"><div><div><h2>Build it</h2><p>Websites and apps that answer the question people came with, on the phones they really own.</p></div><ul><li><a href="/services/web.html">Websites</a></li><li><a href="/services/apps.html">Apps</a></li></ul></div><div class="pic"><img src="/images/photos/phone-street.webp" alt="A person using a phone beside a brick building" loading="lazy"></div></article>
  <article class="sheet pink" style="--i:1"><div><div><h2>Give it a face</h2><p>A name, a mark, a voice and a bit of movement. Few enough rules that people follow them.</p></div><ul><li><a href="/services/brand.html">Branding</a></li><li><a href="/services/motion.html">Motion</a></li><li><a href="/services/words.html">Writing</a></li></ul></div><div class="pic"><img src="/images/photos/paint.webp" alt="Thick strokes of blue, yellow and red paint" loading="lazy"></div></article>
  <article class="sheet sky" style="--i:2"><div><div><h2>Make sure it works</h2><p>Decide what to build before you pay for it, then watch real people use it.</p></div><ul><li><a href="/services/strategy.html">Strategy</a></li><li><a href="/services/insight.html">Research</a></li><li><a href="/services/care.html">Care plans</a></li></ul></div><div class="pic"><img src="/images/photos/stickies.webp" alt="Two yellow sticky notes beside a white keyboard" loading="lazy"></div></article>
</section>
<section class="wrap sec" id="projects"><div class="top"><h2>Small problems, thought through</h2><p>Concept projects we made up, to show how we get from a question to a design.</p></div><div class="three">
  <a class="job sky" href="/resources/case-studies/tidepool.html"><figure><img src="/images/photos/beach.webp" alt="" loading="lazy"></figure><div><h3>Tidepool</h3><p>“Is anyone swimming today?” One screen instead of five group chats.</p></div></a>
  <a class="job red" href="/resources/case-studies/second-helping.html"><figure><img src="/images/photos/peppers.webp" alt="" loading="lazy"></figure><div><h3>Second Helping</h3><p>Recipes that begin with what is already in the fridge.</p></div></a>
  <a class="job lime" href="/resources/case-studies/lantern.html"><figure><img src="/images/photos/bookshop.webp" alt="" loading="lazy"></figure><div><h3>Lantern</h3><p>A bookshop online, arranged by the people who recommend the books.</p></div></a></div></section>
<section class="wrap sec" id="how"><div class="top"><h2>How it goes</h2><p>No big reveal. You see the work while it is still easy to change.</p></div><ol class="steps">
  <li><b class="blue">1</b><h3>Listen</h3><p>We write down what we heard on one page. You correct it, we price it.</p></li><li><b class="pink">2</b><h3>Sketch</h3><p>Rough drafts you can click through on your own phone.</p></li><li><b class="lime">3</b><h3>Build</h3><p>Design, words and code grow together on a private link.</p></li><li><b class="red">4</b><h3>Look after</h3><p>You get the keys and a guide. We fix what turns out wrong.</p></li></ol></section>
<div class="wrap"><section class="end blue"><h2>What are you trying to do?</h2><a class="btn" href="/about/contact.html">Start a project</a></section></div>
`
};
