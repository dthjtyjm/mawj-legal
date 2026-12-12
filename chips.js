// Lights up the chip of the section on screen, and keeps it in view in the chip row.
for (const nav of document.querySelectorAll('.chips')) {
  const links = [...nav.querySelectorAll('a')];
  const heads = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const light = (id) => {
    for (const a of links) {
      const on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('on', on);
      // Scroll only the chip row sideways; scrollIntoView would move the whole page.
      if (on) nav.scrollTo({ left: a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
    }
  };
  const io = new IntersectionObserver((seen) => {
    const top = seen.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (top) light(top.target.id);
  }, { rootMargin: '-15% 0px -70% 0px' });
  heads.forEach((h) => io.observe(h));
}
