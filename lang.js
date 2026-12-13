// Shows one language: the one in the link (#ar, #en-3…), else the phone's own.
const root = document.documentElement;
const pick = () => {
  const h = location.hash.slice(1, 3);
  const was = root.lang;
  const lang = h === 'ar' || h === 'en' ? h : root.dataset.lang || ((navigator.language || '').startsWith('ar') ? 'ar' : 'en');
  root.dataset.lang = lang;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  root.classList.toggle('show-ar', lang === 'ar');
  root.classList.toggle('show-en', lang === 'en');
  const title = root.getAttribute('data-title-' + lang);
  if (title) document.title = title;
  return was !== lang;
};
pick();
addEventListener('hashchange', () => {
  if (pick()) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
});
addEventListener('DOMContentLoaded', () => {
  // On a phone the contents start closed; beside the text they're always open.
  const wide = matchMedia('(min-width: 60.01rem)');
  const fit = () => document.querySelectorAll('.toc').forEach((d) => (d.open = wide.matches));
  fit();
  wide.addEventListener('change', fit);
  // Marks the section on screen in the contents.
  for (const toc of document.querySelectorAll('.toc')) {
    const links = [...toc.querySelectorAll('a')];
    const heads = links.map((a) => document.getElementById(a.hash.slice(1)));
    const mark = () => {
      let at = 0;
      heads.forEach((h, i) => h.getBoundingClientRect().top < 160 && (at = i));
      if (innerHeight + scrollY >= document.body.scrollHeight - 4) at = heads.length - 1;
      links.forEach((a, i) => a.classList.toggle('on', i === at));
    };
    addEventListener('scroll', mark, { passive: true });
    addEventListener('hashchange', mark);
    mark();
    links.forEach((a) => a.addEventListener('click', () => !wide.matches && (toc.open = false)));
  }
});
