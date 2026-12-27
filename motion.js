// Slides an answer open and shut. Without this script the questions still work.
const still = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('details').forEach(box => {
  const question = box.querySelector('summary');
  let running;
  question.addEventListener('click', event => {
    if (still.matches) return void box.classList.toggle('open', !box.open);
    event.preventDefault();
    const opening = !box.classList.contains('open');
    const from = box.offsetHeight;
    running?.cancel();
    box.classList.toggle('open', opening);
    if (opening) box.open = true;
    const to = opening ? box.scrollHeight : question.offsetHeight;
    running = box.animate({ height: [from + 'px', to + 'px'] },
      { duration: 320, easing: 'cubic-bezier(.2,.8,.3,1)' });
    running.onfinish = () => { box.open = opening; };
  });
});
